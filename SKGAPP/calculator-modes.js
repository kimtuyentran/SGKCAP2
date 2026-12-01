(function (global) {
    'use strict';

    const EPS = 128 * Number.EPSILON;
    const BASES = { DEC: 10, HEX: 16, BIN: 2, OCT: 8 };

    function fail(message) {
        const EngineError = (global.ScientificCalculator || {}).CalculationError || global.CalculationError;
        throw typeof EngineError === 'function' ? new EngineError(message) : new Error(message);
    }

    function finite(value, name) {
        if (typeof value !== 'number' || !Number.isFinite(value)) fail((name || 'Giá trị') + ' phải là số hữu hạn.');
        return value;
    }

    function checked(value) {
        return finite(value, 'Kết quả');
    }

    function evaluate(expression, options) {
        if (!global.ScientificCalculator || typeof global.ScientificCalculator.evaluate !== 'function') {
            fail('Bộ máy tính toán khoa học chưa sẵn sàng.');
        }
        return global.ScientificCalculator.evaluate(expression, options || {});
    }

    function matrixInput(A) {
        if (!Array.isArray(A) || !A.length || A.length > 3 || !Array.isArray(A[0]) ||
            !A[0].length || A[0].length > 3) fail('Số hàng và số cột của ma trận phải từ 1 đến 3.');
        const columns = A[0].length;
        return A.map(row => {
            if (!Array.isArray(row) || row.length !== columns) fail('Các hàng của ma trận phải có cùng số phần tử.');
            return row.map(value => finite(value, 'Phần tử ma trận'));
        });
    }

    function binaryExponent(value) {
        const magnitude = Math.abs(value);
        const exponent = Math.min(1023, Math.floor(Math.log2(magnitude)));
        return magnitude < 2 ** exponent ? exponent - 1 : exponent;
    }

    function scalePowerOfTwo(value, exponent) {
        while (exponent > 1023) {
            value *= 2 ** 1023;
            exponent -= 1023;
        }
        while (exponent < -1022) {
            value *= 2 ** -1022;
            exponent += 1022;
        }
        return value * 2 ** exponent;
    }

    function linearSystem(coefficients, constants) {
        if (!Array.isArray(coefficients) || !coefficients.length || coefficients.length > 100 ||
            !Array.isArray(coefficients[0]) || !coefficients[0].length || coefficients[0].length > 100 ||
            !Array.isArray(constants) || constants.length !== coefficients.length) fail('Kích thước hệ phương trình không phù hợp.');
        const columns = coefficients[0].length;
        const rowExponents = coefficients.map((row, i) => {
            if (!Array.isArray(row) || row.length !== columns) fail('Kích thước hệ phương trình không phù hợp.');
            row.forEach(value => finite(value, 'Hệ số'));
            finite(constants[i], 'Hằng số');
            const scale = Math.max(...row.map(Math.abs));
            return scale ? binaryExponent(scale) : 0;
        });
        // Determine both scales before touching coefficients, so small columns cannot underflow.
        const columnExponents = Array.from({ length: columns }, (_, column) => {
            const exponents = coefficients.map((row, i) => row[column] === 0 ? -Infinity :
                binaryExponent(row[column]) - rowExponents[i]);
            const exponent = Math.max(...exponents);
            return exponent === -Infinity ? 0 : exponent;
        });
        const rhsScale = [];
        const rows = coefficients.map((row, i) => {
            const rhs = checked(scalePowerOfTwo(constants[i], -rowExponents[i]));
            rhsScale.push(Math.abs(rhs));
            return row.map((value, column) =>
                scalePowerOfTwo(value, -rowExponents[i] - columnExponents[column])).concat(rhs);
        });
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].slice(0, columns).every(value => value === 0) && rows[i][columns] !== 0) {
                return { kind: 'none' };
            }
        }
        let rank = 0;
        const pivots = [];
        for (let column = 0; column < columns && rank < rows.length; column++) {
            let pivot = rank;
            for (let i = rank + 1; i < rows.length; i++) {
                if (Math.abs(rows[i][column]) > Math.abs(rows[pivot][column])) pivot = i;
            }
            if (Math.abs(rows[pivot][column]) <= EPS * Math.max(rows.length, columns)) continue;
            [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
            [rhsScale[rank], rhsScale[pivot]] = [rhsScale[pivot], rhsScale[rank]];
            const divisor = rows[rank][column];
            for (let j = column; j <= columns; j++) rows[rank][j] = checked(rows[rank][j] / divisor);
            rhsScale[rank] = checked(rhsScale[rank] / Math.abs(divisor));
            for (let i = 0; i < rows.length; i++) {
                if (i === rank) continue;
                const factor = rows[i][column];
                rows[i][column] = 0;
                for (let j = column + 1; j <= columns; j++) {
                    rows[i][j] = checked(rows[i][j] - factor * rows[rank][j]);
                }
                rhsScale[i] = checked(rhsScale[i] + Math.abs(factor) * rhsScale[rank]);
            }
            pivots.push(column);
            rank++;
        }
        for (let i = rank; i < rows.length; i++) {
            if (Math.abs(rows[i][columns]) > EPS * Math.max(rows.length, columns) * rhsScale[i]) {
                return { kind: 'none' };
            }
        }
        if (rank < columns) return { kind: 'infinite' };
        const solution = Array(columns).fill(0);
        pivots.forEach((column, i) => {
            solution[column] = checked(scalePowerOfTwo(rows[i][columns], -columnExponents[column]));
        });
        return { kind: 'unique', solution };
    }

    function polynomialInput(coefficients) {
        if (!Array.isArray(coefficients) || !coefficients.length || coefficients.length > 4) {
            fail('Chỉ hỗ trợ đa thức có bậc không quá 3.');
        }
        const values = coefficients.map(value => finite(value, 'Hệ số'));
        while (values.length > 1 && values[0] === 0) values.shift();
        return values;
    }

    function polynomial(coefficients) {
        const original = polynomialInput(coefficients);
        if (original.length === 1) {
            if (original[0] === 0) fail('Đa thức 0 có vô số nghiệm.');
            return [];
        }
        if (original.length === 2) return [checked(-original[1] / original[0])];
        function sortRoots(roots) {
            return roots.sort((left, right) => typeof left === 'number' && typeof right === 'number' ? left - right :
                typeof left === 'number' ? -1 : typeof right === 'number' ? 1 : right.im - left.im);
        }
        if (original[original.length - 1] === 0) {
            return sortRoots(polynomial(original.slice(0, -1)).concat(0));
        }
        const logLeading = Math.log(Math.abs(original[0]));
        const logScale = Math.max(...original.slice(1).map((value, i) =>
            value === 0 ? -Infinity : (Math.log(Math.abs(value)) - logLeading) / (i + 1)));
        const rootScale = checked(Math.exp(logScale));
        if (rootScale === 0) fail('Nghiệm đa thức vượt phạm vi biểu diễn số.');
        const monic = original.slice(1).map((value, i) => {
            if (value === 0) return 0;
            const ratio = value / original[0];
            const power = rootScale ** (i + 1);
            return Number.isFinite(ratio) && Number.isFinite(power) && power !== 0 ?
                ratio / power : Math.sign(value) * Math.sign(original[0]) *
                    Math.exp(Math.log(Math.abs(value)) - logLeading - (i + 1) * logScale);
        });
        if (original.length === 3) {
            const [b, c] = monic;
            const discriminant = b * b - 4 * c;
            const tolerance = EPS * (b * b + Math.abs(4 * c));
            if (discriminant < -tolerance) {
                const re = checked(-0.5 * (original[1] / original[0]));
                const im = checked(Math.sqrt(-discriminant) / 2 * rootScale);
                return [{ re, im }, { re, im: -im }];
            }
            if (Math.abs(discriminant) <= tolerance) {
                const root = checked(-b / 2 * rootScale);
                return [root, root];
            }
            const q = -0.5 * (b + (b < 0 ? -1 : 1) * Math.sqrt(discriminant));
            const largeRoot = checked(q * rootScale);
            const product = original[2] / original[0];
            const smallRoot = checked(product !== 0 && Number.isFinite(product) ? product / largeRoot :
                Math.sign(original[2]) * Math.sign(original[0]) * Math.sign(largeRoot) *
                    Math.exp(Math.log(Math.abs(original[2])) - logLeading - Math.log(Math.abs(largeRoot))));
            return sortRoots([largeRoot, smallRoot]);
        }
        const [a, b, c] = monic;
        const p = b - a * a / 3;
        const q = 2 * a * a * a / 27 - a * b / 3 + c;
        const tripleTolerance = 8 * Number.EPSILON;
        if (Math.abs(p) <= tripleTolerance * (Math.abs(b) + a * a / 3) &&
            Math.abs(q) <= tripleTolerance * (Math.abs(2 * a * a * a / 27) + Math.abs(a * b / 3) + Math.abs(c))) {
            const root = checked(-a / 3 * rootScale);
            return [root, root, root];
        }
        const discriminant = q * q / 4 + p * p * p / 27;
        const pError = tripleTolerance * (Math.abs(b) + a * a / 3);
        const qError = tripleTolerance * (Math.abs(2 * a * a * a / 27) + Math.abs(a * b / 3) + Math.abs(c));
        const tolerance = EPS * (q * q / 4 + Math.abs(p * p * p / 27)) +
            Math.abs(q) * qError / 2 + qError * qError / 4 + p * p * pError / 9;
        let candidates;
        if (discriminant > tolerance) {
            const sqrt = Math.sqrt(discriminant);
            const u = Math.cbrt(-q / 2 + (q < 0 ? sqrt : -sqrt));
            const v = u === 0 ? 0 : -p / (3 * u);
            const sum = u * v < 0 ? -q / (u * u - u * v + v * v) : u + v;
            candidates = [sum - a / 3];
        } else if (discriminant < -tolerance) {
            const radius = 2 * Math.sqrt(-p / 3);
            const theta = Math.acos(Math.max(-1, Math.min(1, (3 * q / (2 * p)) * Math.sqrt(-3 / p)))) / 3;
            candidates = [0, 1, 2].map(k => radius * Math.cos(theta - 2 * Math.PI * k / 3) - a / 3);
        } else {
            const u = -Math.sign(q) * Math.sqrt(Math.max(0, -p / 3));
            const isolated = 2 * u - a / 3;
            const repeated = -u - a / 3;
            if (Math.abs(isolated - repeated) < 0.05 * Math.max(Math.abs(isolated), Math.abs(repeated))) {
                return sortRoots([checked(isolated * rootScale), checked(repeated * rootScale), checked(repeated * rootScale)]);
            }
            candidates = [isolated];
        }
        let root = candidates.reduce((best, value) => Math.abs(value) > Math.abs(best) ? value : best);
        for (let i = 0; i < 4; i++) {
            const f = ((root + a) * root + b) * root + c;
            const slope = (3 * root + 2 * a) * root + b;
            if (Math.abs(slope) <= EPS * (3 * root * root + Math.abs(2 * a * root) + Math.abs(b))) break;
            const next = root - f / slope;
            if (!Number.isFinite(next)) break;
            root = next;
        }
        if (root === 0) fail('Đa thức vượt phạm vi biểu diễn số.');
        // Deflate using the product of roots; subtracting the large root loses small roots.
        const constant = -c / root;
        const linear = Math.abs(root) > Math.abs(a) / 2 ? (constant - b) / root : a + root;
        const remaining = polynomial([1, linear, constant]).map(value => typeof value === 'number' ?
            checked(value * rootScale) : { re: checked(value.re * rootScale), im: checked(value.im * rootScale) });
        return sortRoots(remaining.concat(checked(root * rootScale)));
    }

    function inequality(coefficients, relation) {
        if (!['>', '<', '>=', '<='].includes(relation)) fail('Dấu bất phương trình không hợp lệ.');
        const values = polynomialInput(coefficients);
        const positive = relation[0] === '>';
        const closed = relation.length === 2;
        if (values.length === 1) {
            const all = positive ? (closed ? values[0] >= 0 : values[0] > 0) :
                (closed ? values[0] <= 0 : values[0] < 0);
            return { intervals: all ? [{ lower: -Infinity, upper: Infinity, lowerClosed: false, upperClosed: false }] : [],
                roots: [], all, none: !all };
        }
        const real = polynomial(values).filter(root => typeof root === 'number').sort((a, b) => a - b);
        const groups = [];
        real.forEach(root => {
            const last = groups[groups.length - 1];
            if (last && Math.abs(root - last.root) <= EPS * Math.max(Math.abs(root), Math.abs(last.root), Number.MIN_VALUE)) {
                last.count++;
            } else groups.push({ root, count: 1 });
        });
        const intervals = [];
        let sign = Math.sign(values[0]);
        const signs = Array(groups.length + 1);
        signs[groups.length] = sign;
        for (let i = groups.length - 1; i >= 0; i--) {
            if (groups[i].count % 2) sign = -sign;
            signs[i] = sign;
        }
        for (let i = 0; i <= groups.length; i++) {
            if ((signs[i] > 0) === positive) {
                intervals.push({ lower: i ? groups[i - 1].root : -Infinity,
                    upper: i < groups.length ? groups[i].root : Infinity,
                    lowerClosed: closed && i > 0, upperClosed: closed && i < groups.length });
            }
        }
        if (closed) {
            groups.forEach(({ root }) => {
                if (!intervals.some(interval => root >= interval.lower && root <= interval.upper)) {
                    intervals.push({ lower: root, upper: root, lowerClosed: true, upperClosed: true });
                }
            });
        }
        intervals.sort((left, right) => left.lower - right.lower);
        const merged = [];
        intervals.forEach(interval => {
            const last = merged[merged.length - 1];
            if (last && last.upper === interval.lower && (last.upperClosed || interval.lowerClosed)) {
                last.upper = interval.upper;
                last.upperClosed = interval.upperClosed;
            } else merged.push(interval);
        });
        return { intervals: merged, roots: groups.map(group => group.root),
            all: merged.length === 1 && merged[0].lower === -Infinity && merged[0].upper === Infinity,
            none: merged.length === 0 };
    }

    // For a:b = c:d, unknown 'c' receives d as the third argument.
    function ratio(a, b, c, unknown) {
        [a, b, c].forEach(value => finite(value));
        if (unknown === 'c') {
            if (b === 0) fail('Mẫu số của tỉ lệ bằng 0.');
            return checked(a / b * c);
        }
        if (unknown === 'd') {
            if (a === 0) fail('Mẫu số của tỉ lệ bằng 0.');
            return checked(b / a * c);
        }
        fail('Số hạng chưa biết của tỉ lệ phải là c hoặc d.');
    }

    function determinant(A) {
        if (A.length !== A[0].length) fail('Phép toán cần ma trận vuông.');
        const rows = A.map(row => row.slice());
        const scales = rows.map(row => Math.max(...row.map(Math.abs)));
        let result = 1;
        for (let column = 0; column < rows.length; column++) {
            let pivot = column;
            for (let i = column + 1; i < rows.length; i++) {
                if ((scales[i] ? Math.abs(rows[i][column]) / scales[i] : 0) >
                    (scales[pivot] ? Math.abs(rows[pivot][column]) / scales[pivot] : 0)) pivot = i;
            }
            if (rows[pivot][column] === 0) return 0;
            if (pivot !== column) {
                [rows[pivot], rows[column]] = [rows[column], rows[pivot]];
                [scales[pivot], scales[column]] = [scales[column], scales[pivot]];
                result = -result;
            }
            result = checked(result * rows[column][column]);
            for (let i = column + 1; i < rows.length; i++) {
                const factor = rows[i][column] / rows[column][column];
                for (let j = column + 1; j < rows.length; j++) rows[i][j] = checked(rows[i][j] - factor * rows[column][j]);
            }
        }
        return result;
    }

    function matrix(operation, A, B) {
        A = matrixInput(A);
        switch (operation) {
        case 'transpose': return A[0].map((_, j) => A.map(row => row[j]));
        case 'determinant': return determinant(A);
        case 'abs': return A.map(row => row.map(Math.abs));
        case 'scale':
            finite(B, 'Hệ số nhân');
            return A.map(row => row.map(value => checked(value * B)));
        case 'inverse': {
            if (A.length !== A[0].length) fail('Phép toán cần ma trận vuông.');
            const columns = A.map((_, j) => {
                const answer = linearSystem(A, A.map((__, i) => i === j ? 1 : 0));
                if (answer.kind !== 'unique') fail('Ma trận suy biến, không có nghịch đảo.');
                return answer.solution;
            });
            return A.map((_, i) => columns.map(column => column[i]));
        }
        case 'square': case 'cube':
            if (A.length !== A[0].length) fail('Phép toán cần ma trận vuông.');
            return operation === 'square' ? matrix('multiply', A, A) : matrix('multiply', matrix('multiply', A, A), A);
        case 'add': case 'subtract': case 'multiply':
            B = matrixInput(B);
            if (operation === 'multiply') {
                if (A[0].length !== B.length) fail('Kích thước ma trận không phù hợp.');
                return A.map(row => B[0].map((_, j) => checked(row.reduce((sum, value, k) => sum + value * B[k][j], 0))));
            }
            if (A.length !== B.length || A[0].length !== B[0].length) fail('Kích thước ma trận không phù hợp.');
            return A.map((row, i) => row.map((value, j) => checked(operation === 'add' ? value + B[i][j] : value - B[i][j])));
        default: fail('Phép toán ma trận không hợp lệ.');
        }
    }

    function vectorInput(a) {
        if (!Array.isArray(a) || ![2, 3].includes(a.length)) fail('Vectơ phải có 2 hoặc 3 chiều.');
        return a.map(value => finite(value, 'Thành phần vectơ'));
    }

    function angleFactor(angleMode) {
        if (angleMode === 'DEG') return 180 / Math.PI;
        if (angleMode === 'RAD') return 1;
        if (angleMode === 'GRA') return 200 / Math.PI;
        fail('Chế độ góc không hợp lệ.');
    }

    function vector(operation, a, b, angleMode = 'DEG') {
        a = vectorInput(a);
        if (operation === 'magnitude' || operation === 'abs') return checked(Math.hypot(...a));
        if (operation === 'scale') {
            finite(b, 'Hệ số nhân');
            return a.map(value => checked(value * b));
        }
        if (!['add', 'subtract', 'dot', 'cross', 'angle'].includes(operation)) fail('Phép toán vectơ không hợp lệ.');
        b = vectorInput(b);
        if (a.length !== b.length) fail('Hai vectơ phải có cùng số chiều.');
        if (operation === 'add' || operation === 'subtract') {
            return a.map((value, i) => checked(operation === 'add' ? value + b[i] : value - b[i]));
        }
        if (operation === 'dot') return checked(a.reduce((sum, value, i) => sum + value * b[i], 0));
        if (operation === 'cross') {
            if (a.length !== 3) fail('Tích có hướng cần hai vectơ 3 chiều.');
            return [checked(a[1] * b[2] - a[2] * b[1]), checked(a[2] * b[0] - a[0] * b[2]),
                checked(a[0] * b[1] - a[1] * b[0])];
        }
        const scaleA = Math.max(...a.map(Math.abs));
        const scaleB = Math.max(...b.map(Math.abs));
        if (scaleA === 0 || scaleB === 0) fail('Góc của vectơ 0 không xác định.');
        const ua = a.map(value => value / scaleA);
        const ub = b.map(value => value / scaleB);
        const cosine = ua.reduce((sum, value, i) => sum + value * ub[i], 0) / (Math.hypot(...ua) * Math.hypot(...ub));
        return Math.acos(Math.max(-1, Math.min(1, cosine))) * angleFactor(
            typeof angleMode === 'object' && angleMode !== null ? (angleMode.angleMode || 'DEG') : angleMode);
    }

    function base(expression, from, to) {
        if (!Object.prototype.hasOwnProperty.call(BASES, from) || !Object.prototype.hasOwnProperty.call(BASES, to)) {
            fail('Cơ số không hợp lệ.');
        }
        if (typeof expression !== 'string' || !expression.trim() || expression.length > 2048) fail('Biểu thức trong cơ số đã chọn không hợp lệ.');
        const width = from === 'BIN' ? 16 : 32;
        const minimum = -(1n << BigInt(width - 1));
        const maximum = (1n << BigInt(width - 1)) - 1n;
        const tokens = expression.match(/[A-Za-z0-9]+|[()+\-*/~&|^]|\S/g) || [];
        if (tokens.length > 512) fail('Biểu thức trong cơ số đã chọn quá dài.');
        let position = 0;
        let depth = 0;
        const precedence = { or: 1, '|': 1, xor: 2, xnor: 2, '^': 2, and: 3, '&': 3, '+': 4, '-': 4, '*': 5, '/': 5 };
        function inRange(value) {
            if (value < minimum || value > maximum) fail('Kết quả số nguyên vượt phạm vi số có dấu ' + width + ' bit.');
            return value;
        }
        function literal(token) {
            let radix = BASES[from];
            let text = token;
            const prefixes = { d: 10, h: 16, b: 2, o: 8 };
            const prefix = text[0];
            const rest = text.slice(1);
            const valid = { 10: /^[0-9]+$/, 16: /^[0-9a-f]+$/i, 2: /^[01]+$/, 8: /^[0-7]+$/ };
            if (prefixes[prefix] && valid[prefixes[prefix]].test(rest)) {
                radix = prefixes[prefix];
                text = rest;
            }
            if (!valid[radix].test(text)) fail('Chữ số hoặc ký hiệu không hợp lệ trong cơ số ' + radix);
            let value = 0n;
            for (const digit of text.toUpperCase()) {
                value = value * BigInt(radix) + BigInt(parseInt(digit, 16));
                if (value > (1n << BigInt(width)) - 1n) fail('Số nguyên nhập vào vượt phạm vi hỗ trợ.');
            }
            if (radix !== 10 && value > maximum) value = BigInt.asIntN(width, value);
            if (radix === 10 && value > maximum + 1n) fail('Số nguyên nhập vào vượt phạm vi hỗ trợ.');
            return value;
        }
        function unary() {
            if (++depth > 64) fail('Biểu thức trong cơ số đã chọn lồng quá sâu.');
            const token = tokens[position++];
            if (token === undefined) fail('Biểu thức trong cơ số đã chọn chưa đầy đủ.');
            const lower = token.toLowerCase();
            let value;
            if (['+', '-', '~', 'not', 'neg'].includes(lower)) {
                value = unary();
                if (lower === '-' || lower === 'neg') value = inRange(-value);
                else if (lower === '~' || lower === 'not') value = BigInt.asIntN(width, ~inRange(value));
                else value = inRange(value);
            } else if (token === '(') {
                value = parse(1);
                if (tokens[position++] !== ')') fail('Thiếu dấu ngoặc đóng “)”.');
            } else value = literal(token);
            depth--;
            return value;
        }
        function parse(level) {
            let left = unary();
            while (position < tokens.length) {
                const operation = tokens[position].toLowerCase();
                const priority = Object.prototype.hasOwnProperty.call(precedence, operation) ? precedence[operation] : 0;
                if (!priority || priority < level) break;
                position++;
                const right = inRange(parse(priority + 1));
                left = inRange(left);
                switch (operation) {
                case '+': left += right; break;
                case '-': left -= right; break;
                case '*': left *= right; break;
                case '/': if (right === 0n) fail('Không thể chia cho 0.'); left /= right; break;
                case 'and': case '&': left &= right; break;
                case 'or': case '|': left |= right; break;
                case 'xor': case '^': left ^= right; break;
                case 'xnor': left = BigInt.asIntN(width, ~(left ^ right)); break;
                }
                left = inRange(left);
            }
            return left;
        }
        const result = inRange(parse(1));
        if (position !== tokens.length) fail('Biểu thức trong cơ số đã chọn không hợp lệ.');
        const targetWidth = to === 'BIN' ? 16 : 32;
        if (result < -(1n << BigInt(targetWidth - 1)) || result > (1n << BigInt(targetWidth - 1)) - 1n) {
            fail('Không thể biểu diễn kết quả trong cơ số đích.');
        }
        if (to === 'DEC') return result.toString();
        return (result < 0 ? BigInt.asUintN(targetWidth, result) : result).toString(BASES[to]).toUpperCase();
    }

    function moments(rows, key, n) {
        const origin = rows[0][key];
        let offset = 0;
        let count = 0;
        let sum = 0;
        let sum2 = 0;
        let sum3 = 0;
        let sum4 = 0;
        let min = Infinity;
        let max = -Infinity;
        rows.forEach(row => {
            const x = row[key];
            const weight = row.freq;
            const total = count + weight;
            const delta = (x - origin) - offset;
            offset += delta * (weight / total);
            count = total;
            sum += weight * x;
            sum2 += weight * x * x;
            sum3 += weight * x * x * x;
            sum4 += weight * x * x * x * x;
            min = Math.min(min, x);
            max = Math.max(max, x);
        });
        // Keep the small mean offset separate: origin + offset can round away its low bits.
        const m2 = rows.reduce((total, row) => {
            const delta = (row[key] - origin) - offset;
            return total + row.freq * delta * delta;
        }, 0);
        const mean = origin + offset;
        [mean, offset, m2, sum, sum2, sum3, sum4].forEach(checked);
        return { mean, origin, offset, populationSD: Math.sqrt(Math.max(0, m2 / n)),
            sampleSD: n > 1 ? Math.sqrt(Math.max(0, m2 / (n - 1))) : null, sum, sum2, sum3, sum4, min, max };
    }

    function sumParts(a, b) {
        const sum = a + b;
        const virtual = sum - a;
        return [sum, (a - (sum - virtual)) + (b - virtual)];
    }

    function centeredPrediction(value, source, target, transform) {
        const [delta, deltaError] = sumParts(value, -source.origin);
        const [centered, centeredError] = sumParts(delta, -source.offset);
        // Retain both subtraction residuals and low mean bits through opposite-sign cancellation.
        const terms = [target.origin, target.offset, transform(centered),
            transform(centeredError), transform(deltaError)];
        let sum = 0;
        let correction = 0;
        terms.forEach(term => {
            const [next, error] = sumParts(sum, term);
            sum = next;
            correction += error;
        });
        return sum + correction;
    }

    function statistics(rows, type = '1VAR') {
        const types = ['1VAR', 'LINEAR', 'QUADRATIC', 'LOG', 'EXP', 'ABX', 'POWER', 'INVERSE'];
        if (!types.includes(type)) fail('Kiểu thống kê không hợp lệ.');
        if (!Array.isArray(rows) || !rows.length || rows.length > 10000) fail('Thống kê cần từ 1 đến 10000 dòng dữ liệu.');
        rows = rows.map(row => {
            if (!row || typeof row !== 'object') fail('Dòng dữ liệu thống kê không hợp lệ.');
            const freq = row.freq === undefined ? 1 : finite(row.freq, 'Tần số');
            if (!Number.isInteger(freq) || freq < 0 || freq > 1e9) fail('Tần số phải là số nguyên không âm, tối đa 10⁹.');
            const x = finite(row.x, 'x');
            const y = type === '1VAR' ? undefined : finite(row.y, 'y');
            return { x, y, freq };
        }).filter(row => row.freq > 0);
        const n = rows.reduce((sum, row) => sum + row.freq, 0);
        if (!n || n > 1e9) fail('Tổng tần số phải từ 1 đến 10⁹.');
        const x = moments(rows, 'x', n);
        const result = { n, meanX: x.mean, populationSDX: x.populationSD, sampleSDX: x.sampleSD,
            sumX: x.sum, sumX2: x.sum2, sumX3: x.sum3, sumX4: x.sum4, minX: x.min, maxX: x.max };
        if (type === '1VAR') return result;
        const y = moments(rows, 'y', n);
        Object.assign(result, { meanY: y.mean, populationSDY: y.populationSD, sampleSDY: y.sampleSD,
            sumY: y.sum, sumY2: y.sum2, sumY3: y.sum3, sumY4: y.sum4, minY: y.min, maxY: y.max,
            sumXY: checked(rows.reduce((sum, row) => sum + row.freq * row.x * row.y, 0)),
            sumX2Y: checked(rows.reduce((sum, row) => sum + row.freq * row.x * row.x * row.y, 0)) });
        if (n < (type === 'QUADRATIC' ? 3 : 2)) fail('Không đủ dữ liệu để tính hồi quy.');
        if (type === 'QUADRATIC') {
            const spread = Math.max(...rows.map(row => Math.abs((row.x - x.origin) - x.offset)));
            if (!spread) fail('Không đủ dữ liệu độc lập để tính hồi quy.');
            const normal = Array.from({ length: 3 }, () => [0, 0, 0]);
            const rhs = [0, 0, 0];
            rows.forEach(row => {
                const t = ((row.x - x.origin) - x.offset) / spread;
                const powers = [1, t, t * t];
                for (let i = 0; i < 3; i++) {
                    rhs[i] += row.freq * powers[i] * (row.y - y.origin);
                    for (let j = 0; j < 3; j++) normal[i][j] += row.freq * powers[i] * powers[j];
                }
            });
            const fit = linearSystem(normal, rhs);
            if (fit.kind !== 'unique') fail('Không đủ dữ liệu độc lập để tính hồi quy.');
            const [alpha, beta, gamma] = fit.solution;
            const c = checked(gamma / spread / spread);
            const b = checked(beta / spread - 2 * c * x.mean);
            const a = checked(y.origin + alpha - beta * x.mean / spread + c * x.mean * x.mean);
            result.regression = { a, b, c,
                estimateY(value) {
                    const t = ((finite(value, 'x') - x.origin) - x.offset) / spread;
                    return checked(y.origin + ((gamma * t + beta) * t + alpha));
                },
                estimateX(value) {
                    return polynomial([gamma, beta, alpha - (finite(value, 'y') - y.origin)])
                        .filter(root => typeof root === 'number').map(root => checked(x.origin + (root * spread + x.offset)));
                } };
            return result;
        }
        const transformed = rows.map(row => {
            let u = row.x;
            let v = row.y;
            if (type === 'LOG' || type === 'POWER') {
                if (u <= 0) fail('Hồi quy logarit cần x dương.');
                u = Math.log(u);
            }
            if (type === 'INVERSE') {
                if (u === 0) fail('Hồi quy nghịch đảo cần x khác 0.');
                u = checked(1 / u);
            }
            if (['EXP', 'ABX', 'POWER'].includes(type)) {
                if (v <= 0) fail('Hồi quy hàm mũ cần y dương.');
                v = Math.log(v);
            }
            return { x: u, y: v, freq: row.freq };
        });
        const u = moments(transformed, 'x', n);
        const v = moments(transformed, 'y', n);
        let suu = 0;
        let svv = 0;
        let suv = 0;
        transformed.forEach(row => {
            const du = (row.x - u.origin) - u.offset;
            const dv = (row.y - v.origin) - v.offset;
            suu += row.freq * du * du;
            svv += row.freq * dv * dv;
            suv += row.freq * du * dv;
        });
        [suu, svv, suv].forEach(checked);
        if (suu === 0) fail('Không đủ dữ liệu độc lập để tính hồi quy.');
        const slope = checked(suv / suu);
        const intercept = checked((v.origin - slope * u.origin) + (v.offset - slope * u.offset));
        const exponential = ['EXP', 'ABX', 'POWER'].includes(type);
        const a = exponential ? checked(Math.exp(intercept)) : intercept;
        const b = type === 'ABX' ? checked(Math.exp(slope)) : slope;
        const r = svv === 0 ? null : Math.max(-1, Math.min(1, (suv / Math.sqrt(suu)) / Math.sqrt(svv)));
        result.regression = { a, b, r,
            estimateY(value) {
                value = finite(value, 'x');
                if (type === 'LOG' || type === 'POWER') {
                    if (value <= 0) fail('Ước lượng cần x dương.');
                    value = Math.log(value);
                }
                if (type === 'INVERSE') {
                    if (value === 0) fail('Ước lượng cần x khác 0.');
                    value = checked(1 / value);
                }
                const fitted = centeredPrediction(value, u, v, delta => slope * delta);
                return checked(exponential ? Math.exp(fitted) : fitted);
            },
            estimateX(value) {
                value = finite(value, 'y');
                if (slope === 0) fail('Ước lượng ngược không có nghiệm duy nhất.');
                if (exponential) {
                    if (value <= 0) fail('Ước lượng cần y dương.');
                    value = Math.log(value);
                }
                const fitted = centeredPrediction(value, v, u, delta => delta / slope);
                if (type === 'INVERSE') {
                    if (fitted === 0) fail('Ước lượng ngược không có nghiệm hữu hạn.');
                    return checked(1 / fitted);
                }
                return checked(type === 'LOG' || type === 'POWER' ? Math.exp(fitted) : fitted);
            } };
        return result;
    }

    function statEstimate(summary, axis, value) {
        if (!summary || !summary.regression) fail('Cần kết quả tổng hợp hồi quy.');
        if (axis === 'x' || axis === 'X') return summary.regression.estimateX(value);
        if (axis === 'y' || axis === 'Y') return summary.regression.estimateY(value);
        fail('Trục ước lượng phải là x hoặc y.');
    }

    function table(f, g, start, end, step, options = {}) {
        if (!options || typeof options !== 'object' || Array.isArray(options)) fail('Tùy chọn bảng hàm không hợp lệ.');
        if (typeof f !== 'string' || !f.trim() || (g !== null && g !== undefined && (typeof g !== 'string' || !g.trim()))) {
            fail('Hàm trong bảng phải là biểu thức không rỗng.');
        }
        [start, end, step].forEach(value => finite(value));
        if (step === 0 || (end > start && step < 0) || (end < start && step > 0)) fail('Bước bảng phải khác 0 và đúng hướng.');
        const double = g !== null && g !== undefined;
        const distance = checked((end - start) / step);
        const count = Math.floor(distance + EPS * Math.max(1, Math.abs(distance))) + 1;
        if (count > (double ? 20 : 30)) fail('Bảng vượt giới hạn ' + (double ? 20 : 30) + ' dòng.');
        return Array.from({ length: count }, (_, index) => {
            const x = checked(start + index * step);
            if (index > 0 && x === start + (index - 1) * step) fail('Bước bảng quá nhỏ.');
            const evaluationOptions = Object.assign({}, options, {
                variables: Object.assign({}, options.variables, { X: x, x })
            });
            const row = { x, f: finite(evaluate(f, evaluationOptions), 'f(x)') };
            if (double) row.g = finite(evaluate(g, evaluationOptions), 'g(x)');
            return row;
        });
    }

    function logGamma(z) {
        const coefficients = [676.5203681218851, -1259.1392167224028, 771.3234287776531,
            -176.6150291621406, 12.507343278686905, -0.13857109526572012,
            9.984369578019572e-6, 1.5056327351493116e-7];
        if (z < 0.5) return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
        z--;
        let sum = 0.9999999999998099;
        coefficients.forEach((value, i) => { sum += value / (z + i + 1); });
        const t = z + 7.5;
        return 0.9189385332046727 + (z + 0.5) * Math.log(t) - t + Math.log(sum);
    }

    function probabilityResult(value) {
        if (!Number.isFinite(value)) fail('Phép tính xác suất không thành công.');
        return Math.max(0, Math.min(1, value));
    }

    // Return both tails to avoid cancellation in small tail probabilities.
    function gammaTails(a, x) {
        if (x === 0) return { p: 0, q: 1 };
        const logScale = a * Math.log(x) - x - logGamma(a);
        if (x < a + 1) {
            let term = 1 / a;
            let sum = term;
            for (let i = 1; i <= 10000; i++) {
                term *= x / (a + i);
                sum += term;
                if (Math.abs(term) <= Math.abs(sum) * 4 * Number.EPSILON) {
                    const p = probabilityResult(sum * Math.exp(logScale));
                    return { p, q: 1 - p };
                }
            }
        } else {
            const tiny = 1e-300;
            let b = x + 1 - a;
            let c = 1 / tiny;
            let d = 1 / b;
            let h = d;
            for (let i = 1; i <= 10000; i++) {
                const an = -i * (i - a);
                b += 2;
                d = an * d + b;
                if (Math.abs(d) < tiny) d = tiny;
                c = b + an / c;
                if (Math.abs(c) < tiny) c = tiny;
                d = 1 / d;
                const delta = d * c;
                h *= delta;
                if (Math.abs(delta - 1) <= 4 * Number.EPSILON) {
                    const q = probabilityResult(Math.exp(logScale) * h);
                    return { p: 1 - q, q };
                }
            }
        }
        fail('Phép tính xác suất chưa hội tụ.');
    }

    function normalTails(z) {
        if (z === Infinity) return { p: 1, q: 0 };
        if (z === -Infinity) return { p: 0, q: 1 };
        if (Math.abs(z) > 40) return z > 0 ? { p: 1, q: 0 } : { p: 0, q: 1 };
        const tails = gammaTails(0.5, z * z / 2);
        if (z >= 0) return { p: 0.5 + tails.p / 2, q: tails.q / 2 };
        return { p: tails.q / 2, q: 0.5 + tails.p / 2 };
    }

    function inverseNormal(p) {
        if (p === 0) return -Infinity;
        if (p === 1) return Infinity;
        const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687,
            138.357751867269, -30.66479806614716, 2.506628277459239];
        const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
        const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838,
            -2.549732539343734, 4.374664141464968, 2.938163982698783];
        const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
        function horner(coefficients, x) {
            return coefficients.reduce((value, coefficient) => value * x + coefficient, 0);
        }
        let z;
        if (p < 0.02425 || p > 0.97575) {
            const q = Math.sqrt(-2 * (p < 0.5 ? Math.log(p) : Math.log1p(-p)));
            z = horner(c, q) / (horner(d, q) * q + 1);
            if (p > 0.5) z = -z;
        } else {
            const q = p - 0.5;
            const r = q * q;
            z = horner(a, r) * q / (horner(b, r) * r + 1);
        }
        for (let i = 0; i < 3; i++) {
            const tails = normalTails(z);
            const error = p < 0.5 ? tails.p - p : (1 - p) - tails.q;
            const density = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
            if (density === 0) break;
            z -= error / density;
        }
        return z;
    }

    function betaFraction(a, b, x) {
        const tiny = 1e-300;
        let c = 1;
        let d = 1 - (a + b) * x / (a + 1);
        if (Math.abs(d) < tiny) d = tiny;
        d = 1 / d;
        let h = d;
        for (let m = 1; m <= 10000; m++) {
            const m2 = 2 * m;
            let aa = m * (b - m) * x / ((a + m2 - 1) * (a + m2));
            d = 1 + aa * d;
            if (Math.abs(d) < tiny) d = tiny;
            c = 1 + aa / c;
            if (Math.abs(c) < tiny) c = tiny;
            d = 1 / d;
            h *= d * c;
            aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1));
            d = 1 + aa * d;
            if (Math.abs(d) < tiny) d = tiny;
            c = 1 + aa / c;
            if (Math.abs(c) < tiny) c = tiny;
            d = 1 / d;
            const delta = d * c;
            h *= delta;
            if (Math.abs(delta - 1) <= 4 * Number.EPSILON) return h;
        }
        fail('Phép tính xác suất chưa hội tụ.');
    }

    function betaSurvival(x, a, b) {
        if (x === 0) return 1;
        if (x === 1) return 0;
        const factor = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x));
        return probabilityResult(x < (a + 1) / (a + b + 2) ?
            1 - factor * betaFraction(a, b, x) / a : factor * betaFraction(b, a, 1 - x) / b);
    }

    function distribution(type, params) {
        if (!params || typeof params !== 'object') fail('Cần các tham số phân phối.');
        if (['NORMAL_PD', 'NORMAL_CD', 'INVERSE_NORMAL'].includes(type)) {
            const mean = params.mean === undefined ? 0 : finite(params.mean, 'Trung bình');
            const sd = params.sd === undefined ? 1 : finite(params.sd, 'Độ lệch chuẩn');
            if (sd <= 0) fail('Độ lệch chuẩn phải dương.');
            if (type === 'INVERSE_NORMAL') {
                const p = finite(params.probability, 'Xác suất');
                if (p < 0 || p > 1) fail('Xác suất phải nằm trong khoảng từ 0 đến 1.');
                const z = inverseNormal(p);
                return Number.isFinite(z) ? checked(mean + sd * z) : z;
            }
            if (type === 'NORMAL_PD') {
                const z = (finite(params.x, 'x') - mean) / sd;
                return checked((Math.exp(-z * z / 2) / sd) / Math.sqrt(2 * Math.PI));
            }
            const lower = params.lower;
            const upper = params.upper;
            if (typeof lower !== 'number' || Number.isNaN(lower) || typeof upper !== 'number' ||
                Number.isNaN(upper) || lower > upper) fail('Cận phân phối chuẩn không hợp lệ: cận dưới phải nhỏ hơn hoặc bằng cận trên.');
            if (lower === upper) return 0;
            const zlo = (lower - mean) / sd;
            const zhi = (upper - mean) / sd;
            const width = Number.isFinite(upper - lower) ? (upper - lower) / sd : zhi - zlo;
            if (Number.isFinite(width) && width * Math.max(1, Math.abs(zlo), Math.abs(zhi)) <= 0.5) {
                // Integrate narrow intervals directly, where even tail subtraction loses digits.
                const nodes = [0.1834346424956498, 0.5255324099163290, 0.7966664774136267, 0.9602898564975363];
                const weights = [0.3626837833783620, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
                const middle = zlo + width / 2;
                let mass = 0;
                for (let i = 0; i < nodes.length; i++) {
                    const delta = width / 2 * nodes[i];
                    mass += weights[i] * (Math.exp(-((middle - delta) ** 2) / 2) +
                        Math.exp(-((middle + delta) ** 2) / 2));
                }
                return probabilityResult(width * (mass / (2 * Math.sqrt(2 * Math.PI))));
            }
            const lo = normalTails(zlo);
            const hi = normalTails(zhi);
            return probabilityResult(lower >= mean ? lo.q - hi.q : hi.p - lo.p);
        }
        if (type === 'BINOMIAL_PD' || type === 'BINOMIAL_CD') {
            const n = finite(params.trials, 'Số lần thử');
            const p = finite(params.probability, 'Xác suất');
            const x = finite(params.x, 'x');
            if (!Number.isInteger(n) || n < 0 || n > 1e6 || p < 0 || p > 1) fail('Tham số nhị thức không hợp lệ: số lần thử phải là số nguyên từ 0 đến 10⁶ và 0 ≤ p ≤ 1.');
            if (type === 'BINOMIAL_PD' && !Number.isInteger(x)) fail('x trong phân phối nhị thức phải là số nguyên.');
            const k = Math.floor(x);
            if (k < 0) return 0;
            if (type === 'BINOMIAL_CD' && k >= n) return 1;
            if (k > n) return 0;
            if (p === 0) return type === 'BINOMIAL_CD' || k === 0 ? 1 : 0;
            if (p === 1) return k === n ? 1 : 0;
            if (type === 'BINOMIAL_PD') {
                return probabilityResult(Math.exp(logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1) +
                    k * Math.log(p) + (n - k) * Math.log1p(-p)));
            }
            return betaSurvival(p, k + 1, n - k);
        }
        if (type === 'POISSON_PD' || type === 'POISSON_CD') {
            const mean = finite(params.mean, 'Trung bình');
            const x = finite(params.x, 'x');
            if (mean < 0 || mean > 1e6) fail('Trung bình Poisson phải nằm trong khoảng từ 0 đến 10⁶.');
            if (type === 'POISSON_PD' && !Number.isInteger(x)) fail('x trong phân phối Poisson phải là số nguyên.');
            const k = Math.floor(x);
            if (k < 0) return 0;
            if (mean === 0) return type === 'POISSON_CD' || k === 0 ? 1 : 0;
            if (k > 1e7) {
                if (type === 'POISSON_CD') return 1;
                return 0;
            }
            if (type === 'POISSON_PD') return probabilityResult(Math.exp(k * Math.log(mean) - mean - logGamma(k + 1)));
            return gammaTails(k + 1, mean).q;
        }
        fail('Kiểu phân phối không hợp lệ.');
    }

    function verify(left, right, relation, options = {}) {
        if (!options || typeof options !== 'object' || Array.isArray(options)) fail('Tùy chọn kiểm chứng không hợp lệ.');
        const a = typeof left === 'string' ? evaluate(left, options) : left;
        const b = typeof right === 'string' ? evaluate(right, options) : right;
        const complexA = typeof a === 'object' && a !== null;
        const complexB = typeof b === 'object' && b !== null;
        const ar = finite(complexA ? a.re : a);
        const ai = complexA ? finite(a.im) : 0;
        const br = finite(complexB ? b.re : b);
        const bi = complexB ? finite(b.im) : 0;
        const tolerance = options.tolerance === undefined ? 1e-10 : finite(options.tolerance, 'Sai số cho phép');
        if (tolerance < 0) fail('Sai số cho phép phải không âm.');
        const equal = Math.abs(ar - br) <= tolerance * Math.max(1, Math.abs(ar), Math.abs(br)) &&
            Math.abs(ai - bi) <= tolerance * Math.max(1, Math.abs(ai), Math.abs(bi));
        if (['=', '==', '==='].includes(relation)) return equal;
        if (['!=', '!==', '≠'].includes(relation)) return !equal;
        if (ai !== 0 || bi !== 0) fail('Không thể so sánh thứ tự các số phức.');
        if (relation === '>') return ar > br && !equal;
        if (relation === '<') return ar < br && !equal;
        if (relation === '>=' || relation === '≥') return ar > br || equal;
        if (relation === '<=' || relation === '≤') return ar < br || equal;
        fail('Dấu so sánh kiểm chứng không hợp lệ.');
    }

    function coordinate(kind, a, b, angleMode = 'DEG') {
        [a, b].forEach(value => finite(value));
        const factor = angleFactor(angleMode);
        if (kind === 'pol') return { x: checked(Math.hypot(a, b)), y: checked(Math.atan2(b, a) * factor) };
        if (kind === 'rec') {
            return { x: checked(a * Math.cos(b / factor)), y: checked(a * Math.sin(b / factor)) };
        }
        fail('Phép chuyển đổi tọa độ phải là pol hoặc rec.');
    }

    global.CalculatorModes = {
        linearSystem, polynomial, inequality, ratio, matrix, vector, base,
        statistics, statEstimate, table, distribution, verify, coordinate
    };
})(typeof window !== 'undefined' ? window : globalThis);
