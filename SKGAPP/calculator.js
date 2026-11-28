(function () {
  'use strict';

  class CalculationError extends Error {
    constructor(message) {
      super(message);
      this.name = 'CalculationError';
    }
  }

  function fail(message) {
    throw new CalculationError(message);
  }

  function finite(value) {
    if (!Number.isFinite(value)) {
      fail('Kết quả không phải số thực hữu hạn hoặc vượt quá giới hạn tính toán.');
    }
    return value;
  }

  function evaluate(expression, options = {}) {
    if (options === null || typeof options !== 'object') fail('Tùy chọn tính toán không hợp lệ.');
    const { angleMode = 'DEG', ans = 0 } = options;
    if (angleMode !== 'DEG' && angleMode !== 'RAD') fail('Chế độ góc không hợp lệ.');
    if (typeof ans !== 'number' || !Number.isFinite(ans)) fail('Giá trị Ans không hợp lệ.');
    if (typeof expression !== 'string') fail('Biểu thức phải là văn bản.');
    if (expression.length > 512) fail('Biểu thức quá dài (tối đa 512 ký tự).');
    const source = expression.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
    const tokens = [];
    let position = 0;
    while (position < source.length) {
      const rest = source.slice(position);
      if (/^\s/.test(rest)) {
        position++;
        continue;
      }
      const number = /^(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?/.exec(rest);
      if (number) {
        tokens.push({ type: 'number', value: finite(Number(number[0].replace(',', '.'))) });
        position += number[0].length;
        continue;
      }
      const word = /^[a-zA-Z]+/.exec(rest);
      if (word) {
        const name = word[0].toLowerCase();
        if (!['pi', 'e', 'ans', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'ln', 'log'].includes(name)) {
          fail('Tên không hợp lệ: ' + word[0] + '.');
        }
        tokens.push({ type: 'name', value: name });
        position += word[0].length;
        continue;
      }
      const character = source[position++];
      if (character === 'π' || character === '√') {
        tokens.push({ type: 'name', value: character === 'π' ? 'pi' : 'sqrt' });
      } else if ('+-*/^()%'.includes(character)) {
        tokens.push({ type: character });
      } else {
        fail('Ký tự không hợp lệ tại vị trí ' + position + ': ' + character + '.');
      }
    }
    tokens.push({ type: 'end' });
    let index = 0;
    let depth = 0;
    const peek = () => tokens[index].type;
    function take(type) {
      if (peek() !== type) return false;
      index++;
      return true;
    }
    function trig(name, value) {
      const reduced = angleMode === 'DEG' ? value % 360 : value % (2 * Math.PI);
      const radians = angleMode === 'DEG' ? reduced * Math.PI / 180 : reduced;
      const quarter = angleMode === 'DEG' ? reduced / 90 : reduced / (Math.PI / 2);
      if (name === 'tan' && Math.abs(Math.abs(radians % Math.PI) - Math.PI / 2) <= 4 * Number.EPSILON * Math.PI) {
        fail('tan không xác định tại góc này.');
      }
      if (Number.isInteger(quarter)) {
        const cardinal = ((quarter % 4) + 4) % 4;
        if (name === 'sin') return [0, 1, 0, -1][cardinal];
        if (name === 'cos') return [1, 0, -1, 0][cardinal];
        if (cardinal % 2 === 1) fail('tan không xác định tại góc này.');
        return 0;
      }
      return finite(Math[name](radians));
    }
    function call(name, value) {
      if (['sin', 'cos', 'tan'].includes(name)) return trig(name, value);
      if (name === 'sqrt') {
        if (value < 0) fail('Không thể lấy căn bậc hai của số âm trong tập số thực.');
        return Math.sqrt(value);
      }
      if (name === 'cbrt') return Math.cbrt(value);
      if (value <= 0) fail('Logarit chỉ xác định với số lớn hơn 0.');
      return finite(name === 'ln' ? Math.log(value) : Math.log10(value));
    }
    function primary() {
      const token = tokens[index];
      if (take('number')) return token.value;
      if (take('(')) {
        const value = sum();
        if (!take(')')) fail('Thiếu dấu ngoặc đóng “)”.');
        return value;
      }
      if (take('name')) {
        if (token.value === 'pi') return Math.PI;
        if (token.value === 'e') return Math.E;
        if (token.value === 'ans') return ans;
        if (!take('(')) fail('Hàm ' + token.value + ' cần dấu ngoặc mở “(”.');
        const value = sum();
        if (!take(')')) fail('Thiếu dấu ngoặc đóng “)” cho hàm ' + token.value + '.');
        return call(token.value, value);
      }
      fail(peek() === 'end' ? 'Biểu thức chưa đầy đủ: cần một số hoặc hàm.' : 'Cần một số, hàm hoặc dấu ngoặc mở.');
    }
    function power() {
      let value = primary();
      while (take('%')) value /= 100;
      if (take('^')) value = finite(Math.pow(value, unary()));
      return value;
    }
    // Unary signs bind below powers, including on the right side of a power.
    function unary() {
      if (++depth > 64) fail('Biểu thức lồng quá sâu (tối đa 64 mức).');
      try {
        if (take('+')) return unary();
        if (take('-')) return -unary();
        return power();
      } finally {
        depth--;
      }
    }
    function product() {
      let value = unary();
      for (;;) {
        if (take('*')) {
          value = finite(value * unary());
        } else if (take('/')) {
          const divisor = unary();
          if (divisor === 0) fail('Không thể chia cho 0.');
          value = finite(value / divisor);
        } else if (peek() === '(' || peek() === 'name') {
          value = finite(value * unary());
        } else {
          return value;
        }
      }
    }
    function sum() {
      let value = product();
      for (;;) {
        if (take('+')) value = finite(value + product());
        else if (take('-')) value = finite(value - product());
        else return value;
      }
    }
    if (peek() === 'end') fail('Hãy nhập biểu thức cần tính.');
    const result = sum();
    if (peek() !== 'end') {
      fail(peek() === ')' ? 'Dư dấu ngoặc đóng “)”.' : 'Thiếu toán tử giữa các giá trị.');
    }
    return finite(result);
  }

  window.ScientificCalculator = { evaluate, CalculationError };

  if (typeof document === 'undefined') return;

  function wireCalculator() {
    const elements = {};
    for (const name of ['toggle', 'panel', 'close', 'title', 'expression', 'result', 'error', 'mode', 'keys']) {
      const id = 'calculator-' + name;
      elements[name] = document.getElementById(id);
      if (!elements[name]) throw new Error('ScientificCalculator: thiếu phần tử #' + id + '.');
    }
    const { toggle, panel, close, expression: input, result, error, mode, keys } = elements;
    let angleMode = 'DEG';
    let ans = 0;
    let justEvaluated = false;
    let selectionStart = input.value.length;
    let selectionEnd = selectionStart;

    function rememberSelection() {
      selectionStart = input.selectionStart === null ? input.value.length : input.selectionStart;
      selectionEnd = input.selectionEnd === null ? selectionStart : input.selectionEnd;
      if (document.activeElement === input && selectionStart !== selectionEnd) justEvaluated = false;
    }
    function clearError() {
      error.hidden = true;
      error.textContent = '';
    }
    function setExpression(value, caret = value.length) {
      input.value = value;
      selectionStart = selectionEnd = caret;
      input.setSelectionRange(caret, caret);
      justEvaluated = false;
      clearError();
    }
    function reportError(exception) {
      if (!(exception instanceof CalculationError)) throw exception;
      error.textContent = exception.message;
      error.hidden = false;
      result.textContent = '—';
      justEvaluated = false;
    }
    function insert(text) {
      let value = input.value;
      let start = selectionStart;
      let end = selectionEnd;
      if (justEvaluated) {
        if (/^[+\-−×*÷/^%)]/.test(text)) {
          value = '(' + String(ans) + ')';
        } else {
          value = '';
        }
        start = end = value.length;
      }
      const next = value.slice(0, start) + text + value.slice(end);
      if (next.length > 512) {
        reportError(new CalculationError('Biểu thức quá dài (tối đa 512 ký tự).'));
        return;
      }
      setExpression(next, start + text.length);
    }
    function calculate() {
      try {
        const value = evaluate(input.value, { angleMode, ans });
        ans = value;
        result.textContent = Number(value.toPrecision(14)).toString().replace('.', ',');
        clearError();
        justEvaluated = true;
      } catch (exception) {
        reportError(exception);
      }
    }
    function updateMode() {
      mode.textContent = angleMode;
      mode.setAttribute('aria-pressed', String(angleMode === 'RAD'));
      mode.title = angleMode === 'DEG' ? 'Đang dùng độ; chuyển sang radian' : 'Đang dùng radian; chuyển sang độ';
    }
    function action(name) {
      if (name === 'equals') calculate();
      else if (name === 'mode') {
        angleMode = angleMode === 'DEG' ? 'RAD' : 'DEG';
        updateMode();
        clearError();
      } else if (name === 'clear') {
        setExpression('');
        result.textContent = '0';
      } else if (name === 'delete') {
        const start = selectionStart === selectionEnd ? Math.max(0, selectionStart - 1) : selectionStart;
        setExpression(input.value.slice(0, start) + input.value.slice(selectionEnd), start);
      } else if (name === 'sign' || name === 'inverse') {
        if (name === 'sign' && !justEvaluated && (input.value === '' || input.value === '-')) {
          setExpression(input.value === '' ? '-' : '');
          return;
        }
        const value = justEvaluated ? String(ans) : input.value || '0';
        const next = name === 'inverse' ? '1/(' + value + ')' :
          value.startsWith('-(') && value.endsWith(')') && isOuterNegation(value) ? value.slice(2, -1) : '-(' + value + ')';
        if (next.length > 512) reportError(new CalculationError('Biểu thức quá dài (tối đa 512 ký tự).'));
        else setExpression(next);
      }
    }
    function isOuterNegation(value) {
      let depth = 0;
      for (let i = 1; i < value.length; i++) {
        if (value[i] === '(') depth++;
        if (value[i] === ')') depth--;
        if (depth === 0 && i !== value.length - 1) return false;
      }
      return depth === 0;
    }
    function hide(returnFocus) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus) toggle.focus();
    }
    toggle.addEventListener('click', function () {
      if (!panel.hidden) hide(true);
      else {
        panel.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        panel.focus();
      }
    });
    close.addEventListener('click', () => hide(true));
    for (const event of ['select', 'click', 'keyup']) input.addEventListener(event, rememberSelection);
    for (const event of ['focus', 'pointerdown']) input.addEventListener(event, function () {
      justEvaluated = false;
      rememberSelection();
    });
    input.addEventListener('beforeinput', function (event) {
      if (justEvaluated && event.inputType === 'insertText' && event.data && !event.isComposing && event.cancelable) {
        event.preventDefault();
        insert(event.data);
      }
    });
    input.addEventListener('input', function () {
      rememberSelection();
      justEvaluated = false;
      clearError();
    });
    document.addEventListener('selectionchange', function () {
      if (document.activeElement === input) rememberSelection();
    });
    panel.addEventListener('pointerdown', function () {
      if (document.activeElement === input) rememberSelection();
    });
    keys.addEventListener('click', function (event) {
      const button = event.target.closest('button');
      if (!button || !keys.contains(button)) return;
      if (button.hasAttribute('data-calc-insert')) insert(button.getAttribute('data-calc-insert'));
      else action(button.getAttribute('data-calc-action'));
    });
    // Mode may live outside the keypad; never register two handlers for it.
    if (!keys.contains(mode)) mode.addEventListener('click', () => action('mode'));
    document.addEventListener('keydown', function (event) {
      if (panel.hidden) return;
      if (event.key === 'Escape') {
        const inside = panel.contains(document.activeElement);
        hide(inside);
        if (inside) event.preventDefault();
        return;
      }
      if (!panel.contains(event.target)) return;
      if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter' && event.target.closest('button')) return;
      if (event.target === input && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        justEvaluated = false;
      }
      if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
      } else if (event.target !== input) {
        if (event.key === 'Backspace' || event.key === 'Delete') {
          event.preventDefault();
          if (event.key === 'Backspace') action('delete');
          else {
            const end = selectionStart === selectionEnd ? Math.min(input.value.length, selectionEnd + 1) : selectionEnd;
            setExpression(input.value.slice(0, selectionStart) + input.value.slice(end), selectionStart);
          }
        } else if (/^[0-9.,+\-−×*÷/^()%πe]$/.test(event.key)) {
          event.preventDefault();
          insert(event.key);
        }
      }
    });
    updateMode();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireCalculator, { once: true });
  } else {
    wireCalculator();
  }
})();
