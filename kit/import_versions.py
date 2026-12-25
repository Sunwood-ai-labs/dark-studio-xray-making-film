"""Turn exported versions of any design into the numbered folders that the film code reads. Run it inside Blender.
書き出した版（GLB, glTF, STL, OBJ, PLY, FBX, blend）を、動画のコードが読む checkpoints/001/ ... に変える。

    blender -b --factory-startup -P kit/import_versions.py -- cars/mydesign v1.glb v2.glb v3.glb
    LENGTH=4 (metres) sets the longest side of the last version.
    TURN=90 (degrees, seen from above, anticlockwise) turns the subject until its front points to +X. Most GLB files need 90.

Give the versions from oldest to newest. Every mesh object becomes one part, so keep object names the same in all versions.
"""
import datetime
import hashlib
import json
import os
import re
import sys
from pathlib import Path

import bpy
import numpy as np

READ = {".glb": bpy.ops.import_scene.gltf, ".gltf": bpy.ops.import_scene.gltf, ".fbx": bpy.ops.import_scene.fbx,
        ".stl": bpy.ops.wm.stl_import, ".obj": bpy.ops.wm.obj_import, ".ply": bpy.ops.wm.ply_import}


def look(o):
    """Colour as #rrggbb and one of the materials in film/studio.py."""
    m = next((s.material for s in o.material_slots if s.material), None)
    b = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None) if m and m.use_nodes else None
    if not b:
        return "#9a9a9a", "gloss"
    v = lambda name: b.inputs[name].default_value
    srgb = [12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055 for c in v("Base Color")[:3]]
    kind = "glass" if v("Alpha") < .9 or v("Transmission Weight") > .5 else "metal" if v("Metallic") > .5 else "gloss" if v("Roughness") < .5 else "plastic"
    return "#" + "".join(f"{round(255 * min(1, max(0, c))):02x}" for c in srgb), kind


def read(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if path.suffix.lower() == ".blend":
        bpy.ops.wm.open_mainfile(filepath=str(path))
    else:
        READ[path.suffix.lower()](filepath=str(path))
    deps, parts = bpy.context.evaluated_depsgraph_get(), []
    for o in sorted((o for o in bpy.context.scene.objects if o.type == "MESH"), key=lambda o: o.name):
        e = o.evaluated_get(deps)
        me = e.to_mesh()
        me.calc_loop_triangles()
        n = len(me.loop_triangles)
        if not n:
            continue
        loops, points, corner = np.empty(n * 3, "i4"), np.empty(len(me.vertices) * 3, "f4"), np.empty(n * 9, "f4")
        me.loop_triangles.foreach_get("loops", loops)
        me.vertices.foreach_get("co", points)
        me.loop_triangles.foreach_get("split_normals", corner)
        at = np.empty(len(me.loops), "i4")
        me.loops.foreach_get("vertex_index", at)
        W = np.array(o.matrix_world)
        P = points.reshape(-1, 3)[at[loops]] @ W[:3, :3].T + W[:3, 3]
        N = corner.reshape(-1, 3) @ np.linalg.inv(W[:3, :3])
        if np.linalg.det(W[:3, :3]) < 0:
            P, N = P.reshape(-1, 3, 3)[:, ::-1].reshape(-1, 3), N.reshape(-1, 3, 3)[:, ::-1].reshape(-1, 3)
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        colour, kind = look(o)
        group = o.parent.name if o.parent else o.users_collection[0].name if o.users_collection else "part"
        parts.append(dict(name=re.sub(r"[^A-Za-z0-9_\-]+", "_", o.name), group=re.sub(r"\W+", "_", group), color=colour, mat=kind, P=P, N=N))
        e.to_mesh_clear()
    names = [p["name"] for p in parts]
    twice = {n for n in names if names.count(n) > 1}
    if twice or not parts:
        sys.exit(f"{path.name}: {'two parts share a name ' + str(twice) if twice else 'no mesh objects'}")
    return parts


def main(out, files):
    out = Path(out) / "checkpoints"
    if out.exists():
        sys.exit(f"{out} already exists. Choose a new folder.")
    versions = [read(f) for f in files]
    a = np.radians(float(os.environ.get("TURN", "0")))
    turn = np.array([[np.cos(a), np.sin(a), 0], [-np.sin(a), np.cos(a), 0], [0, 0, 1]])
    for p in (p for v in versions for p in v):
        p["P"], p["N"] = p["P"] @ turn, p["N"] @ turn
    last = np.concatenate([p["P"] for p in versions[-1]])
    lo, hi = last.min(0), last.max(0)
    scale = float(os.environ.get("LENGTH", "4")) * 1000 / (hi - lo).max()          # one scale for all versions, millimetres
    zero, before, stage = np.array([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]), {}, {}
    for k, (file, parts) in enumerate(zip(files, versions), 1):
        info = []
        for p in parts:
            p["P"] = ((p["P"] - zero) * scale).astype("f4")
            mark = hashlib.sha1(p["P"].round(1).tobytes() + p["color"].encode() + p["mat"].encode()).hexdigest()[:12]
            info.append({a: p[a] for a in ("name", "group", "color", "mat")} | dict(stage=stage.setdefault(p["name"], k),
                        min=p["P"].min(0).round(1).tolist(), max=p["P"].max(0).round(1).tolist(), hash=mark))
        now = {p["name"]: p["hash"] for p in info}
        d = out / f"{k:03d}"
        d.mkdir(parents=True)
        np.savez_compressed(d / "mesh.npz", P=np.concatenate([p["P"] for p in parts]), N=np.concatenate([p["N"] for p in parts]).astype("f2"),
                            I=np.concatenate([np.full(len(p["P"]), i, "i4") for i, p in enumerate(parts)]))
        new = dict(added=[n for n in now if n not in before], changed=[n for n in now if before.get(n, now[n]) != now[n]], removed=[n for n in before if n not in now])
        (d / "parts.json").write_text(json.dumps(dict(t=datetime.datetime.fromtimestamp(file.stat().st_mtime, datetime.timezone.utc).isoformat(timespec="milliseconds"),
            note=file.stem, why="", scale=scale / 1000, parts=info) | new, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{d}: {len(info)} parts, {len(new['added'])} added, {len(new['changed'])} changed, {len(new['removed'])} removed")
        before = now
    print("Now write the real note, reason and time of each version into parts.json.")


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) < 2:
        sys.exit(__doc__)
    main(args[0], [Path(a).resolve() for a in args[1:]])
