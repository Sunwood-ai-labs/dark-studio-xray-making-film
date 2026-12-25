"""Check that the film code, the playbook, the skill and the demo agree with each other. Standard library only."""
import ast
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
bad = []


def check(ok, text):
    print("OK  " if ok else "NG  ", text)
    if not ok:
        bad.append(text)


files = [p for p in ROOT.rglob("*") if p.is_file() and not {".git", ".venv", "__pycache__"} & set(p.relative_to(ROOT).parts)
         and p.relative_to(ROOT).parts[0] not in {"cars", "download"} and p.relative_to(ROOT).parts[:2] not in {("film", k) for k in ("fr", "seg", "log", "test", "music")}]
private = re.compile(r"[A-Z]:[/\\]+Prj|/d/Prj|[A-Z]:[/\\]+Users|AIza[0-9A-Za-z_-]{30}|\.ts\.net", re.I)
text = [p for p in files if p.suffix in {".py", ".md", ".json", ".js", ".html", ".toml", ".yml"} and p.name != "validate.py"]
check(not [p for p in text if private.search(p.read_text(encoding="utf-8"))], "no personal paths or keys")

broken = []
for p in files:
    if p.suffix == ".md":
        for link in re.findall(r"\]\(([^)#]+)(?:#[^)]*)?\)|src=\"([^\"]+)\"", p.read_text(encoding="utf-8")):
            link = link[0] or link[1]
            if not link.startswith(("http", "mailto")) and not (p.parent / link).exists():
                broken.append(f"{p.relative_to(ROOT)} -> {link}")
check(not broken, f"links between files {broken}")

for name in ("0-look", "1-record", "2-story", "3-picture", "4-words-and-sound", "5-render-and-check"):
    heads = [len(re.findall(r"^## ", (ROOT / "playbook" / language / f"{name}.md").read_text(encoding="utf-8"), re.M)) for language in ("ja", "en")]
    check(heads[0] == heads[1], f"playbook {name}: same sections in both languages")

for p in files:
    if p.suffix == ".py":
        ast.parse(p.read_text(encoding="utf-8"), str(p))
check(True, "Python syntax")
check(subprocess.run([sys.executable, str(ROOT / "scripts/sync_skill.py"), "--check"]).returncode == 0, "skill carries the current playbook")
skill = (ROOT / "skills/dark-studio-xray-making-film/SKILL.md").read_text(encoding="utf-8")
check(re.match(r"---\nname: dark-studio-xray-making-film\ndescription: .{40,1024}\n---\n", skill) is not None, "skill header")
for name in ("README.md", "README.ja.md"):
    check("npx skills add Sunwood-ai-labs/dark-studio-xray-making-film" in (ROOT / name).read_text(encoding="utf-8"), f"{name}: install command")

# The storyboard in the README must match the scene table that draws the film.
sys.path.insert(0, str(ROOT / "film"))
import cars  # noqa: E402
import one_opus  # noqa: E402
seconds = dict(cars.SEG) | {b[0]: b[2] for b in one_opus.B} | {"rethink": 9.5, "eng": 5.6}
for name, unit in (("README.md", " s, {} frames"), ("README.ja.md", "秒・{}コマ")):
    readme, start, ok = (ROOT / name).read_text(encoding="utf-8"), 0, True
    for k, scene in enumerate(one_opus.ORDER):
        n, at = round(seconds[scene] * 30), start / 30
        ok &= f"frames/{k + 1:02d}-{scene}.jpg)<br>**{int(at // 60)}:{at % 60:04.1f}** {n / 30:.1f}{unit.format(n)}<br>" in readme
        start += n
    check(ok and f"{start:,}" in readme, f"{name}: storyboard times of {len(one_opus.ORDER)} scenes, {start} frames")

page = (ROOT / "docs/index.html").read_text(encoding="utf-8") + (ROOT / "docs/app.js").read_text(encoding="utf-8")
media = set(re.findall(r"media/[\w-]+\.\w+", page)) | {f"media/v{k}.{e}" for k in range(1, 5) for e in ("mp4", "jpg")}
check(all((ROOT / "docs" / m).exists() for m in media), f"demo media {sorted(m for m in media if not (ROOT / 'docs' / m).exists())}")
check(max(p.stat().st_size for p in files) < 50e6, "no file over 50 MB")
sys.exit(f"{len(bad)} problems" if bad else 0)
