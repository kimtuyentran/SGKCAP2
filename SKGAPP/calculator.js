(function () {
  'use strict';
  if (typeof document === 'undefined') return;

  function wireCalculator() {
    const $ = id => document.getElementById('calculator-' + id);
    const panel = $('panel'), input = $('expression'), result = $('result'), error = $('error');
    const menu = $('menu'), menuContent = $('menu-content'), bench = $('workbench');
    const engine = window.ScientificCalculator, api = window.CalculatorModesAPI || window.CalculatorModes, ref = window.CalculatorReference;
    if (!engine || !api || !ref) throw new Error('Thiếu calculator-engine.js, calculator-modes.js hoặc calculator-reference.js.');
    const defaults = () => ({
      angleMode: 'DEG', notation: 'NORM', digits: 10, norm: 1, decimal: 'DOT',
      display: 'MATH', mixed: false, complexFormat: 'RECT', statFrequency: false,
      tableFunctions: 1, recurring: false, contrast: 5
    });
    let settings = defaults(), mode = 'COMP', ans = 0, preAns = 0, shift = false, alpha = false, off = false;
    let variables = Object.fromEntries('ABCDEFXYM'.split('').map(name => [name, 0]));
    let last = 0, view = 'decimal', engShift = 0, overwrite = false, evaluated = false;
    let selection = [0, 0], history = [], historyIndex = 0, historyDraft = '';
    let activeField = input, activeForm = null, menuReturn = input, editingMemory = '';
    const modeDrafts = {};
    const arrayAns = { matrix: null, vector: null };
    const modeNames = ['COMP', 'CMPLX', 'STAT', 'BASE-N', 'EQN', 'MATRIX', 'TABLE', 'VECTOR', 'INEQ', 'RATIO', 'DIST', 'VERIFY'];
    const modeDescriptions = ['Tính thông thường', 'Số phức', 'Thống kê / hồi quy', 'Hệ cơ số', 'Hệ / đa thức', 'Ma trận', 'Bảng hàm', 'Vectơ', 'Bất phương trình', 'Tỉ lệ', 'Phân phối', 'Kiểm chứng · bổ sung'];
    const escape = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    function expressionNames(expression) {
      // Match the engine's number/name tokens, including exponents and implicit 2X.
      return [...String(expression).matchAll(/(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?|([a-zA-Z]+)/g)]
        .filter(match => match[1] && match[1] !== 'e').map(match => match[1].toUpperCase());
    }
    function opts(extra = {}, expression) {
      const options = { angleMode: settings.angleMode, ans, preAns, variables: { ...variables }, complex: mode === 'CMPLX', ...extra };
      // Unused complex registers must not prevent a subsequent real calculation.
      if (expression !== undefined) {
        const used = new Set(expressionNames(expression));
        options.variables = Object.fromEntries(Object.entries(options.variables).filter(([name]) => used.has(name.toUpperCase()) && !(extra.boundX && name.toUpperCase() === 'X')));
        if (!used.has('ANS')) delete options.ans;
        if (!used.has('PREANS')) delete options.preAns;
      }
      delete options.boundX;
      return options;
    }
    const fail = message => { throw new engine.CalculationError(message); };
    const errorTranslations = [
      [/Division by zero/i, 'Không thể chia cho 0.'],
      [/Missing closing parenthesis/i, 'Thiếu dấu ngoặc đóng “)”. Đối số hàm phải ngăn bằng ;.'],
      [/Unknown (?:name|function|variable): (.+)/i, 'Tên hoặc hàm không hợp lệ: $1'],
      [/Wrong number of arguments for (.+)/i, 'Sai số đối số của hàm $1 Dùng ; để ngăn đối số.'],
      [/Function (.+) requires parentheses/i, 'Hàm $1 cần dấu ngoặc.'],
      [/Unsupported character at position (.+)/i, 'Ký tự không hợp lệ tại vị trí $1'],
      [/Enter an expression|Expected a number|Incomplete base expression|Unexpected token/i, 'Biểu thức chưa đầy đủ hoặc thiếu toán tử.'],
      [/Root.*(?:domain|zero)/i, 'Căn không xác định: kiểm tra bậc căn và miền số thực.'],
      [/Tangent is undefined/i, 'tan không xác định tại góc này.'],
      [/Logarithm|logarithm base/i, 'Logarit cần đối số dương và cơ số dương khác 1.'],
      [/Imaginary numbers require complex mode|Invalid numeric value|requires a real number/i, 'Cần giá trị số thực; chuyển CMPLX nếu dùng số phức.'],
      [/Coordinate pairs require complex mode/i, 'Dùng CMPLX cho hàm tọa độ hoặc công cụ Pol / Rec trong CATALOG.'],
      [/must be.*finite|outside.*(?:range|bit)|cannot be represented/i, 'Giá trị vượt giới hạn số hoặc không hữu hạn.'],
      [/Integer argument/i, 'Đối số cần là số nguyên trong phạm vi cho phép.'],
      [/nesting|64 levels|too long/i, 'Biểu thức quá dài hoặc lồng quá sâu.'],
      [/Derivative did not converge/i, 'Đạo hàm không hội tụ tại điểm đã chọn.'],
      [/Integration.*(?:converge|limit|resolved)/i, 'Tích phân chưa hội tụ; hãy kiểm tra hàm và các cận.'],
      [/Solver|Invalid equation/i, 'SOLVE chưa tìm được nghiệm. Kiểm tra phương trình và đổi giá trị X ban đầu.'],
      [/Sequence limit/i, 'Tổng / tích chỉ hỗ trợ tối đa 10.000 số hạng.'],
      [/Numerical calculus.*real mode/i, 'Tích phân, đạo hàm và SOLVE cần chế độ số thực COMP.'],
      [/Matrix is singular/i, 'Ma trận suy biến, không có nghịch đảo.'],
      [/square matrix/i, 'Phép toán cần ma trận vuông.'],
      [/matrix dimensions|Matrix rows/i, 'Kích thước ma trận không phù hợp.'],
      [/linear system dimensions/i, 'Kích thước hệ phương trình không phù hợp.'],
      [/zero polynomial/i, 'Đa thức 0 có vô số nghiệm.'],
      [/polynomials of degree/i, 'Bậc đa thức vượt phạm vi hỗ trợ.'],
      [/Ratio denominator/i, 'Mẫu số của tỉ lệ bằng 0.'],
      [/Cross product/i, 'Tích có hướng cần hai vectơ 3 chiều.'],
      [/vector dimensions|Vectors must/i, 'Hai vectơ phải có cùng số chiều (2 hoặc 3).'],
      [/angle of a zero vector|polar angle of the origin|argument of zero/i, 'Góc của vectơ / số phức 0 không xác định.'],
      [/Invalid.*base|Invalid digit/i, 'Biểu thức hoặc chữ số không hợp lệ trong cơ số đã chọn.'],
      [/Frequency|Total frequency/i, 'Tần số phải là số nguyên không âm và tổng phải dương, tối đa 10⁹.'],
      [/Insufficient data|Regression is singular/i, 'Không đủ dữ liệu độc lập để tính hồi quy.'],
      [/regression requires positive x|Estimate requires positive x/i, 'Hồi quy / ước lượng cần X dương.'],
      [/regression requires positive y|Estimate requires positive y/i, 'Hồi quy / ước lượng cần Y dương.'],
      [/requires nonzero x/i, 'X phải khác 0.'],
      [/Inverse estimate|finite inverse estimate/i, 'Ước lượng ngược không có nghiệm hữu hạn duy nhất.'],
      [/Table exceeds/i, 'Bảng vượt giới hạn 30 dòng (1 hàm) hoặc 20 dòng (2 hàm).'],
      [/table step/i, 'Bước bảng không hợp lệ: khác 0, đúng hướng và đủ lớn.'],
      [/Table functions/i, 'Hãy nhập biểu thức f(X), g(X) không rỗng.'],
      [/Standard deviation/i, 'Độ lệch chuẩn σ phải dương.'],
      [/Probability must/i, 'Xác suất phải nằm trong khoảng từ 0 đến 1.'],
      [/normal distribution bounds/i, 'Cận dưới phải nhỏ hơn hoặc bằng cận trên.'],
      [/binomial parameters/i, 'Nhị thức cần số lần thử nguyên không âm và 0 ≤ p ≤ 1.'],
      [/Binomial x|Poisson x/i, 'x phải là số nguyên.'],
      [/Poisson mean/i, 'Trung bình Poisson phải nằm trong khoảng 0 đến 10⁶.'],
      [/Probability computation/i, 'Phép tính xác suất chưa hội tụ hoặc vượt giới hạn.'],
      [/Complex numbers cannot be ordered/i, 'Không thể so sánh thứ tự các số phức.']
    ];
    function vietnameseError(message) {
      for (const [pattern, translation] of errorTranslations) {
        if (pattern.test(message)) return message.match(pattern)[0].replace(pattern, translation).replace(/\.{2,}/g, '.');
      }
      return /[À-ỹ]/.test(message) ? message : 'Lỗi tính toán: ' + message;
    }
    function attempt(fn) {
      clearError();
      try { return fn(); } catch (exception) {
        if (!(exception instanceof engine.CalculationError)) throw exception;
        evaluated = false;
        error.textContent = vietnameseError(exception.message);
        error.hidden = false;
        const formElement = activeForm && activeForm.isConnected ? activeForm : target().closest('form');
        if (formElement && formElement.parentElement.querySelector('.fx-work-result')) {
          const output = formElement.parentElement.querySelector('.fx-work-result');
          output.textContent = error.textContent;
          output.setAttribute('role', 'alert');
        }
      }
    }
    function clearError() { error.hidden = true; error.textContent = ''; }
    function scalar(expr) {
      const value = engine.evaluate(String(expr), opts({ complex: false }, expr));
      if (typeof value !== 'number' || !Number.isFinite(value)) fail('Cần một số thực hữu hạn.');
      return value;
    }
    function integer(expr, min, max) {
      const value = scalar(expr);
      if (!Number.isInteger(value) || value < min || value > max) fail(`Cần số nguyên từ ${min} đến ${max}.`);
      return value;
    }
    function format(value) { return ref.format(value, settings); }
    const displayMath = (text, fractions = false) => window.MathFormat.html(text, { fractions });
    function literal(value) {
      return typeof value === 'number' ? String(value) : `(${value.re}+${value.im}*i)`;
    }
    function indicators() {
      const items = [mode, settings.angleMode, settings.display === 'MATH' ? 'Math' : 'Line',
        settings.notation === 'NORM' ? 'Norm' + settings.norm : settings.notation + settings.digits,
        settings.decimal === 'COMMA' ? ',' : '.', settings.complexFormat === 'POLAR' && mode === 'CMPLX' ? 'r∠θ' : '',
        settings.recurring ? 'Rdec' : '', settings.statFrequency && mode === 'STAT' ? 'FREQ' : '',
        variables.M !== 0 ? 'M' : '', overwrite ? 'INS' : '', shift ? 'SHIFT' : '', alpha ? 'ALPHA' : '', editingMemory];
      $('indicators').innerHTML = items.filter(Boolean).map(text => `<span class="${['SHIFT', 'ALPHA', 'M'].includes(text) ? 'fx-active' : ''}">${escape(text)}</span>`).join('');
      panel.querySelector('[data-fx="shift"]').setAttribute('aria-pressed', String(shift));
      panel.querySelector('[data-fx="alpha"]').setAttribute('aria-pressed', String(alpha));
      panel.style.setProperty('--fx-contrast', settings.contrast);
      panel.querySelector('.calculator-display').style.filter = `contrast(${0.8 + settings.contrast * 0.04})`;
    }
    function renderResult() {
      if (off) { result.textContent = ''; return; }
      let text;
      if (typeof last !== 'number') text = format(last);
      else if (view === 'fraction') {
        const fraction = ref.fraction(last, { mixed: settings.mixed });
        text = fraction.approx ? format(last) : fraction.text;
      }
      else if (view === 'dms') text = ref.dms(last).text;
      else if (view === 'engineering') text = ref.engineering(last, engShift).text;
      else if (view === 'factor') text = ref.factorize(last).map(item => item.prime + (item.exponent > 1 ? '^' + item.exponent : '')).join(' × ') || '1';
      else if (settings.recurring && ref.recurringFormat) text = ref.recurringFormat(last);
      else text = format(last);
      result.innerHTML = displayMath(text, view === 'fraction' && settings.display === 'MATH');
    }
    function commit(value) {
      preAns = ans; ans = value; last = value; view = 'decimal'; engShift = 0;
      evaluated = true; renderResult(); indicators();
      return value;
    }
    function requirePower() {
      if (off) fail('Máy đang OFF. Bấm ON để bật lại.');
    }
    function evaluateStatements(expression, extra = {}) {
      requirePower();
      const statements = expression.split(':');
      if (statements.length > 32) fail('Tối đa 32 câu lệnh trong một biểu thức.');
      if (statements.some(statement => !statement.trim())) fail('Câu lệnh giữa các dấu : không được rỗng.');
      if (statements.length > 1 && !['COMP', 'CMPLX'].includes(mode)) fail('Dấu : chỉ dùng trong COMP / CMPLX.');
      let value;
      for (const statement of statements) {
        value = engine.evaluate(statement, opts(extra, statement));
        // Successful statements stay in Ans if a later statement fails.
        commit(value);
      }
      return value;
    }
    function baseExpression(expression, from = baseFrom) {
      return expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
        .replace(/\b(PreAns|Ans)\b/gi, name => {
          const value = name.toLowerCase() === 'preans' ? preAns : ans;
          if (typeof value !== 'number') fail('BASE-N cần bộ nhớ Ans là số nguyên thực.');
          return '(' + api.base(String(value), 'DEC', from) + ')';
        });
    }
    function evaluate() {
      return attempt(() => {
        requirePower();
        const expr = input.value;
        const normalized = mode === 'BASE-N' ? baseExpression(expr) : expr;
        const value = mode === 'BASE-N' ? api.base(normalized, baseFrom, baseTo) : evaluateStatements(expr);
        if (mode === 'BASE-N') {
          commit(Number(api.base(normalized, baseFrom, 'DEC')));
          result.textContent = value;
        }
        if (history[history.length - 1] !== expr) history.push(expr);
        if (history.length > 100) history.shift();
        historyIndex = history.length;
        return value;
      });
    }
    function target() { return activeField && activeField.isConnected ? activeField : input; }
    function prepareInsertion(text, field = input) {
      requirePower();
      if (field !== input || !evaluated) return;
      const [start, end] = selection;
      if (start === end && end === input.value.length) {
        input.value = /^[×÷*/+\-−^%!]/.test(text)
          ? mode === 'BASE-N' ? '(' + api.base(String(ans), 'DEC', baseFrom) + ')' : 'Ans'
          : '';
        input.setSelectionRange(input.value.length, input.value.length);
        selection = [input.value.length, input.value.length];
      }
      evaluated = false;
    }
    function insert(text) {
      const field = target();
      prepareInsertion(text, field);
      const start = field === input ? selection[0] : field.selectionStart;
      const end = field === input ? selection[1] : field.selectionEnd;
      const from = start === null ? field.value.length : start;
      const to = end === null ? from : end;
      if (field.maxLength > 0 && field.value.length - (to - from) + text.length > field.maxLength) fail('Biểu thức quá dài.');
      field.setRangeText(text, from, overwrite && from === to ? Math.min(field.value.length, to + text.length) : to, 'end');
      field.focus();
      if (field === input) selection = [field.selectionStart, field.selectionEnd];
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function erase() {
      const field = target();
      const start = field === input ? selection[0] : field.selectionStart;
      const end = field === input ? selection[1] : field.selectionEnd;
      if (start !== end) field.setRangeText('', start, end, 'end');
      else if (start > 0) field.setRangeText('', start - 1, start, 'end');
      field.focus(); evaluated = false; clearError();
      if (field === input) selection = [field.selectionStart, field.selectionEnd];
    }
    function replay(direction) {
      if (!history.length) return;
      if (historyIndex === history.length) historyDraft = input.value;
      historyIndex = Math.max(0, Math.min(history.length, historyIndex + direction));
      input.value = historyIndex === history.length ? historyDraft : history[historyIndex];
      input.focus(); input.setSelectionRange(input.value.length, input.value.length);
      selection = [input.value.length, input.value.length]; evaluated = false; clearError();
    }
    function cursor(delta) {
      const field = target();
      const pos = Math.max(0, Math.min(field.value.length, (delta < 0 ? field.selectionStart : field.selectionEnd) + delta));
      field.focus(); field.setSelectionRange(pos, pos);
      if (field === input) selection = [pos, pos];
      if (field === input) evaluated = false;
    }
    function closeMenu() {
      menu.hidden = true; editingMemory = ''; indicators();
      if (menuReturn && menuReturn.isConnected) menuReturn.focus();
    }
    function showMenu(title, html) {
      menuReturn = target(); $('menu-title').textContent = title;
      menuContent.innerHTML = html; menu.hidden = false;
      menu.scrollTop = 0;
      menu.querySelector('button, input, select, textarea').focus();
    }
    function showPanel(open) {
      panel.hidden = !open; $('toggle').setAttribute('aria-expanded', String(open));
      if (open) input.focus(); else { menu.hidden = true; $('toggle').focus(); }
    }
    function field(name, label, value = '', type = 'text') {
      return `<label>${escape(label)}<input name="${name}" type="${type}" value="${escape(value)}" autocomplete="off" spellcheck="false"></label>`;
    }
    function select(name, label, entries, chosen) {
      return `<label>${escape(label)}<select name="${name}">${entries.map(entry => {
        const [value, text] = Array.isArray(entry) ? entry : [entry, entry];
        return `<option value="${escape(value)}"${String(chosen) === String(value) ? ' selected' : ''}>${escape(text)}</option>`;
      }).join('')}</select></label>`;
    }
    function form(kind, body, help = '', submit = 'Tính =') {
      return `<form class="fx-form" data-form="${kind}">${body}${help ? `<p class="fx-help">${escape(help)}</p>` : ''}<button type="submit">${escape(submit)}</button></form><output class="fx-work-result" aria-live="polite"></output>`;
    }
    function work(title, html) {
      saveWorkbench();
      bench.innerHTML = `<header><h3>${escape(title)}</h3><button type="button" data-fx="workbench-close" aria-label="Thu bảng, trở về bàn phím">Bàn phím ↓</button></header>${html}`;
      bench.hidden = false;
      bench.scrollTop = 0;
      $('workbench-toggle').hidden = false;
      $('workbench-toggle').setAttribute('aria-expanded', 'true');
    }
    function hideWorkbench() {
      bench.hidden = true;
      $('workbench-toggle').setAttribute('aria-expanded', 'false');
      activeField = input; activeForm = null;
      input.focus();
    }
    function saveWorkbench() {
      const current = bench.querySelector('form');
      if (current) modeDrafts[current.dataset.form] = dataOf(current);
    }
    function restoreWorkbench() {
      const current = bench.querySelector('form');
      if (!current) return;
      const draft = modeDrafts[current.dataset.form];
      if (!draft) return;
      const restore = () => {
        for (const control of current.elements) {
          if (control.name && draft[control.name] !== undefined) control.value = draft[control.name];
        }
      };
      restore();
      if (current.dataset.form === 'equation') equationGrid();
      if (current.dataset.form === 'matrix') matrixGrid();
      if (current.dataset.form === 'vector') vectorGrid();
      if (current.dataset.form === 'statistics') statGrid();
      if (current.dataset.form === 'inequality') inequalityGrid();
      if (current.dataset.form === 'distribution') distributionFields();
      restore();
    }
    function answer(formElement, text) {
      const output = formElement.parentElement.querySelector('.fx-work-result');
      output.removeAttribute('role');
      output.innerHTML = displayMath(text);
    }
    function list(items, action) {
      return `<div class="fx-menu-grid">${items.map((item, index) => `<button type="button" data-${action}="${escape(item.value === undefined ? item : item.value)}"><span class="fx-code">${String(index + 1).padStart(2, '0')}</span> ${displayMath(item.label === undefined ? item : item.label)}</button>`).join('')}</div>`;
    }
    function modeMenu() {
      showMenu('MODE · chọn chế độ', list(modeNames.map((value, index) => ({ value, label: value + ' · ' + modeDescriptions[index] })), 'mode'));
    }
    function setupMenu() {
      showMenu('SHIFT SETUP', form('setup',
        select('angleMode', 'Đơn vị góc', ['DEG', 'RAD', 'GRA'], settings.angleMode) +
        select('notation', 'Dạng số', ['NORM', 'FIX', 'SCI'], settings.notation) +
        field('digits', 'FIX: 0–9 / SCI: 1–10 chữ số', settings.digits) +
        select('norm', 'Norm', [['1', 'Norm 1'], ['2', 'Norm 2']], settings.norm) +
        select('display', 'Nhập / xuất', [['MATH', 'MathIO · phân số xếp tầng'], ['LINE', 'LineIO · dòng ngang']], settings.display) +
        select('mixed', 'Phân số', [['false', 'd/c · không hỗn số'], ['true', 'a b/c · hỗn số']], settings.mixed) +
        select('complexFormat', 'CMPLX', [['RECT', 'a+bi'], ['POLAR', 'r∠θ']], settings.complexFormat) +
        select('statFrequency', 'STAT · cột tần số', [['false', 'OFF'], ['true', 'ON']], settings.statFrequency) +
        select('tableFunctions', 'TABLE', [['1', 'f(X)'], ['2', 'f(X), g(X)']], settings.tableFunctions) +
        select('recurring', 'Rdec · hiển thị tuần hoàn', [['false', 'OFF'], ['true', 'ON']], settings.recurring) +
        select('decimal', 'Dấu thập phân', [['DOT', 'Dot · dấu chấm'], ['COMMA', 'Comma · dấu phẩy']], settings.decimal) +
        field('contrast', 'Độ tương phản (1–10)', settings.contrast),
        'Dấu ; ngăn đối số ở cả hai cách hiển thị thập phân. FIX/SCI làm tròn hiển thị, không làm tròn bộ nhớ.', 'Lưu SETUP'));
    }
    let baseFrom = 'DEC', baseTo = 'DEC';
    function showMode() {
      indicators();
      if (mode === 'COMP') {
        saveWorkbench();
        hideWorkbench();
        $('workbench-toggle').hidden = true;
        return;
      }
      if (mode === 'CMPLX') {
        work('CMPLX · a+bi / r∠θ', form('complex',
          field('expression', 'Biểu thức số phức', 'sqrt(-1)+2') +
          select('operation', 'Phép tính', [['evaluate', 'Tính a+bi'], ['abs', '|z|'], ['arg', 'arg(z)'], ['conjg', 'conjg(z)'], ['real', 'Re(z)'], ['imag', 'Im(z)']], 'evaluate'),
          'Nhập i bằng ALPHA ENG. SETUP chọn a+bi hoặc r∠θ.'));
      } else if (mode === 'BASE-N') {
        work('BASE-N · số nguyên', form('base',
          select('from', 'Cơ số nhập', ['DEC', 'HEX', 'BIN', 'OCT'], baseFrom) +
          select('to', 'Cơ số xuất', ['DEC', 'HEX', 'BIN', 'OCT'], baseTo) +
          field('expression', 'Biểu thức', '10+1'),
          'AND, OR, XOR, XNOR, NOT, NEG. HEX: A–F dùng ALPHA hoặc bàn phím.'));
      } else if (mode === 'EQN') {
        work('EQN · hệ / đa thức', form('equation',
          select('kind', 'Loại', [['linear', 'Hệ tuyến tính'], ['polynomial', 'Đa thức = 0']], 'linear') +
          select('size', 'Số ẩn / bậc', ['2', '3'], '2') +
          '<button type="button" data-fx="equation-grid">Đặt kích thước bảng</button><div data-equation-grid></div>',
          'Hệ: nhập hệ số và vế phải. Đa thức: hệ số theo bậc giảm dần; hỗ trợ bậc 2–3 như máy gốc.'));
        equationGrid();
      } else if (mode === 'MATRIX') {
        work('MATRIX · MatA / MatB / MatC / MatAns', form('matrix',
          arrayControls('matrix') +
          select('operation', 'Phép toán (L = trái, R = phải)', [['add', 'L + R'], ['subtract', 'L − R'], ['multiply', 'L × R'], ['scale', 'k × L'], ['inverse', 'L⁻¹'], ['transpose', 'Trn(L)'], ['determinant', 'det(L)'], ['abs', 'Abs(L)'], ['square', 'L²'], ['cube', 'L³']], 'add') +
          '<div class="fx-fields">' + select('ar', 'MatA hàng', ['1', '2', '3'], '2') + select('ac', 'MatA cột', ['1', '2', '3'], '2') +
          select('br', 'MatB hàng', ['1', '2', '3'], '2') + select('bc', 'MatB cột', ['1', '2', '3'], '2') +
          select('cr', 'MatC hàng', ['1', '2', '3'], '2') + select('cc', 'MatC cột', ['1', '2', '3'], '2') + '</div>' +
          '<button type="button" data-fx="matrix-grid">Đặt kích thước bảng</button><div data-matrix-grid></div>' +
          field('scale', 'Hệ số k', '2'), 'Sửa ô để lưu A/B/C; chọn thanh ghi ở toán hạng trái/phải để gọi. MatAns giữ kết quả ma trận gần nhất. Dữ liệu giữ khi đổi MODE.'));
        matrixGrid();
      } else if (mode === 'VECTOR') {
        work('VECTOR · VctA / VctB / VctC / VctAns', form('vector',
          arrayControls('vector') +
          select('operation', 'Phép toán (L = trái, R = phải)', [['add', 'L + R'], ['subtract', 'L − R'], ['scale', 'k × L'], ['dot', 'L · R'], ['cross', 'L × R'], ['magnitude', '|L|'], ['angle', 'Góc L,R (SETUP)']], 'dot') +
          select('size', 'VctA · số chiều', ['2', '3'], '3') +
          select('bs', 'VctB · số chiều', ['2', '3'], '3') +
          select('cs', 'VctC · số chiều', ['2', '3'], '3') +
          '<button type="button" data-fx="vector-grid">Đặt số chiều</button><div data-vector-grid></div>' +
          field('scale', 'Hệ số k', '2'), 'Sửa ô để lưu A/B/C; chọn thanh ghi ở toán hạng trái/phải để gọi. VctAns giữ kết quả vectơ gần nhất. Tích có hướng dùng 3 chiều; góc theo SETUP.'));
        vectorGrid();
      } else if (mode === 'STAT') {
        work('STAT · trình soạn dữ liệu', form('statistics',
          select('type', 'Kiểu thống kê', [['1VAR', '1-VAR'], ['LINEAR', 'A+BX'], ['QUADRATIC', 'A+BX+CX²'], ['LOG', 'A+B ln X'], ['EXP', 'eᴬ⁺ᴮˣ'], ['ABX', 'A×Bˣ'], ['POWER', 'A×Xᴮ'], ['INVERSE', 'A+B/X']], '1VAR') +
          '<div data-stat-grid></div><div class="fx-fields"><button type="button" data-fx="stat-add">Thêm dòng</button><button type="button" data-fx="stat-remove">Bớt dòng</button></div>' +
          field('estimateX', 'Ước lượng ŷ tại X (tùy chọn)', '') +
          field('estimateY', 'Ước lượng x̂ tại Y (tùy chọn)', ''), 'SETUP → STAT FREQ bật cột tần số. X, Y và tần số là các ô có thể chỉnh.'));
        statGrid();
      } else if (mode === 'TABLE') {
        work('TABLE · bảng giá trị', form('table',
          field('f', 'f(X)', 'X^2') + (settings.tableFunctions === 2 ? field('g', 'g(X)', 'X+1') : '') +
          '<div class="fx-fields">' + field('start', 'Start', '0') + field('end', 'End', '5') + '</div>' +
          field('step', 'Step', '1'), 'Tối đa 30 dòng (1 hàm) hoặc 20 dòng (2 hàm). SETUP đổi số hàm.'));
      } else if (mode === 'INEQ') {
        work('INEQ · bất phương trình đa thức', form('inequality',
          select('degree', 'Bậc', ['2', '3'], '2') +
          select('relation', 'So với 0', ['>', '>=', '<', '<='], '>') +
          '<button type="button" data-fx="inequality-grid">Đặt bậc</button><div data-inequality-grid></div>',
          'Nhập hệ số theo bậc giảm dần. Kết quả là các khoảng nghiệm.'));
        inequalityGrid();
      } else if (mode === 'RATIO') {
        work('RATIO · a : b = c : d', form('ratio',
          select('unknown', 'Ẩn cần tìm', [['d', 'a : b = c : X (d)'], ['c', 'a : b = X : d (c)']], 'd') +
          '<div class="fx-fields">' + field('a', 'a', '2') + field('b', 'b', '3') +
          field('c', 'c (bỏ qua khi tìm c)', '4') + field('d', 'd (bỏ qua khi tìm d)', '6') + '</div>'));
      } else if (mode === 'DIST') {
        work('DIST · phân phối (2nd edition)', form('distribution',
          select('type', 'Phân phối', [['NORMAL_PD', 'Normal PD'], ['NORMAL_CD', 'Normal CD'], ['INVERSE_NORMAL', 'Inverse Normal'], ['BINOMIAL_PD', 'Binomial PD'], ['BINOMIAL_CD', 'Binomial CD'], ['POISSON_PD', 'Poisson PD'], ['POISSON_CD', 'Poisson CD']], 'NORMAL_PD') +
          '<div data-dist-fields></div>', 'Chỉ nhập tham số của phân phối đã chọn.'));
        distributionFields();
      } else if (mode === 'VERIFY') {
        work('VERIFY · bổ sung trên web', form('verify',
          field('left', 'Vế trái', '1+2') + select('relation', 'Quan hệ', ['=', '!=', '>', '>=', '<', '<='], '=') +
          field('right', 'Vế phải', '3'), 'Tính năng bổ sung, không gán là chế độ máy gốc.'));
      }
      restoreWorkbench();
    }
    function grid(prefix, rows, columns, previous, identity = false) {
      let html = `<div class="fx-data-grid" style="grid-template-columns:repeat(${columns},minmax(0,1fr))">`;
      for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
        const name = `${prefix}_${r}_${c}`;
        const value = previous[name] === undefined ? (identity && r === c ? '1' : '0') : previous[name];
        html += `<input name="${name}" value="${escape(value)}" aria-label="${prefix} hàng ${r + 1} cột ${c + 1}" autocomplete="off" spellcheck="false">`;
      }
      return html + '</div>';
    }
    function dataOf(formElement) { return Object.fromEntries(new FormData(formElement)); }
    function equationGrid() {
      const f = bench.querySelector('form'), d = dataOf(f), size = integer(d.size, 2, 4);
      f.querySelector('[data-equation-grid]').innerHTML = d.kind === 'linear'
        ? `<p class="fx-help">${size} ẩn · cột cuối là vế phải</p>` + grid('eq', size, size + 1, d, true)
        : `<p class="fx-help">a${size}, …, a0</p>` + grid('poly', 1, size + 1, d, true);
    }
    function matrixGrid() {
      const f = bench.querySelector('form'), d = dataOf(f);
      f.querySelector('[data-matrix-grid]').innerHTML = ['A', 'B', 'C'].map(name =>
        `<p class="fx-help">Mat${name}</p>` + grid('Mat' + name, integer(d[name.toLowerCase() + 'r'], 1, 3),
          integer(d[name.toLowerCase() + 'c'], 1, 3), d, true)).join('');
    }
    function vectorGrid() {
      const f = bench.querySelector('form'), d = dataOf(f);
      f.querySelector('[data-vector-grid]').innerHTML = ['A', 'B', 'C'].map(name =>
        `<p class="fx-help">Vct${name} · x, y, z</p>` + grid('Vct' + name, 1,
          integer(d[name === 'A' ? 'size' : name.toLowerCase() + 's'], 2, 3), d, true)).join('');
    }
    function arrayControls(kind) {
      const prefix = kind === 'matrix' ? 'Mat' : 'Vct';
      const entries = ['A', 'B', 'C', 'Ans'].map(name => [name, prefix + name]);
      return '<div class="fx-fields">' + select('left', 'Toán hạng trái', entries, 'A') +
        select('right', 'Toán hạng phải', entries, 'B') +
        select('copyFrom', 'Sao chép / gọi từ', entries, 'Ans') +
        select('copyTo', 'Lưu vào', entries.slice(0, 3), 'C') + '</div>' +
        `<button type="button" data-fx="${kind}-copy">Gọi / sao chép vào thanh ghi</button>`;
    }
    function arrayValue(kind, name, d) {
      if (name === 'Ans') {
        if (!arrayAns[kind]) fail(kind === 'matrix' ? 'Chưa có MatAns.' : 'Chưa có VctAns.');
        return arrayAns[kind].map(value => Array.isArray(value) ? value.slice() : value);
      }
      if (!['A', 'B', 'C'].includes(name)) fail('Thanh ghi không hợp lệ.');
      if (kind === 'matrix') {
        const rows = integer(d[name.toLowerCase() + 'r'], 1, 3), cols = integer(d[name.toLowerCase() + 'c'], 1, 3);
        return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => scalar(d[`Mat${name}_${r}_${c}`])));
      }
      return Array.from({ length: integer(d[name === 'A' ? 'size' : name.toLowerCase() + 's'], 2, 3) },
        (_, c) => scalar(d[`Vct${name}_0_${c}`]));
    }
    function copyArray(kind) {
      const f = bench.querySelector(`form[data-form="${kind}"]`), d = dataOf(f);
      const value = arrayValue(kind, d.copyFrom, d), name = d.copyTo;
      if (!['A', 'B', 'C'].includes(name)) fail('Chọn thanh ghi đích A / B / C.');
      if (kind === 'matrix') {
        f.elements[name.toLowerCase() + 'r'].value = String(value.length);
        f.elements[name.toLowerCase() + 'c'].value = String(value[0].length);
        matrixGrid();
      } else {
        f.elements[name === 'A' ? 'size' : name.toLowerCase() + 's'].value = String(value.length);
        vectorGrid();
      }
      const rows = kind === 'matrix' ? value : [value], prefix = kind === 'matrix' ? 'Mat' : 'Vct';
      rows.forEach((row, r) => row.forEach((cell, c) => { f.elements[`${prefix}${name}_${r}_${c}`].value = String(cell); }));
      saveWorkbench();
      answer(f, `${prefix}${d.copyFrom} → ${prefix}${name}`);
    }
    let statCount = 3;
    function statGrid() {
      const f = bench.querySelector('form'), d = dataOf(f);
      const cols = ['X', ...(d.type === '1VAR' ? [] : ['Y']), ...(settings.statFrequency ? ['Freq'] : [])];
      let html = `<div class="fx-data-grid" style="grid-template-columns:24px repeat(${cols.length},minmax(0,1fr))"><span></span>` +
        cols.map(col => `<span class="fx-cell-heading">${col}</span>`).join('');
      for (let i = 0; i < statCount; i++) {
        html += `<span class="fx-cell-heading">${i + 1}</span>`;
        for (const col of cols) {
          const name = `stat_${col}_${i}`;
          const value = d[name] === undefined ? (col === 'Freq' ? 1 : i + 1) : d[name];
          html += `<input name="${name}" value="${escape(value)}" aria-label="Dòng ${i + 1}, ${col}" autocomplete="off">`;
        }
      }
      f.querySelector('[data-stat-grid]').innerHTML = html + '</div>';
    }
    function inequalityGrid() {
      const f = bench.querySelector('form'), d = dataOf(f), n = integer(d.degree, 2, 4);
      f.querySelector('[data-inequality-grid]').innerHTML = grid('ineq', 1, n + 1, d, true);
    }
    const distParams = {
      NORMAL_PD: ['x', 'mean', 'sd'], NORMAL_CD: ['lower', 'upper', 'mean', 'sd'],
      INVERSE_NORMAL: ['probability', 'mean', 'sd'], BINOMIAL_PD: ['x', 'trials', 'probability'],
      BINOMIAL_CD: ['x', 'trials', 'probability'], POISSON_PD: ['x', 'mean'], POISSON_CD: ['x', 'mean']
    };
    function distributionFields() {
      const f = bench.querySelector('form'), d = dataOf(f);
      const labels = { x: 'x', mean: 'μ / λ · trung bình', sd: 'σ · độ lệch chuẩn', lower: 'Lower', upper: 'Upper', probability: 'p · xác suất', trials: 'n · số lần thử' };
      const values = { x: 1, mean: 0, sd: 1, lower: -1, upper: 1, probability: '0.5', trials: 10 };
      f.querySelector('[data-dist-fields]').innerHTML = distParams[d.type].map(name => field(name, labels[name], d[name] === undefined ? (d.type.startsWith('POISSON') && name === 'mean' ? '2' : values[name]) : d[name])).join('');
    }
    function calculus(kind) {
      const expr = input.value || (kind === 'solve' ? 'X^2=2' : kind === 'sum' || kind === 'product' ? 'X' : 'X^2');
      const titles = { integrate: '∫ · tích phân xác định', derivative: 'd/dx · đạo hàm', solve: 'SOLVE · tìm nghiệm X', sum: 'Σ · tổng', product: 'Π · tích' };
      let body = field('expression', kind === 'solve' ? 'Phương trình (ẩn X)' : 'f(X)', expr);
      if (kind === 'integrate') body += field('lower', 'Cận dưới', '0') + field('upper', 'Cận trên', '1');
      if (kind === 'derivative') body += field('x', 'Tại X', '1');
      if (kind === 'solve') body += field('guess', 'Giá trị X ban đầu', '1');
      if (kind === 'sum' || kind === 'product') body += field('start', 'X bắt đầu (nguyên)', '1') + field('end', 'X kết thúc (nguyên)', '5');
      work(titles[kind], form(kind, body, 'Dùng X làm biến chạy. Phép tính số gần đúng trên web, không phải ROM của máy thật.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function calcVariableFields(expr, previous = {}) {
      const names = [...new Set(expressionNames(expr).filter(name => /^[A-FXYM]$/.test(name)))];
      return names.map(name => field('var_' + name, name,
        previous['var_' + name] === undefined ? literal(variables[name]) : previous['var_' + name])).join('');
    }
    function calcVariables() {
      const expr = input.value || 'A+X';
      work('CALC · thay giá trị biến', form('calc', field('expression', 'Biểu thức', expr) +
        `<div class="fx-form" data-calc-variables>${calcVariableFields(expr)}</div>`,
        'Các giá trị được lưu vào bộ nhớ biến, sau đó tính biểu thức.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function memoryMenu(kind) {
      editingMemory = kind; indicators();
      showMenu(kind + ' · bộ nhớ', list('ABCDEFXYM'.split('').map(name => ({ value: name, label: name + ' = ' + format(variables[name]) })), 'memory') +
        '<p class="fx-help">STO lưu kết quả hiện tại; RCL chèn tên biến. ALPHA + phím đỏ cũng chèn biến.</p>');
    }
    function referenceMenu(kind) {
      const entries = kind === 'constants' ? ref.constants : ref.conversions;
      showMenu(kind === 'constants' ? 'CONST · 40 hằng số' : 'CONV · 40 chuyển đổi',
        form('reference-code', field('code', 'Mã 01–40', '01') + `<input type="hidden" name="kind" value="${kind}">`, '', 'Chọn mã') +
        `<div class="fx-menu-grid">${entries.map(item => `<button type="button" data-reference="${kind}" data-code="${escape(item.code)}"><span class="fx-code">${escape(item.code)}</span> ${escape(item.symbol || '')} ${escape(item.label)}</button>`).join('')}</div>`);
    }
    function useReference(kind, code) {
      const entries = kind === 'constants' ? ref.constants : ref.conversions;
      const item = entries.find(entry => String(entry.code).padStart(2, '0') === String(code).padStart(2, '0'));
      if (!item) fail('Mã không hợp lệ; chọn 01–40.');
      if (kind === 'constants') {
        closeMenu(); insert('(' + String(item.value) + ')');
      } else {
        closeMenu();
        work('CONV ' + item.code + ' · ' + item.label, form('conversion', `<input type="hidden" name="code" value="${escape(item.code)}">` +
          field('value', item.from + ' → ' + item.to, input.value || '1'), 'Giá trị nguồn có thể là biểu thức.'));
        bench.scrollIntoView({ block: 'nearest' });
      }
    }
    function clearMenu() {
      showMenu('CLR · chọn dữ liệu xóa', list([
        { value: 'setup', label: 'SETUP · cài đặt' }, { value: 'memory', label: 'Memory · Ans, PreAns, A…M, Mat / Vct' }, { value: 'all', label: 'All · cài đặt, bộ nhớ, lịch sử' }
      ], 'clear'));
    }
    function coordinateMenu() {
      work('Pol / Rec · tọa độ', form('coordinate',
        select('kind', 'Chuyển đổi', [['pol', 'Pol(x; y) → (r; θ)'], ['rec', 'Rec(r; θ) → (x; y)']], 'pol') +
        field('a', 'x / r', '1') + field('b', 'y / θ', '1'), 'Kết quả lưu X và Y. Góc theo SETUP.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function dmsMenu() {
      work('° ′ ″ · DMS', form('fromDms',
        '<div class="fx-fields">' + field('degrees', 'Độ', '30') + field('minutes', 'Phút', '15') + '</div>' +
        field('seconds', 'Giây', '0'), 'Đổi DMS sang độ thập phân; phím °′″ đổi kết quả sang DMS.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function remainderMenu() {
      work('÷R · thương và số dư', form('division-remainder',
        field('dividend', 'Số bị chia (nguyên)', '17') + field('divisor', 'Số chia (nguyên, khác 0)', '5'),
        'Thương cắt về 0; số dư cùng dấu số bị chia. Ans lưu thương; bảng hiển thị cả thương và R.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function normalMenu() {
      work('STAT · P / Q / R / →t', form('normal-stat',
        select('operation', 'Phép tính', [['P', 'P(t) = Pr(Z ≤ t)'], ['Q', 'Q(t) = ∫₀ᵗ φ(z) dz'], ['R', 'R(t) = Pr(Z ≥ t)'], ['standardize', '→t = (x − μ) / σ']], 'P') +
        field('x', 'x (chuẩn hóa thành t)', '1') + field('mean', 'μ · trung bình', '0') + field('sd', 'σ · độ lệch chuẩn (> 0)', '1'),
        'Z chuẩn tắc N(0;1). P/Q/R dùng t = (x−μ)/σ; chọn μ=0, σ=1 để nhập t trực tiếp. Q âm khi t âm; tính gần đúng với cận hữu hạn ±10³⁰⁰.'));
      bench.scrollIntoView({ block: 'nearest' });
    }
    function catalogMenu() {
      const functions = {
        'Căn / log': ['sqrt(', 'cbrt(', 'root(3;', 'log(', 'log(2;', 'ln(', 'exp('],
        'Lượng giác / hyperbolic': ['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'asinh(', 'acosh(', 'atanh('],
        'Số học / tổ hợp': ['abs(', 'gcd(', 'lcm(', 'npr(', 'ncr(', 'int(', 'intg(', 'rnd(', 'random()', 'ranint(1;6)', 'remainder('],
        'Câu lệnh / phương trình': [':', '='],
        'Số phức / tọa độ': ['i', 'arg(', 'conjg(', 'real(', 'imag(', 'pol(', 'rec('],
        'Hằng / biến': ['pi', 'e', 'Ans', 'PreAns', ...'ABCDEFXYM'.split('')]
      };
      showMenu('CATALOG · hàm và công cụ', Object.entries(functions).map(([title, entries]) => `<details open><summary>${escape(title)}</summary>${list(entries, 'insert')}</details>`).join('') +
        list(['integrate', 'derivative', 'solve', 'sum', 'product', 'calc', 'division-remainder', 'normal-stat', 'coordinate', 'fromDms', 'recurring', 'constants', 'conversions', 'memory-store', 'memory-recall', 'angle-convert', 'factor', 'clear-menu'].map(value => ({
          value, label: { integrate: '∫', derivative: 'd/dx', solve: 'SOLVE', sum: 'Σ', product: 'Π', calc: 'CALC', 'division-remainder': '÷R · thương + dư', 'normal-stat': 'STAT P / Q / R / →t', coordinate: 'Pol / Rec', fromDms: 'DMS → độ', recurring: 'Số tuần hoàn', constants: 'CONST 40', conversions: 'CONV 40', 'memory-store': 'STO', 'memory-recall': 'RCL', 'angle-convert': 'D / R / G', factor: 'FACT', 'clear-menu': 'CLR' }[value]
        })), 'tool') + '<p class="fx-help">Hàm hai đối số: gcd(12;18), log(2;8), root(3;27). Dùng ;, không dùng dấu phẩy.</p>');
    }
    function helpMenu() {
      showMenu('Hướng dẫn · mô phỏng web', `<p class="fx-help">SHIFT (vàng) và ALPHA (đỏ) dùng một lần. MODE chọn đủ 11 chế độ; VERIFY là bổ sung. SHIFT MODE mở SETUP. ON khởi động lại nhưng giữ bộ nhớ; SHIFT AC = OFF.</p>
        <p class="fx-help">Enter tính hoặc gửi bảng đang sửa. Esc đóng menu trước, rồi đóng máy. REPLAY ↑↓ duyệt biểu thức; ←→ di chuyển con trỏ. DEL xóa phần chọn / ký tự trước; SHIFT DEL chuyển chế độ ghi đè INS. Có thể nhập trực tiếp bằng bàn phím hoặc bấm phím máy vào ô bảng.</p>
        <p class="fx-help">Ans là kết quả gần nhất; PreAns là trước đó. SHIFT RCL = STO; chọn biến A–F, X, Y, M. M+ / SHIFT M+ trừ vào M. CONST / CONV dùng mã 01–40.</p>
        <p class="fx-help">Ví dụ: sin(30), 1,5+2,5, ncr(5;2), log(2;8). Đối số luôn ngăn bằng dấu chấm phẩy (;), dấu phẩy được giữ làm thập phân. Các bảng chế độ nằm dưới bàn phím: cuộn dọc để sửa và tính.</p>
        <p class="fx-help">COMP / CMPLX: dấu : nối tối đa 32 câu lệnh, ví dụ 2+3:Ans×4. Ans cập nhật sau từng câu; lỗi dừng tại câu hỏng và giữ Ans thành công gần nhất. ALPHA CALC chèn = cho SOLVE; ALPHA ∫ chèn :. SHIFT °′″ = FACT; SHIFT Ans = DRG; ALPHA Ans = PreAns. CATALOG có ÷R (cả thương và dư), P/Q/R và chuẩn hóa →t. MATRIX / VECTOR có A/B/C, Ans và sao chép thanh ghi.</p>
        <p class="fx-help">Web dùng số dấu phẩy động và thuật toán gần đúng, không mô phỏng chính xác ROM, độ chính xác nội bộ hay mọi quy tắc hiển thị của máy thật. Tích phân / đạo hàm / SOLVE là tính số; SOLVE phụ thuộc điểm đầu và báo phần dư.</p>` + list([{ value: 'catalog', label: 'Mở CATALOG' }, { value: 'mode', label: 'Chọn MODE' }], 'tool'));
    }
    function valueForMemory() {
      const expr = input.value || 'Ans';
      if (evaluated) return last;
      return mode === 'BASE-N' ? Number(api.base(baseExpression(expr), baseFrom, 'DEC'))
        : engine.evaluate(expr, opts({}, expr));
    }
    function action(name) {
      if (name === 'menu-close') { closeMenu(); return; }
      if (name === 'workbench-close') { hideWorkbench(); return; }
      if (name !== 'on') requirePower();
      if (name === 'workbench') {
        if (!bench.hidden) hideWorkbench();
        else {
          bench.hidden = false;
          $('workbench-toggle').setAttribute('aria-expanded', 'true');
          bench.querySelector('input, select, textarea, button').focus();
        }
        return;
      }
      if (name === 'shift') { shift = !shift; alpha = false; indicators(); return; }
      if (name === 'alpha') { alpha = !alpha; shift = false; indicators(); return; }
      const shifted = shift;
      shift = alpha = false; indicators();
      if (name === 'on') {
        saveWorkbench();
        off = false; input.readOnly = false; panel.dataset.off = 'false'; mode = 'COMP'; input.value = ''; selection = [0, 0];
        last = 0; evaluated = false; menu.hidden = true; hideWorkbench(); $('workbench-toggle').hidden = true; clearError(); indicators(); renderResult(); input.focus(); return;
      }
      if (name === 'mode') { if (shifted) setupMenu(); else modeMenu(); }
      else if (name === 'setup') setupMenu();
      else if (name === 'equals') {
        const formElement = activeForm && activeForm.isConnected && !activeForm.closest('[hidden]') ? activeForm : target().closest('form');
        if (formElement && !formElement.closest('[hidden]')) formElement.requestSubmit();
        else evaluate();
      }
      else if (name === 'ac') {
        if (shifted) { off = true; input.readOnly = true; panel.dataset.off = 'true'; menu.hidden = true; renderResult(); }
        else { target().value = ''; evaluated = false; last = 0; selection = [0, 0]; clearError(); renderResult(); target().focus(); }
      }
      else if (name === 'delete') { if (shifted) { overwrite = !overwrite; indicators(); } else erase(); }
      else if (name === 'left' || name === 'right') cursor(name === 'left' ? -1 : 1);
      else if (name === 'up' || name === 'down') replay(name === 'up' ? -1 : 1);
      else if (name === 'calc') { if (shifted) calculus('solve'); else calcVariables(); }
      else if (['integrate', 'derivative', 'solve', 'sum', 'product'].includes(name)) calculus(name);
      else if (name === 'fraction') { view = view === 'fraction' ? 'decimal' : 'fraction'; renderResult(); }
      else if (name === 'mixed') { settings.mixed = !settings.mixed; view = 'fraction'; renderResult(); }
      else if (name === 'dms') { if (evaluated) { view = view === 'dms' ? 'decimal' : 'dms'; renderResult(); } else dmsMenu(); }
      else if (name === 'fromDms') dmsMenu();
      else if (name === 'division-remainder') remainderMenu();
      else if (name === 'normal-stat') normalMenu();
      else if (name === 'eng' || name === 'eng-back') {
        if (view === 'engineering') engShift += name === 'eng-back' ? -1 : 1;
        else engShift = name === 'eng-back' ? -1 : 0;
        view = 'engineering'; renderResult();
      }
      else if (name === 'factor') { view = 'factor'; renderResult(); }
      else if (name === 'memory-store') memoryMenu('STO');
      else if (name === 'memory-recall') memoryMenu('RCL');
      else if (name === 'mplus' || name === 'mminus') {
        const value = valueForMemory();
        const subtract = name === 'mminus' || shifted;
        variables.M = engine.evaluate(subtract ? 'M-Ans' : 'M+Ans', {
          angleMode: settings.angleMode, ans: value, variables: { M: variables.M },
          complex: typeof value !== 'number' || typeof variables.M !== 'number'
        });
        indicators();
      }
      else if (name === 'constants' || name === 'conversions') referenceMenu(name);
      else if (name === 'clear-menu') clearMenu();
      else if (name === 'coordinate' || name === 'coordinate-rec') {
        coordinateMenu();
        if (name === 'coordinate-rec') bench.querySelector('[name="kind"]').value = 'rec';
      }
      else if (name === 'recurring') {
        work('Rdec · số thập phân tuần hoàn', form('recurring', field('prefix', 'Phần đầu (vd 0.1)', '0.1') + field('period', 'Chu kỳ (vd 6)', '6'), '0.1 và 6 biểu diễn 0.1666…; giữ số 0 ở đầu chu kỳ.'));
      }
      else if (name === 'angle-convert') {
        work('D / R / G · đổi đơn vị góc', form('angle-convert', field('value', 'Góc', input.value || '180') +
          select('from', 'Đơn vị nguồn', ['DEG', 'RAD', 'GRA'], 'DEG') +
          select('to', 'Đơn vị đích', ['DEG', 'RAD', 'GRA'], settings.angleMode)));
      }
      else if (name === 'hyp') showMenu('hyp · hyperbolic', list(['sinh(', 'cosh(', 'tanh(', 'asinh(', 'acosh(', 'atanh('], 'insert'));
      else if (name === 'catalog') catalogMenu();
      else if (name === 'help') helpMenu();
      else if (name === 'equation-grid') equationGrid();
      else if (name === 'matrix-grid') matrixGrid();
      else if (name === 'vector-grid') vectorGrid();
      else if (name === 'matrix-copy') copyArray('matrix');
      else if (name === 'vector-copy') copyArray('vector');
      else if (name === 'inequality-grid') inequalityGrid();
      else if (name === 'stat-add') { if (statCount >= 100) fail('Tối đa 100 dòng dữ liệu.'); statCount++; statGrid(); }
      else if (name === 'stat-remove') { if (statCount > 1) { statCount--; statGrid(); } }
      else throw new Error('Phím chưa nối: ' + name);
    }
    const scienceKeys = [
      ['CALC', '@calc', 'SOLVE', '@solve', '=', '='], ['∫', '@integrate', 'd/dx', '@derivative', ':', ':'], ['x⁻¹', '^(-1)', 'x!', '!'], ['log□', 'log(', 'Σ', '@sum', 'Π', '@product'],
      ['a b/c', '/', 'd/c', '@mixed', '÷R', '@division-remainder'], ['√', 'sqrt(', '∛', 'cbrt(', 'Rdec', '@recurring'], ['x²', '^2', 'x³', '^3'], ['xʸ', '^', 'ⁿ√', 'root('], ['log', 'log(', '10ˣ', '10^('], ['ln', 'ln(', 'eˣ', 'exp('],
      ['(−)', '-', '∠', '@coordinate', 'A'], ['°′″', '@dms', 'FACT', '@factor', 'B'], ['hyp', '@hyp', 'Abs', 'abs(', 'C'], ['sin', 'sin(', 'sin⁻¹', 'asin(', 'D'], ['cos', 'cos(', 'cos⁻¹', 'acos(', 'E'], ['tan', 'tan(', 'tan⁻¹', 'atan(', 'F'],
      ['RCL', '@memory-recall', 'STO', '@memory-store'], ['ENG', '@eng', '←', '@eng-back', 'i'], ['(', '(', '%', '%'], [')', ')', ';', ';', 'X'], ['S⇔D', '@fraction', 'a b/c⇔d/c', '@mixed', 'Y'], ['M+', '@mplus', 'M−', '@mminus', 'M']
    ];
    const numericKeys = [
      ['7', '7', 'CONST', '@constants'], ['8', '8', 'CONV', '@conversions'], ['9', '9', 'CLR', '@clear-menu'], ['DEL', '@delete', 'INS', '@delete'], ['AC', '@ac', 'OFF', '@ac'],
      ['4', '4', 'MATRIX', '@mode:MATRIX'], ['5', '5', 'VECTOR', '@mode:VECTOR'], ['6', '6', '', ''], ['×', '×', 'nPr', 'npr(', 'GCD', 'gcd('], ['÷', '÷', 'nCr', 'ncr(', 'LCM', 'lcm('],
      ['1', '1', 'STAT', '@mode:STAT'], ['2', '2', 'CMPLX', '@mode:CMPLX'], ['3', '3', 'BASE-N', '@mode:BASE-N'], ['+', '+', 'Pol', '@coordinate', 'Int', 'int('], ['−', '−', 'Rec', '@coordinate-rec', 'Intg', 'intg('],
      ['0', '0', 'Rnd', 'rnd('], ['.', '.', 'Ran#', 'random()', 'RanInt', 'ranint('], ['×10ˣ', '×10^', 'π', 'pi', 'e'], ['Ans', 'Ans', 'DRG▶', '@angle-convert', 'PreAns'], ['=', '@equals', '', '']
    ];
    function keyHTML(key, index, numeric) {
      const [label, normal, legend, shifted, alphaLabel] = key;
      const cls = numeric ? (label === 'DEL' || label === 'AC' ? ' fx-clear' : ['×10ˣ', 'Ans'].includes(label) ? ' fx-small-label' : '') : '';
      return `<button type="button" class="fx-key${cls}" data-key="${numeric ? 'n' : 's'}${index}" aria-label="${escape(label + (legend ? '; SHIFT ' + legend : '') + (alphaLabel ? '; ALPHA ' + alphaLabel : ''))}" title="${escape(normal)}"><span class="fx-legend"><span class="fx-yellow">${escape(legend || '')}</span><span class="fx-red">${escape(alphaLabel || '')}</span></span><span>${escape(label)}</span></button>`;
    }
    $('keys').innerHTML = '<div class="fx-science">' + scienceKeys.map((key, i) => keyHTML(key, i, false)).join('') +
      '</div><div class="fx-numeric">' + numericKeys.map((key, i) => keyHTML(key, i, true)).join('') + '</div>';
    function keyPress(code) {
      if (off) fail('Máy đang OFF. Bấm ON để bật lại.');
      const key = (code[0] === 'n' ? numericKeys : scienceKeys)[Number(code.slice(1))];
      let command = alpha && key[4] ? (key[5] || key[4]) : shift && key[3] ? key[3] : key[1];
      if (alpha && !key[4]) { alpha = false; indicators(); fail('Phím này không có ký hiệu ALPHA đỏ.'); }
      if (editingMemory && key[4] && 'ABCDEFXYM'.includes(key[4])) {
        const variable = key[4];
        if (editingMemory === 'STO') variables[variable] = valueForMemory();
        else { closeMenu(); insert(variable); }
        editingMemory = ''; shift = alpha = false; closeMenu(); indicators(); return;
      }
      if (command.startsWith('@mode:')) { mode = command.slice(6); shift = alpha = false; closeMenu(); showMode(); return; }
      if (command.startsWith('@')) {
        if (!['@ac', '@delete'].includes(command)) shift = alpha = false;
        action(command.slice(1));
      } else {
        shift = alpha = false; indicators();
        if (off) fail('Máy đang OFF. Bấm ON.');
        if (command === '.') command = settings.decimal === 'COMMA' ? ',' : '.';
        insert(command);
      }
    }
    function submit(formElement) {
      const d = dataOf(formElement), kind = formElement.dataset.form;
      const number = name => scalar(d[name]);
      const matrix = (prefix, rows, cols) => Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => scalar(d[`${prefix}_${r}_${c}`])));
      const scalarAnswer = value => { commit(value); answer(formElement, format(value)); };
      if (kind === 'setup') {
        const digits = integer(d.digits, d.notation === 'SCI' ? 1 : 0, d.notation === 'FIX' ? 9 : 10);
        const contrast = integer(d.contrast, 1, 10);
        settings = { ...settings, ...d, digits, contrast, norm: Number(d.norm), mixed: d.mixed === 'true',
          statFrequency: d.statFrequency === 'true', tableFunctions: Number(d.tableFunctions), recurring: d.recurring === 'true' };
        closeMenu(); indicators(); renderResult(); showMode();
      } else if (kind === 'reference-code') useReference(d.kind, d.code);
      else if (kind === 'calc') {
        const next = { ...variables };
        Object.keys(d).filter(name => name.startsWith('var_')).forEach(name => {
          next[name.slice(4)] = mode === 'CMPLX' ? engine.evaluate(d[name], opts({ complex: true }, d[name])) : number(name);
        });
        variables = next;
        const value = evaluateStatements(d.expression, { variables: next });
        answer(formElement, format(value));
      } else if (['integrate', 'derivative', 'solve', 'sum', 'product'].includes(kind)) {
        const options = opts({ complex: false, boundX: true }, d.expression);
        if (kind === 'integrate') scalarAnswer(engine.integrate(d.expression, number('lower'), number('upper'), options));
        else if (kind === 'derivative') scalarAnswer(engine.derivative(d.expression, number('x'), options));
        else if (kind === 'solve') {
          const solved = engine.solve(d.expression, number('guess'), options);
          variables.X = solved.root; commit(solved.root);
          answer(formElement, `X = ${format(solved.root)}\nL−R = ${format(solved.residual)}\nSố vòng lặp: ${solved.iterations}`);
        } else scalarAnswer(engine[kind](d.expression, number('start'), number('end'), options));
      } else if (kind === 'complex') {
        const expression = d.operation === 'evaluate' ? d.expression : `${d.operation}(${d.expression})`;
        const value = evaluateStatements(expression, { complex: true });
        answer(formElement, format(value));
      } else if (kind === 'base') {
        const expression = baseExpression(d.expression, d.from);
        const value = api.base(expression, d.from, d.to);
        commit(Number(api.base(expression, d.from, 'DEC')));
        baseFrom = d.from; baseTo = d.to;
        answer(formElement, `${d.to}: ${value}`); result.textContent = value; indicators();
      } else if (kind === 'equation') {
        const n = integer(d.size, 2, 4);
        if (d.kind === 'linear') {
          const rows = matrix('eq', n, n + 1);
          const value = api.linearSystem(rows.map(row => row.slice(0, n)), rows.map(row => row[n]));
          answer(formElement, value.kind === 'unique' ? value.solution.map((x, i) => `${['X', 'Y', 'Z', 'T'][i]} = ${format(x)}`).join('\n') : value.kind === 'none' ? 'Vô nghiệm' : 'Vô số nghiệm');
          if (value.kind === 'unique') { variables.X = value.solution[0]; variables.Y = value.solution[1]; indicators(); }
        } else {
          const roots = api.polynomial(matrix('poly', 1, n + 1)[0]);
          answer(formElement, roots.map((root, i) => `X${i + 1} = ${format(root)}`).join('\n'));
        }
      } else if (kind === 'matrix') {
        const A = arrayValue('matrix', d.left, d);
        const B = ['add', 'subtract', 'multiply'].includes(d.operation) ? arrayValue('matrix', d.right, d) : d.operation === 'scale' ? number('scale') : undefined;
        const value = api.matrix(d.operation, A, B);
        if (typeof value === 'number') scalarAnswer(value);
        else {
          arrayAns.matrix = value.map(row => row.slice());
          answer(formElement, 'MatAns =\n' + value.map(row => '[ ' + row.map(format).join(' ; ') + ' ]').join('\n'));
        }
      } else if (kind === 'vector') {
        const a = arrayValue('vector', d.left, d);
        const b = d.operation === 'scale' ? number('scale') : d.operation === 'magnitude' ? undefined : arrayValue('vector', d.right, d);
        const value = api.vector(d.operation, a, b, settings.angleMode);
        if (typeof value === 'number') scalarAnswer(value);
        else {
          arrayAns.vector = value.slice();
          answer(formElement, 'VctAns = ( ' + value.map(format).join(' ; ') + ' )');
        }
      } else if (kind === 'statistics') {
        const rows = Array.from({ length: statCount }, (_, i) => ({
          x: scalar(d[`stat_X_${i}`]), ...(d.type === '1VAR' ? {} : { y: scalar(d[`stat_Y_${i}`]) }),
          ...(settings.statFrequency ? { freq: scalar(d[`stat_Freq_${i}`]) } : {})
        }));
        const value = api.statistics(rows, d.type);
        const labels = { n: 'n', meanX: 'x̄', meanY: 'ȳ', populationSDX: 'σx', sampleSDX: 'sx', populationSDY: 'σy', sampleSDY: 'sy',
          sumX: 'Σx', sumX2: 'Σx²', sumX3: 'Σx³', sumX4: 'Σx⁴', sumY: 'Σy', sumY2: 'Σy²', sumXY: 'Σxy', minX: 'minX', maxX: 'maxX', minY: 'minY', maxY: 'maxY' };
        const lines = Object.entries(value).filter(([, v]) => typeof v === 'number' || v === null).map(([key, v]) => `${labels[key] || key} = ${v === null ? 'không xác định (n = 1)' : format(v)}`);
        if (value.regression) {
          for (const name of ['a', 'b', 'c', 'r']) if (value.regression[name] !== undefined) lines.push(`${name} = ${value.regression[name] === null ? 'không xác định' : format(value.regression[name])}`);
          if (d.estimateX.trim()) lines.push('ŷ = ' + format(value.regression.estimateY(number('estimateX'))));
          if (d.estimateY.trim()) {
            const estimate = value.regression.estimateX(number('estimateY'));
            lines.push('x̂ = ' + (Array.isArray(estimate) ? estimate.map(format).join(' ; ') : format(estimate)));
          }
        }
        answer(formElement, lines.join('\n'));
      } else if (kind === 'table') {
        const rows = api.table(d.f, settings.tableFunctions === 2 ? d.g : null, number('start'), number('end'), number('step'),
          opts({ complex: false, boundX: true }, d.f + ';' + (d.g || '')));
        const output = formElement.parentElement.querySelector('.fx-work-result');
        output.innerHTML = '<table class="fx-data-table"><thead><tr><th>X</th><th>f(X)</th>' + (settings.tableFunctions === 2 ? '<th>g(X)</th>' : '') +
          '</tr></thead><tbody>' + rows.map(row => '<tr><td>' + displayMath(format(row.x)) + '</td><td>' + displayMath(format(row.f)) + '</td>' +
            (settings.tableFunctions === 2 ? '<td>' + displayMath(format(row.g)) + '</td>' : '') + '</tr>').join('') + '</tbody></table>';
      } else if (kind === 'inequality') {
        const value = api.inequality(matrix('ineq', 1, integer(d.degree, 2, 4) + 1)[0], d.relation);
        answer(formElement, value.all ? 'X ∈ ℝ' : value.none ? 'Vô nghiệm' : value.intervals.map(interval =>
          `${interval.lowerClosed ? '[' : '('}${interval.lower === -Infinity ? '−∞' : format(interval.lower)} ; ${interval.upper === Infinity ? '+∞' : format(interval.upper)}${interval.upperClosed ? ']' : ')'}`).join(' ∪ '));
      } else if (kind === 'ratio') scalarAnswer(api.ratio(number('a'), number('b'), number(d.unknown === 'c' ? 'd' : 'c'), d.unknown));
      else if (kind === 'distribution') scalarAnswer(api.distribution(d.type, Object.fromEntries(distParams[d.type].map(name => [name, number(name)]))));
      else if (kind === 'verify') answer(formElement, api.verify(d.left, d.right, d.relation, opts({}, d.left + ';' + d.right)) ? 'TRUE · đúng' : 'FALSE · sai');
      else if (kind === 'coordinate') {
        const value = api.coordinate(d.kind, number('a'), number('b'), settings.angleMode);
        variables.X = value.x; variables.Y = value.y; indicators();
        answer(formElement, `${d.kind === 'pol' ? 'r (X)' : 'x (X)'} = ${format(value.x)}\n${d.kind === 'pol' ? 'θ (Y)' : 'y (Y)'} = ${format(value.y)}`);
      } else if (kind === 'conversion') {
        const conversion = ref.conversions.find(item => String(item.code) === d.code);
        scalarAnswer(conversion.convert(number('value')));
      } else if (kind === 'division-remainder') {
        const dividend = integer(d.dividend, -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
        const divisor = integer(d.divisor, -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
        const expression = `divr(${dividend};${divisor})`;
        const quotient = engine.evaluate(expression, opts({ complex: false }, expression));
        const remainder = engine.evaluate(`remainder(${dividend};${divisor})`, { complex: false });
        commit(quotient);
        answer(formElement, `Thương = ${format(quotient)}\nR = ${format(remainder)}\n${dividend} = ${divisor} × (${quotient}) + (${remainder})`);
        result.innerHTML = displayMath(`${format(quotient)} R ${format(remainder)}`);
      } else if (kind === 'normal-stat') {
        const sd = number('sd');
        if (sd <= 0) fail('Độ lệch chuẩn σ phải dương.');
        const t = (number('x') - number('mean')) / sd;
        if (!Number.isFinite(t)) fail('Giá trị chuẩn hóa phải hữu hạn.');
        const z = Math.max(-1e300, Math.min(1e300, t));
        const mass = (lower, upper) => api.distribution('NORMAL_CD', { lower, upper, mean: 0, sd: 1 });
        let value;
        if (d.operation === 'standardize') value = t;
        else if (d.operation === 'P') value = mass(-1e300, z);
        else if (d.operation === 'Q') value = z < 0 ? -mass(z, 0) : mass(0, z);
        else if (d.operation === 'R') value = mass(z, 1e300);
        else fail('Phép thống kê chuẩn không hợp lệ.');
        commit(value);
        answer(formElement, `t = ${format(t)}\n${d.operation === 'standardize' ? '→t' : d.operation + '(t)'} = ${format(value)}`);
      } else if (kind === 'fromDms') {
        const degrees = number('degrees');
        const signedDegrees = degrees === 0 && /^\s*[-−]/.test(d.degrees) ? -0 : degrees;
        scalarAnswer(ref.fromDms(signedDegrees, number('minutes'), number('seconds')));
      }
      else if (kind === 'recurring') scalarAnswer(ref.recurring(d.prefix.replace(',', '.'), d.period));
      else if (kind === 'angle-convert') {
        const units = { DEG: 180, RAD: Math.PI, GRA: 200 };
        scalarAnswer(number('value') * units[d.to] / units[d.from]);
      } else if (kind === 'clear-confirm') {
        if (d.scope === 'setup' || d.scope === 'all') settings = defaults();
        if (d.scope === 'memory' || d.scope === 'all') {
          variables = Object.fromEntries('ABCDEFXYM'.split('').map(name => [name, 0])); ans = preAns = last = 0; view = 'decimal';
          arrayAns.matrix = arrayAns.vector = null;
          delete modeDrafts.matrix; delete modeDrafts.vector;
          if (bench.querySelector('form[data-form="matrix"], form[data-form="vector"]')) bench.innerHTML = '';
        }
        if (d.scope === 'all') {
          history = []; historyIndex = 0; mode = 'COMP'; input.value = ''; selection = [0, 0]; statCount = 3;
          Object.keys(modeDrafts).forEach(key => { delete modeDrafts[key]; });
          bench.innerHTML = '';
        }
        closeMenu(); showMode(); renderResult(); indicators();
      } else throw new Error('Bảng chưa nối: ' + kind);
    }
    panel.addEventListener('pointerdown', event => {
      if (event.target.closest('button') && document.activeElement === input) selection = [input.selectionStart, input.selectionEnd];
    });
    panel.addEventListener('focusin', event => {
      if (event.target.matches('input:not([type="hidden"]), textarea')) activeField = event.target;
      if (event.target.matches('input:not([type="hidden"]), textarea, select')) activeForm = event.target.closest('form');
    });
    input.addEventListener('select', () => {
      selection = [input.selectionStart, input.selectionEnd];
      if (selection[0] !== selection[1]) evaluated = false;
    });
    input.addEventListener('keyup', () => { selection = [input.selectionStart, input.selectionEnd]; });
    input.addEventListener('click', () => { selection = [input.selectionStart, input.selectionEnd]; evaluated = false; });
    input.addEventListener('input', () => { evaluated = false; selection = [input.selectionStart, input.selectionEnd]; clearError(); });
    input.addEventListener('compositionstart', () => {
      if (!off) {
        selection = [input.selectionStart, input.selectionEnd];
        prepareInsertion('');
      }
    });
    input.addEventListener('beforeinput', event => {
      if (off) { event.preventDefault(); return; }
      if (event.isComposing) return;
      if (event.inputType.startsWith('insert')) {
        selection = [input.selectionStart, input.selectionEnd];
        prepareInsertion(event.data || (event.dataTransfer && event.dataTransfer.getData('text/plain')) || '');
      }
      if (overwrite && event.inputType === 'insertText' && !event.isComposing && input.selectionStart === input.selectionEnd && input.selectionEnd < input.value.length) {
        event.preventDefault();
        input.setRangeText(event.data || '', input.selectionStart, input.selectionEnd + 1, 'end');
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    panel.addEventListener('beforeinput', event => { if (off) event.preventDefault(); });
    menuContent.addEventListener('change', event => {
      const formElement = event.target.closest('form');
      if (formElement && formElement.dataset.form === 'setup' && event.target.name === 'notation') {
        const digits = formElement.elements.digits;
        if (event.target.value === 'FIX' && Number(digits.value) > 9) digits.value = '9';
        if (event.target.value === 'SCI' && Number(digits.value) < 1) digits.value = '1';
      }
    });
    panel.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      attempt(() => {
        if (button.dataset.fx !== 'on' && button.dataset.fx !== 'menu-close' && button.id !== 'calculator-close') requirePower();
        if (button.dataset.key) keyPress(button.dataset.key);
        else if (button.dataset.fx) action(button.dataset.fx);
        else if (button.dataset.mode) { mode = button.dataset.mode; shift = alpha = false; closeMenu(); showMode(); input.focus(); activeField = input; }
        else if (button.dataset.insert) { const text = button.dataset.insert; closeMenu(); shift = alpha = false; indicators(); insert(text); }
        else if (button.dataset.tool) { closeMenu(); action(button.dataset.tool); }
        else if (button.dataset.memory) {
          const name = button.dataset.memory, kind = editingMemory;
          if (kind === 'STO') variables[name] = valueForMemory();
          closeMenu(); if (kind === 'RCL') insert(name); indicators();
        } else if (button.dataset.reference) useReference(button.dataset.reference, button.dataset.code);
        else if (button.dataset.clear) showMenu('CLR · xác nhận', form('clear-confirm',
          `<input type="hidden" name="scope" value="${escape(button.dataset.clear)}"><p class="fx-help">Xóa ${escape(button.dataset.clear)}? Không thể hoàn tác.</p>`, '', 'Xác nhận xóa') +
          '<button type="button" data-fx="menu-close">Hủy · không xóa</button>');
      });
    });
    panel.addEventListener('submit', event => { event.preventDefault(); if (!off) attempt(() => submit(event.target)); else attempt(() => fail('Máy đang OFF. Bấm ON.')); });
    bench.addEventListener('change', event => {
      const f = event.target.closest('form'); if (!f) return;
      attempt(() => {
        if (f.dataset.form === 'statistics' && event.target.name === 'type') statGrid();
        if (f.dataset.form === 'distribution' && event.target.name === 'type') distributionFields();
        if (f.dataset.form === 'calc' && event.target.name === 'expression') {
          f.querySelector('[data-calc-variables]').innerHTML = calcVariableFields(event.target.value, dataOf(f));
        }
        if (f.dataset.form === 'matrix' && /^[abc][rc]$/.test(event.target.name)) matrixGrid();
        if (f.dataset.form === 'vector' && ['size', 'bs', 'cs'].includes(event.target.name)) vectorGrid();
      });
    });
    panel.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'Escape') {
        event.preventDefault(); event.stopPropagation();
        if (!menu.hidden) closeMenu(); else showPanel(false);
      } else if (off && event.target === input) {
        if (event.key === 'Enter') { event.preventDefault(); attempt(requirePower); }
      } else if (event.key === 'Enter' && event.target === input) { event.preventDefault(); evaluate(); }
      else if (event.target === input && event.key === 'ArrowUp') { event.preventDefault(); replay(-1); }
      else if (event.target === input && event.key === 'ArrowDown') { event.preventDefault(); replay(1); }
      else if (event.target === input && event.key === 'Insert') { event.preventDefault(); overwrite = !overwrite; indicators(); }
      else if (event.target === input && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) evaluated = false;
    });
    $('toggle').addEventListener('click', () => showPanel(panel.hidden));
    $('close').addEventListener('click', () => showPanel(false));
    indicators(); renderResult();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireCalculator);
  else wireCalculator();
}());
