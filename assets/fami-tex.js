/* Đọc file .tex theo mẫu FaMI (skill fami-exam-latex) và dựng thành HTML.
   Dùng chung cho trình duyệt (dethi.html) và Node (tools/de.mjs). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../lib/katex/katex.min.js'));
  else root.FamiTex = factory(root.katex);
})(this, function (katex) {
  'use strict';
  const MACROS = {
    '\\R': '\\mathbb{R}', '\\C': '\\mathbb{C}', '\\Z': '\\mathbb{Z}', '\\N': '\\mathbb{N}',
    '\\sd': '\\mathbin{\\Delta}',
    '\\pmat': '\\begin{pmatrix}#1\\end{pmatrix}', '\\bmat': '\\begin{bmatrix}#1\\end{bmatrix}',
  };
  const MATH_ENVS = /^(equation|align|gather|multline|alignat|eqnarray)\*?$/;
  const IGNORE = new Set(['noindent', 'displaystyle', 'centering', 'raggedright', 'large', 'Large', 'normalsize', 'small',
    'footnotesize', 'bfseries', 'itshape', 'newpage', 'clearpage', 'pagebreak', 'indent', 'relax', 'hfill', 'vfill']);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const stripComments = s => s.replace(/\r\n?/g, '\n').replace(/^[ \t]*%.*\n/gm, '').replace(/(^|[^\\])((?:\\\\)*)%.*$/gm, '$1$2');

  // Đọc {…} bắt đầu tại vị trí i (cho phép khoảng trắng phía trước). Trả [nội dung, vị trí sau '}'].
  function group(s, i) {
    while (/\s/.test(s[i] || '')) i++;
    if (s[i] !== '{') throw new Error('thiếu đối số {…} gần: ' + s.slice(Math.max(0, i - 30), i + 20));
    let d = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === '\\') j++;
      else if (s[j] === '{') d++;
      else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1];
    }
    throw new Error('ngoặc { chưa đóng gần: ' + s.slice(i, i + 40));
  }
  function args(s, i, n) {
    const out = [];
    for (let k = 0; k < n; k++) { const [a, j] = group(s, i); out.push(a); i = j; }
    return [out, i];
  }
  function optArg(s, i) {
    const m = /^\s*\[([^\]]*)\]/.exec(s.slice(i));
    return m ? [m[1], i + m[0].length] : ['', i];
  }
  // Vị trí của \end{env} khớp với \begin{env} (tính cả lồng nhau).
  function envEnd(s, i, env) {
    const re = new RegExp('\\\\(begin|end)\\{' + env.replace('*', '\\*') + '\\}', 'g');
    re.lastIndex = i;
    let d = 1, m;
    while ((m = re.exec(s))) {
      d += m[1] === 'begin' ? 1 : -1;
      if (!d) return [m.index, re.lastIndex];
    }
    throw new Error('thiếu \\end{' + env + '}');
  }
  // Tách theo dấu phân cách ở mức ngoài cùng (không nằm trong {…}, môi trường con hay công thức).
  function splitTop(s, sep) {
    const parts = [];
    let d = 0, env = 0, math = false, last = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (!d && !env && !math && s.startsWith(sep, i)) { parts.push(s.slice(last, i)); i += sep.length - 1; last = i + 1; continue; }
      if (c === '\\') {
        if (s.startsWith('\\begin{', i)) env++;
        else if (s.startsWith('\\end{', i)) env--;
        else if (s[i + 1] === '(' || s[i + 1] === '[') math = true;
        else if (s[i + 1] === ')' || s[i + 1] === ']') math = false;
        i++;
      } else if (c === '{') d++;
      else if (c === '}') d--;
      else if (c === '$') math = !math;
    }
    parts.push(s.slice(last));
    return parts;
  }

  function math(tex, display, ctx) {
    try {
      // KaTeX không hiểu @{…} trong khai báo cột của array.
      const fixed = tex.replace(/(\\begin\{array\}\s*\{)((?:[^{}]|\{[^{}]*\})*)\}/g, (m, a, spec) => a + spec.replace(/@\{[^{}]*\}/g, '') + '}');
      // KaTeX tách dấu tiếng Việt trong \text{…}: giữ chỗ bằng một ký tự riêng rồi chèn lại chữ nguyên vẹn.
      const words = [];
      const safeText = fixed.replace(/\\text\{([^{}$\\]*[^\x00-\x7f][^{}$\\]*)\}/g, (m, t) =>
        '\\text{' + String.fromCharCode(0x4e00 + words.push(t.normalize('NFC')) - 1) + '}');
      return katex.renderToString(safeText, { displayMode: display, throwOnError: true, strict: 'ignore', output: 'html', macros: Object.assign({}, MACROS) })
        .replace(/[\u4e00-\u4fff]/g, c => words[c.charCodeAt(0) - 0x4e00] === undefined ? c : esc(words[c.charCodeAt(0) - 0x4e00]).replace(/ /g, '&nbsp;'));
    } catch (e) {
      ctx.errors.push('Công thức lỗi: ' + tex.trim().slice(0, 80) + ' — ' + e.message.replace(/^KaTeX parse error: /, ''));
      return '<code class="loi">' + esc(tex) + '</code>';
    }
  }
  function findClose(s, i, close) {
    let d = 0;
    for (let j = i; j < s.length; j++) {
      if (!d && s.startsWith(close, j)) return j;
      if (s[j] === '\\') j++;
      else if (s[j] === '{') d++;
      else if (s[j] === '}') d--;
    }
    throw new Error('công thức chưa đóng (' + close + '): ' + s.slice(i, i + 40));
  }

  // Dựng một đoạn văn bản LaTeX. Khối (công thức riêng dòng, danh sách…) ngắt đoạn <p>.
  function render(s, ctx) {
    const out = [];
    let buf = '';
    const flush = () => { if (buf.trim()) out.push('<p>' + buf.trim() + '</p>'); buf = ''; };
    const block = h => { flush(); out.push(h); };
    const inner = t => { const h = render(t, ctx); return /^<p>(?:(?!<\/p>)[\s\S])*<\/p>$/.test(h) ? h.slice(3, -4) : h; };

    for (let i = 0; i < s.length;) {
      const c = s[i];
      if (c === '$') {
        const dd = s[i + 1] === '$', close = dd ? '$$' : '$', j = findClose(s, i + close.length, close);
        const h = math(s.slice(i + close.length, j), dd, ctx);
        dd ? block('<div class="dm">' + h + '</div>') : (buf += h);
        i = j + close.length;
      } else if (c === '{') {
        const [g, j] = group(s, i); buf += inner(g); i = j;
      } else if (c === '\n') {
        const m = /^\n[ \t]*\n\s*/.exec(s.slice(i));
        if (m) { flush(); i += m[0].length; } else { buf += ' '; i++; }
      } else if (c === '~') { buf += '&nbsp;'; i++; }
      else if (s.startsWith('---', i)) { buf += '—'; i += 3; }
      else if (s.startsWith('--', i)) { buf += '–'; i += 2; }
      else if (s.startsWith('``', i)) { buf += '“'; i += 2; }
      else if (s.startsWith("''", i)) { buf += '”'; i += 2; }
      else if (c !== '\\') { buf += esc(c); i++; }
      else {
        const m = /^\\([a-zA-Z]+)\*?|^\\([\s\S])/.exec(s.slice(i));
        if (!m) { i++; continue; }
        const name = m[1] || m[2];
        i += m[0].length;
        let a, g;
        if (name === '(' || name === '[') {
          const close = name === '(' ? '\\)' : '\\]', j = findClose(s, i, close), h = math(s.slice(i, j), name === '[', ctx);
          name === '[' ? block('<div class="dm">' + h + '</div>') : (buf += h);
          i = j + 2;
        } else if (name === '\\') { [, i] = optArg(s, i); buf += '<br>'; }
        else if ('%&#$_{}'.includes(name)) buf += esc(name);
        else if (/^[\s,;:]$/.test(name)) buf += ' ';
        else if (name === 'par' || name === 'smallskip' || name === 'medskip' || name === 'bigskip') flush();
        else if (IGNORE.has(name)) continue;
        else if (name === 'quad') buf += '<span class="quad"></span>';
        else if (name === 'qquad') buf += '<span class="quad q2"></span>';
        else if (name === 'textemdash') { buf += '—'; if (s.startsWith('\\ ', i)) { buf += ' '; i += 2; } }
        else if (name === 'dots' || name === 'ldots') buf += '…';
        else if (name === 'vspace' || name === 'hspace') { [, i] = group(s, i); if (name === 'hspace') buf += ' '; }
        else if (name === 'textbf' || name === 'textit' || name === 'emph' || name === 'underline' || name === 'text' || name === 'mbox') {
          [g, i] = group(s, i);
          const tag = { textbf: 'b', textit: 'i', emph: 'i', underline: 'u' }[name] || 'span';
          buf += '<' + tag + '>' + inner(g) + '</' + tag + '>';
        } else if (name === 'boxsolid' || name === 'fbox' || name === 'boxdashed') {
          [g, i] = group(s, i);
          buf += '<span class="khung' + (name === 'boxdashed' ? ' dut' : '') + '"><b>' + inner(g) + '</b></span>';
        } else if (name === 'cau' || name === 'Q') {
          [a, i] = args(s, i, 2);
          buf += '<b>' + (name === 'Q' ? 'Question ' : 'Câu ') + inner(a[0]) + ' (' + inner(a[1]) + ').</b> ';
        } else if (name === 'twoparts') {
          [a, i] = args(s, i, 2);
          block('<div class="hai"><div>' + inner(a[0]) + '</div><div>' + inner(a[1]) + '</div></div>');
        } else if (name === 'sys' || name === 'sysr') {
          [g, i] = group(s, i);
          buf += math('\\left\\{\\begin{array}{' + (name === 'sys' ? 'l' : 'l@{\;}l') + '}' + g + '\\end{array}\\right.', false, ctx);
        } else if (name === 'includegraphics') {
          let o; [o, i] = optArg(s, i); [g, i] = group(s, i);
          block(image(g, o, ctx));
        } else if (name === 'het' || name === 'hetEN') block('<p class="giua">——— ' + (name === 'het' ? 'HẾT' : 'END') + ' ———</p>');
        else if (name === 'begin') {
          [g, i] = group(s, i);
          const env = g, [e, after] = envEnd(s, i, env);
          let body = s.slice(i, e);
          i = after;
          if (env === 'subs' || env === 'itemize' || env === 'enumerate') {
            if (env !== 'subs') [, body] = [0, body.replace(/^\s*\[[^\]]*\]/, '')];
            const items = splitTop(body, '\\item').slice(1);
            const tag = env === 'enumerate' ? 'ol' : 'ul';
            block('<' + tag + ' class="' + env + '">' + items.map(t => '<li>' + render(t.trim(), ctx) + '</li>').join('') + '</' + tag + '>');
          } else if (env === 'center') block('<div class="giua">' + render(body, ctx) + '</div>');
          else if (env === 'minipage') { let k; [, k] = optArg(body, 0); [, k] = group(body, k); block('<div>' + render(body.slice(k), ctx) + '</div>'); }
          else if (env === 'tabular') block(table(body, ctx, inner));
          else if (env === 'tikzpicture') {
            const k = ++ctx.tikz;
            block(ctx.name ? image('hinh/' + ctx.name + '-tikz-' + k + '.svg', '', ctx) : '<p class="loi">[Hình TikZ: chỉ hiện sau khi thêm đề vào kho]</p>');
          } else if (MATH_ENVS.test(env)) {
            const kenv = /^(align|eqnarray|alignat)/.test(env) ? 'aligned' : /^(gather|multline)/.test(env) ? 'gathered' : null;
            if (env.startsWith('alignat')) [, body] = [0, body.slice(group(body, 0)[1])];
            block('<div class="dm">' + math(kenv ? '\\begin{' + kenv + '}' + body + '\\end{' + kenv + '}' : body, true, ctx) + '</div>');
          } else {
            ctx.errors.push('Chưa hỗ trợ môi trường: ' + env);
            block('<pre class="loi">' + esc(body) + '</pre>');
          }
        } else {
          ctx.errors.push('Chưa hỗ trợ lệnh ngoài công thức: \\' + name);
          buf += '<code class="loi">\\' + esc(name) + '</code>';
        }
      }
    }
    flush();
    return out.join('');
  }

  function image(file, opt, ctx) {
    if (!/^[\w\-./]+$/.test(file) || file.includes('..') || file.startsWith('/')) {
      ctx.errors.push('Đường dẫn ảnh không hợp lệ: ' + file);
      return '<p class="loi">[ảnh]</p>';
    }
    ctx.images.push(file);
    const w = /width\s*=\s*([\d.]*)\\(?:line|text)width/.exec(opt);
    const style = w ? ' style="width:' + (parseFloat(w[1] || '1') * 100) + '%"' : '';
    return '<div class="giua"><img src="' + esc(ctx.base + file) + '" alt="Hình minh hoạ"' + style + '></div>';
  }

  function table(body, ctx, inner) {
    const [spec, k] = group(body, 0);
    const rows = splitTop(body.slice(k), '\\\\').map(r => r.replace(/\\hline|\\cline\{[^}]*\}/g, '').trim()).filter(Boolean);
    return '<table class="' + (spec.includes('|') ? 'ke' : '') + '">' +
      rows.map(r => '<tr>' + splitTop(r, '&').map(x => '<td>' + inner(x.trim()) + '</td>').join('') + '</tr>').join('') + '</table>';
  }

  const plain = t => t.replace(/\\\\/g, ' ').replace(/\\(textbf|textit|emph)/g, '').replace(/[{}$]/g, '').replace(/--/g, '–').replace(/\s+/g, ' ').trim();

  // Tách file thành danh sách đề; mỗi đề gồm đầu đề và các câu (giữ nguyên mã nguồn).
  function parse(source) {
    const clean = stripComments(source);
    const start = clean.indexOf('\\begin{document}');
    const preamble = start < 0 ? '' : source.slice(0, source.indexOf('\n\\begin{document}') + 1);
    let body = start < 0 ? clean : clean.slice(start + 16);
    body = body.split('\\end{document}')[0];
    const heads = [...body.matchAll(/\\examhead(nonote)?(?=\s*\{)/g)];
    const exams = heads.map((m, n) => {
      const chunk = body.slice(m.index + m[0].length, n + 1 < heads.length ? heads[n + 1].index : body.length)
        .replace(/\\(newpage|clearpage)\b/g, '');
      const [h, k] = args(chunk, 0, m[1] ? 3 : 4);
      const rest = chunk.slice(k);
      const marks = [...rest.matchAll(/\\(cau|Q)\s*\{(\d+)\}\s*\{([^}]*)\}/g)];
      const questions = marks.map((q, j) => ({
        n: +q[2], points: q[3], kind: q[1],
        src: rest.slice(q.index, j + 1 < marks.length ? marks[j + 1].index : rest.length).trim(),
      }));
      const [box, title, subtitle, note] = h;
      const label = plain(box.replace(/\\box(solid|dashed)/, ''));
      const head = plain(title), sub = plain(subtitle);
      const subject = (/MÔN\s+(.*?)\s*(?:(?:[-–]\s*)?Học\s*k[ìỳ]|[-–]\s*Semester|$)/i.exec(head) || [])[1] || head;
      return {
        box, title, subtitle, note: note || '', label,
        intro: rest.slice(0, marks.length ? marks[0].index : rest.length).trim(),
        questions,
        meta: {
          label, title: head, subtitle: sub, subject,
          term: (/(?:Học\s*k[ìỳ]|Semester)\s*:?\s*([\w.\-]+\d)/i.exec(head + ' ' + sub) || [])[1] || '',
          code: (/Mã\s*HP\s*:\s*([^,.;]+)/i.exec(sub) || [])[1] || '',
          minutes: +((/(\d+)\s*(?:phút|min)/i.exec(sub) || [])[1] || 0),
          count: questions.length,
          points: Math.round(questions.reduce((t, q) => t + (parseFloat(q.points.replace(',', '.')) || 0), 0) * 100) / 100,
        },
      };
    });
    return { preamble, exams };
  }

  // Dựng một đề thành HTML. opts.base: thư mục chứa ảnh; opts.name: tên file (cho hình TikZ);
  // opts.tikzStart: số hình TikZ đã có ở các đề trước trong cùng file.
  function renderExam(exam, opts) {
    const ctx = { errors: [], images: [], tikz: (opts && opts.tikzStart) || 0, base: (opts && opts.base) || '', name: opts && opts.name };
    const safe = f => { try { return f(); } catch (e) { ctx.errors.push(e.message); return '<p class="loi">' + esc(e.message) + '</p>'; } };
    let html = '<div class="so-de">' + safe(() => render(exam.box, ctx)) + '</div>' +
      '<div class="tieu-de">' + safe(() => render(exam.title + '\n\n' + exam.subtitle, ctx)) + '</div>';
    if (exam.note) html += safe(() => '<p class="chu-y"><i>Chú ý: ' + render(exam.note, ctx).replace(/^<p>|<\/p>$/g, '') + '</i></p>');
    if (exam.intro) html += safe(() => render(exam.intro, ctx));
    html += exam.questions.map(q => '<div class="cau" data-n="' + q.n + '">' +
      safe(() => render(q.src, Object.assign(ctx, q.base !== undefined ? { base: q.base, name: q.name, tikz: q.tikzStart } : {}))) + '</div>').join('');
    return { html, errors: ctx.errors, images: ctx.images, tikz: ctx.tikz };
  }

  return { parse, renderExam, stripComments };
});
