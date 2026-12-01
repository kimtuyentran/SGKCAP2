(function () {
  'use strict';

  class CalculationError extends Error {
    constructor(message) {
      super(message);
      this.name = 'CalculationError';
    }
  }

  const fail = message => { throw new CalculationError(message); };
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const isComplex = value => typeof value === 'object' && value !== null;
  const parts = value => isComplex(value) ? value : { re: value, im: 0 };
  const functionNames = new Set([
    'sqrt', 'cbrt', 'root', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
    'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'log', 'ln', 'exp',
    'abs', 'arg', 'conjg', 'real', 'imag', 're', 'im', 'polar', 'pol', 'rec',
    'gcd', 'lcm', 'npr', 'ncr', 'int', 'intg', 'floor', 'ceil', 'rnd',
    'random', 'ran', 'ranint', 'remainder', 'divr'
  ]);

  function finite(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      fail('Kết quả phải là số hữu hạn.');
    }
    return value === 0 ? 0 : value;
  }

  function complex(re, im) {
    re = finite(re);
    im = finite(im);
    return im === 0 ? re : { re, im };
  }

  function valueOf(value, allowComplex) {
    if (typeof value === 'number') return finite(value);
    if (!allowComplex || !isComplex(value) || !own(value, 're') || !own(value, 'im')) {
      fail('Giá trị số không hợp lệ.');
    }
    return complex(value.re, value.im);
  }

  function real(value) {
    if (isComplex(value)) fail('Phép toán này yêu cầu số thực.');
    return finite(value);
  }

  function integer(value, minimum = -Number.MAX_SAFE_INTEGER, maximum = Number.MAX_SAFE_INTEGER) {
    value = real(value);
    if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
      fail('Đối số phải là số nguyên trong phạm vi cho phép.');
    }
    return value;
  }

  function settings(options) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) fail('Tùy chọn không hợp lệ.');
    const angleMode = options.angleMode === undefined ? 'DEG' : options.angleMode;
    if (!['DEG', 'RAD', 'GRA'].includes(angleMode)) fail('Chế độ góc không hợp lệ.');
    if (options.complex !== undefined && typeof options.complex !== 'boolean') fail('Tùy chọn số phức không hợp lệ.');
    const allowComplex = options.complex === true;
    const variables = Object.create(null);
    if (options.variables !== undefined) {
      if (!options.variables || typeof options.variables !== 'object' || Array.isArray(options.variables)) {
        fail('Danh sách biến không hợp lệ.');
      }
      for (const key of Object.keys(options.variables)) {
        const name = key.toUpperCase();
        if (!/^[A-FXYM]$/.test(name)) fail('Biến không hợp lệ: ' + key + '.');
        variables[name] = valueOf(options.variables[key], allowComplex);
      }
    }
    const rounding = options.rounding;
    if (rounding !== undefined) integer(rounding, 0, 15);
    return {
      angleMode, allowComplex, variables, rounding,
      ans: valueOf(options.ans === undefined ? 0 : options.ans, allowComplex),
      preAns: valueOf(options.preAns === undefined ? 0 : options.preAns, allowComplex),
      factor: angleMode === 'DEG' ? Math.PI / 180 : angleMode === 'GRA' ? Math.PI / 200 : 1,
      turn: angleMode === 'DEG' ? 360 : angleMode === 'GRA' ? 400 : 2 * Math.PI
    };
  }

  function add(left, right, subtract = false) {
    if (!isComplex(left) && !isComplex(right)) return finite(subtract ? left - right : left + right);
    const a = parts(left), b = parts(right), sign = subtract ? -1 : 1;
    return complex(a.re + sign * b.re, a.im + sign * b.im);
  }

  function multiply(left, right) {
    if (!isComplex(left) && !isComplex(right)) return finite(left * right);
    const a = parts(left), b = parts(right);
    return complex(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  }

  function divide(left, right) {
    if (right === 0) fail('Không thể chia cho 0.');
    if (!isComplex(left) && !isComplex(right)) return finite(left / right);
    const a = parts(left), b = parts(right);
    // Scaling avoids squaring large components of the divisor.
    const scale = Math.max(Math.abs(b.re), Math.abs(b.im));
    if (scale === 0) fail('Không thể chia cho 0.');
    const re = b.re / scale, im = b.im / scale, denominator = re * re + im * im;
    const numeratorScale = Math.max(Math.abs(a.re), Math.abs(a.im));
    if (numeratorScale === 0) return 0;
    const ar = a.re / numeratorScale, ai = a.im / numeratorScale;
    return complex(((ar * re + ai * im) / denominator) * numeratorScale / scale,
      ((ai * re - ar * im) / denominator) * numeratorScale / scale);
  }

  function power(base, exponent) {
    exponent = real(exponent);
    if (!isComplex(base)) return finite(Math.pow(base, exponent));
    integer(exponent, -10000, 10000);
    if (exponent < 0) base = divide(1, base);
    let result = 1, count = Math.abs(exponent);
    while (count) {
      if (count % 2) result = multiply(result, base);
      count = Math.floor(count / 2);
      if (count) base = multiply(base, base);
    }
    return result;
  }

  function nthRoot(value, degree, context) {
    integer(degree, -10000, 10000);
    if (degree === 0) fail('Bậc căn không được bằng 0.');
    if (degree < 0) return divide(1, nthRoot(value, -degree, context));
    if (degree === 1) return value;
    if (!isComplex(value) && (value >= 0 || degree % 2 === 1)) {
      if (degree === 2) return Math.sqrt(value);
      if (degree === 3) return Math.cbrt(value);
      return finite(value < 0 ? -Math.pow(-value, 1 / degree) : Math.pow(value, 1 / degree));
    }
    if (!context.allowComplex) fail('Căn không xác định trong miền số thực.');
    const z = parts(value), scale = Math.max(Math.abs(z.re), Math.abs(z.im));
    const radius = Math.pow(scale, 1 / degree) *
      Math.pow(Math.hypot(z.re / scale, z.im / scale), 1 / degree);
    if (degree === 2 && z.im === 0 && z.re < 0) return complex(0, radius);
    const angle = Math.atan2(z.im, z.re) / degree;
    return complex(radius * Math.cos(angle), radius * Math.sin(angle));
  }

  function factorial(value) {
    integer(value, 0, 170);
    let result = 1;
    for (let i = 2; i <= value; i++) result = finite(result * i);
    return result;
  }

  function round(value, digits) {
    const component = number => {
      // toFixed does not overflow when number * 10^digits would.
      return finite(Number(number.toFixed(digits)));
    };
    return isComplex(value) ? complex(component(value.re), component(value.im)) : component(value);
  }

  function trig(name, value, context) {
    value = real(value);
    if (context.angleMode === 'RAD') {
      // Native argument reduction retains information lost by remainder modulo 2π.
      if (name === 'tan' && Math.abs(Math.cos(value)) <= 4 * Number.EPSILON * Math.PI) {
        fail('tan không xác định tại góc này.');
      }
      return finite(Math[name](value));
    }
    const reduced = value % context.turn;
    const radians = reduced * context.factor;
    const quarter = reduced / (context.turn / 4);
    if (name === 'tan' &&
        Math.abs(Math.abs(radians % Math.PI) - Math.PI / 2) <= 4 * Number.EPSILON * Math.PI) {
      fail('tan không xác định tại góc này.');
    }
    if (Number.isInteger(quarter)) {
      const cardinal = ((quarter % 4) + 4) % 4;
      if (name === 'sin') return [0, 1, 0, -1][cardinal];
      if (name === 'cos') return [1, 0, -1, 0][cardinal];
      if (cardinal % 2) fail('tan không xác định tại góc này.');
      return 0;
    }
    return finite(Math[name](radians));
  }

  function coordinates(radius, angle, context) {
    radius = real(radius);
    angle = real(angle);
    return complex(multiply(radius, trig('cos', angle, context)),
      multiply(radius, trig('sin', angle, context)));
  }

  function call(name, args, context) {
    const arity = name === 'log' ? [1, 2] :
      ['root', 'polar', 'pol', 'rec', 'gcd', 'lcm', 'npr', 'ncr', 'ranint', 'remainder', 'divr'].includes(name) ?
        [2] : ['random', 'ran'].includes(name) ? [0] : [1];
    if (!arity.includes(args.length)) fail('Sai số lượng đối số của hàm ' + name + '.');
    const a = args[0], b = args[1];
    if (['random', 'ran'].includes(name)) return Math.random();
    if (['sin', 'cos', 'tan'].includes(name)) return trig(name, a, context);
    if (name === 'sqrt') return nthRoot(a, 2, context);
    if (name === 'cbrt') return isComplex(a) ? nthRoot(a, 3, context) : Math.cbrt(a);
    if (name === 'root') return nthRoot(b, a, context);
    if (name === 'abs') {
      const z = parts(a);
      return finite(Math.hypot(z.re, z.im));
    }
    if (name === 'real' || name === 're') return parts(a).re;
    if (name === 'imag' || name === 'im') return parts(a).im;
    if (name === 'conjg') return isComplex(a) ? complex(a.re, -a.im) : a;
    if (name === 'arg') {
      const z = parts(a);
      if (z.re === 0 && z.im === 0) fail('Góc của số phức 0 không xác định.');
      return finite(Math.atan2(z.im, z.re) / context.factor);
    }
    if (['polar', 'pol', 'rec'].includes(name)) {
      if (!context.allowComplex) fail('Cặp tọa độ yêu cầu chế độ số phức CMPLX.');
      if (name !== 'pol') return coordinates(a, b, context);
      real(a);
      real(b);
      if (a === 0 && b === 0) fail('Góc cực tại gốc tọa độ không xác định.');
      return complex(Math.hypot(a, b), Math.atan2(b, a) / context.factor);
    }
    if (name === 'rnd') return round(a, context.rounding === undefined ? 10 : context.rounding);
    const x = real(a);
    if (name === 'asin' || name === 'acos' || name === 'atan') return finite(Math[name](x) / context.factor);
    if (['sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'exp'].includes(name)) return finite(Math[name](x));
    if (name === 'ln' || name === 'log') {
      if (x <= 0) fail('Đối số của logarit phải dương.');
      if (name === 'ln') return Math.log(x);
      if (args.length === 1) return Math.log10(x);
      const argument = real(b);
      if (x === 1 || argument <= 0) fail('Cơ số logarit phải dương, khác 1 và đối số phải dương.');
      return finite(Math.log(argument) / Math.log(x));
    }
    if (name === 'int') return Math.trunc(x);
    if (name === 'intg' || name === 'floor') return Math.floor(x);
    if (name === 'ceil') return Math.ceil(x);
    if (name === 'gcd' || name === 'lcm') {
      let left = Math.abs(integer(x)), right = Math.abs(integer(b));
      const originalLeft = left, originalRight = right;
      while (right) {
        const remainder = left % right;
        left = right;
        right = remainder;
      }
      if (name === 'gcd') return left;
      return originalLeft === 0 || originalRight === 0 ? 0 :
        integer(originalLeft / left * originalRight, 0);
    }
    if (name === 'npr' || name === 'ncr') {
      integer(x, 0);
      let k = integer(b, 0, x), result = 1;
      if (name === 'ncr') k = Math.min(k, x - k);
      if (k > 10000) fail('Số bước tính tổ hợp hoặc chỉnh hợp vượt giới hạn 10000.');
      for (let i = 1; i <= k; i++) {
        result = finite(result * ((x - k + i) / (name === 'ncr' ? i : 1)));
      }
      return finite(Math.round(result));
    }
    if (name === 'ranint') {
      const lower = integer(x), upper = integer(b, lower);
      const width = integer(upper - lower + 1, 1);
      return integer(lower + Math.floor(Math.random() * width), lower, upper);
    }
    if (name === 'remainder' || name === 'divr') {
      integer(x);
      const divisor = integer(b);
      if (divisor === 0) fail('Không thể chia cho 0.');
      return name === 'divr' ? Math.trunc(x / divisor) : finite(x % divisor);
    }
    fail('Hàm không hợp lệ: ' + name + '.');
  }

  function parse(expression) {
    if (typeof expression !== 'string') fail('Biểu thức phải là chuỗi văn bản.');
    if (expression.length > 2048) fail('Biểu thức quá dài (tối đa 2048 ký tự).');
    const source = expression.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')
      .replace(/\[/g, '(').replace(/\]/g, ')');
    const tokens = [];
    let position = 0;
    while (position < source.length) {
      const rest = source.slice(position);
      if (/^\s/.test(rest)) { position++; continue; }
      // Commas always belong to decimal literals; semicolons separate arguments.
      const number = /^(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?/.exec(rest);
      if (number) {
        tokens.push({ type: 'number', value: finite(Number(number[0].replace(',', '.'))) });
        position += number[0].length;
        continue;
      }
      const word = /^[a-zA-Z]+/.exec(rest);
      if (word) {
        tokens.push({ type: 'name', value: word[0].toLowerCase(), spelling: word[0] });
        position += word[0].length;
        continue;
      }
      const character = source[position++];
      if (character === 'π' || character === '√') {
        tokens.push({ type: 'name', value: character === 'π' ? 'pi' : 'sqrt', spelling: character });
      } else if ('+-*/^()%!;'.includes(character)) tokens.push({ type: character });
      else fail('Ký tự không được hỗ trợ tại vị trí ' + position + ': ' + character + '.');
    }
    tokens.push({ type: 'end' });
    let index = 0, depth = 0;
    const peek = () => tokens[index].type;
    const take = type => {
      if (peek() !== type) return false;
      index++;
      return true;
    };
    function primary() {
      const token = tokens[index];
      if (take('number')) return { kind: 'literal', value: token.value };
      if (take('(')) {
        const node = addition();
        if (!take(')')) fail('Thiếu dấu ngoặc đóng “)”.');
        return node;
      }
      if (take('name')) {
        if (functionNames.has(token.value)) {
          if (['random', 'ran'].includes(token.value) && peek() !== '(') {
            return { kind: 'call', name: token.value, args: [] };
          }
          if (!take('(')) fail('Hàm ' + token.value + ' cần dấu ngoặc.');
          const args = [];
          if (!take(')')) {
            do { args.push(addition()); } while (take(';'));
            if (!take(')')) fail('Thiếu dấu ngoặc đóng “)”; dùng dấu chấm phẩy (;) để ngăn cách các đối số.');
          }
          return { kind: 'call', name: token.value, args };
        }
        if (!['pi', 'e', 'ans', 'preans', 'i'].includes(token.value) && !/^[a-fxym]$/.test(token.value)) {
          fail('Tên không hợp lệ: ' + token.spelling + '.');
        }
        return { kind: 'variable', name: token.value, spelling: token.spelling };
      }
      fail('Cần nhập số, biến hoặc hàm.');
    }
    function exponentiation() {
      let node = primary();
      while (peek() === '%' || peek() === '!') {
        const operator = tokens[index++].type;
        node = { kind: 'postfix', operator, node };
      }
      if (take('^')) node = { kind: 'binary', operator: '^', left: node, right: unary() };
      return node;
    }
    function unary() {
      if (++depth > 64) fail('Biểu thức lồng quá 64 cấp.');
      try {
        if (take('+')) return unary();
        if (take('-')) return { kind: 'negative', node: unary() };
        return exponentiation();
      } finally { depth--; }
    }
    function multiplication() {
      let node = unary();
      for (;;) {
        let operator;
        if (take('*')) operator = '*';
        else if (take('/')) operator = '/';
        else if (peek() === '(' || peek() === 'name' ||
          (peek() === 'number' && [')', '!', '%', 'name'].includes(tokens[index - 1].type))) operator = '*';
        else return node;
        node = { kind: 'binary', operator, left: node, right: unary() };
      }
    }
    function addition() {
      let node = multiplication();
      while (peek() === '+' || peek() === '-') {
        const operator = tokens[index++].type;
        node = { kind: 'binary', operator, left: node, right: multiplication() };
      }
      return node;
    }
    if (peek() === 'end') fail('Hãy nhập biểu thức.');
    const tree = addition();
    if (peek() !== 'end') fail('Có ký hiệu không hợp lệ hoặc thiếu toán tử.');
    return tree;
  }

  function execute(node, context, depth = 0) {
    if (depth > 64) fail('Quá trình tính biểu thức vượt quá 64 cấp.');
    const next = child => execute(child, context, depth + 1);
    if (node.kind === 'literal') return node.value;
    if (node.kind === 'variable') {
      const name = node.name;
      if (name === 'pi') return Math.PI;
      if (name === 'ans') return context.ans;
      if (name === 'preans') return context.preAns;
      if (name === 'i') {
        if (!context.allowComplex) fail('Số ảo yêu cầu chế độ số phức CMPLX.');
        return { re: 0, im: 1 };
      }
      // SHIFT EXP inserts Euler's e; ALPHA cos inserts register E.
      if (name === 'e' && node.spelling === 'e') return Math.E;
      return own(context.variables, name.toUpperCase()) ? context.variables[name.toUpperCase()] : 0;
    }
    if (node.kind === 'negative') return multiply(-1, next(node.node));
    if (node.kind === 'postfix') {
      const value = next(node.node);
      return node.operator === '!' ? factorial(value) : divide(value, 100);
    }
    if (node.kind === 'call') return valueOf(call(node.name, node.args.map(next), context), context.allowComplex);
    const left = next(node.left), right = next(node.right);
    if (node.operator === '+') return add(left, right);
    if (node.operator === '-') return add(left, right, true);
    if (node.operator === '*') return multiply(left, right);
    if (node.operator === '/') return divide(left, right);
    return power(left, right);
  }

  function evaluate(expression, options = {}) {
    const context = settings(options);
    const result = execute(parse(expression), context);
    return context.rounding === undefined ? result : round(result, context.rounding);
  }

  function numerical(expression, options) {
    const context = settings(options);
    if (context.allowComplex) fail('Đạo hàm, tích phân và SOLVE yêu cầu chế độ số thực COMP.');
    const tree = parse(expression);
    return x => {
      context.variables.X = finite(x);
      return real(execute(tree, context));
    };
  }

  function tolerance(options, fallback) {
    const result = options.tolerance === undefined ? fallback : real(options.tolerance);
    if (result < 1e-14 || result > 0.1) fail('Sai số cho phép phải nằm trong khoảng từ 1e-14 đến 0.1.');
    return result;
  }

  function slope(fn, x, target) {
    let h = Math.cbrt(Number.EPSILON) * Math.max(1, Math.abs(x));
    const center = fn(x);
    let best, error = Infinity, domainError;
    for (let iteration = 0; iteration < 40; iteration++) {
      if (x + h === x || x - h === x || x + h / 2 === x || x - h / 2 === x) break;
      let samples;
      try {
        samples = [fn(x + h), fn(x - h), fn(x + h / 2), fn(x - h / 2)];
      } catch (exception) {
        if (!(exception instanceof CalculationError)) throw exception;
        domainError = exception;
        h /= 4;
        continue;
      }
      const wide = finite((samples[0] - samples[1]) / (2 * h));
      const narrow = finite((samples[2] - samples[3]) / h);
      const estimate = finite(narrow + (narrow - wide) / 3);
      const noise = Number.EPSILON * Math.max(...samples.map(Math.abs)) / h * 8;
      const truncation = Math.abs(estimate - narrow);
      const sideGap = finite((samples[2] - center) / (h / 2) -
        (center - samples[3]) / (h / 2));
      const shapeError = finite(sideGap * sideGap / Math.max(1, Math.abs(estimate)));
      const currentError = truncation + noise + shapeError;
      if (currentError < error) { best = estimate; error = currentError; }
      if (currentError <= target * Math.max(1, Math.abs(estimate))) return estimate;
      h = finite(noise > truncation + shapeError ? h * 4 : h / 2);
    }
    if (best !== undefined && error <= target * Math.max(1, Math.abs(best))) return best;
    if (best === undefined && domainError) throw domainError;
    fail('Phép tính đạo hàm không hội tụ.');
  }

  function derivative(expression, x, options = {}) {
    const fn = numerical(expression, options);
    x = real(x);
    return slope(fn, x, tolerance(options, 1e-7));
  }

  function integrate(expression, lower, upper, options = {}) {
    const fn = numerical(expression, options), target = tolerance(options, 1e-9);
    lower = real(lower);
    upper = real(upper);
    if (lower === upper) return 0;
    let sign = 1;
    if (lower > upper) { [lower, upper] = [upper, lower]; sign = -1; }
    let evaluations = 0;
    const sample = x => {
      if (++evaluations > 50000) fail('Phép tính tích phân vượt giới hạn số lần tính giá trị hàm.');
      return fn(x);
    };
    const midpoint = (a, b) => a / 2 + b / 2;
    const simpson = (a, b, fa, fm, fb) => finite((b - a) * (fa / 6 + 2 * fm / 3 + fb / 6));
    function adaptive(a, b, fa, fm, fb, whole, budget, depth) {
      const mid = midpoint(a, b), leftMid = midpoint(a, mid), rightMid = midpoint(mid, b);
      if (leftMid === a || rightMid === b) {
        const variation = finite((b - a) * Math.max(Math.abs(fa - fm), Math.abs(fb - fm)));
        if (variation <= budget) return whole;
        fail('Khoảng tích phân quá nhỏ để chia tiếp với độ chính xác hiện tại.');
      }
      const fl = sample(leftMid), fr = sample(rightMid);
      const left = simpson(a, mid, fa, fl, fm), right = simpson(mid, b, fm, fr, fb);
      const combined = finite(left + right), delta = finite(combined - whole);
      const corrected = finite(combined + delta / 15);
      // Independent Gauss nodes prevent dyadic sampling from aliasing oscillations.
      const offset = (b - a) / 2 * Math.sqrt(3 / 5);
      const gauss = finite((b - a) *
        (5 / 18 * sample(mid - offset) + 4 / 9 * fm + 5 / 18 * sample(mid + offset)));
      if (Math.abs(delta) <= 15 * budget && Math.abs(gauss - corrected) <= budget) return corrected;
      if (depth >= 24) fail('Phép tính tích phân không hội tụ.');
      return finite(adaptive(a, mid, fa, fl, fm, left, budget / 2, depth + 1) +
        adaptive(mid, b, fm, fr, fb, right, budget / 2, depth + 1));
    }
    // Sample a mandatory mesh before accepting local convergence. This detects
    // resolved narrow features, but no finite mesh can resolve arbitrary functions.
    let panels = 256;
    const spacing = Math.max(Number.MIN_VALUE, Number.EPSILON * Math.max(Math.abs(lower), Math.abs(upper)));
    while (panels > 1 && (upper - lower) / panels / 8 < spacing) panels /= 2;
    const initial = [];
    let estimate = 0;
    for (let i = 0; i < panels; i++) {
      const a = lower * (1 - i / panels) + upper * (i / panels);
      const b = lower * (1 - (i + 1) / panels) + upper * ((i + 1) / panels);
      const fa = sample(a), fm = sample(midpoint(a, b)), fb = sample(b);
      const whole = simpson(a, b, fa, fm, fb);
      initial.push({ a, b, fa, fm, fb, whole });
      estimate = finite(estimate + whole);
    }
    const budget = target * Math.max(1, Math.abs(estimate)) / panels;
    let result = 0;
    for (const p of initial) {
      result = finite(result + adaptive(p.a, p.b, p.fa, p.fm, p.fb, p.whole, budget, 0));
    }
    return finite(sign * result);
  }

  function solve(expression, guess = 0, options = {}) {
    if (typeof expression !== 'string') fail('Phương trình phải là chuỗi văn bản.');
    if (expression.length > 2048) fail('Phương trình quá dài.');
    const sides = expression.split('=');
    if (sides.length > 2 || sides.some(side => !side.trim())) fail('Phương trình không hợp lệ.');
    const fn = numerical(sides[0], options);
    const rhs = sides.length === 2 ? numerical(sides[1], options) : () => 0;
    const residual = x => finite(fn(x) - rhs(x));
    const target = tolerance(options, 1e-10);
    const limit = options.maxIterations === undefined ? 100 : integer(options.maxIterations, 1, 1000);
    let x = real(guess), fx = residual(x), previous;
    for (let iteration = 0; iteration <= limit; iteration++) {
      if (fx === 0) return { root: x, residual: fx, iterations: iteration };
      if (iteration === limit) break;
      let gradient = slope(residual, x, 1e-6);
      if (gradient === 0 && previous && x !== previous.x) {
        gradient = finite((fx - previous.fx) / (x - previous.x));
      }
      // Require both a small residual and a small estimated root correction.
      if (gradient !== 0 && Math.abs(fx) <= target &&
          Math.abs(fx / gradient) <= target * Math.max(1, Math.abs(x))) {
        return { root: x, residual: fx, iterations: iteration };
      }
      if (gradient === 0) {
        const step = Math.max(1, Math.abs(x) * 0.01);
        const right = x + step, left = x - step;
        const fr = residual(right), fl = residual(left);
        previous = { x, fx };
        if (Math.abs(fr) < Math.abs(fx) || Math.abs(fl) < Math.abs(fx)) {
          if (Math.abs(fr) <= Math.abs(fl)) { x = right; fx = fr; }
          else { x = left; fx = fl; }
          continue;
        }
        fail('SOLVE gặp điểm có đạo hàm bằng 0 nhưng không phải nghiệm.');
      }
      let step = finite(fx / gradient), candidate, nextResidual, accepted = false, domainError;
      for (let trial = 0; trial < 24; trial++) {
        candidate = finite(x - step);
        if (candidate === x) break;
        try {
          nextResidual = residual(candidate);
        } catch (error) {
          if (!(error instanceof CalculationError)) throw error;
          domainError = error;
          step /= 2;
          continue;
        }
        if (Math.abs(nextResidual) < Math.abs(fx)) { accepted = true; break; }
        step /= 2;
      }
      if (!accepted) {
        if (domainError) throw domainError;
        fail('SOLVE không thể giảm sai số của phương trình.');
      }
      previous = { x, fx };
      x = candidate;
      fx = nextResidual;
    }
    fail('SOLVE không hội tụ trong giới hạn số lần lặp.');
  }

  function sequence(expression, start, end, options, productMode) {
    const context = settings(options);
    start = integer(start);
    end = integer(end, start);
    if (end - start + 1 > 10000) fail('Tổng hoặc tích chỉ hỗ trợ tối đa 10000 số hạng.');
    const index = options.index === undefined ? 'X' :
      typeof options.index === 'string' ? options.index.toUpperCase() : '';
    if (!/^[A-FXYM]$/.test(index)) fail('Biến chỉ số của dãy không hợp lệ.');
    const tree = parse(expression);
    let result = productMode ? 1 : 0, correction = 0;
    for (let offset = 0; offset <= end - start; offset++) {
      context.variables[index] = start + offset;
      const term = execute(tree, context);
      if (productMode) result = multiply(result, term);
      else if (isComplex(result) || isComplex(term)) result = add(result, term);
      else {
        const adjusted = finite(term - correction), total = finite(result + adjusted);
        correction = finite((total - result) - adjusted);
        result = total;
      }
    }
    return context.rounding === undefined ? result : round(result, context.rounding);
  }

  function sum(expression, start, end, options = {}) {
    return sequence(expression, start, end, options, false);
  }

  function product(expression, start, end, options = {}) {
    return sequence(expression, start, end, options, true);
  }

  // Run embedded regression tests with: node calculator-engine.js
  if (typeof window === 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const assert = require('node:assert/strict');
    const test = require('node:test');
    const near = (actual, expected, tolerance = 1e-7) =>
      assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)));

    test('Euler constant and E register remain distinct', () => {
      const options = { variables: { E: 7 } };
      assert.equal(evaluate('e', options), Math.E);
      assert.equal(evaluate('E', options), 7);
      assert.equal(evaluate('E'), 0);
      const variables = Object.fromEntries('ABCDEFXYM'.split('').map(name => [name, 0]));
      assert.equal(evaluate('e', { variables }), Math.E);
      assert.equal(evaluate('ln(e)', { variables }), 1);
      assert.equal(evaluate('LN(e)', { variables }), 1);
      assert.equal(evaluate('a+F', { variables: { A: 2, f: 3 } }), 5);
      assert.equal(evaluate('E', { variables: { e: 7 } }), 7);
    });

    test('Original arithmetic, functions and complex behavior', () => {
      assert.equal(evaluate('2+3*4'), 14);
      assert.equal(evaluate('-2^2'), -4);
      assert.equal(evaluate('2^3^2'), 512);
      assert.equal(evaluate('1,5+2.5'), 4);
      assert.equal(evaluate('sin(90)+cos(180)'), 0);
      assert.equal(evaluate('ncr(5;2)+gcd(12;18)'), 16);
      assert.deepEqual(evaluate('sqrt(-1)', { complex: true }), { re: 0, im: 1 });
      assert.equal(evaluate('aNs+PREans', { ans: 3, preAns: 2 }), 5);
    });

    test('Numerical calculus, solving and sequences', () => {
      assert.equal(sum('X^2', 1, 3), 14);
      assert.equal(product('X', 1, 5), 120);
      near(derivative('X^3', 2), 12);
      near(integrate('X^2', 0, 1), 1 / 3);
      near(solve('X^2=2', 1).root, Math.SQRT2);
      const options = { variables: { E: 0 } };
      near(derivative('e^X', 1, options), Math.E);
      near(integrate('e^X', 0, 1, options), Math.E - 1);
      near(solve('e^X=e', 0, options).root, 1);
    });

    test('Native RAD reduction and exact DEG/GRA cardinals', () => {
      const rad = { angleMode: 'RAD' };
      for (const value of [1e20, -1e20, 1e100, 1e300, 1e16]) {
        for (const name of ['sin', 'cos', 'tan']) {
          assert.equal(evaluate(`${name}(${value})`, rad), Math[name](value));
        }
      }
      for (const [angleMode, quarter] of [['DEG', 90], ['GRA', 100]]) {
        for (let k = -8; k <= 8; k++) {
          const cardinal = ((k % 4) + 4) % 4;
          assert.equal(evaluate(`sin(${k * quarter})`, { angleMode }), [0, 1, 0, -1][cardinal]);
          assert.equal(evaluate(`cos(${k * quarter})`, { angleMode }), [1, 0, -1, 0][cardinal]);
          if (k % 2) assert.throws(() => evaluate(`tan(${k * quarter})`, { angleMode }), CalculationError);
          else assert.equal(evaluate(`tan(${k * quarter})`, { angleMode }), 0);
        }
      }
      for (const expression of ['tan(PI/2)', 'tan(-PI/2)', 'tan(3*PI/2)']) {
        assert.throws(() => evaluate(expression, rad),
          error => error instanceof CalculationError && error.message === 'tan không xác định tại góc này.');
      }
    });

    test('Bounded integration samples narrow peaks before convergence', () => {
      const mass = Math.sqrt(Math.PI) * 0.001;
      for (const center of [0.1, 0.1017, 0.731]) {
        const expression = `exp(-((X-${center})/0.001)^2)`;
        near(integrate(expression, 0, 1), mass, 1e-10);
        near(integrate(expression, 1, 0), -mass, 1e-10);
      }
      assert.equal(integrate('0', 0, 1), 0);
      assert.equal(integrate('1/0', 2, 2), 0);
      for (const [a, b] of [[1, 1 + 1e-13], [1, 1 + Number.EPSILON], [1e16, 1e16 + 2]]) {
        near(integrate('1', a, b) / (b - a), 1, 1e-14);
      }
      near(integrate('X^4', 0, 1), 0.2, 1e-12);
      near(integrate('sin(X)', 0, Math.PI, { angleMode: 'RAD' }), 2, 1e-10);
      near(integrate('cos(8*PI*X)', 0, 1, { angleMode: 'RAD' }), 0, 1e-10);
      assert.throws(() => integrate('cos(128*PI*X)', 0, 1, { angleMode: 'RAD' }),
        error => error instanceof CalculationError && /giới hạn|không hội tụ/.test(error.message));
      assert.throws(() => integrate('1/X', -1, 1), CalculationError);
      assert.throws(() => integrate('sqrt(X)', -1, 1), CalculationError);
      assert.throws(() => integrate('X', 0, Infinity), CalculationError);
      assert.throws(() => integrate('X', 0, 1, { tolerance: 0 }), CalculationError);
    });

    test('Vietnamese errors preserve function names and interpolation', () => {
      for (const [expression, message, options] of [
        ['1/0', 'Không thể chia cho 0.'],
        ['sin()', 'Sai số lượng đối số của hàm sin.'],
        ['sin', 'Hàm sin cần dấu ngoặc.'],
        ['Unknown', 'Tên không hợp lệ: Unknown.'],
        ['1@', 'Ký tự không được hỗ trợ tại vị trí 2: @.'],
        ['A', 'Biến không hợp lệ: Z.', { variables: { Z: 0 } }]
      ]) {
        assert.throws(() => evaluate(expression, options),
          error => error instanceof CalculationError && error.message === message);
      }
    });
    return;
  }

  window.ScientificCalculator = {
    evaluate, CalculationError, derivative, integrate, solve, sum, product
  };
})();
