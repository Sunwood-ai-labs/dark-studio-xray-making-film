---
name: dark-studio-xray-making-film
description: Make a making-of film in the Dark Studio X-ray style with Blender - an almost black studio, thin lines of light, the subject turning to glass to show its inside, failed parts glowing red, one short serif sentence per scene and a camera that never stops. Builds the film from saved design versions, from zero parts to the finished object. Use for a making-of video, a build-up-from-zero film, or an x-ray or design-process film of a car, machine or product. 暗いスタジオ、光の筋、透視で見せるメイキング動画、設計がゼロから出来上がる映像を頼まれたときに使う。
---

# Dark Studio X-ray making film

Make a film from the record of a design, in the **Dark Studio X-ray** style (暗闇スタジオ・透視スタイル).

## The style

**One subject floats in an almost black space, thin lines of light draw its shape, and each scene carries one short sentence.**

| Element | What to do | Values in the finished films |
|---|---|---|
| Room | Almost black. No walls, horizon or props. The floor melts into the background | Background linear RGB 0.0045, 0.005, 0.0065. Floor roughness 0.36, faded out 3.2 to 11 m from the centre |
| Light | Long, thin area lights: top, both sides, back, and a weak one in front | Length 6 to 18 times the width. White, with slightly blue right and back lights. Front 55 W against 120 to 200 W for the others |
| X-ray | The body turns to thin glass with bright edges. A plane passes through to make the change | Only the parts being explained stay solid |
| Signal colours | One accent for new parts, red for failed parts | Accent: amber for two cars, lime for the third |
| Words | Slim white serif, one short sentence at the top centre, three numbers at most below | Kaisei Decol. At a height of 1080: headline 66 to 72, numbers 60, labels 28 |
| Camera | Slow and continuous around the subject | One path through all the making scenes, joined with PCHIP |
| Movement | Parts come down in the order they were designed. Wheels and shafts turn on their real axes | 1.6 to 3 s for growth, about 5 s for a failure |
| Sound | Clicks, filtered wind and low hits placed from the scene table. Minimal electronic music | 100 BPM, D minor, no voice |
| Picture | Cycles, AgX with medium high contrast | 1920x1080, 30 fps, 24 samples plus denoising |

Not this style: a bright showroom, caption boxes, inset windows, arrows, badges, fast cuts while the thing is being made, or text inside the 3D scene. The three films turn white only for the assembly, where scattered dark parts need an outline.

If a different look is wanted, keep the steps below and write a table like this one for it first.

Read the reference named in each step before doing the step. The working code behind three finished films is in the repository: <https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/tree/main/film>. Clone it when you need code; do not rewrite it from memory.

## 1. Find or start the record

Reference: [1-record.md](references/1-record.md)

- Look for saved versions: numbered folders, commits, exports, logs with times.
- If the design has not started, set up saving before the first shape. Save after every stage and keep the failures.
- If only the finished model exists, say so. An assembly film is possible; a making film is not. Do not invent earlier versions.

Done when you can list each version with its part count, what was added and one line about why.

## 2. Build the story

Reference: [2-story.md](references/2-story.md)

- List real failures with evidence. Keep two or three that can be seen without an explanation.
- Write a scene table: start second, length, version, headline, what moves.
- Scene order: finished thing, zero, lines, growth, failure and fix, one reason, review rounds, assembly, the user's place, name.
- Growth takes 1.6 to 3 seconds per scene and a failure about 5. Keep the whole film near two minutes or less.

Done when every headline is one short sentence and every number points to a record.

## 3. Agree on the look

References: [0-look.md](references/0-look.md), [brief for the look](references/look.md)

- Use the style table above and the eight rules. Describe a look by what is visible (light, colour, words, camera), never by naming a company or a film.
- If another look is wanted, write its rules in the same form first.

## 4. Draw stills

Reference: [3-picture.md](references/3-picture.md)

- Start from the closest `one_<car>.py` and `story.py` in the repository. Change the part selection patterns, the scene table and the camera points.
- Draw two stills per scene, put them on one sheet and open it.
- Fix words over the subject, shapes lost in the dark and failures that do not read. Repeat until nothing is left to fix.
- Show the sheet to the person who asked before a long render.

## 5. Render

Reference: [5-render-and-check.md](references/5-render-and-check.md)

- Time a few frames, multiply, and say how long the full render will take.
- Render in short jobs that can continue after a stop.

## 6. Words and sound

References: [4-words-and-sound.md](references/4-words-and-sound.md), [music request](references/kagari-music.md)

- Put captions on finished frames, never into the 3D scene.
- Calculate effect times from the scene table.
- Ask for music with a timetable. Generated music costs money: get approval first.

## 7. Check

- Count the frames and look for sudden changes inside scenes.
- Watch the film from start to finish. Listen to it, or say that nobody has listened yet.
- Compare every number on screen with the record. Say which movements are effects, and call calculated performance calculated.

## Do not

- Add boxes, bars, frames, badges, arrows or "Failure 1" labels.
- Change the background while the thing is being made.
- Restart the camera in every scene.
- Fill a gap in the record with something that did not happen.
