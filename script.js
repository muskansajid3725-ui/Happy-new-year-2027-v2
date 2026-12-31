/* ===== EDIT ONLY THIS OBJECT ===== */
const CONFIG = {
  password: "0807",               // exactly 4 digits, keep the quotes
  senderName: "Sajid",        // signs the wish and final screen
  recipientName: "Humaira",       // who the surprise is for
  year: "2027",
  language: "en",                 // page language code, e.g. "en" or "bn"
  heading: "Happy New Year",
  wish: "নতুন বছরের অনেক অনেক শুভেচ্ছা \n\n তোর এই বছরটা অনেক ভালো কাটুক। আল্লহ তোর সব মনের আশা পুরনকরে দিক, তোকে সুস্থ রাখুক, তোর দেখা সব সপ্ন সত্যি হোক  (_আমিন) 🤲",
  promises: [                     // four promises
    "আমি তোকে সবসময় হাসিখুশি রাখবো, তোর সব আবদার পুরন করবো ☺️",
    "আমি যত ব্যাস্তই থাকিনা কেনো, তোর কথা সব সময় শুনবো। তুই যখন ডাকবি তখনি আমাকে পাবি 😊",
    "তোর সব বিপদে তোর পাশে থাকবো, তোর যে কোনো সাহায্য লাগলে বলবি ।",
    "আমি তোকে কখনো হারাতে চাই না, তুই আমার শেষ ভরসা 🥺"
  ],
  question: "Will you be mine in 2027 and forever?",
  yesMessage: "Best answer ever! If you are stay with me, my whole year will be wonderful.",
  noMessage: "Oops, এইটা তোর জন্য না অন্য টা try কর 🙂!",
  lanternWish: "তোর জন্য মন থেকে দোয়া করি তোর পুরো বছরটা ভালো কাটুক, এই বছর ভালো কিছু অর্জন কর, সব সময় হাসিখুশি থাক । তোর রাগের চেয়ে হাসি মুখ টা দেখার ইচ্ছা আমার অনেক। তোকে যেনো পরে বার হাসিখুশি দেখি । আর আল্লাহর কাছে চাওয়া তিনি যেনো তোকে আমার করে দেন 🥹🤍",
  finalMessage: "At all, Happy New Year my secret Love 🤍 Love you for ever 🥹❤️‍🩹!",
  music: { enabled: true, file: "assets/music.mp3", volume: 0.5 },  // file e.g. "assets/music.mp3"; "" = built-in chime
  text: {                         // every label (translate these for another language)
    pageTitle: "A surprise for you", lockTitle: "A surprise for", lockHint: "Enter the 4-digit passcode",
    unlock: "Unlock", clear: "Clear", wrong: "Wrong code! Its your Birthday Date. Try again.",
    tryAgain: "Try again", counting: "Counting down to", makeWish: "Close your eyes and make a wish",
    click: "Click Me", wishTitle: "My wish for you", from: "With love,",
    promiseTitle: "My 4 promises", tap: "Tap each card to open it", openFirst: "Open all four promises first.",
    yes: "YES", no: "NO", ok: "OK", lanternTitle: "Send a wish to the almighty Allah",
    release: "Release Fanus", next: "Continue", replay: "Replay", done: "Sealed with love", sound: "Sound on or off"
  }
};
/* ===== CODE BELOW: no need to edit ===== */
const T = CONFIG.text, $ = s => document.querySelector(s), app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const button = (label, id = "next") => `<button class="btn" id="${id}">${esc(label)}</button>`;
const h = (tag, s, cls = "") => `<${tag} class="${cls}">${esc(s)}</${tag}>`;
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

/* Sound */
let audio, soundOn = CONFIG.music.enabled, loop;
const song = CONFIG.music.file ? new Audio(CONFIG.music.file) : null;
if (song) { song.loop = true; song.volume = CONFIG.music.volume; }
function beep(freq, length = .15, delay = 0) {
  if (!soundOn || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + delay;
  o.frequency.value = freq;
  g.gain.setValueAtTime(CONFIG.music.volume * .2, t);
  g.gain.exponentialRampToValueAtTime(.001, t + length);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + length);
}
const chime = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .4, i * .12));
function music() {
  clearInterval(loop); song?.pause();
  $("#sound").classList.toggle("off", !soundOn);
  if (!soundOn || !audio) return;
  if (song) return song.play().catch(() => {});
  let i = 0; const notes = [523, 659, 784, 659, 587, 698, 880, 698];
  loop = setInterval(() => beep(notes[i++ % 8], .6), 600);
}
function startAudio() {
  if (audio) return;
  const A = window.AudioContext || window.webkitAudioContext;
  if (A) { audio = new A(); music(); }
}

/* Popup */
function popup(message, label = T.ok) {
  const p = $("#popup");
  p.querySelector("p").textContent = message;
  const b = p.querySelector("button");
  b.textContent = label; b.onclick = () => p.hidden = true;
  p.hidden = false; b.focus();
}

/* Screen transitions */
const svg = (body, cls = "art", box = "0 0 100 100") => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${body}</svg>`;
const HEART = "M50 86C-6 50 14 8 50 34C86 8 106 50 50 86Z";
const ICONS = [`<path d="${HEART}"/>`, `<path d="M62 10a42 42 0 1 0 28 66A36 36 0 0 1 62 10Z"/>`,
  `<path d="M50 6l12 30 32 3-25 21 8 32-27-17-27 17 8-32L6 39l32-3Z"/>`, `<circle cx="36" cy="50" r="24" fill="none" stroke="#fff" stroke-width="7"/><circle cx="64" cy="50" r="24" fill="none" stroke="#fff" stroke-width="7"/>`];
const grad = `<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#ffd1ec"/><stop offset="1" stop-color="#e0218a"/></linearGradient></defs>`;
const heart = svg(`${grad}<path fill="url(#g)" d="${HEART}"/>`, "art beat");
function show(html, name) {
  app.innerHTML = html; app.dataset.screen = name;
  app.classList.remove("in", "shake"); void app.offsetWidth; app.classList.add("in");
  app.scrollTop = 0;
}
function go(screen) {
  timers.forEach(clearTimeout); timers = []; parts = []; $("#popup").hidden = true;
  screen();
}
const onNext = screen => $("#next").onclick = () => { chime(); go(screen); };
function burst(x, y, n = 30, c) {
  for (let i = 0; i < n; i++) parts.push({ x, y, c: c || color(), vx: rnd(-2, 2), vy: rnd(-2, 2), g: .02, life: rnd(30, 70) });
}

/* Screens */
function lock() {
  let code = "";
  const padlock = svg(`${grad}<path class="shackle" d="M32 48V30a18 18 0 0 1 36 0v18" fill="none" stroke="#ffe3a3" stroke-width="8" stroke-linecap="round"/><path fill="url(#g)" transform="translate(5 28) scale(.9 .85)" d="${HEART}"/><path fill="#4b1270" d="M50 58a6 6 0 0 1 3 11l2 10H45l2-10a6 6 0 0 1 3-11Z"/>`, "art lockart");
  show(`<div class="halo">${padlock}</div>${h("h2", `${T.lockTitle} ${CONFIG.recipientName}`)}${h("p", T.lockHint)}
  <div class="dots">${"<i></i>".repeat(4)}</div>
  <div class="pad">${[1,2,3,4,5,6,7,8,9,"⌫",0].map(k => `<button data-k="${k}">${k}</button>`).join("")}<button data-k="C" class="small">${esc(T.clear)}</button></div>${button(T.unlock)}`, "lock");
  const draw = () => app.querySelectorAll(".dots i").forEach((d, i) => d.classList.toggle("on", i < code.length));
  app.querySelectorAll("[data-k]").forEach(k => k.onclick = () => {
    const v = k.dataset.k; beep(700, .08);
    code = v === "C" ? "" : v === "⌫" ? code.slice(0, -1) : (code + v).slice(0, 4);
    draw();
  });
  $("#next").onclick = () => {
    if (code === String(CONFIG.password)) {
      app.querySelectorAll("button").forEach(x => x.disabled = true);
      $(".lockart").classList.add("open"); chime();
      const r = $(".lockart").getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, 70);
      return later(() => go(countdown), 1100);
    }
    code = ""; draw(); beep(150, .4);
    app.classList.remove("in", "shake"); void app.offsetWidth; app.classList.add("shake");
    popup(T.wrong, T.tryAgain);
  };
}
function countdown(n = 5) {
  show(`${h("h2", `${T.counting} ${CONFIG.year}`)}<div class="orbit">${svg(`<circle cx="60" cy="60" r="52"/><circle class="run" cx="60" cy="60" r="52"/>`, "ringart", "0 0 120 120")}<b>${n}</b></div>${h("p", T.makeWish)}`, "count");
  app.classList.remove("in"); beep(440 + (5 - n) * 40); burst(W / 2, H / 2, 14);
  later(() => n > 1 ? countdown(n - 1) : go(celebrate), 1000);
}
function celebrate() {
  show(`<div class="rays"></div>${h("h1", CONFIG.heading)}${h("div", CONFIG.year, "year")}${h("h2", CONFIG.recipientName)}${heart}${button(T.click)}`, "party");
  chime(); fireworks(8); confetti(); onNext(wish);
}
function wish() {
  show(`<article class="letter">${h("h2", T.wishTitle)}${h("h3", CONFIG.recipientName)}${h("p", CONFIG.wish, "msg")}${h("p", `${T.from} ${CONFIG.senderName}`, "sign")}<div class="seal">${heart}</div></article>${button(T.click)}`, "wish");
  onNext(promises);
}
function promises() {
  show(`${h("h2", T.promiseTitle)}${h("p", T.tap)}<div class="grid">${CONFIG.promises.map((p, i) => `<button class="flip c${i % 4}"><span>${svg(ICONS[i % 4])}</span>${h("span", p)}</button>`).join("")}</div>${button(T.next)}`, "promise");
  const cards = [...app.querySelectorAll(".flip")];
  cards.forEach(c => c.onclick = e => { c.classList.toggle("open"); c.dataset.seen = 1; beep(880); burst(e.clientX, e.clientY, 18); });
  $("#next").onclick = () => cards.every(c => c.dataset.seen) ? go(surprise) : popup(T.openFirst);
}
const couple = `<div class="moon"><img class="couple" src="assets/couple.svg" alt=""></div>`;
function surprise() {
  show(`${couple}${h("h2", CONFIG.question)}<div class="row">${button(T.yes, "yes")}<button class="ghost" id="no">${esc(T.no)}</button></div>`, "ask");
  let size = 1;
  $("#no").onclick = () => {
    size = Math.min(size + .12, 1.4); $("#yes").style.transform = `scale(${size})`;
    beep(200, .3); popup(CONFIG.noMessage, T.tryAgain);
  };
  $("#yes").onclick = () => {
    show(`<div class="rays"></div>${couple}${h("h2", CONFIG.yesMessage)}${heart}${button(T.next)}`, "yes");
    chime(); fireworks(10); confetti(); onNext(lanternScreen);
  };
}
const lanternArt = svg(`<defs><radialGradient id="l" cx=".5" cy=".85" r=".9"><stop stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffc35a"/><stop offset="1" stop-color="#d9366f"/></radialGradient></defs><path fill="url(#l)" d="M50 6C95 6 96 45 72 112H28C4 45 5 6 50 6Z"/><path fill="none" stroke="#7a1b4b" stroke-opacity=".35" d="M50 6Q18 40 36 112M50 6V112M50 6Q82 40 64 112"/><ellipse cx="50" cy="113" rx="22" ry="4" fill="#6b2142"/><path class="flame" fill="#fff6b0" d="M50 92q12 15 0 21q-12-6 0-21Z"/>`, "lantern", "0 0 100 120");
function lanternScreen() {
  show(`${h("h2", T.lanternTitle)}<div class="night">${lanternArt}</div><p id="said" aria-live="polite"></p>${button(T.release)}`, "sky");
  $("#next").onclick = releaseLantern;
}
function releaseLantern() {
  const b = $("#next"), l = $(".lantern"); b.disabled = true;
  l.classList.add("fly"); chime();
  let n = 0;
  (function trail() {
    const r = l.getBoundingClientRect(); burst(r.x + r.width / 2, r.bottom, 4, "#ffd36b");
    if (++n < 40) later(trail, 100);
  })();
  later(() => {
    $("#said").textContent = CONFIG.lanternWish;
    b.disabled = false; b.textContent = T.next; onNext(finale);
  }, 4200);
}
function finale() {
  show(`<div class="arch">${heart}${h("h1", CONFIG.heading)}${h("div", CONFIG.year, "year")}${h("h2", CONFIG.recipientName)}${h("p", CONFIG.finalMessage, "msg")}${h("p", `${T.from} ${CONFIG.senderName}`, "sign")}</div><div class="row"><button class="ghost" id="replay">${esc(T.replay)}</button>${button(T.ok, "ok")}</div>`, "final");
  $("#replay").onclick = () => go(lock);
  $("#ok").onclick = e => {
    const b = e.currentTarget, r = b.getBoundingClientRect();
    b.disabled = true; b.textContent = "✓ " + (T.done || T.ok); chime();
    burst(r.x + r.width / 2, r.y, 60); $(".arch").classList.add("sealed");
  };
  (function again() { fireworks(2); later(again, 2800); })();
}

/* Animated sky, fireworks, confetti */
const bg = $("#bg"), fx = $("#fx"), b = bg.getContext("2d"), f = fx.getContext("2d");
let W, H, parts = [], stars = [], hearts = [], shoot;
const rnd = (a, z) => a + Math.random() * (z - a);
const color = () => `hsl(${rnd(270, 410)} 95% ${rnd(60, 80)}%)`;
function resize() {
  W = bg.width = fx.width = innerWidth; H = bg.height = fx.height = innerHeight;
  stars = Array.from({ length: 80 }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.5, 2), p: rnd(0, 6) }));
  hearts = Array.from({ length: 12 }, () => ({ x: rnd(0, W), y: rnd(0, H), s: rnd(10, 22), v: rnd(.2, .7) }));
}
function fireworks(count) {
  for (let k = 0; k < count; k++) later(() => {
    const x = rnd(W * .1, W * .9), y = rnd(H * .1, H * .5), c = color();
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, s = rnd(1, 4); parts.push({ x, y, c, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .03, life: 70 }); }
    beep(rnd(90, 160), .3);
  }, k * 350);
}
function confetti() {
  for (let i = 0; i < 150; i++) parts.push({ x: rnd(0, W), y: rnd(-H, 0), c: color(), vx: rnd(-1, 1), vy: rnd(2, 4), g: 0, life: 400 });
}
function frame(t) {
  b.clearRect(0, 0, W, H); f.clearRect(0, 0, W, H);
  b.fillStyle = "#fff";
  stars.forEach(s => { b.globalAlpha = .4 + .5 * Math.sin(t / 600 + s.p); b.beginPath(); b.arc(s.x, s.y, s.r, 0, 7); b.fill(); });
  b.globalAlpha = .5; b.fillStyle = "#ff8cc8";
  hearts.forEach(p => { p.y -= p.v; if (p.y < -20) p.y = H + 20; b.font = `${p.s}px serif`; b.fillText("♥", p.x, p.y); });
  if (!shoot && Math.random() < .005) shoot = { x: rnd(0, W), y: rnd(0, H / 3), life: 40 };
  if (shoot) { b.strokeStyle = "#fff"; b.beginPath(); b.moveTo(shoot.x, shoot.y); b.lineTo(shoot.x - 60, shoot.y - 25); b.stroke(); shoot.x += 9; shoot.y += 4; if (!--shoot.life) shoot = null; }
  b.globalAlpha = 1;
  parts = parts.filter(p => p.life-- > 0);
  parts.forEach(p => { p.x += p.vx; p.y += p.vy += p.g; f.globalAlpha = Math.min(1, p.life / 40); f.fillStyle = p.c; f.fillRect(p.x, p.y, 5, p.g ? 5 : 9); });
  requestAnimationFrame(frame);
}

/* Start */
document.documentElement.lang = CONFIG.language;
document.title = T.pageTitle;
$("#sound").ariaLabel = T.sound;
$("#sound").onclick = () => { soundOn = !soundOn; if (!audio && soundOn) startAudio(); else music(); };
$("#sound").classList.toggle("off", !soundOn);
addEventListener("pointerdown", e => { if (e.target.id !== "sound") startAudio(); });
addEventListener("resize", resize);
resize(); requestAnimationFrame(frame); go(lock);
