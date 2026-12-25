"""get.py kagari86|hitokobu41|kirisame13 : 動画に使う、途中の版と曲をリリースから取ってくる（標準ライブラリだけ）
Download the saved versions and the music used by one film."""
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
URL = "https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery/releases/download/v1.0.0/"
CARS = ("kagari86", "hitokobu41", "kirisame13")


def get(name):
    out = ROOT / "download" / name
    if not out.exists():
        out.parent.mkdir(exist_ok=True)
        half = out.with_suffix(".part")

        def show(blocks, size, total):
            print(f"\r{name} {min(100, 100 * blocks * size // max(1, total))}%", end="", flush=True)
        urllib.request.urlretrieve(URL + name, half, show)
        half.replace(out)
        print()
    return out


def unpack(name, folder):
    with zipfile.ZipFile(get(name)) as z:
        z.extractall(folder)


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in CARS:
        sys.exit(__doc__)
    unpack(f"{sys.argv[1]}-checkpoints.zip", ROOT)
    unpack("film-music.zip", ROOT)
    print("ready:", ROOT / "cars" / sys.argv[1] / "checkpoints")
