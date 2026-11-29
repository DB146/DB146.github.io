#!/usr/bin/env node
// Quản lý kho đề. Không cần cài thêm gói nào.
//   node tools/de.mjs add <file.tex> [--name TEN] [--force]   kiểm tra, chép vào de/, cập nhật danh mục
//   node tools/de.mjs check [file.tex ...]                    chỉ kiểm tra (mặc định: cả kho)
//   node tools/de.mjs index                                   dựng lại de/danh-muc.json
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DE = path.join(ROOT, 'de');
const FamiTex = createRequire(import.meta.url)('../assets/fami-tex.js');
const stem = f => path.basename(f, '.tex');
const tikzBlocks = src => FamiTex.stripComments(src.split('\\begin{document}').pop()).match(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g) || [];

// imgDir: nơi tìm ảnh mà đề tham chiếu
function check(file, name, imgDir) {
  const errors = [], warns = [];
  const src = fs.readFileSync(file, 'utf8');
  let doc;
  try { doc = FamiTex.parse(src); } catch (e) { return { errors: [e.message], warns, exams: [] }; }
  if (!doc.exams.length) errors.push('Không thấy \\examhead / \\examheadnonote');
  let tikz = 0;
  for (const [i, ex] of doc.exams.entries()) {
    const tag = `[${ex.label || 'đề ' + (i + 1)}]`;
    const r = FamiTex.renderExam(ex, { name, tikzStart: tikz });
    tikz = r.tikz;
    errors.push(...r.errors.map(e => `${tag} ${e}`));
    for (const img of r.images) {
      if (!img.includes('-tikz-') && !fs.existsSync(path.join(imgDir, img))) errors.push(`${tag} thiếu ảnh ${img}`);
    }
    const nums = ex.questions.map(q => q.n);
    if (!nums.length) errors.push(`${tag} không có câu nào (\\cau{n}{điểm})`);
    else if (nums.some((n, k) => n !== k + 1)) errors.push(`${tag} số câu không liên tục: ${nums.join(', ')}`);
    if (ex.meta.points !== 10) warns.push(`${tag} tổng điểm = ${ex.meta.points} (thang thường là 10)`);
    if (ex.note) warns.push(`${tag} còn dòng "Chú ý" (quy ước: dùng \\examheadnonote)`);
    const all = ex.intro + ex.questions.map(q => q.src).join('\n');
    if (/\\het(EN)?\b/.test(all)) warns.push(`${tag} còn dòng HẾT/END (quy ước: bỏ)`);
    if (!ex.meta.minutes) warns.push(`${tag} không đọc được thời gian làm bài`);
    console.log(`${tag} ${ex.meta.subject}: ${nums.length} câu, ${ex.meta.points} điểm`);
  }
  if (src.includes('???')) warns.push('Còn chỗ đánh dấu ??? cần người dùng xác nhận');
  return { errors, warns, exams: doc.exams };
}

function report(label, r) {
  r.warns.forEach(w => console.log('  CẢNH BÁO:', w));
  r.errors.forEach(e => console.log('  LỖI:', e));
  console.log(`${label}: ${r.errors.length ? r.errors.length + ' lỗi' : 'OK'}`);
}

// Trình duyệt không chạy được TikZ nên xuất mỗi hình ra SVG (giữ đúng kích thước).
function buildTikz(file, name) {
  const src = fs.readFileSync(file, 'utf8');
  const libs = (src.match(/\\usetikzlibrary\{[^}]*\}|\\usepackage\{pgfplots\}|\\pgfplotsset\{[^}]*\}/g) || []).join('\n');
  tikzBlocks(src).forEach((block, i) => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tikz-'));
    fs.writeFileSync(path.join(tmp, 'h.tex'),
      `\\documentclass[border=2pt]{standalone}\n\\usepackage{amsmath,amssymb,tikz}\n${libs}\n\\begin{document}\n${block}\n\\end{document}\n`);
    const out = path.join(DE, 'hinh', `${name}-tikz-${i + 1}`);
    try {
      execFileSync('pdflatex', ['-no-shell-escape', '-interaction=nonstopmode', '-halt-on-error', 'h.tex'], { cwd: tmp, stdio: 'ignore' });
      execFileSync('pdftocairo', ['-svg', path.join(tmp, 'h.pdf'), out + '.svg']);
      console.log('  hình:', path.relative(ROOT, out + '.svg'));
    } catch {
      console.log(`  LỖI: không dựng được hình TikZ ${i + 1} (cần pdflatex + pdftocairo). Tự xuất ảnh vào ${path.relative(ROOT, out)}.svg`);
      process.exitCode = 1;
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  });
}

const files = () => fs.readdirSync(DE).filter(f => f.endsWith('.tex')).sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));

function index() {
  const list = files().map(f => ({ file: f, exams: FamiTex.parse(fs.readFileSync(path.join(DE, f), 'utf8')).exams.map(e => e.meta) }));
  fs.writeFileSync(path.join(DE, 'danh-muc.json'), JSON.stringify(list, null, 1) + '\n');
  console.log(`Danh mục: ${list.length} file, ${list.reduce((n, f) => n + f.exams.length, 0)} đề`);
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'add') {
  const opt = { force: rest.includes('--force') };
  const n = rest.indexOf('--name');
  if (n >= 0) opt.name = rest[n + 1];
  const file = rest.find((a, i) => !a.startsWith('--') && (n < 0 || i !== n + 1));
  if (!file) { console.error('Thiếu đường dẫn file .tex'); process.exit(2); }
  const name = (opt.name || stem(file)).replace(/\.tex$/, '');
  if (!/^[A-Za-z0-9_-]+$/.test(name)) { console.error(`Tên "${name}" chỉ được gồm chữ không dấu, số, _ và -. Dùng --name.`); process.exit(2); }
  const dest = path.join(DE, name + '.tex');
  if (fs.existsSync(dest) && !opt.force) { console.error(`de/${name}.tex đã có. Dùng --name để đổi tên, hoặc --force để ghi đè.`); process.exit(1); }
  // Ảnh: tìm cạnh file nguồn trước, rồi tới trong kho.
  const srcDir = path.dirname(path.resolve(file));
  const imgs = FamiTex.parse(fs.readFileSync(file, 'utf8')).exams.flatMap(e => FamiTex.renderExam(e, { name }).images).filter(i => !i.includes('-tikz-'));
  for (const img of imgs) {
    const from = path.join(srcDir, img), to = path.join(DE, img);
    if (fs.existsSync(from) && path.resolve(from) !== to) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); }
  }
  const r = check(file, name, DE);
  report(name, r);
  if (r.errors.length) { console.log('Chưa thêm đề. Sửa lỗi rồi chạy lại.'); process.exit(1); }
  fs.copyFileSync(file, dest);
  buildTikz(dest, name);
  index();
  console.log(`Đã thêm. Xem tại dethi.html#/de/${name}/0`);
} else if (cmd === 'check') {
  const list = rest.length ? rest : files().map(f => path.join(DE, f));
  for (const f of list) {
    const inRepo = path.dirname(path.resolve(f)) === DE;
    const r = check(f, stem(f), inRepo ? DE : path.dirname(path.resolve(f)));
    report(path.basename(f), r);
    if (r.errors.length) process.exitCode = 1;
  }
} else if (cmd === 'index') index();
else { console.log('Dùng: node tools/de.mjs add <file.tex> [--name TEN] [--force] | check [file…] | index'); process.exit(2); }
