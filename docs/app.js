import {notes, filmSeconds, versions, rules, cars, chapters, t} from "./text.js"
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const q = new URLSearchParams(location.search)
const L = q.get("lang") === "en" ? "en" : "ja", T = t[L]
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches

document.documentElement.lang = L
document.title = T.title
$$("[data-t]").forEach(e => e.textContent = T[e.dataset.t])
$("#lang").textContent = T.lang
$("#lang").href = L === "en" ? "?lang=ja" : "?lang=en"
$("#lang").lang = L === "en" ? "ja" : "en"

// Silent loops play only while they are on screen.
const loops = new Set()
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !calm) e.target.play().catch(() => {}); else e.target.pause()
}), {threshold: .25})
for (const v of [$("#hero"), $("#vv")]) seen.observe(v), loops.add(v)
if (calm) $("#hero").removeAttribute("autoplay"), $("#hero").pause(), $("#vv").controls = true

// Four attempts
function version(k) {
  const v = $("#vv"), [, , bad, next] = versions[k][L]
  v.poster = `media/v${k + 1}.jpg`
  v.src = `media/v${k + 1}.mp4`
  v.setAttribute("aria-label", versions[k][L].slice(0, 2).join(" "))
  if (!calm && v.getBoundingClientRect().top < innerHeight) v.play().catch(() => {})
  const n = $("#vnote")
  n.replaceChildren()
  if (bad) n.append(Object.assign(document.createElement("em"), {textContent: bad}))
  n.append(next)
  $$("#vtabs button").forEach((b, i) => b.setAttribute("aria-pressed", i === k))
}
versions.forEach((v, k) => {
  const b = document.createElement("button")
  b.append(Object.assign(document.createElement("b"), {textContent: v[L][0]}), Object.assign(document.createElement("span"), {textContent: v[L][1]}))
  b.onclick = () => version(k)
  $("#vtabs").append(b)
})
version(+(q.get("v") || 1) - 1)

// The look
rules.forEach(([name, words]) => {
  const f = document.createElement("figure"), c = document.createElement("figcaption")
  c.append(Object.assign(document.createElement("h3"), {textContent: words[L][0]}), Object.assign(document.createElement("p"), {textContent: words[L][1]}))
  f.append(Object.assign(new Image(1280, 720), {src: `media/look-${name}.jpg`, alt: "", loading: "lazy"}), c)
  $("#rules").append(f)
})
$("#lookmore").href = `https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/playbook/${L}/0-look.md`

// The film with notes
const film = $("#fv")
let now = -1
const ends = notes.map((n, i) => i + 1 < notes.length ? notes[i + 1][0] : filmSeconds)
notes.forEach((n, i) => {
  const b = document.createElement("button")
  b.style.flex = ends[i] - n[0]
  b.setAttribute("aria-label", n[2][L][0])
  b.title = n[2][L][0]
  b.append(document.createElement("i"))
  b.onclick = () => { film.currentTime = n[0] + .05; show(i); film.play().catch(() => {}) }
  $("#bar").append(b)
})
function show(i) {
  if (i === now) return
  now = i
  const [title, see, how] = notes[i][2][L], a = $("#note a")
  $("#note h3").textContent = title
  $("#note .see").textContent = see
  $("#note .how").textContent = how
  a.href = L === "en" ? notes[i][1].replace("/ja/", "/en/") : notes[i][1]
  a.textContent = `${T.see}: ${a.href.split("/").pop()}`
  $$("#bar button").forEach((b, k) => k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"))
}
function follow() {
  const s = film.currentTime
  let i = notes.length - 1
  while (i && notes[i][0] > s) i--
  show(i)
  $$("#bar button").forEach((b, k) => b.style.setProperty("--p", Math.min(1, Math.max(0, (s - notes[k][0]) / (ends[k] - notes[k][0])))))
}
film.addEventListener("timeupdate", follow)
film.addEventListener("seeked", follow)
show(0)
if (q.has("t")) film.addEventListener("loadedmetadata", () => film.currentTime = +q.get("t"), {once: true})

// One scene, taken apart. Picture clock leads; the sound loops from the same moment.
const raw = $("#raw"), words = $("#words")
words.src = `media/floor-words.mp4`
let audio, gains, sources = [], on = false
async function sounds() {
  audio = new AudioContext()
  const load = async f => audio.decodeAudioData(await (await fetch(f)).arrayBuffer())
  const buffers = await Promise.all(["media/floor-effects.mp3", "media/floor-music.mp3"].map(load))
  gains = buffers.map(b => { const g = audio.createGain(); g.connect(audio.destination); g.buffer = b; return g })
}
const level = () => gains?.forEach((g, i) => g.gain.setTargetAtTime([$("#kf"), $("#km")][i].checked ? 1 : 0, audio.currentTime, .03))
function start() {
  sources.forEach(s => s.stop())
  sources = gains.map(g => {
    const s = audio.createBufferSource()
    s.buffer = g.buffer
    s.connect(g)
    s.start(0, Math.min(raw.currentTime, g.buffer.duration - .05))
    return s
  })
}
async function run(play) {
  on = play
  $("#lplay").textContent = play ? T.lstop : T.lplay
  if (!play) { raw.pause(); words.pause(); sources.forEach(s => s.stop()); sources = []; return }
  if (!audio) await sounds()
  await audio.resume()
  level()
  raw.loop = words.loop = false
  words.currentTime = raw.currentTime = 0
  await Promise.all([raw.play(), words.play()])
  start()
}
raw.addEventListener("ended", () => on && run(true))
raw.addEventListener("timeupdate", () => { if (Math.abs(raw.currentTime - words.currentTime) > .08) words.currentTime = raw.currentTime })
$("#lplay").textContent = T.lplay
$("#lplay").onclick = () => run(!on).catch(() => { on = false; $("#lplay").textContent = T.lplay })
$("#kw").onchange = e => words.classList.toggle("on", e.target.checked)
$("#kf").onchange = $("#km").onchange = level
new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && on) run(false) })).observe(raw)

// Three cars, same method. The films are served by the CAD repository's demo.
const CAD = "https://sunwood-ai-labs.github.io/ai-rally-cars-cadquery/"
function car(k) {
  const v = $("#cv"), [file, poster] = cars[k]
  v.poster = `media/${poster}.jpg`
  v.src = `${CAD}media/${file}-making.mp4`
  v.setAttribute("aria-label", cars[k][2])
  $$("#ctabs button").forEach((b, i) => b.setAttribute("aria-pressed", i === k))
}
cars.forEach((c, k) => {
  const b = document.createElement("button")
  b.append(Object.assign(document.createElement("b"), {textContent: c[2]}), Object.assign(document.createElement("span"), {textContent: c[3][L]}))
  b.onclick = () => car(k)
  $("#ctabs").append(b)
})
car(1)
$("#cad").href = `${CAD}?lang=${L}`
chapters.forEach(([file, words]) => {
  const li = document.createElement("li"), a = document.createElement("a")
  a.href = `https://github.com/Sunwood-ai-labs/dark-studio-xray-making-film/blob/main/playbook/${L}/${file}.md`
  a.append(Object.assign(document.createElement("b"), {textContent: words[L][0]}), Object.assign(document.createElement("span"), {textContent: words[L][1]}))
  li.append(a)
  $("#chapters").append(li)
})
document.body.dataset.ready = "1"
