// Dựng file đề tự luận (chỉ có đề, cả đề trên một trang) từ markdown + LaTeX.
//
//   cd tools/essay && npm install --no-package-lock
//   node build.mjs nguon.md --title "Tên đề" -o /tmp/de.html
//
// Nguồn: "# PHẦN ..." (nếu có), "## Chương ...", "### Bài n. Đề bài" (hoặc "**Bài n. Đề bài**"),
// nhóm ý "1. ..." (nếu có), mỗi ý một dòng "a) ...", công thức trong $...$.
// Đáp án (tùy chọn): sau dòng "# Đáp án", mỗi bài "### Bài n" rồi các ý "a) ..."; in ở cuối trang.
// Công thức được đổi sẵn thành MathML nên trang không cần thư viện, dùng được khi mất mạng.
import fs from 'node:fs';
import temml from 'temml';

const args = process.argv.slice(2);
const opt = name => { const i = args.indexOf(name); return i < 0 ? '' : args.splice(i, 2)[1] };
const title = opt('--title'), out = opt('-o'), src = args[0];
const fail = m => { console.error('LỖI: ' + m); process.exit(1) };
if (!src || !title || !out) fail('dùng: node build.mjs nguon.md --title "Tên đề" -o ra.html');

const questions = [];
let part = '', chapter = '', answering = false, target;
fs.readFileSync(src, 'utf8').split(/\r?\n/).forEach((raw, n) => {
  const line = raw.trim();
  let m;
  if (!line || line == '---') return;
  if (line == '# Đáp án') answering = true;
  else if (answering) {
    if ((m = line.match(/^### (Bài \d+)$/))) {
      target = questions.find(q => q.q.startsWith(m[1] + '.'));
      if (!target || target.answers) fail(`dòng ${n + 1}: không có hoặc lặp ${m[1]}`);
      target.answers = [];
    } else if (/^[a-z]\) /.test(line) && target) target.answers.push(line);
    else fail(`dòng ${n + 1} không đúng cấu trúc đáp án: ${line}`);
  }
  else if ((m = line.match(/^# (.+)$/))) part = m[1];
  else if ((m = line.match(/^## (.+)$/))) chapter = m[1];
  else if ((m = line.match(/^### (.+)$/) || line.match(/^\*\*(Bài \d+\..*)\*\*$/))) {
    questions.push({...(part && {part}), ...(chapter && {chapter}), q: m[1], parts: []});
    part = chapter = '';
  }
  else if (/^([a-z]\)|\d+\.) /.test(line) && questions.length) questions.at(-1).parts.push(line);
  else fail(`dòng ${n + 1} không đúng cấu trúc: ${line}`);
});
if (!questions.length) fail('không thấy bài nào');
const isItem = p => /^[a-z]\) /.test(p); // còn lại là tên nhóm "1. ..."

if (answering) for (const q of questions) {
  const labels = a => (a || []).filter(isItem).map(x => x[0]).join('');
  if (labels(q.answers) != labels(q.parts)) fail(`đáp án thiếu hoặc lệch ý: ${q.q}`);
}

const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tex = s => s.split('$').map((t, i) => i % 2 ? temml.renderToString(t.replace(/\\lim_/g, '\\lim\\limits_'), {throwOnError: true}) : esc(t)).join('');
const list = parts => `<ul>\n${parts.map(p => isItem(p) ? `<li><b>${p.slice(0, 2)}</b><div>${tex(p.slice(3))}</div></li>` : `<li class="group"><div>${tex(p)}</div></li>`).join('\n')}\n</ul>`;
const body = questions.map(q => {
  const [, num, text] = q.q.match(/^(Bài \d+\.)\s*(.*)$/) || [, '', q.q];
  return `${q.part ? `<h2 class="part">${tex(q.part)}</h2>\n` : ''}${q.chapter ? `<h2>${tex(q.chapter)}</h2>\n` : ''}<section>\n<h3><b>${num}</b> ${tex(text)}</h3>\n${list(q.parts)}\n</section>`;
}).join('\n');

const key = !answering ? '' : `\n<h2 id="dap-an">Đáp án</h2>\n` + questions.map(q =>
  `<section>\n<h3><b>${q.q.match(/^Bài \d+\./)[0]}</b></h3>\n${list(q.answers)}\n</section>`).join('\n');
const data = JSON.stringify({format: 'essay-v1', title, questions}, null, 1).replace(/<\//g, '<\\/');
const page = `<!doctype html>
<html lang="vi">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>
@font-face{font-family:"STIX Math Web";src:url(../../fonts/stix-two-math.woff2) format("woff2");font-display:swap}
:root{color-scheme:light dark}
body{font:16px/1.6 system-ui,sans-serif;max-width:44em;margin:2em auto;padding:0 1em}
h2{font-size:1.2em;margin:2em 0 0;border-bottom:2px solid}
h2.part{font-size:1.35em;text-align:center;border:0}
li.group{font-weight:bold}
h3{font-size:1em;font-weight:normal;margin:1.6em 0 .4em}
ul{list-style:none;margin:0;padding:0}
li{display:flex;gap:.6em;align-items:baseline;margin:.6em 0}
li>div{flex:1;min-width:0;overflow-x:auto;overflow-y:hidden;padding:.25em 0}
.disp{margin:.4em 0;overflow-x:auto}
.sub{margin:.25em 0 0 .2em}
math{font-family:"STIX Math Web","Cambria Math",math;font-size:1.1em}
li math{math-style:normal}
.tml-left{text-align:left;text-align:-webkit-left}
mtable.tml-jot>mtr>mtd{padding-top:.5ex;padding-bottom:.5ex}
@media print{body{margin:0;max-width:none;font-size:11pt}.back{display:none}li,h3{break-inside:avoid}h3{break-after:avoid}}
</style>
<p class="back"><a href="../../">← Đề</a>${answering ? ' · <a href="#dap-an">Đáp án ↓</a>' : ''}</p>
<h1>${esc(title)}</h1>
${body}${key}
<script type="application/json" id="quiz">${data}</script>
`;
fs.writeFileSync(out, page);
console.log(`Đã tạo ${out}: ${questions.length} bài, ${questions.reduce((a, q) => a + q.parts.filter(isItem).length, 0)} ý`);
console.log(questions.map((q, i) => `${i + 1}:${q.parts.filter(isItem).map(p => p[0]).join('')}`).join(' '));
