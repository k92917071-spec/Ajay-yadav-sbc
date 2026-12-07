'use strict';
/* ================= CONFIG ================= */
const CONFIG = {
  // Firebase Realtime Database URL (README me setup steps). Khali chhodne par app local demo mode me chalegi.
  FIREBASE_DB_URL: 'https://shri-balaji-collage-default-rtdb.asia-southeast1.firebasedatabase.app',
  ROOT: 'sbc_reunion_2027',
  SALT: 'sbc-reunion-2027-v1',
  ADMIN_HASH: '71c5163cf2c63657fb574c6784f1579257c372ba3074161bd47e2ced44168df3',
  LOGO: 'https://sbcpacheri.com/uploads/en/2025/May-2/57-college-logo.png',
  COLLEGE: 'Shri Balaji College, Pacheri Bari',
  CREATOR: 'Ajay Yadav'
};

/* ================= HELPERS ================= */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const arr = o => Array.isArray(o) ? o.filter(Boolean) : Object.values(o || {});
const entries = o => Object.entries(o || {});
const canon = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const num = v => Number(v) || 0;
const inr = n => '₹' + num(n).toLocaleString('en-IN');

const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 20a6 6 0 00-3-5.2"/>',
  wallet: '<path d="M3 7a2 2 0 012-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="16.5" cy="13.5" r="1.2"/>',
  heart: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pencil: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;

function nameHue(n) { let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
function avatar(m, size = 40) {
  const st = `width:${size}px;height:${size}px;font-size:${Math.round(size * .4)}px`;
  if (m && m.photo) return `<img class="av" style="${st}" src="${esc(m.photo)}" alt="" loading="lazy">`;
  const n = (m && m.name) || '?';
  const ini = n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const h = nameHue(n);
  return `<span class="av" style="${st};background:linear-gradient(135deg,hsl(${h},60%,42%),hsl(${(h + 40) % 360},65%,34%))">${esc(ini)}</span>`;
}
function ago(ts) {
  const s = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (s < 60) return 'abhi';
  if (s < 3600) return Math.floor(s / 60) + ' min pehle';
  if (s < 86400) return Math.floor(s / 3600) + ' ghante pehle';
  if (s < 86400 * 7) return Math.floor(s / 86400) + ' din pehle';
  return new Date(ts).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}
function clock(ts) { return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }); }
function fmtDate(d) {
  if (!d) return '';
  const o = new Date(d + 'T00:00:00');
  return isNaN(o) ? d : o.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function fmtTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  if (isNaN(h)) return t;
  return `${((h + 11) % 12) + 1}:${String(m || 0).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}
function toast(msg) {
  const r = $('#toastRoot');
  r.innerHTML = `<div class="toast">${esc(msg)}</div>`;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => r.innerHTML = '', 2600);
}
function confetti() {
  const em = ['🎉', '🎊', '✨', '🎓', '💛', '🥳'];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'conf';
    s.textContent = em[i % em.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
    s.style.animationDelay = Math.random() * .4 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 3800);
  }
}
async function hashCode(code) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(canon(code)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(CONFIG.SALT), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function genCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = crypto.getRandomValues(new Uint8Array(8));
  const s = [...b].map(x => A[x % A.length]).join('');
  return `SBC-${s.slice(0, 4)}-${s.slice(4)}`;
}
function compress(file, max, q) {
  return new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.round(img.width * k), h = Math.round(img.height * k);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(u);
      res(c.toDataURL('image/jpeg', q));
    };
    img.onerror = () => rej(new Error('img'));
    img.src = u;
  });
}

/* ================= STATE / STORE ================= */
const emptyState = () => ({ event: {}, fund: {}, members: {}, polls: {}, notices: {}, chat: {}, gallery: {}, activity: {} });
let S = emptyState();
const isRemote = () => CONFIG.FIREBASE_DB_URL.startsWith('https://');
const dbUrl = p => `${CONFIG.FIREBASE_DB_URL.replace(/\/+$/, '')}/${CONFIG.ROOT}${p ? '/' + p : ''}.json`;
const LS = { state: 'sbc27_state', session: 'sbc27_session', theme: 'sbc27_theme', codes: 'sbc27_codes' };
const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };

function setIn(path, val) {
  const p = path.split('/');
  let o = S;
  for (let i = 0; i < p.length - 1; i++) { if (typeof o[p[i]] !== 'object' || o[p[i]] === null) o[p[i]] = {}; o = o[p[i]]; }
  if (val === null) delete o[p[p.length - 1]]; else o[p[p.length - 1]] = val;
}
async function dbSet(path, val, quiet) {
  setIn(path, val);
  if (!isRemote()) jset(LS.state, S);
  if (!quiet) render();
  if (!isRemote()) return;
  try {
    const r = await fetch(dbUrl(path), { method: val === null ? 'DELETE' : 'PUT', headers: { 'Content-Type': 'application/json' }, body: val === null ? undefined : JSON.stringify(val) });
    if (!r.ok) throw new Error(r.status);
  } catch { toast('Sync nahi hua — internet check karein'); }
}
const ACT_TTL = 30 * 60 * 1000;
function log(text) {
  const a = actor(), mid = a ? a.id : 'guest';
  entries(S.activity).forEach(([k, v]) => { if (v && v.mid === mid) dbSet('activity/' + k, null, true); });
  dbSet('activity/' + uid(), { ts: Date.now(), mid, name: a ? a.name : 'Guest', text }, true);
  softRender();
}
function cleanActivity() {
  const lim = Date.now() - ACT_TTL;
  entries(S.activity).forEach(([k, v]) => { if (!v || num(v.ts) < lim) dbSet('activity/' + k, null, true); });
}

/* ================= SESSION ================= */
let session = jget(LS.session, {});
let me = null, isAdmin = false;
function resolveSession() {
  isAdmin = !!(session.ah && session.ah === CONFIG.ADMIN_HASH);
  me = null;
  const m = session.mid && S.members[session.mid];
  if (m && m.ch === session.mh) me = { ...m, id: session.mid };
  else if (session.mid && Object.keys(S.members).length) { delete session.mid; delete session.mh; jset(LS.session, session); }
}
function actor() {
  if (me) return { id: me.id, name: me.name, stream: me.stream, photo: me.photo };
  if (isAdmin) return { id: 'admin', name: 'Admin', stream: 'Organizer' };
  return null;
}
const can = mid => isAdmin || (me && me.id === mid);
function needLogin() { toast('Pehle apne personal code se login karein'); openLogin(); }
const M = id => (id === 'admin' ? { name: 'Admin' } : S.members[id] ? { ...S.members[id], id } : { name: 'Ex-member' });
async function doLogin(code) {
  const h = await hashCode(code);
  if (h === CONFIG.ADMIN_HASH) { session.ah = h; jset(LS.session, session); resolveSession(); return 'admin'; }
  const hit = entries(S.members).find(([, m]) => m.ch === h);
  if (hit) { session.mid = hit[0]; session.mh = h; jset(LS.session, session); resolveSession(); return 'member'; }
  return null;
}
function logout() { session = {}; jset(LS.session, session); resolveSession(); closeModal(); render(); toast('Logout ho gaye'); }

/* ================= SYNC ================= */
let pendingRender = false, pullTimer = null, es = null;
function isTyping() { const a = document.activeElement; return a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('#view').contains(a); }
function softRender() { if (isTyping()) pendingRender = true; else render(); }
async function loadSeed() { try { const r = await fetch('./data.json', { cache: 'no-store' }); if (r.ok) return await r.json(); } catch { } return emptyState(); }
async function pull() {
  if (!isRemote()) return;
  try {
    const r = await fetch(dbUrl(''), { cache: 'no-store' });
    if (!r.ok) throw 0;
    const d = await r.json();
    if (d === null) { const seed = await loadSeed(); S = Object.assign(emptyState(), seed); await fetch(dbUrl(''), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(seed) }); }
    else S = Object.assign(emptyState(), d);
    resolveSession(); cleanActivity(); softRender();
  } catch { }
}
const schedulePull = () => { clearTimeout(pullTimer); pullTimer = setTimeout(pull, 350); };
async function boot() {
  const theme = localStorage.getItem(LS.theme) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  if (isRemote()) {
    await pull();
    try { es = new EventSource(dbUrl('')); es.addEventListener('put', schedulePull); es.addEventListener('patch', schedulePull); } catch { }
    setInterval(pull, 25000);
  } else {
    const saved = jget(LS.state, null);
    S = Object.assign(emptyState(), saved || await loadSeed());
    if (!saved) jset(LS.state, S);
  }
  resolveSession();
  const q = new URLSearchParams(location.search).get('c');
  if (q) {
    history.replaceState(null, '', location.pathname);
    const r = await doLogin(q);
    toast(r === 'member' ? `Swagat hai, ${me.name}! 🎉` : r === 'admin' ? 'Admin login ho gaya' : 'Link ka code galat hai');
  }
  render();
  cleanActivity();
  setInterval(tickCountdown, 1000);
  setInterval(() => { cleanActivity(); if (tab === 'home') softRender(); }, 60000);
}

/* ================= VIEW ================= */
let tab = 'home', galFilter = 'all', memFilter = 'ALL', memQ = '', lastChat = 0, pendingImg = null;
const TABS = [['home', 'Home', 'home'], ['gallery', 'Yaadein', 'image'], ['chat', 'Chat', 'chat'], ['members', 'Batch', 'users'], ['funds', 'Funds', 'wallet']];

function render() {
  pendingRender = false;
  renderHeader();
  $('#nav').innerHTML = TABS.map(([k, l, i]) => `<button data-a="tab" data-k="${k}" class="${tab === k ? 'on' : ''}">${ic(i)}<span>${l}</span></button>`).join('');
  const views = { home: vHome, gallery: vGallery, chat: vChat, members: vMembers, funds: vFunds };
  $('#view').innerHTML = (isRemote() ? '' : (isAdmin ? `<div class="banner"><b>Demo mode:</b> Firebase URL set nahi hai, isliye data sirf is phone me hai. README dekhkar live sync chalu karein.</div>` : '')) + views[tab]();
  if (tab === 'chat') { const b = $('#chatBox'); const n = arr(S.chat).length; if (b && n !== lastChat) { b.scrollTop = b.scrollHeight; lastChat = n; } }
  tickCountdown();
}
function renderHeader() {
  const ev = S.event || {};
  const right = me || isAdmin
    ? `${isAdmin ? `<button class="hbtn gold" data-a="admin">${ic('shield', 'sm')}<span>Admin</span></button>` : ''}<button class="hbtn" data-a="menu" aria-label="Profile">${me ? avatar(me, 26) : ic('shield', 'sm')}</button>`
    : `<button class="hbtn gold" data-a="login">${ic('key', 'sm')}<span>Login</span></button>`;
  $('#hdr').innerHTML = `
    <img class="logo" src="${esc(CONFIG.LOGO)}" alt="Logo" onerror="this.style.visibility='hidden'">
    <div class="brand"><b>${esc(CONFIG.COLLEGE)}</b><span>${me ? 'Hi, ' + esc(me.name.split(' ')[0]) + ' 👋' : isAdmin ? 'Admin mode' : 'Reunion Party • Guest mode'}</span></div>
    <button class="hbtn" data-a="theme" aria-label="Theme">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button>${right}`;
}

/* ---- HOME ---- */
function eventStart() {
  const ev = S.event || {};
  if (!ev.date) return null;
  const d = new Date(`${ev.date}T${ev.time || '11:00'}:00`);
  return isNaN(d) ? null : d;
}
function tickCountdown() {
  const st = eventStart(); if (!st || !$('#cdD')) return;
  const diff = Math.max(0, st - Date.now());
  const set = (id, v) => { const e = $('#' + id); if (e) e.textContent = String(v).padStart(2, '0'); };
  set('cdD', Math.floor(diff / 864e5)); set('cdH', Math.floor(diff / 36e5) % 24); set('cdM', Math.floor(diff / 6e4) % 60); set('cdS', Math.floor(diff / 1e3) % 60);
}
const PROMPTS = [
  'College ki sabse yaadgar canteen memory kya hai?', 'Kaunsa teacher sabse zyada yaad aata hai aur kyun?', 'Last bench par baithkar sabse badi shararat kya ki thi?',
  'College ka pehla din yaad hai? Kaisa tha?', 'Farewell wala din — ek line me batao kya feel hua tha.', 'Exam se pehle wali raat ka koi kissa?',
  'Class ka sabse funny dost kaun tha?', 'College ke time ka favourite gaana kaunsa tha?', 'Bunk maarke kahan jaate the?', 'Batch ki sabse achhi trip ya event kaunsa raha?',
  'Ek photo jisme aap sabse zyada hanse the — upload karo!', 'College ke gate par sabse pehle kisse milte the?', 'Apne dost ko ek line ka shukriya likho.', 'Aaj kaunsa purana dost yaad aaya?'
];
function vHome() {
  const ev = S.event || {};
  const mems = entries(S.members).map(([id, m]) => ({ ...m, id }));
  const yes = mems.filter(m => m.rsvp === 'yes');
  const guests = yes.reduce((s, m) => s + num(m.guests), 0);
  const hero = (arr(S.gallery).sort((a, b) => b.ts - a.ts).find(g => g.year === 'College') || {}).url || '';
  const day = Math.floor(Date.now() / 864e5);
  const st = eventStart();
  return `
  <section class="hero" style="${hero ? `background-image:url('${esc(hero)}')` : ''}"><div class="hero-in">
    <span class="badge ${ev.status === 'Confirmed' ? 'ok' : 'warn'}">${ev.status === 'Confirmed' ? '✔ Confirmed' : '● Tentative'}</span>
    <h1>${esc(ev.title)}</h1>
    <p>${esc(ev.tagline || '')}</p>
    <div class="meta">
      <span>${ic('cal', 'sm')}${ev.date ? esc(fmtDate(ev.date)) : 'Date jald announce hogi'}</span>
      ${ev.date ? `<span>${ic('clock', 'sm')}${esc(fmtTime(ev.time))} se</span>` : ''}
      <span>${ic('pin', 'sm')}${esc(ev.venue)}</span>
    </div>
    ${st ? `<div class="cd"><div><b id="cdD">--</b><small>Din</small></div><div><b id="cdH">--</b><small>Ghante</small></div><div><b id="cdM">--</b><small>Min</small></div><div><b id="cdS">--</b><small>Sec</small></div></div>`
      : `<div class="soon"><span class="pulse">⏳ Date abhi fix nahi hui</span><b>Poll me vote karke apni pasand batayein</b>${isAdmin ? dateForm() : ''}</div>`}
    <div class="row" style="margin-top:14px;gap:8px;flex-wrap:wrap">
      <button class="btn gold grow" data-a="share">${ic('share', 'sm')} WhatsApp par share</button>
      ${st ? `<button class="btn ghost" style="background:rgba(255,255,255,.16);color:#fff;border:0" data-a="ics">${ic('cal', 'sm')} Calendar</button>` : ''}
      ${isAdmin && st ? `<button class="btn ghost" style="background:rgba(255,255,255,.16);color:#fff;border:0" data-a="editEvent">${ic('pencil', 'sm')} Date badlein</button>` : ''}
    </div>
  </div></section>

  <div class="stats">
    <div class="stat"><b style="color:var(--ok)">${yes.length}</b><span>Aa rahe hain</span></div>
    <div class="stat"><b>${yes.length + guests}</b><span>Total log (guests sahit)</span></div>
    <div class="stat"><b>${mems.length}</b><span>Batch members</span></div>
  </div>

  <div class="card prompt">
    <h2>💭 Aaj ka "Yaad hai?"</h2>
    <p style="margin:6px 0 12px;font-weight:600">${esc(PROMPTS[day % PROMPTS.length])}</p>
    <div class="row" style="gap:8px"><button class="btn sm" data-a="tab" data-k="chat">Chat me batao</button><button class="btn sm gold" data-a="upload">${ic('camera', 'sm')} Photo daalo</button></div>
  </div>

  ${rsvpCard(yes)}
  ${pollsCard()}
  ${noticesCard()}
  ${starsCard(mems)}
  ${feedCard()}
  <div class="foot">${esc(CONFIG.COLLEGE)} • Batch 2018–2021<br>Designed & Developed by <b>${esc(CONFIG.CREATOR)}</b></div>`;
}
function dateForm() {
  const e = S.event || {}, today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  return `<form data-f="quickDate" style="margin-top:12px;text-align:left"><div class="tiny" style="opacity:.9;margin-bottom:6px">🛡️ Admin: date tay hote hi yahin select karein</div>
    <div class="grid2"><input class="inp" type="date" name="date" required min="${today}"><input class="inp" type="time" name="time" value="${esc(e.time || '11:00')}"></div>
    <button class="btn gold block" style="margin-top:8px">📅 Date fix karein aur countdown shuru karein</button></form>`;
}
function rsvpCard(yes) {
  const m = me ? S.members[me.id] : null;
  const body = !me
    ? `<div class="notelog">RSVP ke liye apne personal code se login karein.<br><button class="btn sm" style="margin-top:8px" data-a="login">${ic('key', 'sm')} Login</button></div>`
    : `<div class="rsvp">${[['yes', '🎉 Aa raha hun'], ['maybe', '🤔 Shayad'], ['no', '😔 Nahi aa sakta']].map(([k, l]) => `<button data-a="rsvp" data-v="${k}" class="${k} ${m.rsvp === k ? 'on' : ''}">${l}</button>`).join('')}</div>
       <div class="row sp"><span class="bold" style="font-size:13px">Saath me guests</span><div class="stepper"><button data-a="guests" data-d="-1">−</button><b>${num(m.guests)}</b><button data-a="guests" data-d="1">+</button></div></div>`;
  return `<div class="card"><h2>Meri Attendance</h2><p class="sub">${me ? esc(me.name) + ' ke naam se save hogi' : 'Sirf apni hi attendance badal sakte hain'}</p>${body}
    ${yes.length ? `<div style="margin-top:14px"><div class="tiny mut" style="margin-bottom:8px">Ye log pakka aa rahe hain:</div><div class="avs">${yes.slice(0, 14).map(y => avatar(y, 34)).join('')}</div>${yes.length > 14 ? `<div class="tiny mut" style="margin-top:6px">+${yes.length - 14} aur</div>` : ''}</div>` : ''}</div>`;
}
function pollsCard() {
  const polls = entries(S.polls).map(([id, p]) => ({ ...p, id })).sort((a, b) => b.ts - a.ts);
  return `<div class="card"><h2>📊 Polls ${isAdmin ? `<button class="btn sm" data-a="newPoll">${ic('plus', 'sm')} Poll</button>` : ''}</h2><p class="sub">Vote ke saath aapka naam dikhega</p>
  ${polls.map(p => {
    const opts = arr(p.options), votes = p.votes || {}, total = Object.keys(votes).length || 0, mine = me && votes[me.id];
    return `<div class="poll"><div class="row sp"><b style="font-size:13.5px">${esc(p.question)}</b>
      ${isAdmin ? `<span class="row" style="gap:6px"><button class="tag" data-a="togglePoll" data-id="${p.id}">${p.closed ? 'Open karein' : 'Band karein'}</button><button class="xbtn" data-a="del" data-p="polls/${p.id}" data-t="poll">${ic('trash', 'sm')}</button></span>` : ''}</div>
      ${p.closed ? '<div class="tiny mut">🔒 Poll band hai</div>' : ''}
      ${opts.map(o => {
        const vs = entries(votes).filter(([, v]) => v === o.id).map(([k]) => M(k).name.split(' ')[0]);
        const pct = total ? Math.round(vs.length / total * 100) : 0;
        return `<button class="opt ${mine === o.id ? 'mine' : ''}" data-a="vote" data-id="${p.id}" data-o="${esc(o.id)}"><i class="bar" style="width:${pct}%"></i><div class="t"><span>${mine === o.id ? '✔ ' : ''}${esc(o.label)}</span><span>${vs.length} • ${pct}%</span></div>${vs.length ? `<div class="who">${esc(vs.join(', '))}</div>` : ''}</button>`;
      }).join('')}</div>`;
  }).join('') || '<div class="empty">Abhi koi poll nahi</div>'}</div>`;
}
function commentsBlock(base, comments, label) {
  const list = entries(comments).map(([id, c]) => ({ ...c, id })).sort((a, b) => a.ts - b.ts);
  return `<div style="margin-top:8px">${list.map(c => `<div class="cm">${avatar(M(c.mid), 24)}<div class="grow"><b>${esc(c.name)}</b> <span class="tiny mut">${ago(c.ts)}</span><div style="word-break:break-word">${esc(c.text)}</div></div>${can(c.mid) ? `<button class="xbtn" data-a="del" data-p="${base}/${c.id}" data-t="comment">${ic('x', 'sm')}</button>` : ''}</div>`).join('')}
  <form class="cmf" data-f="comment" data-base="${base}"><input class="inp" name="t" maxlength="300" placeholder="${esc(label || 'Comment likhein...')}" autocomplete="off"><button class="btn sm" style="height:38px">Post</button></form></div>`;
}
function noticesCard() {
  const ns = entries(S.notices).map(([id, n]) => ({ ...n, id })).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.ts - a.ts);
  return `<div class="card"><h2>📢 Notice Board ${isAdmin ? `<button class="btn sm" data-a="newNotice">${ic('plus', 'sm')} Notice</button>` : ''}</h2>
  ${ns.map(n => {
    const likes = Object.keys(n.likes || {});
    return `<div class="notice ${n.pinned ? 'pin' : ''}"><div class="row sp"><h3>${n.pinned ? '📌 ' : ''}${esc(n.title)}</h3>
      ${isAdmin ? `<span class="row" style="gap:6px"><button class="xbtn" data-a="editNotice" data-id="${n.id}">${ic('pencil', 'sm')}</button><button class="xbtn" data-a="del" data-p="notices/${n.id}" data-t="notice">${ic('trash', 'sm')}</button></span>` : ''}</div>
      <div class="tiny mut">${esc(n.name || 'Admin')} • ${ago(n.ts)}</div><p>${esc(n.body)}</p>
      <button class="like ${me && likes.includes(me.id) ? 'on' : ''}" data-a="like" data-p="notices/${n.id}/likes">${ic('heart', 'sm')} ${likes.length}</button>
      ${commentsBlock(`notices/${n.id}/comments`, n.comments)}</div>`;
  }).join('') || '<div class="empty">Koi notice nahi</div>'}</div>`;
}
function userStats(mid) {
  let chats = 0, photos = 0, votes = 0, cms = 0;
  arr(S.chat).forEach(c => { if (c.mid === mid) chats++; });
  arr(S.gallery).forEach(g => { if (g.mid === mid) photos++; arr(g.comments).forEach(c => { if (c.mid === mid) cms++; }); });
  arr(S.polls).forEach(p => { if ((p.votes || {})[mid]) votes++; });
  arr(S.notices).forEach(n => arr(n.comments).forEach(c => { if (c.mid === mid) cms++; }));
  return { chats, photos, votes, cms };
}
function badgesFor(mid, m) {
  const s = userStats(mid), b = ['🎓 Verified Alumni'];
  if (s.photos) b.push('📸 Yaadein Wale'); if (s.votes) b.push('🗳️ Voter'); if (s.chats >= 5) b.push('💬 Baatuni');
  if (num(m.feePaid) > 0) b.push('💚 Yogdaan'); if (m.rsvp === 'yes') b.push('⭐ Pakka Aane Wala'); if (num(m.feePaid) >= num(m.feeRequired) && num(m.feeRequired) > 0) b.push('🏆 Fully Paid');
  return b;
}
function starsCard(mems) {
  const sc = mems.map(m => { const s = userStats(m.id); return { m, p: s.chats + s.photos * 3 + s.votes * 2 + s.cms + (m.rsvp === 'yes' ? 2 : 0) }; }).filter(x => x.p > 0).sort((a, b) => b.p - a.p).slice(0, 3);
  if (!sc.length) return '';
  return `<div class="card"><h2>🌟 Batch Stars <small>sabse active</small></h2>${sc.map((x, i) => `<div class="star"><span class="medal">${['🥇', '🥈', '🥉'][i]}</span>${avatar(x.m, 34)}<div class="grow"><b>${esc(x.m.name)}</b><div class="tiny mut">${x.p} points</div></div></div>`).join('')}</div>`;
}
function feedCard() {
  const lim = Date.now() - ACT_TTL, last = {};
  arr(S.activity).forEach(a => { if (num(a.ts) >= lim && (!last[a.mid] || a.ts > last[a.mid].ts)) last[a.mid] = a; });
  const items = Object.values(last).sort((a, b) => b.ts - a.ts).slice(0, 8);
  if (!items.length) return '';
  return `<div class="card"><h2>⚡ Batch Activity <small>har member ka aakhri kaam • 30 min me hat jata hai</small></h2>${items.map(a => `<div class="feed">${avatar(M(a.mid), 28)}<div class="grow"><b>${esc(a.name)}</b> ${esc(a.text)}</div><span class="tiny mut">${ago(a.ts)}</span></div>`).join('')}</div>`;
}

/* ---- GALLERY ---- */
function vGallery() {
  let gs = entries(S.gallery).map(([id, g]) => ({ ...g, id })).sort((a, b) => b.ts - a.ts);
  if (galFilter === 'college') gs = gs.filter(g => g.year === 'College');
  if (galFilter === 'mem') gs = gs.filter(g => g.year !== 'College');
  if (galFilter === 'mine') gs = gs.filter(g => me && g.mid === me.id);
  return `<div class="card"><h2>📸 Yaadein Gallery <small>${gs.length} photos</small></h2><p class="sub">Apni purani memories share karein. Aap sirf apni photos edit/delete kar sakte hain.</p>
  <div class="chips">${[['all', 'Sab'], ['college', '🏫 College'], ['mem', '💛 Yaadein'], ['mine', 'Meri']].map(([k, l]) => `<button class="chip ${galFilter === k ? 'on' : ''}" data-a="galf" data-k="${k}">${l}</button>`).join('')}</div></div>
  ${gs.length ? `<div class="gal">${gs.map(g => {
    const likes = Object.keys(g.likes || {}), nc = arr(g.comments).length;
    return `<div class="tile"><span class="yr">${esc(g.year || '')}</span><img class="ph" loading="lazy" src="${esc(g.url)}" alt="" data-a="lightbox" data-id="${g.id}" onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27200%27%3E%3Crect width=%27300%27 height=%27200%27 fill=%27%23dfe5f0%27/%3E%3Ctext x=%2750%25%27 y=%2750%25%27 text-anchor=%27middle%27 fill=%27%23889%27 font-size=%2714%27%3EPhoto load nahi hui%3C/text%3E%3C/svg%3E'">
      <div class="cap">${g.caption ? `<p>${esc(g.caption)}</p>` : ''}<div class="row sp"><span class="row tiny" style="gap:6px;min-width:0">${avatar(M(g.mid), 20)}<span class="ellip">${esc(M(g.mid).name.split(' ')[0])}</span></span>
      <span class="row" style="gap:4px"><button class="like ${me && likes.includes(me.id) ? 'on' : ''}" data-a="like" data-p="gallery/${g.id}/likes">${ic('heart', 'sm')} ${likes.length}</button><button class="like" data-a="lightbox" data-id="${g.id}">💬 ${nc}</button></span></div></div></div>`;
  }).join('')}</div>` : `<div class="empty"><b>🖼️</b>Yahan abhi koi photo nahi.<br>Pehli yaad aap daalein!</div>`}
  <button class="fab" data-a="upload">${ic('camera')} Yaad share karein</button>`;
}
function openLightbox(id) {
  const g = S.gallery[id]; if (!g) return;
  const likes = Object.keys(g.likes || {});
  openModal(`<div class="mh"><div class="row">${avatar(M(g.mid), 32)}<div><b>${esc(M(g.mid).name)}</b><div class="tiny mut">${esc(g.year || '')} • ${ago(g.ts)}</div></div></div><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <div class="lb"><img src="${esc(g.url)}" alt=""></div>
  ${g.caption ? `<p style="margin:10px 0">${esc(g.caption)}</p>` : ''}
  <div class="row" style="gap:8px;margin:8px 0"><button class="like ${me && likes.includes(me.id) ? 'on' : ''}" data-a="like" data-p="gallery/${id}/likes" data-reopen="${id}">${ic('heart', 'sm')} ${likes.length}</button>
  ${can(g.mid) ? `<button class="btn sm ghost" data-a="editPhoto" data-id="${id}">${ic('pencil', 'sm')} Edit</button><button class="btn sm bad" data-a="del" data-p="gallery/${id}" data-t="photo">${ic('trash', 'sm')} Delete</button>` : ''}</div>
  ${commentsBlock(`gallery/${id}/comments`, g.comments, 'Is yaad par comment...')}`);
}

/* ---- CHAT ---- */
function vChat() {
  const msgs = entries(S.chat).map(([id, c]) => ({ ...c, id })).sort((a, b) => a.ts - b.ts).slice(-150);
  const blocked = me && me.chatAllowed === false;
  return `<div class="card"><h2>💬 Batch Chat <small>${msgs.length} messages</small></h2><p class="sub">Har message aapke naam se dikhega. Phone number kisi ka nahi dikhta.</p>
  <div class="chatbox" id="chatBox">${msgs.map(c => {
    const mine = (me && me.id === c.mid) || (isAdmin && c.mid === 'admin' && !me);
    return `<div class="msg ${mine ? 'me' : ''}">${avatar(M(c.mid), 28)}<div class="bub"><div class="n"><span>${esc(c.name)}</span>${c.stream ? `<span style="opacity:.7">${esc(c.stream)}</span>` : ''}${can(c.mid) ? `<button data-a="del" data-p="chat/${c.id}" data-t="message" style="opacity:.8;text-decoration:underline;font-size:10px">del</button>` : ''}</div><p>${esc(c.text)}</p><div class="tm">${clock(c.ts)}</div></div></div>`;
  }).join('') || '<div class="empty"><b>👋</b>Pehla message aap bhejein!</div>'}</div>
  ${!actor() ? `<div class="notelog" style="margin-top:10px">Guest mode me sirf padh sakte hain.<br><button class="btn sm" style="margin-top:8px" data-a="login">${ic('key', 'sm')} Code se login</button></div>`
      : blocked ? `<div class="notelog" style="margin-top:10px">Admin ne aapka chat access band kiya hai.</div>`
        : `<form class="chatform" data-f="chat"><input class="inp" id="chatIn" name="t" maxlength="400" placeholder="Message likhein..." autocomplete="off"><button class="btn" aria-label="Send">${ic('send', 'sm')}</button></form>`}</div>`;
}

/* ---- MEMBERS ---- */
function vMembers() {
  const q = memQ.toLowerCase().trim();
  const list = entries(S.members).map(([id, m]) => ({ ...m, id })).filter(m => (memFilter === 'ALL' || m.stream === memFilter) && (!q || (m.name + ' ' + (m.city || '')).toLowerCase().includes(q))).sort((a, b) => a.name.localeCompare(b.name));
  return `<div class="card"><h2>👥 Batch Members ${isAdmin ? `<button class="btn sm" data-a="newMember">${ic('plus', 'sm')} Add</button>` : ''}</h2><p class="sub">Kisi par tap karke profile aur photo dekhein</p>
  <input class="inp" id="memQ" placeholder="Naam ya city search karein..." value="${esc(memQ)}" style="margin-bottom:10px">
  <div class="chips">${[['ALL', 'Sab'], ['Math', 'Math'], ['Bio', 'Bio']].map(([k, l]) => `<button class="chip ${memFilter === k ? 'on' : ''}" data-a="memf" data-k="${k}">${l}</button>`).join('')}</div></div>
  ${list.map(m => `<button class="mem" data-a="member" data-id="${m.id}">${avatar(m, 48)}<div class="grow"><div class="row" style="gap:6px"><b class="ellip">${esc(m.name)}</b><span class="tag ${esc(m.stream)}">${esc(m.stream)}</span></div>
    <div class="tiny mut ellip">${esc(m.city || '')}${m.role ? ' • ' + esc(m.role) : ''}</div><div class="tiny" style="margin-top:2px"><span class="dot ${m.rsvp || 'none'}"></span> ${{ yes: 'Aa raha hai', maybe: 'Shayad', no: 'Nahi aa sakta' }[m.rsvp] || 'Abhi jawab nahi diya'}</div></div></button>`).join('') || '<div class="empty">Koi member nahi mila</div>'}`;
}
function openMember(id) {
  const m = S.members[id]; if (!m) return;
  pendingImg = null;
  const self = me && me.id === id, s = userStats(id);
  openModal(`<div class="mh"><h3>Profile</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <div class="row" style="gap:14px">${avatar(m, 76)}<div><div class="bold" style="font-size:17px">${esc(m.name)}</div><div class="mut">${esc(m.stream)} • ${esc(m.city || '')}</div><div class="mut tiny">${esc(m.role || '')}</div></div></div>
  ${m.bio ? `<p style="margin:12px 0 0">${esc(m.bio)}</p>` : ''}
  <div class="badges">${badgesFor(id, m).map(b => `<span class="bd">${b}</span>`).join('')}</div>
  <div class="stats" style="margin:14px 0 0"><div class="stat"><b>${s.photos}</b><span>Photos</span></div><div class="stat"><b>${s.chats}</b><span>Messages</span></div><div class="stat"><b>${s.votes + s.cms}</b><span>Vote/Comment</span></div></div>
  ${self ? `<form data-f="profile" style="margin-top:14px;border-top:1px solid var(--line);padding-top:6px"><div class="bold" style="margin-top:8px">📷 Meri photo badlein</div>
    <p class="tiny mut" style="margin:4px 0 0">Naam, city aur baaki jaankari sirf Admin badal sakta hai.</p>
    <label class="l">Nayi photo chunein</label><input type="file" accept="image/*" data-c="avatar"><div id="avPrev" style="margin-top:8px"></div>
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn grow" id="avBtn" disabled>Photo save karein</button>${m.photo ? `<button type="button" class="btn bad" data-a="rmPhoto">Hatayein</button>` : ''}</div></form>` : ''}
  ${isAdmin ? adminMemberForm(id, m) : ''}`);
}
function adminMemberForm(id, m) {
  return `<form data-f="adminMember" data-id="${id}" style="margin-top:14px;border-top:1px solid var(--line);padding-top:6px"><div class="bold" style="margin:8px 0 0">🛡️ Admin controls</div>
    <div class="grid2"><div><label class="l">Naam</label><input class="inp" name="name" value="${esc(m.name)}" required></div><div><label class="l">Stream</label><select class="sel" name="stream"><option ${m.stream === 'Math' ? 'selected' : ''}>Math</option><option ${m.stream === 'Bio' ? 'selected' : ''}>Bio</option></select></div></div>
    <div class="grid2"><div><label class="l">City</label><input class="inp" name="city" value="${esc(m.city)}"></div><div><label class="l">Role</label><input class="inp" name="role" value="${esc(m.role)}"></div></div>
    <div class="grid2"><div><label class="l">Fee (₹)</label><input class="inp" type="number" name="req" value="${num(m.feeRequired)}"></div><div><label class="l">Paid (₹)</label><input class="inp" type="number" name="paid" value="${num(m.feePaid)}"></div></div>
    <label class="l">Chat access</label><select class="sel" name="chat"><option value="1" ${m.chatAllowed !== false ? 'selected' : ''}>Allowed</option><option value="0" ${m.chatAllowed === false ? 'selected' : ''}>Blocked</option></select>
    <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap"><button class="btn grow">Save</button><button type="button" class="btn ghost" data-a="resetCode" data-id="${id}">${ic('key', 'sm')} Naya code</button><button type="button" class="btn bad" data-a="del" data-p="members/${id}" data-t="member">${ic('trash', 'sm')}</button></div></form>`;
}

/* ---- FUNDS ---- */
function vFunds() {
  const f = S.fund || {}, mems = entries(S.members).map(([id, m]) => ({ ...m, id }));
  const got = mems.reduce((s, m) => s + num(m.feePaid), 0), target = Math.max(1, num(f.target));
  const pct = Math.min(100, Math.round(got / target * 100));
  const mm = me ? S.members[me.id] : null, due = mm ? Math.max(0, num(mm.feeRequired) - num(mm.feePaid)) : 0;
  const upi = f.upiId ? `upi://pay?pa=${encodeURIComponent(f.upiId)}&pn=${encodeURIComponent(f.payee || 'Reunion Fund')}&am=${due}&cu=INR&tn=${encodeURIComponent('Reunion 2027 - ' + (me ? me.name : ''))}` : '';
  const showList = f.publicList !== false || isAdmin;
  return `<div class="card"><h2>💰 Reunion Fund ${isAdmin ? `<button class="btn sm" data-a="fundSettings">${ic('pencil', 'sm')} Edit</button>` : ''}</h2>
  <div class="stats" style="margin:10px 0"><div class="stat"><b style="color:var(--ok)">${inr(got)}</b><span>Jama</span></div><div class="stat"><b style="color:var(--warn)">${inr(Math.max(0, num(f.target) - got))}</b><span>Baaki</span></div><div class="stat"><b>${inr(f.target)}</b><span>Target</span></div></div>
  <div class="prog"><i style="width:${pct}%"></i></div><div class="tiny mut">${pct}% funded • UPI: <b>${esc(f.upiId || '-')}</b></div></div>
  ${me ? `<div class="card"><h2>Mera Hissa</h2><div class="row sp" style="margin:8px 0"><div><div class="tiny mut">Total</div><b>${inr(mm.feeRequired)}</b></div><div><div class="tiny mut">Diya</div><b style="color:var(--ok)">${inr(mm.feePaid)}</b></div><div><div class="tiny mut">Baaki</div><b style="color:var(--warn)">${inr(due)}</b></div></div>
    ${due > 0 && upi ? `<a class="btn gold block" href="${upi}">UPI se ${inr(due)} bharein</a><p class="tiny mut" style="margin:8px 0 0">Payment ke baad admin ko screenshot bhejein, woh aapka "Paid" update karenge.</p>` : due === 0 && num(mm.feeRequired) > 0 ? '<div class="notelog">✅ Aapka poora yogdaan ho chuka hai. Shukriya!</div>' : ''}</div>` : ''}
  <div class="card"><h2>Yogdaan list <small>${showList ? '' : '🔒 private'}</small></h2>
  ${showList ? mems.sort((a, b) => num(b.feePaid) - num(a.feePaid)).map(m => `<div class="feed">${avatar(m, 30)}<div class="grow"><b>${esc(m.name)}</b> <span class="tag ${esc(m.stream)}">${esc(m.stream)}</span><div class="tiny mut">Paid <b style="color:var(--ok)">${inr(m.feePaid)}</b> • Baaki <b style="color:var(--warn)">${inr(Math.max(0, num(m.feeRequired) - num(m.feePaid)))}</b></div></div>${isAdmin ? `<button class="btn sm" data-a="member" data-id="${m.id}">Edit</button>` : ''}</div>`).join('') || '<div class="empty">Koi member nahi</div>' : '<div class="notelog">Admin ne list private rakhi hai.</div>'}</div>`;
}

/* ================= MODALS ================= */
function openModal(html) { $('#modalRoot').innerHTML = `<div class="mb" data-a="bk"><div class="mx">${html}</div></div>`; }
function closeModal() { $('#modalRoot').innerHTML = ''; pendingImg = null; }
function openLogin() {
  openModal(`<div class="mh"><h3>🔐 Apni pehchaan se judiye</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <p class="mut" style="margin:0 0 6px">Har batchmate ka ek <b>personal code</b> hota hai jo Admin dete hain. Is code se aapki pehchaan banti hai — aapke vote, comment, chat aur photos aapke hi naam se dikhenge, aur koi aur aapki jagah kuchh nahi kar sakta.</p>
  <form data-f="login"><label class="l">Aapka code (jaise SBC-ABCD-1234)</label><input class="inp" name="code" required autocomplete="off" autocapitalize="characters" placeholder="SBC-XXXX-XXXX" style="text-transform:uppercase;letter-spacing:1px;font-weight:700"><button class="btn gold block" style="margin-top:12px">Login karein</button></form>
  <div class="notelog" style="margin-top:12px">Code nahi hai? Admin (${esc(CONFIG.CREATOR)}) se WhatsApp par maangein. Bina login ke aap sab kuchh dekh sakte hain.</div>`);
  setTimeout(() => $('input[name=code]')?.focus(), 50);
}
function openMenu() {
  openModal(`<div class="mh"><h3>Mera Account</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  ${me ? `<div class="row" style="gap:12px">${avatar(me, 56)}<div><b>${esc(me.name)}</b><div class="mut tiny">${esc(me.stream)} • ${esc(me.city || '')}</div></div></div><div class="badges">${badgesFor(me.id, S.members[me.id]).map(b => `<span class="bd">${b}</span>`).join('')}</div>` : '<p>Sirf Admin login hai. Member identity ke liye apna personal code bhi daalein.</p>'}
  <div class="admgrid" style="margin-top:14px">${me ? `<button class="btn ghost" data-a="member" data-id="${me.id}">${ic('camera', 'sm')} Meri photo</button>` : `<button class="btn ghost" data-a="login">${ic('key', 'sm')} Member code</button>`}<button class="btn bad" data-a="logout">Logout</button></div>`);
}
function openAdmin() {
  if (!isAdmin) return;
  const codes = Object.keys(jget(LS.codes, {})).length;
  openModal(`<div class="mh"><h3>🛡️ Admin Panel</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <p class="sub">Sab kuchh edit/delete kar sakte hain. Sync: <b>${isRemote() ? 'Live ✅' : 'Local demo ⚠️'}</b></p>
  <div class="admgrid">
    <button class="btn ghost" data-a="editEvent">${ic('cal', 'sm')} Date / Event</button>
    <button class="btn ghost" data-a="newPoll">${ic('plus', 'sm')} Naya Poll</button>
    <button class="btn ghost" data-a="newNotice">${ic('plus', 'sm')} Naya Notice</button>
    <button class="btn ghost" data-a="newMember">${ic('users', 'sm')} Member + Code</button>
    <button class="btn ghost" data-a="fundSettings">${ic('wallet', 'sm')} Fund / UPI</button>
    <button class="btn ghost" data-a="codesSheet">${ic('key', 'sm')} Codes (${codes})</button>
    <button class="btn ghost" data-a="exportCsv">⬇ CSV Export</button>
    <button class="btn ghost" data-a="clearChat">🧹 Chat saaf</button>
  </div>
  <div class="row" style="margin-top:12px;gap:8px"><button class="btn bad grow" data-a="logoutAdmin">Admin logout</button></div>`);
}
const field = (label, name, val = '', type = 'text', extra = '') => `<label class="l">${label}</label><input class="inp" type="${type}" name="${name}" value="${esc(val)}" ${extra}>`;
function formEditEvent() {
  const e = S.event || {};
  openModal(`<div class="mh"><h3>Event / Date</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <form data-f="event">${field('Title', 'title', e.title, 'text', 'required')}${field('Tagline', 'tagline', e.tagline)}
  <div class="grid2"><div>${field('Date (fix hone par)', 'date', e.date, 'date')}</div><div>${field('Time', 'time', e.time || '11:00', 'time')}</div></div>
  ${field('Venue', 'venue', e.venue, 'text', 'required')}
  <label class="l">Status</label><select class="sel" name="status"><option ${e.status !== 'Confirmed' ? 'selected' : ''}>Tentative</option><option ${e.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option></select>
  <p class="tiny mut">Date khali chhodein to sabko "Date jald announce hogi" dikhega. Date daalte hi countdown sabke phone me chalu ho jayega.</p>
  <button class="btn block gold" style="margin-top:8px">Save</button></form>`);
}

/* ================= ACTIONS ================= */
const A = {
  tab(d) { tab = d.k; render(); scrollTo(0, 0); },
  close: closeModal, bk(d, el, e) { if (e.target === el) closeModal(); },
  login: openLogin, menu: openMenu, admin: openAdmin,
  theme() { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem(LS.theme, t); render(); },
  logout, logoutAdmin() { delete session.ah; jset(LS.session, session); resolveSession(); closeModal(); render(); },
  share() {
    const e = S.event, msg = `🎓 *${e.title}*\n${CONFIG.COLLEGE}\n📅 ${e.date ? fmtDate(e.date) : 'Date jald announce hogi'}\n📍 ${e.venue}\n\nApna RSVP, poll vote aur purani photos yahan dein 👇\n${location.href.split('?')[0]}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  },
  ics() {
    const st = eventStart(); if (!st) return;
    const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00';
    const en = new Date(st.getTime() + 6 * 36e5);
    const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'UID:' + uid() + '@sbc', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(st), 'DTEND:' + f(en), 'SUMMARY:' + S.event.title, 'LOCATION:' + S.event.venue, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = 'reunion.ics'; a.click();
  },
  rsvp(d) {
    if (!me) return needLogin();
    dbSet(`members/${me.id}/rsvp`, d.v); resolveSession();
    if (d.v === 'yes') { confetti(); toast('Zabardast! Aapka naam pakka ho gaya 🎉'); }
    log({ yes: 'ne bola: Aa raha hun 🎉', maybe: 'ne bola: Shayad aaunga', no: 'ne bola: Nahi aa paunga' }[d.v]);
  },
  guests(d) { if (!me) return needLogin(); dbSet(`members/${me.id}/guests`, Math.max(0, Math.min(10, num(S.members[me.id].guests) + num(d.d)))); resolveSession(); },
  vote(d) {
    if (!me) return needLogin();
    const p = S.polls[d.id]; if (!p || p.closed) return toast('Poll band hai');
    const same = (p.votes || {})[me.id] === d.o;
    dbSet(`polls/${d.id}/votes/${me.id}`, same ? null : d.o);
    if (!same) { toast('Aapka vote darj ho gaya ✔'); log(`ne poll me vote kiya: "${arr(p.options).find(o => o.id === d.o)?.label}"`); }
  },
  togglePoll(d) { dbSet(`polls/${d.id}/closed`, !S.polls[d.id].closed); },
  like(d, el) {
    const ac = actor(); if (!ac) return needLogin(); const a = ac.id;
    const cur = !!(d.p.split('/').reduce((o, k) => o && o[k], S) || {})[a];
    dbSet(`${d.p}/${a}`, cur ? null : true);
    if (d.reopen) openLightbox(d.reopen);
  },
  del(d) {
    if (!confirm(`Pakka ${d.t} delete karna hai?`)) return;
    dbSet(d.p, null);
    if (d.t === 'member' || d.t === 'photo') closeModal();
    if (d.t === 'comment' && d.p.startsWith('gallery/')) openLightbox(d.p.split('/')[1]);
    toast('Delete ho gaya');
  },
  galf(d) { galFilter = d.k; render(); }, memf(d) { memFilter = d.k; render(); },
  member(d) { openMember(d.id); }, lightbox(d) { openLightbox(d.id); },
  upload() { if (!actor()) return needLogin(); pendingImg = null; openModal(`<div class="mh"><h3>📸 Yaad share karein</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
    <form data-f="upload"><label class="l">Photo chunein</label><input type="file" accept="image/*" data-c="gallery" required><div id="prevBox" style="margin-top:8px"></div>
    <label class="l">Caption (kya yaad hai?)</label><textarea class="ta" name="caption" maxlength="200" placeholder="Jaise: Farewell wala din 😍"></textarea>
    <label class="l">Kab ki yaad?</label><select class="sel" name="year"><option>2018</option><option>2019</option><option>2020</option><option selected>2021</option><option>Baad ki</option></select>
    <button class="btn gold block" style="margin-top:12px" id="upBtn" disabled>Upload karein</button></form>`); },
  editPhoto(d) {
    const g = S.gallery[d.id]; if (!g || !can(g.mid)) return; pendingImg = null;
    openModal(`<div class="mh"><h3>Photo edit</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="editPhoto" data-id="${d.id}">
    <img src="${esc(g.url)}" style="width:100%;max-height:200px;object-fit:cover;border-radius:12px"><label class="l">Photo badlein (optional)</label><input type="file" accept="image/*" data-c="gallery">
    <label class="l">Caption</label><textarea class="ta" name="caption" maxlength="200">${esc(g.caption)}</textarea><button class="btn block" style="margin-top:12px">Save</button></form>`);
  },
  newPoll() { if (!isAdmin) return; openModal(`<div class="mh"><h3>Naya Poll</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="poll">${field('Sawal', 'q', '', 'text', 'required')}<label class="l">Options (har line me ek, kam se kam 2)</label><textarea class="ta" name="opts" required placeholder="Option 1&#10;Option 2"></textarea><button class="btn block" style="margin-top:12px">Banayein</button></form>`); },
  newNotice() { if (!isAdmin) return; openModal(`<div class="mh"><h3>Naya Notice</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="notice">${field('Title', 'title', '', 'text', 'required')}<label class="l">Message</label><textarea class="ta" name="body" required></textarea><label class="l"><input type="checkbox" name="pin"> 📌 Pin karein (sabse upar)</label><button class="btn block" style="margin-top:12px">Publish</button></form>`); },
  editNotice(d) { const n = S.notices[d.id]; if (!isAdmin || !n) return; openModal(`<div class="mh"><h3>Notice edit</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="notice" data-id="${d.id}">${field('Title', 'title', n.title, 'text', 'required')}<label class="l">Message</label><textarea class="ta" name="body" required>${esc(n.body)}</textarea><label class="l"><input type="checkbox" name="pin" ${n.pinned ? 'checked' : ''}> 📌 Pin karein</label><button class="btn block" style="margin-top:12px">Save</button></form>`); },
  newMember() { if (!isAdmin) return; openModal(`<div class="mh"><h3>Naya Member</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="newMember">${field('Poora naam', 'name', '', 'text', 'required')}<div class="grid2"><div><label class="l">Stream</label><select class="sel" name="stream"><option>Math</option><option>Bio</option></select></div><div>${field('City', 'city', '', 'text', 'required')}</div></div><div class="grid2"><div>${field('Fee (₹)', 'req', 1500, 'number')}</div><div>${field('Paid (₹)', 'paid', 0, 'number')}</div></div><button class="btn gold block" style="margin-top:12px">Add + Code banayein</button></form>`); },
  async resetCode(d) { if (!isAdmin) return; if (!confirm('Naya code banega aur purana turant band ho jayega. Theek hai?')) return; await issueCode(d.id); },
  editEvent: formEditEvent,
  rmPhoto() { if (!me) return; dbSet(`members/${me.id}/photo`, ''); resolveSession(); closeModal(); render(); toast('Photo hata di'); },
  fundSettings() { const f = S.fund || {}; openModal(`<div class="mh"><h3>Fund settings</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><form data-f="fund">${field('Target (₹)', 'target', f.target, 'number', 'required')}${field('UPI ID', 'upi', f.upiId, 'text', 'required')}${field('Payee naam', 'payee', f.payee || 'Reunion Fund')}<label class="l">Yogdaan list</label><select class="sel" name="pub"><option value="1" ${f.publicList !== false ? 'selected' : ''}>Sabko dikhe</option><option value="0" ${f.publicList === false ? 'selected' : ''}>Sirf Admin ko</option></select><button class="btn block" style="margin-top:12px">Save</button></form>`); },
  codesSheet() {
    const c = jget(LS.codes, {}), rows = entries(c).filter(([id]) => S.members[id]);
    openModal(`<div class="mh"><h3>Issued codes</h3><button class="xbtn" data-a="close">${ic('x')}</button></div><p class="sub">Ye codes sirf is device me save hain (jis device se banaye). Kisi ko bhi publicly na bhejein.</p>
    ${rows.map(([id, v]) => `<div class="feed"><div class="grow"><b>${esc(S.members[id].name)}</b><div style="font:700 13px ui-monospace,monospace">${esc(v)}</div></div><button class="btn sm" data-a="shareCode" data-id="${id}">WhatsApp</button></div>`).join('') || '<div class="empty">Is device se abhi koi code issue nahi hua</div>'}`);
  },
  shareCode(d) { shareMemberCode(d.id); },
  exportCsv() {
    const rows = [['Name', 'Stream', 'City', 'RSVP', 'Guests', 'Fee', 'Paid', 'Due']].concat(entries(S.members).map(([, m]) => [m.name, m.stream, m.city, m.rsvp || '', num(m.guests), num(m.feeRequired), num(m.feePaid), Math.max(0, num(m.feeRequired) - num(m.feePaid))]));
    const csv = rows.map(r => r.map(x => '"' + String(x ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'reunion-members.csv'; a.click();
  },
  clearChat() { if (isAdmin && confirm('Poori chat delete karni hai?')) { dbSet('chat', null); toast('Chat saaf'); } }
};
async function issueCode(id) {
  const code = genCode(), h = await hashCode(code);
  await dbSet(`members/${id}/ch`, h, true);
  const c = jget(LS.codes, {}); c[id] = code; jset(LS.codes, c);
  render();
  openModal(`<div class="mh"><h3>🔑 ${esc(S.members[id].name)} ka code</h3><button class="xbtn" data-a="close">${ic('x')}</button></div>
  <div class="codebox">${code}</div><p class="sub" style="text-align:center">Ye code sirf isi person ko dein. Reset karne par purana code band ho jayega.</p>
  <button class="btn gold block" data-a="shareCode" data-id="${id}">WhatsApp par bhejein</button>`);
}
function shareMemberCode(id) {
  const code = (jget(LS.codes, {}))[id]; if (!code) return toast('Code is device me nahi mila — naya code banayein');
  const link = location.href.split('?')[0] + '?c=' + encodeURIComponent(code);
  const msg = `Namaste ${S.members[id].name}! 🎓\n${S.event.title} ka app taiyaar hai.\n\nAapka personal code: *${code}*\nSeedha login link: ${link}\n\n(Ye sirf aapke liye hai, kisi se share na karein.)`;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}

/* ================= FORMS ================= */
const F = {
  async login(f) {
    const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = 'Check ho raha hai...';
    const r = await doLogin(f.elements.code.value);
    if (!r) { btn.disabled = false; btn.textContent = 'Login karein'; return toast('Code galat hai. Dobara check karein.'); }
    closeModal(); render(); toast(r === 'admin' ? 'Admin login ho gaya 🛡️' : `Swagat hai, ${me.name}! 🎉`);
    if (r === 'member') log('ne login kiya 👋');
  },
  chat(f) {
    const a = actor(); if (!a) return needLogin();
    if (me && me.chatAllowed === false) return toast('Chat access band hai');
    const t = f.elements.t.value.trim(); if (!t) return;
    dbSet('chat/' + uid(), { ts: Date.now(), mid: a.id, name: a.name, stream: a.stream, text: t.slice(0, 400) });
    setTimeout(() => $('#chatIn')?.focus(), 0);
  },
  comment(f, d) {
    const a = actor(); if (!a) return needLogin();
    const t = f.elements.t.value.trim(); if (!t) return;
    dbSet(`${d.base}/${uid()}`, { ts: Date.now(), mid: a.id, name: a.name, text: t.slice(0, 300) });
    log('ne comment kiya 💬');
    if (d.base.startsWith('gallery/')) openLightbox(d.base.split('/')[1]);
  },
  async upload(f) {
    const a = actor(); if (!a || !pendingImg) return;
    const id = uid();
    await dbSet('gallery/' + id, { url: pendingImg, caption: f.elements.caption.value.trim(), year: f.elements.year.value, mid: a.id, name: a.name, ts: Date.now() });
    closeModal(); log('ne nayi yaad share ki 📸'); toast('Yaad upload ho gayi! 📸'); galFilter = 'all'; tab = 'gallery'; render();
  },
  async editPhoto(f, d) {
    const g = S.gallery[d.id]; if (!g || !can(g.mid)) return;
    await dbSet(`gallery/${d.id}`, { ...g, caption: f.elements.caption.value.trim(), url: pendingImg || g.url }, true);
    closeModal(); render(); toast('Save ho gaya');
  },
  async profile() {
    if (!me) return;
    if (!pendingImg) return toast('Pehle photo chunein');
    await dbSet(`members/${me.id}/photo`, pendingImg, true);
    resolveSession(); closeModal(); render(); toast('Photo badal gayi ✔'); log('ne apni photo badli 📷');
  },
  async adminMember(f, d) {
    if (!isAdmin) return;
    const m = S.members[d.id];
    await dbSet(`members/${d.id}`, { ...m, name: f.elements.name.value.trim(), stream: f.elements.stream.value, city: f.elements.city.value.trim(), role: f.elements.role.value.trim(), feeRequired: num(f.elements.req.value), feePaid: num(f.elements.paid.value), chatAllowed: f.elements.chat.value === '1' }, true);
    resolveSession(); closeModal(); render(); toast('Member update ho gaya');
  },
  async newMember(f) {
    if (!isAdmin) return;
    const id = 'u' + Date.now().toString(36);
    await dbSet('members/' + id, { name: f.elements.name.value.trim(), stream: f.elements.stream.value, city: f.elements.city.value.trim(), role: 'Alumni', bio: '', photo: '', rsvp: '', guests: 0, feeRequired: num(f.elements.req.value), feePaid: num(f.elements.paid.value), chatAllowed: true, joined: Date.now() }, true);
    await issueCode(id);
  },
  event(f) {
    if (!isAdmin) return;
    dbSet('event', { ...S.event, title: f.elements.title.value.trim(), tagline: f.elements.tagline.value.trim(), date: f.elements.date.value, time: f.elements.time.value || '11:00', venue: f.elements.venue.value.trim(), status: f.elements.status.value });
    closeModal(); toast(f.elements.date.value ? 'Date sabko dikhne lagi ✔' : 'Event save ho gaya');
    if (f.elements.date.value) log('Admin ne reunion ki date announce ki: ' + fmtDate(f.elements.date.value));
  },
  quickDate(f) {
    if (!isAdmin) return;
    const date = f.elements.date.value; if (!date) return toast('Pehle date chunein');
    dbSet('event', { ...S.event, date, time: f.elements.time.value || '11:00', status: 'Confirmed' });
    confetti(); toast('Date fix ho gayi! Countdown shuru 🎉'); log('Admin ne reunion ki date fix ki: ' + fmtDate(date));
  },
  poll(f) {
    if (!isAdmin) return;
    const opts = f.elements.opts.value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8);
    if (opts.length < 2) return toast('Kam se kam 2 options chahiye');
    dbSet('polls/' + uid(), { question: f.elements.q.value.trim(), ts: Date.now(), closed: false, options: opts.map((l, i) => ({ id: 'o' + (i + 1), label: l })) });
    closeModal(); log('Admin ne naya poll banaya 📊');
  },
  notice(f, d) {
    if (!isAdmin) return;
    const id = d.id || uid(), old = S.notices[id] || {};
    dbSet('notices/' + id, { ...old, title: f.elements.title.value.trim(), body: f.elements.body.value.trim(), pinned: f.elements.pin.checked, ts: old.ts || Date.now(), mid: old.mid || 'admin', name: old.name || 'Admin' });
    closeModal(); if (!d.id) log('Admin ne naya notice lagaya 📢');
  },
  fund(f) { if (!isAdmin) return; dbSet('fund', { target: num(f.elements.target.value), upiId: f.elements.upi.value.trim(), payee: f.elements.payee.value.trim(), publicList: f.elements.pub.value === '1' }); closeModal(); toast('Fund update ho gaya'); }
};

/* ================= EVENTS ================= */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  if (el.dataset.a === 'bk' && e.target !== el) return;
  const fn = A[el.dataset.a]; if (fn) { e.stopPropagation(); fn(el.dataset, el, e); }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-f]'); if (!f) return;
  e.preventDefault(); const fn = F[f.dataset.f]; if (fn) fn(f, f.dataset);
});
document.addEventListener('change', async e => {
  const el = e.target;
  if (!el.dataset || !el.dataset.c || !el.files || !el.files[0]) return;
  try {
    pendingImg = await compress(el.files[0], el.dataset.c === 'avatar' ? 260 : 960, el.dataset.c === 'avatar' ? .8 : .72);
    if (pendingImg.length > 700000) { pendingImg = null; return toast('Photo bahut badi hai, chhoti chunein'); }
    if (el.dataset.c === 'avatar') { const p = $('#avPrev'); if (p) p.innerHTML = `<img src="${pendingImg}" style="width:96px;height:96px;object-fit:cover;border-radius:50%">`; const b = $('#avBtn'); if (b) b.disabled = false; }
    if (el.dataset.c === 'gallery') { const p = $('#prevBox'); if (p) p.innerHTML = `<img src="${pendingImg}" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px">`; const b = $('#upBtn'); if (b) b.disabled = false; }
  } catch { toast('Ye photo open nahi ho saki'); }
});
document.addEventListener('input', e => { if (e.target.id === 'memQ') { memQ = e.target.value; const pos = e.target.selectionStart; render(); const n = $('#memQ'); n.focus(); n.setSelectionRange(pos, pos); } });
document.addEventListener('focusout', () => setTimeout(() => { if (pendingRender && !isTyping()) render(); }, 150));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
boot();
