"""Copy the English playbook and the briefs into the skill, so the folder works on its own.

    python scripts/sync_skill.py          write the copies
    python scripts/sync_skill.py --check  fail if they are out of date
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "skills/dark-studio-xray-making-film/references"
WEB = "https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/"
RAW = "https://raw.githubusercontent.com/Sunwood-ai-labs/dark-studio-xray-making-film/main/"
sources = sorted((ROOT / "playbook/en").glob("*.md")) + [ROOT / "prompts/look.md", ROOT / "prompts/kagari-music.md"]
names = {p.name for p in sources}


def text(source):
    def link(m):
        target = m[3]
        if target.startswith("http") or target.startswith("#"):
            return m[0]
        path = (source.parent / target).resolve()
        if path.name in names:
            return f"{m[1]}[{m[2]}]({path.name})"
        return f"{m[1]}[{m[2]}]({RAW if m[1] else WEB}{path.relative_to(ROOT).as_posix()})"
    return re.sub(r"(!?)\[([^\]]*)\]\(([^)]+)\)", link, source.read_text(encoding="utf-8"))


old = [p.name for p in sources if not (OUT / p.name).exists() or (OUT / p.name).read_text(encoding="utf-8") != text(p)]
if "--check" in sys.argv:
    sys.exit(f"run scripts/sync_skill.py: {old}" if old else 0)
OUT.mkdir(parents=True, exist_ok=True)
for p in sources:
    (OUT / p.name).write_text(text(p), encoding="utf-8", newline="\n")
print("updated", old)
