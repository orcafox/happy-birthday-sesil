/* =========================================================
   Logika website — biasanya tidak perlu diubah.
   Semua konten ada di data.js
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const PALETTE = ["#7a1c2c", "#e08a95", "#c9a56b", "#f3d3d1", "#ead8b3", "#a83347"];

  /* ---------- isi teks dari data ---------- */
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const lahir = new Date(BIRTHDAY.tanggalLahir + "T00:00:00");
  const binds = {
    ...BIRTHDAY,
    tanggalTeks: isNaN(lahir) ? "" : `${lahir.getDate()} ${bulan[lahir.getMonth()]} ${new Date().getFullYear()}`,
  };
  $$("[data-bind]").forEach(el => (el.textContent = binds[el.dataset.bind] ?? ""));
  document.title = `Happy Birthday, ${BIRTHDAY.nama}!`;

  // foto kolase
  $$(".polaroid .ph").forEach(ph => {
    const k = ph.dataset.img;
    const src = k === "main" ? BIRTHDAY.fotoUtama : (BIRTHDAY.fotoKolase || [])[+k];
    if (src) ph.style.backgroundImage = `url("${src}")`; else ph.textContent = "foto";
  });

  /* =========================================================
     FX CANVAS — confetti, kilau kursor, kembang api
     ========================================================= */
  const cv = $("#fx"), ctx = cv.getContext("2d");
  let P = [], running = false, W = 0, H = 0;
  const resize = () => {
    W = innerWidth; H = innerHeight;
    cv.width = W * devicePixelRatio; cv.height = H * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  };
  resize(); addEventListener("resize", resize);

  function heartPath(s) {
    ctx.beginPath(); ctx.moveTo(0, s * .3);
    ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3);
    ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .75, 0, s);
    ctx.bezierCurveTo(0, s * .75, s * .5, s * .6, s * .5, s * .3);
    ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); ctx.fill();
  }
  function starPath(s) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .35 : s; const a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
  }
  function add(p) { P.push(p); if (!running) { running = true; requestAnimationFrame(tick); } }

  function confetti(x = W / 2, y = H / 2, n = 120, power = 14) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(power * .3, power);
      add({ k: "c", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .5, w: rand(6, 11), h: rand(8, 15),
        r: rand(0, 6), vr: rand(-.3, .3), c: pick(PALETTE), shape: Math.random() < .2 ? "heart" : "rect", life: 0, max: rand(140, 220) });
    }
  }
  function sideCannons() {
    for (let i = 0; i < 90; i++) {
      [[0, 1], [W, -1]].forEach(([x, dir]) => add({ k: "c", x, y: H * .9, vx: dir * rand(5, 16), vy: rand(-24, -12),
        w: rand(6, 11), h: rand(8, 15), r: rand(0, 6), vr: rand(-.3, .3), c: pick(PALETTE), shape: Math.random() < .2 ? "heart" : "rect", life: 0, max: 220 }));
    }
  }
  function sparkle(x, y) {
    add({ k: "s", x, y, vx: rand(-.6, .6), vy: rand(-1.2, -.2), s: rand(3, 6), c: pick(["#e08a95", "#c9a56b", "#7a1c2c"]), shape: Math.random() < .5 ? "heart" : "star", life: 0, max: 50 });
  }
  function firework(x = rand(W * .2, W * .8), y = rand(H * .15, H * .4)) {
    add({ k: "r", x, y: H, tx: x, ty: y, c: pick(["#ffd27a", "#ff8fa0", "#fff2d6", "#e08a95", "#c9a56b"]), life: 0 });
  }
  function explode(x, y, c) {
    const n = 70;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, v = rand(2, 6.5);
      add({ k: "e", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, life: 0, max: rand(60, 95) });
    }
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    P = P.filter(p => {
      p.life++;
      if (p.k === "c") {
        p.vy += .38; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.globalAlpha = Math.min(1, (p.max - p.life) / 40); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.shape === "heart") heartPath(p.w * 1.6); else { ctx.scale(1, Math.cos(p.life * .12)); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        ctx.restore();
        return p.life < p.max && p.y < H + 50;
      }
      if (p.k === "s") {
        p.x += p.vx; p.y += p.vy;
        ctx.save(); ctx.globalAlpha = 1 - p.life / p.max; ctx.translate(p.x, p.y); ctx.fillStyle = p.c;
        p.shape === "heart" ? heartPath(p.s * 2) : starPath(p.s); ctx.restore();
        return p.life < p.max;
      }
      if (p.k === "r") {
        p.y += (p.ty - p.y) * .07 - 2;
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x + Math.sin(p.life * .3) * 1.5, p.y, 2.5, 0, 7); ctx.fill();
        if (p.y <= p.ty + 4) { explode(p.x, p.y, p.c); return false; }
        return true;
      }
      if (p.k === "e") {
        p.vx *= .96; p.vy = p.vy * .96 + .06; p.x += p.vx; p.y += p.vy;
        ctx.globalAlpha = 1 - p.life / p.max; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        return p.life < p.max;
      }
      return false;
    });
    if (P.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  /* =========================================================
     KURSOR
     ========================================================= */
  const cur = $("#cursor");
  let mx = W / 2, my = H / 2, cx = mx, cy = my, lastSpark = 0;
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    const now = performance.now();
    if (e.pointerType === "mouse" && now - lastSpark > 45) { sparkle(mx, my); lastSpark = now; }
  });
  addEventListener("pointerdown", () => cur.classList.add("down"));
  addEventListener("pointerup", () => cur.classList.remove("down"));
  document.addEventListener("pointerover", e => {
    cur.classList.toggle("hover", !!e.target.closest("a, button, .env, .vcard, .polaroid, .gitem, .bln, .candle, #scratchCanvas, .tracks li, .seek, .gift"));
  });
  (function follow() {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(follow);
  })();

  /* =========================================================
     GERBANG
     ========================================================= */
  const gate = $("#gate");
  const goStep = id => { $$(".step").forEach(s => s.classList.remove("active")); $(id).classList.add("active"); };

  // 1. passcode
  const keypad = $("#keypad"), dots = $("#pinDots");
  let pin = "";
  ["1","2","3","4","5","6","7","8","9","C","0","⌫"].forEach(k => {
    const b = document.createElement("button");
    b.className = "key" + (/\d/.test(k) ? "" : " fn");
    b.textContent = k === "C" ? "hapus" : k;
    b.dataset.k = k;
    keypad.appendChild(b);
  });
  const paintDots = () => $$("i", dots).forEach((d, i) => d.classList.toggle("on", i < pin.length));
  function pressKey(k) {
    if (dots.classList.contains("ok")) return;
    const btn = $(`.key[data-k="${k}"]`, keypad);
    if (btn) { btn.classList.add("press"); setTimeout(() => btn.classList.remove("press"), 150); }
    if (k === "C") pin = "";
    else if (k === "⌫") pin = pin.slice(0, -1);
    else if (pin.length < 4) pin += k;
    paintDots();
    if (pin.length === 4) {
      if (pin === String(BIRTHDAY.passcode)) {
        dots.classList.add("ok"); $("#lockIcon").classList.add("open");
        confetti(W / 2, H / 2, 50, 9);
        setTimeout(() => goStep("#stepAsk"), 900);
      } else {
        dots.classList.add("err");
        setTimeout(() => { dots.classList.remove("err"); pin = ""; paintDots(); }, 600);
      }
    }
  }
  keypad.addEventListener("click", e => { const b = e.target.closest(".key"); if (b) pressKey(b.dataset.k); });
  addEventListener("keydown", e => {
    if (!$("#stepLock").classList.contains("active")) return;
    if (/^\d$/.test(e.key)) pressKey(e.key);
    else if (e.key === "Backspace") pressKey("⌫");
  });

  // 2. terima hadiah?
  const btnNo = $("#btnNo"), btnYes = $("#btnYes"), face = $("#askFace"), note = $("#askNote");
  const faces = ["🥺", "😢", "😭", "🙏", "😤", "🥹"];
  const notes = ["yakin nih?", "coba lagi deh…", "tombolnya nggak mau 😝", "ayolah~", "pencet yang merah aja", "aku tunggu ya"];
  let noTries = 0;
  function runAway() {
    noTries++;
    const r = btnNo.getBoundingClientRect();
    if (!btnNo.classList.contains("run")) { btnNo.style.left = r.left + "px"; btnNo.style.top = r.top + "px"; btnNo.classList.add("run"); }
    requestAnimationFrame(() => {
      const y = btnYes.getBoundingClientRect(), yx = y.left + y.width / 2, yy = y.top + y.height / 2;
      let nx, ny, tries = 0;
      do { nx = rand(20, W - r.width - 20); ny = rand(20, H - r.height - 20); tries++; }
      while (tries < 30 && (Math.hypot(nx + r.width / 2 - yx, ny + r.height / 2 - yy) < 160 || Math.hypot(nx - r.left, ny - r.top) < 120));
      btnNo.style.left = nx + "px";
      btnNo.style.top = ny + "px";
      btnNo.style.transform = `scale(${Math.max(.45, 1 - noTries * .08)}) rotate(${rand(-20, 20)}deg)`;
    });
    btnYes.style.transform = `scale(${Math.min(1.7, 1 + noTries * .1)})`;
    face.textContent = faces[noTries % faces.length];
    note.textContent = notes[noTries % notes.length];
  }
  btnNo.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") runAway(); });
  btnNo.addEventListener("click", e => { e.preventDefault(); runAway(); });
  btnYes.addEventListener("click", () => {
    face.textContent = "🥰"; note.textContent = "yeay!!";
    btnNo.style.opacity = 0;
    confetti(W / 2, H / 2, 60, 10);
    setTimeout(() => goStep("#stepGift"), 700);
  });

  // 3. kado
  const gift = $("#gift"), giftCount = $("#giftCount");
  let taps = 3;
  gift.addEventListener("click", () => {
    if (taps <= 0) return;
    taps--; giftCount.textContent = taps;
    const r = gift.getBoundingClientRect();
    if (taps > 0) {
      gift.classList.remove("shake"); void gift.offsetWidth; gift.classList.add("shake");
      confetti(r.left + r.width / 2, r.top + 40, 20, 6);
      return;
    }
    gift.classList.add("open");
    confetti(r.left + r.width / 2, r.top + 60, 200, 18);
    setTimeout(enterSite, 1100);
  });

  function enterSite() {
    gate.classList.add("gone");
    document.body.classList.remove("locked");
    scrollTo(0, 0);
    sideCannons();
    setTimeout(() => document.body.classList.add("ready"), 300);
    countAge();
    startMusic();
    observeReveal();
  }

  /* =========================================================
     MUSIK LATAR
     ========================================================= */
  const music = $("#bgMusic"), musicBtn = $("#musicBtn");
  let musicWanted = false;
  if (BIRTHDAY.musik) { music.src = BIRTHDAY.musik; musicBtn.hidden = false; }
  function startMusic() { if (!BIRTHDAY.musik) return; musicWanted = true; music.play().then(() => musicBtn.classList.add("playing")).catch(() => {}); }
  const duck = on => { if (!BIRTHDAY.musik) return; if (on) music.pause(); else if (musicWanted) music.play().catch(() => {}); musicBtn.classList.toggle("playing", !music.paused && !on); };
  musicBtn.addEventListener("click", () => {
    musicWanted = music.paused;
    musicWanted ? music.play() : music.pause();
    musicBtn.classList.toggle("playing", musicWanted);
  });

  /* =========================================================
     HERO
     ========================================================= */
  $$(".split").forEach(el => {
    el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="transition-delay:${i * .045}s">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  });
  function countAge() {
    const el = $("#ageNum"), target = +BIRTHDAY.umur || 0, t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1800), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function alive() {
    if (isNaN(lahir)) return;
    const d = Date.now() - lahir.getTime();
    $("#aDays").textContent = Math.floor(d / 864e5).toLocaleString("id-ID");
    $("#aHours").textContent = String(Math.floor(d / 36e5) % 24).padStart(2, "0");
    $("#aMins").textContent = String(Math.floor(d / 6e4) % 60).padStart(2, "0");
    $("#aSecs").textContent = String(Math.floor(d / 1e3) % 60).padStart(2, "0");
  }
  alive(); setInterval(alive, 1000);

  // tilt 3D
  $$(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.03)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transition = "transform .8s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(() => (el.style.transition = ""), 800); });
  });
  // paralaks stiker
  addEventListener("pointermove", e => {
    const x = e.clientX / W - .5, y = e.clientY / H - .5;
    $$(".sticker").forEach(s => { const d = +s.dataset.depth; s.style.transform = `translate(${x * d}px, ${y * d}px) rotate(${x * d * .5}deg)`; });
  });
  // polaroid bisa di-drag
  let zTop = 10;
  $$(".drag").forEach(el => {
    let sx, sy, ox = 0, oy = 0;
    el.addEventListener("pointerdown", e => {
      el.setPointerCapture(e.pointerId); el.classList.add("dragging"); el.style.zIndex = ++zTop;
      sx = e.clientX - ox; sy = e.clientY - oy;
    });
    el.addEventListener("pointermove", e => {
      if (!el.classList.contains("dragging")) return;
      ox = e.clientX - sx; oy = e.clientY - sy;
      el.style.translate = `${ox}px ${oy}px`;
    });
    const end = () => el.classList.remove("dragging");
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  });

  // marquee
  const mq = Array(8).fill(`<span>Happy Birthday ${esc(BIRTHDAY.nama)}</span><b>✦</b><span>${esc(BIRTHDAY.umur)} &amp; fabulous</span><b>♡</b>`).join("");
  $("#marquee").innerHTML = mq + mq;

  /* =========================================================
     NAV, PROGRESS, REVEAL
     ========================================================= */
  const navSecs = $$("[data-nav]"), nav = $("#sideNav");
  nav.innerHTML = navSecs.map(s => `<a href="#${s.id}"><span>${s.dataset.nav}</span><i></i></a>`).join("");
  const navIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$("a", nav).forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    nav.classList.toggle("light", e.target.matches(".dark, .finale"));
  }), { rootMargin: "-45% 0px -45% 0px" });
  navSecs.forEach(s => navIO.observe(s));
  addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  }, { passive: true });

  $$(".sec-head, .ticket, .collage, .hero-lead, .gallery, .flow, .player, .mailbox, .balloon-zone, .scratch-card, .cake-stage, .finale-inner").forEach(el => el.classList.add("reveal"));
  const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revIO.unobserve(e.target); } }), { threshold: .12 });
  function observeReveal() { $$(".reveal").forEach(el => revIO.observe(el)); }

  /* =========================================================
     SHAPE DEKORASI — bentuk simpel + gradient yang melayang
     ========================================================= */
  const SHAPE_TYPES = ["orb", "ring", "arch", "plus", "dots", "squiggle", "star", "pill", "half", "orb", "ring", "star"];
  const SIZES = { orb: [90, 220], ring: [70, 160], arch: [90, 150], plus: [26, 40], dots: [80, 130], squiggle: [110, 170], star: [26, 54], pill: [90, 150], half: [100, 180] };
  let seed = 7;
  const srand = (a, b) => { seed = (seed * 9301 + 49297) % 233280; return a + (seed / 233280) * (b - a); };
  const shapeEls = [];
  function addShapes(host, n) {
    const box = document.createElement("div");
    box.className = "shapes"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) {
      const type = SHAPE_TYPES[Math.floor(srand(0, SHAPE_TYPES.length))];
      const [a, b] = SIZES[type], size = Math.round(srand(a, b));
      const left = i % 2 ? srand(78, 96) : srand(-6, 14);           // menempel di tepi kiri/kanan
      const top = (i + srand(.1, .8)) / n * 100;
      const sh = document.createElement("span");
      sh.className = "shape";
      sh.dataset.speed = srand(-.12, .12).toFixed(3);
      sh.style.cssText = `left:${left}%;top:${top}%;--s:${size}px;--rot:${Math.round(srand(-40, 40))}deg;--dur:${srand(7, 14).toFixed(1)}s;--del:${-srand(0, 10).toFixed(1)}s`;
      sh.innerHTML = `<i class="sh-${type} c${Math.floor(srand(0, 4))}"></i>`;
      box.appendChild(sh); shapeEls.push(sh);
    }
    host.prepend(box);
  }
  addShapes($("#hero"), 9);
  $$(".sec").forEach(s => addShapes(s, 7));
  addShapes($("#finale"), 8);
  addShapes(gate, 8);
  // paralaks halus saat scroll
  let shapeRaf = 0;
  function moveShapes() {
    shapeRaf = 0;
    shapeEls.forEach(sh => {
      const r = sh.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) return;
      const off = (r.top + r.height / 2 - H / 2) * +sh.dataset.speed;
      sh.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });
  }
  addEventListener("scroll", () => { if (!shapeRaf) shapeRaf = requestAnimationFrame(moveShapes); }, { passive: true });
  moveShapes();

  /* =========================================================
     GALERI + LIGHTBOX
     ========================================================= */
  const gGrid = $("#galleryGrid"), gModal = $("#gModal"), gImg = $("#gImg"), gCap = $("#gCap");
  const GAL = (typeof GALERI !== "undefined" ? GALERI : []).filter(g => g.src);
  let gi = 0;
  gGrid.innerHTML = GAL.map((g, i) => `
    <figure class="gitem" data-i="${i}" style="--r:${((i % 2 ? 1 : -1) * rand(1, 3.5)).toFixed(1)}deg">
      <div class="gframe"><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" draggable="false"></div>
      <figcaption>${esc(g.caption)}</figcaption>
    </figure>`).join("");
  if (!GAL.length) $("#gallery").remove();
  function showPhoto(i) {
    gi = (i + GAL.length) % GAL.length;
    gImg.classList.remove("in"); void gImg.offsetWidth;
    gImg.src = GAL[gi].src; gCap.textContent = GAL[gi].caption || "";
    gImg.classList.add("in");
  }
  gGrid.addEventListener("click", e => {
    const f = e.target.closest(".gitem"); if (!f) return;
    showPhoto(+f.dataset.i); gModal.classList.add("open");
    const r = f.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, 18, 6);
  });
  $("#gPrev").onclick = () => showPhoto(gi - 1);
  $("#gNext").onclick = () => showPhoto(gi + 1);
  addEventListener("keydown", e => {
    if (!gModal.classList.contains("open")) return;
    if (e.key === "ArrowRight") showPhoto(gi + 1);
    if (e.key === "ArrowLeft") showPhoto(gi - 1);
  });

  /* =========================================================
     VIDEO — coverflow
     ========================================================= */
  const track = $("#flowTrack");
  let vi = 0;
  VIDEOS.forEach((v, i) => {
    const c = document.createElement("div");
    c.className = "vcard";
    const th = v.thumbnail ? `<img src="${esc(v.thumbnail)}" alt="" loading="lazy" draggable="false">`
      : v.src ? `<video src="${esc(v.src)}#t=0.5" muted preload="metadata"></video>` : "";
    c.innerHTML = `<div class="vthumb">${th}</div>
      <div class="vtop"><span>● ${String(i + 1).padStart(2, "0")}</span><span>VIDEO</span></div>
      <span class="vplay"></span>
      <div class="vinfo"><b>${esc(v.dari)}</b><span>${esc(v.caption)}</span></div>`;
    track.appendChild(c);
  });
  const cards = $$(".vcard", track);
  function layoutFlow() {
    const step = W < 600 ? 150 : 230;
    cards.forEach((c, i) => {
      const d = i - vi, a = Math.abs(d);
      c.style.transform = `translateX(${d * step}px) translateZ(${-a * 180}px) rotateY(${-Math.sign(d) * Math.min(a, 1) * 38}deg)`;
      c.style.opacity = a > 2 ? 0 : 1 - a * .18;
      c.style.filter = a ? `brightness(${1 - a * .15}) saturate(.85)` : "none";
      c.style.zIndex = 100 - a;
      c.classList.toggle("active", d === 0);
    });
    $("#flowCount").textContent = `${vi + 1} / ${cards.length}`;
  }
  const goFlow = n => { vi = Math.max(0, Math.min(cards.length - 1, n)); layoutFlow(); };
  $("#flowPrev").onclick = () => goFlow(vi - 1);
  $("#flowNext").onclick = () => goFlow(vi + 1);
  addEventListener("resize", layoutFlow);
  layoutFlow();
  if (cards.length < 2) { $(".flow-ctrl").style.display = "none"; $("#flowHint").textContent = "ketuk kartunya untuk memutar videonya 🎬"; }
  // drag / swipe
  const flow = $("#flow");
  let fx0 = null, moved = false;
  flow.addEventListener("pointerdown", e => { fx0 = e.clientX; moved = false; });
  addEventListener("pointermove", e => {
    if (fx0 === null) return;
    const dx = e.clientX - fx0;
    if (Math.abs(dx) > 70) { goFlow(vi + (dx < 0 ? 1 : -1)); fx0 = e.clientX; moved = true; }
  });
  addEventListener("pointerup", () => (fx0 = null));
  flow.addEventListener("click", e => {
    if (moved) return;
    const c = e.target.closest(".vcard"); if (!c) return;
    const i = cards.indexOf(c);
    i === vi ? openVideo(VIDEOS[i]) : goFlow(i);
  });

  const vModal = $("#vModal"), vBody = $("#vBody");
  function openVideo(v) {
    stopVoice();
    vBody.innerHTML = v.src ? `<video src="${esc(v.src)}" controls autoplay playsinline></video>`
      : `<div class="empty"><b>${esc(v.dari)}</b>video belum ditambahkan<br>isi "src" di data.js 🎬</div>`;
    $("#vFrom").textContent = "dari " + v.dari;
    vModal.classList.add("open"); duck(true);
  }
  function closeModals() {
    $$(".modal.open").forEach(m => m.classList.remove("open"));
    setTimeout(() => (vBody.innerHTML = ""), 400);
    clearInterval(typer); duck(false);
  }
  $$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) closeModals(); }));
  addEventListener("keydown", e => {
    if (e.key === "Escape") closeModals();
    if (document.body.classList.contains("locked")) return;
    const r = flow.getBoundingClientRect();
    if (r.top < H && r.bottom > 0 && !$(".modal.open")) { if (e.key === "ArrowRight") goFlow(vi + 1); if (e.key === "ArrowLeft") goFlow(vi - 1); }
  });

  /* =========================================================
     VOICE NOTE — turntable
     ========================================================= */
  const tracksEl = $("#tracks"), record = $("#record"), arm = $("#arm"), light = $("#ttLight");
  const vPlay = $("#vPlay"), seekFill = $("#seekFill"), tCur = $("#tCur"), tDur = $("#tDur");
  const viz = $("#viz"); viz.innerHTML = "<i></i>".repeat(32);
  const vizBars = $$("i", viz);
  const labelColors = ["#e08a95", "#c9a56b", "#f3d3d1", "#ead8b3", "#a83347"];
  const audio = new Audio();
  let ti = -1, playing = false, fakeT = 0, fakeDur = 30, fakeTimer = null;

  $("#vnCount").textContent = VOICE_NOTES.length;
  tracksEl.innerHTML = VOICE_NOTES.map((t, i) => `
    <li data-i="${i}"><span class="n">${String(i + 1).padStart(2, "0")}</span>
    <span class="t"><b>${esc(t.judul || "Voice note")}</b><span>${esc(t.dari)}</span></span>
    <span class="eq"><i></i><i></i><i></i></span></li>`).join("");

  function load(i) {
    ti = (i + VOICE_NOTES.length) % VOICE_NOTES.length;
    const t = VOICE_NOTES[ti];
    $$("li", tracksEl).forEach((li, k) => li.classList.toggle("on", k === ti));
    $("#npTitle").textContent = t.judul || "Voice note";
    $("#npFrom").textContent = "dari " + t.dari;
    const liOn = $$("li", tracksEl)[ti]; if (liOn) tracksEl.scrollTo({ top: liOn.offsetTop - tracksEl.clientHeight / 2 + liOn.offsetHeight / 2, behavior: "smooth" });
    $("#recInitial").textContent = (t.dari || "?").trim().charAt(0).toUpperCase();
    $("#recLabel").style.background = labelColors[ti % labelColors.length];
    fakeT = 0; seekFill.style.width = "0%"; tCur.textContent = "0:00";
    if (t.src) { fixingDur = false; audio.src = t.src; tDur.textContent = "…"; } else { audio.removeAttribute("src"); fakeDur = 25 + ti * 7; tDur.textContent = fmt(fakeDur); }
  }
  function setPlayingUI(on) {
    playing = on;
    vPlay.innerHTML = on ? '<span class="ic-pause"></span>' : '<span class="ic-play"></span>';
    arm.classList.toggle("on", on); light.classList.toggle("on", on);
    record.classList.add("spin"); record.classList.toggle("paused", !on);
    $$("li", tracksEl).forEach(li => li.classList.toggle("playing", on));
    duck(on);
  }
  function playVoice() {
    if (ti < 0) load(0);
    setPlayingUI(true);
    if (VOICE_NOTES[ti].src) { if (!fixingDur) audio.play().catch(() => {}); }
    else {
      clearInterval(fakeTimer);
      fakeTimer = setInterval(() => { fakeT += .1; if (fakeT >= fakeDur) { nextVoice(); return; } progress(fakeT, fakeDur); }, 100);
    }
  }
  function stopVoice() {
    if (!playing) return;
    audio.pause(); clearInterval(fakeTimer); setPlayingUI(false);
  }
  function nextVoice(d = 1) { const was = playing || d === 1; stopVoice(); load(ti + d); if (was) setTimeout(playVoice, 500); }
  function progress(c, d) { seekFill.style.width = (c / d * 100) + "%"; tCur.textContent = fmt(c); }
  // file voice note WhatsApp (.ogg) sering tidak menyimpan durasi → cari durasinya dulu
  let fixingDur = false;
  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration)) tDur.textContent = fmt(audio.duration);
    else { fixingDur = true; audio.currentTime = 1e7; }
  });
  audio.addEventListener("durationchange", () => {
    if (!fixingDur || !isFinite(audio.duration)) return;
    fixingDur = false; audio.currentTime = 0; tDur.textContent = fmt(audio.duration);
    if (playing) audio.play().catch(() => {});
  });
  audio.addEventListener("timeupdate", () => { if (!fixingDur && isFinite(audio.duration)) progress(audio.currentTime, audio.duration); });
  audio.addEventListener("ended", () => { if (!fixingDur) nextVoice(); });
  vPlay.onclick = () => (playing ? stopVoice() : playVoice());
  $("#vNext").onclick = () => nextVoice(1);
  $("#vPrev").onclick = () => nextVoice(-1);
  tracksEl.addEventListener("click", e => { const li = e.target.closest("li"); if (!li) return; stopVoice(); load(+li.dataset.i); setTimeout(playVoice, 300); });
  $("#seek").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect(), p = (e.clientX - r.left) / r.width;
    if (ti < 0) return;
    if (VOICE_NOTES[ti].src && isFinite(audio.duration)) audio.currentTime = p * audio.duration; else { fakeT = p * fakeDur; progress(fakeT, fakeDur); }
  });
  (function animViz(t) {
    vizBars.forEach((b, i) => {
      const h = playing ? 15 + Math.abs(Math.sin(t / 180 + i * .7) * Math.cos(t / 260 + i * .3)) * 85 * rand(.7, 1) : 6;
      b.style.height = h + "%";
    });
    setTimeout(() => requestAnimationFrame(animViz), 70);
  })(0);

  /* =========================================================
     SURAT — amplop
     ========================================================= */
  const mailbox = $("#mailbox");
  const envColors = [["#e9c6c3", "#f3d3d1", "#e3b4b1"], ["#e5d3b0", "#ead8b3", "#dcc597"], ["#d6a0a6", "#e08a95", "#c97782"], ["#f1e6d8", "#fffaf3", "#e8d8c4"]];
  const stamps = ["💌", "🌷", "🎀", "🍓", "⭐", "🧁", "🌙", "🦋"];
  let readCount = 0;
  MESSAGES.forEach((m, i) => {
    const [c1, c2, c3] = envColors[i % envColors.length];
    const e = document.createElement("div");
    e.className = "env";
    e.style.cssText = `--c1:${c1};--c2:${c2};--c3:${c3};--r:${rand(-4, 4).toFixed(1)}deg`;
    e.innerHTML = `<div class="e-back"></div><div class="e-front"></div><div class="e-flap"></div>
      <div class="e-seal">${esc((m.dari || "?").trim().charAt(0))}</div>
      <div class="e-stamp">${stamps[i % stamps.length]}</div>
      <p class="e-to">dari ${esc(m.dari)}</p>`;
    e.addEventListener("click", () => openLetter(m, e));
    mailbox.appendChild(e);
  });
  let typer = null;
  function openLetter(m, el) {
    if (!el.classList.contains("read")) {
      el.classList.add("read"); readCount++;
      $("#mailCount").textContent = readCount;
      if (readCount === MESSAGES.length) setTimeout(() => confetti(W / 2, H / 2, 160, 16), 600);
    }
    const r = el.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, 25, 7);
    $("#loFrom").textContent = m.dari;
    const out = $("#loText"); out.innerHTML = '<span class="caret"></span>';
    $("#lModal").classList.add("open");
    let k = 0; const txt = m.pesan || "", stepN = Math.max(1, Math.ceil(txt.length / 350));
    const paper = $(".lo-paper"); paper.scrollTop = 0;
    clearInterval(typer);
    paper.onclick = () => { clearInterval(typer); out.innerHTML = esc(txt); };
    setTimeout(() => {
      typer = setInterval(() => {
        k += stepN; out.innerHTML = esc(txt.slice(0, k)) + '<span class="caret"></span>';
        if (paper.scrollHeight > paper.clientHeight) paper.scrollTop = paper.scrollHeight;
        if (k >= txt.length) { clearInterval(typer); out.innerHTML = esc(txt); }
      }, 26);
    }, 500);
  }

  /* =========================================================
     BALON
     ========================================================= */
  const zone = $("#balloonZone"), wishPop = $("#wishPop");
  const blnColors = ["#e08a95", "#7a1c2c", "#c9a56b", "#f3d3d1", "#a83347", "#ead8b3"];
  let popped = 0;
  $("#popTotal").textContent = BALLOON_WISHES.length;
  function spawnBalloons() {
    popped = 0; $("#popCount").textContent = 0;
    BALLOON_WISHES.forEach((wish, i) => {
      const b = document.createElement("div");
      b.className = "bln";
      const col = blnColors[i % blnColors.length];
      b.style.cssText = `left:${6 + (i / BALLOON_WISHES.length) * 82 + rand(-3, 3)}%;background:${col};border-bottom-color:${col};animation-duration:${rand(7, 12)}s;animation-delay:${-rand(0, 10)}s;scale:${rand(.8, 1.15)}`;
      b.addEventListener("pointerdown", e => {
        if (b.classList.contains("pop")) return;
        b.classList.add("pop");
        const zr = zone.getBoundingClientRect();
        const tag = document.createElement("span");
        tag.className = "wish-tag"; tag.textContent = wish;
        tag.style.left = (e.clientX - zr.left) + "px"; tag.style.top = (e.clientY - zr.top) + "px";
        wishPop.appendChild(tag); setTimeout(() => tag.remove(), 2300);
        confetti(e.clientX, e.clientY, 22, 7);
        setTimeout(() => b.remove(), 200);
        $("#popCount").textContent = ++popped;
        if (popped === BALLOON_WISHES.length) { setTimeout(() => { confetti(W / 2, H / 2, 150, 15); spawnBalloons(); }, 1800); }
      });
      zone.appendChild(b);
    });
  }
  spawnBalloons();

  /* =========================================================
     KARTU GOSOK
     ========================================================= */
  const sc = $("#scratchCanvas"), sctx = sc.getContext("2d");
  let scratching = false, scratchDone = false;
  function paintScratch() {
    const r = sc.getBoundingClientRect(); if (!r.width) return;
    sc.width = r.width * devicePixelRatio; sc.height = r.height * devicePixelRatio;
    sctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const g = sctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#c9a56b"); g.addColorStop(.5, "#ead8b3"); g.addColorStop(1, "#b28e55");
    sctx.globalCompositeOperation = "source-over";
    sctx.fillStyle = g; sctx.fillRect(0, 0, r.width, r.height);
    sctx.fillStyle = "rgba(122,28,44,.08)";
    for (let i = 0; i < 300; i++) sctx.fillRect(rand(0, r.width), rand(0, r.height), 2, 2);
    sctx.fillStyle = "#7a1c2c"; sctx.textAlign = "center";
    sctx.font = "italic 500 30px 'Bodoni Moda', serif"; sctx.fillText("gosok di sini", r.width / 2, r.height / 2);
    sctx.font = "13px 'DM Mono', monospace"; sctx.fillText("✦ ada pesan rahasia ✦", r.width / 2, r.height / 2 + 30);
  }
  function scratchAt(e) {
    const r = sc.getBoundingClientRect();
    sctx.globalCompositeOperation = "destination-out";
    sctx.beginPath(); sctx.arc(e.clientX - r.left, e.clientY - r.top, 26, 0, 7); sctx.fill();
  }
  function checkScratch() {
    const d = sctx.getImageData(0, 0, sc.width, sc.height).data; let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 64) { n++; if (d[i] === 0) clear++; }
    if (clear / n > .5 && !scratchDone) {
      scratchDone = true; sc.classList.add("done");
      const r = sc.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, 120, 13);
    }
  }
  sc.addEventListener("pointerdown", e => { scratching = true; sc.setPointerCapture(e.pointerId); scratchAt(e); });
  sc.addEventListener("pointermove", e => scratching && scratchAt(e));
  sc.addEventListener("pointerup", () => { scratching = false; checkScratch(); });
  document.fonts.ready.then(paintScratch);
  addEventListener("resize", () => { if (!scratchDone) paintScratch(); });

  /* =========================================================
     KUE
     ========================================================= */
  const candlesEl = $("#candles"), N_CANDLES = 5;
  let lit = N_CANDLES;
  for (let i = 0; i < N_CANDLES; i++) {
    const c = document.createElement("div");
    c.className = "candle"; c.innerHTML = '<span class="flame"></span>';
    c.addEventListener("click", () => blow(c));
    candlesEl.appendChild(c);
  }
  function blow(c) {
    if (!c || c.classList.contains("out")) return;
    c.classList.add("out");
    if (--lit === 0) wishMade();
  }
  function wishMade() {
    stopMic();
    $("#cakeHint").textContent = "yeay!! semoga semua permohonanmu terkabul ✨";
    sideCannons();
    for (let i = 0; i < 6; i++) setTimeout(() => firework(), i * 280);
    setTimeout(() => $("#finale").scrollIntoView({ behavior: "smooth" }), 2600);
  }
  // tiup pakai mikrofon
  let micStream = null, micRaf = null;
  $("#micBtn").addEventListener("click", async () => {
    if (micStream) return stopMic();
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac.createAnalyser(); an.fftSize = 512;
      ac.createMediaStreamSource(micStream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      $("#micBtn").textContent = "🎤 tiup sekarang!";
      let loud = 0;
      (function listen() {
        an.getByteTimeDomainData(buf);
        let sum = 0; for (const v of buf) sum += (v - 128) ** 2;
        const rms = Math.sqrt(sum / buf.length);
        loud = rms > 18 ? loud + 1 : 0;
        if (loud > 4) { blow($(".candle:not(.out)", candlesEl)); loud = 0; }
        micRaf = requestAnimationFrame(listen);
      })();
    } catch {
      $("#micBtn").textContent = "mic tidak diizinkan — ketuk lilinnya ya";
    }
  });
  function stopMic() {
    cancelAnimationFrame(micRaf);
    if (micStream) micStream.getTracks().forEach(t => t.stop());
    micStream = null; $("#micBtn").textContent = "🎤 Tiup pakai mic";
  }

  /* =========================================================
     PENUTUP
     ========================================================= */
  let finaleShown = false;
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !finaleShown) { finaleShown = true; for (let i = 0; i < 8; i++) setTimeout(() => firework(), 400 + i * 350); }
  }), { threshold: .5 }).observe($("#finale"));
  $("#replay").addEventListener("click", () => {
    sideCannons();
    for (let i = 0; i < 10; i++) setTimeout(() => firework(), i * 220);
    $$(".candle", candlesEl).forEach(c => c.classList.remove("out")); lit = N_CANDLES;
    $("#cakeHint").textContent = "pejamkan mata, buat permohonan, lalu tiup lilinnya";
  });
})();
