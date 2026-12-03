(function () {
  'use strict';

  const fail = message => { throw new window.ScientificCalculator.CalculationError(message); };
  function finite(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) fail('Cần một số thực hữu hạn.');
    return value === 0 ? 0 : value;
  }
  function integer(value, minimum, maximum) {
    finite(value);
    if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
      fail(`Cần số nguyên từ ${minimum} đến ${maximum}.`);
    }
    return value;
  }
  function options(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) fail('Tùy chọn không hợp lệ.');
    return value;
  }

  // CODATA 2014 central values, not a bit-exact emulation of the calculator ROM.
  // https://physics.nist.gov/cuu/Constants/ArchiveASCII/allascii_2014.txt
  // Code order: https://support.casio.com/global/vi/calc/manual/fx-570VNPLUS_vi/function_calculations/scientific_constants.html
  const constants = [
    ['mp', 'Khối lượng proton', 1.672621898e-27, 'kg'],
    ['mn', 'Khối lượng neutron', 1.674927471e-27, 'kg'],
    ['me', 'Khối lượng electron', 9.10938356e-31, 'kg'],
    ['mμ', 'Khối lượng muon', 1.883531594e-28, 'kg'],
    ['a0', 'Bán kính Bohr', 5.2917721067e-11, 'm'],
    ['h', 'Hằng số Planck', 6.626070040e-34, 'J·s'],
    ['μN', 'Magneton hạt nhân', 5.050783699e-27, 'J/T'],
    ['μB', 'Magneton Bohr', 9.274009994e-24, 'J/T'],
    ['ℏ', 'Hằng số Planck rút gọn', 1.054571800e-34, 'J·s'],
    ['α', 'Hằng số cấu trúc tinh tế', 7.2973525664e-3, '1'],
    ['re', 'Bán kính electron cổ điển', 2.8179403227e-15, 'm'],
    ['λC', 'Bước sóng Compton của electron', 2.4263102367e-12, 'm'],
    ['γp', 'Tỉ số hồi chuyển từ proton', 2.675221900e8, 'rad/(s·T)'],
    ['λCp', 'Bước sóng Compton của proton', 1.32140985396e-15, 'm'],
    ['λCn', 'Bước sóng Compton của neutron', 1.31959090481e-15, 'm'],
    ['R∞', 'Hằng số Rydberg', 10973731.568508, 'm⁻¹'],
    ['u', 'Đơn vị khối lượng nguyên tử', 1.660539040e-27, 'kg'],
    ['μp', 'Moment từ proton', 1.4106067873e-26, 'J/T'],
    ['μe', 'Moment từ electron', -9.284764620e-24, 'J/T'],
    ['μn', 'Moment từ neutron', -9.6623650e-27, 'J/T'],
    ['μμ', 'Moment từ muon', -4.49044826e-26, 'J/T'],
    ['F', 'Hằng số Faraday', 96485.33289, 'C/mol'],
    ['e', 'Điện tích nguyên tố', 1.6021766208e-19, 'C'],
    ['NA', 'Hằng số Avogadro', 6.022140857e23, 'mol⁻¹'],
    ['k', 'Hằng số Boltzmann', 1.38064852e-23, 'J/K'],
    ['Vm', 'Thể tích mol khí lí tưởng (273,15 K; 101325 Pa)', 22.413962e-3, 'm³/mol'],
    ['R', 'Hằng số khí mol', 8.3144598, 'J/(mol·K)'],
    ['c0', 'Tốc độ ánh sáng trong chân không', 299792458, 'm/s'],
    ['c1', 'Hằng số bức xạ thứ nhất', 3.741771790e-16, 'W·m²'],
    ['c2', 'Hằng số bức xạ thứ hai', 1.43877736e-2, 'm·K'],
    ['σ', 'Hằng số Stefan–Boltzmann', 5.670367e-8, 'W/(m²·K⁴)'],
    ['ε0', 'Hằng số điện chân không', 1 / (4 * Math.PI * 1e-7 * 299792458 ** 2), 'F/m'],
    ['μ0', 'Hằng số từ chân không', 4 * Math.PI * 1e-7, 'N/A²'],
    ['Φ0', 'Lượng tử từ thông', 2.067833831e-15, 'Wb'],
    ['g', 'Gia tốc trọng trường tiêu chuẩn', 9.80665, 'm/s²'],
    ['G0', 'Lượng tử độ dẫn điện', 7.7480917310e-5, 'S'],
    ['Z0', 'Trở kháng chân không', 4 * Math.PI * 1e-7 * 299792458, 'Ω'],
    ['t', 'Độ lệch Celsius so với kelvin', 273.15, 'K'],
    ['G', 'Hằng số hấp dẫn Newton', 6.67408e-11, 'm³/(kg·s²)'],
    ['atm', 'Áp suất khí quyển tiêu chuẩn', 101325, 'Pa']
  ].map(([symbol, label, value, unit], index) => ({
    code: String(index + 1).padStart(2, '0'), symbol, label, value, unit
  }));

  // Mechanical hp; conventional mmHg; calorie at 15 °C (not thermochemical cal).
  const conversionPairs = [
    ['in', 'cm', 2.54],
    ['ft', 'm', 0.3048],
    ['yd', 'm', 0.9144],
    ['mile', 'km', 1.609344],
    ['nmi', 'm', 1852],
    ['acre', 'm²', 4046.8564224],
    ['US gal', 'L', 3.785411784],
    ['UK gal', 'L', 4.54609],
    ['pc', 'km', 648000 / Math.PI * 149597870.7],
    ['km/h', 'm/s', 1 / 3.6],
    ['oz', 'g', 28.349523125],
    ['lb', 'kg', 0.45359237],
    ['atm', 'Pa', 101325],
    ['mmHg', 'Pa', 133.322387415],
    ['hp', 'kW', 0.7456998715822702],
    ['kgf/cm²', 'Pa', 98066.5],
    ['kgf·m', 'J', 9.80665],
    ['lbf/in²', 'kPa', 6.894757293168361],
    ['°F', '°C', 5 / 9, 32],
    ['J', 'cal', 1 / 4.18580]
  ];
  const conversions = conversionPairs.flatMap(([from, to, scale, offset = 0], index) =>
    [false, true].map(reverse => ({
      code: String(index * 2 + (reverse ? 2 : 1)).padStart(2, '0'),
      label: `${reverse ? to : from} → ${reverse ? from : to}`,
      from: reverse ? to : from,
      to: reverse ? from : to,
      convert(value) {
        value = finite(value);
        return finite(reverse ? value / scale + offset : (value - offset) * scale);
      }
    }))
  );

  function decimalParts(value) {
    const [coefficient, power = '0'] = Math.abs(value).toString().split('e');
    const point = coefficient.indexOf('.');
    const raw = coefficient.replace('.', '');
    const leading = raw.search(/[1-9]/);
    if (leading < 0) return { digits: '0', exponent: 0 };
    return {
      digits: raw.slice(leading),
      exponent: Number(power) + (point < 0 ? raw.length : point) - leading - 1
    };
  }
  // Round decimal display digits without multiplying by powers that can overflow.
  function roundParts(parts, count) {
    let { digits, exponent } = parts;
    if (digits === '0' || count < 0) return { digits: '0', exponent: 0 };
    if (count === 0) {
      return digits[0] >= '5' ? { digits: '1', exponent: exponent + 1 } : { digits: '0', exponent: 0 };
    }
    if (digits.length > count) {
      let rounded = BigInt(digits.slice(0, count));
      if (digits[count] >= '5') rounded++;
      digits = String(rounded);
      if (digits.length > count) {
        exponent++;
        digits = digits.slice(0, count);
      }
    }
    return { digits, exponent };
  }
  function plain(parts, places) {
    const { digits, exponent } = parts;
    const point = exponent + 1;
    let text = point <= 0 ? '0.' + '0'.repeat(-point) + digits
      : point >= digits.length ? digits + '0'.repeat(point - digits.length)
        : digits.slice(0, point) + '.' + digits.slice(point);
    if (places !== undefined) {
      const [whole, fraction = ''] = text.split('.');
      return whole + (places ? '.' + fraction.padEnd(places, '0').slice(0, places) : '');
    }
    if (text.includes('.')) text = text.replace(/0+$/, '').replace(/\.$/, '');
    return text;
  }
  function scientific(parts, significant) {
    let digits = parts.digits;
    if (significant !== undefined) digits = digits.padEnd(significant, '0');
    else digits = digits.replace(/0+$/, '') || '0';
    return digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '') + ' × 10^' + parts.exponent;
  }

  function format(value, settings = {}) {
    options(settings);
    const notation = settings.notation === undefined ? 'NORM' : settings.notation;
    const digits = settings.digits === undefined ? (notation === 'FIX' ? 9 : 10) : settings.digits;
    const norm = settings.norm === undefined ? 1 : settings.norm;
    const decimal = settings.decimal === undefined ? 'DOT' : settings.decimal;
    const complexFormat = settings.complexFormat === undefined ? 'RECT' : settings.complexFormat;
    const angleMode = settings.angleMode === undefined ? 'DEG' : settings.angleMode;
    if (!['NORM', 'FIX', 'SCI'].includes(notation)) fail('Dạng hiển thị số không hợp lệ.');
    integer(digits, notation === 'SCI' ? 1 : 0, notation === 'FIX' ? 9 : 10);
    if (![1, 2].includes(norm)) fail('Norm phải là 1 hoặc 2.');
    if (!['DOT', 'COMMA'].includes(decimal)) fail('Dấu thập phân không hợp lệ.');
    if (!['RECT', 'POLAR'].includes(complexFormat)) fail('Dạng hiển thị số phức không hợp lệ.');
    if (!['DEG', 'RAD', 'GRA'].includes(angleMode)) fail('Đơn vị góc không hợp lệ.');

    function real(number) {
      number = finite(number);
      const initial = decimalParts(number);
      let parts, text;
      if (notation === 'FIX') {
        parts = roundParts(initial, initial.exponent + 1 + digits);
        text = plain(parts, digits);
      } else {
        parts = roundParts(initial, digits || 10);
        text = notation === 'SCI' ? scientific(parts, digits)
          : parts.digits !== '0' && (parts.exponent >= 10 || parts.exponent < (norm === 1 ? -2 : -9))
            ? scientific(parts) : plain(parts);
      }
      if (number < 0 && parts.digits !== '0') text = '-' + text;
      if (/^-?\d+$/.test(text)) text = text.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return decimal === 'COMMA' ? text.replace('.', ',') : text;
    }
    if (typeof value === 'number') return real(value);
    if (!value || typeof value !== 'object' || Array.isArray(value) ||
        !Object.prototype.hasOwnProperty.call(value, 're') || !Object.prototype.hasOwnProperty.call(value, 'im')) {
      fail('Giá trị số phức không hợp lệ.');
    }
    const re = finite(value.re), im = finite(value.im);
    if (complexFormat === 'POLAR') {
      const radius = finite(Math.hypot(re, im));
      const angle = radius === 0 ? 0 : Math.atan2(im, re) *
        (angleMode === 'DEG' ? 180 / Math.PI : angleMode === 'GRA' ? 200 / Math.PI : 1);
      return real(radius) + '∠' + real(angle);
    }
    if (im === 0) return real(re);
    const imaginary = (Math.abs(im) === 1 ? '' : real(Math.abs(im))) + 'i';
    if (re === 0) return (im < 0 ? '-' : '') + imaginary;
    return real(re) + (im < 0 ? '-' : '+') + imaginary;
  }

  function exactRatio(value) {
    const data = new DataView(new ArrayBuffer(8));
    data.setFloat64(0, Math.abs(value));
    const high = data.getUint32(0), low = data.getUint32(4);
    const power = (high >>> 20) & 2047;
    let numerator = (BigInt(high & 0xfffff) << 32n) | BigInt(low);
    if (power) numerator |= 1n << 52n;
    const exponent = power ? power - 1075 : -1074;
    return exponent >= 0 ? [numerator << BigInt(exponent), 1n]
      : [numerator, 1n << BigInt(-exponent)];
  }
  function fraction(value, settings = {}) {
    finite(value);
    options(settings);
    const { mixed = false, maxDenominator = 1000000 } = settings;
    if (typeof mixed !== 'boolean') fail('Tùy chọn hỗn số không hợp lệ.');
    integer(maxDenominator, 1, Number.MAX_SAFE_INTEGER);
    if (Math.abs(value) > Number.MAX_SAFE_INTEGER) fail('Giá trị quá lớn để biểu diễn phân số chính xác.');
    const [originalNumerator, originalDenominator] = exactRatio(value);
    let n = originalNumerator, d = originalDenominator;
    let p0 = 0n, q0 = 1n, p1 = 1n, q1 = 0n;
    const limit = BigInt(maxDenominator);
    while (d) {
      const a = n / d, q2 = q0 + a * q1;
      if (q2 > limit) break;
      [p0, p1] = [p1, p0 + a * p1];
      [q0, q1] = [q1, q2];
      [n, d] = [d, n - a * d];
    }
    if (d) {
      // Include the boundary semiconvergent; merely stopping at p1/q1 is not nearest.
      const k = (limit - q0) / q1;
      const p2 = p0 + k * p1, q2 = q0 + k * q1;
      const error1 = p1 * originalDenominator - originalNumerator * q1;
      const error2 = p2 * originalDenominator - originalNumerator * q2;
      if ((error2 < 0n ? -error2 : error2) * q1 <
          (error1 < 0n ? -error1 : error1) * q2) {
        p1 = p2; q1 = q2;
      }
    }
    if (p1 > BigInt(Number.MAX_SAFE_INTEGER)) fail('Tử số vượt phạm vi số nguyên chính xác.');
    const sign = value < 0 ? -1 : 1;
    const numerator = Number(p1) * sign || 0, denominator = Number(q1);
    const result = { numerator, denominator, approx: numerator / denominator !== value };
    if (mixed) {
      result.whole = Math.trunc(numerator / denominator) || 0;
      result.numerator = result.whole ? Math.abs(numerator % denominator) : numerator;
      result.text = result.numerator === 0 ? String(result.whole)
        : result.whole ? `${result.whole} ${result.numerator}/${denominator}` : `${result.numerator}/${denominator}`;
    } else result.text = denominator === 1 ? String(numerator) : `${numerator}/${denominator}`;
    return result;
  }

  function dms(value) {
    value = finite(value);
    if (Math.abs(value) > Number.MAX_SAFE_INTEGER) fail('Góc vượt phạm vi biểu diễn DMS.');
    let degrees = Math.floor(Math.abs(value));
    const minutesTotal = (Math.abs(value) - degrees) * 60;
    let minutes = Math.floor(minutesTotal);
    let seconds = Math.round((minutesTotal - minutes) * 60 * 1e6) / 1e6;
    if (seconds >= 60) { seconds = 0; minutes++; }
    if (minutes >= 60) { minutes = 0; degrees++; }
    const negative = value < 0;
    return {
      degrees: negative ? -degrees : degrees, minutes, seconds,
      text: `${negative ? '-' : ''}${degrees}°${minutes}′${seconds}″`
    };
  }
  function fromDms(degrees, minutes, seconds) {
    integer(degrees, -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
    integer(minutes, -59, 59);
    finite(seconds);
    if (Math.abs(seconds) >= 60) fail('Trị tuyệt đối của giây phải nhỏ hơn 60.');
    // A sign on the first nonzero component also survives the engine's -0 normalization.
    if ((degrees !== 0 && (minutes < 0 || seconds < 0)) || (minutes !== 0 && seconds < 0)) {
      fail('Chỉ thành phần đầu tiên khác 0 của DMS được mang dấu âm.');
    }
    const negative = degrees < 0 || Object.is(degrees, -0) ||
      (degrees === 0 && (minutes < 0 || (minutes === 0 && seconds < 0)));
    return finite((negative ? -1 : 1) * (Math.abs(degrees) + Math.abs(minutes) / 60 + Math.abs(seconds) / 3600));
  }

  function factorize(value) {
    integer(value, 1, 9999999999);
    const result = [];
    for (let prime = 2; prime * prime <= value; prime = prime === 2 ? 3 : prime + 2) {
      let exponent = 0;
      while (value % prime === 0) { value /= prime; exponent++; }
      if (exponent) result.push({ prime, exponent });
    }
    if (value > 1) result.push({ prime: value, exponent: 1 });
    return result;
  }

  function engineering(value, shift = 0) {
    value = finite(value);
    integer(shift, -1000, 1000);
    if (value === 0) return { mantissa: 0, exponent: 0, text: '0 × 10^0' };
    const original = decimalParts(value);
    const parts = roundParts(original, 10);
    const exponent = Math.floor(parts.exponent / 3) * 3 - shift * 3;
    const scaled = { digits: parts.digits, exponent: parts.exponent - exponent };
    const mantissa = finite(Number((value < 0 ? '-' : '') +
      scientific({ digits: original.digits, exponent: original.exponent - exponent }).replace(' × 10^', 'e')));
    if (mantissa === 0) fail('Dịch kỹ thuật vượt phạm vi biểu diễn.');
    return { mantissa, exponent, text: (value < 0 ? '-' : '') + plain(scaled) + ' × 10^' + exponent };
  }

  function ratioNumber(numerator, denominator) {
    if (numerator === 0n) return 0;
    let exponent = numerator.toString(2).length - denominator.toString(2).length;
    if (exponent >= 0 ? numerator < (denominator << BigInt(exponent))
      : (numerator << BigInt(-exponent)) < denominator) exponent--;
    if (exponent > 1023) fail('Kết quả vượt phạm vi số hữu hạn.');
    const shift = Math.max(exponent, -1022) - 52;
    const n = shift < 0 ? numerator << BigInt(-shift) : numerator;
    const d = shift > 0 ? denominator << BigInt(shift) : denominator;
    let significand = n / d;
    const remainder = n % d;
    // One ties-to-even rounding, including subnormals, rather than adding rounded tails.
    if (2n * remainder > d || (2n * remainder === d && significand % 2n)) significand++;
    return finite(Number(significand) * 2 ** shift);
  }

  function recurring(prefix, period) {
    if (!['string', 'number'].includes(typeof prefix) || !['string', 'number'].includes(typeof period)) {
      fail('Phần đầu và chu kỳ phải là các chữ số thập phân.');
    }
    prefix = String(prefix).trim();
    period = String(period).trim();
    if (prefix.length > 400 || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(prefix)) {
      fail('Phần đầu số tuần hoàn không hợp lệ.');
    }
    if (!/^\d{1,14}$/.test(period)) fail('Chu kỳ phải gồm từ 1 đến 14 chữ số.');
    const negative = prefix[0] === '-' || Object.is(arguments[0], -0);
    const unsigned = prefix.replace(/^[+-]/, '');
    const point = unsigned.indexOf('.');
    const places = point < 0 ? 0 : unsigned.length - point - 1;
    const cycle = 10n ** BigInt(period.length) - 1n;
    const numerator = BigInt(unsigned.replace('.', '')) * cycle + BigInt(period);
    const denominator = 10n ** BigInt(places) * cycle;
    return finite((negative ? -1 : 1) * ratioNumber(numerator, denominator));
  }

  function recurringFormat(value) {
    value = finite(value);
    // Recover only short, round-tripping rationals; never label arbitrary reals as repeating.
    if (Number.isInteger(value) || Math.abs(value) > 1e9) return format(value);
    const rational = fraction(value);
    if (rational.approx) return format(value);
    const denominator = BigInt(rational.denominator);
    const numerator = BigInt(Math.abs(rational.numerator));
    const whole = numerator / denominator;
    let remainder = numerator % denominator, digits = '';
    const seen = new Map();
    while (remainder && !seen.has(remainder) && digits.length < 28) {
      seen.set(remainder, digits.length);
      remainder *= 10n;
      digits += String(remainder / denominator);
      remainder %= denominator;
    }
    const sign = value < 0 ? '-' : '';
    if (!remainder) return sign + whole + (digits ? '.' + digits : '');
    if (!seen.has(remainder)) return format(value);
    const start = seen.get(remainder), period = digits.slice(start);
    if (period.length > 14) return format(value);
    return `${sign}${whole}.${digits.slice(0, start)}(${period})`;
  }

  window.CalculatorReference = {
    constants, conversions, format, fraction, dms, fromDms, factorize,
    engineering, recurring, recurringFormat
  };
})();
