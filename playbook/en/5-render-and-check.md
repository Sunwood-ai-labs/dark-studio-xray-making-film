# 5. Render and check

## Stills first

```bash
cd film
blender -b -P one.py -- opus still f1:1.8 b06:0.8       # the picture: test/o_opus_f1_1.8.jpg
python one_titles.py opus still f1:1.8 b06:0.8         # the same with words: test/q_f1_1.8.jpg
```

List `scene:second` to draw only those moments. Draw two per scene, put them side by side and look for:

- words that overlap the subject
- failures that cannot be understood without an explanation
- shapes lost in the dark, or burnt to white

Finding these after rendering means drawing hundreds of frames again.

## Render in short jobs

```bash
bash render.sh opus 2
```

- Scenes are split into short jobs, and two run at the same time.
- Every frame is saved as a picture, so a stopped render continues where it was.

## Make it faster

- **Put a second copy of the shape far below the floor.** Cycles rebuilds its ray tracing data whenever an object moves. A copy that never moves keeps that data alive. In the 480-part KAGARI assembly, one frame went from 9.5 to 3.2 seconds, and the 3.2 was measured on a slower RTX 3060.
- **Lower the sample count while comparing.** For KAGARI, 48 samples became 24, and no difference was visible in enlarged pictures side by side.
- **Keep words separate.** Most corrections are about wording, and those need no rendering.

## Check the movement

```bash
python check_one.py opus ../kagari.mp4
```

- Compares the number of frames with the sum of the scene lengths.
- Lists places where the picture changes suddenly inside a scene. A flicker of one frame is easy to miss in playback.
- Makes a contact sheet of every scene. Always watch the whole film at the end.

Watching KAGARI from start to finish found two problems: a flickering part and numbers that were hard to read.

## Before you publish

- Compare every number on screen with the record.
- Call calculated performance "calculated".
- Say which movements are effects and which come from the design.
