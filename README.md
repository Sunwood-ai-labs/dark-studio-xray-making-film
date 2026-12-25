<div align="center">

<img src="assets/readme/header.png" alt="A car turned to glass with its broken floor glowing red, and the words Dark Studio X-ray Making Film" width="100%">

# Dark Studio X-ray Making Film

An agent skill and its showcase. The skill turns the saved history of a design into a making-of film in Blender: the subject floats in a dark studio, turns to glass to show its inside, and grows from zero parts to the finished thing. The showcase holds the films of three fictional rally cars, frame by frame, with the code that drew them.

[![CI status](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml) [![Latest release](https://img.shields.io/github/v/release/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/releases/latest) [![MIT license](https://img.shields.io/github/license/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/LICENSE)

[![English README](https://img.shields.io/badge/README-English-b3202c)](README.md) [![日本語 README](https://img.shields.io/badge/README-日本語-b3202c)](README.ja.md) [![Live demo](https://img.shields.io/badge/Live-Film%20with%20notes-e0902f)](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=en)

</div>

## 🏁 Showcase: three rally cars

| KAGARI 86 | HITOKOBU DR41 | KIRISAME 13 |
|---|---|---|
| [![Watch the KAGARI 86 film](docs/media/kagari.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kagari86-making.mp4) | [![Watch the HITOKOBU DR41 film](docs/media/hitokobu.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/hitokobu41-making.mp4) | [![Watch the KIRISAME 13 film](docs/media/kirisame.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kirisame13-making.mp4) |
| [Scene settings](film/one_opus.py) | [Scene settings](film/one_sonnet.py) | [Scene settings](film/one_glm.py) |

The code that made these three films is in [film/](film/README.md). Each picture opens the film with sound. Captions are in Japanese.

The cars were designed in the sister repository [AI Rally Cars in CadQuery](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery).

## 🤖 Install the skill and ask

```bash
npx skills add Sunwood-ai-labs/dark-studio-xray-making-film
```

The installer asks which agent and which folder to use. To copy it by hand, clone this repository and copy one folder. It works on its own.

```bash
cp -r skills/dark-studio-xray-making-film ~/.claude/skills/     # Claude Code
cp -r skills/dark-studio-xray-making-film ~/.codex/skills/      # Codex
```

Then ask your agent, in a folder that holds the design:

> Make a Dark Studio X-ray making film from this design history.

If the design has not started yet, ask for the record first:

> We are about to design this. Save every version so that we can make a Dark Studio X-ray film later.

## 🧭 What the skill does

| Step | What the agent does | What you get |
|---|---|---|
| 1. Record | Finds the saved versions, or sets up saving before work starts | A list of versions with part counts and reasons |
| 2. Story | Picks two or three real failures and orders the scenes | A scene table with seconds and headlines |
| 3. Look | Applies the values of light, glass, colour, words and camera | Settings for the subject |
| 4. Stills | Draws two pictures per scene and fixes what does not read | A sheet to approve before the long render |
| 5. Render | Times a few frames, then renders in jobs that can be resumed | All frames |
| 6. Words and sound | Adds captions, effects timed from the scene table, and music | The assembled MP4 |
| 7. Check | Counts frames and compares every number with the record | A film, and a list of what is an effect |

**You need** Blender 4.5, ffmpeg, Python and a design with saved versions: numbered files, commits or exports. [kit/import_versions.py](kit/import_versions.py) reads GLB, FBX, OBJ, PLY, STL and Blender files; other formats need an export first. An NVIDIA RTX GPU is the default, and other hardware can be chosen with `DEVICE`. With only a finished model the agent can make an assembly film, and it will tell you that the making cannot be shown. The full instructions are in [SKILL.md](skills/dark-studio-xray-making-film/SKILL.md).

## 🌑 The style: Dark Studio X-ray

**One subject floats in an almost black space, thin lines of light draw its shape, and each scene carries one short sentence.**

| | |
|---|---|
| ![Light runs along a car in the dark](docs/media/look-light.jpg)<br>**Lines of light draw the shape** | ![A glass car whose failed floor glows red](docs/media/look-colour.jpg)<br>**Colour marks what changed** |
| ![A single line of text with empty space around it](docs/media/look-words.jpg)<br>**One sentence, no boxes** | ![The drive shaft inside a glass car](docs/media/look-glass.jpg)<br>**Glass shows what is inside** |

[Chapter 0](playbook/en/0-look.md) gives eight rules, their reasons and the signs that one is broken. [prompts/look.md](prompts/look.md) is a brief you can hand to an AI agent as it is.

## 🎞️ Showcase: one film, frame by frame

All 23 scenes of the KAGARI 86 film: 1920×1080, 30 frames per second, 3,648 frames, 121.6 seconds.

| | | |
|---|---|---|
| ![The finished car comes first](docs/media/frames/01-reveal.jpg)<br>**0:00.0** 7.0 s, 210 frames<br>The finished car comes first | ![Close on the wheel and lamps](docs/media/frames/02-close.jpg)<br>**0:07.0** 7.2 s, 216 frames<br>Close on the wheel and lamps | ![Numbers become lines, then a volume](docs/media/frames/03-code.jpg)<br>**0:14.2** 10.5 s, 315 frames<br>Numbers become lines, then a volume |
| ![Hollow the volume, cut doors and windows](docs/media/frames/04-b02.jpg)<br>**0:24.7** 2.8 s, 84 frames<br>Hollow the volume, cut doors and windows | ![Floor and frame](docs/media/frames/05-b03.jpg)<br>**0:27.5** 2.6 s, 78 frames<br>Floor and frame | ![Roll cage](docs/media/frames/06-b04.jpg)<br>**0:30.1** 2.0 s, 60 frames<br>Roll cage |
| ![Failure 1: a hole in the floor](docs/media/frames/07-f1.jpg)<br>**0:32.1** 5.2 s, 156 frames<br>Failure 1: a hole in the floor | ![Engine and drivetrain](docs/media/frames/08-b05.jpg)<br>**0:37.3** 2.0 s, 60 frames<br>Engine and drivetrain | ![Suspension and brakes](docs/media/frames/09-b06.jpg)<br>**0:39.3** 1.6 s, 48 frames<br>Suspension and brakes |
| ![Wheels](docs/media/frames/10-b07.jpg)<br>**0:40.9** 1.6 s, 48 frames<br>Wheels | ![Dashboard and its hood](docs/media/frames/11-b08.jpg)<br>**0:42.5** 1.8 s, 54 frames<br>Dashboard and its hood | ![Steering wheel, pedals, seats](docs/media/frames/12-b10.jpg)<br>**0:44.3** 2.0 s, 60 frames<br>Steering wheel, pedals, seats |
| ![Failure 2: seat 170 mm too long](docs/media/frames/13-f2.jpg)<br>**0:46.3** 5.2 s, 156 frames<br>Failure 2: seat 170 mm too long | ![Body on, lamps in front](docs/media/frames/14-b13.jpg)<br>**0:51.5** 3.0 s, 90 frames<br>Body on, lamps in front | ![Number and graphics](docs/media/frames/15-b15.jpg)<br>**0:54.5** 2.6 s, 78 frames<br>Number and graphics |
| ![Failure 3: lamps attached to nothing](docs/media/frames/16-f3.jpg)<br>**0:57.1** 5.4 s, 162 frames<br>Failure 3: lamps attached to nothing | ![Rethink the drive layout](docs/media/frames/17-rethink.jpg)<br>**1:02.5** 9.5 s, 285 frames<br>Rethink the drive layout | ![The shaft sends power to the rear](docs/media/frames/18-eng.jpg)<br>**1:12.0** 5.6 s, 168 frames<br>The shaft sends power to the rear |
| ![The drivetrain in motion](docs/media/frames/19-drive.jpg)<br>**1:17.6** 10.0 s, 300 frames<br>The drivetrain in motion | ![Ten rounds of review](docs/media/frames/20-shots.jpg)<br>**1:27.6** 7.5 s, 225 frames<br>Ten rounds of review | ![480 parts come together](docs/media/frames/21-asm.jpg)<br>**1:35.1** 11.0 s, 330 frames<br>480 parts come together |
| ![Into the driver's seat](docs/media/frames/22-cabin.jpg)<br>**1:46.1** 9.0 s, 270 frames<br>Into the driver's seat | ![Drive off, end on the name](docs/media/frames/23-end.jpg)<br>**1:55.1** 6.5 s, 195 frames<br>Drive off, end on the name |  |

- A scene with new parts lasts 1.6 to 3.0 seconds. A failure lasts 5.2 to 5.4 seconds.
- From 0:14.2 to 1:02.5 the camera follows one unbroken path. Its points are in `CAM` in [one_opus.py](film/one_opus.py).
- The background turns white only when the 480 parts come together.

## 🎬 Showcase: the film with notes

[Play the film with notes](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=en). The notes change with each scene and link to the code. You can also compare the four attempts and take one scene apart into picture, words, effects and music.

<img src="assets/readme/demo-desktop.png" alt="The demo on a desktop: the film plays beside a note about the scene where power reaches the rear wheels" width="100%">

<p align="center"><img src="assets/readme/demo-mobile.png" alt="The same film and notes on a phone" width="300"></p>

## 📣 Showcase: the posts on X

The KAGARI 86 film was posted on X with the story behind it. Each picture is a scene from the films and opens the post, in Japanese.

| | | |
|---|---|---|
| [![The whole film, 2 minutes with sound](docs/media/frames/21-asm.jpg)](https://x.com/hAru_mAki_ch/status/2136358123023806469)<br>[The whole film, 2 minutes with sound](https://x.com/hAru_mAki_ch/status/2136358123023806469) | [![The pictures the AI saved on the way](docs/media/frames/04-b02.jpg)](https://x.com/hAru_mAki_ch/status/2136358126396018834)<br>[The pictures the AI saved on the way](https://x.com/hAru_mAki_ch/status/2136358126396018834) | [![Four lamps that hung in mid-air](docs/media/frames/16-f3.jpg)](https://x.com/hAru_mAki_ch/status/2136358129369833696)<br>[Four lamps that hung in mid-air](https://x.com/hAru_mAki_ch/status/2136358129369833696) |
| [![Why four-wheel drive was dropped](docs/media/frames/17-rethink.jpg)](https://x.com/hAru_mAki_ch/status/2136358131898950132)<br>[Why four-wheel drive was dropped](https://x.com/hAru_mAki_ch/status/2136358131898950132) | [![The first film and the final one](docs/media/frames/01-reveal.jpg)](https://x.com/hAru_mAki_ch/status/2136358140295909694)<br>[The first film and the final one](https://x.com/hAru_mAki_ch/status/2136358140295909694) | [![Five things to save for a film like this](docs/media/frames/03-code.jpg)](https://x.com/hAru_mAki_ch/status/2136358142934159633)<br>[Five things to save for a film like this](https://x.com/hAru_mAki_ch/status/2136358142934159633) |

## 🔁 Showcase: how the style was found

| | |
|---|---|
| ![First film with caption bars and an inset window](docs/media/v1.jpg)<br>**First, 54.5 s**<br>It looked like a report | ![Second film in a bright studio](docs/media/v2.jpg)<br>**Second, 61.7 s**<br>It introduced a finished product |
| ![Third film explaining the process](docs/media/v3.jpg)<br>**Third, 138.8 s**<br>The process was clear, but long and uneven | ![Fourth film: a glass car with a red floor](docs/media/v4.jpg)<br>**Fourth, 121.6 s**<br>The making in one dark room, one camera path, failures included |

[Chapter 2](playbook/en/2-story.md) explains what was wrong each time and what changed.

## 🚗 The cars themselves

The CAD code and design records of the cars are in a sister repository, [AI Rally Cars in CadQuery](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery). You can also build the cars in its [3D demo](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/?lang=en).

[![Open the CAD repository: red, yellow and purple rally cars](https://raw.githubusercontent.com/Sunwood-ai-labs/ai-rally-cars-cadquery/main/assets/readme/header.png)](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery)

## 📖 The playbook inside the skill

The agent reads these chapters step by step. They are written for people too.

0. [Put the look into words](playbook/en/0-look.md): eight rules you can check
1. [Record the work](playbook/en/1-record.md): what to save for every version
2. [Build the story](playbook/en/2-story.md): scene order, choosing failures, short headlines
3. [Make the picture](playbook/en/3-picture.md): light, x-rays, failures, camera, moving parts
4. [Words and sound](playbook/en/4-words-and-sound.md): captions on top, calculated effects, asking for music
5. [Render and check](playbook/en/5-render-and-check.md): stills first, short jobs, hunting for flicker

## ▶️ Render the showcase films

The code behind the three films is a starting point for your own subject.

You need [uv](https://docs.astral.sh/uv/), Blender 4.5, an NVIDIA RTX GPU and ffmpeg. On Windows, use Git Bash.

```bash
git clone https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film
cd dark-studio-xray-making-film
uv sync
export BLENDER=/path/to/blender PY=$PWD/.venv/Scripts/python.exe   # Linux: .venv/bin/python
$PY film/get.py kagari86          # saved versions and music, about 400 MB
cd film
"$BLENDER" -b -P one.py -- opus still f1:1.8          # one picture first
bash render.sh opus 2                                 # every frame; continues after a stop
bash build.sh opus ../kagari.mp4 music/kagari86.wav 0.3
```

In the code, KAGARI is `opus`, HITOKOBU is `sonnet` and KIRISAME is `glm`. [film/README.md](film/README.md) explains each file.

## 🧰 Tools

| Job | Tool |
|---|---|
| Design and record every version | CadQuery 2.8, [kit/rallykit.py](kit/rallykit.py) (install cadquery, moderngl and trimesh yourself) |
| Bring in versions made elsewhere | [kit/import_versions.py](kit/import_versions.py) in Blender |
| Draw the frames | Blender 4.5 Cycles, 24 samples per frame plus denoising |
| Add the words | Python 3.12, Pillow, the Kaisei Decol typeface |
| Sound effects | Calculated with NumPy and SciPy |
| Music | Lyria 4 |
| Assemble the film | ffmpeg |

## 📁 Repository layout

```text
skills/     the agent skill: SKILL.md and its references
playbook/   the source of the references, in English and Japanese
film/       code of the showcase films: scenes, words, sound, assembly
kit/        tools that save every version, or import versions made elsewhere
prompts/    briefs for the look and the music
docs/       the showcase page on GitHub Pages
```

## 📐 What was checked

- `npx skills add` was run in an empty project for Claude Code. It found the one skill and copied all of its files.
- The three films came first and the skill was written from them. It has not yet been used to make a film of another subject.
- The code in `film/` drew stills of all three cars in this layout, and they match the same moments in the published films. The films have not been rendered again from start to finish in this layout.
- `kit/import_versions.py` was tested with two exported GLB versions of KAGARI 86 (416 and 480 parts), and [film/first.py](film/first.py) drew them solid and as glass on an RTX GPU. One solid still was also drawn on the CPU.
- An automatic check fails if the times and frame counts above, or the playbook inside the skill, drift from the code.
- It was run on Windows 11 with an NVIDIA GPU. Other systems are untested.
- The code is written for these three cars. For another subject, change how parts are selected by name and where the camera goes.
- The cars are fictional and their performance figures are calculated. The light running along the shafts and the turning pulleys are effects.

## 📄 License

Code and documents are [MIT](LICENSE). The font has its own license: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
