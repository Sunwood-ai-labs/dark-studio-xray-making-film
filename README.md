<div align="center">

<img src="assets/readme/header.png" alt="A car turned to glass with its broken floor glowing red, and the words Making Film Playbook" width="100%">

# Making Film Playbook

How to record a design while it is being made and turn that record into a film. The samples are the films of three fictional rally cars, with the rules of the look, the scene order and the code that made them.

[![CI status](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml) [![Latest release](https://img.shields.io/github/v/release/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/releases/latest) [![MIT license](https://img.shields.io/github/license/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/LICENSE)

[![English README](https://img.shields.io/badge/README-English-b3202c)](README.md) [![日本語 README](https://img.shields.io/badge/README-日本語-b3202c)](README.ja.md) [![Live demo](https://img.shields.io/badge/Live-Film%20with%20notes-e0902f)](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=en)

</div>

## 🎬 Live demo

[Play the film with notes](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=en). The notes change with each scene and link to the code. You can also compare the four attempts and take one scene apart into picture, words, effects and music.

<img src="assets/readme/demo-desktop.png" alt="The demo on a desktop: the film plays beside a note about the scene where the floor glows red" width="100%">

<img src="assets/readme/demo-mobile.png" alt="The same film and notes on a phone" width="320">

## 🔁 Made four times

| First, 54.5 s | Second, 61.7 s | Third, 138.8 s | Fourth, 121.6 s |
|---|---|---|---|
| ![First film with caption bars and an inset window](docs/media/v1.jpg) | ![Second film in a bright studio](docs/media/v2.jpg) | ![Third film explaining the process](docs/media/v3.jpg) | ![Fourth film: a glass car with a red floor](docs/media/v4.jpg) |
| It looked like a report | It introduced a finished product | The process was clear, but long and uneven | The making in one dark room, one camera path, failures included |

[Chapter 2](playbook/en/2-story.md) explains what was wrong each time and what changed.

## 🌑 The style: Dark Studio X-ray

**One subject floats in an almost black space, thin lines of light draw its shape, and each scene carries one short sentence.**

| Lines of light draw the shape | Colour marks what changed | One sentence, no boxes | Glass shows what is inside |
|---|---|---|---|
| ![Light runs along a car in the dark](docs/media/look-light.jpg) | ![A glass car whose failed floor glows red](docs/media/look-colour.jpg) | ![A single line of text with empty space around it](docs/media/look-words.jpg) | ![The drive shaft inside a glass car](docs/media/look-glass.jpg) |

[Chapter 0](playbook/en/0-look.md) gives eight rules, their reasons and the signs that one is broken. [prompts/look.md](prompts/look.md) is a brief you can hand to an AI agent as it is.

## 📖 The playbook

0. [Put the look into words](playbook/en/0-look.md): eight rules you can check
1. [Record the work](playbook/en/1-record.md): what to save for every version
2. [Build the story](playbook/en/2-story.md): scene order, choosing failures, short headlines
3. [Make the picture](playbook/en/3-picture.md): light, x-rays, failures, camera, moving parts
4. [Words and sound](playbook/en/4-words-and-sound.md): captions on top, calculated effects, asking for music
5. [Render and check](playbook/en/5-render-and-check.md): stills first, short jobs, hunting for flicker

## 🏁 The samples: three rally cars

| KAGARI 86 | HITOKOBU DR41 | KIRISAME 13 |
|---|---|---|
| [![Watch the KAGARI 86 film](docs/media/kagari.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kagari86-making.mp4) | [![Watch the HITOKOBU DR41 film](docs/media/hitokobu.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/hitokobu41-making.mp4) | [![Watch the KIRISAME 13 film](docs/media/kirisame.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kirisame13-making.mp4) |
| [Scene settings](film/one_opus.py) | [Scene settings](film/one_sonnet.py) | [Scene settings](film/one_glm.py) |

The code that made these three films is in [film/](film/README.md). Each picture opens the film with sound. Captions are in Japanese.

The CAD code and design records of the cars are in a sister repository, [AI Rally Cars in CadQuery](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery). You can also build the cars in its [3D demo](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/?lang=en).

[![Open the CAD repository: red, yellow and purple rally cars](https://raw.githubusercontent.com/Sunwood-ai-labs/ai-rally-cars-cadquery/main/assets/readme/header.png)](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery)

## 🎞️ The film, frame by frame

All 23 scenes of the KAGARI 86 film: 1920×1080, 30 frames per second, 3,648 frames, 121.6 seconds.

| | | | |
|---|---|---|---|
| ![The finished car comes first](docs/media/frames/01-reveal.jpg)<br>**0:00.0** 7.0 s, 210 frames<br>The finished car comes first | ![Close on the wheel and lamps](docs/media/frames/02-close.jpg)<br>**0:07.0** 7.2 s, 216 frames<br>Close on the wheel and lamps | ![Numbers become lines, then a volume](docs/media/frames/03-code.jpg)<br>**0:14.2** 10.5 s, 315 frames<br>Numbers become lines, then a volume | ![Hollow the volume, cut doors and windows](docs/media/frames/04-b02.jpg)<br>**0:24.7** 2.8 s, 84 frames<br>Hollow the volume, cut doors and windows |
| ![Floor and frame](docs/media/frames/05-b03.jpg)<br>**0:27.5** 2.6 s, 78 frames<br>Floor and frame | ![Roll cage](docs/media/frames/06-b04.jpg)<br>**0:30.1** 2.0 s, 60 frames<br>Roll cage | ![Failure 1: a hole in the floor](docs/media/frames/07-f1.jpg)<br>**0:32.1** 5.2 s, 156 frames<br>Failure 1: a hole in the floor | ![Engine and drivetrain](docs/media/frames/08-b05.jpg)<br>**0:37.3** 2.0 s, 60 frames<br>Engine and drivetrain |
| ![Suspension and brakes](docs/media/frames/09-b06.jpg)<br>**0:39.3** 1.6 s, 48 frames<br>Suspension and brakes | ![Wheels](docs/media/frames/10-b07.jpg)<br>**0:40.9** 1.6 s, 48 frames<br>Wheels | ![Dashboard and its hood](docs/media/frames/11-b08.jpg)<br>**0:42.5** 1.8 s, 54 frames<br>Dashboard and its hood | ![Steering wheel, pedals, seats](docs/media/frames/12-b10.jpg)<br>**0:44.3** 2.0 s, 60 frames<br>Steering wheel, pedals, seats |
| ![Failure 2: seat 170 mm too long](docs/media/frames/13-f2.jpg)<br>**0:46.3** 5.2 s, 156 frames<br>Failure 2: seat 170 mm too long | ![Body on, lamps in front](docs/media/frames/14-b13.jpg)<br>**0:51.5** 3.0 s, 90 frames<br>Body on, lamps in front | ![Number and graphics](docs/media/frames/15-b15.jpg)<br>**0:54.5** 2.6 s, 78 frames<br>Number and graphics | ![Failure 3: lamps attached to nothing](docs/media/frames/16-f3.jpg)<br>**0:57.1** 5.4 s, 162 frames<br>Failure 3: lamps attached to nothing |
| ![Rethink the drive layout](docs/media/frames/17-rethink.jpg)<br>**1:02.5** 9.5 s, 285 frames<br>Rethink the drive layout | ![The shaft sends power to the rear](docs/media/frames/18-eng.jpg)<br>**1:12.0** 5.6 s, 168 frames<br>The shaft sends power to the rear | ![The drivetrain in motion](docs/media/frames/19-drive.jpg)<br>**1:17.6** 10.0 s, 300 frames<br>The drivetrain in motion | ![Ten rounds of review](docs/media/frames/20-shots.jpg)<br>**1:27.6** 7.5 s, 225 frames<br>Ten rounds of review |
| ![480 parts come together](docs/media/frames/21-asm.jpg)<br>**1:35.1** 11.0 s, 330 frames<br>480 parts come together | ![Into the driver's seat](docs/media/frames/22-cabin.jpg)<br>**1:46.1** 9.0 s, 270 frames<br>Into the driver's seat | ![Drive off, end on the name](docs/media/frames/23-end.jpg)<br>**1:55.1** 6.5 s, 195 frames<br>Drive off, end on the name |  |

- A scene with new parts lasts 1.6 to 3.0 seconds. A failure lasts 5.2 to 5.4 seconds.
- From 0:14.2 to 1:02.5 the camera follows one unbroken path. Its points are in `CAM` in [one_opus.py](film/one_opus.py).
- The background turns white only when the 480 parts come together.

## 🧰 Tools

| Job | Tool |
|---|---|
| Design and record every version | CadQuery 2.8, [kit/rallykit.py](kit/rallykit.py) |
| Draw the frames | Blender 4.5 Cycles, 24 samples per frame plus denoising |
| Add the words | Python 3.12, Pillow, the Kaisei Decol typeface |
| Sound effects | Calculated with NumPy and SciPy |
| Music | Lyria 4 |
| Assemble the film | ffmpeg |

## ▶️ Run it

You need [uv](https://docs.astral.sh/uv/), Blender 4.5, an NVIDIA RTX GPU and ffmpeg. On Windows, use Git Bash.

```bash
git clone https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film
cd dark-studio-xray-making-film
uv sync
export BLENDER=/path/to/blender PY=$PWD/.venv/Scripts/python.exe   # Linux: .venv/bin/python
$PY film/get.py kagari86          # saved versions and music, about 420 MB
cd film
"$BLENDER" -b -P one.py -- opus still f1:1.8          # one picture first
bash render.sh opus 2                                 # every frame; continues after a stop
bash build.sh opus ../kagari.mp4 music/kagari86.wav 0.3
```

In the code, KAGARI is `opus`, HITOKOBU is `sonnet` and KIRISAME is `glm`. [film/README.md](film/README.md) explains each file.

## 🤖 Use it as a skill

[skills/dark-studio-xray-making-film](skills/dark-studio-xray-making-film/SKILL.md) lets an AI agent make films in the same style. It includes the actual values for the room, light, x-ray, words, camera and sound. It carries every chapter of the playbook and the briefs, so copying the folder is enough.

```bash
cp -r skills/dark-studio-xray-making-film ~/.claude/skills/     # Claude Code
cp -r skills/dark-studio-xray-making-film ~/.codex/skills/      # Codex
```

Then ask: "Make a Dark Studio X-ray making film from this design history." The agent looks for saved versions, builds the story, and shows stills before it renders the film.

## 📁 Repository layout

```text
playbook/   the method, in English and Japanese
film/       the code behind the three films: scenes, words, sound, assembly
kit/        the tool that saves every version
skills/     an agent skill with the whole playbook inside
prompts/    briefs for the look and the music
docs/       the demo on GitHub Pages
```

## 📐 What was checked

- The code in `film/` drew stills of all three cars in this layout, and they match the same moments in the published films. The films have not been rendered again from start to finish in this layout.
- An automatic check fails if the times and frame counts above, or the playbook inside the skill, drift from the code.
- It was run on Windows 11 with an NVIDIA GPU. Other systems are untested.
- The code is written for these three cars. For another subject, change how parts are selected by name and where the camera goes.
- The cars are fictional and their performance figures are calculated. The light running along the shafts and the turning pulleys are effects.

## 📄 License

Code and documents are [MIT](LICENSE). The font has its own license: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
