'use strict';
/* मोरया महिला प्रतिष्ठान, मावळ — कुटुंब सर्वेक्षण प्रणाली (ॲप पान, आवृत्ती २) */
(function () {
const API = window.MMPKS_API || '';
const VILLAGES = [{ name: 'वडगाव', pin: '412106' }, { name: 'कातवी', pin: '410507' }];
const KATVI_WARD = '2';
const L = {
  gender: ['स्त्री', 'पुरुष', 'इतर'],
  relation: ['पती', 'पत्नी', 'मुलगा', 'मुलगी', 'सून', 'जावई', 'नातू', 'नात', 'वडील', 'आई', 'सासरे', 'सासू', 'भाऊ', 'बहीण', 'भावजय', 'इतर नातेवाईक'],
  education: ['लागू नाही (लहान बालक)', 'अंगणवाडी / बालवाडी', 'निरक्षर', 'साक्षर', 'प्राथमिक (1–4)', 'उच्च प्राथमिक (5–7)', 'माध्यमिक (8–10)', 'उच्च माध्यमिक (11–12)', 'आयटीआय / पदविका', 'पदवी', 'पदव्युत्तर'],
  occupation: ['लागू नाही', 'विद्यार्थी', 'गृहिणी', 'शेती', 'शेतमजूर', 'मजुरी', 'नोकरी (खाजगी)', 'नोकरी (शासकीय)', 'व्यवसाय', 'स्वयंरोजगार', 'सेवानिवृत्त', 'बेरोजगार', 'इतर'],
  blood: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'माहिती नाही', 'इतर'],
  disease: ['मधुमेह', 'रक्तदाब', 'हृदयरोग', 'दमा', 'थायरॉईड', 'मूत्रपिंड विकार', 'कर्करोग', 'क्षयरोग'],
  disability: ['अंधत्व', 'अल्पदृष्टी', 'कर्णबधिरता', 'वाचा व भाषा दोष', 'अस्थिव्यंग / चलनवलन', 'बौद्धिक अक्षमता', 'मानसिक आजार', 'स्वमग्नता (ऑटिझम)', 'मेंदूचा पक्षाघात', 'बहुविकलांगता', 'इतर'],
  udid: ['होय', 'नाही', 'अर्ज केला'],
  waste: ['नगरपंचायत घंटागाडी', 'खड्डा / कंपोस्ट (निचरा)', 'उघड्यावर', 'इतर'],
  voter: ['वडगाव', 'मावळ', 'इतर', 'नाही'],
  yn: ['होय', 'नाही'], ynk: ['होय', 'नाही', 'माहिती नाही'],
  guidance: ['माता व बाल आरोग्य', 'किशोरवयीन मुला-मुलींचे आरोग्य', 'महिलांचे आरोग्य व हिमोग्लोबिन', 'संतुलित आहार व पोषण', 'वैयक्तिक स्वच्छता', 'हात धुण्याची योग्य पद्धत',
    'मासिक पाळी व्यवस्थापन', 'मधुमेह व रक्तदाब प्रतिबंध', 'मानसिक आरोग्य व ताणतणाव व्यवस्थापन', 'महिला सक्षमीकरण', 'बचत गट व आर्थिक साक्षरता', 'शासकीय योजनांची माहिती', 'शासकीय योजना नोंदणी व जनजागृती'],
  purpose: ['सर्वेक्षण अद्ययावत', 'आरोग्य जनजागृती', 'शासकीय योजना', 'बचत गट', 'पाठपुरावा', 'इतर'],
  workDone: ['आयुष्मान कार्ड अर्ज', 'मतदार नोंदणी अर्ज', 'रेशनकार्ड अर्ज / दुरुस्ती', 'आरोग्य शिबिर संदर्भ', 'बचत गट नोंदणी', 'माहितीपत्रक दिले'],
  access: ['फक्त फॉर्म भरणे', 'स्वतःची माहिती — मर्यादित', 'स्वतःची माहिती — पूर्ण', 'निवडलेल्या व्यक्तींची माहिती — मर्यादित', 'निवडलेल्या व्यक्तींची माहिती — पूर्ण'],
  validity: [['अमर्यादित', 0], ['1 दिवस', 1], ['7 दिवस', 7], ['15 दिवस', 15], ['30 दिवस', 30], ['1 महिना', 'm1'], ['3 महिने', 'm3'], ['6 महिने', 'm6'], ['1 वर्ष', 'm12'], ['दिनांक निवडा', 'date']]
};
const FIELDS = [
  ['house', 'घर / फ्लॅट / मालमत्ता क्र.', true], ['building', 'इमारत / सोसायटी / चाळ', false], ['area', 'परिसर', true],
  ['birth', 'जन्म दिनांक / वय', true], ['relation', 'प्रमुखाशी नाते', true], ['education', 'शिक्षण', false], ['occupation', 'व्यवसाय', false],
  ['mobile', 'मोबाईल (कुटुंब प्रमुख)', true], ['bloodGroup', 'रक्त गट', false], ['altMobile', 'पर्यायी मोबाईल', false],
  ['disease', 'दीर्घकालीन आजार', true], ['pregnant', 'गर्भवती महिला', true], ['lactating', 'स्तनदा माता', false], ['disability', 'दिव्यांगत्व', true],
  ['hb', 'हिमोग्लोबिन (Hb)', false], ['malnutrition', 'बालकांचे कुपोषण (0–6)', false], ['bachatGat', 'बचत गट', true], ['ration', 'रेशनकार्ड', true],
  ['ayushman', 'आयुष्मान / आरोग्य कार्ड', true], ['voter', 'मतदान कार्ड', true], ['waste', 'कचरा विल्हेवाट', false],
  ['guidance', 'मार्गदर्शन विषय', false], ['visitNote', 'भेटीची टीप', false], ['nextVisit', 'पुढील भेट', false]];
const FL = {
  name: 'नाव', birthDate: 'जन्म दिनांक', birthYear: 'जन्मवर्ष', ageApprox: 'वय अंदाजे', gender: 'लिंग', relation: 'नाते', education: 'शिक्षण', occupation: 'व्यवसाय', mobile: 'मोबाईल',
  bloodGroup: 'रक्त गट', diseases: 'दीर्घकालीन आजार', diseaseOther: 'इतर आजार', pregnant: 'गर्भवती', lactating: 'स्तनदा माता', disabilityType: 'दिव्यांगत्व प्रकार', disabilityPct: 'दिव्यांगत्व %', udid: 'UDID कार्ड',
  hbTested: 'Hb तपासणी', hbValue: 'Hb (g/dL)', hbDate: 'Hb तपासणी महिना', malnutrition: 'कुपोषण', weightKg: 'वजन', heightCm: 'उंची', schoolStatus: 'शाळा स्थिती',
  bachatGat: 'बचत गट सदस्य', bachatGatName: 'बचत गटाचे नाव', ayushman: 'आयुष्मान / आरोग्य कार्ड', voterPlace: 'मतदान कार्ड', status: 'स्थिती', statusDate: 'स्थिती दिनांक', statusNote: 'टीप',
  village: 'गाव', pin: 'पिन कोड', ward: 'प्रभाग', placeName: 'इमारत / सोसायटी / चाळ', area: 'परिसर', houseNo: 'घर / फ्लॅट / मालमत्ता क्र.', addressLine: 'पत्त्याची इतर ओळख', altMobile: 'पर्यायी मोबाईल',
  waste: 'कचरा विल्हेवाट', ration: 'रेशनकार्ड', rationPlace: 'रेशनकार्ड ठिकाण', rationGrain: 'धान्य मिळते', rationOnline: 'रेशनकार्ड ऑनलाईन', guidance: 'मार्गदर्शन विषय',
  reason: 'कारण', ownerId: 'कार्यकर्ता क्र.', ownerName: 'जबाबदार कार्यकर्ता'
};
const HEALTH = ['bloodGroup', 'diseases', 'diseaseOther', 'pregnant', 'lactating', 'disabilityType', 'disabilityPct', 'udid', 'hbTested', 'hbValue', 'hbDate', 'malnutrition', 'weightKg', 'heightCm'];
const ICON = {
  call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
  fam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c0-2 1.3-4.5 4-4.5s3 2 3 4.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
};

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
const addMonths = n => { const d = new Date(); d.setMonth(d.getMonth() + n); return ymd(d); };
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const digits = s => String(s).replace(/[०-९]/g, c => String('०१२३४५६७८९'.indexOf(c)));
const MONTHS = ['जाने.', 'फेब्रु.', 'मार्च', 'एप्रि.', 'मे', 'जून', 'जुलै', 'ऑग.', 'सप्टें.', 'ऑक्टो.', 'नोव्हें.', 'डिसें.'];
const niceDate = s => { if (!s) return ''; const p = s.slice(0, 10).split('-'); return p.length === 3 ? Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0] : s; };

let SES = store.get('session', null);
let META = store.get('meta', null);
let GEO = store.get('geo', null);
let CZ = null;
const isAdmin = () => !!(SES && SES.user && SES.user.role === 'ॲडमिन');
const me = () => (META && META.me) || (SES && SES.user) || {};
const accessOf = () => isAdmin() ? 'all' : (me().access || 'स्वतःची माहिती — मर्यादित');
const canView = () => isAdmin() || accessOf() !== 'फक्त फॉर्म भरणे';
const isFull = () => isAdmin() || /पूर्ण/.test(accessOf());
const settings = () => (CZ ? CZ.meta.settings : (META && META.settings)) || { bachatGat: [], wards: [], fields: {} };
const placesAll = () => (CZ ? CZ.meta.places : (META && META.places)) || [];
function F(k) {
  const def = FIELDS.find(x => x[0] === k), s = (settings().fields || {})[k];
  return s ? { show: s.show !== false, req: s.show !== false && !!s.req } : { show: true, req: def ? def[2] : false };
}
const star = k => (F(k).req ? ' <em>*</em>' : '');

function toast(msg, err) {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast' + (err ? ' err' : '');
  t.setAttribute('role', 'status');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), err ? 5000 : 2800);
}

async function api(action, data, opt) {
  if (!API || /^PASTE/.test(API)) throw new Error('config.js मध्ये सर्वरची लिंक टाकलेली नाही.');
  if (navigator.onLine === false) { const er = new Error('इंटरनेट उपलब्ध नाही.'); er.net = true; throw er; }
  const ctl = window.AbortController ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), (opt && opt.timeout) || 30000) : null;
  let res;
  try {
    res = await fetch(API, { method: 'POST', body: JSON.stringify({ action: action, token: opt && opt.noAuth ? '' : (SES && SES.token), data: data || {} }), signal: ctl ? ctl.signal : undefined });
  } catch (e) { const er = new Error('इंटरनेट कमकुवत आहे किंवा उपलब्ध नाही. थोड्या वेळाने आपोआप पुन्हा प्रयत्न होईल.'); er.net = true; throw er; } finally { if (timer) clearTimeout(timer); }
  let j;
  try { j = await res.json(); } catch (e) { const er = new Error('सर्वरकडून उत्तर मिळाले नाही.'); er.net = true; throw er; }
  if (!j.ok) {
    if (j.auth && !CZ) { SES = null; store.del('session'); setTimeout(route, 50); }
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
  return close;
}
function ask(msg, okText) {
  return new Promise(res => {
    let done = false;
    const fin = v => { if (!done) { done = true; res(v); } };
    modal('<p style="font-size:17px">' + esc(msg) + '</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="askOk">' + esc(okText || 'होय') + '</button></div>',
      (box, close) => { $('#askOk', box).onclick = () => { close(); fin(true); }; box.parentNode.addEventListener('click', e => { if (e.target === box.parentNode || e.target.closest('[data-close]')) fin(false); }); });
  });
}
async function busy(btn, fn) {
  const t = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.textContent = 'थांबा…'; }
  try { return await fn(); } catch (e) { toast(e.message, true); return undefined; } finally { if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = t; } }
}
function setH(sel, html) { const e = $(sel); if (e) e.innerHTML = html; }
function show(html) { view.innerHTML = '<div class="view">' + html + '</div>'; }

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
let rid = 0;
function radios(p, list, v, rr) {
  const n = 'r' + (++rid);
  return '<div class="chips" role="radiogroup">' + list.map(o => '<label class="chip"><input type="radio" name="' + n + '" data-f="' + p + '" value="' + esc(o) + '"' + (o === v ? ' checked' : '') + (rr === false ? '' : ' data-rr') + '><span>' + esc(o) + '</span></label>').join('') + '</div>';
}
function checks(p, list, arr, rr, sug) {
  arr = arr || [];
  return '<div class="chips">' + list.map(o => '<label class="chip' + (sug && sug.indexOf(o) >= 0 ? ' sug' : '') + '"><input type="checkbox" data-arr="' + p + '" value="' + esc(o) + '"' + (arr.indexOf(o) >= 0 ? ' checked' : '') + (rr ? ' data-rr' : '') + '><span>' + esc(o) + '</span></label>').join('') + '</div>';
}
function field(label, html, note) { return '<div class="f"><span class="fl">' + label + '</span>' + html + (note ? '<small class="tiny">' + note + '</small>' : '') + '</div>'; }
function bindForm(root, obj, onChange, rerender) {
  const upd = (t, isChange) => {
    if (t.dataset.arr) {
      let a = getP(obj, t.dataset.arr); if (!Array.isArray(a)) a = [];
      a = a.filter(x => x !== t.value); if (t.checked) a.push(t.value);
      setP(obj, t.dataset.arr, a);
    } else if (t.dataset.f) {
      if (t.type === 'radio') { if (!t.checked) return; setP(obj, t.dataset.f, t.value); }
      else if (t.type === 'checkbox') setP(obj, t.dataset.f, t.checked);
      else {
        if (t.tagName !== 'SELECT' && t.type !== 'date' && t.type !== 'month' && /[०-९]/.test(t.value)) { const pos = t.selectionStart; t.value = digits(t.value); try { t.setSelectionRange(pos, pos); } catch (e) { /* */ } }
        setP(obj, t.dataset.f, t.value);
      }
    } else return;
    if (onChange) onChange(t, isChange);
    if (isChange && t.hasAttribute('data-rr') && rerender) rerender(t);
  };
  root.addEventListener('input', e => { if (e.target.type !== 'radio' && e.target.type !== 'checkbox') upd(e.target, false); });
  root.addEventListener('change', e => upd(e.target, true));
}
/* टाईप करताना यादीतून सुचवणे; नसल्यास नवीन नाव तसेच ठेवले जाते */
function suggest(input, getList, onPick, newNote) {
  const box = input.parentNode;
  let list = null;
  const close = () => { if (list) { list.remove(); list = null; } };
  const open = () => {
    close();
    const q = input.value.trim().toLowerCase();
    const all = getList();
    const items = (q ? all.filter(x => x.toLowerCase().indexOf(q) >= 0) : all).slice(0, 6);
    const exact = all.some(x => x.toLowerCase() === q);
    if (!items.length && !q) return;
    list = document.createElement('div');
    list.className = 'sugg';
    list.innerHTML = items.map(x => '<button type="button" data-v="' + esc(x) + '">' + esc(x) + '</button>').join('') +
      (q && !exact ? '<button type="button" class="new" data-v="' + esc(input.value.trim()) + '">+ "' + esc(input.value.trim()) + '" ' + esc(newNote || '— नवीन नाव आपोआप जोडले जाईल') + '</button>' : '');
    box.appendChild(list);
    $$('button', list).forEach(b => b.addEventListener('mousedown', e => { e.preventDefault(); input.value = b.dataset.v; onPick(b.dataset.v); close(); }));
  };
  input.setAttribute('autocomplete', 'off');
  input.addEventListener('focus', open);
  input.addEventListener('input', open);
  input.addEventListener('blur', () => setTimeout(close, 120));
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
  const a = ageOf(m); if (a === null) return '';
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

/* ---------- लोकेशन (पार्श्वभूमीत) व प्रभाग ---------- */
const LOC = { fix: null, err: null, watching: false, id: null, listeners: [] };
function startLocation() {
  if (LOC.watching || !navigator.geolocation) return;
  LOC.watching = true;
  const stop = () => { if (LOC.id !== null) navigator.geolocation.clearWatch(LOC.id); LOC.id = null; LOC.watching = false; };
  LOC.id = navigator.geolocation.watchPosition(p => {
    const c = { lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), acc: Math.round(p.coords.accuracy), time: nowStr(), at: Date.now() };
    if (!LOC.fix || c.acc <= LOC.fix.acc || Date.now() - LOC.fix.at > 120000) { LOC.fix = c; LOC.err = null; LOC.listeners.forEach(f => f(c)); }
    if (c.acc <= 20) setTimeout(stop, 4000);
  }, e => { LOC.err = e; if (e.code === 1) stop(); }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 60000 });
  setTimeout(stop, 90000);
}
function onLocation(fn) { LOC.listeners.push(fn); if (LOC.fix) fn(LOC.fix); }
function freshFix() { return LOC.fix && Date.now() - LOC.fix.at < 10 * 60000 ? LOC.fix : null; }
async function permState() {
  try { const p = await navigator.permissions.query({ name: 'geolocation' }); return p.state; } catch (e) { return 'unknown'; }
}
/* फॉर्म जमा करण्यापूर्वी अचूक लोकेशन आवश्यक */
async function ensureLocation() {
  const precise = f => f && f.acc <= 1500;
  if (precise(freshFix())) return freshFix();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tryNow = async () => {
    if (!LOC.watching) startLocation();
    for (let i = 0; i < 24; i++) { if (precise(freshFix())) return freshFix(); if (LOC.err && LOC.err.code === 1) break; await wait(500); }
    return null;
  };
  let got = await tryNow();
  while (!got) {
    const st = await permState();
    const approx = LOC.fix && !precise(LOC.fix);
    const msg = !navigator.geolocation ? 'या ब्राउझरमध्ये लोकेशन सुविधा नाही. Chrome वापरा.'
      : st === 'denied' || (LOC.err && LOC.err.code === 1) ? 'फॉर्म जमा करण्यासाठी लोकेशनची परवानगी आवश्यक आहे. ब्राउझरच्या पत्त्याच्या पट्टीतील 🔒 चिन्ह → परवानग्या (Permissions) → लोकेशन → Allow करा. नंतर "पुन्हा तपासा" दाबा.'
      : approx ? 'फोनचे "अचूक लोकेशन" (Precise location) बंद आहे. फोनच्या सेटिंगमध्ये Location → Chrome → "Use precise location" सुरू करा आणि "पुन्हा तपासा" दाबा.'
      : 'लोकेशन मिळाले नाही. फोनचे लोकेशन (GPS) सुरू करा आणि "पुन्हा तपासा" दाबा.';
    const again = await new Promise(res => modal('<h2>अचूक लोकेशन आवश्यक</h2><p>' + esc(msg) + '</p><p class="tiny">फॉर्ममधील माहिती सुरक्षित आहे; लोकेशन मिळाल्यावर फॉर्म जमा होईल.</p>' +
      '<div class="acts"><button class="btn ghost" data-close id="lcNo">नंतर</button><button class="btn" id="lcYes">पुन्हा तपासा</button></div>', (box, close) => {
      $('#lcYes', box).onclick = () => { close(); res(true); };
      box.parentNode.addEventListener('click', e => { if (e.target === box.parentNode || e.target.closest('[data-close]')) res(false); });
    }));
    if (!again) throw new Error('लोकेशनशिवाय फॉर्म जमा होत नाही. माहिती जतन आहे.');
    LOC.err = null;
    got = await tryNow();
  }
  return got;
}
function pip(x, y, ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
  }
  return c;
}
function geo() {
  const g = CZ && CZ.meta.geo && CZ.meta.geo.features && CZ.meta.geo.features.length ? CZ.meta.geo : (GEO && GEO.features && GEO.features.length ? GEO : window.MMPKS_WARDS);
  return g || { features: [] };
}
function findWard(lat, lng) {
  const fs = geo().features.slice().sort((a, b) => (a.village === 'कातवी' ? -1 : 0) - (b.village === 'कातवी' ? -1 : 0));
  for (const f of fs) {
    let inside = false;
    f.rings.forEach(r => { if (pip(lng, lat, r)) inside = !inside; });
    if (inside) return f;
  }
  return null;
}
function wardNos() {
  const s = settings().wards || [];
  const set = s.length ? s.map(w => String(w.no)) : geo().features.map(f => String(f.no));
  const u = Array.from(new Set(set.length ? set : Array.from({ length: 17 }, (_, i) => String(i + 1))));
  return u.sort((a, b) => Number(a) - Number(b));
}
const pinOf = v => (VILLAGES.find(x => x.name === v) || {}).pin || '';

async function loadMeta(force) {
  try {
    META = await api('meta');
    store.set('meta', META);
    if (META.me) { SES.user = Object.assign(SES.user, META.me); store.set('session', SES); }
    const v = META.settings.wardVersion;
    if (v && (force || !GEO || GEO.version !== v)) { GEO = await api('wardGeo'); store.set('geo', GEO); }
    if (!v) { GEO = null; store.del('geo'); }
  } catch (e) { if (!META) throw e; }
  return META;
}

/* ---------- जोडणी स्थिती व पाठवायचे बाकी फॉर्म ---------- */
function outbox() { return store.get('outbox', []); }
function syncUI() {
  const n = outbox().length, on = navigator.onLine !== false;
  const el = $('#sync'); if (!el) return;
  el.classList.toggle('off', !on);
  $('#syncTxt').textContent = (on ? 'ऑनलाइन' : 'ऑफलाइन') + (n ? ' · ' + n + ' बाकी' : '');
}
let flushing = false;
async function flushOutbox(loud) {
  const ob = outbox();
  if (!ob.length || flushing || navigator.onLine === false) { syncUI(); return; }
  flushing = true;
  const left = [];
  let sent = 0;
  for (const it of ob) {
    try {
      if (it.kind === 'citizen') await api('citizen.submit', { token: it.token, payload: it.payload }, { noAuth: true });
      else if (SES) await api('family.create', it.payload);
      else { left.push(it); continue; }
      sent++;
    } catch (e) {
      if (e.net) left.push(it);
      else { it.error = e.message; if (/आधीच जमा/.test(e.message)) continue; left.push(it); if (loud) toast(it.head + ': ' + e.message, true); }
    }
  }
  store.set('outbox', left);
  flushing = false;
  syncUI();
  if (sent) toast(sent + ' फॉर्म सर्वरवर पाठवले');
}
window.addEventListener('online', () => { syncUI(); flushOutbox(); });
window.addEventListener('offline', syncUI);
setInterval(() => { if (outbox().length) flushOutbox(); }, 20000);

/* ---------- मार्ग ---------- */
window.addEventListener('hashchange', route);
$('#btnProfile').onclick = () => { location.hash = 'profile'; };
function navItems() {
  const items = [['home', 'मुख्य', ICON.home], ['new', 'नवीन', ICON.plus]];
  if (canView()) items.push(['families', 'कुटुंबे', ICON.fam], ['search', 'शोध', ICON.search]);
  else items.push(['links', 'लिंक', ICON.link]);
  items.push(['stats', 'काम', ICON.chart]);
  return items;
}
function hideSplash() { const s = $('#splash'); if (s) { s.style.opacity = '0'; setTimeout(() => s.remove(), 350); } }

async function route() {
  const qs = new URLSearchParams(location.search);
  if (qs.get('c')) return citizenMode(qs.get('c'));
  const h = (location.hash || '#home').slice(1);
  if (!SES) { $('#top').classList.add('hide'); $('#nav').classList.add('hide'); hideSplash(); return renderLogin(); }
  $('#top').classList.remove('hide');
  $('#who').textContent = SES.user.name + ' · ' + (isAdmin() ? 'ॲडमिन' : 'कार्यकर्ता');
  syncUI();
  const nav = $('#nav');
  nav.innerHTML = navItems().map(i => '<a href="#' + i[0] + '" data-r="' + i[0] + '">' + i[2] + i[1] + '</a>').join('');
  nav.classList.toggle('hide', h === 'new');
  $$('a', nav).forEach(a => a.classList.toggle('on', h.indexOf(a.dataset.r) === 0));
  window.scrollTo(0, 0);
  try {
    if (!META) await loadMeta();
    hideSplash();
    if (h === 'home') return renderHome();
    if (h === 'new') return renderWizard();
    if (h === 'stats') return renderStats();
    if (h === 'profile') return renderProfile();
    if (h === 'links') return renderLinks();
    if (canView()) {
      if (h === 'families') return renderFamilies();
      if (h === 'search') return renderSearch();
      if (h.indexOf('family-') === 0) return renderFamily(h.slice(7));
    }
    if (isAdmin()) {
      if (h === 'users') return renderUsers();
      if (h === 'approvals') return renderApprovals();
      if (h === 'wards') return renderWards();
      if (h === 'settings') return renderSettings();
    }
    location.hash = 'home';
  } catch (e) {
    hideSplash();
    show('<div class="card"><h2>माहिती आणता आली नाही</h2><p class="muted">' + esc(e.message) + '</p><button class="btn" id="retry">पुन्हा प्रयत्न</button></div>');
    $('#retry').onclick = route;
  }
}

/* ---------- संस्था परिचय ---------- */
function guidesHtml() {
  return '<p class="slogan">मदत नव्हे, कर्तव्य</p><div class="tiny center" style="margin-top:12px">मार्गदर्शन</div><div class="guides">' +
    '<figure><img src="assets/mayur.webp" alt="श्री. मयुरदादा प्रकाशराव ढोरे" loading="lazy"><figcaption><b>श्री. मयुरदादा प्रकाशराव ढोरे</b>संस्थापक</figcaption></figure>' +
    '<figure><img src="assets/aboli.webp" alt="सौ. अबोली मयुर ढोरे" loading="lazy"><figcaption><b>सौ. अबोली मयुर ढोरे</b>अध्यक्षा</figcaption></figure></div>' +
    '<div class="foot"><img src="assets/morya-pratishthan.png" alt="मोरया प्रतिष्ठान" loading="lazy"><img src="assets/shivrajyabhishek-350.webp" alt="श्रीराज्याभिषेक शके ३५०" loading="lazy"></div>';
}

/* ---------- लॉगिन ---------- */
async function renderLogin() {
  show('<div class="login"><img class="logo-big" src="assets/mmp-logo-256.webp" alt="मोरया महिला प्रतिष्ठान"><h1 class="center" style="margin-bottom:2px">कुटुंब सर्वेक्षण</h1>' +
    '<p class="muted center" style="margin-top:0">मोरया महिला प्रतिष्ठान, वडगाव मावळ</p><div class="card" id="lg"><div class="sk"></div></div>' + guidesHtml() + '</div>');
  let st;
  try { st = await api('setup.status', {}, { noAuth: true }); } catch (e) { $('#lg').innerHTML = '<p>' + esc(e.message) + '</p><button class="btn" id="rt">पुन्हा प्रयत्न</button>'; $('#rt').onclick = renderLogin; return; }
  const first = !st.hasUsers;
  $('#lg').innerHTML = (first ? '<h3>पहिला ॲडमिन तयार करा</h3><p class="muted">प्रणाली नवीन आहे. पहिले खाते ॲडमिनचे असेल.</p>' + field('नाव', '<input id="lgName" autocomplete="name">') : '') +
    field('मोबाईल क्रमांक', '<input id="lgMob" inputmode="numeric" maxlength="10" autocomplete="tel">') +
    field(first ? 'नवीन पिन (४–६ अंक)' : 'पिन', '<input id="lgPin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password">') +
    (first ? field('पिन पुन्हा', '<input id="lgPin2" type="password" inputmode="numeric" maxlength="6">') : '') +
    '<button class="btn wide big" id="lgGo">' + (first ? 'ॲडमिन तयार करा' : 'लॉगिन') + '</button>';
  const go = $('#lgGo');
  const submit = () => busy(go, async () => {
    const mobile = digits($('#lgMob').value.trim()), pin = digits($('#lgPin').value.trim());
    if (first) {
      if (pin !== digits($('#lgPin2').value.trim())) throw new Error('दोन्ही पिन सारखे नाहीत.');
      await api('setup.firstAdmin', { name: $('#lgName').value, mobile: mobile, pin: pin }, { noAuth: true });
    }
    const r = await api('login', { mobile: mobile, pin: pin, device: navigator.userAgent.slice(0, 140) }, { noAuth: true });
    SES = r; store.set('session', SES);
    await loadMeta(true);
    location.hash = 'home'; route();
    flushOutbox();
  });
  go.onclick = submit;
  $('#lgPin').addEventListener('keydown', e => { if (e.key === 'Enter' && !first) submit(); });
}

/* ---------- मुख्य पान ---------- */
const KPI = [['families', 'कुटुंबे', ''], ['members', 'सदस्य', ''], ['women', 'महिला', 'women'], ['child06', '0–6 वयाची बालके', 'child06'], ['age619', '6–19 वयोगट', 'age619'],
  ['elderly', 'ज्येष्ठ नागरिक (60+)', 'elderly'], ['noAyushman', 'आयुष्मान कार्ड नाही', 'noAyushman'], ['newVoter', 'मतदार नोंदणी आवश्यक', 'newVoter'], ['bachat', 'बचत गट सदस्या', 'bachatGat']];
const KPI_H = [['pregnant', 'गर्भवती महिला', 'pregnant'], ['hbLow', 'रक्तक्षय (Hb कमी)', 'hbLow'], ['disease', 'दीर्घकालीन आजार', 'disease'], ['disability', 'दिव्यांग', 'disability'], ['malnutrition', 'कुपोषित बालके', 'malnutrition']];
async function renderHome() {
  const draft = store.get('draft', null), out = outbox();
  const hr = new Date().getHours(), greet = hr < 12 ? 'सुप्रभात' : hr < 17 ? 'नमस्कार' : 'शुभ संध्या';
  show('<div class="hero"><div class="muted">' + esc(niceDate(today())) + '</div><h1>' + greet + ', ' + esc(SES.user.name.split(' ')[0]) + '</h1>' +
    '<div class="muted" id="todayStat">आजचे काम मोजत आहे…</div><div class="row" style="margin-top:14px"><a class="btn" href="#new">' + ICON.plus + (draft && (draft.step || (draft.members && draft.members[0].name)) ? 'अपूर्ण सर्वेक्षण पुढे' : 'नवीन सर्वेक्षण') + '</a>' +
    '<a class="btn ghost" href="#links">' + ICON.link + 'नागरिक लिंक</a></div></div>' +
    (out.length ? '<div class="card" style="border-color:var(--gold)"><div class="row sp"><div><b>' + out.length + ' फॉर्म पाठवायचे बाकी</b><div class="tiny">इंटरनेट मिळताच आपोआप पाठवले जातील.</div></div><button class="btn saf small" id="flush">आता पाठवा</button></div></div>' : '') +
    (isAdmin() ? '<div class="kpis"><a class="kpi" href="#approvals"><b id="pendCount">…</b><span>प्रलंबित बदल / पडताळणी</span></a><a class="kpi" href="#users"><b>' + (META.users || []).length + '</b><span>सक्रिय वापरकर्ते</span></a>' +
      '<a class="kpi" href="#settings"><b>⚙</b><span>सेटिंग्ज व प्रश्न</span></a><a class="kpi" href="#wards"><b>' + geo().features.length + '</b><span>प्रभाग नकाशा</span></a></div>' : '') +
    (canView() ? '<h2>' + (isAdmin() ? 'संपूर्ण आढावा' : 'माझ्या कुटुंबांचा आढावा') + '</h2><div id="dash"><div class="kpis">' + '<div class="sk"></div>'.repeat(4) + '</div></div>' +
      '<h2>पुढील भेटी</h2><div class="list" id="upc"><div class="sk"></div></div>' : ''));
  if ($('#flush')) $('#flush').onclick = () => flushOutbox(true).then(renderHome);
  api('stats', { from: today() }).then(s => {
    const m = s.list.find(x => x.id === SES.user.id) || { families: 0, members: 0, points: 0, visits: 0 };
    const ts = $('#todayStat'); if (ts) ts.textContent = 'आज: ' + m.families + ' कुटुंबे · ' + m.members + ' सदस्य · ' + m.visits + ' भेटी · ' + m.points + ' काम-गुण';
  }).catch(() => { const t = $('#todayStat'); if (t) t.textContent = navigator.onLine === false ? 'ऑफलाइन — फॉर्म भरता येतील' : ''; });
  if (isAdmin()) Promise.all([api('requests.list', {}), api('verify.list', {})]).then(r => { const pc = $('#pendCount'); if (pc) pc.textContent = r[0].length + ' / ' + r[1].length; }).catch(() => {});
  if (!canView()) return;
  api('dashboard', {}).then(d => {
    if (d.restricted) return;
    const T = d.totals;
    const kpi = (k, h) => '<a class="kpi' + (h ? ' h' : '') + '" href="#search" data-flag="' + k[2] + '"><b>' + (T[k[0]] || 0).toLocaleString('en-IN') + '</b><span>' + k[1] + '</span></a>';
    const maxW = Math.max(1, ...d.wards.map(w => w.families)), maxD = Math.max(1, ...d.days.map(x => x.families));
    setH('#dash', '<div class="kpis">' + KPI.map(k => kpi(k)).join('') + (d.full ? KPI_H.map(k => kpi(k, true)).join('') : '') + '</div>' +
      (T.verify ? '<p class="pill warn">' + T.verify + ' नागरिक फॉर्म पडताळणीसाठी प्रलंबित</p>' : '') +
      '<div class="card"><h3>गेल्या १४ दिवसांतील सर्वेक्षणे</h3><div class="cols">' + d.days.map(x => '<div><b>' + (x.families || '') + '</b><i style="height:' + Math.round(x.families * 100 / maxD) + '%"></i>' + Number(x.date.slice(8)) + '</div>').join('') + '</div></div>' +
      (d.wards.length ? '<div class="card"><h3>प्रभागनिहाय कुटुंबे</h3><div class="bars">' + d.wards.map(w => '<div class="b"><span>' + esc((w.village === 'कातवी' ? 'कातवी ' : 'प्रभाग ') + w.ward) + '</span><i style="width:' + Math.max(2, Math.round(w.families * 100 / maxW)) + '%"></i><span>' + w.families + '</span></div>').join('') + '</div></div>' : ''));
    $$('[data-flag]', $('#dash')).forEach(a => a.addEventListener('click', () => { SQ = { flags: a.dataset.flag ? [a.dataset.flag] : [] }; SQ.auto = true; }));
  }).catch(e => { setH('#dash', '<div class="empty">' + esc(e.message) + '</div>'); });
  api('family.list', { mine: true, limit: 1000 }).then(r => {
    const lim = addDays(7);
    const up = r.items.filter(f => f.nextVisit && f.nextVisit <= lim).sort((a, b) => a.nextVisit.localeCompare(b.nextVisit));
    setH('#upc', up.length ? up.map(famItem).join('') : '<div class="empty">पुढील ७ दिवसांत ठरलेली भेट नाही.</div>');
  }).catch(e => { const u = $('#upc'); if (u) u.innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
}
function addrOf(f) { return [f.placeName, f.houseNo ? 'क्र. ' + f.houseNo : '', f.area].filter(Boolean).join(', '); }
function famItem(f) {
  const late = f.nextVisit && f.nextVisit < today();
  return '<a class="it" href="#family-' + esc(f.id) + '"><div class="row sp"><span class="t">' + esc(f.headName) + '</span><span class="pill">' + esc(f.id) + '</span></div>' +
    '<div class="muted">' + esc(addrOf(f)) + ' · ' + esc(f.village) + ' प्रभाग ' + esc(f.ward) + ' · ' + f.memberCount + ' सदस्य</div>' +
    '<div class="row" style="margin-top:5px;gap:6px">' + (f.nextVisit ? '<span class="pill ' + (late ? 'bad' : 'warn') + '">पुढील भेट ' + esc(niceDate(f.nextVisit)) + '</span>' : '') +
    (f.pending ? '<span class="pill warn">' + f.pending + ' बदल प्रलंबित</span>' : '') + (f.status === 'हटवलेले' ? '<span class="pill bad">हटवलेले</span>' : '') +
    (f.status === 'पडताळणी प्रलंबित' ? '<span class="pill warn">नागरिक फॉर्म · पडताळणी प्रलंबित</span>' : '') +
    (f.matched && f.matched.length ? '<span class="pill ok">' + esc(f.matched.join(', ')) + '</span>' : '') + (isAdmin() ? '<span class="tiny">' + esc(f.ownerName) + '</span>' : '') + '</div></a>';
}

/* ---------- सर्वेक्षण फॉर्म (४ पाने) ---------- */
let D = null;
function draftKey() { return CZ ? 'cdraft_' + CZ.token.slice(0, 12) : 'draft'; }
function newDraft(keep) {
  const d = { id: uid(), step: 0, startTime: nowStr(), atHome: 'होय', gps: null, village: '', ward: '', wardSource: '', wardOverride: false, building: '', area: '', houseNo: '',
    members: [{ k: 'm1' }], altMobile: '', h: {}, s: { bg: {}, bgName: {}, ay: {}, voter: {} }, g: [], gTouched: false, visitNote: '', nextVisit: '' };
  if (keep) ['atHome', 'village', 'ward', 'wardSource', 'wardOverride', 'building', 'area'].forEach(k => { d[k] = keep[k]; });
  return d;
}
function saveD() { if (D) store.set(draftKey(), D); }
const memberName = m => (m.name || '').trim() || ('सदस्य ' + m.k.slice(1));
const mems = () => D.members;
const byKey = k => D.members.find(m => m.k === k);
const STEPS = [
  { t: 'पत्ता', r: stepAddress, v: vAddress, a: bindAddress },
  { t: 'सदस्य', r: stepMembers, v: vMembers, a: bindMembers },
  { t: 'आरोग्य', r: stepHealth, v: vHealth },
  { t: 'योजना व सादर', r: stepFinal, v: vFinal, a: bindFinal }
];
function wizRoot() { return $('#wz'); }
function rerenderStep() { const y = window.scrollY; wizRoot().innerHTML = STEPS[D.step].r(); if (STEPS[D.step].a) STEPS[D.step].a(); window.scrollTo(0, y); }

function renderWizard() {
  if (!D) D = store.get(draftKey(), null) || newDraft();
  if (!D.startTime) D.startTime = nowStr();
  saveD();
  startLocation();
  const st = STEPS[D.step], last = D.step === STEPS.length - 1;
  show('<div class="row sp" style="margin-bottom:8px"><h2 style="margin:0">' + (CZ ? 'कुटुंबाची माहिती' : 'कुटुंब सर्वेक्षण') + '</h2>' +
    '<button class="btn ghost small" id="wzCancel">' + (CZ ? 'पुसून नव्याने' : 'रद्द करा') + '</button></div>' +
    '<div class="steps">' + STEPS.map((s, i) => '<div class="' + (i < D.step ? 'done' : i === D.step ? 'on' : '') + '"><i></i>' + (i + 1) + '. ' + esc(s.t) + '</div>').join('') + '</div>' +
    '<div class="card" id="wz">' + st.r() + '</div>' +
    '<div class="wizbar"><button class="btn ghost" id="wzPrev"' + (D.step ? '' : ' disabled') + '>मागे</button><button class="btn" id="wzNext">' + (last ? 'माहिती जमा करा' : 'पुढे') + '</button></div>');
  bindForm(wizRoot(), D, t => { onWizChange(t); saveD(); }, t => { if (D.step === 0 && /^(atHome|ward|village)$/.test(t.dataset.f || '')) updateWardBox(); else rerenderStep(); });
  if (st.a) st.a();
  $('#wzPrev').onclick = () => { D.step--; renderWizard(); window.scrollTo(0, 0); };
  $('#wzNext').onclick = () => {
    const err = st.v();
    if (err) return toast(err, true);
    if (last) return submitSurvey($('#wzNext'));
    D.step++; saveD(); renderWizard(); window.scrollTo(0, 0);
  };
  $('#wzCancel').onclick = async () => {
    if (await ask('भरलेली माहिती पुसून नव्याने सुरू करायचे?', 'पुसा')) { D = newDraft(); saveD(); if (CZ) renderWizard(); else { store.del('draft'); D = null; location.hash = 'home'; } }
  };
}
function onWizChange(t) {
  const f = t.dataset.f || '';
  if (f === 'atHome') { if (D.atHome === 'होय') { D.wardOverride = false; applyGps(); } else if (D.wardSource === 'GPS') D.wardSource = ''; }
  if (f === 'ward') { D.wardSource = ''; if (D.ward !== KATVI_WARD) D.village = 'वडगाव'; else D.village = ''; }
  const mm = f.match(/^members\.(\d+)\.(age|birthDate|name|mobile)$/);
  if (mm) {
    const m = D.members[Number(mm[1])];
    if (mm[2] === 'age') { const a = parseInt(t.value, 10); m.birthYear = isNaN(a) ? '' : String(new Date().getFullYear() - a); m.ageApprox = isNaN(a) ? '' : 'होय'; m.birthDate = ''; const d = $('[data-f="members.' + mm[1] + '.birthDate"]'); if (d) d.value = ''; }
    if (mm[2] === 'birthDate') { m.birthYear = m.birthDate ? m.birthDate.slice(0, 4) : ''; m.ageApprox = ''; const a = $('[data-f="members.' + mm[1] + '.age"]'); if (a) a.value = m.birthDate ? (ageOf(m) < 2 ? ageOf(m) : ageOf(m)) : ''; }
    const lab = $('#age_' + m.k); if (lab) lab.textContent = ageText(m);
    if (mm[2] === 'mobile' && mm[1] === '0' && /^\d{10}$/.test(t.value)) checkDup(t.value);
  }
  if (/^h\.hb\.[^.]+\.value$/.test(f)) { const l = t.parentNode.querySelector('.hbcat'); if (l) l.textContent = hbCat(t.value, (D.h.preg || []).indexOf(f.split('.')[2]) >= 0); }
}
let dupTimer = null;
function checkDup(mob) {
  if (CZ) return;
  clearTimeout(dupTimer);
  dupTimer = setTimeout(() => api('family.checkMobile', { mobile: mob }).then(r => {
    const el = $('#dupWarn'); if (!el) return;
    el.innerHTML = r.found.length ? '<span class="pill bad" style="white-space:normal">हा मोबाईल आधीच ' + esc(r.found.join(', ')) + ' कुटुंबात नोंदलेला आहे.</span>' : '';
  }).catch(() => {}), 500);
}
function applyGps() {
  const g = freshFix();
  if (!g) return false;
  D.gps = g;
  if (D.atHome !== 'होय' || D.wardOverride) return false;
  const w = findWard(g.lat, g.lng);
  if (!w) { if (D.wardSource === 'GPS') { D.ward = ''; D.wardSource = ''; } return false; }
  const no = String(w.no), changed = D.ward !== no || D.wardSource !== 'GPS';
  D.ward = no; D.wardSource = 'GPS';
  if (w.village === 'कातवी') D.village = 'कातवी';
  else if (no !== KATVI_WARD) D.village = 'वडगाव';
  else if (changed) D.village = '';
  return changed;
}

/* पान १: पत्ता */
function wardBlock() {
  const auto = D.atHome === 'होय' && D.wardSource === 'GPS' && D.ward;
  let ward;
  if (auto) {
    ward = '<div class="addr"><span class="auto">लोकेशनवरून आपोआप</span> <b style="font-size:17px;color:var(--ink)">प्रभाग ' + esc(D.ward) + '</b> ' +
      '<button class="btn ghost small" id="wardEdit" type="button" style="margin-left:6px">बदला</button></div>';
  } else {
    const waiting = D.atHome === 'होय' && !D.wardOverride && !freshFix() && !LOC.err;
    ward = (waiting ? '<div class="tiny" style="margin-bottom:6px">प्रभाग लोकेशनवरून ओळखत आहे… हवा असल्यास खालून निवडा.</div>' : '') +
      (D.atHome === 'होय' && freshFix() && !D.wardOverride && !findWard(freshFix().lat, freshFix().lng) ? '<div class="pill warn" style="margin-bottom:6px;white-space:normal">हे लोकेशन प्रभाग नकाशाबाहेर आहे; प्रभाग निवडा.</div>' : '') +
      sel('ward', wardNos(), D.ward, 'प्रभाग निवडा', true);
  }
  const vil = D.ward === KATVI_WARD ? '<div class="q"><div class="qt">प्रभाग २ — गाव <em>*</em></div>' + radios('village', VILLAGES.map(v => v.name), D.village) + '</div>' : '';
  return '<div class="q"><div class="qt">प्रभाग <em>*</em></div>' + ward + '</div>' + vil;
}
function addrLine() {
  const v = D.village || (D.ward && D.ward !== KATVI_WARD ? 'वडगाव' : '');
  return (v ? esc(v) : 'गाव') + ' · ता. मावळ · जि. पुणे · पिन ' + esc(pinOf(v) || '—') + ' <span class="auto">आपोआप</span>';
}
function updateWardBox() {
  const b = $('#wardBox'); if (!b) return;
  b.innerHTML = wardBlock(); const a = $('#addrLine'); if (a) a.innerHTML = addrLine();
  const we = $('#wardEdit'); if (we) we.onclick = () => { D.wardOverride = true; D.wardSource = ''; saveD(); updateWardBox(); };
}
function stepAddress() {
  return '<div class="q"><div class="qt">' + (CZ ? 'आपण आत्ता आपल्या घरी आहात का?' : 'कुटुंबाच्या घरी प्रत्यक्ष जाऊन फॉर्म भरत आहात का?') + '</div>' + radios('atHome', L.yn, D.atHome) + '</div>' +
    '<div id="wardBox">' + wardBlock() + '</div>' +
    '<div class="q">' +
    (F('building').show ? field('इमारत / सोसायटी / चाळ' + star('building'), '<input id="bIn" data-f="building" value="' + esc(D.building) + '" placeholder="उदा. निसर्ग सोसायटी (बैठे घर असल्यास रिकामे)">') : '') +
    (F('area').show ? field('परिसर' + star('area'), '<input id="aIn" data-f="area" value="' + esc(D.area) + '" placeholder="उदा. ढोरे वाडा, म्हाळसकर वस्ती, मोरया चौक">') : '') +
    (F('house').show ? field('घर / फ्लॅट / मालमत्ता क्र.' + star('house'), inp('houseNo', D.houseNo, 'placeholder="उदा. B-204 किंवा 1234"')) : '') +
    '<div class="addr" id="addrLine">' + addrLine() + '</div></div>';
}
function bindAddress() {
  updateWardBox();
  if (applyGps()) { saveD(); updateWardBox(); }
  const inWard = p => p.village === (D.village || 'वडगाव') && (!D.ward || p.ward === D.ward);
  const b = $('#bIn'), a = $('#aIn');
  if (b) suggest(b, () => Array.from(new Set(placesAll().filter(p => p.type !== 'परिसर' && inWard(p)).map(p => p.name))).sort(), v => {
    D.building = v;
    const p = placesAll().find(x => x.name === v && inWard(x));
    if (p && p.area && !D.area) { D.area = p.area; if (a) a.value = p.area; }
    saveD();
  });
  if (a) suggest(a, () => Array.from(new Set(placesAll().filter(p => p.area && inWard(p)).map(p => p.area))).sort(), v => { D.area = v; saveD(); });
  if (!LOC._addr) { LOC._addr = true; onLocation(() => { if (D && wizRoot() && D.step === 0 && applyGps()) { saveD(); updateWardBox(); } }); }
}
function vAddress() {
  if (!String(D.ward || '').trim()) return 'प्रभाग निवडा.';
  if (D.ward === KATVI_WARD && !D.village) return 'प्रभाग २ मधील गाव निवडा: वडगाव की कातवी.';
  if (D.ward !== KATVI_WARD) D.village = 'वडगाव';
  if (F('building').req && !D.building.trim()) return 'इमारत / सोसायटी / चाळ चे नाव लिहा.';
  if (F('area').req && !D.area.trim()) return 'परिसराचे नाव लिहा.';
  if (F('house').req && !String(D.houseNo || '').trim()) return 'घर / फ्लॅट / मालमत्ता क्रमांक लिहा.';
  if (D.wardSource !== 'GPS') D.wardSource = D.atHome === 'होय' ? (D.wardOverride ? 'निवड (लोकेशनचा प्रभाग बदलला)' : 'निवड') : 'निवड (इतर ठिकाणाहून)';
  return '';
}

/* पान २: सदस्य */
function stepMembers() {
  const others = mems().slice(1).filter(m => /^\d{10}$/.test(m.mobile || ''));
  return mems().map((m, i) => memberCard(m, i)).join('') +
    '<button class="btn saf wide" id="addMem" type="button">+ सदस्य जोडा</button>' +
    (F('altMobile').show ? '<div class="q" style="margin-top:14px"><div class="qt">पर्यायी मोबाईल क्रमांक' + star('altMobile') + '</div>' +
      (others.length ? radios('altMobile', others.map(m => m.mobile).concat(['इतर']), D.altMobile, true) : '') +
      ((!others.length || D.altMobile === 'इतर') ? inp('altMobileText', D.altMobileText, 'inputmode="numeric" maxlength="10" placeholder="इतर क्रमांक" style="margin-top:8px"') : '') + '</div>' : '');
}
function memberCard(m, i) {
  const p = 'members.' + i + '.';
  const age = m.birthDate ? (ageOf(m) !== null ? ageOf(m) : '') : (m.birthYear ? new Date().getFullYear() - Number(m.birthYear) : '');
  return '<div class="msub"><div class="mh"><span>' + (i === 0 ? 'कुटुंब प्रमुख' : 'सदस्य ' + (i + 1)) + '</span>' +
    (i ? '<button class="btn ghost small" type="button" data-delmem="' + i + '">काढा</button>' : '') + '</div>' +
    field('पूर्ण नाव <em>*</em>', inp(p + 'name', m.name, 'autocomplete="off" autocapitalize="words"')) +
    field('लिंग <em>*</em>', radios(p + 'gender', L.gender, m.gender, false)) +
    (F('birth').show ? '<div class="grid2">' + field('जन्म दिनांक', '<input type="date" data-f="' + p + 'birthDate" max="' + today() + '" value="' + esc(m.birthDate || '') + '">') +
      field('किंवा वय (वर्षे)' + star('birth'), '<input data-f="' + p + 'age" inputmode="numeric" maxlength="3" value="' + esc(age) + '" placeholder="जन्म दिनांक माहीत नसल्यास">', '<span id="age_' + m.k + '">' + esc(ageText(m)) + '</span>') + '</div>' : '') +
    '<div class="grid2">' + (i && F('relation').show ? field('कुटुंब प्रमुखाशी नाते' + star('relation'), sel(p + 'relation', L.relation, m.relation)) : '') +
    (F('education').show ? field('शिक्षण' + star('education'), sel(p + 'education', L.education, m.education)) : '') +
    (F('occupation').show ? field('व्यवसाय' + star('occupation'), sel(p + 'occupation', L.occupation, m.occupation)) : '') +
    (F('mobile').show ? field('मोबाईल' + (i === 0 ? star('mobile') : ''), inp(p + 'mobile', m.mobile, 'inputmode="numeric" maxlength="10"') + (i === 0 ? '<div id="dupWarn"></div>' : '')) : '') +
    (F('bloodGroup').show ? field('रक्त गट' + star('bloodGroup'), sel(p + 'bloodGroup', L.blood, m.bloodGroup, 'निवडा', true) +
      (m.bloodGroup === 'इतर' ? inp(p + 'bloodOther', m.bloodOther, 'placeholder="रक्त गट लिहा" style="margin-top:6px"') : '')) : '') + '</div></div>';
}
function bindMembers() {
  const re = () => { const y = window.scrollY; wizRoot().innerHTML = stepMembers(); bindMembers(); window.scrollTo(0, y); };
  $('#addMem').onclick = () => {
    const n = Math.max.apply(null, D.members.map(m => Number(m.k.slice(1)))) + 1;
    D.members.push({ k: 'm' + n }); saveD(); re();
    const cards = $$('.msub'); const c = cards[cards.length - 1];
    c.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => $('input', c).focus(), 300);
  };
  $$('[data-delmem]').forEach(b => { b.onclick = async () => {
    const m = D.members[Number(b.dataset.delmem)];
    if (!(await ask('"' + memberName(m) + '" हा सदस्य काढायचा?', 'काढा'))) return;
    D.members.splice(Number(b.dataset.delmem), 1); saveD(); re();
  }; });
}
function vMembers() {
  for (let i = 0; i < D.members.length; i++) {
    const m = D.members[i], who = i === 0 ? 'कुटुंब प्रमुख' : 'सदस्य ' + (i + 1);
    if (!String(m.name || '').trim()) return who + ': नाव लिहा.';
    if (!m.gender) return who + ': लिंग निवडा.';
    if (F('birth').req && !m.birthYear && !m.birthDate) return who + ': जन्म दिनांक किंवा वय लिहा.';
    const a = ageOf(m); if (a !== null && (a < 0 || a > 120)) return who + ': वय तपासा.';
    if (i && F('relation').show && F('relation').req && !m.relation) return who + ': नाते निवडा.';
    if (F('education').req && !m.education) return who + ': शिक्षण निवडा.';
    if (F('occupation').req && !m.occupation) return who + ': व्यवसाय निवडा.';
    if (F('bloodGroup').req && !m.bloodGroup) return who + ': रक्त गट निवडा.';
    if (i === 0 && F('mobile').req && !m.mobile) return 'कुटुंब प्रमुखाचा मोबाईल क्रमांक लिहा.';
    if (m.mobile && !/^\d{10}$/.test(m.mobile)) return who + ': मोबाईल क्रमांक १० अंकी असावा.';
  }
  if (D.altMobileText && !/^\d{10}$/.test(D.altMobileText)) return 'पर्यायी मोबाईल क्रमांक १० अंकी असावा.';
  if (F('altMobile').req && !(D.altMobile && D.altMobile !== 'इतर') && !D.altMobileText) return 'पर्यायी मोबाईल क्रमांक लिहा.';
  return '';
}

/* पान ३: आरोग्य */
function groups() {
  const M = mems();
  return {
    c06: M.filter(m => inAge(m, 0, 5)), w1549: M.filter(m => isF(m) && inAge(m, 15, 49)), women: M.filter(m => isF(m) && inAge(m, 15, 130)),
    under2: M.filter(m => { const mo = ageMonths(m); return mo !== null && mo < 24; }), w18: M.filter(m => isF(m) && inAge(m, 18, 130)),
    a18: M.filter(m => inAge(m, 18, 130)), a17: M.filter(m => inAge(m, 17, 17)), old: M.filter(m => inAge(m, 60, 130)), teen: M.filter(m => inAge(m, 10, 19))
  };
}
const names = arr => arr.map(m => esc(memberName(m)) + ' — ' + esc(ageText(m))).join(', ');
function memberChecks(p, arr, list, rr) {
  return '<div class="chips">' + list.map(m => '<label class="chip"><input type="checkbox" data-arr="' + p + '" value="' + m.k + '"' + ((arr || []).indexOf(m.k) >= 0 ? ' checked' : '') + (rr ? ' data-rr' : '') + '><span>' + esc(memberName(m)) + '</span></label>').join('') + '</div>';
}
function stepHealth() {
  const G = groups(), H = D.h;
  if (!H.lactTouched && G.under2.length && !H.lact) H.lact = G.w1549.filter(w => /पत्नी|सून/.test(w.relation || '') || G.w1549.length === 1 || (w === D.members[0])).map(w => w.k).slice(0, G.under2.length);
  let h = '';
  if (F('disease').show) {
    h += '<div class="q"><div class="qt">कुटुंबातील कोणाला दीर्घकालीन आजार आहे का?' + star('disease') + '</div>' + radios('h.disYes', L.yn, H.disYes);
    if (H.disYes === 'होय') {
      h += '<p class="tiny" style="margin:8px 0 4px">कोणाला?</p>' + memberChecks('h.disM', H.disM, mems(), true);
      (H.disM || []).forEach(k => { const m = byKey(k); if (!m) return;
        h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + '</div>' + checks('h.dis.' + k, L.disease, (H.dis || {})[k]) + inp('h.disOther.' + k, (H.disOther || {})[k], 'placeholder="इतर आजार (असल्यास)" style="margin-top:8px"') + '</div>'; });
    }
    h += '</div>';
  }
  if (F('pregnant').show && G.w1549.length) {
    h += '<div class="q"><div class="qt">गर्भवती महिला आहेत का?' + star('pregnant') + '</div>' + radios('h.pregYes', L.yn, H.pregYes);
    if (H.pregYes === 'होय') h += '<p class="tiny" style="margin:8px 0 4px">कोण?</p>' + memberChecks('h.preg', H.preg, G.w1549);
    h += '</div>';
  }
  if (F('lactating').show && G.under2.length && G.w1549.length) h += '<div class="q"><div class="qt">स्तनदा माता</div><p class="tiny" style="margin:0 0 6px">2 वर्षांखालील बालक: ' + names(G.under2) + '. सुचवलेले नाव तपासा.</p>' + memberChecks('h.lact', H.lact, G.w1549) + '</div>';
  if (F('disability').show) {
    h += '<div class="q"><div class="qt">कुटुंबातील कोणाला दिव्यांगत्व आहे का?' + star('disability') + '</div>' + radios('h.dbYes', L.yn, H.dbYes);
    if (H.dbYes === 'होय') {
      h += '<p class="tiny" style="margin:8px 0 4px">कोणाला?</p>' + memberChecks('h.dbM', H.dbM, mems(), true);
      (H.dbM || []).forEach(k => { const m = byKey(k); if (!m) return; const p = 'h.db.' + k + '.', o = (H.db || {})[k] || {};
        h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + '</div><div class="grid2">' + field('प्रकार', sel(p + 'type', L.disability, o.type)) + field('टक्के (%)', inp(p + 'pct', o.pct, 'inputmode="numeric" maxlength="3"')) + '</div>' + field('UDID / दिव्यांग प्रमाणपत्र', radios(p + 'udid', L.udid, o.udid, false)) + '</div>'; });
    }
    h += '</div>';
  }
  if (F('hb').show && G.women.length) {
    h += '<div class="q"><div class="qt">महिलांची हिमोग्लोबिन (Hb) तपासणी' + star('hb') + '</div>';
    G.women.forEach(w => { const p = 'h.hb.' + w.k + '.', o = (H.hb || {})[w.k] || {};
      h += '<div class="msub"><div class="mh">' + esc(memberName(w)) + ' <span class="tiny">' + esc(ageText(w)) + '</span></div>' + radios(p + 'tested', L.ynk, o.tested) +
        (o.tested === 'होय' ? '<div class="grid2" style="margin-top:10px">' + field('Hb (g/dL)', '<input data-f="' + p + 'value" inputmode="decimal" maxlength="4" value="' + esc(o.value || '') + '" placeholder="उदा. 11.2">', '<b class="hbcat">' + esc(hbCat(o.value, (H.preg || []).indexOf(w.k) >= 0)) + '</b>') +
          field('तपासणीचा महिना', '<input type="month" data-f="' + p + 'date" value="' + esc(o.date || '') + '" max="' + today().slice(0, 7) + '">') + '</div>' : '') + '</div>'; });
    h += '</div>';
  }
  if (F('malnutrition').show && G.c06.length) {
    h += '<div class="q"><div class="qt">बालकांचे पोषण (0–6 वर्षे)' + star('malnutrition') + '</div>';
    G.c06.forEach(c => { const p = 'h.mal.' + c.k + '.', o = (H.mal || {})[c.k] || {};
      h += '<div class="msub"><div class="mh">' + esc(memberName(c)) + ' <span class="tiny">' + esc(ageText(c)) + '</span></div><div class="tiny" style="margin-bottom:5px">कुपोषण आहे का?</div>' + radios(p + 'status', L.ynk, o.status, false) +
        '<div class="grid2" style="margin-top:10px">' + field('वजन (कि.ग्रॅ.)', inp(p + 'w', o.w, 'inputmode="decimal" maxlength="5"')) + field('उंची (सें.मी.)', inp(p + 'ht', o.ht, 'inputmode="decimal" maxlength="5"')) + '</div></div>'; });
    h += '</div>';
  }
  return h || '<div class="empty">या पानावरील सर्व प्रश्न सेटिंगमध्ये बंद आहेत.</div>';
}
function vHealth() {
  const G = groups(), H = D.h;
  if (F('disease').show && F('disease').req && !H.disYes) return 'दीर्घकालीन आजाराबाबत होय / नाही निवडा.';
  if (H.disYes === 'होय' && !(H.disM || []).length) return 'आजार असलेला सदस्य निवडा.';
  if (F('pregnant').show && F('pregnant').req && G.w1549.length && !H.pregYes) return 'गर्भवती महिलांबाबत होय / नाही निवडा.';
  if (H.pregYes === 'होय' && !(H.preg || []).length) return 'गर्भवती महिलेचे नाव निवडा.';
  if (F('disability').show && F('disability').req && !H.dbYes) return 'दिव्यांगत्वाबाबत होय / नाही निवडा.';
  if (H.dbYes === 'होय' && !(H.dbM || []).length) return 'दिव्यांग सदस्य निवडा.';
  if (F('hb').show && F('hb').req) { const w = G.women.find(x => !((H.hb || {})[x.k] || {}).tested); if (w) return memberName(w) + ': Hb तपासणीबाबत निवडा.'; }
  if (F('malnutrition').show && F('malnutrition').req) { const c = G.c06.find(x => !((H.mal || {})[x.k] || {}).status); if (c) return memberName(c) + ': पोषणाबाबत निवडा.'; }
  return '';
}

/* पान ४: योजना, मार्गदर्शन व सादर */
function suggestions() {
  const G = groups(), H = D.h, S = D.s, s = [];
  if ((H.pregYes === 'होय' && (H.preg || []).length) || G.c06.length || (H.lact || []).length) s.push('माता व बाल आरोग्य');
  if (G.teen.length) s.push('किशोरवयीन मुला-मुलींचे आरोग्य');
  const hbLowAny = Object.keys(H.hb || {}).some(k => { const o = H.hb[k]; return o.tested === 'होय' && /रक्तक्षय/.test(hbCat(o.value, (H.preg || []).indexOf(k) >= 0)); });
  if (hbLowAny || G.women.some(w => ((H.hb || {})[w.k] || {}).tested !== 'होय')) s.push('महिलांचे आरोग्य व हिमोग्लोबिन');
  if (hbLowAny || Object.keys(H.mal || {}).some(k => H.mal[k].status === 'होय')) s.push('संतुलित आहार व पोषण');
  if (S.waste === 'उघड्यावर') s.push('वैयक्तिक स्वच्छता');
  if (G.c06.length) s.push('हात धुण्याची योग्य पद्धत');
  if (H.disYes === 'होय' || G.old.length) s.push('मधुमेह व रक्तदाब प्रतिबंध');
  if (G.w18.length && G.w18.every(w => S.bg[w.k] !== 'होय')) s.push('बचत गट व आर्थिक साक्षरता');
  const noAy = mems().some(m => !S.ay[m.k]), needV = G.a18.some(m => S.voter[m.k] === 'नाही') || G.a17.length;
  if (noAy || needV || S.ration === 'नाही' || S.grain === 'नाही') s.push('शासकीय योजना नोंदणी व जनजागृती');
  return s;
}
function stepFinal() {
  const G = groups(), S = D.s, gats = settings().bachatGat || [];
  let h = '';
  if (F('bachatGat').show && G.w18.length) {
    h += '<div class="q"><div class="qt">महिला बचत गटाच्या सदस्या आहेत का?' + star('bachatGat') + '</div>';
    G.w18.forEach(w => {
      h += '<div class="msub"><div class="mh">' + esc(memberName(w)) + '</div>' + radios('s.bg.' + w.k, L.yn, S.bg[w.k]) +
        (S.bg[w.k] === 'होय' ? '<div class="f" style="margin:10px 0 0"><input class="gatIn" data-k="' + w.k + '" data-f="s.bgName.' + w.k + '" value="' + esc(S.bgName[w.k] || '') + '" placeholder="बचत गटाचे नाव"></div>' : '') + '</div>';
    });
    h += '</div>';
  }
  if (F('ration').show) {
    h += '<div class="q"><div class="qt">रेशनकार्ड आहे का?' + star('ration') + '</div>' + radios('s.ration', L.yn, S.ration);
    if (S.ration === 'होय') {
      h += '<div class="tiny" style="margin:10px 0 5px">रेशनकार्ड कोठे आहे?</div>' + radios('s.rationPlace', ['वडगाव', 'मावळ', 'इतर'], S.rationPlace);
      if (S.rationPlace === 'वडगाव') h += '<div class="grid2" style="margin-top:10px">' + field('धान्य मिळते का?', radios('s.grain', L.yn, S.grain, false)) + field('रेशनकार्ड ऑनलाईन आहे का?', radios('s.online', L.ynk, S.online, false)) + '</div>';
    }
    h += '</div>';
  }
  if (F('ayushman').show) {
    h += '<div class="q"><div class="qt">आयुष्मान भारत / आरोग्य कार्ड' + star('ayushman') + '</div><div class="row" style="margin-bottom:9px"><button type="button" class="btn ghost small" id="ayAll">सर्वांकडे आहे</button><button type="button" class="btn ghost small" id="ayNone">कोणाकडेच नाही</button></div>' +
      '<div class="tiny" style="margin-bottom:5px">कार्ड असलेले सदस्य:</div><div class="chips">' + mems().map(m => '<label class="chip"><input type="checkbox" data-f="s.ay.' + m.k + '"' + (S.ay[m.k] ? ' checked' : '') + ' data-rr><span>' + esc(memberName(m)) + '</span></label>').join('') + '</div>';
    const noAy = mems().filter(m => !S.ay[m.k]);
    if (S.ayTouched) h += '<div style="margin-top:8px"><span class="auto">आपोआप</span> कार्ड नसलेले: <b>' + (noAy.length ? esc(noAy.map(memberName).join(', ')) : 'कोणीही नाही') + '</b></div>';
    h += '</div>';
  }
  if (F('voter').show && G.a18.length) {
    h += '<div class="q"><div class="qt">मतदान कार्ड (18+ सदस्य)' + star('voter') + '</div>';
    G.a18.forEach(m => { h += '<div class="msub"><div class="mh">' + esc(memberName(m)) + '</div>' + radios('s.voter.' + m.k, L.voter, S.voter[m.k]) + '</div>'; });
    const need = G.a18.filter(m => S.voter[m.k] === 'नाही').concat(G.a17);
    h += '<div style="margin-top:6px"><span class="auto">आपोआप</span> नवीन मतदार नोंदणी आवश्यक: <b>' + (need.length ? esc(need.map(m => memberName(m) + (inAge(m, 17, 17) ? ' (लवकरच 18)' : '')).join(', ')) : 'नाही') + '</b></div></div>';
  }
  if (F('waste').show) h += '<div class="q"><div class="qt">घरातील कचऱ्याची विल्हेवाट' + star('waste') + '</div>' + radios('s.waste', L.waste, S.waste) + '</div>';
  if (F('guidance').show) {
    const sug = suggestions();
    if (!D.gTouched) D.g = sug.slice();
    h += '<div class="q"><div class="qt">कुटुंबाला कोणत्या विषयांवर मार्गदर्शन हवे आहे?' + star('guidance') + '</div><p class="tiny" style="margin:0 0 8px">ठिपकेदार कडा = उत्तरांवरून सुचवलेले विषय.</p>' + checks('g', L.guidance, D.g, false, sug) + '</div>';
  }
  if (!CZ && (F('visitNote').show || F('nextVisit').show)) h += '<div class="q"><div class="grid2">' +
    (F('visitNote').show ? field('भेटीची टीप' + star('visitNote'), '<textarea data-f="visitNote" maxlength="500">' + esc(D.visitNote) + '</textarea>') : '') +
    (F('nextVisit').show ? field('पुढील भेट' + star('nextVisit'), '<input type="date" data-f="nextVisit" min="' + today() + '" value="' + esc(D.nextVisit) + '">') : '') + '</div></div>';
  h += '<div class="q"><div class="qt">सारांश</div><dl class="kv"><dt>कुटुंब प्रमुख</dt><dd>' + esc(memberName(D.members[0])) + '</dd><dt>सदस्य</dt><dd>' + D.members.length + '</dd>' +
    '<dt>पत्ता</dt><dd>' + esc([D.building, D.houseNo ? 'क्र. ' + D.houseNo : '', D.area, D.village + ' प्रभाग ' + D.ward].filter(Boolean).join(', ')) + '</dd></dl></div>';
  return h;
}
function bindFinal() {
  const S = D.s;
  const set = v => { mems().forEach(m => { S.ay[m.k] = v; }); S.ayTouched = true; saveD(); rerenderStep(); };
  if ($('#ayAll')) $('#ayAll').onclick = () => set(true);
  if ($('#ayNone')) $('#ayNone').onclick = () => set(false);
  $$('[data-f^="s.ay."]').forEach(c => c.addEventListener('change', () => { S.ayTouched = true; saveD(); }));
  $$('[data-arr="g"]').forEach(c => c.addEventListener('change', () => { D.gTouched = true; saveD(); }));
  $$('.gatIn').forEach(i => suggest(i, () => settings().bachatGat || [], v => { S.bgName[i.dataset.k] = v; saveD(); }, '— यादीत नसलेले नाव'));
}
function vFinal() {
  const G = groups(), S = D.s;
  if (F('bachatGat').show && F('bachatGat').req) { const w = G.w18.find(x => !S.bg[x.k]); if (w) return memberName(w) + ': बचत गट सदस्य आहेत का ते निवडा.'; }
  const nog = G.w18.find(x => S.bg[x.k] === 'होय' && !String(S.bgName[x.k] || '').trim()); if (nog) return memberName(nog) + ': बचत गटाचे नाव लिहा.';
  if (F('ration').show && F('ration').req && !S.ration) return 'रेशनकार्ड आहे का ते निवडा.';
  if (S.ration === 'होय' && !S.rationPlace) return 'रेशनकार्ड कोठे आहे ते निवडा.';
  if (F('ayushman').show && F('ayushman').req && !S.ayTouched) return 'आयुष्मान / आरोग्य कार्ड कोणाकडे आहे ते निवडा (किंवा "कोणाकडेच नाही").';
  if (F('voter').show && F('voter').req) { const m = G.a18.find(x => !S.voter[x.k]); if (m) return memberName(m) + ': मतदान कार्ड पर्याय निवडा.'; }
  if (F('waste').show && F('waste').req && !S.waste) return 'कचरा विल्हेवाट निवडा.';
  if (F('guidance').show && F('guidance').req && !(D.g || []).length) return 'किमान एक मार्गदर्शन विषय निवडा.';
  if (!CZ && F('visitNote').show && F('visitNote').req && !D.visitNote.trim()) return 'भेटीची टीप लिहा.';
  if (!CZ && F('nextVisit').show && F('nextVisit').req && !D.nextVisit) return 'पुढील भेटीचा दिनांक निवडा.';
  return '';
}

function buildPayload() {
  const H = D.h, S = D.s, G = groups();
  const members = D.members.map(m => {
    const k = m.k, a = ageOf(m), hb = (H.hb || {})[k] || {}, db = (H.db || {})[k] || {}, ml = (H.mal || {})[k] || {};
    const hasDis = H.disYes === 'होय' && (H.disM || []).indexOf(k) >= 0, hasDb = H.dbYes === 'होय' && (H.dbM || []).indexOf(k) >= 0;
    return {
      name: m.name.trim(), birthDate: m.birthDate || '', birthYear: m.birthYear || '', ageApprox: m.ageApprox || '', gender: m.gender, relation: m.relation || '',
      education: m.education || '', occupation: m.occupation || '', mobile: m.mobile || '', bloodGroup: m.bloodGroup === 'इतर' ? (m.bloodOther || 'इतर') : (m.bloodGroup || ''),
      diseases: hasDis ? ((H.dis || {})[k] || []) : [], diseaseOther: hasDis ? ((H.disOther || {})[k] || '') : '',
      pregnant: G.w1549.indexOf(m) >= 0 && H.pregYes ? (H.pregYes === 'होय' && (H.preg || []).indexOf(k) >= 0 ? 'होय' : 'नाही') : '',
      lactating: G.under2.length && (H.lact || []).indexOf(k) >= 0 ? 'होय' : '',
      disabilityType: hasDb ? (db.type || 'इतर') : '', disabilityPct: hasDb ? (db.pct || '') : '', udid: hasDb ? (db.udid || '') : '',
      hbTested: G.women.indexOf(m) >= 0 ? (hb.tested || '') : '', hbValue: hb.tested === 'होय' ? (hb.value || '') : '', hbDate: hb.tested === 'होय' ? (hb.date || '') : '',
      malnutrition: G.c06.indexOf(m) >= 0 ? (ml.status || '') : '', weightKg: G.c06.indexOf(m) >= 0 ? (ml.w || '') : '', heightCm: G.c06.indexOf(m) >= 0 ? (ml.ht || '') : '',
      bachatGat: G.w18.indexOf(m) >= 0 ? (S.bg[k] || '') : '', bachatGatName: G.w18.indexOf(m) >= 0 && S.bg[k] === 'होय' ? (S.bgName[k] || '').trim() : '',
      ayushman: F('ayushman').show ? (S.ay[k] ? 'होय' : (S.ayTouched ? 'नाही' : '')) : '', voterPlace: a !== null && a >= 18 ? (S.voter[k] || '') : ''
    };
  });
  const alt = D.altMobile && D.altMobile !== 'इतर' ? D.altMobile : (D.altMobileText || '');
  return {
    clientId: D.id, startTime: D.startTime, village: D.village || 'वडगाव', ward: String(D.ward), wardSource: D.wardSource, atHome: D.atHome,
    gps: D.gps ? { lat: D.gps.lat, lng: D.gps.lng, acc: D.gps.acc } : null,
    building: D.building.trim(), area: D.area.trim(), houseNo: String(D.houseNo || '').trim(),
    members: members, altMobile: alt, waste: S.waste || '',
    ration: S.ration || '', rationPlace: S.ration === 'होय' ? (S.rationPlace || '') : '', rationGrain: S.rationPlace === 'वडगाव' ? (S.grain || '') : '', rationOnline: S.rationPlace === 'वडगाव' ? (S.online || '') : '',
    guidance: F('guidance').show ? (D.g || []) : [], visitNote: D.visitNote, nextVisit: D.nextVisit
  };
}
async function submitSurvey(btn) {
  btn.disabled = true; btn.textContent = 'लोकेशन तपासत आहे…';
  let fix;
  try { fix = await ensureLocation(); } catch (e) { toast(e.message, true); btn.disabled = false; btn.textContent = 'माहिती जमा करा'; return; }
  D.gps = { lat: fix.lat, lng: fix.lng, acc: fix.acc };
  const payload = buildPayload(), keep = Object.assign({}, D);
  btn.textContent = 'पाठवत आहे…';
  let r = null;
  try {
    r = CZ ? await api('citizen.submit', { token: CZ.token, payload: payload }, { noAuth: true }) : await api('family.create', payload);
  } catch (e) {
    if (!e.net) { toast(e.message, true); btn.disabled = false; btn.textContent = 'माहिती जमा करा'; return; }
    const ob = outbox(); ob.push(CZ ? { kind: 'citizen', token: CZ.token, payload: payload, at: nowStr(), head: payload.members[0].name } : { kind: 'family', payload: payload, at: nowStr(), head: payload.members[0].name });
    store.set('outbox', ob); syncUI();
  }
  D = null; store.del(draftKey());
  if (CZ) return citizenDone(r);
  afterSubmit(keep, r);
}
function afterSubmit(keep, r) {
  if (r && keep.building) {
    const exists = (META.places || []).some(p => p.name === keep.building && p.ward === keep.ward);
    if (!exists) { META.places.push({ id: '', village: keep.village, ward: keep.ward, area: keep.area, type: 'इमारत / सोसायटी / चाळ', name: keep.building }); store.set('meta', META); }
  }
  if (r && keep.area && !(META.places || []).some(p => p.area === keep.area && p.ward === keep.ward)) { META.places.push({ id: '', village: keep.village, ward: keep.ward, area: keep.area, type: 'परिसर', name: keep.area }); store.set('meta', META); }
  show('<div class="card center"><svg class="check" viewBox="0 0 84 84"><circle cx="42" cy="42" r="38"/><path d="M26 43l11 11 22-24"/></svg>' +
    (r ? '<h2>सर्वेक्षण जतन झाले</h2><p style="font-size:22px;margin:4px 0"><b>' + esc(r.familyId) + '</b></p><p class="muted">सर्वेक्षण क्र. ' + esc(r.surveyNo) + ' · काम-गुण ' + esc(r.points) + '</p>'
      : '<h2>फॉर्म फोनवर सुरक्षित</h2><p class="muted">इंटरनेट मिळताच हा फॉर्म आपोआप सर्वरवर पाठवला जाईल.</p>') +
    '<div class="row" style="justify-content:center;margin-top:16px"><button class="btn" id="nextHouse">याच परिसरात पुढील घर</button><a class="btn ghost" href="#home">मुख्य पान</a>' +
    (r && canView() ? '<a class="btn ghost" href="#family-' + esc(r.familyId) + '">कुटुंब पहा</a>' : '') + '</div></div>');
  $('#nextHouse').onclick = () => { D = newDraft(keep); saveD(); renderWizard(); };
}

/* ---------- नागरिक मोड (लिंकद्वारे स्वतः फॉर्म) ---------- */
async function citizenMode(token) {
  $('#nav').classList.add('hide');
  const top = $('#top'); top.classList.remove('hide');
  $('#who').textContent = 'कुटुंब सर्वेक्षण'; $('#btnProfile').classList.add('hide');
  CZ = { token: token, meta: store.get('cz_' + token.slice(0, 12), null) };
  syncUI();
  if (store.get('cz_done_' + token.slice(0, 12), false)) { hideSplash(); return citizenDone(null, true); }
  try {
    const m = await api('citizen.open', { token: token }, { noAuth: true });
    CZ.meta = m; store.set('cz_' + token.slice(0, 12), m);
  } catch (e) {
    if (!(e.net && CZ.meta)) {
      hideSplash();
      show('<div class="login"><img class="logo-big" src="assets/mmp-logo-256.webp" alt=""><div class="card center"><h2>लिंक उघडता आली नाही</h2><p>' + esc(e.message) + '</p></div>' + guidesHtml() + '</div>');
      return;
    }
  }
  hideSplash();
  D = store.get(draftKey(), null);
  if (D) return renderWizard();
  show('<div class="login"><img class="logo-big" src="assets/mmp-logo-256.webp" alt="मोरया महिला प्रतिष्ठान"><h1 class="center">नमस्कार!</h1>' +
    '<div class="card"><p>मोरया महिला प्रतिष्ठान, वडगाव मावळ यांच्या <b>कुटुंब सर्वेक्षण व आरोग्य जनजागृती</b> उपक्रमासाठी आपल्या कुटुंबाची माहिती भरा.</p>' +
    (CZ.meta.label ? '<p class="addr">' + esc(CZ.meta.label) + '</p>' : '') +
    '<ul class="muted" style="padding-left:18px"><li>फॉर्म ४ छोट्या पानांचा आहे; ५–७ मिनिटे लागतील.</li><li>ही लिंक फक्त एकदाच वापरता येते, आणि ' + esc(niceDate(CZ.meta.expires)) + ' पर्यंत वैध आहे.</li>' +
    '<li>माहिती जमा करण्यासाठी फोनचे लोकेशन चालू असावे.</li><li>भरलेली माहिती संस्थेकडे सुरक्षित राहते; ती इतर कोणालाही दिसत नाही.</li></ul>' +
    '<button class="btn wide big" id="czGo">माहिती भरण्यास सुरुवात करा</button></div>' + guidesHtml() + '</div>');
  $('#czGo').onclick = () => { D = newDraft(); saveD(); renderWizard(); };
}
function citizenDone(r, already) {
  if (CZ) store.set('cz_done_' + CZ.token.slice(0, 12), true);
  store.del('cz_' + (CZ ? CZ.token.slice(0, 12) : ''));
  show('<div class="login"><div class="card center"><svg class="check" viewBox="0 0 84 84"><circle cx="42" cy="42" r="38"/><path d="M26 43l11 11 22-24"/></svg>' +
    '<h2>धन्यवाद!</h2><p>' + (already ? 'या लिंकवरून आपली माहिती आधीच जमा झाली आहे.' : r ? 'आपल्या कुटुंबाची माहिती संस्थेकडे जमा झाली आहे. संस्थेचे कार्यकर्ते पडताळणी करतील.' : 'माहिती फोनवर सुरक्षित आहे; इंटरनेट मिळताच आपोआप जमा होईल. कृपया हे पान इंटरनेट येईपर्यंत बंद करू नका.') + '</p></div>' + guidesHtml() + '</div>');
}

/* ---------- नागरिक लिंक व्यवस्थापन ---------- */
async function renderLinks() {
  const base = location.origin + location.pathname;
  show('<h1>नागरिक लिंक</h1><p class="muted">ज्या घरी प्रत्यक्ष जाता येत नाही, त्या कुटुंबाला ही लिंक पाठवा. प्रत्येक लिंक एकाच कुटुंबासाठी, एकदाच वापरता येते आणि ठरलेल्या दिवसांनंतर बंद होते. नागरिकाला फक्त फॉर्म भरता येतो; कोणतीही माहिती पाहता येत नाही.</p>' +
    '<div class="card" id="lf"><div class="grid2">' + field('कुटुंब प्रमुखाचे नाव (ओळखीसाठी)', '<input data-f="label" placeholder="उदा. रमेश पाटील, निसर्ग सोसायटी">') +
    field('त्यांचा मोबाईल (WhatsApp साठी, ऐच्छिक)', '<input data-f="mobile" inputmode="numeric" maxlength="10">') + '</div>' +
    field('लिंक किती दिवस चालेल?', radios('days', ['1', '3', '7', '15', '30'], '7', false)) + '<button class="btn" id="lMake">लिंक तयार करा</button><div id="lOut"></div></div><h2>माझ्या लिंक</h2><div id="ll"><div class="sk"></div></div>');
  const O = { days: '7' }; bindForm($('#lf'), O);
  const waText = url => 'नमस्कार! मोरया महिला प्रतिष्ठान, वडगाव मावळ यांच्या कुटुंब सर्वेक्षणासाठी आपल्या कुटुंबाची माहिती या लिंकवर भरा: ' + url;
  $('#lMake').onclick = () => busy($('#lMake'), async () => {
    const r = await api('invite.create', { label: [O.label, O.mobile].filter(Boolean).join(' · '), days: O.days });
    const url = base + '?c=' + r.token, mob = digits(O.mobile || '').replace(/\D/g, '');
    setH('#lOut', '<div class="addr" style="margin-top:12px;word-break:break-all">' + esc(url) + '</div><div class="row" style="margin-top:10px"><button class="btn small" id="lCopy">लिंक कॉपी करा</button>' +
      '<a class="btn small saf" target="_blank" rel="noopener" href="https://wa.me/' + (mob.length === 10 ? '91' + mob : '') + '?text=' + encodeURIComponent(waText(url)) + '">' + ICON.wa + 'WhatsApp वर पाठवा</a></div><p class="tiny">मुदत: ' + esc(niceDate(r.expires)) + '</p>');
    $('#lCopy').onclick = () => navigator.clipboard.writeText(url).then(() => toast('लिंक कॉपी झाली')).catch(() => toast('कॉपी झाली नाही; लिंक दाबून धरून कॉपी करा', true));
    loadList();
  });
  const loadList = () => api('invite.list', {}).then(list => {
    setH('#ll', list.length ? '<div class="list">' + list.map(l => '<div class="it"><div class="row sp"><span class="t">' + esc(l.label || '(ओळख नाही)') + '</span><span class="pill ' + (l.status === 'वापरली' ? 'ok' : l.status === 'सक्रिय' ? 'warn' : 'bad') + '">' + esc(l.status === 'वापरली' ? 'माहिती जमा' : l.status) + '</span></div>' +
      '<div class="tiny">' + esc(l.id + ' · ' + niceDate(l.created) + ' · मुदत ' + niceDate(l.expires) + (isAdmin() ? ' · ' + l.createdByName : '')) + (l.familyId ? ' · <a href="#family-' + esc(l.familyId) + '">' + esc(l.familyId) + '</a>' : '') + '</div>' +
      (l.token ? '<div class="row" style="margin-top:6px"><button class="btn ghost small" data-cp="' + esc(base + '?c=' + l.token) + '">कॉपी</button><a class="btn ghost small" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(waText(base + '?c=' + l.token)) + '">WhatsApp</a><button class="btn ghost small" data-cx="' + esc(l.id) + '">रद्द करा</button></div>' : '') + '</div>').join('') + '</div>' : '<div class="empty">अजून लिंक तयार केलेली नाही.</div>');
    $$('[data-cp]').forEach(b => { b.onclick = () => navigator.clipboard.writeText(b.dataset.cp).then(() => toast('लिंक कॉपी झाली')).catch(() => {}); });
    $$('[data-cx]').forEach(b => { b.onclick = async () => { if (await ask('ही लिंक रद्द करायची?', 'रद्द करा')) busy(b, async () => { await api('invite.cancel', { id: b.dataset.cx }); loadList(); }); }; });
  }).catch(e => { setH('#ll', '<div class="empty">' + esc(e.message) + '</div>'); });
  loadList();
}

/* ---------- कुटुंब यादी व शोध ---------- */
async function renderFamilies() {
  show('<h1>कुटुंबे</h1><input id="fq" placeholder="नाव, मोबाईल, क्रमांक, इमारत, परिसर…" style="margin-bottom:12px"><div class="list" id="fl"><div class="sk"></div><div class="sk" style="margin-top:8px"></div></div>');
  let all = [];
  const draw = () => {
    const q = digits($('#fq').value.trim().toLowerCase());
    const it = q ? all.filter(f => (f.id + ' ' + f.headName + ' ' + f.placeName + ' ' + f.houseNo + ' ' + f.area).toLowerCase().indexOf(q) >= 0) : all;
    setH('#fl', it.length ? it.map(famItem).join('') : '<div class="empty">' + (all.length ? 'जुळणारे कुटुंब नाही.' : 'अजून एकही कुटुंब नाही.') + '</div>');
  };
  $('#fq').addEventListener('input', draw);
  try { all = (await api('family.list', { limit: 1000 })).items; draw(); } catch (e) { setH('#fl', '<div class="empty">' + esc(e.message) + '</div>'); }
}
const FLAGS_ALL = [['women', 'महिला (18+)'], ['child06', '0–6 वयाची बालके'], ['age619', '6–19 वयोगट'], ['elderly', 'ज्येष्ठ (60+)'], ['noAyushman', 'आयुष्मान कार्ड नाही'],
  ['noVoter', 'मतदान कार्ड नाही (18+)'], ['newVoter', 'नवीन मतदार (17+)'], ['bachatGat', 'बचत गट सदस्या'], ['noBachatGat', 'बचत गटात नसलेल्या महिला']];
const FLAGS_HEALTH = [['pregnant', 'गर्भवती'], ['lactating', 'स्तनदा माता'], ['disease', 'दीर्घकालीन आजार'], ['disability', 'दिव्यांगत्व'], ['hbLow', 'Hb कमी (रक्तक्षय)'], ['malnutrition', 'कुपोषण'], ['blood', 'रक्त गट नोंद']];
let SQ = { flags: [] };
function renderSearch() {
  const flags = FLAGS_ALL.concat(isFull() ? FLAGS_HEALTH : []);
  const auto = SQ.auto; delete SQ.auto;
  show('<h1>शोध</h1><p class="muted">कोणतीही एक किंवा अनेक अटी एकत्र लावा.</p><div class="card" id="sf">' +
    field('शब्द', inp('q', SQ.q, 'placeholder="नाव, मोबाईल, क्रमांक, इमारत, घर क्र."')) +
    '<div class="grid2">' + field('प्रभाग', sel('ward', wardNos(), SQ.ward, 'सर्व')) + field('गाव', sel('village', VILLAGES.map(v => v.name), SQ.village, 'सर्व')) +
    field('लिंग', sel('gender', L.gender, SQ.gender, 'सर्व')) + field('वय', '<div class="row" style="flex-wrap:nowrap"><input data-f="ageMin" inputmode="numeric" placeholder="पासून" value="' + esc(SQ.ageMin || '') + '"><input data-f="ageMax" inputmode="numeric" placeholder="पर्यंत" value="' + esc(SQ.ageMax || '') + '"></div>') +
    (isAdmin() ? field('जबाबदार कार्यकर्ता', '<select data-f="ownerId"><option value="">सर्व</option>' + (META.users || []).map(u => '<option value="' + esc(u.id) + '"' + (SQ.ownerId === u.id ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('') + '</select>') +
      field('सर्वेक्षण दिनांक', '<div class="row" style="flex-wrap:nowrap"><input type="date" data-f="from" value="' + esc(SQ.from || '') + '"><input type="date" data-f="to" value="' + esc(SQ.to || '') + '"></div>') : '') + '</div>' +
    '<div class="fl" style="font-weight:600;margin-bottom:6px">सदस्यांच्या अटी</div><div class="chips">' + flags.map(f => '<label class="chip"><input type="checkbox" data-arr="flags" value="' + f[0] + '"' + (SQ.flags.indexOf(f[0]) >= 0 ? ' checked' : '') + '><span>' + f[1] + '</span></label>').join('') + '</div>' +
    '<div class="row" style="margin-top:14px"><button class="btn" id="sgo">शोधा</button><button class="btn ghost" id="sclr">अटी पुसा</button></div></div><div id="sres"></div>');
  bindForm($('#sf'), SQ);
  $('#sclr').onclick = () => { SQ = { flags: [] }; renderSearch(); };
  const go = () => busy($('#sgo'), async () => {
    const r = await api('family.list', Object.assign({}, SQ, { limit: 300 }));
    setH('#sres', '<h3>' + r.total + ' कुटुंबे' + (r.total > r.items.length ? ' (पहिली ' + r.items.length + ')' : '') + '</h3><div class="list">' + (r.items.map(famItem).join('') || '<div class="empty">काहीही सापडले नाही.</div>') + '</div>');
  });
  $('#sgo').onclick = go;
  if (auto) go();
}

/* ---------- कुटुंब तपशील ---------- */
function callBtns(fid, which, num, full) {
  if (!num) return '';
  if (full && /^\d{10}$/.test(num)) return '<span class="callbtns"><a class="icb" href="tel:' + num + '" aria-label="कॉल">' + ICON.call + '</a><a class="icb wa" href="https://wa.me/91' + num + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.wa + '</a></span>';
  return '<span class="callbtns"><button class="icb" data-ph="' + esc(which) + '" data-via="call" aria-label="कॉल">' + ICON.call + '</button><button class="icb wa" data-ph="' + esc(which) + '" data-via="wa" aria-label="WhatsApp">' + ICON.wa + '</button></span>';
}
async function renderFamily(id) {
  show('<div class="sk" style="min-height:160px"></div>');
  const r = await api('family.get', { id: id });
  const f = r.family, A = r.canSeeHealth, ADM = r.isAdmin;
  const active = r.members.filter(m => m.status === 'सक्रिय');
  show('<div class="row sp"><h1 style="margin:0">' + esc(f.headName) + '</h1><span class="pill">' + esc(f.id) + '</span></div>' +
    (f.status === 'हटवलेले' ? '<p class="pill bad">हे कुटुंब हटवलेले आहे</p>' : '') +
    (f.status === 'पडताळणी प्रलंबित' ? '<div class="card" style="border-color:var(--gold);margin-top:10px"><b>नागरिकाने लिंकवरून भरलेली माहिती — पडताळणी प्रलंबित</b>' +
      (ADM ? '<div class="row" style="margin-top:10px"><button class="btn" id="vOk">पडताळले — स्वीकारा</button><button class="btn ghost" id="vNo">नाकारा</button></div>' : '<div class="tiny">ॲडमिन पडताळणी करेल.</div>') + '</div>' : '') +
    '<div class="card" style="margin-top:10px"><dl class="kv"><dt>पत्ता</dt><dd>' + esc(addrOf(f) || '—') + '</dd><dt>गाव / प्रभाग</dt><dd>' + esc(f.village + ' (' + f.pin + ') — प्रभाग ' + f.ward) + ' <span class="tiny">' + esc(f.wardSource) + '</span></dd>' +
    '<dt>मोबाईल</dt><dd><span class="row" style="gap:8px">' + esc(f.mobile || '—') + callBtns(f.id, 'family', f.mobile, A) + '</span></dd>' +
    (f.altMobile ? '<dt>पर्यायी</dt><dd><span class="row" style="gap:8px">' + esc(f.altMobile) + callBtns(f.id, 'alt', f.altMobile, A) + '</span></dd>' : '') +
    '<dt>सर्वेक्षण</dt><dd>' + esc(f.surveyNo + ' · ' + niceDate(f.created) + ' · ' + f.createdByName + (f.source && f.source !== 'कार्यकर्ता' ? ' · ' + f.source : '')) + '</dd><dt>जबाबदार</dt><dd>' + esc(f.ownerName) + '</dd>' +
    (A && f.lat ? '<dt>लोकेशन</dt><dd><a href="https://www.google.com/maps?q=' + encodeURIComponent(f.lat + ',' + f.lng) + '" target="_blank" rel="noopener">नकाशावर पहा</a> <span class="tiny">±' + esc(f.acc) + ' मी. · घरी: ' + esc(f.atHome) + '</span></dd>' : '') +
    '<dt>रेशनकार्ड</dt><dd>' + esc([f.ration, f.rationPlace, f.rationGrain ? 'धान्य: ' + f.rationGrain : '', f.rationOnline ? 'ऑनलाईन: ' + f.rationOnline : ''].filter(Boolean).join(' · ') || '—') + '</dd>' +
    (f.waste ? '<dt>कचरा</dt><dd>' + esc(f.waste) + '</dd>' : '') + '<dt>मार्गदर्शन</dt><dd>' + esc(f.guidance || '—') + '</dd></dl></div>' +
    (f.status === 'सक्रिय' ? '<div class="row" style="margin-bottom:14px"><button class="btn" id="addVisit">भेट नोंदवा</button><button class="btn ghost" id="addMember">सदस्य जोडा</button><button class="btn ghost" id="editFam">कुटुंब माहिती बदल</button>' +
      (ADM ? '<button class="btn ghost" id="ownerFam">कार्यकर्ता बदला</button>' : '') + '<button class="btn ghost" id="delFam">कुटुंब हटवा</button></div>' + (ADM ? '' : '<p class="tiny">बदल व हटवणे ॲडमिनच्या मंजुरीनंतर लागू होतात.</p>') : '') +
    '<h2>सदस्य (' + active.length + ')</h2>' + r.members.map(m => memberView(f, m, A)).join('') +
    '<h2>भेटी</h2>' + (r.visits.map(v => '<div class="card"><div class="row sp"><b>' + esc(v.purpose) + '</b><span class="tiny">' + esc(niceDate(v.date) + ' · ' + v.userName) + '</span></div>' +
      (v.topics ? '<div>विषय: ' + esc(v.topics) + '</div>' : '') + (v.present ? '<div>उपस्थित: ' + esc(v.present) + '</div>' : '') + (v.workDone ? '<div>काम: ' + esc(v.workDone) + '</div>' : '') +
      (v.notes ? '<div class="muted">' + esc(v.notes) + '</div>' : '') + (v.nextVisit ? '<span class="pill warn">पुढील भेट ' + esc(niceDate(v.nextVisit)) + '</span>' : '') + '</div>').join('') || '<div class="empty">भेट नोंद नाही.</div>') +
    (r.requests.length ? '<h2>बदल विनंत्या</h2>' + r.requests.map(q => '<div class="card"><b>' + esc(REQ_NAMES[q.type] || q.type) + '</b> <span class="pill ' + (q.status === 'मंजूर' ? 'ok' : q.status === 'नाकारले' ? 'bad' : 'warn') + '">' + esc(q.status) + '</span><div class="tiny">' + esc(niceDate(q.requested) + ' · ' + q.requestedByName + (q.note ? ' · ' + q.note : '')) + '</div></div>').join('') : ''));
  const re = () => renderFamily(id);
  $$('[data-ph]').forEach(b => { b.onclick = () => busy(null, async () => {
    const x = await api('family.phone', { familyId: f.id, which: b.dataset.ph, via: b.dataset.via });
    if (!x.mobile) throw new Error('मोबाईल क्रमांक नाही.');
    location.href = b.dataset.via === 'wa' ? 'https://wa.me/91' + x.mobile : 'tel:' + x.mobile;
  }); });
  if ($('#vOk')) $('#vOk').onclick = () => busy($('#vOk'), async () => { await api('family.verify', { id: f.id, approve: true }); toast('स्वीकारले'); re(); });
  if ($('#vNo')) $('#vNo').onclick = async () => { if (await ask('ही नागरिक नोंद नाकारायची?', 'नाकारा')) busy(null, async () => { await api('family.verify', { id: f.id, approve: false }); toast('नाकारले'); re(); }); };
  if ($('#addVisit')) $('#addVisit').onclick = () => visitModal(f, r.members, re);
  if ($('#addMember')) $('#addMember').onclick = () => memberModal(f, null, A, ADM, re);
  if ($('#editFam')) $('#editFam').onclick = () => familyModal(f, A, ADM, re);
  if ($('#delFam')) $('#delFam').onclick = () => reasonModal('कुटुंब हटवायचे?', 'family.delete', f.id, '', ADM, re);
  if ($('#ownerFam')) $('#ownerFam').onclick = () => ownerModal(f, re);
  $$('[data-medit]').forEach(b => { b.onclick = () => memberModal(f, r.members.find(m => m.id === b.dataset.medit), A, ADM, re); });
  $$('[data-mstat]').forEach(b => { b.onclick = () => statusModal(f, r.members.find(m => m.id === b.dataset.mstat), ADM, re); });
}
const REQ_NAMES = { 'family.edit': 'कुटुंब माहिती बदल', 'family.delete': 'कुटुंब हटवणे', 'member.add': 'नवीन सदस्य', 'member.edit': 'सदस्य माहिती बदल', 'member.status': 'सदस्य स्थिती बदल', 'member.delete': 'सदस्य नोंद हटवणे', 'family.owner': 'जबाबदार कार्यकर्ता बदल' };
function memberView(f, m, A) {
  const active = m.status === 'सक्रिय', tags = [];
  if (A) {
    if (m.bloodGroup) tags.push(['', 'रक्त गट ' + m.bloodGroup]);
    if (m.diseases || m.diseaseOther) tags.push(['bad', [m.diseases, m.diseaseOther].filter(Boolean).join(', ')]);
    if (m.pregnant === 'होय') tags.push(['warn', 'गर्भवती']);
    if (m.lactating === 'होय') tags.push(['warn', 'स्तनदा माता']);
    if (m.disabilityType) tags.push(['warn', 'दिव्यांग: ' + m.disabilityType + (m.disabilityPct ? ' ' + m.disabilityPct + '%' : '') + (m.udid ? ' · UDID ' + m.udid : '')]);
    if (m.hbValue) tags.push([m.hbLow ? 'bad' : 'ok', 'Hb ' + m.hbValue + (m.hbDate ? ' (' + m.hbDate + ')' : '')]);
    if (m.malnutrition === 'होय') tags.push(['bad', 'कुपोषण' + (m.weightKg ? ' · ' + m.weightKg + ' कि.ग्रॅ.' : '')]);
  } else if (m.hasHealth) tags.push(['', 'आरोग्य नोंद आहे (गोपनीय)']);
  if (m.bachatGatName) tags.push(['ok', 'बचत गट: ' + m.bachatGatName]);
  if (m.ayushman) tags.push([m.ayushman === 'होय' ? 'ok' : 'warn', 'आयुष्मान: ' + m.ayushman]);
  if (m.age !== null && m.age >= 18 && m.voterPlace) tags.push([m.voterPlace !== 'नाही' ? 'ok' : 'warn', 'मतदान कार्ड: ' + m.voterPlace]);
  return '<div class="card"' + (active ? '' : ' style="opacity:.65"') + '><div class="row sp" style="flex-wrap:nowrap;align-items:flex-start"><div><b>' + esc(m.srNo + '. ' + m.name) + '</b><div class="tiny">' +
    esc([m.birthDate || m.birthYear ? ageText(m) : '', m.gender, m.relation].filter(Boolean).join(' · ')) + '</div></div>' + (active ? (m.hasMobile ? callBtns(f.id, m.id, m.mobile, A) : '') : '<span class="pill bad">' + esc(m.status) + '</span>') + '</div>' +
    '<div class="muted" style="margin-top:4px">' + esc([m.education, m.occupation, m.mobile].filter(Boolean).join(' · ')) + '</div><div class="row" style="margin-top:7px;gap:6px">' + tags.map(t => '<span class="pill ' + t[0] + '">' + esc(t[1]) + '</span>').join('') + '</div>' +
    (active && f.status === 'सक्रिय' ? '<div class="row" style="margin-top:9px"><button class="btn ghost small" data-medit="' + esc(m.id) + '">माहिती बदल</button><button class="btn ghost small" data-mstat="' + esc(m.id) + '">स्थिती / हटवा</button></div>' : '') + '</div>';
}
async function sendReq(type, familyId, memberId, payload) {
  const r = await api('request.create', { type: type, familyId: familyId, memberId: memberId, payload: payload });
  toast(r.status === 'मंजूर' ? 'बदल जतन झाला' : 'विनंती ॲडमिनकडे तपासणीला पाठवली');
  return r;
}
function visitModal(f, members, done) {
  const V = { date: today(), purpose: '', topics: [], present: [], workDone: [], notes: '', nextVisit: '' };
  modal('<h2>भेट नोंद</h2><div id="vf"><div class="grid2">' + field('दिनांक', '<input type="date" data-f="date" value="' + V.date + '" max="' + today() + '">') + field('उद्देश', sel('purpose', L.purpose, '')) + '</div>' +
    field('घेतलेले विषय', checks('topics', L.guidance, [])) + field('उपस्थित सदस्य', checks('present', members.filter(m => m.status === 'सक्रिय').map(m => m.name), [])) +
    field('केलेले काम', checks('workDone', L.workDone, [])) + field('टीप', '<textarea data-f="notes" maxlength="800"></textarea>') + field('पुढील भेट', '<input type="date" data-f="nextVisit" min="' + today() + '">') + '</div>' +
    '<div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="vSave">जतन करा</button></div>', (box, close) => {
    bindForm($('#vf', box), V);
    startLocation();
    $('#vSave', box).onclick = () => busy($('#vSave', box), async () => {
      if (!V.purpose) throw new Error('उद्देश निवडा.');
      const g = freshFix();
      await api('visit.add', { familyId: f.id, date: V.date, purpose: V.purpose, topics: V.topics, present: V.present, workDone: V.workDone.join(', '), notes: V.notes, nextVisit: V.nextVisit, gps: g ? { lat: g.lat, lng: g.lng } : null });
      toast('भेट नोंदवली'); close(); done();
    });
  });
}
function memberForm(o, showHealth, healthLocked) {
  const f = (k, h) => field(FL[k], h);
  let h = f('name', inp('name', o.name)) + f('gender', radios('gender', L.gender, o.gender, false)) + '<div class="grid2">' +
    field('जन्म दिनांक', '<input type="date" data-f="birthDate" value="' + esc(o.birthDate || '') + '" max="' + today() + '">', o.birthDate || o.birthYear ? 'सध्या: ' + esc(ageText(o)) : '') +
    field('किंवा वय (वर्षे)', '<input data-f="age" inputmode="numeric" maxlength="3" placeholder="जन्म दिनांक माहीत नसल्यास">') +
    (o.relation !== 'स्वतः (प्रमुख)' ? f('relation', sel('relation', L.relation, o.relation)) : '') + f('education', sel('education', L.education, o.education)) + f('occupation', sel('occupation', L.occupation, o.occupation)) +
    field('मोबाईल', '<input data-f="mobileEditable" inputmode="numeric" maxlength="10" value="' + esc(o.mobileEditable || '') + '" placeholder="' + esc(o.mobileMasked ? 'सध्या ' + o.mobileMasked + ' — बदलायचा असल्यासच लिहा' : '') + '">') +
    f('bachatGat', sel('bachatGat', L.yn, o.bachatGat, 'लागू नाही')) + f('bachatGatName', inp('bachatGatName', o.bachatGatName)) +
    f('ayushman', sel('ayushman', L.yn, o.ayushman)) + f('voterPlace', sel('voterPlace', L.voter, o.voterPlace, 'लागू नाही (18 खालील)')) + '</div>';
  if (healthLocked) h += '<label class="chip" style="margin:6px 0 10px"><input type="checkbox" data-f="healthOn" data-rr' + (o.healthOn ? ' checked' : '') + '><span>आरोग्य माहिती अद्ययावत करायची आहे</span></label>' +
    (o.healthOn ? '<p class="tiny">आधीची आरोग्य माहिती गोपनीय आहे. येथे भरलेली नवी माहिती मंजुरीनंतर जुनी माहिती बदलेल.</p>' : '');
  if (showHealth || o.healthOn) {
    h += '<h3>आरोग्य</h3>' + '<div class="grid2">' + f('bloodGroup', sel('bloodGroup', L.blood, o.bloodGroup, '—')) + '</div>' + field(FL.diseases, checks('diseasesArr', L.disease, o.diseasesArr || [])) + field(FL.diseaseOther, inp('diseaseOther', o.diseaseOther)) +
      '<div class="grid2">' + f('pregnant', sel('pregnant', L.yn, o.pregnant, 'लागू नाही')) + f('lactating', sel('lactating', L.yn, o.lactating, 'लागू नाही')) +
      f('disabilityType', sel('disabilityType', L.disability, o.disabilityType, 'नाही')) + f('disabilityPct', inp('disabilityPct', o.disabilityPct, 'inputmode="numeric"')) + f('udid', sel('udid', L.udid, o.udid, '—')) +
      f('hbTested', sel('hbTested', L.ynk, o.hbTested, '—')) + f('hbValue', inp('hbValue', o.hbValue, 'inputmode="decimal"')) + f('hbDate', '<input type="month" data-f="hbDate" value="' + esc(o.hbDate || '') + '">') +
      f('malnutrition', sel('malnutrition', L.ynk, o.malnutrition, 'लागू नाही')) + f('weightKg', inp('weightKg', o.weightKg, 'inputmode="decimal"')) + f('heightCm', inp('heightCm', o.heightCm, 'inputmode="decimal"')) + '</div>';
  }
  return h;
}
function memberModal(f, m, A, ADM, done) {
  const isNew = !m;
  const O = Object.assign({}, m || {});
  if (!isNew) { O.diseasesArr = O.diseases ? O.diseases.split(', ').filter(Boolean) : []; if (A) O.mobileEditable = O.mobile; else O.mobileMasked = O.mobile; }
  const lockHealth = !A && !isNew;
  const draw = box => { $('#mf', box).innerHTML = memberForm(O, A || isNew, lockHealth); };
  modal('<h2>' + (isNew ? 'नवीन सदस्य' : 'सदस्य माहिती बदल — ' + esc(m.name)) + '</h2><div id="mf"></div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="mSave">' + (ADM ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    draw(box);
    bindForm($('#mf', box), O, t => {
      if (t.dataset.f === 'age') { const a = parseInt(t.value, 10); O.birthYear = isNaN(a) ? '' : String(new Date().getFullYear() - a); O.ageApprox = 'होय'; O.birthDate = ''; O._ageSet = true; }
      if (t.dataset.f === 'birthDate') { O.birthYear = O.birthDate ? O.birthDate.slice(0, 4) : ''; O.ageApprox = ''; O._ageSet = true; }
    }, () => draw(box));
    $('#mSave', box).onclick = () => busy($('#mSave', box), async () => {
      const keys = ['name', 'gender', 'relation', 'education', 'occupation', 'bachatGat', 'bachatGatName', 'ayushman', 'voterPlace'];
      const health = A || isNew || O.healthOn;
      if (health) keys.push('bloodGroup', 'diseaseOther', 'pregnant', 'lactating', 'disabilityType', 'disabilityPct', 'udid', 'hbTested', 'hbValue', 'hbDate', 'malnutrition', 'weightKg', 'heightCm');
      const p = {};
      keys.forEach(k => { if (O[k] !== undefined) p[k] = O[k]; });
      if (health) p.diseases = O.diseasesArr || [];
      if (O._ageSet || isNew) { p.birthDate = O.birthDate || ''; p.birthYear = O.birthYear || ''; p.ageApprox = O.ageApprox || ''; }
      const mob = digits(String(O.mobileEditable || '').trim());
      if (A ? mob !== (m ? m.mobile : '') : mob) { if (mob && !/^\d{10}$/.test(mob)) throw new Error('मोबाईल १० अंकी असावा.'); p.mobile = mob; }
      if (isNew) { if (!p.name) throw new Error('नाव लिहा.'); if (!p.gender) throw new Error('लिंग निवडा.'); if (!p.birthYear && !p.birthDate) throw new Error('जन्म दिनांक किंवा वय लिहा.'); }
      await sendReq(isNew ? 'member.add' : 'member.edit', f.id, isNew ? '' : m.id, p);
      close(); done();
    });
  });
}
function statusModal(f, m, ADM, done) {
  const O = { status: '', statusDate: today(), statusNote: '' };
  modal('<h2>स्थिती बदल — ' + esc(m.name) + '</h2><div id="sf2">' + field('नवीन स्थिती', sel('status', ['स्थलांतरित', 'विवाहानंतर इतरत्र', 'मृत्यू', 'चुकीची नोंद (हटवले)'], '')) +
    field('दिनांक', '<input type="date" data-f="statusDate" value="' + today() + '" max="' + today() + '">') + field('टीप / कारण', inp('statusNote', '')) + '</div>' +
    '<p class="tiny">सदस्य कायमचा पुसला जात नाही; इतिहासासाठी स्थितीसह जपला जातो.</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="stSave">' + (ADM ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    bindForm($('#sf2', box), O);
    $('#stSave', box).onclick = () => busy($('#stSave', box), async () => {
      if (!O.status) throw new Error('स्थिती निवडा.');
      if (O.status === 'चुकीची नोंद (हटवले)') await sendReq('member.delete', f.id, m.id, { reason: O.statusNote });
      else await sendReq('member.status', f.id, m.id, O);
      close(); done();
    });
  });
}
function familyModal(f, A, ADM, done) {
  const O = Object.assign({}, f, { mobile: A ? f.mobile : '', altMobile: A ? f.altMobile : '', guidanceArr: f.guidance ? f.guidance.split(', ') : [] });
  const draw = box => {
    $('#ff', box).innerHTML = '<div class="grid2">' + field('प्रभाग', sel('ward', wardNos(), O.ward, 'निवडा', true)) + (O.ward === KATVI_WARD ? field('गाव', sel('village', VILLAGES.map(v => v.name), O.village)) : '') +
      field(FL.placeName, inp('placeName', O.placeName)) + field(FL.area, inp('area', O.area)) + field(FL.houseNo, inp('houseNo', O.houseNo)) + field(FL.addressLine, inp('addressLine', O.addressLine)) +
      field('मोबाईल', inp('mobile', O.mobile, 'inputmode="numeric" maxlength="10"' + (A ? '' : ' placeholder="बदलायचा असल्यासच नवा क्रमांक"'))) + field('पर्यायी मोबाईल', inp('altMobile', O.altMobile, 'inputmode="numeric" maxlength="10"' + (A ? '' : ' placeholder="बदलायचा असल्यासच"'))) +
      field(FL.ration, sel('ration', L.yn, O.ration)) + field(FL.rationPlace, sel('rationPlace', ['वडगाव', 'मावळ', 'इतर'], O.rationPlace, '—')) + field(FL.rationGrain, sel('rationGrain', L.yn, O.rationGrain, '—')) + field(FL.rationOnline, sel('rationOnline', L.ynk, O.rationOnline, '—')) +
      field(FL.waste, sel('waste', L.waste, O.waste, '—')) + '</div>' + field(FL.guidance, checks('guidanceArr', L.guidance, O.guidanceArr));
  };
  modal('<h2>कुटुंब माहिती बदल</h2><div id="ff"></div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="fSave">' + (ADM ? 'जतन करा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    draw(box);
    bindForm($('#ff', box), O, t => { if (t.dataset.f === 'ward') O.village = O.ward === KATVI_WARD ? O.village : 'वडगाव'; }, () => draw(box));
    $('#fSave', box).onclick = () => busy($('#fSave', box), async () => {
      const keys = ['village', 'ward', 'placeName', 'area', 'houseNo', 'addressLine', 'ration', 'rationPlace', 'rationGrain', 'rationOnline', 'waste'];
      const p = {};
      keys.forEach(k => { if (String(O[k] || '') !== String(f[k] || '')) p[k] = O[k] || ''; });
      const g = (O.guidanceArr || []).join(', '); if (g !== (f.guidance || '')) p.guidance = O.guidanceArr;
      ['mobile', 'altMobile'].forEach(k => { const v = digits(String(O[k] || '').trim()); if (A ? v !== (f[k] || '') : v) { if (v && !/^\d{10}$/.test(v)) throw new Error('मोबाईल १० अंकी असावा.'); p[k] = v; } });
      if (!Object.keys(p).length) throw new Error('कोणताही बदल केलेला नाही.');
      await sendReq('family.edit', f.id, '', p); close(); done();
    });
  });
}
function reasonModal(title, type, fid, mid, ADM, done) {
  const O = { reason: '' };
  modal('<h2>' + esc(title) + '</h2><div id="rf">' + field('कारण', '<textarea data-f="reason" maxlength="300"></textarea>') + '</div><p class="tiny">नोंद कायमची पुसली जात नाही; "हटवलेले" म्हणून इतिहासात राहते.</p><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="rSave">' + (ADM ? 'हटवा' : 'विनंती पाठवा') + '</button></div>', (box, close) => {
    bindForm($('#rf', box), O);
    $('#rSave', box).onclick = () => busy($('#rSave', box), async () => { if (!O.reason.trim()) throw new Error('कारण लिहा.'); await sendReq(type, fid, mid, O); close(); done(); });
  });
}
function ownerModal(f, done) {
  const O = { ownerId: f.ownerId };
  modal('<h2>जबाबदार कार्यकर्ता बदला</h2><p class="tiny">नवीन कार्यकर्त्याला हे कुटुंब दिसू लागेल.</p><div id="of">' + field('कार्यकर्ता', '<select data-f="ownerId">' + (META.users || []).map(u => '<option value="' + esc(u.id) + '"' + (u.id === f.ownerId ? ' selected' : '') + '>' + esc(u.name + ' (' + u.role + ')') + '</option>').join('') + '</select>') + '</div>' +
    '<div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="oSave">जतन करा</button></div>', (box, close) => {
    bindForm($('#of', box), O);
    $('#oSave', box).onclick = () => busy($('#oSave', box), async () => { await sendReq('family.owner', f.id, '', O); close(); done(); });
  });
}

/* ---------- कामाची आकडेवारी ---------- */
let STP = 'आज';
async function renderStats() {
  const per = { 'आज': today(), 'हा आठवडा': addDays(-6), 'हा महिना': today().slice(0, 8) + '01', 'एकूण': '' };
  show('<h1>कामाचा आढावा</h1><div class="chips" id="per">' + Object.keys(per).map(k => '<label class="chip"><input type="radio" name="per" value="' + k + '"' + (k === STP ? ' checked' : '') + '><span>' + k + '</span></label>').join('') + '</div>' +
    '<div id="stbox" style="margin-top:12px"><div class="sk" style="min-height:180px"></div></div>' +
    '<details class="card soft"><summary><b>काम-गुण कसे ठरतात?</b></summary><p>फक्त कुटुंबांची संख्या मोजली तर मोठी कुटुंबे भरणाऱ्यांचे काम कमी दिसते. म्हणून:</p><ul><li>प्रत्येक कुटुंब: 5 गुण</li><li>प्रत्येक सदस्य: 2 गुण</li><li>प्रत्येक विशेष नोंद (आजार, दिव्यांगत्व, Hb आकडा, गर्भवती, स्तनदा, बालपोषण, बचत गट): 1 गुण</li><li>प्रत्येक पुढील भेट: 3 गुण</li></ul>' +
    '<p><b>सदस्य/तास</b> = नोंदलेले सदस्य ÷ फॉर्म भरण्याचा प्रत्यक्ष वेळ. उदा. 15 कुटुंबे × 3 सदस्य आणि 5 कुटुंबे × 9 सदस्य — दोघांचे 45 सदस्य, म्हणजे काम समान.</p><p class="tiny">नागरिकांनी लिंकवरून भरलेले फॉर्म पडताळणीनंतर लिंक पाठवणाऱ्याच्या कामात मोजले जातात.</p></details>');
  $$('#per input').forEach(i => { i.onchange = () => { STP = i.value; renderStats(); }; });
  const s = await api('stats', { from: per[STP] });
  const max = Math.max(1, ...s.list.map(x => x.points));
  const cell = (l, v, n) => '<td' + (n ? ' class="n"' : '') + ' data-l="' + l + '">' + v + '</td>';
  setH('#stbox', '<div class="card scroll"><table class="stack"><thead><tr><th>कार्यकर्ता</th><th class="n">कुटुंबे</th><th class="n">सदस्य</th><th class="n">काम-गुण</th><th class="n">वेळ (तास)</th><th class="n">सदस्य/तास</th><th class="n">भेटी</th><th class="n">पूर्णता</th><th class="n">परत</th></tr></thead><tbody>' +
    s.list.map(x => '<tr' + (x.id === SES.user.id ? ' style="background:#FFF7EA"' : '') + '><td data-l="कार्यकर्ता"><b>' + esc(x.name) + '</b><div class="bars" style="margin-top:5px;max-width:160px"><div class="b" style="grid-template-columns:minmax(0,1fr)"><i style="width:' + Math.max(2, Math.round(x.points * 100 / max)) + '%"></i></div></div></td>' +
      cell('कुटुंबे', x.families, 1) + cell('सदस्य', x.members, 1) + cell('काम-गुण', '<b>' + x.points + '</b>', 1) + cell('वेळ (तास)', x.hours, 1) + cell('सदस्य/तास', x.membersPerHour, 1) + cell('भेटी', x.visits, 1) + cell('पूर्णता', x.completeness + '%', 1) + cell('परत', x.returned, 1) + '</tr>').join('') +
    '</tbody></table></div>');
}

/* ---------- खाते ---------- */
function renderProfile() {
  const u = me();
  show('<h1>खाते</h1><div class="card"><dl class="kv"><dt>नाव</dt><dd>' + esc(u.name) + '</dd><dt>मोबाईल</dt><dd>' + esc(u.mobile) + '</dd><dt>भूमिका</dt><dd>' + esc(u.role) + '</dd>' +
    '<dt>परवानगी</dt><dd>' + esc(u.access || '') + '</dd><dt>खाते वैध</dt><dd>' + esc(u.validUntil ? niceDate(u.validUntil) + ' पर्यंत' : 'अमर्यादित') + '</dd></dl></div>' +
    '<div class="card" id="pf"><h3>पिन बदला</h3>' + field('जुना पिन', '<input type="password" inputmode="numeric" maxlength="6" data-f="oldPin">') + field('नवीन पिन', '<input type="password" inputmode="numeric" maxlength="6" data-f="newPin">') +
    '<button class="btn" id="pinGo">पिन बदला</button></div><div class="card row"><button class="btn ghost" id="refreshMeta">यादी पुन्हा आणा</button><button class="btn ghost" id="logout">लॉगआउट</button></div>' +
    '<div class="card soft">' + guidesHtml() + '</div>');
  const O = {}; bindForm($('#pf'), O);
  $('#pinGo').onclick = () => busy($('#pinGo'), async () => { await api('changePin', O); toast('पिन बदलला'); renderProfile(); });
  $('#refreshMeta').onclick = () => busy($('#refreshMeta'), async () => { await loadMeta(true); toast('अद्ययावत झाले'); });
  $('#logout').onclick = async () => {
    if (outbox().length && !(await ask('काही फॉर्म अजून पाठवायचे बाकी आहेत. लॉगआउट केल्यास ते पुन्हा लॉगिन केल्यावर पाठवले जातील. लॉगआउट करायचे?', 'लॉगआउट'))) return;
    try { await api('logout'); } catch (e) { /* */ }
    SES = null; META = null; store.del('session'); store.del('meta'); location.hash = 'home'; route();
  };
}

/* ---------- ॲडमिन: वापरकर्ते ---------- */
function validityHtml(O) {
  return field('लॉगिन किती काळ चालेल?', radios('validPick', L.validity.map(v => v[0]), O.validPick || 'अमर्यादित', true) +
    (O.validPick === 'दिनांक निवडा' ? '<input type="date" data-f="validUntil" min="' + today() + '" value="' + esc(O.validUntil || '') + '" style="margin-top:8px">' : ''),
    O.validUntil && O.validPick !== 'अमर्यादित' ? 'या दिनांकानंतर लॉगिन आपोआप बंद: ' + niceDate(O.validUntil) : '');
}
function validityOf(O) {
  const v = (L.validity.find(x => x[0] === O.validPick) || ['', 0])[1];
  if (v === 0) return '';
  if (v === 'date') return O.validUntil || '';
  if (String(v)[0] === 'm') return addMonths(Number(String(v).slice(1)));
  return addDays(Number(v));
}
function accessHtml(O, users) {
  return field('माहिती पाहण्याची परवानगी', radios('access', L.access, O.access, true)) +
    (/निवडलेल्या/.test(O.access || '') ? field('कोणाच्या कुटुंबांची माहिती दिसावी?', '<div class="chips">' + users.filter(u => u.id !== O.id).map(u => '<label class="chip"><input type="checkbox" data-arr="viewUsersArr" value="' + esc(u.id) + '"' + ((O.viewUsersArr || []).indexOf(u.id) >= 0 ? ' checked' : '') + '><span>' + esc(u.name) + '</span></label>').join('') + '</div>') : '') +
    '<p class="tiny" style="margin-top:-6px">मर्यादित: मोबाईल अर्धवट व आरोग्य तपशील लपलेले. पूर्ण: सर्व तपशील.</p>';
}
async function renderUsers() {
  show('<h1>वापरकर्ते</h1><div class="card" id="uf"></div><div id="ul"><div class="sk"></div></div>');
  const us = await api('users.list');
  const N = { role: 'कार्यकर्ता', access: 'स्वतःची माहिती — मर्यादित', validPick: 'अमर्यादित', viewUsersArr: [] };
  const drawAdd = () => {
    $('#uf').innerHTML = '<h3>नवीन वापरकर्ता</h3><div class="grid2">' + field('नाव', inp('name', N.name)) + field('मोबाईल', inp('mobile', N.mobile, 'inputmode="numeric" maxlength="10"')) +
      field('पिन (४–६ अंक)', inp('pin', N.pin, 'inputmode="numeric" maxlength="6"')) + field('भूमिका', radios('role', ['कार्यकर्ता', 'ॲडमिन'], N.role, true)) + '</div>' +
      (N.role === 'ॲडमिन' ? '<p class="tiny">ॲडमिनला सर्व माहिती, मंजुरी व सेटिंग्ज उपलब्ध असतात.</p>' : accessHtml(N, us)) + validityHtml(N) + '<button class="btn" id="uAdd">जोडा</button>';
    $('#uAdd').onclick = () => busy($('#uAdd'), async () => {
      await api('users.add', { name: N.name, mobile: digits(N.mobile || ''), pin: digits(N.pin || ''), role: N.role, access: N.access, viewUsers: N.viewUsersArr, validUntil: validityOf(N) });
      toast('वापरकर्ता जोडला — मोबाईल व पिन त्यांना कळवा'); await loadMeta(); renderUsers();
    });
  };
  bindForm($('#uf'), N, null, drawAdd);
  drawAdd();
  $('#ul').innerHTML = us.map(u => '<div class="card"><div class="row sp"><div><b>' + esc(u.name) + '</b> <span class="tiny">' + esc(u.mobile + ' · ' + u.id) + '</span></div><span class="pill ' + (u.status === 'सक्रिय' && !u.expired ? 'ok' : 'bad') + '">' + esc(u.expired ? 'मुदत संपली' : u.status) + '</span></div>' +
    '<div class="muted">' + esc(u.role === 'ॲडमिन' ? 'ॲडमिन' : u.access) + (u.viewUsers ? ' · ' + esc(u.viewUsers.split(', ').map(id => ((us.find(x => x.id === id) || {}).name || id)).join(', ')) : '') + '</div>' +
    '<div class="tiny">वैध: ' + esc(u.validUntil ? niceDate(u.validUntil) + ' पर्यंत' : 'अमर्यादित') + ' · शेवटचे लॉगिन: ' + esc(u.lastLogin ? niceDate(u.lastLogin) : '—') + '</div>' +
    (u.id === SES.user.id ? '<div class="tiny">(हे तुमचे खाते)</div>' : '<div class="row" style="margin-top:9px"><button class="btn ghost small" data-ed="' + u.id + '">बदल / परवानगी</button><button class="btn ghost small" data-tog="' + u.id + '" data-st="' + esc(u.status) + '">' + (u.status === 'सक्रिय' ? 'बंद करा' : 'सुरू करा') + '</button><button class="btn ghost small" data-del="' + u.id + '" data-n="' + esc(u.name) + '">हटवा</button></div>') + '</div>').join('');
  const re = async () => { await loadMeta(); renderUsers(); };
  $$('[data-tog]').forEach(b => { b.onclick = () => busy(b, async () => { await api('users.update', { id: b.dataset.tog, status: b.dataset.st === 'सक्रिय' ? 'बंद' : 'सक्रिय' }); re(); }); });
  $$('[data-del]').forEach(b => { b.onclick = async () => { if (!(await ask(b.dataset.n + ' यांचे खाते हटवायचे? त्यांनी केलेल्या नोंदी जपल्या जातील.', 'हटवा'))) return; busy(null, async () => { const r = await api('users.delete', { id: b.dataset.del }); toast(r.keptRecords ? 'खाते हटवले; नोंदी जपल्या' : 'खाते हटवले'); re(); }); }; });
  $$('[data-ed]').forEach(b => { b.onclick = () => {
    const u = us.find(x => x.id === b.dataset.ed);
    const O = { id: u.id, name: u.name, role: u.role, access: u.role === 'ॲडमिन' ? 'स्वतःची माहिती — मर्यादित' : u.access, viewUsersArr: u.viewUsers ? u.viewUsers.split(', ') : [], validPick: u.validUntil ? 'दिनांक निवडा' : 'अमर्यादित', validUntil: u.validUntil, pin: '' };
    modal('<h2>' + esc(u.name) + '</h2><div id="ue"></div><div class="acts"><button class="btn ghost" data-close>रद्द</button><button class="btn" id="ueS">जतन करा</button></div>', (box, close) => {
      const draw = () => { $('#ue', box).innerHTML = field('नाव', inp('name', O.name)) + field('भूमिका', radios('role', ['कार्यकर्ता', 'ॲडमिन'], O.role, true)) + (O.role === 'ॲडमिन' ? '' : accessHtml(O, us)) + validityHtml(O) + field('नवीन पिन (बदलायचा असल्यासच)', inp('pin', '', 'inputmode="numeric" maxlength="6"')); };
      draw(); bindForm($('#ue', box), O, null, draw);
      $('#ueS', box).onclick = () => busy($('#ueS', box), async () => {
        const d = { id: u.id, name: O.name, role: O.role, access: O.access, viewUsers: O.viewUsersArr, validUntil: validityOf(O) };
        if (O.pin) d.pin = digits(O.pin);
        await api('users.update', d); toast('जतन झाले'); close(); re();
      });
    });
  }; });
}

/* ---------- ॲडमिन: मंजुरी व पडताळणी ---------- */
let APS = 'नागरिक फॉर्म';
async function renderApprovals() {
  const tabs = ['नागरिक फॉर्म', 'प्रलंबित', 'मंजूर', 'नाकारले'];
  show('<h1>मंजुरी व पडताळणी</h1><div class="chips" id="aps">' + tabs.map(k => '<label class="chip"><input type="radio" name="aps" value="' + k + '"' + (k === APS ? ' checked' : '') + '><span>' + (k === 'प्रलंबित' ? 'प्रलंबित बदल' : k) + '</span></label>').join('') + '</div><div id="al" style="margin-top:12px"><div class="sk"></div></div>');
  $$('#aps input').forEach(i => { i.onchange = () => { APS = i.value; renderApprovals(); }; });
  if (APS === 'नागरिक फॉर्म') {
    const list = await api('verify.list', {});
    setH('#al', list.length ? '<p class="muted">नागरिकांनी लिंकवरून भरलेली कुटुंबे. उघडून तपासा व स्वीकारा किंवा नाकारा.</p><div class="list">' + list.map(famItem).join('') + '</div>' : '<div class="empty">पडताळणीसाठी काहीही प्रलंबित नाही.</div>');
    return;
  }
  const list = await api('requests.list', { status: APS });
  const val = v => { if (Array.isArray(v)) return v.join(', '); return v === undefined || v === null || v === '' ? '—' : String(v); };
  setH('#al', list.length ? list.map(r => {
    const keys = Object.keys(r.payload);
    return '<div class="card"><div class="row sp"><b>' + esc(r.typeName) + '</b><span class="pill ' + (r.status === 'मंजूर' ? 'ok' : r.status === 'नाकारले' ? 'bad' : 'warn') + '">' + esc(r.status) + '</span></div>' +
      '<div class="tiny"><a href="#family-' + esc(r.familyId) + '">' + esc(r.familyId + ' · ' + r.headName) + '</a>' + (r.memberName ? ' · सदस्य: ' + esc(r.memberName) : '') + ' · ' + esc(r.requestedByName + ' · ' + niceDate(r.requested)) + '</div>' +
      (keys.length ? '<div class="scroll"><table class="diff" style="margin-top:8px"><thead><tr><th>माहिती</th><th>आधी</th><th>नवी</th></tr></thead><tbody>' +
        keys.map(k => '<tr><td>' + esc(FL[k] || k) + '</td><td>' + esc(val(r.status === 'प्रलंबित' ? r.current[k] : r.before[k])) + '</td><td>' + esc(val(r.payload[k])) + '</td></tr>').join('') + '</tbody></table></div>' : '') +
      (r.status === 'प्रलंबित' ? '<div class="row" style="margin-top:10px"><input placeholder="टीप (ऐच्छिक)" data-note="' + r.id + '" style="flex:1;min-width:160px"><button class="btn" data-ok="' + r.id + '">मंजूर</button><button class="btn ghost" data-no="' + r.id + '">नाकारा</button></div>'
        : '<div class="tiny">' + esc((r.decidedBy || '') + ' · ' + niceDate(r.decided || '') + (r.note ? ' · ' + r.note : '')) + '</div>') + '</div>';
  }).join('') : '<div class="empty">काहीही नाही.</div>');
  const decide = (id, ok, b) => busy(b, async () => { await api('requests.decide', { id: id, approve: ok, note: ($('[data-note="' + id + '"]') || {}).value || '' }); toast(ok ? 'मंजूर केले' : 'नाकारले'); renderApprovals(); });
  $$('[data-ok]').forEach(b => { b.onclick = () => decide(b.dataset.ok, true, b); });
  $$('[data-no]').forEach(b => { b.onclick = () => decide(b.dataset.no, false, b); });
}

/* ---------- ॲडमिन: प्रभाग नकाशा ---------- */
const DEV = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };
function parseKml(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  const out = [];
  const coords = el => (el.textContent || '').trim().split(/\s+/).map(t => t.split(',').map(Number)).filter(c => c.length >= 2 && isFinite(c[0]) && isFinite(c[1])).map(c => [+c[0].toFixed(6), +c[1].toFixed(6)]);
  Array.from(doc.getElementsByTagName('Placemark')).forEach((pm, i) => {
    const nameEl = pm.getElementsByTagName('name')[0];
    const name = nameEl ? nameEl.textContent.trim() : '';
    const rings = [];
    Array.from(pm.getElementsByTagName('Polygon')).forEach(pg => { Array.from(pg.getElementsByTagName('coordinates')).forEach(c => { const r = coords(c); if (r.length >= 4) rings.push(r); }); });
    if (!rings.length) return;
    const src = name.replace(/[०-९]/g, d => DEV[d]);
    const num = (src.match(/(?:ward|प्रभाग|वार्ड|वॉर्ड)[^0-9]{0,6}(\d{1,3})/i) || [])[1] || '';
    out.push({ use: !!num, name: name || ('सीमा ' + (i + 1)), no: num, village: /कातवी|katvi/i.test(src) ? 'कातवी' : 'वडगाव', rings: rings, pts: rings.reduce((a, r) => a + r.length, 0) });
  });
  return out;
}
function loadJsZip() {
  return window.JSZip ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'assets/jszip.min.js'; s.onload = res; s.onerror = () => rej(new Error('KMZ वाचणारे साधन लोड झाले नाही.')); document.head.appendChild(s); });
}
async function renderWards() {
  const cur = geo().features;
  show('<h1>प्रभाग नकाशा</h1><div class="card"><h3>सध्याचा नकाशा</h3><p>' + cur.length + ' प्रभाग सीमा · ' + esc(GEO && GEO.version ? 'अपलोड ' + GEO.version : 'ॲपमध्ये अंगभूत (वडगाव १–१७)') + '</p>' +
    '<div class="chips">' + cur.map(f => '<span class="pill">' + esc((f.village === 'कातवी' ? 'कातवी ' : '') + f.no) + '</span>').join('') + '</div>' +
    '<button class="btn saf" id="testLoc" style="margin-top:12px">माझे लोकेशन कोणत्या प्रभागात? (चाचणी)</button><div id="testRes" style="margin-top:8px"></div></div>' +
    '<div class="card soft"><h3>नवीन नकाशा अपलोड (गरज असल्यासच)</h3><p class="muted">प्रभाग रचना बदलल्यास, किंवा कातवीची स्वतंत्र सीमा उपलब्ध झाल्यास KMZ / KML निवडा. "WARD NO.x" अशा नावांच्या बहुभुज सीमा आपोआप ओळखल्या जातात; इतर थर वगळले जातात.</p>' +
    '<input type="file" id="kmz" accept=".kmz,.kml"><div id="kres"></div></div>');
  $('#testLoc').onclick = () => busy($('#testLoc'), async () => {
    const p = await ensureLocation();
    const w = findWard(p.lat, p.lng);
    $('#testRes').innerHTML = '<span class="tiny">अचूकता ±' + p.acc + ' मी.</span><br>' + (w ? '<span class="pill ok">' + esc(w.village + ' — प्रभाग ' + w.no) + '</span>' : '<span class="pill warn">कोणत्याही प्रभाग सीमेत नाही</span>');
  });
  $('#kmz').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    const box = $('#kres'); box.innerHTML = '<div class="sk" style="margin-top:10px"></div>';
    try {
      let text;
      if (/\.kmz$/i.test(file.name)) {
        await loadJsZip();
        const zip = await window.JSZip.loadAsync(file);
        const k = Object.keys(zip.files).find(n => /\.kml$/i.test(n));
        if (!k) throw new Error('KMZ मध्ये KML फाईल सापडली नाही.');
        text = await zip.files[k].async('string');
      } else text = await file.text();
      const all = parseKml(text), F2 = all.filter(f => f.use).concat(all.filter(f => !f.use && /कातवी|katvi/i.test(f.name)));
      if (!F2.length) throw new Error('प्रभाग सीमा (WARD NO.x नावाचे बहुभुज) सापडल्या नाहीत.');
      box.innerHTML = '<p>' + F2.length + ' प्रभाग सीमा सापडल्या (एकूण ' + all.length + ' आकारांपैकी). तपासा:</p><div class="scroll"><table><thead><tr><th>घ्या</th><th>नाव</th><th>गाव</th><th>प्रभाग</th><th class="n">बिंदू</th></tr></thead><tbody>' +
        F2.map((f, i) => '<tr><td><input type="checkbox" data-i="' + i + '" data-k="use"' + (f.use ? ' checked' : '') + ' style="width:22px;min-height:22px"></td><td>' + esc(f.name) + '</td><td><select data-i="' + i + '" data-k="village" style="min-width:100px">' + opts(VILLAGES.map(v => v.name), f.village) + '</select></td>' +
          '<td><input data-i="' + i + '" data-k="no" value="' + esc(f.no) + '" style="width:70px"></td><td class="n">' + f.pts + '</td></tr>').join('') + '</tbody></table></div><button class="btn" id="kSave" style="margin-top:10px">नकाशा जतन करा</button>';
      $$('[data-i]', box).forEach(el => { el.onchange = () => { const f = F2[Number(el.dataset.i)]; f[el.dataset.k] = el.type === 'checkbox' ? el.checked : digits(el.value.trim()); }; el.oninput = el.onchange; });
      $('#kSave').onclick = () => busy($('#kSave'), async () => {
        const use = F2.filter(f => f.use);
        const bad = use.find(f => !f.village || !f.no);
        if (bad) throw new Error('"' + bad.name + '" साठी गाव व प्रभाग क्रमांक भरा.');
        await api('wards.save', { features: use.map(f => ({ village: f.village, no: f.no, name: f.name, rings: f.rings })) });
        await loadMeta(true); toast('प्रभाग नकाशा जतन झाला'); renderWards();
      });
    } catch (err) { box.innerHTML = '<p class="pill bad" style="white-space:normal">' + esc(err.message) + '</p>'; }
  };
}

/* ---------- ॲडमिन: सेटिंग्ज ---------- */
function renderSettings() {
  const st = settings();
  const fs = {}; FIELDS.forEach(f => { fs[f[0]] = F(f[0]); });
  const wards = (st.wards || []).length ? st.wards : Array.from({ length: 17 }, (_, i) => ({ village: 'वडगाव', no: String(i + 1), name: '' })).concat([{ village: 'कातवी', no: '2', name: '' }]);
  show('<h1>सेटिंग्ज</h1><div class="card"><h3>फॉर्ममधील प्रश्न</h3><p class="muted">कोणता प्रश्न फॉर्ममध्ये दिसावा आणि कोणता भरणे आवश्यक, ते येथे ठरवा. नाव व लिंग नेहमी आवश्यक असतात.</p>' +
    '<div class="scroll"><table><thead><tr><th>प्रश्न</th><th class="n">दाखवा</th><th class="n">आवश्यक</th></tr></thead><tbody>' +
    FIELDS.map(f => '<tr><td>' + esc(f[1]) + '</td><td class="n"><label class="switch"><input type="checkbox" data-fs="' + f[0] + '" data-k="show"' + (fs[f[0]].show ? ' checked' : '') + ' aria-label="दाखवा"></label></td>' +
      '<td class="n"><label class="switch"><input type="checkbox" data-fs="' + f[0] + '" data-k="req"' + (fs[f[0]].req ? ' checked' : '') + (fs[f[0]].show ? '' : ' disabled') + ' aria-label="आवश्यक"></label></td></tr>').join('') + '</tbody></table></div></div>' +
    '<div class="card"><h3>बचत गटांची यादी</h3><p class="muted">एका ओळीत एक गट. सर्वेक्षणात "होय" निवडल्यावर गटाचे नाव टाईप करताना ही नावे सुचवली जातात.</p><textarea id="sgat" style="min-height:200px">' + esc((st.bachatGat || []).join('\n')) + '</textarea></div>' +
    '<div class="card"><h3>प्रभागांची यादी</h3><p class="muted">एका ओळीत: गाव | प्रभाग क्र. | नाव (ऐच्छिक).</p><textarea id="sward" style="min-height:180px">' + esc(wards.map(w => w.village + ' | ' + w.no + (w.name ? ' | ' + w.name : '')).join('\n')) + '</textarea></div>' +
    '<div class="row"><button class="btn big" id="sSave">जतन करा</button><a class="btn ghost" href="#wards">प्रभाग नकाशा</a></div>');
  $$('[data-fs]').forEach(c => { c.onchange = () => {
    fs[c.dataset.fs][c.dataset.k] = c.checked;
    if (c.dataset.k === 'show') { const r = $('[data-fs="' + c.dataset.fs + '"][data-k="req"]'); r.disabled = !c.checked; if (!c.checked) { r.checked = false; fs[c.dataset.fs].req = false; } }
  }; });
  $('#sSave').onclick = () => busy($('#sSave'), async () => {
    const gats = $('#sgat').value.split('\n').map(s => s.trim()).filter(Boolean);
    const wl = $('#sward').value.split('\n').map(l => l.split('|').map(s => s.trim())).filter(a => a[0] && a[1]).map(a => ({ village: a[0], no: digits(a[1]), name: a[2] || '' }));
    const badV = wl.find(w => !VILLAGES.some(v => v.name === w.village));
    if (badV) throw new Error('"' + badV.village + '" हे गाव ओळखले नाही. वडगाव किंवा कातवी लिहा.');
    await api('settings.save', { bachatGat: gats, wards: wl, fields: fs });
    await loadMeta(); toast('सेटिंग्ज जतन झाल्या');
  });
}

route();
if (SES) flushOutbox();
})();
