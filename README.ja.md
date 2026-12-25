<div align="center">

<img src="assets/readme/header.ja.png" alt="ガラスのように透けた車の床だけが赤く光る場面と、「暗闇スタジオ・透視のメイキング動画」の文字" width="100%">

# Dark Studio X-ray Making Film

設計の途中の記録から、Blenderでメイキング動画を作るAIエージェント用スキルと、そのショーケースです。暗いスタジオに題材を浮かべ、透かして中を見せながら、部品0から完成までを1本にします。ショーケースでは、架空のラリーカー3台の動画を、全場面のコマと描いたコードつきで公開しています。

[![CI status](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/actions/workflows/ci.yml) [![Latest release](https://img.shields.io/github/v/release/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/releases/latest) [![MIT license](https://img.shields.io/github/license/Sunwood-ai-labs/dark-studio-xray-making-film)](https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/LICENSE)

[![English README](https://img.shields.io/badge/README-English-b3202c)](README.md) [![日本語 README](https://img.shields.io/badge/README-日本語-b3202c)](README.ja.md) [![デモ](https://img.shields.io/badge/Live-解説つき動画-e0902f)](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=ja)

</div>

## 🏁 ショーケース：ラリーカー3台

| KAGARI 86 | HITOKOBU DR41 | KIRISAME 13 |
|---|---|---|
| [![KAGARI 86の動画を見る](docs/media/kagari.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kagari86-making.mp4) | [![HITOKOBU DR41の動画を見る](docs/media/hitokobu.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/hitokobu41-making.mp4) | [![KIRISAME 13の動画を見る](docs/media/kirisame.jpg)](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/media/kirisame13-making.mp4) |
| [場面の設定](film/one_opus.py) | [場面の設定](film/one_sonnet.py) | [場面の設定](film/one_glm.py) |

3本の動画を作ったコードを、そのまま [film/](film/README.md) に入れました。画像を押すと、音つきの動画が開きます。

車は、姉妹リポジトリ [AI Rally Cars in CadQuery](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery/blob/main/README.ja.md) で設計したものです。

## 🤖 スキルを入れて、頼む

```bash
npx skills add Sunwood-ai-labs/dark-studio-xray-making-film
```

どのエージェントの、どのフォルダに入れるかは途中で選べます。手で入れるときは、このリポジトリをクローンしてフォルダを1つコピーします。それだけで使えます。

```bash
cp -r skills/dark-studio-xray-making-film ~/.claude/skills/     # Claude Code
cp -r skills/dark-studio-xray-making-film ~/.codex/skills/      # Codex
```

設計データのあるフォルダで、エージェントにこう頼みます。

> この設計の履歴から、暗闇スタジオ・透視スタイルのメイキング動画を作って

設計がこれからなら、先に記録を頼みます。

> これから設計を始めます。あとで暗闇スタジオ・透視スタイルの動画にできるよう、版ごとに残しておいて

## 🧭 スキルがやること

| 手順 | エージェントがすること | 手元に残るもの |
|---|---|---|
| 1. 記録 | 途中の版を探す。設計前なら、残す仕組みを先に作る | 部品数と理由の付いた、版の一覧 |
| 2. 話 | 本当にあった失敗を2〜3個選び、場面を並べる | 秒数と見出しの入った場面表 |
| 3. 見た目 | 光、ガラス、色、文字、カメラの値を当てはめる | 題材に合わせた設定 |
| 4. 静止画 | 1場面に2枚ずつ描き、読み取れない所を直す | 本番の前に確認できる一覧画像 |
| 5. 描画 | 数コマで時間を測り、途中から再開できる形で描く | 全コマ |
| 6. 文字と音 | 字幕、場面表に合わせた効果音、曲を重ねる | 1本にまとめたMP4 |
| 7. 確認 | コマ数を数え、画面の数字を記録と照らす | 完成した動画と、演出した所の一覧 |

**用意するもの**は、Blender 4.5、ffmpeg、Python、そして途中の版が残った設計です。番号付きのファイル、コミット、書き出したデータのどれでも使えます。[kit/import_versions.py](kit/import_versions.py) がGLB、FBX、OBJ、PLY、STL、Blenderのファイルを読みます。ほかの形式は、先に書き出しが要ります。標準はNVIDIA RTXのGPUで、ほかの装置は `DEVICE` で選びます。完成品のモデルしかないときは、組み立ての動画を作り、過程は見せられないと伝えます。手順の全文は [SKILL.md](skills/dark-studio-xray-making-film/SKILL.md) にあります。

## 🌑 スタイル：暗闇スタジオ・透視

**ほぼ黒い空間に題材だけを浮かべ、細い光の筋で形を描き、1つの場面に短い1文だけを添える。**

| | |
|---|---|
| ![暗闇で光が車体をなぞる](docs/media/look-light.jpg)<br>**光の筋で形を描く** | ![透けた車の、失敗した床だけが赤い](docs/media/look-colour.jpg)<br>**変わった所だけ色を付ける** |
| ![広く空けた画面に1文だけ](docs/media/look-words.jpg)<br>**1文だけ。箱は置かない** | ![透けた車の中の駆動軸](docs/media/look-glass.jpg)<br>**透かして中を見せる** |

8つの決まりとその理由、外れたときの見分け方を [0章](playbook/ja/0-look.md) にまとめました。AIにそのまま渡せる依頼文は [prompts/look.md](prompts/look.md) です。

## 🎞️ ショーケース：全場面のコマ

KAGARI 86の全23場面です。1920×1080、毎秒30コマ、合計3,648コマで、121.6秒になります。

| | | |
|---|---|---|
| ![完成した車を先に見せる](docs/media/frames/01-reveal.jpg)<br>**0:00.0** 7.0秒・210コマ<br>完成した車を先に見せる | ![車輪と灯りに寄る](docs/media/frames/02-close.jpg)<br>**0:07.0** 7.2秒・216コマ<br>車輪と灯りに寄る | ![数字から線、線から最初の塊へ](docs/media/frames/03-code.jpg)<br>**0:14.2** 10.5秒・315コマ<br>数字から線、線から最初の塊へ |
| ![塊をくり抜き、ドアと窓を切る](docs/media/frames/04-b02.jpg)<br>**0:24.7** 2.8秒・84コマ<br>塊をくり抜き、ドアと窓を切る | ![床と骨格](docs/media/frames/05-b03.jpg)<br>**0:27.5** 2.6秒・78コマ<br>床と骨格 | ![乗員を守るかご](docs/media/frames/06-b04.jpg)<br>**0:30.1** 2.0秒・60コマ<br>乗員を守るかご |
| ![失敗1：床に穴。1枚板に直す](docs/media/frames/07-f1.jpg)<br>**0:32.1** 5.2秒・156コマ<br>失敗1：床に穴。1枚板に直す | ![エンジンと動力系](docs/media/frames/08-b05.jpg)<br>**0:37.3** 2.0秒・60コマ<br>エンジンと動力系 | ![足回りとブレーキ](docs/media/frames/09-b06.jpg)<br>**0:39.3** 1.6秒・48コマ<br>足回りとブレーキ |
| ![車輪](docs/media/frames/10-b07.jpg)<br>**0:40.9** 1.6秒・48コマ<br>車輪 | ![計器とひさし](docs/media/frames/11-b08.jpg)<br>**0:42.5** 1.8秒・54コマ<br>計器とひさし | ![ハンドル、ペダル、座席](docs/media/frames/12-b10.jpg)<br>**0:44.3** 2.0秒・60コマ<br>ハンドル、ペダル、座席 |
| ![失敗2：座面が170mm長い](docs/media/frames/13-f2.jpg)<br>**0:46.3** 5.2秒・156コマ<br>失敗2：座面が170mm長い | ![外装をかぶせ、灯りを前へ](docs/media/frames/14-b13.jpg)<br>**0:51.5** 3.0秒・90コマ<br>外装をかぶせ、灯りを前へ | ![ゼッケンと模様](docs/media/frames/15-b15.jpg)<br>**0:54.5** 2.6秒・78コマ<br>ゼッケンと模様 |
| ![失敗3：灯りが浮いている](docs/media/frames/16-f3.jpg)<br>**0:57.1** 5.4秒・162コマ<br>失敗3：灯りが浮いている | ![駆動方式を考え直す](docs/media/frames/17-rethink.jpg)<br>**1:02.5** 9.5秒・285コマ<br>駆動方式を考え直す | ![軸が回り、力が後ろへ](docs/media/frames/18-eng.jpg)<br>**1:12.0** 5.6秒・168コマ<br>軸が回り、力が後ろへ |
| ![走る向きに車輪が回る](docs/media/frames/19-drive.jpg)<br>**1:17.6** 10.0秒・300コマ<br>走る向きに車輪が回る | ![10回の見直し](docs/media/frames/20-shots.jpg)<br>**1:27.6** 7.5秒・225コマ<br>10回の見直し | ![480の部品が集まる](docs/media/frames/21-asm.jpg)<br>**1:35.1** 11.0秒・330コマ<br>480の部品が集まる |
| ![運転席へ入る](docs/media/frames/22-cabin.jpg)<br>**1:46.1** 9.0秒・270コマ<br>運転席へ入る | ![走り去り、名前で終わる](docs/media/frames/23-end.jpg)<br>**1:55.1** 6.5秒・195コマ<br>走り去り、名前で終わる |  |

- 部品が増える場面は1.6〜3.0秒、失敗の場面は5.2〜5.4秒です。
- 0:14.2から1:02.5までは、カメラが1本の道を通り続けます。通る点は [one_opus.py](film/one_opus.py) の `CAM` にあります。
- 背景が白くなるのは、480の部品が集まる場面だけです。

## 🎬 ショーケース：解説つきの動画

[解説つきで動画を見る](https://sunwood-ai-labs.github.io/dark-studio-xray-making-film/?lang=ja)。再生に合わせて、いまの場面の作り方とコードへのリンクが切り替わります。4回の作り直しの見比べと、1つの場面を、画、文字、効果音、曲に分けて確かめることもできます。

<img src="assets/readme/demo-desktop.ja.png" alt="パソコンで開いたデモ。後輪へ力が届く場面の動画と、その作り方が並ぶ" width="100%">

<p align="center"><img src="assets/readme/demo-mobile.ja.png" alt="スマホで開いた同じ動画と作り方" width="300"></p>

## 📣 ショーケース：実際のX投稿

KAGARI 86の動画は、制作の裏側と一緒にXへ投稿しました。画像は動画の場面で、押すと投稿が開きます。

| | | |
|---|---|---|
| [![動画の本編。音つきで約2分](docs/media/frames/21-asm.jpg)](https://x.com/hAru_mAki_ch/status/2136358123023806469)<br>[動画の本編。音つきで約2分](https://x.com/hAru_mAki_ch/status/2136358123023806469) | [![AIが途中で保存していた画像](docs/media/frames/04-b02.jpg)](https://x.com/hAru_mAki_ch/status/2136358126396018834)<br>[AIが途中で保存していた画像](https://x.com/hAru_mAki_ch/status/2136358126396018834) | [![ライト4つが宙に浮いていた失敗](docs/media/frames/16-f3.jpg)](https://x.com/hAru_mAki_ch/status/2136358129369833696)<br>[ライト4つが宙に浮いていた失敗](https://x.com/hAru_mAki_ch/status/2136358129369833696) |
| [![四輪駆動をやめた理由](docs/media/frames/17-rethink.jpg)](https://x.com/hAru_mAki_ch/status/2136358131898950132)<br>[四輪駆動をやめた理由](https://x.com/hAru_mAki_ch/status/2136358131898950132) | [![最初の版と完成版の見比べ](docs/media/frames/01-reveal.jpg)](https://x.com/hAru_mAki_ch/status/2136358140295909694)<br>[最初の版と完成版の見比べ](https://x.com/hAru_mAki_ch/status/2136358140295909694) | [![動画にするために残しておく5つ](docs/media/frames/03-code.jpg)](https://x.com/hAru_mAki_ch/status/2136358142934159633)<br>[動画にするために残しておく5つ](https://x.com/hAru_mAki_ch/status/2136358142934159633) |

## 🔁 ショーケース：この形になるまでの4本

| | |
|---|---|
| ![説明の帯と小窓がある1本目](docs/media/v1.jpg)<br>**1本目 54.5秒**<br>資料に見えた | ![明るいスタジオの2本目](docs/media/v2.jpg)<br>**2本目 61.7秒**<br>完成品の紹介に見えた |
| ![過程を説明する3本目](docs/media/v3.jpg)<br>**3本目 138.8秒**<br>過程は伝わるが、長くて画がそろわない | ![透けた車の床だけが赤い4本目](docs/media/v4.jpg)<br>**4本目 121.6秒**<br>作る過程は暗い部屋で、カメラを止めずに。失敗も見せる |

毎回何が問題で、何を変えたかは [2章](playbook/ja/2-story.md) にあります。

## 🚗 動画に出てくる車

車そのもののCADコードと設計の記録は、姉妹リポジトリの [AI Rally Cars in CadQuery](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery/blob/main/README.ja.md) にあります。[3Dデモ](https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/?lang=ja) では、ブラウザで車を組み立てられます。

[![CADのリポジトリを開く。赤、黄色、紫のラリーカー3台](https://raw.githubusercontent.com/Sunwood-ai-labs/ai-rally-cars-cadquery/main/assets/readme/header.ja.png)](https://github.com/Sunwood-ai-labs/ai-rally-cars-cadquery/blob/main/README.ja.md)

## 📖 スキルに入っている手引き

エージェントが手順ごとに読む資料です。人が読んでも分かるように書いてあります。

0. [この見た目を、言葉にする](playbook/ja/0-look.md)：画を見て確かめられる8つの決まり
1. [途中を残す](playbook/ja/1-record.md)：版ごとに何を保存しておくか
2. [話を組む](playbook/ja/2-story.md)：場面の順番、失敗の選び方、見出しの短さ
3. [画を作る](playbook/ja/3-picture.md)：光、透視、失敗、カメラ、動く部品
4. [文字と音](playbook/ja/4-words-and-sound.md)：あとから重ねる文字、計算で作る効果音、曲の頼み方
5. [描いて、確かめる](playbook/ja/5-render-and-check.md)：静止画から始め、分けて描き、ちらつきを探す

## ▶️ ショーケースの動画を描く

3台の動画のコードは、別の題材で作るときの出発点になります。

[uv](https://docs.astral.sh/uv/)、Blender 4.5、NVIDIA RTXのGPU、ffmpegが必要です。Windowsでは Git Bash を使います。

```bash
git clone https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film
cd dark-studio-xray-making-film
uv sync
export BLENDER=/path/to/blender PY=$PWD/.venv/Scripts/python.exe   # Linuxでは .venv/bin/python
$PY film/get.py kagari86          # 途中の版と曲を取ってくる（約400MB）
cd film
"$BLENDER" -b -P one.py -- opus still f1:1.8          # まず1枚
bash render.sh opus 2                                 # 全コマ。途中で止めても続きから描ける
bash build.sh opus ../kagari.mp4 music/kagari86.wav 0.3
```

コードの中では、KAGARIを `opus`、HITOKOBUを `sonnet`、KIRISAMEを `glm` と呼んでいます。ファイルごとの役割は [film/README.md](film/README.md) にあります。

## 🧰 使ったもの

| 役割 | 使ったもの |
|---|---|
| 形を作り、途中を残す | CadQuery 2.8、[kit/rallykit.py](kit/rallykit.py)（cadquery、moderngl、trimeshは別に入れる） |
| ほかで作った版を取り込む | Blenderで動く [kit/import_versions.py](kit/import_versions.py) |
| 画を描く | Blender 4.5のCycles。1コマ24サンプル＋ノイズ除去 |
| 文字を重ねる | Python 3.12、Pillow、書体はKaisei Decol |
| 効果音 | NumPyとSciPyで計算 |
| 曲 | Lyria 4 |
| 1本にまとめる | ffmpeg |

## 📁 フォルダの中身

```text
skills/     スキル本体。SKILL.mdと参照資料
playbook/   参照資料の元になる手引き（日本語・英語）
film/       ショーケースの動画を作ったコード。場面、文字、音、組み立て
kit/        途中の版を残す道具と、ほかで作った版を取り込む道具
prompts/    見た目と曲の依頼文
docs/       GitHub Pagesのショーケース
```

## 📐 確かめたこと

- 空のプロジェクトで `npx skills add` を実行し、Claude Code用にスキルの全ファイルが入ることを確認しました。
- 先に3本の動画を作り、そのやり方をスキルにまとめました。スキルを使って別の題材の動画を作る確認は、まだしていません。
- `film/` のコードをこの配置で動かし、3台とも静止画を描きました。同じ瞬間を公開中の動画のコマと比べ、同じ画になりました。全編を最初から描き直す確認は、この配置ではしていません。
- `kit/import_versions.py` は、KAGARI 86から書き出したGLB 2版（416部品と480部品）で試しました。[film/first.py](film/first.py) で、そのままの姿と透かした姿をRTXのGPUで描きました。CPUでは、そのままの姿を1枚描いています。
- READMEの時刻とコマ数、スキルに同梱した手引きは、コードと食い違うと自動の検査で止まります。
- 動かしたのはWindows 11とNVIDIAのGPUです。ほかの環境では試していません。
- コードは3台の車に合わせて書いてあります。ほかの題材では、部品名の選び方とカメラの位置を書き換えます。
- 車は架空で、性能は計算値です。軸を流れる光と滑車の回転は映像の演出です。

## 📄 ライセンス

コードと文書は [MIT](LICENSE) です。書体は元のライセンスに従います。[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を見てください。
