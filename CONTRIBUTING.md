# Contributing

Issues and pull requests are welcome in English or Japanese. The skill in `skills/dark-studio-xray-making-film/` is the product. The playbook, the film code and the demo support it.

Run what CI runs:

```bash
python scripts/sync_skill.py --check
python scripts/validate.py
python scripts/lint_readme_polish.py --repo . --require-demo
```

After editing `playbook/en/` or `prompts/`, run `python scripts/sync_skill.py` to update the copies inside the skill.

If you change a scene in `film/`, include a still before and after: `blender -b -P one.py -- opus still f1:1.8`.

To open the demo locally, run `python -m http.server 8000 --bind 127.0.0.1 --directory docs`.
