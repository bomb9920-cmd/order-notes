{
// type 'order' = a task the manager gave you (with a deadline). type 'meeting' = what a meeting talked about.
const T = {
  lo: {
    lock_title: 'ຕູ້ບັນທຶກ', lock_sub: 'ວຽກຫົວໜ້າສັ່ງ ແລະ ບັນທຶກປະຊຸມ. ໃສ່ລະຫັດຜ່ານແອັດມິນ.', pw: 'ລະຫັດຜ່ານ', open: 'ເປີດ',
    wrong: 'ລະຫັດຜ່ານບໍ່ຖືກ', neterr: 'ເຊື່ອມຕໍ່ບໍ່ໄດ້. ລອງໃໝ່.',
    h1: 'ວຽກຫົວໜ້າສັ່ງ ແລະ ບັນທຶກປະຊຸມ', sub: 'ຈົດວຽກທີ່ຫົວໜ້າສັ່ງ ແລະ ກຳນົດສົ່ງ, ພ້ອມສິ່ງທີ່ລົມກັນໃນການປະຊຸມ.',
    to_send: 'ຕ້ອງສົ່ງ', overdue: 'ກາຍກຳນົດ', meetings: 'ປະຊຸມ', tasks: 'ວຽກ', done: 'ສົ່ງແລ້ວ', all: 'ທັງໝົດ',
    new_note: 'ບັນທຶກໃໝ່', edit_note: 'ແກ້ໄຂບັນທຶກ', order: 'ວຽກຫົວໜ້າສັ່ງ', meeting: 'ປະຊຸມ',
    o_title: 'ຫົວໜ້າສັ່ງໃຫ້ເຮັດຫຍັງ', o_title_ph: 'ເຊັ່ນ: ລາຍງານຍອດຂາຍປະຈຳເດືອນ', o_who: 'ຜູ້ສັ່ງ', o_who_ph: 'ຊື່ຫົວໜ້າ', o_date: 'ວັນທີສັ່ງ',
    o_body: 'ລາຍລະອຽດ', o_body_ph: 'ຕ້ອງເຮັດຫຍັງແດ່, ຮູບແບບ, ສົ່ງໃຫ້ໃຜ…',
    m_title: 'ຫົວຂໍ້ປະຊຸມ', m_title_ph: 'ເຊັ່ນ: ປະຊຸມທີມປະຈຳອາທິດ', m_who: 'ຜູ້ເຂົ້າຮ່ວມ', m_who_ph: 'ຊື່ຜູ້ເຂົ້າຮ່ວມ', m_date: 'ວັນທີປະຊຸມ',
    m_body: 'ປະຊຸມລົມກັນເລື່ອງຫຍັງ', m_body_ph: 'ຫົວຂໍ້ຫຼັກທີ່ລົມກັນ…',
    deadline: 'ກຳນົດສົ່ງ', dtime: 'ເວລາ', extra: 'ສິ່ງທີ່ຕົກລົງ ແລະ ວຽກຕໍ່ໄປ', extra_ph: 'ຕົກລົງຫຍັງ, ໃຜເຮັດຫຍັງ, ພາຍໃນເມື່ອໃດ…',
    need_send_q: 'ຕ້ອງສົ່ງບັນທຶກປະຊຸມນີ້',
    save: 'ບັນທຶກ', update: 'ອັບເດດ', cancel: 'ຍົກເລີກ', search: 'ຄົ້ນຫາ', lock: 'ລັອກ',
    tag_todo: 'ຕ້ອງເຮັດ', tag_done: 'ສົ່ງແລ້ວ', tag_meet: 'ປະຊຸມ',
    late_n: 'ກາຍກຳນົດ {n} ມື້', late: 'ກາຍກຳນົດແລ້ວ', today: 'ສົ່ງມື້ນີ້', tomorrow: 'ສົ່ງມື້ອື່ນ', left: 'ເຫຼືອ {n} ມື້', no_dl: 'ບໍ່ມີກຳນົດສົ່ງ',
    given: 'ສັ່ງວັນທີ', from: 'ຜູ້ສັ່ງ', attended: 'ຜູ້ເຂົ້າຮ່ວມ', task_l: 'ວຽກ', meet_l: 'ປະຊຸມ', date: 'ວັນທີ',
    copy: 'ກັອບປີ້ໄປສົ່ງ', mark_done: 'ເຮັດແລ້ວ ແລະ ສົ່ງແລ້ວ', reopen: 'ຍັງບໍ່ແລ້ວ', mark_sent: 'ໝາຍວ່າສົ່ງແລ້ວ', again: 'ສົ່ງອີກຄັ້ງ', need_send: 'ຕ້ອງສົ່ງ',
    edit: 'ແກ້ໄຂ', del: 'ລຶບ', del2: 'ກົດອີກຄັ້ງເພື່ອລຶບ',
    empty_none: 'ຍັງບໍ່ມີບັນທຶກ — ຂຽນອັນທຳອິດເລີຍ.', empty_send: 'ບໍ່ມີຫຍັງຕ້ອງສົ່ງ. ດີຫຼາຍ!', empty_match: 'ບໍ່ພົບບັນທຶກ.',
    saved: 'ບັນທຶກແລ້ວ', updated: 'ອັບເດດແລ້ວ', copied: 'ກັອບປີ້ແລ້ວ — ວາງໃສ່ຂໍ້ຄວາມໄດ້ເລີຍ', copyfail: 'ກັອບປີ້ບໍ່ໄດ້ — ກະລຸນາເລືອກຂໍ້ຄວາມເອງ',
    marked: 'ໝາຍວ່າສົ່ງແລ້ວ', deleted: 'ລຶບແລ້ວ', savefail: 'ບັນທຶກບໍ່ໄດ້ — ກວດອິນເຕີເນັດ',
    sync_ok: 'ຊິ້ງແລ້ວ — ເປີດລິ້ງນີ້ໄດ້ທຸກອຸປະກອນ.', sync_err: 'ອອບໄລນ໌ — ກຳລັງລອງໃໝ່…', loading: 'ກຳລັງໂຫຼດ…'
  },
  en: {
    lock_title: 'Notes vault', lock_sub: 'Manager tasks and meeting notes. Enter the admin password.', pw: 'Password', open: 'Open',
    wrong: 'Wrong password', neterr: "Can't connect. Try again.",
    h1: 'Manager tasks & meeting notes', sub: 'Note what the manager asks and when it is due, and what each meeting talked about.',
    to_send: 'To send', overdue: 'Overdue', meetings: 'Meetings', tasks: 'Tasks', done: 'Done', all: 'All',
    new_note: 'New note', edit_note: 'Edit note', order: 'Manager task', meeting: 'Meeting',
    o_title: 'What the manager asked for', o_title_ph: 'e.g. Monthly sales report', o_who: 'Ordered by', o_who_ph: "Manager's name", o_date: 'Date given',
    o_body: 'Details', o_body_ph: 'What exactly to do, format, who to send it to…',
    m_title: 'Meeting topic', m_title_ph: 'e.g. Weekly team meeting', m_who: 'Who attended', m_who_ph: 'Names', m_date: 'Meeting date',
    m_body: 'What was talked about', m_body_ph: 'Main points discussed…',
    deadline: 'Deadline (send by)', dtime: 'Time', extra: 'Decisions & next steps', extra_ph: 'What was decided, who does what, by when…',
    need_send_q: 'I need to send these meeting notes',
    save: 'Save note', update: 'Update note', cancel: 'Cancel', search: 'Search notes', lock: 'Lock',
    tag_todo: 'To do', tag_done: 'Done', tag_meet: 'Meeting',
    late_n: 'Overdue {n} day(s)', late: 'Overdue', today: 'Due today', tomorrow: 'Due tomorrow', left: '{n} days left', no_dl: 'No deadline',
    given: 'Given', from: 'From', attended: 'Attended', task_l: 'Task', meet_l: 'Meeting', date: 'Date',
    copy: 'Copy to send', mark_done: 'Done & sent', reopen: 'Not done', mark_sent: 'Mark sent', again: 'Send again', need_send: 'Need to send',
    edit: 'Edit', del: 'Delete', del2: 'Tap again to delete',
    empty_none: 'No notes yet — write your first one.', empty_send: 'Nothing waiting to send. Nice.', empty_match: 'No notes match.',
    saved: 'Note saved', updated: 'Note updated', copied: 'Copied — paste it into your message', copyfail: 'Copy blocked — select the text instead',
    marked: 'Marked as sent', deleted: 'Deleted', savefail: 'Could not save — check your connection',
    sync_ok: 'Synced — open this link on any device.', sync_err: 'Offline — retrying…', loading: 'Loading…'
  }
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

let lang = 'lo';
try { const s = localStorage.getItem('on-lang'); if (s === 'en' || s === 'lo') lang = s; } catch (e) {}
const t = (k, n) => String(T[lang][k] ?? T.en[k] ?? k).replace('{n}', n);
const fmtD = s => s ? parseD(s).toLocaleDateString(lang === 'lo' ? 'lo-LA' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';

let notes = [], filter = 'send', type = 'order', editing = null, token = '', started = false, pendingDel = null, syncState = 'loading';

const toast = k => { const e = $('#toast'); e.textContent = t(k); e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200); };

/* deadline state of a task: {cls, text} or null */
function dueOf(n) {
  if (n.type !== 'order' || n.status === 'sent' || !n.deadline) return null;
  const days = Math.round((parseD(n.deadline) - parseD(today())) / 86400000);
  let late = days < 0;
  if (days === 0 && n.dtime) { const [h, m] = n.dtime.split(':').map(Number); const now = new Date(); late = now.getHours() * 60 + now.getMinutes() > h * 60 + m; }
  if (late) return { cls: 'late', text: days < 0 ? t('late_n', -days) : t('late'), late: true };
  if (days === 0) return { cls: 'today', text: t('today') };
  if (days === 1) return { cls: 'soon', text: t('tomorrow') };
  return { cls: days <= 3 ? 'soon' : 'ok', text: t('left', days) };
}
const isLate = n => !!(dueOf(n) || {}).late;

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  $$('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); el.setAttribute('aria-label', t(el.dataset.ph)); });
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  $('#fTitle').textContent = t(editing ? 'edit_note' : 'new_note');
  $('#save').textContent = t(editing ? 'update' : 'save');
  setType(type);
  setSync(syncState);
  if ($('#err').dataset.k) $('#err').textContent = t($('#err').dataset.k);
  render();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; try { localStorage.setItem('on-lang', lang); } catch (e) {} applyLang();
}));

/* API */
async function api(path, opts = {}) {
  const r = await fetch('/api/' + path, { ...opts, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token } });
  if (r.status === 401) { relock(); throw new Error('unauthorized'); }
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}
function setSync(s) { syncState = s; $('#sync').textContent = t(s === 'ok' ? 'sync_ok' : s === 'err' ? 'sync_err' : 'loading'); }
async function load() {
  try { const d = await api('notes'); notes = d.notes; setSync('ok'); render(); }
  catch (e) { if (e.message !== 'unauthorized') setSync('err'); }
}
async function put(n) {
  const i = notes.findIndex(x => x.id === n.id); if (i >= 0) notes[i] = n; else notes.push(n); render();
  try { await api('notes/' + n.id, { method: 'PUT', body: JSON.stringify(n) }); setSync('ok'); }
  catch (e) { toast('savefail'); setSync('err'); }
}
async function del(id) {
  notes = notes.filter(x => x.id !== id); render();
  try { await api('notes/' + id, { method: 'DELETE' }); } catch (e) { toast('savefail'); load(); }
}

/* lock */
function openVault(anim) {
  const L = $('#lock');
  if (anim) { L.classList.add('open'); setTimeout(() => L.classList.add('gone'), 950); } else L.classList.add('gone');
  $('#app').classList.add('show'); $('#app').removeAttribute('aria-hidden');
  if (!started) {
    started = true; load();
    setInterval(() => { if (!document.hidden) load(); }, 20000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
  }
}
function relock() { try { sessionStorage.removeItem('on-token'); } catch (e) {} location.reload(); }
$('#relock').addEventListener('click', relock);
function showErr(k) { const e = $('#err'); e.dataset.k = k || ''; e.textContent = k ? t(k) : ''; }
$('#lockForm').addEventListener('submit', async e => {
  e.preventDefault();
  const v = $('#pw').value.trim(); if (!v) return;
  const btn = $('#openBtn'); btn.disabled = true; showErr('');
  try {
    const r = await fetch('/api/login', { method: 'POST', headers: { authorization: 'Bearer ' + v } });
    if (r.ok) { token = v; try { sessionStorage.setItem('on-token', v); } catch (x) {} openVault(true); }
    else if (r.status === 401) { showErr('wrong'); const b = $('#lockForm'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); $('#pw').select(); }
    else showErr('neterr');
  } catch (x) { showErr('neterr'); }
  btn.disabled = false;
});

/* form */
function setType(tp) {
  type = tp; const p = tp === 'order' ? 'o_' : 'm_';
  $$('.seg button').forEach(b => b.classList.toggle('on', b.dataset.type === tp));
  $('#form').classList.toggle('is-order', tp === 'order'); $('#form').classList.toggle('is-meeting', tp === 'meeting');
  $('#titleL').textContent = t(p + 'title'); $('#title').placeholder = t(p + 'title_ph');
  $('#whoL').textContent = t(p + 'who'); $('#who').placeholder = t(p + 'who_ph');
  $('#dateL').textContent = t(p + 'date');
  $('#bodyL').textContent = t(p + 'body'); $('#body').placeholder = t(p + 'body_ph');
}
$$('.seg button').forEach(b => b.addEventListener('click', () => setType(b.dataset.type)));
function resetForm() {
  editing = null; $('#form').reset(); $('#date').value = today();
  $('#fTitle').textContent = t('new_note'); $('#save').textContent = t('save'); $('#cancel').hidden = true; setType(type);
}
$('#cancel').addEventListener('click', resetForm);
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const now = Date.now(); const old = editing ? notes.find(x => x.id === editing) : null;
  const title = $('#title').value.trim(); if (!title) return;
  const wasSent = old && old.status === 'sent' && old.type === type;
  let status;
  if (type === 'order') status = wasSent ? 'sent' : 'send';
  else status = wasSent ? 'sent' : ($('#toSend').checked ? 'send' : 'draft');
  const n = {
    id: old ? old.id : 'n' + now.toString(36) + Math.random().toString(36).slice(2, 6), type, title,
    who: $('#who').value.trim(), date: $('#date').value, body: $('#body').value.trim(),
    deadline: type === 'order' ? $('#deadline').value : '', dtime: type === 'order' ? $('#dtime').value : '',
    extra: type === 'meeting' ? $('#extra').value.trim() : '',
    status, created: old ? old.created : now, updated: now
  };
  put(n); toast(old ? 'updated' : 'saved'); resetForm();
});

/* list */
$$('.tabs button').forEach(b => b.addEventListener('click', () => { filter = b.dataset.f; $$('.tabs button').forEach(x => x.classList.toggle('on', x === b)); render(); }));
$('#q').addEventListener('input', render);
function textOf(n) {
  const L = [];
  if (n.type === 'order') {
    L.push(t('task_l') + ': ' + n.title);
    if (n.who) L.push(t('from') + ': ' + n.who);
    if (n.deadline) L.push(t('deadline') + ': ' + fmtD(n.deadline) + (n.dtime ? ' ' + n.dtime : ''));
    if (n.body) L.push('', n.body);
  } else {
    L.push(t('meet_l') + ': ' + n.title);
    if (n.date) L.push(t('date') + ': ' + fmtD(n.date));
    if (n.who) L.push(t('attended') + ': ' + n.who);
    if (n.body) L.push('', t('m_body') + ':', n.body);
    if (n.extra) L.push('', t('extra') + ':', n.extra);
  }
  return L.join('\n');
}
function sortKey(n) {
  if (n.status === 'send' && n.type === 'order' && n.deadline) return '0' + n.deadline + (n.dtime || '23:59');
  if (n.status === 'send') return '1';
  return '2';
}
function render() {
  $('#cSend').textContent = notes.filter(n => n.status === 'send').length;
  $('#cLate').textContent = notes.filter(isLate).length;
  $('#cMeet').textContent = notes.filter(n => n.type === 'meeting').length;
  const q = $('#q').value.trim().toLowerCase();
  let l = notes.filter(n => filter === 'all' || (filter === 'send' && n.status === 'send') || (filter === 'sent' && n.status === 'sent') || n.type === filter);
  if (q) l = l.filter(n => [n.title, n.who, n.body, n.extra].join(' ').toLowerCase().includes(q));
  l.sort((a, b) => { const ka = sortKey(a), kb = sortKey(b); if (ka !== kb) return ka < kb ? -1 : 1; return (b.date || '').localeCompare(a.date || '') || b.updated - a.updated; });
  const el = $('#list');
  if (!l.length) { el.innerHTML = '<div class="empty">' + esc(t(notes.length ? (filter === 'send' ? 'empty_send' : 'empty_match') : 'empty_none')) + '</div>'; return; }
  el.innerHTML = l.map((n, i) => {
    const task = n.type === 'order', due = dueOf(n);
    const tag = task ? (n.status === 'sent' ? ['d', 'tag_done'] : ['s', 'tag_todo']) : (n.status === 'send' ? ['s', 'to_send'] : n.status === 'sent' ? ['d', 'done'] : ['', 'tag_meet']);
    const meta = task
      ? [t('order'), n.who ? t('from') + ': ' + n.who : '', n.date ? t('given') + ': ' + fmtD(n.date) : '']
      : [t('meeting'), n.date ? fmtD(n.date) : '', n.who ? t('attended') + ': ' + n.who : ''];
    const dlText = task && n.deadline ? t('deadline') + ': ' + fmtD(n.deadline) + (n.dtime ? ' · ' + n.dtime : '') : '';
    const main = task && n.status !== 'sent' ? `<button data-a="done">${esc(t('mark_done'))}</button>`
      : task ? `<button data-a="reopen">${esc(t('reopen'))}</button>`
      : n.status === 'send' ? `<button data-a="done">${esc(t('mark_sent'))}</button>`
      : `<button data-a="reopen">${esc(t(n.status === 'sent' ? 'again' : 'need_send'))}</button>`;
    return `<article class="note ${esc(n.status)}" style="animation-delay:${Math.min(i, 8) * 40}ms" data-id="${esc(n.id)}">
    <div class="nh"><h3>${esc(n.title)}</h3><span class="tag ${tag[0]}">${esc(t(tag[1]))}</span></div>
    <div class="meta">${meta.filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div>
    ${due ? `<div class="due ${due.cls}">${esc(due.text)} · ${esc(fmtD(n.deadline))}${n.dtime ? ' ' + esc(n.dtime) : ''}</div>` : dlText ? `<div class="due ok">${esc(dlText)}</div>` : task && n.status !== 'sent' ? `<div class="due ok">${esc(t('no_dl'))}</div>` : ''}
    ${n.body ? (task ? '' : `<p class="sec">${esc(t('m_body'))}</p>`) + `<p class="body">${esc(n.body)}</p>` : ''}
    ${n.extra ? `<p class="sec">${esc(t('extra'))}</p><p class="body">${esc(n.extra)}</p>` : ''}
    <div class="acts">
      <button data-a="copy" class="${n.status === 'send' ? 'o' : ''}">${esc(t('copy'))}</button>${main}
      <button data-a="edit">${esc(t('edit'))}</button><button data-a="del" class="x">${esc(t(pendingDel === n.id ? 'del2' : 'del'))}</button>
    </div></article>`;
  }).join('');
  setTimeout(() => el.classList.add('calm'), 900); // animate only the first time the list appears
}
$('#list').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.closest('.note').dataset.id; const n = notes.find(x => x.id === id); if (!n) return;
  const a = b.dataset.a;
  if (a === 'copy') { try { await navigator.clipboard.writeText(textOf(n)); toast('copied'); } catch (x) { toast('copyfail'); } }
  if (a === 'done') { put({ ...n, status: 'sent', updated: Date.now() }); toast('marked'); }
  if (a === 'reopen') put({ ...n, status: 'send', updated: Date.now() });
  if (a === 'edit') {
    editing = id; setType(n.type);
    $('#title').value = n.title; $('#who').value = n.who || ''; $('#date').value = n.date || ''; $('#body').value = n.body || '';
    $('#deadline').value = n.deadline || ''; $('#dtime').value = n.dtime || ''; $('#extra').value = n.extra || ''; $('#toSend').checked = n.status !== 'draft';
    $('#fTitle').textContent = t('edit_note'); $('#save').textContent = t('update'); $('#cancel').hidden = false; $('#title').focus(); $('#form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (a === 'del') {
    if (pendingDel === id) { pendingDel = null; del(id); toast('deleted'); }
    else { pendingDel = id; b.textContent = t('del2'); setTimeout(() => { if (pendingDel === id) { pendingDel = null; render(); } }, 3000); }
  }
});

$('#date').value = today();
applyLang();
setInterval(render, 60000); // keep "due today / overdue" badges current
try { const s = sessionStorage.getItem('on-token'); if (s) { token = s; openVault(false); } } catch (e) {}
}
