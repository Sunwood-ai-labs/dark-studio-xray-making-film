const own = "https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/"

// start second in the film, link, then per language: title, what you see, how it is made
export const notes = [
  [0, own + "film/studio.py", {
    ja: ["完成形を、先に見せる", "暗闇で光が車体をなぞり、灯りがともる。", "背景はほぼ黒。床は遠くほど背景と同じ色に溶かし、部屋の境目を消す。細長い光を上と横と後ろに置き、曲面に映る筋で形を伝える。"],
    en: ["Show the finished thing first", "Light runs along the body in the dark, then the lamps come on.", "The background is almost black and the floor melts into it, so the room has no edges. Long, thin lights above, beside and behind draw the shape as reflections."]}],
  [14.2, own + "film/one_opus.py", {
    ja: ["0に戻す", "部品0。数字が打たれ、線が伸び、最初の塊になる。", "線の座標は、最初の版のコードにあった値。最後に走査の面を通し、線を本物の形へ置き換える。"],
    en: ["Go back to zero", "Zero parts. Numbers are typed, lines grow, and the first volume appears.", "The lines use the coordinates in the first version of the code. A scan plane then replaces them with the real shape."]}],
  [24.7, own + "film/story.py", {
    ja: ["新しい部品だけ、光らせる", "切り分け、骨格、と部品が増えていく。", "前の版との差を取り、増えた部品だけを上から降ろす。着いた直後だけ琥珀色に光らせ、すぐ元の色へ戻す。"],
    en: ["Light up only what is new", "The body is cut open and a frame grows inside.", "Compare each version with the one before. Only the added parts come down from above, glow amber as they land, and return to their own colour."]}],
  [32.1, own + "film/story.py", {
    ja: ["失敗は、透かして赤く", "床に穴があいた。車がガラスになり、床だけが赤い。", "失敗した版と直した版を両方読み込む。問題の部品以外をガラスに替え、赤い部品を抜き、直した部品を降ろす。"],
    en: ["Glass for the rest, red for the failure", "There is a hole in the floor. The car turns to glass and only the floor is red.", "Load the failed version and the fixed one together. Turn everything else to glass, lift the red part out and lower the corrected one."]}],
  [37.3, own + "film/one_opus.py", {
    ja: ["カメラを、止めない", "エンジン、足回り、座席、外装。場面が変わっても、カメラは回り続ける。", "作る過程の48秒間（0:14から1:02まで）を、1本の道でつなぐ。通る点だけを決め、行き過ぎない補間で結ぶ。"],
    en: ["Never stop the camera", "Engine, suspension, seats, body. Scenes change, but the camera keeps moving around the car.", "One path covers 48 seconds of making. Set the points to pass and join them with an interpolation that does not overshoot."]}],
  [62.5, own + "film/rig.py", {
    ja: ["理由を、1つだけ見せる", "前輪の駆動を外す。回る軸を伝って、力が後輪へ届く。", "車輪と軸は、設計データの回転軸で回す。つるつるの軸は回って見えないので、光の筋を足した。これは映像の演出。"],
    en: ["Explain one reason", "The front drive is removed. Power travels down the turning shaft to the rear wheels.", "Wheels and shafts turn around the axes in the design. A smooth shaft does not look as if it turns, so streaks of light were added. They are an effect."]}],
  [87.6, own + "film/one.py", {
    ja: ["撮って、見て、直す", "10回の見直しが、シャッターのように切り替わる。", "途中の版を、角度を変えて1つずつ読み込む。切り替わる瞬間だけ光を2.5倍にして、すぐ戻す。"],
    en: ["Look, then fix", "Ten rounds of review flip past like camera shots.", "Load one saved version after another, each from a new angle. At every cut the lights jump to 2.5 times their level and fall back at once."]}],
  [95.1, own + "playbook/ja/5-render-and-check.md", {
    ja: ["全部の部品が、1つになる", "480の部品が宙に浮き、1台に組み上がる。", "同じ形をもう1つ、床の遠く下に置く。動かすたびに起きていた計算の下準備が消え、1コマ9.5秒が3.2秒になった。"],
    en: ["Every part becomes one", "480 parts hang in the air and come together as one car.", "A second copy of the shape sits far below the floor. It stops the renderer from preparing the parts again on every frame: 9.5 seconds became 3.2."]}],
  [106.1, own + "film/scene.py", {
    ja: ["使う人の場所で、終わる", "ドアが開き、運転席へ。針が振れ、最後は暗闇へ走り去る。", "ドアは蝶番の位置で回し、カメラは設計データの運転者の目まで進める。最後にもう一度、名前と3つの数字。"],
    en: ["End in the user's place", "The door opens and we sit down. The needles move, and the car drives off into the dark.", "The door turns on its hinge, and the camera travels to the driver's eye point from the design. The name and three numbers close the film."]}],
]
export const filmSeconds = 121.6

export const versions = [
  {ja: ["1本目", "説明の帯と小窓", "資料に見える。目が、車より枠へ行く。", "枠を全部外し、暗いスタジオで光を当てた。"], en: ["First", "Bars and a window", "It looks like a report. The eye goes to the frames, not the car.", "Next: remove every frame and light the car in a dark studio."]},
  {ja: ["2本目", "光と質感", "きれいだが、完成品の紹介に見える。", "部品0から始まる過程を足した。"], en: ["Second", "Light and texture", "Beautiful, but it introduces a finished product.", "Next: add the making, starting from zero parts."]},
  {ja: ["3本目", "過程を全部", "過程は伝わる。でも白と黒が入れ替わり、説明も長い。", "2本目の画に、過程を溶け込ませた。"], en: ["Third", "The whole process", "The making is clear, but white and black keep switching and the words run long.", "Next: melt the process into the look of the second film."]},
  {ja: ["4本目", "1つの部屋、1本の道", "", "作る過程は暗いスタジオで、カメラを止めずに見せる。失敗もそのまま入れた。"], en: ["Fourth", "One room, one path", "", "The making happens in one dark studio with a camera that never stops, failures included."]},
]

export const rules = [
  ["light", {ja: ["光の筋で、形を描く", "細長い光を上と横と後ろに置く。曲面に映る筋の曲がり方で、丸みが分かる。"], en: ["Lines of light draw the shape", "Long, thin lights sit above, beside and behind. The bend of each reflection shows the curve."]}],
  ["colour", {ja: ["変わった所だけ、色を付ける", "新しい部品は琥珀などの差し色、失敗した部品は赤。ほかの場所に合図の色は使わない。"], en: ["Colour marks what changed", "New parts take one accent, such as amber. Failed parts turn red. No other signal colours."]}],
  ["words", {ja: ["1文だけ。箱は置かない", "白い細身の文字を1つ。帯も枠も札も外し、周りを空けておく。"], en: ["One sentence, no boxes", "Slim white letters, once per scene. No bars, frames or badges, just empty space."]}],
  ["glass", {ja: ["透かして、中を見せる", "別の図に切り替えない。車体を縁だけ光るガラスに変え、見せたい部品を残す。"], en: ["Glass shows what is inside", "No cut to a diagram. The body turns to glass with bright edges and the part in question stays."]}],
]

export const cars = [
  ["kagari86", "kagari", "KAGARI 86", {ja: "夜の山道、480部品", en: "Night mountain road, 480 parts"}],
  ["hitokobu41", "hitokobu", "HITOKOBU DR41", {ja: "何日も走る砂漠、606部品", en: "Days across a desert, 606 parts"}],
  ["kirisame13", "kirisame", "KIRISAME 13", {ja: "雨の林道、491部品", en: "Forest road in the rain, 491 parts"}],
]

export const chapters = [
  ["0-look", {ja: ["見た目を、言葉にする", "画を見て確かめられる8つの決まり"], en: ["Put the look into words", "Eight rules you can check"]}],
  ["1-record", {ja: ["途中を残す", "版ごとに何を保存しておくか"], en: ["Record the work", "What to save for every version"]}],
  ["2-story", {ja: ["話を組む", "場面の順番、失敗の選び方、見出しの短さ"], en: ["Build the story", "Scene order, choosing failures, short headlines"]}],
  ["3-picture", {ja: ["画を作る", "光、透視、失敗、カメラ、動く部品"], en: ["Make the picture", "Light, x-rays, failures, camera, moving parts"]}],
  ["4-words-and-sound", {ja: ["文字と音", "あとから重ねる文字、計算で作る効果音、曲の頼み方"], en: ["Words and sound", "Captions on top, calculated effects, asking for music"]}],
  ["5-render-and-check", {ja: ["描いて、確かめる", "静止画から始め、分けて描き、ちらつきを探す"], en: ["Render and check", "Start with stills, split the work, hunt for flicker"]}],
]

export const t = {
  ja: {title: "暗闇スタジオ・透視のメイキング動画スキル", skip: "本文へ", brand: "Dark Studio X-ray", lang: "English",
    h1: "設計の記録を、メイキング動画に", lead: "暗いスタジオで題材を透かし、部品0から完成までを1本にする、AIエージェント用スキルとショーケースです。", go: "スキルを入れる", go2: "動画で見る",
    uh: "入れて、頼む", up: "コマンドを1つ実行し、設計データのあるフォルダで頼みます。途中の版を調べ、話を組み、静止画を見せてから動画を描きます。", ask: "この設計の履歴から、暗闇スタジオ・透視スタイルのメイキング動画を作って", un: "Blender 4.5、ffmpeg、Python と、途中の版が残った設計を使います。", ua: "スキルの手順を全部読む",
    vh: "4回、作り直した", vp: "同じ車の、同じ「できていく」場面です。",
    kh: "暗闇スタジオ・透視スタイル", kp: "ほぼ黒い空間に題材だけを浮かべ、細い光の筋で形を描き、1つの場面に短い1文だけを添える。", ka: "8つの決まりと、AIに渡せる依頼文を読む",
    fh: "場面ごとに、作り方", fp: "再生すると、いまの場面の作り方に切り替わります。下の線を押すと、その場面へ飛びます。",
    xp: "この動画のX投稿と、制作の裏側を読む", lh: "1つの場面を、ほどく", lp: "床が赤く光る5.2秒。文字と音は、描き終えた画にあとから重ねています。", lplay: "再生", lstop: "止める", kw: "文字", kf: "効果音", km: "曲",
    cad: "車の3Dデモで、部品を組み立ててみる", ph: "同じ作り方で、3台", pp: "設計したAIも、走る場所も違う3台です。光と文字の決まりは変えず、話とカメラだけを車に合わせました。",
    pj: "場面は、短い表で書きます。「4番の版の床が壊れていて、5番で直る」。部品数、光る部品、効果音の時刻は、記録とこの表から決まります。",
    rh: "スキルに入っている手引き", rp: "ショーケースの3台の動画も、手元で描き直せます。",
    foot: "車は架空の設計です。画面の性能は計算値です。", cars: "車3台のCADコードと設計の記録（GitHub）", see: "コードを見る"},
  en: {title: "Dark Studio X-ray Making Film: an agent skill", skip: "Skip to content", brand: "Dark Studio X-ray", lang: "日本語",
    h1: "Turn a design history into a making film", lead: "An agent skill for Blender, and its showcase. The skill lights the subject in a dark studio, turns it to glass and builds it from zero parts to the finished thing.", go: "Install the skill", go2: "See the film",
    uh: "Install it and ask", up: "Run one command, then ask in the folder that holds the design. The agent finds the saved versions, builds the story and shows you stills before it renders.", ask: "Make a Dark Studio X-ray making film from this design history.", un: "You need Blender 4.5, ffmpeg, Python and a design with saved versions.", ua: "Read every step of the skill",
    vh: "Made four times", vp: "The same car, in the same scenes of being made.",
    kh: "The style: Dark Studio X-ray", kp: "One subject floats in an almost black space, thin lines of light draw its shape, and each scene carries one short sentence.", ka: "Read the eight rules and a brief for AI agents",
    fh: "How each scene is made", fp: "Press play and the notes follow the film. Press the line below it to jump to a scene. The captions in the film are in Japanese.",
    xp: "Read the post on X and the story behind the film (in Japanese)", lh: "Take one scene apart", lp: "5.2 seconds in which the floor glows red. Words and sound are added after the picture is finished.", lplay: "Play", lstop: "Stop", kw: "Words", kf: "Effects", km: "Music",
    cad: "Build the cars part by part in the 3D demo", ph: "The same method, three cars", pp: "A different AI designed each car for a different road. The rules for light and words stay the same. Only the story and the camera change.",
    pj: "A scene is one line in a table: the floor in version 4 is broken, and version 5 fixes it. The part count, the glowing parts and the times of the sounds follow from the record and this table.",
    rh: "The playbook inside the skill", rp: "You can render the three showcase films yourself, too.",
    foot: "The cars are fictional designs. Performance figures are calculated.", cars: "CAD code and design records of the three cars (GitHub)", see: "See the code"},
}
