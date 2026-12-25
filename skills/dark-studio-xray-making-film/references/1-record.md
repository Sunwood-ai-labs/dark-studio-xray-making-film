# 1. Record the work

The material for a making film exists only while the thing is being made. Set up the recording before the first shape.

## What to keep for every version

| Keep | How the film uses it |
|---|---|
| The shape, split into parts | Light up, drop or turn to glass only the parts you choose |
| Part names and groups | Select "only the seat" or "only the engine" by name |
| The difference from the version before (added, changed, removed) | Decide automatically what is new |
| A one-line note and the time | Headlines, part count and elapsed time |
| Measured numbers | Evidence for every number on screen |

`checkpoint` in [kit/rallykit.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/kit/rallykit.py) saves all of this in a numbered folder such as `checkpoints/001/`, together with the code at that moment and preview pictures.

```python
P = [part("Floor_pan", "chassis", 2, "#2a2d31", floor, "metal"), ...]   # name, group, stage, colour, shape, material
checkpoint(ROOT, P, "Rebuilt the floor as one plate", why="Cutting with the inner body shape removed the floor too")
```

## Rules

- **Keep the failures.** In the KAGARI 86 film, the floor with a hole, the seat that was 170 mm too long and the lamps that hung in mid-air became the strongest scenes.
- **Never overwrite.** A fix gets a new number.
- **Do not rename parts halfway.** A renamed part looks like one part that vanished and another that appeared.
- **Write colours in the right units.** GLB colours are linear. A web colour code written directly looks washed out.

Next: [2. Build the story](2-story.md)
