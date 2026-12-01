'use strict';
/* मोरया महिला प्रतिष्ठान — कुटुंब सर्वेक्षण प्रणाली (ॲप पान) */
(function () {
const API = window.MMPKS_API || '';
const VILLAGES = [{ name: 'वडगाव', pin: '412106' }, { name: 'कातवी', pin: '410507' }];
const L = {
  gender: ['स्त्री', 'पुरुष', 'इतर'],
  relation: ['स्वतः (प्रमुख)', 'पती', 'पत्नी', 'मुलगा', 'मुलगी', 'सून', 'जावई', 'नातू', 'नात', 'वडील', 'आई', 'सासरे', 'सासू', 'भाऊ', 'बहीण', 'भावजय', 'इतर नातेवाईक'],
  education: ['लागू नाही (लहान बालक)', 'अंगणवाडी / बालवाडी', 'निरक्षर', 'साक्षर (औपचारिक शिक्षण नाही)', 'प्राथमिक (१–४)', 'उच्च प्राथमिक (५–७)', 'माध्यमिक (८–१०)', 'उच्च माध्यमिक (११–१२)', 'आयटीआय / पदविका', 'पदवी', 'पदव्युत्तर'],
  occupation: ['लागू नाही', 'विद्यार्थी', 'गृहिणी', 'शेती', 'शेतमजूर', 'मजुरी', 'नोकरी (खाजगी)', 'नोकरी (शासकीय)', 'व्यवसाय', 'स्वयंरोजगार', 'सेवानिवृत्त', 'बेरोजगार', 'इतर'],
  disease: ['मधुमेह', 'रक्तदाब', 'हृदयरोग', 'दमा', 'थायरॉईड', 'मूत्रपिंड विकार', 'कर्करोग', 'क्षयरोग'],
  disability: ['अंधत्व', 'अल्पदृष्टी', 'कर्णबधिरता', 'वाचा व भाषा दोष', 'अस्थिव्यंग / चलनवलन', 'बौद्धिक अक्षमता', 'मानसिक आजार', 'स्वमग्नता (ऑटिझम)', 'मेंदूचा पक्षाघात (सेरेब्रल पाल्सी)', 'बहुविकलांगता', 'इतर'],
  udid: ['होय', 'नाही', 'अर्ज केला'],
  placeType: ['सोसायटी / अपार्टमेंट', 'इमारत', 'चाळ', 'वाडा', 'वाडी / वस्ती', 'गल्ली (बैठी घरे)', 'इतर'],
  water: ['होय – उकळून', 'होय – फिल्टर / RO', 'होय – क्लोरीन / तुरटी', 'नाही'],
  toilet: ['होय – घरात स्वतःचे', 'सामायिक / सार्वजनिक शौचालय', 'नाही'],
  waste: ['नगरपंचायत घंटागाडी', 'खड्डा / कंपोस्ट (निचरा)', 'उघड्यावर', 'इतर'],
  mosquito: ['मच्छरदाणी', 'कॉईल / रिपेलंट', 'खिडक्यांना जाळ्या', 'धूर / औषध फवारणी', 'काहीही नाही'],
  school: ['शाळा / महाविद्यालयात जाते', 'शाळाबाह्य – कधीच गेले नाही', 'शाळा मध्येच सोडली', 'शिक्षण पूर्ण / काम करते'],
  voter: ['वडगाव', 'मावळ', 'इतर', 'नाही'],
  yn: ['होय', 'नाही'], ynk: ['होय', 'नाही', 'माहिती नाही'],
  guidance: ['माता व बाल आरोग्य', 'किशोरवयीन मुला-मुलींचे आरोग्य', 'महिलांचे आरोग्य व हिमोग्लोबिन', 'संतुलित आहार व पोषण', 'वैयक्तिक स्वच्छता', 'हात धुण्याची योग्य पद्धत',
    'मासिक पाळी व्यवस्थापन', 'मधुमेह व रक्तदाब प्रतिबंध', 'मानसिक आरोग्य व ताणतणाव व्यवस्थापन', 'महिला सक्षमीकरण', 'बचत गट व आर्थिक साक्षरता', 'शासकीय योजनांची माहिती', 'शासकीय योजना नोंदणी व जनजागृती'],
  purpose: ['सर्वेक्षण अद्ययावत', 'आरोग्य जनजागृती', 'शासकीय योजना', 'बचत गट', 'पाठपुरावा', 'इतर'],
  workDone: ['आयुष्मान कार्ड अर्ज', 'मतदार नोंदणी अर्ज', 'रेशनकार्ड अर्ज / दुरुस्ती', 'आरोग्य शिबिर संदर्भ', 'बचत गट नोंदणी', 'माहितीपत्रक दिले']
};
const FL = {
  name: 'नाव', birthDate: 'जन्मतारीख', birthYear: 'जन्मवर्ष', ageApprox: 'वय अंदाजे', gender: 'लिंग', relation: 'नाते', education: 'शिक्षण', occupation: 'व्यवसाय', mobile: 'मोबाईल',
  diseases: 'दीर्घकालीन आजार', diseaseOther: 'इतर आजार', pregnant: 'गर्भवती', lactating: 'स्तनदा माता', disabilityType: 'दिव्यांगत्व प्रकार', disabilityPct: 'दिव्यांगत्व %', udid: 'UDID कार्ड',
  hbTested: 'Hb तपासणी', hbValue: 'Hb (g/dL)', hbDate: 'Hb तपासणी महिना', malnutrition: 'कुपोषण', weightKg: 'वजन', heightCm: 'उंची', schoolStatus: 'शाळा स्थिती',
  bachatGatName: 'बचत गट', ayushman: 'आयुष्मान / आरोग्य कार्ड', voterPlace: 'मतदान कार्ड', status: 'स्थिती', statusDate: 'स्थिती दिनांक', statusNote: 'टीप',
  village: 'गाव', pin: 'पिन कोड', ward: 'प्रभाग', wing: 'विंग / मजला', houseNo: 'घर / फ्लॅट क्र.', propertyNo: 'मालमत्ता क्र.', addressLine: 'पत्त्याची इतर ओळख', altMobile: 'पर्यायी मोबाईल',
  regularCheckup: 'नियमित आरोग्य तपासणी', waterPurify: 'पाणी शुद्धीकरण', toilet: 'शौचालय', waste: 'कचरा विल्हेवाट', waterLogging: 'पाणी साचते', mosquito: 'डास प्रतिबंध',
  mensAware: 'मासिक पाळी स्वच्छता माहिती', ration: 'रेशनकार्ड', rationPlace: 'रेशनकार्ड ठिकाण', rationGrain: 'धान्य मिळते', rationOnline: 'रेशनकार्ड ऑनलाईन', guidance: 'मार्गदर्शन विषय',
  reason: 'कारण', ownerId: 'कार्यकर्ता क्र.', ownerName: 'जबाबदार कार्यकर्ता'
};
const HEALTH = ['diseases', 'diseaseOther', 'pregnant', 'lactating', 'disabilityType', 'disabilityPct', 'udid', 'hbTested', 'hbValue', 'hbDate', 'malnutrition', 'weightKg', 'heightCm'];

/* ---------- मदतनीस ---------- */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('mmpks_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mmpks_' + k, JSON.stringify(v)); } catch (e) { /* जागा नाही */ } },
  del(k) { try { localStorage.removeItem('mmpks_' + k); } catch (e) { /* */ } }
};
const view = $('#view');
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const nowStr = () => { const d = new Date(); return ymd(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); };
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const mr = n => String(n);

let SES = store.get('session', null);
let META = store.get('meta', null);
let GEO = store.get('geo', null);
const isAdmin = () => SES && SES.user && SES.user.role === 'ॲडमिन';

function toast(msg, err) {
  const t = document.createElement('div');
  t.className = 'toast' + (err ? ' err' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), err ? 5000 : 2800);
}

async function api(action, data) {
  if (!API || /^PASTE/.test(API)) throw new Error('config.js मध्ये सर्वरची लिंक टाकलेली नाही.');
  let res;
  try {
    res = await fetch(API, { method: 'POST', body: JSON.stringify({ action: action, token: SES && SES.token, data: data || {} }) });
  } catch (e) { const er = new Error('नेटवर्क उपलब्ध नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.'); er.net = true; throw er; }
  let j;
  try { j = await res.json(); } catch (e) { const er = new Error('सर्वरकडून उत्तर मिळाले नाही.'); er.net = true; throw er; }
  if (!j.ok) {
    if (j.auth) { SES = null; store.del('session'); setTimeout(route, 50); }
    throw new Error(j.error || 'त्रुटी');
  }
  return j.data;
}

function modal(html, onReady) {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = '<div class="box" role="dialog" aria-modal="true">' + html + '</div>';
  document.body.appendChild(m);
  const close = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) close(); });
  if (onReady) onReady(m.querySelector('.box'), close);
  const f = m.querySelector('input,select,textarea,button:not([data-close])');
  if (f) setTimeout(() => f.focus(), 30);
  return close;
}
function ask(msg, okText) {
  return new Promise(res => {
    modal('<p style="font-size:17px">' + esc(msg) + '</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="askOk">' + esc(okText || 'होय') + '</button></div>',
      (box, close) => { $('#askOk', box).onclick = () => { close(); res(true); }; box.parentNode.addEventListener('click', e => { if (e.target === box.parentNode || e.target.closest('[data-close]')) res(false); }); });
  });
}
async function busy(btn, fn) {
  const t = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'थांबा…'; }
  try { return await fn(); } catch (e) { toast(e.message, true); return undefined; } finally { if (btn) { btn.disabled = false; btn.textContent = t; } }
}

/* ---------- path आधारित फॉर्म ---------- */
function getP(o, p) { return p.split('.').reduce((a, k) => (a === undefined || a === null ? undefined : a[k]), o); }
function setP(o, p, v) {
  const ks = p.split('.'); let a = o;
  ks.slice(0, -1).forEach(k => { if (a[k] === undefined || a[k] === null || typeof a[k] !== 'object') a[k] = {}; a = a[k]; });
  a[ks[ks.length - 1]] = v;
}
function opts(list, v, ph) {
  return (ph !== undefined ? '<option value="">' + esc(ph) + '</option>' : '') + list.map(o => '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>').join('') +
    (v && list.indexOf(v) < 0 ? '<option selected>' + esc(v) + '</option>' : '');
}
function sel(p, list, v, ph, rr) { return '<select data-f="' + p + '"' + (rr ? ' data-rr' : '') + '>' + opts(list, v, ph === undefined ? 'निवडा' : ph) + '</select>'; }
function inp(p, v, attr) { return '<input data-f="' + p + '" value="' + esc(v || '') + '" ' + (attr || '') + '>'; }
function radios(p, list, v, rr) {
  const n = 'r_' + p.replace(/\./g, '_') + '_' + uid();
  return '<div class="chips">' + list.map(o => '<label class="chip"><input type="radio" name="' + n + '" data-f="' + p + '" value="' + esc(o) + '"' + (o === v ? ' checked' : '') + (rr === false ? '' : ' data-rr') + '><span>' + esc(o) + '</span></label>').join('') + '</div>';
}
function checks(p, list, arr, rr, sug) {
  arr = arr || [];
  return '<div class="chips">' + list.map(o => '<label class="chip' + (sug && sug.indexOf(o) >= 0 ? ' sug' : '') + '"><input type="checkbox" data-arr="' + p + '" value="' + esc(o) + '"' + (arr.indexOf(o) >= 0 ? ' checked' : '') + (rr ? ' data-rr' : '') + '><span>' + esc(o) + '</span></label>').join('') + '</div>';
}
function field(label, html, note) { return '<div class="f"><span class="fl">' + label + '</span>' + html + (note ? '<small class="muted">' + note + '</small>' : '') + '</div>'; }
function bindForm(root, obj, onChange, rerender) {
  const upd = (t, isChange) => {
    if (t.dataset.arr) {
      let a = getP(obj, t.dataset.arr); if (!Array.isArray(a)) a = [];
      a = a.filter(x => x !== t.value); if (t.checked) a.push(t.value);
      setP(obj, t.dataset.arr, a);
    } else if (t.dataset.f) {
      if (t.type === 'radio') { if (!t.checked) return; setP(obj, t.dataset.f, t.value); }
      else if (t.type === 'checkbox') setP(obj, t.dataset.f, t.checked);
      else setP(obj, t.dataset.f, t.value);
    } else return;
    if (onChange) onChange(t, isChange);
    if (isChange && t.hasAttribute('data-rr') && rerender) rerender(t);
  };
  root.addEventListener('input', e => { if (e.target.type !== 'radio' && e.target.type !== 'checkbox') upd(e.target, false); });
  root.addEventListener('change', e => upd(e.target, true));
}

/* ---------- वय ---------- */
function ageOf(m, ref) {
  ref = ref || new Date();
  if (m.birthDate) {
    const b = new Date(m.birthDate + 'T00:00:00'); if (isNaN(b)) return null;
    let a = ref.getFullYear() - b.getFullYear();
    if (ref.getMonth() < b.getMonth() || (ref.getMonth() === b.getMonth() && ref.getDate() < b.getDate())) a--;
    return a;
  }
  if (m.birthYear) return ref.getFullYear() - Number(m.birthYear);
  return null;
}
function ageMonths(m) {
  if (m.birthDate) { const b = new Date(m.birthDate + 'T00:00:00'), n = new Date(); return (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth() - (n.getDate() < b.getDate() ? 1 : 0); }
  const a = ageOf(m); return a === null ? null : a * 12;
}
function ageText(m) {
  const a = ageOf(m); if (a === null) return 'वय ?';
  if (a < 2 && m.birthDate) return ageMonths(m) + ' महिने';
  return a + ' वर्षे' + (m.ageApprox === 'होय' ? ' (अंदाजे)' : '');
}
const isF = m => m.gender === 'स्त्री';
const inAge = (m, lo, hi) => { const a = ageOf(m); return a !== null && a >= lo && a <= hi; };
function hbCat(v, preg) {
  v = Number(v); if (!v) return '';
  if (preg) return v >= 11 ? 'सामान्य' : v >= 10 ? 'सौम्य रक्तक्षय' : v >= 7 ? 'मध्यम रक्तक्षय' : 'तीव्र रक्तक्षय';
  return v >= 12 ? 'सामान्य' : v >= 11 ? 'सौम्य रक्तक्षय' : v >= 8 ? 'मध्यम रक्तक्षय' : 'तीव्र रक्तक्षय';
}

/* ---------- GPS व प्रभाग ---------- */
function gpsErr(e) {
  if (e && e.code === 1) return 'लोकेशन परवानगी नाकारली. ब्राउझर सेटिंगमध्ये या साईटला लोकेशनची परवानगी द्या.';
  if (e && e.code === 3) return 'वेळेत लोकेशन मिळाले नाही. मोकळ्या जागेत येऊन पुन्हा प्रयत्न करा.';
  return 'लोकेशन मिळाले नाही. फोनचे लोकेशन (GPS) सुरू आहे का ते तपासा.';
}
function getGPS(maxWait, onProgress) {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error('या ब्राउझरमध्ये लोकेशन सुविधा नाही.'));
    let best = null, finished = false, id = null, timer = null;
    const finish = (err) => {
      if (finished) return; finished = true;
      if (id !== null) navigator.geolocation.clearWatch(id);
      clearTimeout(timer);
      best ? res(best) : rej(err || new Error('लोकेशन मिळाले नाही.'));
    };
    id = navigator.geolocation.watchPosition(p => {
      const c = { lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), acc: Math.round(p.coords.accuracy), time: nowStr() };
      if (!best || c.acc < best.acc) { best = c; if (onProgress) onProgress(best); }
      if (c.acc <= 15) finish();
    }, e => { if (!best) finish(new Error(gpsErr(e))); }, { enableHighAccuracy: true, maximumAge: 0, timeout: maxWait });
    timer = setTimeout(() => finish(), maxWait);
  });
}
function pip(x, y, ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
  }
  return c;
}
function findWard(lat, lng) {
  if (!GEO || !GEO.features) return null;
  for (const f of GEO.features) {
    let inside = false;
    f.rings.forEach(r => { if (pip(lng, lat, r)) inside = !inside; });
    if (inside) return f;
  }
  return null;
}
function dist(a, b, c, d) {
  const R = 6371000, r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r;
  return Math.round(Math.sqrt(x * x + y * y) * R);
}
function wardsOf(village) { return ((META && META.settings && META.settings.wards) || []).filter(w => w.village === village); }

async function loadMeta(force) {
  try {
    META = await api('meta');
    store.set('meta', META);
    const v = META.settings.wardVersion;
    if (v && (force || !GEO || GEO.version !== v)) { GEO = await api('wardGeo'); store.set('geo', GEO); }
    if (!v) { GEO = null; store.del('geo'); }
  } catch (e) { if (!META) throw e; }
  return META;
}

/* ---------- मार्ग ---------- */
window.addEventListener('hashchange', route);
window.addEventListener('online', () => flushOutbox(true));
$('#btnProfile').onclick = () => { location.hash = 'profile'; };

async function route() {
  const h = (location.hash || '#home').slice(1);
  if (!SES) { $('#top').classList.add('hide'); $('#nav').classList.add('hide'); return renderLogin(); }
  $('#top').classList.remove('hide');
  $('#who').textContent = SES.user.name + ' · ' + SES.user.role;
  const wiz = h === 'new';
  $('#nav').classList.toggle('hide', wiz);
  $$('#nav a').forEach(a => a.classList.toggle('on', h.indexOf(a.dataset.r) === 0));
  window.scrollTo(0, 0);
  try {
    if (!META) await loadMeta();
    if (h === 'home') return renderHome();
    if (h === 'new') return renderWizard();
    if (h === 'families') return renderFamilies();
    if (h === 'search') return renderSearch();
    if (h === 'stats') return renderStats();
    if (h === 'profile') return renderProfile();
    if (h.indexOf('family-') === 0) return renderFamily(h.slice(7));
    if (isAdmin()) {
      if (h === 'users') return renderUsers();
      if (h === 'approvals') return renderApprovals();
      if (h === 'wards') return renderWards();
      if (h === 'settings') return renderSettings();
    }
    location.hash = 'home';
  } catch (e) {
    view.innerHTML = '<div class="card"><h2>माहिती आणता आली नाही</h2><p class="muted">' + esc(e.message) + '</p><button class="btn" id="retry">पुन्हा प्रयत्न</button></div>';
    $('#retry').onclick = route;
  }
}

/* ---------- लॉगिन ---------- */
async function renderLogin() {
  view.innerHTML = '<div class="login"><div class="logo">मो</div><h1>कुटुंब सर्वेक्षण</h1><p class="muted">मोरया महिला प्रतिष्ठान, मावळ</p><div class="card" id="lg"><div class="empty">तपासत आहे…</div></div></div>';
  let st;
  try { st = await api('setup.status'); } catch (e) { $('#lg').innerHTML = '<p>' + esc(e.message) + '</p><button class="btn" id="rt">पुन्हा प्रयत्न</button>'; $('#rt').onclick = renderLogin; return; }
  const first = !st.hasUsers;
  $('#lg').innerHTML = (first ? '<h3>पहिला ॲडमिन तयार करा</h3><p class="muted">प्रणाली नवीन आहे. पहिले खाते ॲडमिनचे असेल; बाकी कार्यकर्ते नंतर ॲडमिन विभागातून जोडता येतील.</p>' + field('नाव', '<input id="lgName" autocomplete="name">') : '') +
    field('मोबाईल क्रमांक', '<input id="lgMob" inputmode="numeric" maxlength="10" autocomplete="tel">') +
    field(first ? 'नवीन पिन (४–६ अंक)' : 'पिन', '<input id="lgPin" type="password" inputmode="numeric" maxlength="6">') +
    (first ? field('पिन पुन्हा', '<input id="lgPin2" type="password" inputmode="numeric" maxlength="6">') : '') +
    '<button class="btn wide" id="lgGo">' + (first ? 'ॲडमिन तयार करा' : 'लॉगिन') + '</button>';
  const go = $('#lgGo');
  const submit = () => busy(go, async () => {
    const mobile = $('#lgMob').value.trim(), pin = $('#lgPin').value.trim();
    if (first) {
      if (pin !== $('#lgPin2').value.trim()) throw new Error('दोन्ही पिन सारखे नाहीत.');
      await api('setup.firstAdmin', { name: $('#lgName').value, mobile: mobile, pin: pin });
    }
    const r = await api('login', { mobile: mobile, pin: pin, device: navigator.userAgent.slice(0, 140) });
    SES = r; store.set('session', SES);
    await loadMeta(true);
    location.hash = 'home'; route();
  });
  go.onclick = submit;
  $('#lgPin').addEventListener('keydown', e => { if (e.key === 'Enter' && !first) submit(); });
}

/* ---------- मुख्य पान ---------- */
async function renderHome() {
  const draft = store.get('draft', null), out = store.get('outbox', []);
  view.innerHTML = '<h1>नमस्कार, ' + esc(SES.user.name) + '</h1>' +
    (out.length ? '<div class="card" style="border-color:var(--gold)"><b>' + out.length + ' सर्वेक्षण पाठवायचे बाकी</b><p class="muted">नेटवर्क नसताना भरलेले फॉर्म या फोनवर सुरक्षित आहेत.</p><button class="btn gold" id="flush">आता पाठवा</button></div>' : '') +
    '<div class="card soft"><div class="row" style="justify-content:space-between"><div><h3 style="margin:0">आजचे काम</h3><div class="muted" id="todayStat">मोजत आहे…</div></div>' +
    '<a class="btn" href="#new">' + (draft && draft.step ? 'अपूर्ण सर्वेक्षण पुढे' : 'नवीन सर्वेक्षण') + '</a></div></div>' +
    (isAdmin() ? '<h2>ॲडमिन</h2><div class="tiles" style="margin-bottom:14px"><a class="tile" href="#approvals"><b id="pendCount">…</b>प्रलंबित बदल</a><a class="tile" href="#users"><b>' + ((META.users || []).length) + '</b>सक्रिय वापरकर्ते</a>' +
      '<a class="tile" href="#wards"><b>' + (GEO && GEO.features ? GEO.features.length : 0) + '</b>प्रभाग नकाशे</a><a class="tile" href="#settings"><b>' + (META.settings.bachatGat || []).length + '</b>बचत गट (सेटिंग्ज)</a></div>' : '') +
    '<h2>पुढील भेटी</h2><div class="list" id="upc"><div class="empty">आणत आहे…</div></div>';
  if ($('#flush')) $('#flush').onclick = () => flushOutbox(false).then(renderHome);
  api('stats', { from: today() }).then(s => {
    const me = s.list.find(x => x.id === SES.user.id) || { families: 0, members: 0, points: 0, visits: 0 };
    $('#todayStat').textContent = me.families + ' कुटुंबे · ' + me.members + ' सदस्य · ' + me.visits + ' भेटी · ' + me.points + ' काम-गुण';
  }).catch(() => { $('#todayStat').textContent = '—'; });
  if (isAdmin()) api('requests.list', {}).then(r => { $('#pendCount').textContent = r.length; }).catch(() => {});
  try {
    const r = await api('family.list', { mine: true, limit: 1000 });
    const lim = addDays(7);
    const up = r.items.filter(f => f.nextVisit && f.nextVisit <= lim).sort((a, b) => a.nextVisit.localeCompare(b.nextVisit));
    $('#upc').innerHTML = up.length ? up.map(famItem).join('') : '<div class="empty">पुढील ७ दिवसांत ठरलेली भेट नाही.</div>';
  } catch (e) { $('#upc').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; }
}
function famItem(f) {
  const late = f.nextVisit && f.nextVisit < today();
  return '<a class="it" href="#family-' + esc(f.id) + '"><div class="row" style="justify-content:space-between"><span class="t">' + esc(f.headName) + '</span><span class="pill">' + esc(f.id) + '</span></div>' +
    '<div class="muted">' + esc([f.placeName, f.wing, f.houseNo ? 'घर ' + f.houseNo : '', f.area].filter(Boolean).join(', ')) + ' · ' + esc(f.village) + ' प्रभाग ' + esc(f.ward) + ' · ' + f.memberCount + ' सदस्य</div>' +
    '<div class="row" style="margin-top:4px">' + (f.nextVisit ? '<span class="pill ' + (late ? 'bad' : 'warn') + '">पुढील भेट ' + esc(f.nextVisit) + '</span>' : '') +
    (f.pending ? '<span class="pill warn">' + f.pending + ' बदल प्रलंबित</span>' : '') + (f.status === 'हटवलेले' ? '<span class="pill bad">हटवलेले</span>' : '') +
    (f.matched && f.matched.length ? '<span class="pill ok">' + esc(f.matched.join(', ')) + '</span>' : '') + (isAdmin() ? '<span class="muted">' + esc(f.ownerName) + '</span>' : '') + '</div></a>';
}

/* ---------- सर्वेक्षण (टप्प्याटप्प्याने) ---------- */
let D = null, gpsBusy = false;
function newDraft(keep) {
  const d = { id: uid(), step: 0, startTime: nowStr(), atHome: 'होय', gps: null, village: '', ward: '', wardSource: '', placeId: '', newPlace: null, placeMode: '',
    wing: '', houseNo: '', propertyNo: '', addressLine: '', consent: false, members: [{ k: 'm1', relation: 'स्वतः (प्रमुख)', ageMode: 'वय' }], altMobile: '',
    h: {}, hy: {}, e: { school: {}, bg: {} }, s: { ay: {}, voter: {} }, g: [], gTouched: false, visitNote: '', nextVisit: '' };
  if (keep) ['atHome', 'village', 'ward', 'wardSource', 'placeId', 'newPlace', 'placeMode', 'wing'].forEach(k => { d[k] = keep[k]; });
  if (keep) d.keepPlace = true;
  return d;
}
function saveD() { store.set('draft', D); }
const memberName = m => m.name || ('सदस्य ' + m.k.slice(1));
const mems = () => D.members;
const byKey = k => D.members.find(m => m.k === k);

const STEPS = [
  { t: 'स्थान', r: stepLocation, v: vLocation, a: afterLocation },
  { t: 'पत्ता', r: stepAddress, v: vAddress },
  { t: 'सदस्य', r: stepMembers, v: vMembers },
  { t: 'आरोग्य', r: stepHealth, v: () => '' },
  { t: 'स्वच्छता', r: stepHygiene, v: () => '' },
  { t: 'शिक्षण व बचत गट', r: stepEdu, v: () => '' },
  { t: 'योजना', r: stepSchemes, v: vSchemes },
  { t: 'मार्गदर्शन व सादर', r: stepFinal, v: () => '' }
];

function renderWizard() {
  if (!D) D = store.get('draft', null) || newDraft();
  if (!D.startTime) D.startTime = nowStr();
  saveD();
  const st = STEPS[D.step], last = D.step === STEPS.length - 1;
  view.innerHTML = '<div class="row" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">' + (D.step + 1) + '. ' + st.t + '</h2>' +
    '<button class="btn ghost small" id="wzCancel">रद्द करा</button></div>' +
    '<div class="steps">' + STEPS.map((s, i) => '<i class="' + (i < D.step ? 'done' : i === D.step ? 'on' : '') + '" title="' + esc(s.t) + '"></i>').join('') + '</div>' +
    '<div class="card" id="wz">' + st.r() + '</div>' +
    '<div class="wizbar"><button class="btn ghost" id="wzPrev"' + (D.step ? '' : ' disabled') + '>मागे</button><button class="btn" id="wzNext">' + (last ? 'सादर करा' : 'पुढे') + '</button></div>';
  const wz = $('#wz');
  bindForm(wz, D, (t) => { onWizChange(t); saveD(); }, () => { const y = window.scrollY; wz.innerHTML = STEPS[D.step].r(); if (st.a) st.a(); window.scrollTo(0, y); });
  if (st.a) st.a();
  $('#wzPrev').onclick = () => { D.step--; renderWizard(); window.scrollTo(0, 0); };
  $('#wzNext').onclick = () => {
    const err = st.v();
    if (err) return toast(err, true);
    if (last) return submitSurvey($('#wzNext'));
    D.step++; renderWizard(); window.scrollTo(0, 0);
  };
  $('#wzCancel').onclick = async () => { if (await ask('हे सर्वेक्षण रद्द करायचे? भरलेली माहिती पुसली जाईल.', 'रद्द करा')) { D = null; store.del('draft'); location.hash = 'home'; } };
}
function onWizChange(t) {
  const f = t.dataset.f || '';
  if (f === 'atHome') { if (D.atHome === 'होय') { D.wardOverride = false; applyGpsWard(); } else if (D.wardSource === 'GPS') D.wardSource = ''; }
  if (f === 'village') { D.ward = ''; D.wardSource = ''; }
  if (/^members\.\d+\.(age|birthDate)$/.test(f)) {
    const m = D.members[Number(f.split('.')[1])];
    if (f.endsWith('.age')) { const a = parseInt(t.value, 10); m.birthYear = isNaN(a) ? '' : String(new Date().getFullYear() - a); m.ageApprox = 'होय'; m.birthDate = ''; }
    else { m.birthYear = m.birthDate ? m.birthDate.slice(0, 4) : ''; m.ageApprox = ''; }
    const lab = $('#age_' + m.k); if (lab) lab.textContent = ageText(m);
  }
  if (/^members\.\d+\.mobile$/.test(f) && t.value.replace(/\D/g, '').length === 10 && f === 'members.0.mobile') checkDup(t.value);
  if (/^h\.hb\.[^.]+\.value$/.test(f)) { const l = t.parentNode.querySelector('.hbcat'); if (l) l.textContent = hbCat(t.value, (D.h.preg || []).indexOf(f.split('.')[2]) >= 0); }
}
let dupTimer = null;
function checkDup(mob) {
  clearTimeout(dupTimer);
  dupTimer = setTimeout(() => api('family.checkMobile', { mobile: mob }).then(r => {
    const el = $('#dupWarn'); if (!el) return;
    el.innerHTML = r.found.length ? '<span class="pill bad">हा मोबाईल आधीच ' + esc(r.found.join(', ')) + ' कुटुंबात नोंदलेला आहे. पुन्हा सर्वेक्षण होत नाही ना ते तपासा.</span>' : '';
  }).catch(() => {}), 500);
}

/* टप्पा १: स्थान */
function stepLocation() {
  const g = D.gps;
  const vg = VILLAGES.find(v => v.name === D.village);
  let wardHtml;
  if (D.atHome === 'होय' && D.wardSource === 'GPS' && D.ward) {
    wardHtml = '<div class="card soft" style="margin:0"><span class="auto">GPS वरून आपोआप</span><div style="font-size:20px;margin-top:4px"><b>' + esc(D.village) + ' — प्रभाग ' + esc(D.ward) + '</b></div>' +
      '<div class="muted">पिन ' + esc(vg ? vg.pin : '') + ' · ता. मावळ · जि. पुणे</div><button class="btn ghost small" id="wardEdit" type="button" style="margin-top:8px">प्रभाग चुकीचा आहे? बदला</button></div>';
  } else {
    const ws = wardsOf(D.village);
    wardHtml = (D.atHome === 'होय' && g && !D.wardOverride ? '<p class="pill warn" style="margin-bottom:10px">' + (GEO ? 'हे लोकेशन कोणत्याही प्रभाग सीमेत आढळले नाही. गाव व प्रभाग निवडा.' : 'प्रभाग नकाशा अजून अपलोड झालेला नाही. गाव व प्रभाग निवडा.') + '</p>' : '') +
      field('गाव (पिन कोड)', radios('village', VILLAGES.map(v => v.name), D.village, true), D.village ? 'पिन ' + (vg ? vg.pin : '') + ' · ता. मावळ · जि. पुणे — आपोआप' : '') +
      (D.village ? field('प्रभाग', ws.length ? sel('ward', ws.map(w => w.no), D.ward, 'प्रभाग निवडा') : inp('ward', D.ward, 'inputmode="numeric" placeholder="प्रभाग क्रमांक"')) : '');
  }
  return '<div class="q"><div class="qt">लोकेशन</div><div class="gps"><i class="dot ' + (gpsBusy ? 'busy' : g ? 'ok' : 'bad') + '" id="gpsDot"></i><div style="flex:1" id="gpsTxt">' +
    (g ? esc(g.lat + ', ' + g.lng) + '<br><span class="muted">अचूकता ±' + g.acc + ' मी. · ' + esc(g.time.slice(11, 16)) + '</span>' : gpsBusy ? 'लोकेशन घेत आहे…' : 'लोकेशन मिळालेले नाही') + '</div>' +
    '<button class="btn ghost small" id="gpsAgain" type="button">' + (g ? 'पुन्हा घ्या' : 'लोकेशन घ्या') + '</button></div></div>' +
    '<div class="q"><div class="qt">कुटुंबाच्या घरी प्रत्यक्ष जाऊन फॉर्म भरत आहात का?</div>' + radios('atHome', ['होय', 'नाही'], D.atHome, true) +
    (D.atHome === 'नाही' ? '<p class="muted">इतर ठिकाणाहून भरत असल्याने हे लोकेशन घराचे म्हणून धरले जाणार नाही; प्रभाग स्वतः निवडा.</p>' : '') + '</div>' +
    '<div class="q"><div class="qt">गाव व प्रभाग</div>' + wardHtml + '</div>' +
    '<p class="muted">सर्वेक्षक: ' + esc(SES.user.name) + ' · सुरुवात ' + esc(D.startTime.slice(11, 16)) + ' (आपोआप)</p>';
}
function afterLocation() {
  const b = $('#gpsAgain'); if (b) b.onclick = () => takeGps(true);
  const we = $('#wardEdit'); if (we) we.onclick = () => { D.wardOverride = true; D.wardSource = ''; saveD(); $('#wz').innerHTML = stepLocation(); afterLocation(); };
  if (!D.gps && !gpsBusy && !D.gpsTried) takeGps(false);
}
function takeGps(manual) {
  if (gpsBusy) return;
  gpsBusy = true; D.gpsTried = true;
  const dot = $('#gpsDot'), txt = $('#gpsTxt');
  if (dot) dot.className = 'dot busy';
  if (txt) txt.textContent = 'लोकेशन घेत आहे…';
  getGPS(20000, p => { const t = $('#gpsTxt'); if (t) t.innerHTML = esc(p.lat + ', ' + p.lng) + '<br><span class="muted">अचूकता ±' + p.acc + ' मी. (सुधारत आहे…)</span>'; })
    .then(p => { D.gps = p; applyGpsWard(); })
    .catch(e => { if (manual || !D.gps) toast(e.message, true); })
    .finally(() => { gpsBusy = false; saveD(); if (location.hash === '#new' && D.step === 0) { const y = window.scrollY; $('#wz').innerHTML = stepLocation(); afterLocation(); window.scrollTo(0, y); } });
}
function applyGpsWard() {
  if (D.atHome !== 'होय' || !D.gps || D.wardOverride) return;
  const w = findWard(D.gps.lat, D.gps.lng);
  if (w) { D.village = w.village; D.ward = String(w.no); D.wardSource = 'GPS'; }
  else if (D.wardSource === 'GPS') { D.ward = ''; D.wardSource = ''; }
}
function vLocation() {
  if (!D.village) return 'गाव निवडा.';
  if (!String(D.ward || '').trim()) return 'प्रभाग निवडा.';
  if (D.wardSource !== 'GPS') D.wardSource = D.atHome === 'होय' ? (D.wardOverride ? 'निवड (GPS प्रभाग बदलला)' : D.gps ? 'निवड (GPS सीमेबाहेर)' : 'निवड (GPS मिळाले नाही)') : 'निवड (इतर ठिकाणाहून)';
  if (D.keepPlace && D.placeId) { const p = (META.places || []).find(x => x.id === D.placeId); if (p && (p.village !== D.village || p.ward !== D.ward)) { D.placeId = ''; D.placeMode = ''; } }
  return '';
}

/* टप्पा २: पत्ता */
function stepAddress() {
  const places = (META.places || []).filter(p => p.village === D.village);
  const g = D.atHome === 'होय' ? D.gps : null;
  let list = places.map(p => Object.assign({ d: g && p.lat ? dist(g.lat, g.lng, p.lat, p.lng) : null }, p));
  if (g) list.sort((a, b) => (a.d === null ? 1e9 : a.d) - (b.d === null ? 1e9 : b.d));
  else list = list.filter(p => p.ward === D.ward).sort((a, b) => a.name.localeCompare(b.name));
  const q = (D.placeQ || '').toLowerCase();
  if (q) list = list.filter(p => (p.name + ' ' + p.area).toLowerCase().indexOf(q) >= 0);
  else if (g) list = list.filter(p => p.d !== null && p.d <= 400).concat(list.filter(p => p.ward === D.ward && (p.d === null || p.d > 400)));
  list = list.slice(0, 10);
  const cur = places.find(p => p.id === D.placeId);
  const areas = Array.from(new Set(places.filter(p => p.ward === D.ward && p.area).map(p => p.area)));
  const typ = cur ? cur.type : (D.newPlace && D.newPlace.type) || '';
  const flat = /सोसायटी|इमारत|चाळ/.test(typ);
  let html = '<div class="q"><div class="qt">ठिकाण (सोसायटी / इमारत / चाळ / वाडा / वाडी)</div>';
  if (cur) {
    html += '<div class="card soft" style="margin:0"><span class="auto">निवडलेले ठिकाण</span><div style="font-size:19px;margin-top:4px"><b>' + esc(cur.name) + '</b></div><div class="muted">' + esc([cur.type, cur.area, D.village + ' प्रभाग ' + cur.ward].filter(Boolean).join(' · ')) + '</div>' +
      '<button class="btn ghost small" id="plChange" style="margin-top:8px" type="button">दुसरे ठिकाण निवडा</button></div>';
  } else if (D.placeMode === 'new') {
    D.newPlace = D.newPlace || { type: '', name: '', area: '' };
    html += '<div class="grid2">' + field('प्रकार', sel('newPlace.type', L.placeType, D.newPlace.type, 'निवडा', true)) + field('ठिकाणाचे नाव', inp('newPlace.name', D.newPlace.name, 'placeholder="उदा. निसर्ग सोसायटी / म्हाळसकर वाडा"')) + '</div>' +
      field('परिसर / एरिया', inp('newPlace.area', D.newPlace.area, 'list="areaList" placeholder="उदा. केशवनगर"') + '<datalist id="areaList">' + areas.map(a => '<option value="' + esc(a) + '">').join('') + '</datalist>') +
      '<button class="btn ghost small" id="plList" type="button">यादीतून निवडा</button>';
  } else {
    html += inp('placeQ', D.placeQ, 'placeholder="नावाने शोधा" data-live') +
      '<div class="list" style="margin-top:8px" id="plBox">' + (list.length ? list.map(p => '<button type="button" class="it" data-pl="' + esc(p.id) + '" style="width:100%;text-align:left"><span class="t">' + esc(p.name) + '</span> <span class="muted">' + esc(p.type) + '</span><div class="muted">' + esc([p.area, 'प्रभाग ' + p.ward, p.d !== null ? p.d + ' मी. दूर' : ''].filter(Boolean).join(' · ')) + '</div></button>').join('')
        : '<div class="empty">' + (q ? 'या नावाचे ठिकाण नाही.' : 'या प्रभागात अजून ठिकाण नोंदलेले नाही.') + '</div>') + '</div>' +
      '<button class="btn gold" id="plNew" type="button">+ नवीन ठिकाण नोंदवा</button>';
  }
  html += '</div><div class="q"><div class="qt">घराची ओळख</div><div class="grid2">' +
    (flat ? field('विंग / मजला', inp('wing', D.wing, 'placeholder="उदा. B विंग, 2 रा मजला"')) : '') +
    field(flat ? 'फ्लॅट / खोली क्र.' : 'घर क्र.', inp('houseNo', D.houseNo, 'placeholder="' + (flat ? 'उदा. 204' : 'उदा. 12') + '"')) +
    field('नगरपंचायत मालमत्ता क्र.', inp('propertyNo', D.propertyNo, 'placeholder="माहीत असल्यास"'), 'हा क्रमांक कायम राहतो; पुढील वर्षांत घर ओळखायला उपयोगी.') + '</div>' +
    field('पत्त्याची इतर ओळख', inp('addressLine', D.addressLine, 'placeholder="उदा. मंदिराजवळ (गरज असल्यासच)"')) + '</div>';
  setTimeout(bindAddress, 0);
  return html;
}
function bindAddress() {
  const re = () => { const y = window.scrollY; $('#wz').innerHTML = stepAddress(); window.scrollTo(0, y); };
  $$('[data-pl]').forEach(b => { b.onclick = () => { D.placeId = b.dataset.pl; D.placeMode = 'pick'; D.newPlace = null; saveD(); re(); }; });
  if ($('#plNew')) $('#plNew').onclick = () => { D.placeMode = 'new'; D.placeId = ''; D.newPlace = { type: '', name: D.placeQ || '', area: '' }; saveD(); re(); };
  if ($('#plList')) $('#plList').onclick = () => { D.placeMode = ''; D.newPlace = null; saveD(); re(); };
  if ($('#plChange')) $('#plChange').onclick = () => { D.placeId = ''; D.placeMode = ''; D.keepPlace = false; saveD(); re(); };
  const q = $('[data-f="placeQ"]');
  if (q) q.addEventListener('input', () => { clearTimeout(q._t); q._t = setTimeout(() => { re(); const n = $('[data-f="placeQ"]'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 350); });
}
function vAddress() {
  if (!D.placeId && !(D.newPlace && D.newPlace.name && D.newPlace.name.trim())) return 'ठिकाण निवडा किंवा नवीन ठिकाणाचे नाव लिहा.';
  if (D.newPlace && !D.placeId && !D.newPlace.type) return 'नवीन ठिकाणाचा प्रकार निवडा.';
  if (!String(D.houseNo || '').trim() && !String(D.propertyNo || '').trim()) return 'घर / फ्लॅट क्रमांक किंवा मालमत्ता क्रमांक लिहा.';
  return '';
}

/* टप्पा ३: संमती व सदस्य */
function stepMembers() {
  const others = mems().slice(1).filter(m => /^\d{10}$/.test(m.mobile || ''));
  return '<div class="q"><label class="chip"><input type="checkbox" data-f="consent"' + (D.consent ? ' checked' : '') + '><span>कुटुंबाने सर्वेक्षणासाठी माहिती देण्यास संमती दिली आहे</span></label>' +
    '<p class="muted">माहिती फक्त मोरया महिला प्रतिष्ठानच्या आरोग्य व सेवा कार्यासाठी वापरली जाईल, हे कुटुंबाला सांगा.</p></div>' +
    mems().map((m, i) => memberCard(m, i)).join('') +
    '<button class="btn gold wide" id="addMem" type="button">+ सदस्य जोडा</button>' +
    '<div class="q" style="margin-top:12px"><div class="qt">पर्यायी मोबाईल क्रमांक</div>' +
    (others.length ? radios('altMobile', others.map(m => m.mobile).concat(['इतर / नाही']), D.altMobile, true) : '') +
    ((!others.length || D.altMobile === 'इतर / नाही' || (D.altMobile && others.every(m => m.mobile !== D.altMobile))) ? inp('altMobileText', D.altMobileText, 'inputmode="numeric" maxlength="10" placeholder="इतर पर्यायी क्रमांक (असल्यास)"') : '') + '</div>';
}
function memberCard(m, i) {
  const p = 'members.' + i + '.';
  return '<div class="msub"><div class="mh"><span>' + (i === 0 ? 'कुटुंब प्रमुख (सदस्य १)' : 'सदस्य ' + (i + 1)) + '</span>' +
    (i ? '<button class="btn ghost small" type="button" data-delmem="' + i + '">काढा</button>' : '') + '</div>' +
    field('पूर्ण नाव', inp(p + 'name', m.name, 'autocomplete="off"')) +
    '<div class="grid2">' + field('लिंग', radios(p + 'gender', L.gender, m.gender, false)) +
    field('वय / जन्मतारीख', '<div class="row"><select data-f="' + p + 'ageMode" data-rr style="width:auto">' + opts(['वय', 'जन्मतारीख'], m.ageMode || 'वय') + '</select>' +
      ((m.ageMode || 'वय') === 'वय' ? '<input data-f="' + p + 'age" inputmode="numeric" maxlength="3" style="width:90px" value="' + esc(m.birthYear ? new Date().getFullYear() - Number(m.birthYear) : '') + '" placeholder="वर्षे">'
        : '<input type="date" data-f="' + p + 'birthDate" max="' + today() + '" value="' + esc(m.birthDate || '') + '" style="width:auto">') + '</div>',
      '<span id="age_' + m.k + '">' + esc(ageText(m)) + '</span> · जन्मवर्ष साठवले जाते, त्यामुळे पुढील वर्षी वय आपोआप बदलते.') + '</div>' +
    '<div class="grid2">' + (i ? field('कुटुंब प्रमुखाशी नाते', sel(p + 'relation', L.relation, m.relation)) : '') +
    field('शिक्षण', sel(p + 'education', L.education, m.education)) + field('व्यवसाय', sel(p + 'occupation', L.occupation, m.occupation)) +
    field('मोबाईल' + (i === 0 ? ' (कुटुंबाचा मुख्य क्रमांक)' : ''), inp(p + 'mobile', m.mobile, 'inputmode="numeric" maxlength="10"') + (i === 0 ? '<div id="dupWarn"></div>' : '')) + '</div></div>';
}
function bindMembers() {
  if ($('#addMem')) $('#addMem').onclick = () => {
    const n = Math.max.apply(null, D.members.map(m => Number(m.k.slice(1)))) + 1;
    D.members.push({ k: 'm' + n, ageMode: 'वय' }); saveD();
    $('#wz').innerHTML = stepMembers(); bindMembers();
    const cards = $$('.msub'); cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' }); $('input', cards[cards.length - 1]).focus();
  };
  $$('[data-delmem]').forEach(b => { b.onclick = async () => {
    const m = D.members[Number(b.dataset.delmem)];
    if (!(await ask('"' + memberName(m) + '" हा सदस्य काढायचा?', 'काढा'))) return;
    D.members.splice(Number(b.dataset.delmem), 1); saveD();
    const y = window.scrollY; $('#wz').innerHTML = stepMembers(); bindMembers(); window.scrollTo(0, y);
  }; });
}
STEPS[2].a = bindMembers;
function vMembers() {
  if (!D.consent) return 'कुटुंबाची संमती नोंदवा.';
  for (let i = 0; i < D.members.length; i++) {
    const m = D.members[i], who = i === 0 ? 'कुटुंब प्रमुख' : 'सदस्य ' + (i + 1);
    if (!String(m.name || '').trim()) return who + ': नाव लिहा.';
    if (!m.gender) return who + ': लिंग निवडा.';
    if (!m.birthYear && !m.birthDate) return who + ': वय किंवा जन्मतारीख लिहा.';
    const a = ageOf(m); if (a === null || a < 0 || a > 120) return who + ': वय तपासा.';
    if (i && !m.relation) return who + ': नाते निवडा.';
    if (m.mobile && !/^\d{10}$/.test(m.mobile)) return who + ': मोबाईल क्रमांक १० अंकी असावा.';
  }
  D.members[0].relation = 'स्वतः (प्रमुख)';
  if (D.altMobileText && !/^\d{10}$/.test(D.altMobileText)) return 'पर्यायी मोबाईल क्रमांक १० अंकी असावा.';
  return '';
}

/* टप्पा ४: आरोग्य */
function groups() {
  const M = mems();
  return {
    c06: M.filter(m => inAge(m, 0, 5)), c619: M.filter(m => inAge(m, 6, 19)), old: M.filter(m => inAge(m, 60, 130)),
    w1549: M.filter(m => isF(m) && inAge(m, 15, 49)), women: M.filter(m => isF(m) && inAge(m, 15, 130)), under2: M.filter(m => { const mo = ageMonths(m); return mo !== null && mo < 24; }),
    w1050: M.filter(m => isF(m) && inAge(m, 10, 50)), w18: M.filter(m => isF(m) && inAge(m, 18, 130)), a18: M.filter(m => inAge(m, 18, 130)), a17: M.filter(m => inAge(m, 17, 17))
  };
}
const names = arr => arr.map(m => esc(memberName(m)) + ' — ' + esc(ageText(m))).join(', ');
function autoLine(label, arr) { return '<div style="margin:3px 0"><span class="auto">आपोआप</span> ' + label + ': <b>' + (arr.length ? 'होय — ' + arr.length + '</b> <span class="muted">' + names(arr) + '</span>' : 'नाही</b>') + '</div>'; }
function memberChecks(p, arr, list, rr) {
  return '<div class="chips">' + list.map(m => '<label class="chip"><input type="checkbox" data-arr="' + p + '" value="' + m.k + '"' + ((arr || []).indexOf(m.k) >= 0 ? ' checked' : '') + (rr ? ' data-rr' : '') + '><span>' + esc(memberName(m)) + '</span></label>').join('') + '</div>';
}
function stepHealth() {
  const G = groups(), H = D.h;
  if (!H.lactTouched && G.under2.length && !H.lact) {
    H.lact = G.w1549.filter(w => /पत्नी|सून|स्वतः/.test(w.relation || '') || G.w1549.length === 1).map(w => w.k).slice(0, G.under2.length);
  }
  let h = '<div class="q"><div class="qt">वयोगट (सदस्य यादीवरून)</div>' + autoLine('0 ते 6 वर्षांची बालके', G.c06) + autoLine('6 ते 19 वर्षांची मुले-मुली', G.c619) + autoLine('ज्येष्ठ नागरिक (60+)', G.old) + '</div>';
  h += '<div class="q"><div class="qt">कुटुंबातील कोणाला दीर्घकालीन आजार आहे का?</div>' + radios('h.disYes', L.yn, H.disYes);
  if (H.disYes === 'होय') {
    h += memberChecks('h.disM', H.disM, mems(), true);
    (H.disM || []).forEach(k => { const m = byKey(k); if (!m) return;
      h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + '</div>' + checks('h.dis.' + k, L.disease, (H.dis || {})[k]) + inp('h.disOther.' + k, (H.disOther || {})[k], 'placeholder="इतर आजार (असल्यास)" style="margin-top:8px"') + '</div>'; });
  }
  h += '</div>';
  if (G.w1549.length) {
    h += '<div class="q"><div class="qt">गर्भवती महिला आहेत का?</div>' + radios('h.pregYes', L.yn, H.pregYes);
    if (H.pregYes === 'होय') h += '<p class="muted">कोण? (15–49 वयाच्या महिला)</p>' + memberChecks('h.preg', H.preg, G.w1549);
    h += '</div>';
  } else h += '<div class="q"><span class="auto">आपोआप</span> गर्भवती महिला: <b>लागू नाही</b> <span class="muted">(15–49 वयाची महिला नाही)</span></div>';
  if (G.under2.length && G.w1549.length) {
    h += '<div class="q"><div class="qt">स्तनदा माता</div><p class="muted">2 वर्षांखालील बालक आहे (' + names(G.under2) + '). सुचवलेले नाव तपासा व बरोबर करा.</p>' + memberChecks('h.lact', H.lact, G.w1549) + '</div>';
  } else h += '<div class="q"><span class="auto">आपोआप</span> स्तनदा माता: <b>नाही</b> <span class="muted">(2 वर्षांखालील बालक नाही)</span></div>';
  h += '<div class="q"><div class="qt">कुटुंबातील कोणाला दिव्यांगत्व आहे का?</div>' + radios('h.dbYes', L.yn, H.dbYes);
  if (H.dbYes === 'होय') {
    h += memberChecks('h.dbM', H.dbM, mems(), true);
    (H.dbM || []).forEach(k => { const m = byKey(k); if (!m) return; const p = 'h.db.' + k + '.', o = (H.db || {})[k] || {};
      h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + '</div><div class="grid2">' + field('प्रकार', sel(p + 'type', L.disability, o.type)) + field('टक्के (%)', inp(p + 'pct', o.pct, 'inputmode="numeric" maxlength="3"')) + '</div>' + field('UDID / दिव्यांग प्रमाणपत्र', radios(p + 'udid', L.udid, o.udid, false)) + '</div>'; });
  }
  h += '</div>';
  if (G.women.length) {
    h += '<div class="q"><div class="qt">महिलांची हिमोग्लोबिन (Hb) तपासणी</div>';
    G.women.forEach(w => { const p = 'h.hb.' + w.k + '.', o = (H.hb || {})[w.k] || {};
      h += '<div class="msub"><div class="mh">' + esc(memberName(w)) + ' <span class="muted">' + esc(ageText(w)) + '</span></div>' + radios(p + 'tested', L.ynk, o.tested) +
        (o.tested === 'होय' ? '<div class="grid2" style="margin-top:8px">' + field('Hb (g/dL)', '<input data-f="' + p + 'value" inputmode="decimal" maxlength="4" value="' + esc(o.value || '') + '" placeholder="उदा. 11.2">', '<b class="hbcat">' + esc(hbCat(o.value, (H.preg || []).indexOf(w.k) >= 0)) + '</b>') +
          field('तपासणीचा महिना', '<input type="month" data-f="' + p + 'date" value="' + esc(o.date || '') + '" max="' + today().slice(0, 7) + '">') + '</div>' : '') + '</div>'; });
    h += '</div>';
  }
  if (G.c06.length) {
    h += '<div class="q"><div class="qt">बालकांचे पोषण (0–6 वर्षे)</div><p class="muted">रक्तक्षय वेगळा विचारायचा नाही — वरील Hb आकड्यावरून आपोआप ठरतो.</p>';
    G.c06.forEach(c => { const p = 'h.mal.' + c.k + '.', o = (H.mal || {})[c.k] || {};
      h += '<div class="msub"><div class="mh">' + esc(memberName(c)) + ' <span class="muted">' + esc(ageText(c)) + '</span></div><div class="muted">कुपोषण आहे का?</div>' + radios(p + 'status', L.ynk, o.status, false) +
        '<div class="grid2" style="margin-top:8px">' + field('वजन (कि.ग्रॅ.)', inp(p + 'w', o.w, 'inputmode="decimal" maxlength="5"')) + field('उंची (सें.मी.)', inp(p + 'ht', o.ht, 'inputmode="decimal" maxlength="5"')) + '</div></div>'; });
    h += '</div>';
  }
  h += '<div class="q"><div class="qt">नियमित आरोग्य तपासणी केली जाते का?</div>' + radios('h.checkup', L.yn, H.checkup, false) + '</div>';
  return h;
}

/* टप्पा ५: स्वच्छता */
function stepHygiene() {
  const G = groups(), Y = D.hy;
  return '<div class="q"><div class="qt">पाणी पिण्यापूर्वी शुद्ध केले जाते का?</div>' + radios('hy.water', L.water, Y.water, false) + '</div>' +
    '<div class="q"><div class="qt">घरात शौचालय आहे का?</div>' + radios('hy.toilet', L.toilet, Y.toilet, false) + '</div>' +
    '<div class="q"><div class="qt">घरातील कचऱ्याची विल्हेवाट कशी लावली जाते?</div>' + radios('hy.waste', L.waste, Y.waste, false) + '</div>' +
    '<div class="q"><div class="qt">घराच्या आजूबाजूला पाणी साचते का?</div>' + radios('hy.logging', L.yn, Y.logging, false) + '</div>' +
    '<div class="q"><div class="qt">डासांपासून संरक्षणासाठी उपाय (एकापेक्षा जास्त निवडता येतील)</div>' + checks('hy.mosq', L.mosquito, Y.mosq) + '</div>' +
    (G.w1050.length ? '<div class="q"><div class="qt">महिलांना मासिक पाळी स्वच्छतेबाबत माहिती आहे का?</div>' + radios('hy.mens', ['होय', 'अंशतः', 'नाही'], Y.mens, false) + '</div>'
      : '<div class="q"><span class="auto">आपोआप</span> मासिक पाळी स्वच्छता प्रश्न: <b>लागू नाही</b> <span class="muted">(10–50 वयाची महिला नाही)</span></div>');
}

/* टप्पा ६: शिक्षण व बचत गट */
function stepEdu() {
  const G = groups(), E = D.e, gats = (META.settings.bachatGat || []);
  let h = '<div class="q"><div class="qt">6 ते 19 वर्षांची मुले-मुली — शिक्षण स्थिती</div>';
  if (!G.c619.length) h += '<span class="auto">आपोआप</span> <b>लागू नाही</b> <span class="muted">(या वयोगटातील मूल नाही)</span>';
  G.c619.forEach(c => { h += '<div class="msub"><div class="mh">' + esc(memberName(c)) + ' <span class="muted">' + esc(ageText(c)) + '</span></div>' + radios('e.school.' + c.k, L.school, E.school[c.k], true) + '</div>'; });
  const out = G.c619.filter(c => /शाळाबाह्य|सोडली/.test(E.school[c.k] || ''));
  if (G.c619.length) h += '<div style="margin-top:6px"><span class="auto">आपोआप</span> शाळाबाह्य मुले: <b>' + (out.length ? 'होय — ' + esc(out.map(memberName).join(', ')) : 'नाही') + '</b></div>';
  h += '</div><div class="q"><div class="qt">महिला बचत गटाच्या सदस्या आहेत का? (18+ महिला)</div>';
  if (!G.w18.length) h += '<span class="auto">आपोआप</span> <b>लागू नाही</b>';
  else {
    h += '<p class="muted">प्रत्येक महिलेसाठी गट निवडा; सदस्य नसल्यास रिकामे ठेवा. प्रत्येकीचा गट वेगळा असू शकतो.</p>';
    G.w18.forEach(w => { h += field(esc(memberName(w)), inp('e.bg.' + w.k, E.bg[w.k], 'list="gatList" placeholder="बचत गटाचे नाव (सदस्य नसल्यास रिकामे)"')); });
    h += '<datalist id="gatList">' + gats.map(g => '<option value="' + esc(g) + '">').join('') + '</datalist>';
  }
  return h + '</div>';
}

/* टप्पा ७: योजना */
function stepSchemes() {
  const G = groups(), S = D.s;
  let h = '<div class="q"><div class="qt">रेशनकार्ड आहे का?</div>' + radios('s.ration', L.yn, S.ration);
  if (S.ration === 'होय') {
    h += '<div style="margin-top:8px" class="muted">रेशनकार्ड कोठे आहे?</div>' + radios('s.rationPlace', ['वडगाव', 'मावळ', 'इतर'], S.rationPlace);
    if (S.rationPlace === 'वडगाव') h += '<div class="grid2" style="margin-top:8px">' + field('धान्य मिळते का?', radios('s.grain', L.yn, S.grain, false)) + field('रेशनकार्ड ऑनलाईन आहे का?', radios('s.online', L.ynk, S.online, false)) + '</div>';
  }
  h += '</div><div class="q"><div class="qt">आयुष्मान भारत / आरोग्य कार्ड</div><div class="row" style="margin-bottom:8px"><button type="button" class="btn ghost small" id="ayAll">सर्वांकडे आहे</button><button type="button" class="btn ghost small" id="ayNone">कोणाकडेच नाही</button></div>' +
    '<p class="muted">ज्यांच्याकडे कार्ड आहे त्यांची नावे निवडा:</p><div class="chips">' + mems().map(m => '<label class="chip"><input type="checkbox" data-f="s.ay.' + m.k + '"' + (S.ay[m.k] ? ' checked' : '') + ' data-rr><span>' + esc(memberName(m)) + '</span></label>').join('') + '</div>';
  const noAy = mems().filter(m => !S.ay[m.k]);
  if (S.ayTouched) h += '<div style="margin-top:6px"><span class="auto">आपोआप</span> कार्ड नसलेले: <b>' + (noAy.length ? esc(noAy.map(memberName).join(', ')) : 'कोणीही नाही') + '</b></div>';
  h += '</div><div class="q"><div class="qt">मतदान कार्ड (18+ सदस्य)</div>';
  if (!G.a18.length) h += '<b>लागू नाही</b>';
  G.a18.forEach(m => { h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + ' <span class="muted">' + esc(ageText(m)) + '</span></div>' + radios('s.voter.' + m.k, L.voter, S.voter[m.k], true) + '</div>'; });
  const need = G.a18.filter(m => S.voter[m.k] === 'नाही').concat(G.a17);
  h += '<div style="margin-top:6px"><span class="auto">आपोआप</span> नवीन मतदार नोंदणी आवश्यक: <b>' + (need.length ? 'होय — ' + esc(need.map(m => memberName(m) + (inAge(m, 17, 17) ? ' (लवकरच 18)' : '')).join(', ')) : 'नाही') + '</b></div></div>';
  setTimeout(() => {
    const set = v => { mems().forEach(m => { S.ay[m.k] = v; }); S.ayTouched = true; saveD(); const y = window.scrollY; $('#wz').innerHTML = stepSchemes(); window.scrollTo(0, y); };
    if ($('#ayAll')) $('#ayAll').onclick = () => set(true);
    if ($('#ayNone')) $('#ayNone').onclick = () => set(false);
    $$('[data-f^="s.ay."]').forEach(c => c.addEventListener('change', () => { S.ayTouched = true; saveD(); }));
  }, 0);
  return h;
}
function vSchemes() {
  const G = groups(), S = D.s;
  if (!S.ration) return 'रेशनकार्ड आहे का ते निवडा.';
  if (S.ration === 'होय' && !S.rationPlace) return 'रेशनकार्ड कोठे आहे ते निवडा.';
  if (!S.ayTouched) return 'आयुष्मान / आरोग्य कार्ड कोणाकडे आहे ते निवडा (किंवा "कोणाकडेच नाही").';
  const miss = G.a18.find(m => !S.voter[m.k]);
  if (miss) return memberName(miss) + ': मतदान कार्ड पर्याय निवडा.';
  return '';
}

/* टप्पा ८: मार्गदर्शन व सादर */
function suggestions() {
  const G = groups(), H = D.h, s = [];
  if ((H.pregYes === 'होय' && (H.preg || []).length) || G.c06.length || (H.lact || []).length) s.push('माता व बाल आरोग्य');
  if (G.c619.some(m => inAge(m, 10, 19))) s.push('किशोरवयीन मुला-मुलींचे आरोग्य');
  const hbLowAny = Object.keys(H.hb || {}).some(k => { const o = H.hb[k]; return o.tested === 'होय' && /रक्तक्षय/.test(hbCat(o.value, (H.preg || []).indexOf(k) >= 0)); });
  const hbUnknown = G.women.some(w => !(H.hb || {})[w.k] || (H.hb[w.k].tested !== 'होय'));
  if (hbLowAny || hbUnknown) s.push('महिलांचे आरोग्य व हिमोग्लोबिन');
  if (hbLowAny || Object.keys(H.mal || {}).some(k => H.mal[k].status === 'होय')) s.push('संतुलित आहार व पोषण');
  if (D.hy.water === 'नाही' || D.hy.toilet === 'नाही' || D.hy.waste === 'उघड्यावर' || D.hy.logging === 'होय') s.push('वैयक्तिक स्वच्छता');
  if (G.c06.length) s.push('हात धुण्याची योग्य पद्धत');
  if (G.w1050.length && D.hy.mens && D.hy.mens !== 'होय') s.push('मासिक पाळी व्यवस्थापन');
  if (H.disYes === 'होय' || G.old.length) s.push('मधुमेह व रक्तदाब प्रतिबंध');
  if (G.w18.length && G.w18.every(w => !D.e.bg[w.k])) s.push('बचत गट व आर्थिक साक्षरता');
  const noAy = mems().some(m => !D.s.ay[m.k]), needV = G.a18.some(m => D.s.voter[m.k] === 'नाही') || G.a17.length;
  if (noAy || needV || D.s.ration === 'नाही' || D.s.grain === 'नाही') s.push('शासकीय योजना नोंदणी व जनजागृती');
  return s;
}
function stepFinal() {
  const sug = suggestions();
  if (!D.gTouched) D.g = sug.slice();
  const G = groups();
  const facts = [
    ['कुटुंब प्रमुख', memberName(D.members[0])], ['सदस्य', D.members.length],
    ['ठिकाण', [(META.places || []).find(p => p.id === D.placeId) ? (META.places.find(p => p.id === D.placeId).name) : (D.newPlace || {}).name, D.wing, D.houseNo].filter(Boolean).join(', ')],
    ['गाव / प्रभाग', D.village + ' — ' + D.ward + ' (' + D.wardSource + ')'],
    ['0–6 / 6–19 / 60+', G.c06.length + ' / ' + G.c619.length + ' / ' + G.old.length],
    ['आयुष्मान कार्ड नसलेले', mems().filter(m => !D.s.ay[m.k]).length],
    ['नवीन मतदार नोंदणी', G.a18.filter(m => D.s.voter[m.k] === 'नाही').length + G.a17.length]
  ];
  return '<div class="q"><div class="qt">कुटुंबाला कोणत्या विषयांवर मार्गदर्शन हवे आहे?</div><p class="muted">ठिपकेदार कडा = उत्तरांवरून सुचवलेले विषय. गरजेनुसार कमी-जास्त करा.</p>' + checks('g', L.guidance, D.g, false, sug) + '</div>' +
    '<div class="q"><div class="qt">भेटीची नोंद</div>' + field('टीप (असल्यास)', '<textarea data-f="visitNote" maxlength="500">' + esc(D.visitNote) + '</textarea>') +
    field('पुढील भेट', '<input type="date" data-f="nextVisit" min="' + today() + '" value="' + esc(D.nextVisit) + '">') + '</div>' +
    '<div class="q"><div class="qt">सारांश तपासा</div><dl class="kv">' + facts.map(f => '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>').join('') + '</dl></div>';
}
function bindFinal() { $$('[data-arr="g"]').forEach(c => c.addEventListener('change', () => { D.gTouched = true; saveD(); })); }
STEPS[7].a = bindFinal;

function buildPayload() {
  const H = D.h, G = groups();
  const members = D.members.map(m => {
    const k = m.k, a = ageOf(m), hb = (H.hb || {})[k] || {}, db = (H.db || {})[k] || {}, ml = (H.mal || {})[k] || {};
    const hasDis = H.disYes === 'होय' && (H.disM || []).indexOf(k) >= 0, hasDb = H.dbYes === 'होय' && (H.dbM || []).indexOf(k) >= 0;
    return {
      name: m.name.trim(), birthDate: m.birthDate || '', birthYear: m.birthYear || '', ageApprox: m.ageApprox || '', gender: m.gender, relation: m.relation || '',
      education: m.education || '', occupation: m.occupation || '', mobile: m.mobile || '',
      diseases: hasDis ? ((H.dis || {})[k] || []) : [], diseaseOther: hasDis ? ((H.disOther || {})[k] || '') : '',
      pregnant: G.w1549.indexOf(m) >= 0 ? (H.pregYes === 'होय' && (H.preg || []).indexOf(k) >= 0 ? 'होय' : (H.pregYes ? 'नाही' : '')) : '',
      lactating: G.under2.length && (H.lact || []).indexOf(k) >= 0 ? 'होय' : '',
      disabilityType: hasDb ? (db.type || 'इतर') : '', disabilityPct: hasDb ? (db.pct || '') : '', udid: hasDb ? (db.udid || '') : '',
      hbTested: G.women.indexOf(m) >= 0 ? (hb.tested || '') : '', hbValue: hb.tested === 'होय' ? (hb.value || '') : '', hbDate: hb.tested === 'होय' ? (hb.date || '') : '',
      malnutrition: G.c06.indexOf(m) >= 0 ? (ml.status || '') : '', weightKg: G.c06.indexOf(m) >= 0 ? (ml.w || '') : '', heightCm: G.c06.indexOf(m) >= 0 ? (ml.ht || '') : '',
      schoolStatus: a !== null && a >= 6 && a <= 19 ? (D.e.school[k] || '') : '', bachatGatName: G.w18.indexOf(m) >= 0 ? (D.e.bg[k] || '').trim() : '',
      ayushman: D.s.ay[k] ? 'होय' : 'नाही', voterPlace: a !== null && a >= 18 ? (D.s.voter[k] || '') : ''
    };
  });
  const alt = D.altMobile && D.altMobile !== 'इतर / नाही' ? D.altMobile : (D.altMobileText || '');
  return {
    clientId: D.id, consent: true, startTime: D.startTime, village: D.village, ward: String(D.ward), wardSource: D.wardSource, atHome: D.atHome,
    gps: D.gps ? { lat: D.gps.lat, lng: D.gps.lng, acc: D.gps.acc } : null,
    placeId: D.placeId || '', newPlace: D.placeId ? null : D.newPlace, wing: D.wing, houseNo: D.houseNo, propertyNo: D.propertyNo, addressLine: D.addressLine,
    members: members, altMobile: alt, regularCheckup: H.checkup || '',
    waterPurify: D.hy.water || '', toilet: D.hy.toilet || '', waste: D.hy.waste || '', waterLogging: D.hy.logging || '', mosquito: (D.hy.mosq || []).join(', '), mensAware: G.w1050.length ? (D.hy.mens || '') : '',
    ration: D.s.ration || '', rationPlace: D.s.ration === 'होय' ? (D.s.rationPlace || '') : '', rationGrain: D.s.rationPlace === 'वडगाव' ? (D.s.grain || '') : '', rationOnline: D.s.rationPlace === 'वडगाव' ? (D.s.online || '') : '',
    guidance: D.g || [], visitNote: D.visitNote, nextVisit: D.nextVisit
  };
}
async function submitSurvey(btn) {
  const payload = buildPayload(), keep = Object.assign({}, D);
  btn.disabled = true; btn.textContent = 'पाठवत आहे…';
  try {
    const r = await api('family.create', payload);
    await afterSubmit(keep, r);
  } catch (e) {
    if (e.net) {
      const ob = store.get('outbox', []); ob.push({ payload: payload, at: nowStr(), head: payload.members[0].name }); store.set('outbox', ob);
      await afterSubmit(keep, null);
    } else { toast(e.message, true); btn.disabled = false; btn.textContent = 'सादर करा'; }
  }
}
async function afterSubmit(keep, r) {
  const newPlace = !keep.placeId && keep.newPlace;
  D = null; store.del('draft');
  if (r && newPlace) await loadMeta().catch(() => {});
  const pl = r && newPlace ? (META.places || []).filter(p => p.village === keep.village && p.ward === String(keep.ward) && p.name.toLowerCase() === keep.newPlace.name.trim().toLowerCase())[0] : null;
  const keepFor = Object.assign({}, keep, pl ? { placeId: pl.id, newPlace: null, placeMode: 'pick' } : {});
  view.innerHTML = '<div class="card" style="text-align:center">' + (r ? '<h2>सर्वेक्षण जतन झाले</h2><p style="font-size:20px"><b>' + esc(r.familyId) + '</b></p><p class="muted">सर्वेक्षण क्र. ' + esc(r.surveyNo) + ' · काम-गुण ' + esc(r.points) + '</p>'
    : '<h2>नेटवर्क नाही — फॉर्म फोनवर जतन केला</h2><p class="muted">नेटवर्क आल्यावर मुख्य पानावरून "आता पाठवा" दाबा; ॲप उघडे असल्यास आपोआप पाठवला जाईल.</p>') +
    '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="nextHouse">याच ठिकाणी पुढील घर</button><a class="btn ghost" href="#home">मुख्य पान</a>' + (r ? '<a class="btn ghost" href="#family-' + esc(r.familyId) + '">कुटुंब पहा</a>' : '') + '</div></div>';
  $('#nextHouse').onclick = () => {
    D = newDraft(keepFor);
    if (keepFor.placeId || keepFor.newPlace) D.step = 0;
    saveD(); renderWizard();
  };
}
async function flushOutbox(silent) {
  const ob = store.get('outbox', []);
  if (!ob.length || !SES) return;
  const left = [];
  for (const it of ob) {
    try { await api('family.create', it.payload); } catch (e) { left.push(it); if (!e.net && !silent) toast(it.head + ': ' + e.message, true); }
  }
  store.set('outbox', left);
  if (!silent) toast(left.length ? left.length + ' फॉर्म अजून बाकी' : 'सर्व फॉर्म पाठवले');
}

/* ---------- कुटुंब यादी व शोध ---------- */
async function renderFamilies() {
  view.innerHTML = '<h1>' + (isAdmin() ? 'माझी कुटुंबे' : 'माझी कुटुंबे') + '</h1><input id="fq" placeholder="नाव, मोबाईल, क्रमांक, इमारत…" style="margin-bottom:10px"><div class="list" id="fl"><div class="empty">आणत आहे…</div></div>';
  let all = [];
  const draw = () => {
    const q = $('#fq').value.trim().toLowerCase();
    const it = q ? all.filter(f => (f.id + ' ' + f.headName + ' ' + f.placeName + ' ' + f.houseNo + ' ' + f.area).toLowerCase().indexOf(q) >= 0) : all;
    $('#fl').innerHTML = it.length ? it.map(famItem).join('') : '<div class="empty">' + (all.length ? 'जुळणारे कुटुंब नाही.' : 'अजून एकही सर्वेक्षण नाही. "नवीन" मधून सुरुवात करा.') + '</div>';
  };
  $('#fq').addEventListener('input', draw);
  try { all = (await api('family.list', { mine: true, limit: 1000 })).items; draw(); } catch (e) { $('#fl').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; }
}
const FLAGS_ALL = [['child06', '0–6 वयाची बालके'], ['age619', '6–19 वयोगट'], ['elderly', 'ज्येष्ठ (60+)'], ['schoolOut', 'शाळाबाह्य'], ['noAyushman', 'आयुष्मान कार्ड नाही'],
  ['noVoter', 'मतदान कार्ड नाही (18+)'], ['newVoter', 'नवीन मतदार (17+)'], ['bachatGat', 'बचत गट सदस्या']];
const FLAGS_HEALTH = [['pregnant', 'गर्भवती'], ['lactating', 'स्तनदा माता'], ['disease', 'दीर्घकालीन आजार'], ['disability', 'दिव्यांगत्व'], ['hbLow', 'Hb कमी (रक्तक्षय)'], ['malnutrition', 'कुपोषण']];
let SQ = { flags: [] };
function renderSearch() {
  const flags = FLAGS_ALL.concat(isAdmin() ? FLAGS_HEALTH : []);
  const ws = SQ.village ? wardsOf(SQ.village) : [];
  view.innerHTML = '<h1>शोध</h1><p class="muted">' + (isAdmin() ? 'सर्व कुटुंबांमध्ये शोध.' : 'तुम्ही भरलेल्या कुटुंबांमध्ये शोध.') + ' कोणतीही एक किंवा अनेक अटी एकत्र लावा.</p><div class="card" id="sf">' +
    field('शब्द', inp('q', SQ.q, 'placeholder="नाव, मोबाईल, क्रमांक, इमारत, घर क्र."')) +
    '<div class="grid2">' + field('गाव', sel('village', VILLAGES.map(v => v.name), SQ.village, 'सर्व', true)) + field('प्रभाग', ws.length ? sel('ward', ws.map(w => w.no), SQ.ward, 'सर्व') : inp('ward', SQ.ward, 'placeholder="सर्व"')) +
    field('लिंग', sel('gender', L.gender, SQ.gender, 'सर्व')) + field('वय', '<div class="row"><input data-f="ageMin" inputmode="numeric" placeholder="पासून" value="' + esc(SQ.ageMin || '') + '" style="width:45%"><input data-f="ageMax" inputmode="numeric" placeholder="पर्यंत" value="' + esc(SQ.ageMax || '') + '" style="width:45%"></div>') +
    (isAdmin() ? field('जबाबदार कार्यकर्ता', '<select data-f="ownerId">' + '<option value="">सर्व</option>' + (META.users || []).map(u => '<option value="' + esc(u.id) + '"' + (SQ.ownerId === u.id ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('') + '</select>') +
      field('सर्वेक्षण दिनांक', '<div class="row"><input type="date" data-f="from" value="' + esc(SQ.from || '') + '" style="width:47%"><input type="date" data-f="to" value="' + esc(SQ.to || '') + '" style="width:47%"></div>') : '') + '</div>' +
    '<div class="qt" style="font-weight:600;margin-bottom:6px">सदस्यांच्या अटी</div><div class="chips">' + flags.map(f => '<label class="chip"><input type="checkbox" data-arr="flags" value="' + f[0] + '"' + (SQ.flags.indexOf(f[0]) >= 0 ? ' checked' : '') + '><span>' + f[1] + '</span></label>').join('') + '</div>' +
    '<div class="row" style="margin-top:12px"><button class="btn" id="sgo">शोधा</button><button class="btn ghost" id="sclr">अटी पुसा</button></div></div><div id="sres"></div>';
  bindForm($('#sf'), SQ, t => { if (t.dataset.f === 'village') SQ.ward = ''; }, renderSearch);
  $('#sclr').onclick = () => { SQ = { flags: [] }; renderSearch(); };
  $('#sgo').onclick = () => busy($('#sgo'), async () => {
    const r = await api('family.list', Object.assign({}, SQ, { limit: 300 }));
    $('#sres').innerHTML = '<h3>' + r.total + ' कुटुंबे' + (r.total > r.items.length ? ' (पहिली ' + r.items.length + ')' : '') + '</h3><div class="list">' + (r.items.map(famItem).join('') || '<div class="empty">काहीही सापडले नाही.</div>') + '</div>';
  });
}

/* ---------- कुटुंब तपशील ---------- */
async function renderFamily(id) {
  view.innerHTML = '<div class="empty">आणत आहे…</div>';
  const r = await api('family.get', { id: id });
  const f = r.family, A = r.canSeeHealth;
  const addr = [f.placeName, f.wing, f.houseNo ? (/(सोसायटी|इमारत|चाळ)/.test(f.placeType) ? 'फ्लॅट ' : 'घर ') + f.houseNo : '', f.area, f.addressLine].filter(Boolean).join(', ');
  view.innerHTML = '<div class="row" style="justify-content:space-between"><h1 style="margin:0">' + esc(f.headName) + '</h1><span class="pill">' + esc(f.id) + '</span></div>' +
    (f.status === 'हटवलेले' ? '<p class="pill bad">हे कुटुंब हटवलेले आहे</p>' : '') +
    '<div class="card"><dl class="kv"><dt>पत्ता</dt><dd>' + esc(addr) + '</dd><dt>गाव / प्रभाग</dt><dd>' + esc(f.village + ' (' + f.pin + ') — प्रभाग ' + f.ward) + ' <span class="muted">' + esc(f.wardSource) + '</span></dd>' +
    (f.propertyNo ? '<dt>मालमत्ता क्र.</dt><dd>' + esc(f.propertyNo) + '</dd>' : '') +
    '<dt>मोबाईल</dt><dd><span id="mobTxt">' + esc(f.mobile || '—') + '</span> ' + (f.mobile ? '<button class="btn ghost small" id="callBtn">कॉल</button>' : '') + '</dd>' +
    (f.altMobile ? '<dt>पर्यायी</dt><dd><span id="altTxt">' + esc(f.altMobile) + '</span> <button class="btn ghost small" id="callAlt">कॉल</button></dd>' : '') +
    '<dt>सर्वेक्षण</dt><dd>' + esc(f.surveyNo + ' · ' + f.created.slice(0, 10) + ' · ' + f.createdByName) + '</dd><dt>जबाबदार</dt><dd>' + esc(f.ownerName) + '</dd>' +
    (A ? '<dt>GPS</dt><dd>' + (f.lat ? '<a href="https://www.google.com/maps?q=' + encodeURIComponent(f.lat + ',' + f.lng) + '" target="_blank" rel="noopener">' + esc(f.lat + ', ' + f.lng) + '</a> ±' + esc(f.acc) + ' मी. · घरी: ' + esc(f.atHome) : '—') + '</dd>' : '') +
    '<dt>रेशनकार्ड</dt><dd>' + esc([f.ration, f.rationPlace, f.rationGrain ? 'धान्य: ' + f.rationGrain : '', f.rationOnline ? 'ऑनलाईन: ' + f.rationOnline : ''].filter(Boolean).join(' · ') || '—') + '</dd>' +
    '<dt>स्वच्छता</dt><dd>' + esc(['पाणी: ' + (f.waterPurify || '—'), 'शौचालय: ' + (f.toilet || '—'), 'कचरा: ' + (f.waste || '—')].join(' · ')) + '</dd>' +
    '<dt>मार्गदर्शन</dt><dd>' + esc(f.guidance || '—') + '</dd></dl></div>' +
    (f.status !== 'हटवलेले' ? '<div class="row" style="margin-bottom:14px"><button class="btn" id="addVisit">भेट नोंदवा</button><button class="btn ghost" id="addMember">सदस्य जोडा</button><button class="btn ghost" id="editFam">कुटुंब माहिती बदल</button>' +
      (A ? '<button class="btn ghost" id="ownerFam">कार्यकर्ता बदला</button>' : '') + '<button class="btn ghost" id="delFam">कुटुंब हटवा</button></div>' : '') +
    (A ? '' : '<p class="muted">बदल व हटवणे ॲडमिनच्या मंजुरीनंतर सर्वांसाठी लागू होतात.</p>') +
    '<h2>सदस्य (' + r.members.filter(m => m.status === 'सक्रिय').length + ')</h2>' + r.members.map(m => memberView(m, A)).join('') +
    '<h2>भेटी</h2>' + (r.visits.map(v => '<div class="card"><div class="row" style="justify-content:space-between"><b>' + esc(v.purpose) + '</b><span class="muted">' + esc(v.date + ' · ' + v.userName) + '</span></div>' +
      (v.topics ? '<div>विषय: ' + esc(v.topics) + '</div>' : '') + (v.present ? '<div>उपस्थित: ' + esc(v.present) + '</div>' : '') + (v.workDone ? '<div>काम: ' + esc(v.workDone) + '</div>' : '') +
      (v.notes ? '<div class="muted">' + esc(v.notes) + '</div>' : '') + (v.nextVisit ? '<span class="pill warn">पुढील भेट ' + esc(v.nextVisit) + '</span>' : '') + '</div>').join('') || '<div class="empty">भेट नोंद नाही.</div>') +
    (r.requests.length ? '<h2>बदल विनंत्या</h2>' + r.requests.map(q => '<div class="card"><b>' + esc(REQ_NAMES[q.type] || q.type) + '</b> <span class="pill ' + (q.status === 'मंजूर' ? 'ok' : q.status === 'नाकारले' ? 'bad' : 'warn') + '">' + esc(q.status) + '</span><div class="muted">' + esc(q.requested + ' · ' + q.requestedByName + (q.note ? ' · ' + q.note : '')) + '</div></div>').join('') : '');
  const phone = (which, el) => busy(null, async () => { const x = await api('family.phone', { familyId: f.id, which: which }); el.innerHTML = '<a href="tel:' + esc(x.mobile) + '">' + esc(x.mobile) + '</a>'; location.href = 'tel:' + x.mobile; });
  if ($('#callBtn')) $('#callBtn').onclick = () => phone('family', $('#mobTxt'));
  if ($('#callAlt')) $('#callAlt').onclick = () => phone('alt', $('#altTxt'));
  const re = () => renderFamily(id);
  if ($('#addVisit')) $('#addVisit').onclick = () => visitModal(f, r.members, re);
  if ($('#addMember')) $('#addMember').onclick = () => memberModal(f, null, A, re);
  if ($('#editFam')) $('#editFam').onclick = () => familyModal(f, A, re);
  if ($('#delFam')) $('#delFam').onclick = () => reasonModal('कुटुंब हटवायचे?', 'family.delete', f.id, '', A, re);
  if ($('#ownerFam')) $('#ownerFam').onclick = () => ownerModal(f, re);
  $$('[data-medit]').forEach(b => { b.onclick = () => memberModal(f, r.members.find(m => m.id === b.dataset.medit), A, re); });
  $$('[data-mstat]').forEach(b => { b.onclick = () => statusModal(f, r.members.find(m => m.id === b.dataset.mstat), A, re); });
}
const REQ_NAMES = { 'family.edit': 'कुटुंब माहिती बदल', 'family.delete': 'कुटुंब हटवणे', 'member.add': 'नवीन सदस्य', 'member.edit': 'सदस्य माहिती बदल', 'member.status': 'सदस्य स्थिती बदल', 'member.delete': 'सदस्य नोंद हटवणे', 'family.owner': 'जबाबदार कार्यकर्ता बदल' };
function memberView(m, A) {
  const active = m.status === 'सक्रिय';
  const tags = [];
  if (A) {
    if (m.diseases || m.diseaseOther) tags.push(['bad', [m.diseases, m.diseaseOther].filter(Boolean).join(', ')]);
    if (m.pregnant === 'होय') tags.push(['warn', 'गर्भवती']);
    if (m.lactating === 'होय') tags.push(['warn', 'स्तनदा माता']);
    if (m.disabilityType) tags.push(['warn', 'दिव्यांग: ' + m.disabilityType + (m.disabilityPct ? ' ' + m.disabilityPct + '%' : '') + (m.udid ? ' · UDID ' + m.udid : '')]);
    if (m.hbValue) tags.push([m.hbLow ? 'bad' : 'ok', 'Hb ' + m.hbValue + (m.hbDate ? ' (' + m.hbDate + ')' : '')]);
    else if (m.hbTested && m.hbTested !== 'होय') tags.push(['', 'Hb तपासणी: ' + m.hbTested]);
    if (m.malnutrition === 'होय') tags.push(['bad', 'कुपोषण' + (m.weightKg ? ' · ' + m.weightKg + ' कि.ग्रॅ.' : '')]);
  } else if (m.hasHealth) tags.push(['', 'आरोग्य नोंद आहे (गोपनीय)']);
  if (m.schoolStatus) tags.push([/शाळाबाह्य|सोडली/.test(m.schoolStatus) ? 'bad' : '', m.schoolStatus]);
  if (m.bachatGatName) tags.push(['ok', 'बचत गट: ' + m.bachatGatName]);
  tags.push([m.ayushman === 'होय' ? 'ok' : 'warn', 'आयुष्मान: ' + (m.ayushman || '—')]);
  if (m.age !== null && m.age >= 18) tags.push([m.voterPlace && m.voterPlace !== 'नाही' ? 'ok' : 'warn', 'मतदान कार्ड: ' + (m.voterPlace || '—')]);
  return '<div class="card"' + (active ? '' : ' style="opacity:.65"') + '><div class="row" style="justify-content:space-between"><div><b>' + esc(m.srNo + '. ' + m.name) + '</b> <span class="muted">' +
    esc([m.birthDate || m.birthYear ? ageText(m) : '', m.gender, m.relation].filter(Boolean).join(' · ')) + '</span></div>' + (active ? '' : '<span class="pill bad">' + esc(m.status) + '</span>') + '</div>' +
    '<div class="muted">' + esc([m.education, m.occupation, m.mobile].filter(Boolean).join(' · ')) + '</div><div class="row" style="margin-top:6px">' + tags.map(t => '<span class="pill ' + t[0] + '">' + esc(t[1]) + '</span>').join('') + '</div>' +
    (active ? '<div class="row" style="margin-top:8px"><button class="btn ghost small" data-medit="' + esc(m.id) + '">माहिती बदल</button><button class="btn ghost small" data-mstat="' + esc(m.id) + '">स्थिती / हटवा</button></div>' : '') + '</div>';
}
async function sendReq(type, familyId, memberId, payload, A) {
  const r = await api('request.create', { type: type, familyId: familyId, memberId: memberId, payload: payload });
  toast(r.status === 'मंजूर' ? 'बदल जतन झाला' : 'विनंती ॲडमिनकडे तपासणीला पाठवली');
  return r;
}
function visitModal(f, members, done) {
  const V = { date: today(), purpose: '', topics: [], present: [], workDone: [], notes: '', nextVisit: '' };
  modal('<h2>भेट नोंद</h2><div id="vf">' + '<div class="grid2">' + field('दिनांक', '<input type="date" data-f="date" value="' + V.date + '" max="' + today() + '">') + field('उद्देश', sel('purpose', L.purpose, '')) + '</div>' +
    field('घेतलेले विषय', checks('topics', L.guidance, [])) + field('उपस्थित सदस्य', checks('present', members.filter(m => m.status === 'सक्रिय').map(m => m.name), [])) +
    field('केलेले काम', checks('workDone', L.workDone, [])) + field('टीप', '<textarea data-f="notes" maxlength="800"></textarea>') + field('पुढील भेट', '<input type="date" data-f="nextVisit" min="' + today() + '">') + '</div>' +
    '<div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="vSave">जतन करा</button></div>', (box, close) => {
    bindForm($('#vf', box), V);
    let gps = null; getGPS(8000).then(p => { gps = p; }).catch(() => {});
    $('#vSave', box).onclick = () => busy($('#vSave', box), async () => {
      if (!V.purpose) throw new Error('उद्देश निवडा.');
      await api('visit.add', { familyId: f.id, date: V.date, purpose: V.purpose, topics: V.topics, present: V.present, workDone: V.workDone.join(', '), notes: V.notes, nextVisit: V.nextVisit, gps: gps });
      toast('भेट नोंदवली'); close(); done();
    });
  });
}
function memberForm(o, showHealth, healthLocked) {
  const p = '', f = (k, h) => field(FL[k], h);
  let h = f('name', inp(p + 'name', o.name)) + '<div class="grid2">' + f('gender', sel('gender', L.gender, o.gender)) +
    field('जन्मतारीख / वय', '<div class="row"><input type="date" data-f="birthDate" value="' + esc(o.birthDate || '') + '" max="' + today() + '" style="width:auto"><input data-f="age" inputmode="numeric" placeholder="किंवा वय" value="" style="width:110px"></div>', 'सध्या: ' + esc(o.birthDate || o.birthYear ? ageText(o) : '—')) +
    f('relation', sel('relation', L.relation, o.relation)) + f('education', sel('education', L.education, o.education)) + f('occupation', sel('occupation', L.occupation, o.occupation)) +
    field('मोबाईल', '<input data-f="mobileEditable" inputmode="numeric" maxlength="10" value="' + esc(o.mobileEditable || '') + '" placeholder="' + esc(o.mobileMasked ? 'सध्या ' + o.mobileMasked + ' — बदलायचा असल्यासच लिहा' : '') + '">') +
    f('schoolStatus', sel('schoolStatus', L.school, o.schoolStatus, 'लागू नाही')) + f('bachatGatName', inp('bachatGatName', o.bachatGatName, 'list="gatList2"') + '<datalist id="gatList2">' + (META.settings.bachatGat || []).map(g => '<option value="' + esc(g) + '">').join('') + '</datalist>') +
    f('ayushman', sel('ayushman', L.yn, o.ayushman)) + f('voterPlace', sel('voterPlace', L.voter, o.voterPlace, 'लागू नाही (18 खालील)')) + '</div>';
  if (healthLocked) h += '<label class="chip" style="margin:6px 0 10px"><input type="checkbox" data-f="healthOn" data-rr' + (o.healthOn ? ' checked' : '') + '><span>आरोग्य माहिती अद्ययावत करायची आहे</span></label>' +
    (o.healthOn ? '<p class="muted">आधीची आरोग्य माहिती गोपनीय आहे. येथे भरलेली नवी माहिती मंजुरीनंतर जुनी माहिती बदलेल.</p>' : '');
  if (showHealth || o.healthOn) {
    h += '<h3>आरोग्य</h3>' + field(FL.diseases, checks('diseasesArr', L.disease, o.diseasesArr || [])) + field(FL.diseaseOther, inp('diseaseOther', o.diseaseOther)) +
      '<div class="grid2">' + f('pregnant', sel('pregnant', L.yn, o.pregnant, 'लागू नाही')) + f('lactating', sel('lactating', L.yn, o.lactating, 'लागू नाही')) +
      f('disabilityType', sel('disabilityType', L.disability, o.disabilityType, 'नाही')) + f('disabilityPct', inp('disabilityPct', o.disabilityPct, 'inputmode="numeric"')) + f('udid', sel('udid', L.udid, o.udid, '—')) +
      f('hbTested', sel('hbTested', L.ynk, o.hbTested, '—')) + f('hbValue', inp('hbValue', o.hbValue, 'inputmode="decimal"')) + f('hbDate', '<input type="month" data-f="hbDate" value="' + esc(o.hbDate || '') + '">') +
      f('malnutrition', sel('malnutrition', L.ynk, o.malnutrition, 'लागू नाही')) + f('weightKg', inp('weightKg', o.weightKg, 'inputmode="decimal"')) + f('heightCm', inp('heightCm', o.heightCm, 'inputmode="decimal"')) + '</div>';
  }
  return h;
}
function memberModal(f, m, A, done) {
  const isNew = !m;
  const O = Object.assign({}, m || {});
  if (!isNew) { O.diseasesArr = O.diseases ? O.diseases.split(', ').filter(Boolean) : []; if (A) O.mobileEditable = O.mobile; else { O.mobileMasked = O.mobile; } }
  const lockHealth = !A && !isNew;
  const draw = box => { $('#mf', box).innerHTML = memberForm(O, A || isNew, lockHealth); };
  modal('<h2>' + (isNew ? 'नवीन सदस्य' : 'सदस्य माहिती बदल — ' + esc(m.name)) + '</h2><div id="mf"></div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="mSave">' + (A ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    draw(box);
    bindForm($('#mf', box), O, t => {
      if (t.dataset.f === 'age') { const a = parseInt(t.value, 10); O.birthYear = isNaN(a) ? '' : String(new Date().getFullYear() - a); O.ageApprox = 'होय'; O.birthDate = ''; O._ageSet = true; }
      if (t.dataset.f === 'birthDate') { O.birthYear = O.birthDate ? O.birthDate.slice(0, 4) : ''; O.ageApprox = ''; O._ageSet = true; }
    }, () => draw(box));
    $('#mSave', box).onclick = () => busy($('#mSave', box), async () => {
      const keys = ['name', 'gender', 'relation', 'education', 'occupation', 'schoolStatus', 'bachatGatName', 'ayushman', 'voterPlace'];
      if (A || isNew || O.healthOn) keys.push('diseaseOther', 'pregnant', 'lactating', 'disabilityType', 'disabilityPct', 'udid', 'hbTested', 'hbValue', 'hbDate', 'malnutrition', 'weightKg', 'heightCm');
      const p = {};
      keys.forEach(k => { if (O[k] !== undefined) p[k] = O[k]; });
      if (A || isNew || O.healthOn) p.diseases = O.diseasesArr || [];
      if (O._ageSet || isNew) { p.birthDate = O.birthDate || ''; p.birthYear = O.birthYear || ''; p.ageApprox = O.ageApprox || ''; }
      const mob = String(O.mobileEditable || '').trim();
      if (A ? mob !== (m ? m.mobile : '') : mob) { if (mob && !/^\d{10}$/.test(mob)) throw new Error('मोबाईल १० अंकी असावा.'); p.mobile = mob; }
      if (isNew) { if (!p.name) throw new Error('नाव लिहा.'); if (!p.gender) throw new Error('लिंग निवडा.'); if (!p.birthYear && !p.birthDate) throw new Error('वय किंवा जन्मतारीख लिहा.'); }
      await sendReq(isNew ? 'member.add' : 'member.edit', f.id, isNew ? '' : m.id, p, A);
      close(); done();
    });
  });
}
function statusModal(f, m, A, done) {
  const O = { status: '', statusDate: today(), statusNote: '' };
  modal('<h2>स्थिती बदल — ' + esc(m.name) + '</h2><div id="sf2">' + field('नवीन स्थिती', sel('status', ['स्थलांतरित', 'विवाहानंतर इतरत्र', 'मृत्यू', 'चुकीची नोंद (हटवले)'], '')) +
    field('दिनांक', '<input type="date" data-f="statusDate" value="' + today() + '" max="' + today() + '">') + field('टीप / कारण', inp('statusNote', '')) + '</div>' +
    '<p class="muted">सदस्य कायमचा पुसला जात नाही; इतिहासासाठी स्थितीसह जपला जातो.</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="stSave">' + (A ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    bindForm($('#sf2', box), O);
    $('#stSave', box).onclick = () => busy($('#stSave', box), async () => {
      if (!O.status) throw new Error('स्थिती निवडा.');
      if (O.status === 'चुकीची नोंद (हटवले)') await sendReq('member.delete', f.id, m.id, { reason: O.statusNote }, A);
      else await sendReq('member.status', f.id, m.id, O, A);
      close(); done();
    });
  });
}
function familyModal(f, A, done) {
  const O = Object.assign({}, f, { mobile: A ? f.mobile : '', altMobile: A ? f.altMobile : '', guidanceArr: f.guidance ? f.guidance.split(', ') : [] });
  const ws = () => wardsOf(O.village);
  const draw = box => {
    $('#ff', box).innerHTML = '<div class="grid2">' + field('गाव', sel('village', VILLAGES.map(v => v.name), O.village, 'निवडा', true)) + field('प्रभाग', ws().length ? sel('ward', ws().map(w => w.no), O.ward) : inp('ward', O.ward)) +
      field(FL.wing, inp('wing', O.wing)) + field(FL.houseNo, inp('houseNo', O.houseNo)) + field(FL.propertyNo, inp('propertyNo', O.propertyNo)) + field(FL.addressLine, inp('addressLine', O.addressLine)) +
      field('मोबाईल', inp('mobile', O.mobile, 'inputmode="numeric" maxlength="10"' + (A ? '' : ' placeholder="बदलायचा असल्यासच नवा क्रमांक"'))) + field('पर्यायी मोबाईल', inp('altMobile', O.altMobile, 'inputmode="numeric" maxlength="10"' + (A ? '' : ' placeholder="बदलायचा असल्यासच"'))) +
      field(FL.ration, sel('ration', L.yn, O.ration)) + field(FL.rationPlace, sel('rationPlace', ['वडगाव', 'मावळ', 'इतर'], O.rationPlace, '—')) + field(FL.rationGrain, sel('rationGrain', L.yn, O.rationGrain, '—')) + field(FL.rationOnline, sel('rationOnline', L.ynk, O.rationOnline, '—')) +
      field(FL.waterPurify, sel('waterPurify', L.water, O.waterPurify)) + field(FL.toilet, sel('toilet', L.toilet, O.toilet)) + field(FL.waste, sel('waste', L.waste, O.waste)) + field(FL.waterLogging, sel('waterLogging', L.yn, O.waterLogging)) +
      field(FL.regularCheckup, sel('regularCheckup', L.yn, O.regularCheckup)) + field(FL.mensAware, sel('mensAware', ['होय', 'अंशतः', 'नाही'], O.mensAware, 'लागू नाही')) + '</div>' +
      field(FL.guidance, checks('guidanceArr', L.guidance, O.guidanceArr));
  };
  modal('<h2>कुटुंब माहिती बदल</h2><div id="ff"></div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="fSave">' + (A ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    draw(box);
    bindForm($('#ff', box), O, null, () => { O.ward = ''; draw(box); });
    $('#fSave', box).onclick = () => busy($('#fSave', box), async () => {
      const keys = ['village', 'ward', 'wing', 'houseNo', 'propertyNo', 'addressLine', 'ration', 'rationPlace', 'rationGrain', 'rationOnline', 'waterPurify', 'toilet', 'waste', 'waterLogging', 'regularCheckup', 'mensAware'];
      const p = {};
      keys.forEach(k => { if (String(O[k] || '') !== String(f[k] || '')) p[k] = O[k] || ''; });
      const g = (O.guidanceArr || []).join(', '); if (g !== (f.guidance || '')) p.guidance = O.guidanceArr;
      ['mobile', 'altMobile'].forEach(k => { const v = String(O[k] || '').trim(); if (A ? v !== (f[k] || '') : v) { if (v && !/^\d{10}$/.test(v)) throw new Error('मोबाईल १० अंकी असावा.'); p[k] = v; } });
      if (!Object.keys(p).length) throw new Error('कोणताही बदल केलेला नाही.');
      await sendReq('family.edit', f.id, '', p, A); close(); done();
    });
  });
}
function reasonModal(title, type, fid, mid, A, done) {
  const O = { reason: '' };
  modal('<h2>' + esc(title) + '</h2><div id="rf">' + field('कारण', '<textarea data-f="reason" maxlength="300"></textarea>') + '</div><p class="muted">नोंद कायमची पुसली जात नाही; "हटवलेले" म्हणून इतिहासात राहते.</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="rSave">' + (A ? 'हटवा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    bindForm($('#rf', box), O);
    $('#rSave', box).onclick = () => busy($('#rSave', box), async () => { if (!O.reason.trim()) throw new Error('कारण लिहा.'); await sendReq(type, fid, mid, O, A); close(); done(); });
  });
}
function ownerModal(f, done) {
  const O = { ownerId: f.ownerId };
  modal('<h2>जबाबदार कार्यकर्ता बदला</h2><p class="muted">नवीन कार्यकर्त्याला हे कुटुंब दिसू लागेल; आधीच्याला दिसणार नाही.</p><div id="of">' + field('कार्यकर्ता', '<select data-f="ownerId">' + (META.users || []).map(u => '<option value="' + esc(u.id) + '"' + (u.id === f.ownerId ? ' selected' : '') + '>' + esc(u.name + ' (' + u.role + ')') + '</option>').join('') + '</select>') + '</div>' +
    '<div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="oSave">जतन करा</button></div>', (box, close) => {
    bindForm($('#of', box), O);
    $('#oSave', box).onclick = () => busy($('#oSave', box), async () => { await sendReq('family.owner', f.id, '', O, true); close(); done(); });
  });
}

/* ---------- कामाची आकडेवारी ---------- */
let STP = 'आज';
async function renderStats() {
  const per = { 'आज': today(), 'हा आठवडा': addDays(-6), 'हा महिना': today().slice(0, 8) + '01', 'एकूण': '' };
  view.innerHTML = '<h1>कामाचा आढावा</h1><div class="chips" id="per">' + Object.keys(per).map(k => '<label class="chip"><input type="radio" name="per" value="' + k + '"' + (k === STP ? ' checked' : '') + '><span>' + k + '</span></label>').join('') + '</div>' +
    '<div id="stbox" style="margin-top:12px"><div class="empty">मोजत आहे…</div></div>' +
    '<details class="card soft"><summary><b>काम-गुण कसे ठरतात?</b></summary><p>फक्त कुटुंबांची संख्या मोजली तर मोठी कुटुंबे भरणाऱ्यांचे काम कमी दिसते. म्हणून:</p><ul><li>प्रत्येक कुटुंब: 5 गुण</li><li>प्रत्येक सदस्य: 2 गुण</li><li>प्रत्येक विशेष नोंद (आजार, दिव्यांगत्व, Hb आकडा, गर्भवती, स्तनदा, बालपोषण, शाळा स्थिती, बचत गट): 1 गुण</li><li>प्रत्येक पुढील भेट: 3 गुण</li></ul>' +
    '<p><b>सदस्य/तास</b> = सर्वेक्षणात नोंदलेले सदस्य ÷ फॉर्म भरण्यात गेलेला प्रत्यक्ष वेळ. उदा. 15 कुटुंबे × 3 सदस्य आणि 5 कुटुंबे × 9 सदस्य — दोघांचे 45 सदस्य/तास, म्हणजे काम समान.</p><p class="muted">एका फॉर्मचा वेळ जास्तीत जास्त 120 मिनिटे धरला जातो.</p></details>';
  $$('#per input').forEach(i => { i.onchange = () => { STP = i.value; renderStats(); }; });
  const s = await api('stats', { from: per[STP] });
  const max = Math.max(1, ...s.list.map(x => x.points));
  $('#stbox').innerHTML = '<div class="card scroll"><table><thead><tr><th>कार्यकर्ता</th><th class="n">कुटुंबे</th><th class="n">सदस्य</th><th class="n">काम-गुण</th><th class="n">वेळ (तास)</th><th class="n">सदस्य/तास</th><th class="n">भेटी</th><th class="n">पूर्णता</th><th class="n">परत</th></tr></thead><tbody>' +
    s.list.map(x => '<tr' + (x.id === SES.user.id ? ' style="background:#FFF7EA"' : '') + '><td><b>' + esc(x.name) + '</b><div class="bar" style="margin-top:4px;width:110px"><i style="width:' + Math.round(x.points * 100 / max) + '%"></i></div></td><td class="n">' + x.families + '</td><td class="n">' + x.members +
      '</td><td class="n"><b>' + x.points + '</b></td><td class="n">' + x.hours + '</td><td class="n">' + x.membersPerHour + '</td><td class="n">' + x.visits + '</td><td class="n">' + x.completeness + '%</td><td class="n">' + x.returned + '</td></tr>').join('') +
    '</tbody></table></div>' + (isAdmin() && Object.keys(s.wards).length ? '<h2>प्रभागनिहाय</h2><div class="card scroll"><table><thead><tr><th>गाव — प्रभाग</th><th class="n">कुटुंबे</th><th class="n">सदस्य</th></tr></thead><tbody>' +
      Object.keys(s.wards).sort().map(k => '<tr><td>' + esc(k) + '</td><td class="n">' + s.wards[k].families + '</td><td class="n">' + s.wards[k].members + '</td></tr>').join('') + '</tbody></table></div>' : '');
}

/* ---------- खाते ---------- */
function renderProfile() {
  view.innerHTML = '<h1>खाते</h1><div class="card"><dl class="kv"><dt>नाव</dt><dd>' + esc(SES.user.name) + '</dd><dt>मोबाईल</dt><dd>' + esc(SES.user.mobile) + '</dd><dt>भूमिका</dt><dd>' + esc(SES.user.role) + '</dd></dl></div>' +
    '<div class="card" id="pf"><h3>पिन बदला</h3>' + field('जुना पिन', '<input type="password" inputmode="numeric" maxlength="6" data-f="oldPin">') + field('नवीन पिन', '<input type="password" inputmode="numeric" maxlength="6" data-f="newPin">') +
    '<button class="btn" id="pinGo">पिन बदला</button></div><div class="card"><button class="btn ghost" id="refreshMeta">यादी व नकाशा पुन्हा आणा</button> <button class="btn ghost" id="logout">लॉगआउट</button></div>';
  const O = {}; bindForm($('#pf'), O);
  $('#pinGo').onclick = () => busy($('#pinGo'), async () => { await api('changePin', O); toast('पिन बदलला'); renderProfile(); });
  $('#refreshMeta').onclick = () => busy($('#refreshMeta'), async () => { await loadMeta(true); toast('अद्ययावत झाले'); });
  $('#logout').onclick = async () => { if (store.get('outbox', []).length && !(await ask('काही फॉर्म अजून पाठवायचे बाकी आहेत. तरीही लॉगआउट?', 'लॉगआउट'))) return; try { await api('logout'); } catch (e) { /* */ } SES = null; store.del('session'); location.hash = 'home'; route(); };
}

/* ---------- ॲडमिन: वापरकर्ते ---------- */
async function renderUsers() {
  view.innerHTML = '<h1>वापरकर्ते</h1><div class="card" id="uf"><h3>नवीन वापरकर्ता</h3><div class="grid2">' + field('नाव', '<input data-f="name">') + field('मोबाईल', '<input data-f="mobile" inputmode="numeric" maxlength="10">') +
    field('भूमिका', sel('role', ['कार्यकर्ता', 'ॲडमिन'], 'कार्यकर्ता', undefined)) + field('पिन (४–६ अंक)', '<input data-f="pin" inputmode="numeric" maxlength="6">') + '</div><button class="btn" id="uAdd">जोडा</button></div><div id="ul"><div class="empty">आणत आहे…</div></div>';
  const N = { role: 'कार्यकर्ता' }; bindForm($('#uf'), N);
  $('#uAdd').onclick = () => busy($('#uAdd'), async () => { await api('users.add', N); toast('वापरकर्ता जोडला — मोबाईल व पिन त्यांना कळवा'); await loadMeta(); renderUsers(); });
  const us = await api('users.list');
  $('#ul').innerHTML = us.map(u => '<div class="card"><div class="row" style="justify-content:space-between"><div><b>' + esc(u.name) + '</b> <span class="muted">' + esc(u.mobile + ' · ' + u.role + ' · ' + u.id) + '</span></div><span class="pill ' + (u.status === 'सक्रिय' ? 'ok' : 'bad') + '">' + esc(u.status) + '</span></div>' +
    '<div class="muted">शेवटचे लॉगिन: ' + esc(u.lastLogin || '—') + '</div>' + (u.id === SES.user.id ? '<div class="muted">(हे तुमचे खाते)</div>' : '<div class="row" style="margin-top:8px"><button class="btn ghost small" data-tog="' + u.id + '" data-st="' + esc(u.status) + '">' + (u.status === 'सक्रिय' ? 'बंद करा' : 'सुरू करा') + '</button>' +
    '<button class="btn ghost small" data-pin="' + u.id + '">पिन बदला</button><button class="btn ghost small" data-role="' + u.id + '" data-r="' + esc(u.role) + '">' + (u.role === 'ॲडमिन' ? 'कार्यकर्ता करा' : 'ॲडमिन करा') + '</button><button class="btn ghost small" data-del="' + u.id + '" data-n="' + esc(u.name) + '">हटवा</button></div>') + '</div>').join('');
  const re = async () => { await loadMeta(); renderUsers(); };
  $$('[data-tog]').forEach(b => { b.onclick = () => busy(b, async () => { await api('users.update', { id: b.dataset.tog, status: b.dataset.st === 'सक्रिय' ? 'बंद' : 'सक्रिय' }); re(); }); });
  $$('[data-role]').forEach(b => { b.onclick = () => busy(b, async () => { await api('users.update', { id: b.dataset.role, role: b.dataset.r === 'ॲडमिन' ? 'कार्यकर्ता' : 'ॲडमिन' }); re(); }); });
  $$('[data-pin]').forEach(b => { b.onclick = () => { const O = {}; modal('<h2>नवीन पिन</h2><div id="np">' + field('पिन (४–६ अंक)', '<input data-f="pin" inputmode="numeric" maxlength="6">') + '</div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="npS">जतन</button></div>', (box, close) => {
    bindForm($('#np', box), O); $('#npS', box).onclick = () => busy($('#npS', box), async () => { await api('users.update', { id: b.dataset.pin, pin: O.pin }); toast('पिन बदलला; त्यांना पुन्हा लॉगिन करावे लागेल'); close(); }); }); }; });
  $$('[data-del]').forEach(b => { b.onclick = async () => { if (!(await ask(b.dataset.n + ' यांचे खाते हटवायचे? त्यांनी केलेल्या नोंदी जपल्या जातील.', 'हटवा'))) return; busy(null, async () => { const r = await api('users.delete', { id: b.dataset.del }); toast(r.keptRecords ? 'खाते हटवले; नोंदी जपल्या' : 'खाते हटवले'); re(); }); }; });
}

/* ---------- ॲडमिन: मंजुरी ---------- */
let APS = 'प्रलंबित';
async function renderApprovals() {
  view.innerHTML = '<h1>बदल विनंत्या</h1><div class="chips" id="aps">' + ['प्रलंबित', 'मंजूर', 'नाकारले', 'सर्व'].map(k => '<label class="chip"><input type="radio" name="aps" value="' + k + '"' + (k === APS ? ' checked' : '') + '><span>' + k + '</span></label>').join('') + '</div><div id="al" style="margin-top:12px"><div class="empty">आणत आहे…</div></div>';
  $$('#aps input').forEach(i => { i.onchange = () => { APS = i.value; renderApprovals(); }; });
  const list = await api('requests.list', { status: APS });
  const val = (k, v) => { if (Array.isArray(v)) return v.join(', '); return v === undefined || v === null || v === '' ? '—' : String(v); };
  $('#al').innerHTML = list.length ? list.map(r => {
    const keys = Object.keys(r.payload);
    return '<div class="card"><div class="row" style="justify-content:space-between"><b>' + esc(r.typeName) + '</b><span class="pill ' + (r.status === 'मंजूर' ? 'ok' : r.status === 'नाकारले' ? 'bad' : 'warn') + '">' + esc(r.status) + '</span></div>' +
      '<div class="muted"><a href="#family-' + esc(r.familyId) + '">' + esc(r.familyId + ' · ' + r.headName) + '</a>' + (r.memberName ? ' · सदस्य: ' + esc(r.memberName) : '') + ' · ' + esc(r.requestedByName + ' · ' + r.requested) + '</div>' +
      (keys.length ? '<div class="scroll"><table class="diff" style="margin-top:8px"><thead><tr><th>माहिती</th><th>आधी</th><th>नवी</th></tr></thead><tbody>' +
        keys.map(k => '<tr><td>' + esc(FL[k] || k) + '</td><td>' + esc(val(k, r.status === 'प्रलंबित' ? r.current[k] : r.before[k])) + '</td><td>' + esc(val(k, r.payload[k])) + '</td></tr>').join('') + '</tbody></table></div>' : '') +
      (r.status === 'प्रलंबित' ? '<div class="row" style="margin-top:10px"><input placeholder="टीप (ऐच्छिक)" data-note="' + r.id + '" style="flex:1;min-width:160px"><button class="btn" data-ok="' + r.id + '">मंजूर</button><button class="btn ghost" data-no="' + r.id + '">नाकारा</button></div>'
        : '<div class="muted">' + esc((r.decidedBy || '') + ' · ' + (r.decided || '') + (r.note ? ' · ' + r.note : '')) + '</div>') + '</div>';
  }).join('') : '<div class="empty">काहीही नाही.</div>';
  const decide = (id, ok, b) => busy(b, async () => { await api('requests.decide', { id: id, approve: ok, note: ($('[data-note="' + id + '"]') || {}).value || '' }); toast(ok ? 'मंजूर केले' : 'नाकारले'); renderApprovals(); });
  $$('[data-ok]').forEach(b => { b.onclick = () => decide(b.dataset.ok, true, b); });
  $$('[data-no]').forEach(b => { b.onclick = () => decide(b.dataset.no, false, b); });
}

/* ---------- ॲडमिन: प्रभाग नकाशा ---------- */
const DEV = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };
function parseKml(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  const pms = Array.from(doc.getElementsByTagName('Placemark'));
  const out = [];
  const coords = el => (el.textContent || '').trim().split(/\s+/).map(t => t.split(',').map(Number)).filter(c => c.length >= 2 && isFinite(c[0]) && isFinite(c[1])).map(c => [+c[0].toFixed(6), +c[1].toFixed(6)]);
  pms.forEach((pm, i) => {
    const nameEl = pm.getElementsByTagName('name')[0];
    let name = nameEl ? nameEl.textContent.trim() : '';
    const ext = Array.from(pm.getElementsByTagName('SimpleData')).concat(Array.from(pm.getElementsByTagName('Data'))).map(d => (d.getAttribute('name') || '') + ':' + d.textContent.trim()).join(' ');
    const rings = [];
    Array.from(pm.getElementsByTagName('Polygon')).forEach(pg => { Array.from(pg.getElementsByTagName('coordinates')).forEach(c => { const r = coords(c); if (r.length >= 4) rings.push(r); }); });
    if (!rings.length) return;
    const src = (name + ' ' + ext).replace(/[०-९]/g, d => DEV[d]);
    const num = (src.match(/(?:ward|प्रभाग|वार्ड|वॉर्ड|no|क्र)[^0-9]{0,6}(\d{1,3})/i) || src.match(/(\d{1,3})/) || [])[1] || '';
    const village = /कातवी|katvi/i.test(src) ? 'कातवी' : /वडगाव|vadgaon|wadgaon/i.test(src) ? 'वडगाव' : '';
    out.push({ use: true, name: name || ('सीमा ' + (i + 1)), no: num, village: village, rings: rings, pts: rings.reduce((a, r) => a + r.length, 0) });
  });
  return out;
}
async function renderWards() {
  const cur = GEO && GEO.features ? GEO.features : [];
  view.innerHTML = '<h1>प्रभाग नकाशा</h1><div class="card soft"><p>वडगाव व कातवीच्या प्रभाग सीमांची <b>KMZ किंवा KML</b> फाईल निवडा. प्रत्येक सीमेसाठी गाव व प्रभाग क्रमांक तपासा आणि जतन करा. त्यानंतर "घरी जाऊन" भरलेल्या फॉर्ममध्ये प्रभाग GPS वरून आपोआप येईल.</p>' +
    '<input type="file" id="kmz" accept=".kmz,.kml"><div id="kres"></div></div>' +
    '<div class="card"><h3>सध्याचा नकाशा</h3><p>' + (cur.length ? cur.length + ' प्रभाग सीमा · आवृत्ती ' + esc(GEO.version) : 'अजून नकाशा अपलोड केलेला नाही.') + '</p>' +
    (cur.length ? '<div class="chips">' + cur.map(f => '<span class="pill">' + esc(f.village + ' ' + f.no) + '</span>').join('') + '</div>' : '') +
    '<button class="btn gold" id="testLoc" style="margin-top:12px">माझे लोकेशन कोणत्या प्रभागात? (चाचणी)</button><div id="testRes" style="margin-top:8px"></div></div>';
  $('#testLoc').onclick = () => busy($('#testLoc'), async () => {
    const p = await getGPS(20000, q => { $('#testRes').textContent = 'अचूकता ±' + q.acc + ' मी…'; });
    const w = findWard(p.lat, p.lng);
    $('#testRes').innerHTML = '<b>' + esc(p.lat + ', ' + p.lng) + '</b> (±' + p.acc + ' मी.)<br>' + (w ? '<span class="pill ok">' + esc(w.village + ' — प्रभाग ' + w.no) + '</span>' : '<span class="pill warn">कोणत्याही प्रभाग सीमेत नाही</span>');
  });
  $('#kmz').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const box = $('#kres'); box.innerHTML = '<div class="empty">फाईल वाचत आहे…</div>';
    try {
      let text;
      if (/\.kmz$/i.test(file.name)) {
        if (!window.JSZip) throw new Error('KMZ वाचणारे साधन लोड झाले नाही; नेटवर्क तपासा.');
        const zip = await JSZip.loadAsync(file);
        const k = Object.keys(zip.files).find(n => /\.kml$/i.test(n));
        if (!k) throw new Error('KMZ मध्ये KML फाईल सापडली नाही.');
        text = await zip.files[k].async('string');
      } else text = await file.text();
      const F = parseKml(text);
      if (!F.length) throw new Error('या फाईलमध्ये बहुभुज (Polygon) सीमा सापडल्या नाहीत. प्रभाग सीमा रेषांऐवजी बंद आकार (Polygon) म्हणून असाव्यात.');
      box.innerHTML = '<p>' + F.length + ' सीमा सापडल्या. तपासा:</p><div class="scroll"><table><thead><tr><th>घ्या</th><th>नकाशातील नाव</th><th>गाव</th><th>प्रभाग क्र.</th><th class="n">बिंदू</th></tr></thead><tbody>' +
        F.map((f, i) => '<tr><td><input type="checkbox" data-i="' + i + '" data-k="use" checked style="width:22px;min-height:22px"></td><td>' + esc(f.name) + '</td><td><select data-i="' + i + '" data-k="village" style="min-width:110px">' + opts(VILLAGES.map(v => v.name), f.village, 'निवडा') + '</select></td>' +
          '<td><input data-i="' + i + '" data-k="no" value="' + esc(f.no) + '" style="width:80px"></td><td class="n">' + f.pts + '</td></tr>').join('') + '</tbody></table></div>' +
        '<p class="muted">आधीचा नकाशा पूर्णपणे या नकाशाने बदलला जाईल.</p><button class="btn" id="kSave">नकाशा जतन करा</button>';
      $$('[data-i]', box).forEach(el => { el.onchange = () => { const f = F[Number(el.dataset.i)]; f[el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value.trim(); }; el.oninput = el.onchange; });
      $('#kSave').onclick = () => busy($('#kSave'), async () => {
        const use = F.filter(f => f.use);
        const bad = use.find(f => !f.village || !f.no);
        if (bad) throw new Error('"' + bad.name + '" साठी गाव व प्रभाग क्रमांक भरा.');
        await api('wards.save', { features: use.map(f => ({ village: f.village, no: f.no, name: f.name, rings: f.rings })) });
        await loadMeta(true); toast('प्रभाग नकाशा जतन झाला'); renderWards();
      });
    } catch (err) { box.innerHTML = '<p class="pill bad">' + esc(err.message) + '</p>'; }
  };
}

/* ---------- ॲडमिन: सेटिंग्ज ---------- */
function renderSettings() {
  const st = META.settings;
  view.innerHTML = '<h1>सेटिंग्ज</h1><div class="card"><h3>बचत गटांची यादी</h3><p class="muted">एका ओळीत एक गट. सर्वेक्षणात महिलांचा गट या यादीतून निवडता येतो (नाव पुन्हा टाईप करावे लागत नाही).</p><textarea id="sgat" style="min-height:200px">' + esc((st.bachatGat || []).join('\n')) + '</textarea></div>' +
    '<div class="card"><h3>प्रभागांची यादी</h3><p class="muted">एका ओळीत: गाव | प्रभाग क्र. | नाव (ऐच्छिक). उदा. <code>वडगाव | 1 | पोटोबा मंदिर परिसर</code>. नकाशा अपलोड केल्यावर ही यादी आपोआप भरते.</p><textarea id="sward" style="min-height:200px">' + esc((st.wards || []).map(w => w.village + ' | ' + w.no + (w.name ? ' | ' + w.name : '')).join('\n')) + '</textarea></div>' +
    '<button class="btn" id="sSave">जतन करा</button>';
  $('#sSave').onclick = () => busy($('#sSave'), async () => {
    const gats = $('#sgat').value.split('\n').map(s => s.trim()).filter(Boolean);
    const wards = $('#sward').value.split('\n').map(l => l.split('|').map(s => s.trim())).filter(a => a[0] && a[1]).map(a => ({ village: a[0], no: a[1].replace(/[०-९]/g, d => DEV[d]), name: a[2] || '' }));
    const badV = wards.find(w => !VILLAGES.some(v => v.name === w.village));
    if (badV) throw new Error('"' + badV.village + '" हे गाव ओळखले नाही. वडगाव किंवा कातवी लिहा.');
    await api('settings.save', { bachatGat: gats, wards: wards });
    await loadMeta(); toast('सेटिंग्ज जतन झाल्या');
  });
}

route();
if (SES) flushOutbox(true);
})();
