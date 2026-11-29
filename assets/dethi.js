'use strict';
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let catalog = null, timer = null, local = null; // local: file .tex mở từ máy
const cache = new Map();

async function fetchText(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`Không tải được ${url} (${r.status})`);
  return r.text();
}
async function load(name) {
  if (name === '_may' && local) return local;
  if (!cache.has(name)) {
    const src = await fetchText(`de/${encodeURIComponent(name)}.tex`);
    cache.set(name, { name, src, doc: FamiTex.parse(src), base: 'de/' });
  }
  return cache.get(name);
}
// Số hình TikZ nằm trước đề thứ i trong file (để đánh số ảnh đúng).
const tikzBefore = (doc, i) => doc.exams.slice(0, i)
  .reduce((n, e) => n + (e.questions.map(q => q.src).join('').match(/\\begin\{tikzpicture\}/g) || []).length, 0);

function home() {
  const all = catalog.flatMap(f => f.exams.map((e, i) => ({ ...e, name: f.file.replace(/\.tex$/, ''), i })))
    .sort((a, b) => b.term.replace(/\./g, '').localeCompare(a.term.replace(/\./g, '')) || a.code.localeCompare(b.code) || (parseInt(a.label.replace(/\D/g, '')) || 0) - (parseInt(b.label.replace(/\D/g, '')) || 0));
  const subjects = [...new Set(all.map(e => e.subject))].sort((a, b) => a.localeCompare(b, 'vi'));
  app.innerHTML = `<main class="kho"><h1>Kho đề FaMI</h1>
    <div class="cong-cu">
      <input type="search" id="tim" placeholder="Tìm theo môn, mã HP, học kì, số đề…" aria-label="Tìm đề">
      <label class="nut">Mở file .tex<input type="file" id="mo" accept=".tex" hidden></label>
    </div><div id="ds"></div></main>`;
  const draw = () => {
    const q = document.getElementById('tim').value.trim().toLowerCase();
    const hit = e => [e.label, e.title, e.subtitle, e.name].join(' ').toLowerCase().includes(q);
    document.getElementById('ds').innerHTML = subjects.map(s => {
      const list = all.filter(e => e.subject === s && hit(e));
      if (!list.length) return '';
      const codes = [...new Set(all.filter(e => e.subject === s).map(e => e.code))].sort()
        .filter(c => all.filter(e => e.subject === s && e.code === c).length > 1);
      const mixes = codes.map(c => `<a class="nut" href="#/tron/${encodeURIComponent(s)}/${encodeURIComponent(c)}/${Date.now() % 1e6}">Trộn đề ${esc(c)}</a>`).join('');
      return `<h2>${esc(s)}</h2><div class="cong-cu tron">${mixes}</div>
        <ul class="ds">${list.map(e => `<li><a href="#/de/${encodeURIComponent(e.name)}/${e.i}"><b>${esc(e.label)}</b> · ${esc(e.title)}
        <small>${esc(e.subtitle)} ${e.count} câu, ${e.points} điểm</small></a></li>`).join('')}</ul>`;
    }).join('') || '<p>Không có đề nào khớp.</p>';
  };
  document.getElementById('tim').oninput = draw;
  document.getElementById('mo').onchange = async ev => {
    const f = ev.target.files[0];
    if (!f) return;
    try {
      const src = await f.text(), doc = FamiTex.parse(src);
      if (!doc.exams.length) throw new Error('File không có \\examhead / \\examheadnonote.');
      local = { name: '_may', src, doc, base: '', fileName: f.name };
      location.hash === '#/de/_may/0' ? route() : (location.hash = '#/de/_may/0');
    } catch (e) { alert(e.message); }
  };
  draw();
}

function show({ exams, errors, title, download, nav = '', minutes }) {
  const narrow = innerWidth < 600;
  let view = get('fami-view', narrow ? 'doc' : 'giay');
  app.innerHTML = `<div class="thanh">
      <a class="nut" href="#/">← Kho đề</a>${nav}<span class="gian"></span>
      ${minutes ? `<span class="dong-ho" id="dh">${minutes}:00</span><button id="tg">Bắt đầu tính giờ</button>` : ''}
      <button id="v-giay">Trang A5</button><button id="v-doc">Chế độ đọc</button>
      <button id="in">In / lưu PDF</button><button id="tai">Tải .tex</button>
    </div>
    ${errors.length ? `<div class="bao-loi"><b>Có chỗ chưa hiển thị được:</b><br>${errors.map(esc).join('<br>')}</div>` : ''}
    <div id="trang">${exams.map(h => `<article class="giay"><table class="khung-trang">
      <thead><tr><td><div class="dau-trang">FaMI Rebel Clb</div></td></tr></thead>
      <tbody><tr><td>${h}</td></tr></tbody></table></article>`).join('')}</div>`;
  document.title = title;
  const box = document.getElementById('trang');
  const fit = () => {
    // Màn hình hẹp hơn A5 thì thu nhỏ trang, màn rộng thì phóng to để dễ đọc.
    const z = view === 'giay' ? Math.min(1.5, (document.documentElement.clientWidth - 32) / 560) : 1;
    box.querySelectorAll('.giay').forEach(p => p.style.zoom = z);
  };
  const apply = () => {
    box.className = view === 'doc' ? 'doc' : '';
    for (const v of ['giay', 'doc']) document.getElementById('v-' + v).setAttribute('aria-pressed', v === view);
    fit();
  };
  for (const v of ['giay', 'doc']) document.getElementById('v-' + v).onclick = () => { view = v; set('fami-view', v); apply(); };
  onresize = fit;
  apply();
  document.getElementById('in').onclick = () => print();
  document.getElementById('tai').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([download.text], { type: 'application/x-tex' }));
    a.download = download.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const tg = document.getElementById('tg');
  if (tg) tg.onclick = () => {
    const dh = document.getElementById('dh');
    if (timer) { clearInterval(timer); timer = null; dh.textContent = `${minutes}:00`; dh.classList.remove('het'); tg.textContent = 'Bắt đầu tính giờ'; return; }
    const end = Date.now() + minutes * 60000;
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      dh.textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Hết giờ';
      dh.classList.toggle('het', left < 300);
      if (!left) clearInterval(timer);
    };
    timer = setInterval(tick, 500);
    tg.textContent = 'Dừng';
    tick();
  };
}

async function viewExam(name, i) {
  const f = await load(name), exam = f.doc.exams[i];
  if (!exam) throw new Error('Không tìm thấy đề này.');
  const r = FamiTex.renderExam(exam, { base: f.base, name: name === '_may' ? null : name, tikzStart: tikzBefore(f.doc, i) });
  if (f.name === '_may' && r.images.length) r.errors.push('Ảnh chỉ hiện sau khi đề được thêm vào kho.');
  const link = (k, t) => f.doc.exams[k] ? `<a class="nut" href="#/de/${encodeURIComponent(name)}/${k}">${t}</a>` : '';
  show({
    exams: [r.html], errors: r.errors, title: `${exam.label} – ${exam.meta.subject}`, minutes: exam.meta.minutes,
    nav: link(i - 1, '‹ Đề trước') + link(i + 1, 'Đề sau ›'),
    download: { text: f.src, name: f.fileName || name + '.tex' },
  });
}

// Trộn đề: câu k lấy ngẫu nhiên từ câu k của các đề cùng môn, nên giữ được cấu trúc và thang điểm.
async function mix(subject, code, seed) {
  const names = catalog.filter(f => f.exams.some(e => e.subject === subject && e.code === code)).map(f => f.file.replace(/\.tex$/, ''));
  const files = await Promise.all(names.map(load));
  const pool = files.flatMap(f => f.doc.exams.flatMap((e, i) => e.meta.subject === subject && e.meta.code === code ? [{ f, e, i }] : []));
  if (!pool.length) throw new Error('Không có đề của môn này.');
  let s = +seed || 1;
  const rand = n => { s = (s * 48271) % 2147483647; return s % n; };
  for (let k = 0; k < 3; k++) rand(1);
  const base = pool[rand(pool.length)];
  const questions = base.e.questions.map(q => {
    // Chỉ đổi với câu cùng số thứ tự VÀ cùng điểm.
    const same = pool.flatMap(p => p.e.questions.filter(x => x.n === q.n && x.points === q.points).map(x => ({ x, p })));
    const { x, p } = same[rand(same.length)];
    return { ...x, base: 'de/', name: p.f.name, tikzStart: tikzBefore(p.f.doc, p.i) + (p.e.questions.slice(0, p.e.questions.indexOf(x)).map(y => y.src).join('').match(/\\begin\{tikzpicture\}/g) || []).length };
  });
  const exam = { ...base.e, box: '\\boxsolid{ĐỀ TRỘN}', questions };
  const r = FamiTex.renderExam(exam, {});
  const head = exam.note
    ? `\\examhead{${exam.box}}\n{${exam.title}}\n{${exam.subtitle}}\n{${exam.note}}`
    : `\\examheadnonote{${exam.box}}\n{${exam.title}}\n{${exam.subtitle}}`;
  const preamble = base.f.doc.preamble;
  const body = `${head}\n\n${[exam.intro, ...questions.map(q => q.src.replace(/\\(newpage|clearpage)\b/g, ''))].filter(Boolean).join('\n\n')}\n`;
  show({
    exams: [r.html], errors: r.errors, title: `Đề trộn – ${subject} ${code}`, minutes: exam.meta.minutes,
    nav: `<a class="nut" href="#/tron/${encodeURIComponent(subject)}/${encodeURIComponent(code)}/${(+seed + 7919) % 1000003}">Trộn lại</a>`,
    download: { text: preamble ? `${preamble}\\begin{document}\n${body}\\end{document}\n` : body, name: 'de-tron.tex' },
  });
}

async function route() {
  clearInterval(timer);
  timer = null;
  onresize = null;
  try {
    catalog ??= JSON.parse(await fetchText('de/danh-muc.json'));
    const [kind, a, b, c] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    if (kind === 'de' && a === '_may' && !local) location.hash = '#/';
    else if (kind === 'de') await viewExam(a, +b || 0);
    else if (kind === 'tron') await mix(a, b, c);
    else { document.title = 'Kho đề FaMI'; home(); }
    scrollTo(0, 0);
  } catch (e) {
    app.innerHTML = `<main class="kho"><p class="loi">${esc(e.message)}</p><p><a href="#/">← Kho đề</a></p>
      ${location.protocol === 'file:' ? '<p>Trang cần chạy qua máy chủ web: <code>python3 -m http.server</code> trong thư mục repo.</p>' : ''}</main>`;
  }
}
addEventListener('hashchange', route);
route();
