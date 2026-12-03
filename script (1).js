/* ==========================================================
   Variety Juice: script.js
   1. Settings   2. Menu data (edit names and prices here)
   3. Drawn glasses   4. Menu + filters + tap-to-sip glasses
   5. Craving picker   6. Live numbers   6b. Mix your own
   7. Mobile menu   8. Surprise me sticker   9. Map   10. Footer year
   ========================================================== */
/* 1. VERIFICATION FLAGS: set to true once the owner confirms; any notice marked data-unverified then disappears. */
const VERIFIED = { menu: false, details: false };
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 2. MENU
   Item names come from the shop's menu board photo (the parts that could be read).
   Prices are estimates: check every price against the board and edit the numbers below.
   Remove "price" to hide a price. Add  tag: "Signature"  for a yellow tag.
   "glass" picks the drawn glass beside each category: type, liquid colour, and optional line/body colours. */
const MENU = [
  { id: "juices", title: "Fresh Juices", theme: "yellow", glass: { type: "juice", liq: "#F28A2E" }, blurb: "Straight from the fruit, served cold.", items: [
    { name: "Orange Juice", price: 60 }, { name: "Sweet Lime Juice", price: 50 }, { name: "Watermelon Juice", price: 50 },
    { name: "Pineapple Juice", price: 60 }, { name: "Grape Juice", price: 60 }, { name: "Muskmelon Juice", price: 50 },
    { name: "Apple Juice", price: 70 }, { name: "Pomegranate Juice", price: 80 }, { name: "Mixed Fruit Juice", price: 70 }
  ]},
  { id: "lime", title: "Lime & Mojito", theme: "orange", glass: { type: "lime", liq: "#F5BE43" }, blurb: "Fizzy, tangy and instantly refreshing.", items: [
    { name: "Fresh Lime", price: 30 }, { name: "Mint Lime", price: 35 }, { name: "Pineapple Lime", price: 40 }, { name: "Ginger Lime", price: 40 },
    { name: "Grape Lime", price: 40 }, { name: "Strawberry Lime", price: 40 }, { name: "Kiwi Lime", price: 40 }, { name: "Litchi Lime", price: 40 },
    { name: "Mango Lime", price: 40 }, { name: "Nannari Lime", price: 35 }, { name: "Blackcurrant Mojito", price: 60 },
    { name: "Blueberry Mojito", price: 60 }, { name: "Passion Fruit Mojito", price: 60 }, { name: "Masala Soda", price: 30 },
    { name: "Chilli Soda", price: 35 }, { name: "Nannari Lime Soda", price: 40 }
  ]},
  { id: "lassi", title: "Lassi", theme: "blush", glass: { type: "lassi", liq: "#F9D5DA" }, blurb: "Thick, chilled and made for hot afternoons.", items: [
    { name: "Plain Lassi", price: 30 }, { name: "Mango Lassi", price: 40 }, { name: "Strawberry Lassi", price: 40 }, { name: "Banana Lassi", price: 40 },
    { name: "Rose Lassi", price: 40 }, { name: "Fruit Lassi", price: 50 }, { name: "Dry Fruit Lassi", price: 50 }, { name: "Fruit & Nut Lassi", price: 60 }
  ]},
  { id: "fruitshakes", title: "Fruit Milkshakes", theme: "peach", glass: { type: "shake", liq: "#F6B9C1" }, blurb: "Real fruit, blended thick and cold.", items: [
    { name: "Banana Milkshake", price: 50 }, { name: "Chikoo Milkshake", price: 60 }, { name: "Mango Milkshake", price: 70 }, { name: "Strawberry Milkshake", price: 70 },
    { name: "Jackfruit Milkshake", price: 80 }, { name: "Custard Apple Milkshake", price: 80 },
    { name: "Apple Chikoo", price: 70 }, { name: "Apple Butterfruit", price: 80 }
  ]},
  { id: "oreo", title: "Oreo & Brownie", theme: "cream", glass: { type: "oreo", liq: "#E3B8A2" }, blurb: "Cookies, but make it a milkshake.", items: [
    { name: "Oreo Vanilla", price: 60 }, { name: "Oreo Coffee", price: 60 }, { name: "Oreo Strawberry", price: 60 }, { name: "Oreo Banana", price: 60 },
    { name: "Oreo Horlicks", price: 60 }, { name: "Oreo Brownie", price: 70 }, { name: "Vanilla Brownie", price: 65 }, { name: "Coffee Brownie", price: 70 }
  ]},
  { id: "choco", title: "Chocolate & Snickers", theme: "cherry", glass: { type: "choco", liq: "#C83E4D", line: "#FFF8F3", body: "rgba(255,248,243,.14)" }, blurb: "For the serious chocolate cravings.", items: [
    { name: "Chocolate", price: 60 }, { name: "Snickers", price: 60 }, { name: "Kit Kat", price: 60 }, { name: "Snickers Blend", price: 70 },
    { name: "Snickers Coffee", price: 70 }, { name: "Chocolate Coffee", price: 65 }, { name: "Choco Badam", price: 60 }, { name: "Nutella Snickers", price: 75 },
    { name: "Choco Overload", price: 90, desc: "Chocolate sauce, brownie bits and ice cream.", tag: "Loaded" }
  ]},
  { id: "nutty", title: "Nutty & Thick Shakes", theme: "red", glass: { type: "nutty", liq: "#F5BE43", line: "#FFF8F3", body: "rgba(255,248,243,.16)" }, blurb: "Dates, nuts and honey, blended thick.", items: [
    { name: "Dates & Honey", price: 75 }, { name: "Fig & Honey", price: 70 }, { name: "Pista Badam", price: 60 }, { name: "Badam", price: 50 },
    { name: "Dry Fruit Banana", price: 65 }, { name: "Shake the Dates", price: 60 }, { name: "Papaya", price: 50 }, { name: "Litchi", price: 50 },
    { name: "Arabian Grape Shake", price: 80, tag: "Signature" }
  ]},
  { id: "specials", title: "Specials & Bites", theme: "yellow", glass: { type: "bowl", liq: "#F5BE43" }, blurb: "Avocado, fruit salad and a bite on the side.", items: [
    { name: "Avocado Juice", price: 90 }, { name: "Avocado Shake", price: 100 }, { name: "Fruit Salad", price: 80 },
    { name: "Fruit Salad with Ice Cream", price: 100 }, { name: "Bread Omelette", price: 40 }
  ]}
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* 3. DRAWN GLASSES (one per category) */
let glassId = 0;
function glassSVG(g) {
  const id = "gc" + (++glassId);
  const L = g.line || "#86173A", B = g.body || "#FFF8F3", Q = g.liq || "#F5BE43";
  const st = `stroke="${L}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const straw = `<g transform="rotate(14 66 60)"><rect x="61" y="6" width="10" height="100" rx="5" fill="#C83E4D" ${st}/></g>`;
  const body = (d, y, bot = 152) => `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${B}"/><g clip-path="url(#${id})"><rect class="liq" x="10" y="${y}" width="100" height="${bot - y}" fill="${Q}"/></g>`;
  let s = "";
  switch (g.type) {
    case "juice": {
      const d = "M28 46 H92 L85 142 Q84 150 76 150 H44 Q36 150 35 142 Z";
      s = body(d, 76) + straw + `<path d="${d}" fill="none" ${st}/><path d="M42 90 V132" stroke="#FFF8F3" stroke-width="5" stroke-linecap="round" opacity=".7"/>
        <circle cx="92" cy="46" r="16" fill="#FFF8F3" ${st}/><circle cx="92" cy="46" r="8" fill="none" stroke="#F5BE43" stroke-width="11" stroke-dasharray="5.2 2.6" transform="rotate(-90 92 46)"/>`;
      break; }
    case "lime": {
      const d = "M34 30 H86 L82 146 Q81 152 75 152 H45 Q39 152 38 146 Z";
      s = body(d, 60) + `<g fill="#FFF8F3" fill-opacity=".75" stroke="${L}" stroke-width="2.5"><rect x="44" y="66" width="18" height="18" rx="4" transform="rotate(-12 53 75)"/><rect x="62" y="88" width="18" height="18" rx="4" transform="rotate(10 71 97)"/><rect x="45" y="108" width="18" height="18" rx="4" transform="rotate(6 54 117)"/></g>`
        + straw + `<path d="${d}" fill="none" ${st}/>
        <path d="M42 30 Q22 28 20 8 Q42 10 42 30Z" fill="#FFF8F3" ${st}/><path d="M52 30 Q44 12 58 2 Q66 18 52 30Z" fill="#FFF8F3" ${st}/>
        <circle cx="88" cy="34" r="15" fill="#FFF8F3" ${st}/><circle cx="88" cy="34" r="7" fill="none" stroke="#F5BE43" stroke-width="10" stroke-dasharray="4.6 2.4" transform="rotate(-90 88 34)"/>`;
      break; }
    case "lassi": {
      const d = "M28 50 H92 L86 142 Q85 150 77 150 H43 Q35 150 34 142 Z";
      s = body(d, 80) + `<path d="${d}" fill="none" ${st}/><path d="M26 50 Q30 22 60 22 Q90 22 94 50 Z" fill="#FFF8F3" ${st}/>
        <g fill="#C83E4D"><circle cx="46" cy="38" r="3.5"/><circle cx="62" cy="32" r="3.5"/><circle cx="76" cy="40" r="3.5"/></g>` + straw;
      break; }
    case "shake": {
      const d = "M26 44 H94 L82 112 Q80 122 70 122 H50 Q40 122 38 112 Z";
      s = `<rect x="54" y="120" width="12" height="26" fill="${B}" ${st}/><path d="M36 152 Q60 138 84 152 Q60 160 36 152Z" fill="${B}" ${st}/>` + body(d, 72, 124) + `<path d="${d}" fill="none" ${st}/>
        <path d="M28 44 Q30 14 60 14 Q90 14 92 44 Z" fill="#FFF8F3" ${st}/><circle cx="60" cy="9" r="8" fill="#C83E4D" ${st}/>` + straw;
      break; }
    case "oreo": {
      const d = "M30 44 H90 V138 Q90 150 78 150 H42 Q30 150 30 138 Z";
      const cookie = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5C1327" ${st}/><g fill="#FFF8F3"><circle cx="${x}" cy="${y-r+6}" r="1.8"/><circle cx="${x+r-6}" cy="${y}" r="1.8"/><circle cx="${x}" cy="${y+r-6}" r="1.8"/><circle cx="${x-r+6}" cy="${y}" r="1.8"/></g>`;
      s = body(d, 78) + `<path d="${d}" fill="none" ${st}/>` + cookie(48, 34, 17) + cookie(76, 30, 17) + straw;
      break; }
    case "choco": {
      const d = "M28 58 H88 V130 Q88 148 70 148 H46 Q28 148 28 130 Z";
      s = body(d, 88) + `<path d="${d}" fill="none" ${st}/><path d="M88 72 H100 Q112 72 112 86 V102 Q112 116 100 116 H88" fill="none" ${st}/>
        <g transform="rotate(16 70 40)"><rect x="64" y="0" width="12" height="58" rx="3" fill="#F5BE43" ${st}/><path d="M64 14 H76 M64 28 H76 M64 42 H76" stroke="${L}" stroke-width="2.5"/></g>
        <path d="M26 58 Q30 30 58 30 Q86 30 90 58 Z" fill="#FFF8F3" ${st}/><path d="M36 48 q7 8 14 0 t14 0 t14 0" fill="none" stroke="#5C1327" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="42" y="38" width="8" height="3.5" rx="1.7" fill="#C83E4D" transform="rotate(30 46 40)"/><rect x="58" y="36" width="8" height="3.5" rx="1.7" fill="#F5BE43" transform="rotate(-25 62 38)"/><rect x="72" y="42" width="8" height="3.5" rx="1.7" fill="#F28A2E" transform="rotate(50 76 44)"/>`;
      break; }
    case "nutty": {
      const d = "M30 44 H90 V138 Q90 150 78 150 H42 Q30 150 30 138 Z";
      s = body(d, 78) + `<path d="${d}" fill="none" ${st}/><ellipse cx="44" cy="38" rx="13" ry="9" transform="rotate(-22 44 38)" fill="#F5BE43" ${st}/><ellipse cx="72" cy="32" rx="13" ry="9" transform="rotate(18 72 32)" fill="#FFC94D" ${st}/><ellipse cx="90" cy="46" rx="11" ry="8" transform="rotate(-8 90 46)" fill="#F28A2E" ${st}/>` + straw;
      break; }
    default: {
      s = `<path d="M14 82 H106 Q102 142 60 148 Q18 142 14 82 Z" fill="${B}" ${st}/><path d="M22 106 q10 -8 19 0 t19 0 t19 0 t19 0" fill="none" stroke="${L}" stroke-width="3"/>
        <circle cx="40" cy="70" r="16" fill="#C83E4D" ${st}/><circle cx="66" cy="62" r="17" fill="#F5BE43" ${st}/><circle cx="90" cy="72" r="14" fill="#F28A2E" ${st}/>
        <g transform="rotate(-24 96 40)"><rect x="92" y="14" width="8" height="52" rx="4" fill="#FFF8F3" ${st}/><ellipse cx="96" cy="12" rx="9" ry="12" fill="#FFF8F3" ${st}/></g>`;
    }
  }
  return `<svg viewBox="0 0 120 160" aria-hidden="true" focusable="false">${s}</svg>`;
}

/* 4. RENDER MENU + FILTERS */
const menuList = document.getElementById("menu-list");
const filters = document.getElementById("filters");

menuList.innerHTML = MENU.map(cat => `
  <section class="panel cat t-${esc(cat.theme)}" data-cat="${esc(cat.id)}" aria-labelledby="cat-${esc(cat.id)}">
    <div class="panel-head">
      <div><h3 class="chip" id="cat-${esc(cat.id)}">${esc(cat.title)}</h3><p class="panel-blurb">${esc(cat.blurb)}</p></div>
      <button class="glass-btn" type="button" aria-label="${esc(cat.title)} glass: tap to sip, hold to refill">${glassSVG(cat.glass)}<span class="sip-hint">Tap to sip, hold to refill</span></button>
    </div>
    <ul class="tiles">${cat.items.map(i => `
      <li class="tile">
        <span class="name">${esc(i.name)}</span>
        ${i.desc ? `<span class="desc">${esc(i.desc)}</span>` : ""}
        ${i.price != null ? `<span class="price"><span class="sr">Rupees </span>&#8377;${esc(i.price)}</span>` : ""}
        ${i.tag ? `<span class="tag">${esc(i.tag)}</span>` : ""}
      </li>`).join("")}
    </ul>
  </section>`).join("");

filters.innerHTML = [{ id: "all", title: "All", theme: "red" }, ...MENU].map(f =>
  `<button class="pill" type="button" data-filter="${esc(f.id)}" data-t="${esc(f.theme)}" aria-pressed="${f.id === "all"}">${esc(f.title)}</button>`).join("");

filters.addEventListener("click", e => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  filters.querySelectorAll(".pill").forEach(p => p.setAttribute("aria-pressed", String(p === btn)));
  menuList.querySelectorAll(".cat").forEach(c => { c.hidden = btn.dataset.filter !== "all" && c.dataset.cat !== btn.dataset.filter; });
});

/* tap a glass to take a sip (level drops), press and hold to refill it (level rises, then it splashes) */
const HINT = "Tap to sip, hold to refill";
const levels = new WeakMap();
const getLvl = b => (levels.has(b) ? levels.get(b) : 1);
function setLvl(b, v) { v = Math.max(0, Math.min(1, v)); levels.set(b, v); b.style.setProperty("--lvl", v); return v; }
function say(b, txt, ms) {
  const h = b.querySelector(".sip-hint");
  h.textContent = txt;
  clearTimeout(b._ht);
  if (ms) b._ht = setTimeout(() => { h.textContent = getLvl(b) === 0 ? "All gone! Hold to refill" : HINT; }, ms);
}
function bubbles(b, drops) {
  const color = (b.querySelector(".liq") || {}).getAttribute ? b.querySelector(".liq").getAttribute("fill") : "#FFF8F3";
  for (let i = 0; i < (drops ? 9 : 6); i++) {
    const s = document.createElement("span");
    s.className = "bubble" + (drops ? " drop" : "");
    if (drops) s.style.setProperty("--c", color);
    s.style.left = (b.clientWidth * (0.2 + Math.random() * 0.6)) + "px";
    s.style.top = (b.clientHeight * (drops ? 0.15 : 0.3)) + "px";
    s.style.setProperty("--dx", (Math.random() * (drops ? 90 : 40) - (drops ? 45 : 20)) + "px");
    s.style.animationDelay = (i * 0.08) + "s";
    s.addEventListener("animationend", () => s.remove());
    b.appendChild(s);
  }
}
function sip(b) {
  const v = setLvl(b, getLvl(b) - 0.25);
  b.classList.remove("sipping"); void b.offsetWidth; b.classList.add("sipping");
  say(b, v === 0 ? "All gone! Hold to refill" : "Ahh, refreshing!", 1800);
  if (!reduceMotion) bubbles(b, false);
}
let hold = null;
menuList.addEventListener("pointerdown", e => {
  const b = e.target.closest(".glass-btn");
  if (!b) return;
  hold = { b, filling: false, iv: null };
  hold.t = setTimeout(() => {
    hold.filling = true;
    hold.iv = setInterval(() => {
      const v = setLvl(b, getLvl(b) + 0.06);
      say(b, "Filling up...", 0);
      if (v >= 1) { clearInterval(hold.iv); if (!reduceMotion) bubbles(b, true); say(b, "Cheers! Full glass", 2000); }
    }, 60);
  }, 260);
});
function endHold() {
  if (!hold) return;
  clearTimeout(hold.t); clearInterval(hold.iv);
  const { b, filling } = hold; hold = null;
  if (!filling) sip(b); else if (getLvl(b) < 1) say(b, HINT, 1200);
}
document.addEventListener("pointerup", endHold);
document.addEventListener("pointercancel", endHold);
menuList.addEventListener("click", e => { const b = e.target.closest(".glass-btn"); if (b && e.detail === 0) sip(b); });
menuList.addEventListener("contextmenu", e => { if (e.target.closest(".glass-btn")) e.preventDefault(); });

/* jump to a menu category from any suggestion */
function showCat(id) {
  const f = filters.querySelector(`[data-filter="${id}"]`);
  if (f) f.click();
  document.getElementById("cat-" + id).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
}

/* 5. CRAVING PICKER */
const CRAVINGS = [
  { label: "Fruity", cats: ["juices", "fruitshakes"], theme: "yellow" },
  { label: "Chocolatey", cats: ["choco", "oreo"], theme: "cherry" },
  { label: "Cool & tangy", cats: ["lime"], theme: "orange" },
  { label: "Thick & creamy", cats: ["lassi", "nutty"], theme: "blush" }
];
const cravingBox = document.getElementById("craving-chips");
const ticket = document.getElementById("ticket");
cravingBox.innerHTML = CRAVINGS.map((c, i) => `<button class="crave" type="button" data-i="${i}" data-t="${c.theme}" aria-pressed="false">${esc(c.label)}</button>`).join("");
cravingBox.addEventListener("click", e => {
  const b = e.target.closest(".crave");
  if (!b) return;
  const c = CRAVINGS[+b.dataset.i];
  cravingBox.querySelectorAll(".crave").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  const pool = MENU.filter(m => c.cats.includes(m.id)).flatMap(m => m.items.map(i => ({ ...i, cat: m.id })));
  const p = pool[Math.floor(Math.random() * pool.length)];
  ticket.hidden = false;
  ticket.style.animation = "none"; void ticket.offsetWidth; ticket.style.animation = "";
  ticket.innerHTML = `<div><p class="t-small">Feeling ${esc(c.label.toLowerCase())}? Try the</p><p class="t-name">${esc(p.name)}</p></div>
    ${p.price != null ? `<p class="t-price">&#8377;${esc(p.price)}</p>` : ""}
    <button class="btn btn-red btn-sm" type="button" data-cat="${esc(p.cat)}">Show me on the menu</button>`;
});
ticket.addEventListener("click", e => {
  const b = e.target.closest("[data-cat]");
  if (b) showCat(b.dataset.cat);
});

/* 6. LIVE NUMBERS FROM THE MENU (drink count, lowest price) */
const total = MENU.reduce((n, c) => n + c.items.length, 0);
const minPrice = Math.min(...MENU.flatMap(c => c.items.map(i => i.price)).filter(p => p != null));
document.querySelectorAll('[data-stat="from"]').forEach(el => { el.textContent = minPrice; });
const drinksEl = document.querySelector('[data-stat="drinks"]');
drinksEl.textContent = total;
if (!reduceMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    const t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 900); drinksEl.textContent = Math.round(total * k); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, { threshold: 0.5 });
  drinksEl.textContent = "0";
  io.observe(document.querySelector(".glance"));
}

/* 6b. MIX YOUR OWN: pick two fruits, blend, and see if the pair is on the menu */
const FRUIT_COLORS = { Apple: "#F2A5A5", Banana: "#FFE08A", Chikoo: "#C79A6B", Butterfruit: "#CFE79A", Strawberry: "#E4506A", Blueberry: "#8E7CC3", Mango: "#F5BE43", Guava: "#F7A8B8" };
const DARK_FRUITS = ["Blueberry", "Strawberry"];
const PAIRS = {};
MENU.forEach(c => c.items.forEach(i => {
  const w = i.name.split(" ");
  if (w.length === 2 && FRUIT_COLORS[w[0]] && FRUIT_COLORS[w[1]]) PAIRS[[...w].sort().join("|")] = { ...i, cat: c.id };
}));
const fruitChips = document.getElementById("fruit-chips");
const labGlass = document.getElementById("lab-glass");
const labResult = document.getElementById("lab-result");
const blendBtn = document.getElementById("blend");
const layers = [document.getElementById("layer1"), document.getElementById("layer2")];
let picked = [];

fruitChips.innerHTML = Object.keys(FRUIT_COLORS).map(f =>
  `<button class="fruit" type="button" data-f="${f}" style="--sw:${FRUIT_COLORS[f]}" ${DARK_FRUITS.includes(f) ? "data-dark" : ""} aria-pressed="false">${f}</button>`).join("");

function paintLab(message) {
  layers.forEach((el, i) => {
    el.style.fill = picked[i] ? FRUIT_COLORS[picked[i]] : el.style.fill;
    el.style.transform = picked[i] ? "scaleY(1)" : "scaleY(0)";
  });
  fruitChips.querySelectorAll(".fruit").forEach(b => b.setAttribute("aria-pressed", String(picked.includes(b.dataset.f))));
  blendBtn.disabled = picked.length < 2;
  labResult.innerHTML = message || (picked.length === 0 ? "Pick two fruits to start." : picked.length === 1 ? `${esc(picked[0])} is in. Add one more fruit.` : `${esc(picked[0])} and ${esc(picked[1])}. Ready to blend!`);
}
fruitChips.addEventListener("click", e => {
  const b = e.target.closest(".fruit");
  if (!b) return;
  const f = b.dataset.f;
  picked = picked.includes(f) ? picked.filter(x => x !== f) : [...picked, f].slice(-2);
  labGlass.classList.remove("blending");
  paintLab();
});
document.getElementById("clearMix").addEventListener("click", () => { picked = []; labGlass.classList.remove("blending"); paintLab(); });
const hexToRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
blendBtn.addEventListener("click", () => {
  if (picked.length < 2) return;
  const [a, b2] = picked.map(f => hexToRgb(FRUIT_COLORS[f]));
  const mix = "rgb(" + a.map((v, i) => Math.round((v + b2[i]) / 2)).join(",") + ")";
  labGlass.classList.remove("blending"); void labGlass.offsetWidth;
  if (!reduceMotion) labGlass.classList.add("blending");
  labResult.textContent = "Blending...";
  setTimeout(() => { layers.forEach(el => { el.style.fill = mix; }); }, reduceMotion ? 0 : 350);
  setTimeout(() => {
    const hit = PAIRS[[...picked].sort().join("|")];
    labResult.innerHTML = hit
      ? `Great mix! <b>${esc(hit.name)}</b> is on the menu${hit.price != null ? " for &#8377;" + esc(hit.price) : ""}.<br><button class="btn btn-red btn-sm" type="button" data-cat="${esc(hit.cat)}">Show me on the menu</button>`
      : `<b>${esc(picked[0])} + ${esc(picked[1])}</b> is a new blend. It isn&#8217;t on the menu board, but you can ask at the counter.`;
  }, reduceMotion ? 0 : 900);
});
labResult.addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) showCat(b.dataset.cat); });

/* 7. MOBILE NAVIGATION */
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
const setNav = open => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); };
toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", e => { if (e.target.closest("a")) setNav(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setNav(false); toggle.focus(); } });
window.matchMedia("(min-width: 881px)").addEventListener("change", e => { if (e.matches) setNav(false); });

/* 8. SURPRISE ME: the sticker and the button both pick a random drink */
const sticker = document.getElementById("sticker");
const stBtn = document.getElementById("stickerBtn");
const stLink = sticker.querySelector(".st-link");
const heroArt = sticker.parentElement;
const allItems = MENU.flatMap(c => c.items.map(i => ({ ...i, cat: c.id })));
const CONFETTI = ["#C83E4D", "#F5BE43", "#F28A2E", "#FFC94D", "#F6B9C1", "#86173A"];
let lastPick = -1, busy = false;

function showPick(title, p, withLink) {
  stBtn.innerHTML = `<p class="st-top">${title}</p>
    <p class="st-main">${esc(p.name)}${p.price != null ? `<span>&#8377;${esc(p.price)}</span>` : ""}</p>`;
  stLink.hidden = !withLink;
  if (withLink) stLink.dataset.cat = p.cat;
}
function burst() {
  const x = sticker.offsetLeft + sticker.offsetWidth / 2;
  const y = sticker.offsetTop + sticker.offsetHeight / 2;
  const shapes = ["", "sq", "drop"];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "fx " + shapes[i % 3];
    s.style.setProperty("--c", CONFETTI[i % CONFETTI.length]);
    s.style.left = x + "px"; s.style.top = y + "px";
    const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.5, d = 90 + Math.random() * 80;
    s.style.setProperty("--dx", Math.cos(a) * d + "px");
    s.style.setProperty("--dy", Math.sin(a) * d - 40 + "px");
    s.style.setProperty("--r", Math.random() * 160 - 80 + "deg");
    s.addEventListener("animationend", () => s.remove());
    heroArt.appendChild(s);
  }
}
function surprise() {
  if (busy) return;
  busy = true;
  sticker.classList.remove("idle", "pop");
  let n;
  do { n = Math.floor(Math.random() * allItems.length); } while (n === lastPick && allItems.length > 1);
  lastPick = n;
  const finish = () => {
    showPick("Today&#8217;s pick", allItems[n], true);
    void sticker.offsetWidth; sticker.classList.add("pop");
    if (!reduceMotion) burst();
    busy = false;
  };
  if (reduceMotion) { finish(); return; }
  let t = 0;
  const timer = setInterval(() => {
    showPick("Picking&hellip;", allItems[Math.floor(Math.random() * allItems.length)], false);
    if (++t >= 9) { clearInterval(timer); finish(); }
  }, 95);
}
document.getElementById("surprise").addEventListener("click", surprise);
stBtn.addEventListener("click", surprise);
stLink.addEventListener("click", () => {
  const b = filters.querySelector(`[data-filter="${stLink.dataset.cat}"]`);
  if (b) b.click();
});

/* 9. MAP: a drawn map card always works. The live Google map loads on a tap,
   and automatically once the site is hosted (GitHub Pages and similar). */
const mapBox = document.getElementById("map");
const MAP_SRC = "https://maps.google.com/maps?q=12.9330596,77.6084416&z=17&output=embed";
function loadMap() {
  mapBox.querySelector(".map-live").innerHTML = `<iframe title="Live map showing Variety Juice in SG Palya, Bengaluru" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${MAP_SRC}" style="width:100%;border:0"></iframe>`;
  mapBox.classList.add("live");
}
document.getElementById("loadMap").addEventListener("click", loadMap);
if (/(github\.io|pages\.dev|netlify\.app|vercel\.app)$/.test(location.hostname)) loadMap();

/* 10. NOTICES + YEAR */
document.querySelectorAll("[data-unverified]").forEach(el => { if (VERIFIED[el.dataset.unverified]) el.remove(); });
document.getElementById("year").textContent = new Date().getFullYear();
