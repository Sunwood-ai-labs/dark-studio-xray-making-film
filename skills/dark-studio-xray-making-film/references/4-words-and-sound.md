# 4. Words and sound

## Add the words last

Blender draws no text. Captions go on top of finished frames ([one_titles.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/one_titles.py)). You can reword a line or make another language without drawing a single frame again.

- One typeface. Kaisei Decol sets the Japanese, the Latin letters and the numbers.
- No boxes and no bars. A soft blurred shadow darkens only what is right behind the letters.
- The part count and elapsed time come from the `parts.json` of each version. Nobody types them.
- A car is wide, so words go at the top centre and numbers below it.

## Calculate the sound effects

[sfx_one.py](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/film/sfx_one.py) works out when each sound plays from the table of scene lengths. The picture uses the same table, so they stay together.

| Event | Sound |
|---|---|
| A part lands | A short click, spread slightly left and right |
| The plane passes | Wind-like filtered noise |
| A failure glows | A low chord with notes a semitone apart |
| It is fixed | A metal click and a bright chord |
| Wheels and shafts turn | A low hum that rises with the speed |
| The version changes | A shutter |

## Ask for music with a timetable

If the music is made first, its peaks fall in the wrong places. Fix the scene times, then ask with seconds. The request used for the KAGARI film is [prompts/kagari-music.md](kagari-music.md).

- List what happens at which second, including where it should be quiet.
- Say clearly that there are no voices.
- Make two or three takes, compare their loudness second by second, and keep the one whose peaks and silences match.
- If it is slightly off, move the start. If the length must change, cut by whole bars.

Next: [5. Render and check](5-render-and-check.md)
