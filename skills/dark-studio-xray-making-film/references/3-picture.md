# 3. Make the picture

The code behind the three films is in [film/](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/README.md). The room and lights are in [studio.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/studio.py), added parts and failures in [story.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/story.py), the camera path in [one.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/one.py) and moving parts in [rig.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/rig.py).

## Make the room disappear

- The background is almost black. The floor melts into the same colour with distance, so no horizon appears.
- Put long, thin area lights above, at both sides and behind. The thin reflections on curved surfaces describe the shape.
- Keep the side lights off the floor with light linking. Otherwise the floor glows in the corners of the picture.

## Light up only what is new

Compare with the version before and lower the new parts from above. They glow in the accent colour (amber for KAGARI) as they land and return to their own colour in about two seconds. No arrows and no explanation needed.

## Turn it to glass

Replace the surface with thin glass whose edges shine when seen at an angle. Switch with a moving plane, so the change follows the plane through the object. A bright line where the plane cuts the object looks like slicing.

![A scan plane turns the car body to glass](https://raw.githubusercontent.com/Sunwood-ai-labs/dark-studio-xray-making-film/main/playbook/img/scan.jpg)

## Show a failure

1. Everything turns to glass, and only the failed part glows red
2. That part leaves upwards
3. The corrected part comes down, glowing in the accent colour
4. Everything returns to its own colour

![The car turns to glass and only the floor glows red](https://raw.githubusercontent.com/Sunwood-ai-labs/dark-studio-xray-making-film/main/playbook/img/fail.jpg)

## Never stop the camera

All the making scenes share one camera path. If every scene starts from a new position, viewers must find their place again each time. Set only the points to pass, and join them with an interpolation that does not overshoot (PCHIP). An ordinary spline swings past the places where you want to rest.

## Move what can move

- Use the rotation axes from the design: wheels, steering, suspension, gauge needles.
- Add motion blur.
- A smooth shaft does not look as if it is turning. The KAGARI film adds streaks of light to its shafts. They are an effect, not part of the design, and the description says so.

![Streaks of light show that the shaft is turning](https://raw.githubusercontent.com/Sunwood-ai-labs/dark-studio-xray-making-film/main/playbook/img/shaft.jpg)

## Bring every subject to the same size

The lights, the fading floor and the camera distances are set for a subject about 4 m long. Whatever its real size, scale the longest side to 4 m, put the centre at X = 0 and Y = 0, the lowest point at Z = 0 and the front towards +X. `import_versions.py` does this. A tall subject needs the camera target and the top light raised.

Draw one picture before writing any scene:

```bash
blender -b -P film/first.py -- cars/mydesign/checkpoints/003 first.jpg
blender -b -P film/first.py -- cars/mydesign/checkpoints/002 glass.jpg "^Lid$"   # glass, with matching parts in red
```

These two and the scene code use an NVIDIA RTX GPU through OptiX. Set `DEVICE` to `CUDA`, `HIP`, `METAL`, `ONEAPI` or `CPU` for other hardware.

Next: [4. Words and sound](4-words-and-sound.md)
