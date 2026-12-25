"""First look at any subject: one saved version in the dark room. どんな題材でも、最初の1枚を描く。

    blender -b -P film/first.py -- cars/mydesign/checkpoints/003 first.jpg
    blender -b -P film/first.py -- cars/mydesign/checkpoints/002 glass.jpg "^Lid$"     glass, with the matching parts in red

VIEW=40,14,7.5 is the camera: angle, height angle, distance in metres. SPP is samples, PCT the picture size in percent.
"""
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
bpy.ops.wm.read_factory_settings(use_empty=True)
from studio import aim, camera, car, dark, engine, mat, sc

args = sys.argv[sys.argv.index("--") + 1:]
if len(args) < 2:
    sys.exit(__doc__)
folder, out, red = args[0], os.path.abspath(args[1]), args[2] if len(args) > 2 else None
lights = dark()
for name in ("SIDE_L", "SIDE_R", "BACK", "NOSE"):       # keep these lights off the floor
    c = bpy.data.collections.new("NOT_" + name)
    c.objects.link(bpy.data.objects["FLOOR"])
    lights[name].light_linking.receiver_collection = c
    c.collection_objects[0].light_linking.link_state = "EXCLUDE"
hit = lambda p: bool(red and re.search(red, p["name"]))
info, objects = car(folder, True, lambda p: bool(red) and not hit(p))
found = 0
for p, o in zip(info["parts"], objects):
    if hit(p):
        o.data.materials[0], found = mat("light", "#ff2408"), found + 1
if red and not found:
    sys.exit(f"no part matches {red}")
if red:
    mat("light", "#ff2408").node_tree.nodes["LAMP"].inputs["Emission Strength"].default_value = .4
    bpy.data.node_groups["SCAN"].nodes["SCAN_X"].outputs[0].default_value = -99      # the scan plane has passed everything
    bpy.data.node_groups["SCAN"].nodes["GHOSTK"].inputs[1].default_value = .17
height = max(p["max"][2] for p in info["parts"]) / 1000
angle, up, far = (float(v) for v in os.environ.get("VIEW", "40,14,7.5").split(","))
angle, up, target = math.radians(angle), math.radians(up), (0, 0, height * .45)
eye = (far * math.cos(angle) * math.cos(up), far * math.sin(angle) * math.cos(up), target[2] + far * math.sin(up))
aim(camera(), eye, target, 50)
engine("C", int(os.environ.get("SPP", "24")))
sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print("FIRST", out, len(info["parts"]), "parts")
