// Sửa đề ngay trên web: lưu vào trình duyệt, tải file đề, hoặc gửi pull request lên GitHub.
const REPO = 'DB146/DB146.github.io';
const TOKEN_KEY = 'quiz-token';
const copy = o => JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ed: {title, qs: bản nháp, i, dirty, from: vị trí trong bài đang làm (nếu mở từ đó), msg}
function openEditor(title, i, from) {
  const s = sets.find(s => s.title == title);
  if (!s) return alert('Không còn thấy đề này.');
  clearTimeout(timer);
  ed = {title, qs: copy(s.questions), i: i || 0, dirty: false, from, msg: ''};
  editor(); scrollTo(0, 0);
}

const edSet = () => sets.find(s => s.title == ed.title);

function editor() {
  const s = edSet(), q = ed.qs[ed.i], n = ed.qs.length;
  const del = (k, min) => `<button data-ed="delrow" data-k="${k}" ${(q.items || q.options).length > min ? '' : 'disabled'}>Xóa</button>`;
  const rows = q.items
    ? q.items.map((it, k) => `<div class="row"><textarea data-f="item" data-k="${k}" rows="2" placeholder="Ý ${k + 1}">${esc(it.text)}</textarea>
<select data-f="tf" data-k="${k}"><option value="1" ${it.answer ? 'selected' : ''}>Đúng</option><option value="0" ${it.answer ? '' : 'selected'}>Sai</option></select>${del(k, 1)}</div>`).join('')
    : q.options.map((o, k) => `<div class="row"><label><input type="checkbox" data-f="key" data-k="${k}" ${q.answer.includes(L(k)) ? 'checked' : ''}> ${L(k)}</label>
<textarea data-f="opt" data-k="${k}" rows="2">${esc(o)}</textarea>${del(k, 2)}</div>`).join('');
  app.innerHTML = `<header><button data-ed="close">← Quay lại</button> <button data-ed="save">Lưu trên máy này</button>
<div class="bar"><button data-ed="prev" ${ed.i ? '' : 'disabled'}>‹ Trước</button><span>Câu <input type="number" data-f="goto" min="1" max="${n}" value="${ed.i + 1}">/${n}</span><button data-ed="next" ${ed.i < n - 1 ? '' : 'disabled'}>Sau ›</button></div></header>
<h2>Sửa: ${esc(ed.title)}</h2>
<p role="status">${esc(ed.msg)}</p>
<section class="edit">
<label>Câu hỏi<textarea data-f="q" rows="4">${esc(q.q)}</textarea></label>
<p><small>${q.items ? 'Đúng/sai. Câu một phát biểu thì để trống ô ý.' : 'Tích vào mọi đáp án đúng.'}</small></p>
${rows}
<p><button data-ed="addrow" ${!q.items && q.options.length >= 26 ? 'disabled' : ''}>${q.items ? '+ Thêm ý' : '+ Thêm lựa chọn'}</button></p>
<label>Giải thích (không bắt buộc)<textarea data-f="explain" rows="2">${esc(q.explain || '')}</textarea></label>
</section>
<p><button data-ed="addq">+ Câu chọn đáp án</button> <button data-ed="addtf">+ Câu đúng/sai</button> <button data-ed="delq" ${n > 1 ? '' : 'disabled'}>Xóa câu này</button></p>
<p><button data-ed="download">Tải file đề</button> ${s.base ? '<button data-ed="restore">Bỏ bản sửa, dùng lại bản gốc</button>' : ''}</p>
${s.file ? `<details><summary>Gửi lên GitHub (cập nhật cho mọi người)</summary>
<p><small>Cần <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">fine-grained token</a> chỉ cho repo ${REPO}, quyền Contents và Pull requests: Read and write. Thay đổi được gửi thành pull request, bạn merge thì trang mới cập nhật.</small></p>
<p><input type="password" id="token" autocomplete="off" placeholder="github_pat_…" value="${esc(read(() => JSON.stringify(localStorage.getItem(TOKEN_KEY) || ''), ''))}"></p>
<p><label><input type="checkbox" id="remember" ${read(() => JSON.stringify(!!localStorage.getItem(TOKEN_KEY)), false) ? 'checked' : ''}> Ghi nhớ token trên máy này (đừng chọn nếu là máy dùng chung)</label></p>
<p><button data-ed="pr">Tạo pull request</button></p><p id="prstat" role="status"></p></details>` : ''}`;
}

// bỏ khoảng trắng thừa, trả về lỗi đầu tiên (cùng quy tắc với tools/build_set.py)
function check() {
  for (const [i, q] of ed.qs.entries()) {
    const bad = m => ({i, m: `Câu ${i + 1}: ${m}`});
    q.q = q.q.trim();
    if (q.explain !== undefined && !(q.explain = q.explain.trim())) delete q.explain;
    if (!q.q) return bad('thiếu nội dung câu hỏi.');
    if (q.items) {
      q.items.forEach(it => it.text = it.text.trim());
      if (q.items.length > 1 && q.items.some(it => !it.text)) return bad('có ý đang để trống.');
    } else {
      q.options = q.options.map(o => o.trim());
      if (q.options.some(o => !o)) return bad('có lựa chọn đang để trống.');
      if (!q.answer) return bad('chưa tích đáp án đúng.');
    }
  }
}

function valid() {
  const err = check();
  if (!err) return true;
  ed.i = err.i; ed.msg = err.m; editor(); scrollTo(0, 0);
  return false;
}

function saveEdit() {
  if (!valid()) return false;
  const s = edSet(), old = s.questions;
  const base = s.base || (s.builtin ? old : null); // bản trong repo lúc bắt đầu sửa
  const next = {...s, questions: copy(ed.qs)};
  delete next.builtin; delete next.base;
  if (base) next.base = base;
  sets[sets.indexOf(s)] = next;
  save();
  // đang làm bài: thay câu đã đổi, giữ tiến độ các câu còn lại
  qs = qs.flatMap(x => {
    if (x.set != ed.title) return [x];
    const q = next.questions.find(q => same(q, x.q));
    if (q) return [{...x, q}];
    const at = old.indexOf(x.q), changed = next.questions.length == old.length && next.questions[at];
    return changed ? [{q: changed, set: x.set, ...fresh2(changed)}] : [];
  });
  cur = Math.max(0, Math.min(cur, qs.length - 1));
  ed.dirty = false; ed.msg = 'Đã lưu trên máy này.';
  return true;
}

function closeEditor() {
  if (ed.dirty && !confirm('Bỏ các thay đổi chưa lưu?')) return;
  const from = ed.from;
  ed = null;
  if (from !== undefined && qs.length) go(cur); else home();
}

// ---- file đề: giống hệt file do tools/build_set.py sinh ra ----
const pyEsc = s => esc(s).replace(/'/g, '&#x27;');
async function buildFile(title, questions) {
  const tpl = await (await get('tools/set_template.html')).text();
  const data = JSON.stringify({format: 'quiz-v1', title, questions}, null, 1).replace(/<\//g, '<\\/');
  return tpl.replace(/__TITLE__/g, () => pyEsc(title)).replace('__DATA__', () => data);
}

const slug = s => s.replace(/đ/gi, 'd').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'de';

async function download() {
  if (!valid()) return;
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([await buildFile(ed.title, ed.qs)], {type: 'text/html'}));
    a.download = slug(ed.title) + '.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  } catch (e) { alert('Không tạo được file đề: ' + e.message) }
}

// ---- pull request ----
const b64 = s => btoa(Array.from(new TextEncoder().encode(s), b => String.fromCharCode(b)).join(''));
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));

async function gh(token, path, method, body) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {method: method || 'GET', cache: 'no-store',
    headers: {Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json'},
    body: body && JSON.stringify(body)});
  if (!r.ok) {
    const hint = {401: 'token sai hoặc đã hết hạn', 403: 'token thiếu quyền', 404: 'token không truy cập được repo hoặc không thấy file'}[r.status];
    throw new Error(hint || `GitHub trả lỗi ${r.status}`);
  }
  return r.json();
}

let sending = false;
async function pullRequest() {
  if (sending) return;
  const token = $('#token').value.trim();
  if (!token) return alert('Nhập token GitHub trước.');
  const remember = $('#remember').checked;
  if (!saveEdit()) return;
  editor(); $('details').open = true;
  const s = edSet(), title = ed.title, questions = copy(ed.qs);
  const stat = m => { const p = $('#prstat'); if (p) p.textContent = m };
  try { remember ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY) } catch (e) {}
  $('#token').value = token; $('#remember').checked = remember;
  sending = true; stat('Đang gửi…');
  let branch;
  try {
    const api = (p, m, b) => gh(token, p, m, b);
    const head = (await api('git/ref/heads/main')).object.sha;
    const file = await api(`contents/${s.file}?ref=${head}`);
    const current = parseSet(unb64(file.content)).questions;
    if (same(current, questions)) return stat('Bản trên GitHub đã giống bản này, không có gì để gửi.');
    if (s.base && !same(current, s.base) && !confirm('Đề trên GitHub đã thay đổi sau khi bạn bắt đầu sửa. Gửi tiếp sẽ ghi đè thay đổi đó trong pull request. Vẫn gửi?'))
      return stat('Đã hủy.');
    const content = await buildFile(title, questions);
    const indexFile = await api(`contents/de/index.json?ref=${head}`);
    const index = JSON.parse(unb64(indexFile.content));
    const entry = index.sets.find(e => e.file == s.file);

    const name = `sua-de/${slug(title).slice(0, 50)}-${Date.now()}`;
    await api('git/refs', 'POST', {ref: 'refs/heads/' + name, sha: head});
    branch = name;
    const message = 'Sửa đề: ' + title;
    await api('contents/' + s.file, 'PUT', {message, branch, sha: file.sha, content: b64(content)});
    if (entry && entry.count != questions.length) {
      entry.count = questions.length;
      await api('contents/de/index.json', 'PUT', {message, branch, sha: indexFile.sha, content: b64(JSON.stringify(index, null, 1) + '\n')});
    }
    const pr = await api('pulls', 'POST', {title: message, head: branch, base: 'main', body: 'Sửa từ trình sửa đề trên web.'});
    const p = $('#prstat');
    if (p) p.innerHTML = `Đã tạo <a href="${esc(pr.html_url)}" target="_blank" rel="noopener">pull request #${+pr.number}</a>. Merge để cập nhật trang.`;
  } catch (e) {
    stat(`Không gửi được: ${e.message}.${branch ? ` Nhánh ${branch} đã được tạo, có thể xóa trên GitHub.` : ''} Bản sửa vẫn còn trên máy này.`);
  } finally { sending = false }
}

function restore() {
  if (!confirm('Bỏ mọi thay đổi trên máy này đối với đề này?')) return;
  const s = edSet(), i = sets.indexOf(s);
  const r = remote.find(r => r.title == s.title);
  // chưa tải được bản trong repo (mất mạng): dùng bản gốc đã giữ
  const {base, ...rest} = s;
  sets[i] = {...(r || {...rest, questions: base}), builtin: 1};
  save();
  ed = null;
  home();
}

app.addEventListener('click', e => {
  const open = e.target.closest('[data-edit]');
  if (open) return openEditor(sets[+open.dataset.edit].title);
  if (e.target.closest('[data-editq]')) {
    const x = qs[cur], s = sets.find(s => s.title == x.set);
    return openEditor(x.set, s ? Math.max(0, s.questions.indexOf(x.q)) : 0, cur);
  }
  const b = e.target.closest('[data-ed]'); if (!b || !ed) return;
  const a = b.dataset.ed, q = ed.qs[ed.i], k = +b.dataset.k;
  const to = i => { ed.i = Math.max(0, Math.min(ed.qs.length - 1, i)); editor(); scrollTo(0, 0) };
  const changed = () => { ed.dirty = true; ed.msg = ''; editor() };
  if (a == 'close') closeEditor();
  else if (a == 'save') { if (saveEdit()) editor(); }
  else if (a == 'prev') { ed.msg = ''; to(ed.i - 1); }
  else if (a == 'next') { ed.msg = ''; to(ed.i + 1); }
  else if (a == 'addrow') { q.items ? q.items.push({text: '', answer: true}) : q.options.push(''); changed(); }
  else if (a == 'delrow') {
    if (q.items) q.items.splice(k, 1);
    else {
      // chữ cái đáp án dịch theo vị trí lựa chọn
      q.answer = [...q.answer].map(c => c.charCodeAt(0) - 65).filter(j => j != k).map(j => L(j > k ? j - 1 : j)).join('');
      q.options.splice(k, 1);
    }
    changed();
  }
  else if (a == 'addq' || a == 'addtf') {
    ed.qs.splice(ed.i + 1, 0, a == 'addq' ? {q: '', options: ['', ''], answer: ''} : {q: '', items: [{text: '', answer: true}]});
    ed.i++; changed(); scrollTo(0, 0);
  }
  else if (a == 'delq') { if (confirm(`Xóa câu ${ed.i + 1}?`)) { ed.qs.splice(ed.i, 1); ed.i = Math.min(ed.i, ed.qs.length - 1); changed(); } }
  else if (a == 'download') download();
  else if (a == 'restore') restore();
  else if (a == 'pr') pullRequest();
});

app.addEventListener('input', e => {
  const t = e.target, f = t.dataset.f; if (!ed || !f || f == 'goto') return;
  const q = ed.qs[ed.i], k = +t.dataset.k;
  if (f == 'q') q.q = t.value;
  else if (f == 'explain') q.explain = t.value;
  else if (f == 'opt') q.options[k] = t.value;
  else if (f == 'item') q.items[k].text = t.value;
  else if (f == 'tf') q.items[k].answer = t.value == '1';
  else if (f == 'key') q.answer = q.options.map((_, j) => j).filter(j => j == k ? t.checked : q.answer.includes(L(j))).map(L).join('');
  ed.dirty = true;
});

app.addEventListener('change', e => {
  if (!ed || e.target.dataset.f != 'goto') return;
  ed.i = Math.max(0, Math.min(ed.qs.length - 1, (parseInt(e.target.value) || 1) - 1));
  ed.msg = ''; editor();
});

addEventListener('beforeunload', e => { if (ed && ed.dirty) e.preventDefault() });
