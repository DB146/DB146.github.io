// Sửa đề ngay trên web: lưu vào trình duyệt, tải file đề, hoặc gửi lên GitHub qua pull request.
const REPO = 'DB146/DB146.github.io';
const TOKEN_KEY = 'quiz-token';
const copy = o => JSON.parse(JSON.stringify(o));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ed: {docs: [{title, qs: bản nháp, i, dirty}], n: đề đang mở, from: vị trí trong bài đang làm (nếu mở từ đó), msg}
function openEditor(titles, i, from) {
  const docs = titles.flatMap(title => {
    const s = sets.find(s => s.title == title);
    return s ? [{title, qs: copy(s.questions), i: i || 0, dirty: false}] : [];
  });
  if (!docs.length) return alert('Không còn thấy đề này.');
  clearTimeout(timer);
  ed = {docs, n: 0, from, msg: ''};
  editor(); scrollTo(0, 0);
}

const doc = () => ed.docs[ed.n];
const setOf = d => sets.find(s => s.title == d.title);
const dirty = () => ed.docs.some(d => d.dirty);

function editor() {
  const d = doc(), s = setOf(d), q = d.qs[d.i], n = d.qs.length;
  const del = (k, min) => `<button data-ed="delrow" data-k="${k}" ${(q.items || q.options).length > min ? '' : 'disabled'}>Xóa</button>`;
  const rows = q.items
    ? q.items.map((it, k) => `<div class="row"><textarea data-f="item" data-k="${k}" rows="2" placeholder="Ý ${k + 1}">${esc(it.text)}</textarea>
<select data-f="tf" data-k="${k}"><option value="1" ${it.answer ? 'selected' : ''}>Đúng</option><option value="0" ${it.answer ? '' : 'selected'}>Sai</option></select>${del(k, 1)}</div>`).join('')
    : q.options.map((o, k) => `<div class="row"><label><input type="checkbox" data-f="key" data-k="${k}" ${q.answer.includes(L(k)) ? 'checked' : ''}> ${L(k)}</label>
<textarea data-f="opt" data-k="${k}" rows="2">${esc(o)}</textarea>${del(k, 2)}</div>`).join('');
  app.innerHTML = `<header><button data-ed="close">← Quay lại</button> <button data-ed="save">Lưu trên máy này</button>
${ed.docs.length > 1 ? `<div class="bar"><select data-f="set" aria-label="Đề đang sửa">${ed.docs.map((x, k) => `<option value="${k}" ${k == ed.n ? 'selected' : ''}>${k + 1}/${ed.docs.length} · ${esc(x.title)}</option>`).join('')}</select></div>` : ''}
<div class="bar"><button data-ed="prev" ${d.i ? '' : 'disabled'}>‹ Trước</button><span>Câu <input type="number" data-f="goto" min="1" max="${n}" value="${d.i + 1}">/${n}</span><button data-ed="next" ${d.i < n - 1 ? '' : 'disabled'}>Sau ›</button></div></header>
<h2>Sửa: ${esc(d.title)}</h2>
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
${ed.docs.some(x => setOf(x).file) ? `<details><summary>Gửi lên GitHub (cập nhật cho mọi người)</summary>
<p><small>Cần <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">fine-grained token</a> chỉ cho repo ${REPO}, quyền Contents và Pull requests: Read and write. Mọi đề đã sửa trong màn hình này được gộp thành một commit, thêm vào pull request đang mở gần nhất (chưa có thì tạo mới). Bạn merge thì trang mới cập nhật.</small></p>
<p><input type="password" id="token" autocomplete="off" placeholder="github_pat_…" value="${esc(read(() => JSON.stringify(localStorage.getItem(TOKEN_KEY) || ''), ''))}"></p>
<p><label><input type="checkbox" id="remember" ${read(() => JSON.stringify(!!localStorage.getItem(TOKEN_KEY)), false) ? 'checked' : ''}> Ghi nhớ token trên máy này (đừng chọn nếu là máy dùng chung)</label></p>
<p><button data-ed="pr">Gửi lên GitHub</button></p><p id="prstat" role="status"></p></details>` : ''}`;
}

// bỏ khoảng trắng thừa, trả về lỗi đầu tiên (cùng quy tắc với tools/build_set.py)
function check(qs) {
  for (const [i, q] of qs.entries()) {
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

// kiểm tra một đề; lỗi thì mở đúng đề và câu đó
function valid(d) {
  const err = check(d.qs);
  if (!err) return true;
  ed.n = ed.docs.indexOf(d); d.i = err.i; ed.msg = err.m; editor(); scrollTo(0, 0);
  return false;
}

// lưu mọi đề đã đổi; có một đề lỗi thì chưa lưu đề nào
function saveEdit() {
  const changed = ed.docs.filter(d => !same(d.qs, setOf(d).questions));
  if (!changed.every(valid)) return false;
  for (const d of changed) {
    const s = setOf(d), old = s.questions;
    if (same(d.qs, old)) continue; // chỉ khác khoảng trắng thừa
    const base = s.base || (s.builtin ? old : null); // bản trong repo lúc bắt đầu sửa
    const next = {...s, questions: copy(d.qs)};
    delete next.builtin; delete next.base;
    if (base) next.base = base;
    sets[sets.indexOf(s)] = next;
    // đang làm bài: thay câu đã đổi, giữ tiến độ các câu còn lại
    qs = qs.flatMap(x => {
      if (x.set != d.title) return [x];
      const q = next.questions.find(q => same(q, x.q));
      if (q) return [{...x, q}];
      const at = old.indexOf(x.q), repl = next.questions.length == old.length && next.questions[at];
      return repl ? [{q: repl, set: x.set, ...fresh2(repl)}] : [];
    });
  }
  save();
  cur = Math.max(0, Math.min(cur, qs.length - 1));
  ed.docs.forEach(d => d.dirty = false);
  ed.msg = 'Đã lưu trên máy này.';
  return true;
}

function closeEditor() {
  if (dirty() && !confirm('Bỏ các thay đổi chưa lưu?')) return;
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
  const d = doc();
  if (!valid(d)) return;
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([await buildFile(d.title, d.qs)], {type: 'text/html'}));
    a.download = slug(d.title) + '.html';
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

// pull request đang mở mới nhất vào main, có nhánh nằm trong chính repo này (bỏ qua PR từ fork)
async function openPull(api) {
  const list = await api('pulls?state=open&base=main&sort=created&direction=desc&per_page=100');
  return list.find(p => p.head.repo && p.head.repo.full_name.toLowerCase() == REPO.toLowerCase());
}

let sending = false;
async function pullRequest() {
  if (sending) return;
  const token = $('#token').value.trim();
  if (!token) return alert('Nhập token GitHub trước.');
  const remember = $('#remember').checked;
  if (!saveEdit()) return;
  editor(); $('details').open = true;
  const stat = m => { const p = $('#prstat'); if (p) p.textContent = m };
  try { remember ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY) } catch (e) {}
  $('#token').value = token; $('#remember').checked = remember;
  // chỉ gửi đề đã sửa trên máy này: đề còn nguyên bản mà gửi sẽ hoàn tác thay đổi đang chờ trong pull request
  const edited = ed.docs.map(setOf).filter(s => s.file && !s.builtin);
  if (!edited.length) return stat('Chưa đề nào được sửa, không có gì để gửi.');
  sending = true; stat('Đang gửi…');
  try {
    const api = (p, m, b) => gh(token, p, m, b);
    const open = await openPull(api);
    const branch = open ? open.head.ref : `sua-de/${slug(edited[0].title).slice(0, 50)}-${Date.now()}`;
    const ref = branch.split('/').map(encodeURIComponent).join('/');
    const head = (await api('git/ref/heads/' + (open ? ref : 'main'))).object.sha;
    const read = async path => unb64((await api(`contents/${path}?ref=${head}`)).content);
    const index = JSON.parse(await read('de/index.json'));

    const files = [], sent = [];
    let recount = false;
    for (const s of edited) {
      const current = parseSet(await read(s.file)).questions;
      if (same(current, s.questions)) continue;
      // khác cả bản gốc lẫn bản mình gửi lần trước: có người khác (hoặc máy khác) đã đổi đề này
      const known = [s.base || remote.find(r => r.title == s.title)?.questions, s.sent];
      if (!known.some(k => k && same(k, current)) && !confirm(`Đề "${s.title}" ${open ? `trong pull request #${open.number}` : 'trên GitHub'} có thay đổi mà bản trên máy này không dựa vào. Gửi tiếp sẽ ghi đè thay đổi đó. Vẫn gửi?`))
        return stat('Đã hủy, chưa gửi gì.');
      files.push({path: s.file, content: await buildFile(s.title, s.questions)});
      sent.push(s);
      const entry = index.sets.find(e => e.file == s.file);
      if (entry && entry.count != s.questions.length) { entry.count = s.questions.length; recount = true; }
    }
    if (!files.length) return stat(open ? `Pull request #${open.number} đã giống bản này, không có gì để gửi.` : 'Bản trên GitHub đã giống bản này, không có gì để gửi.');
    if (recount) files.push({path: 'de/index.json', content: JSON.stringify(index, null, 1) + '\n'});

    // mọi file vào chung một commit
    const message = 'Sửa đề: ' + sent.map(s => s.title).join('; ');
    const parent = await api('git/commits/' + head);
    const tree = await api('git/trees', 'POST', {base_tree: parent.tree.sha, tree: files.map(f => ({...f, mode: '100644', type: 'blob'}))});
    const commit = await api('git/commits', 'POST', {message, tree: tree.sha, parents: [head]});
    let pr = open;
    // không force: nhánh vừa có commit mới thì GitHub từ chối, bấm gửi lại là được
    if (open) await api('git/refs/heads/' + ref, 'PATCH', {sha: commit.sha});
    else {
      await api('git/refs', 'POST', {ref: 'refs/heads/' + branch, sha: commit.sha});
      try { pr = await api('pulls', 'POST', {title: message, head: branch, base: 'main', body: 'Sửa từ trình sửa đề trên web.'}) }
      catch (e) { throw new Error(`${e.message}. Nhánh ${branch} đã được tạo, có thể xóa trên GitHub`) }
    }
    sent.forEach(s => s.sent = copy(s.questions));
    save();
    const p = $('#prstat');
    if (p) p.innerHTML = `${open ? 'Đã thêm commit vào' : 'Đã tạo'} <a href="${esc(pr.html_url)}" target="_blank" rel="noopener">pull request #${+pr.number}</a> (${sent.length} đề). Merge để cập nhật trang.`;
  } catch (e) {
    stat(`Không gửi được: ${e.message}. Bản sửa vẫn còn trên máy này.`);
  } finally { sending = false }
}

function restore() {
  if (!confirm('Bỏ mọi thay đổi trên máy này đối với đề này?')) return;
  const s = setOf(doc()), i = sets.indexOf(s);
  const r = remote.find(r => r.title == s.title);
  // chưa tải được bản trong repo (mất mạng): dùng bản gốc đã giữ
  const {base, sent, ...rest} = s;
  sets[i] = {...(r || {...rest, questions: base}), builtin: 1};
  save();
  ed.docs.splice(ed.n, 1);
  // còn đề khác đang sửa thì ở lại, không làm mất bản nháp của chúng
  if (ed.docs.length) { ed.n = 0; ed.msg = `Đã dùng lại bản gốc: ${s.title}.`; editor(); scrollTo(0, 0); }
  else { ed = null; home(); }
}

app.addEventListener('click', e => {
  if (e.target.closest('[data-editq]')) {
    const x = qs[cur], s = sets.find(s => s.title == x.set);
    return openEditor([x.set], s ? Math.max(0, s.questions.indexOf(x.q)) : 0, cur);
  }
  const b = e.target.closest('[data-ed]'); if (!b || !ed) return;
  const a = b.dataset.ed, d = doc(), q = d.qs[d.i], k = +b.dataset.k;
  const to = i => { d.i = Math.max(0, Math.min(d.qs.length - 1, i)); editor(); scrollTo(0, 0) };
  const changed = () => { d.dirty = true; ed.msg = ''; editor() };
  if (a == 'close') closeEditor();
  else if (a == 'save') { if (saveEdit()) editor(); }
  else if (a == 'prev') { ed.msg = ''; to(d.i - 1); }
  else if (a == 'next') { ed.msg = ''; to(d.i + 1); }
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
    d.qs.splice(d.i + 1, 0, a == 'addq' ? {q: '', options: ['', ''], answer: ''} : {q: '', items: [{text: '', answer: true}]});
    d.i++; changed(); scrollTo(0, 0);
  }
  else if (a == 'delq') { if (confirm(`Xóa câu ${d.i + 1}?`)) { d.qs.splice(d.i, 1); d.i = Math.min(d.i, d.qs.length - 1); changed(); } }
  else if (a == 'download') download();
  else if (a == 'restore') restore();
  else if (a == 'pr') pullRequest();
});

app.addEventListener('input', e => {
  const t = e.target, f = t.dataset.f; if (!ed || !f || f == 'goto' || f == 'set') return;
  const d = doc(), q = d.qs[d.i], k = +t.dataset.k;
  if (f == 'q') q.q = t.value;
  else if (f == 'explain') q.explain = t.value;
  else if (f == 'opt') q.options[k] = t.value;
  else if (f == 'item') q.items[k].text = t.value;
  else if (f == 'tf') q.items[k].answer = t.value == '1';
  else if (f == 'key') q.answer = q.options.map((_, j) => j).filter(j => j == k ? t.checked : q.answer.includes(L(j))).map(L).join('');
  d.dirty = true;
});

app.addEventListener('change', e => {
  const f = ed && e.target.dataset.f;
  if (f != 'goto' && f != 'set') return;
  if (f == 'set') ed.n = +e.target.value;
  else doc().i = Math.max(0, Math.min(doc().qs.length - 1, (parseInt(e.target.value) || 1) - 1));
  ed.msg = ''; editor();
});

addEventListener('beforeunload', e => { if (ed && dirty()) e.preventDefault() });
