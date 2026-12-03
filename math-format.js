(function () {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const word = ch => !!ch && /[\p{L}\p{N}_$]/u.test(ch);
  const space = ch => !!ch && /[ \t\u00a0\u202f]/u.test(ch);
  const sign = ch => ch === '-' || ch === '−' || ch === '+';
  const superscript = ch => !!ch && /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/u.test(ch);

  function protectedRanges(source) {
    const ranges = [];
    // Slash chains, dates, URLs and recognisable paths are not mathematical operands.
    const pattern = /(?:[a-z][a-z\d+.-]*:\/\/|www\.)[^\s<>"']+|[^\s<>"']*\\[^\s<>"']*|(?:\.{1,2}\/|\/)[\p{L}\p{N}_.-]+(?:\/[\p{L}\p{N}_.-]+)+|[\p{L}\p{N}_.-]+(?:\/[\p{L}\p{N}_.-]+){2,}|[\p{L}\p{N}_.-]+\/[\p{L}\p{N}_.-]+\.[a-z][a-z\d]*\b/giu;
    let match;
    while ((match = pattern.exec(source))) ranges.push([match.index, pattern.lastIndex]);
    return ranges;
  }

  function groupEnd(source, start) {
    let end = start;
    let depth = 0;
    for (; end < source.length; end++) {
      if (source[end] === '(') depth++;
      if (source[end] === ')' && --depth === 0) {
        end++;
        break;
      }
    }
    if (depth || end === start + 2) return null;
    const inside = source.slice(start + 1, end - 1);
    if (!/^[\p{L}\p{N}\s()+−\-×÷*·/.,^%₀-₉√⁺⁻]+$/u.test(inside) ||
        !/[\p{L}\p{N}]/u.test(inside)) return null;
    return end;
  }

  function powerEnd(source, start) {
    const raised = /^[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(source.slice(start));
    if (raised) return start + raised[0].length;
    if (superscript(source[start])) return null;
    if (source[start] !== '^') return start;
    const exponentStart = start + 1;
    if (source[exponentStart] === '(') return groupEnd(source, exponentStart);
    const exponent = /^(?:[+−-]?\d+(?:[.,]\d+)?|[a-z][₀-₉]*|[A-Z]+[₀-₉]*)/.exec(source.slice(exponentStart));
    return exponent ? exponentStart + exponent[0].length : null;
  }

  function atom(source, start) {
    let end = start;
    while (source[end] === '√') end++;
    const grouped = source[end] === '(';
    if (grouped) {
      end = groupEnd(source, end);
      if (end === null) return null;
    } else {
      const number = /^\d+(?:[ \u00a0\u202f]\d{3}(?!\d))*(?:[.,]\d+)?/.exec(source.slice(end));
      const symbol = /^(?:[A-Z]+[₀-₉]*|[a-z](?:[₀-₉]+[a-z])*[₀-₉]*)/.exec(source.slice(end));
      const match = number || symbol;
      if (!match) return null;
      end += match[0].length;
    }
    end = powerEnd(source, end);
    if (end === null) return null;
    if (grouped) {
      // Geometry formulas use implicit products, e.g. (a + b)h/2.
      const suffix = /^(?:[a-z][₀-₉]*|[A-Z]+[₀-₉]*)/.exec(source.slice(end));
      if (suffix) {
        end = powerEnd(source, end + suffix[0].length);
        if (end === null) return null;
      }
    }
    if (word(source[end]) || superscript(source[end]) || source[end] === '^' || source[end] === '√') return null;
    return { end, value: source.slice(start, end) };
  }

  function powerTokens(source) {
    const result = [];
    const ranges = protectedRanges(source);
    let plainStart = 0;
    let rangeIndex = 0;
    for (let i = 0; i < source.length; i++) {
      while (rangeIndex < ranges.length && ranges[rangeIndex][1] <= i) rangeIndex++;
      if (rangeIndex < ranges.length && ranges[rangeIndex][0] <= i) {
        i = ranges[rangeIndex][1] - 1;
        continue;
      }
      if (source[i] !== '^' || !/[\p{L}\p{N}₀-₉)⁰¹²³⁴⁵⁶⁷⁸⁹]/u.test(source[i - 1] || '')) continue;
      const end = powerEnd(source, i);
      if (end === null) continue;
      if (plainStart < i) result.push({ type: 'text', text: source.slice(plainStart, i) });
      const grouped = source[i + 1] === '(';
      result.push({
        type: 'power',
        exponent: source.slice(i + (grouped ? 2 : 1), end - (grouped ? 1 : 0)),
        source: source.slice(i, end)
      });
      i = end - 1;
      plainStart = end;
    }
    if (plainStart < source.length) result.push({ type: 'text', text: source.slice(plainStart) });
    return result;
  }

  function tokens(value) {
    const source = String(value);
    const result = [];
    const ranges = protectedRanges(source);
    let plainStart = 0;
    let rangeIndex = 0;
    for (let i = 0; i < source.length;) {
      while (rangeIndex < ranges.length && ranges[rangeIndex][1] <= i) rangeIndex++;
      if (rangeIndex < ranges.length && ranges[rangeIndex][0] <= i) {
        i = ranges[rangeIndex][1];
        continue;
      }
      if (source[i] === '^') {
        const end = powerEnd(source, i);
        if (end !== null) {
          i = end;
          continue;
        }
      }
      if (word(source[i - 1]) || superscript(source[i - 1]) ||
          source[i - 1] === '^' || source[i - 1] === '√' ||
          source[i - 1] === '/' || source[i - 1] === '\\') {
        i++;
        continue;
      }
      const numerator = atom(source, i);
      let slash = numerator ? numerator.end : i;
      while (space(source[slash])) slash++;
      if (!numerator || source[slash] !== '/') {
        i++;
        continue;
      }
      let denominatorStart = slash + 1;
      while (space(source[denominatorStart])) denominatorStart++;
      let unsignedStart = denominatorStart;
      if (sign(source[unsignedStart])) {
        unsignedStart++;
        while (space(source[unsignedStart])) unsignedStart++;
      }
      const denominator = atom(source, unsignedStart);
      let after = denominator ? denominator.end : unsignedStart;
      while (space(source[after])) after++;
      const overlapsPath = denominator && rangeIndex < ranges.length &&
        ranges[rangeIndex][0] < denominator.end;
      if (!denominator || source[after] === '/' || overlapsPath) {
        i++;
        continue;
      }
      if (i > plainStart) result.push({ type: 'text', text: source.slice(plainStart, i) });
      result.push({
        type: 'fraction',
        numerator: numerator.value,
        denominator: source.slice(denominatorStart, denominator.end),
        source: source.slice(i, denominator.end)
      });
      i = denominator.end;
      plainStart = i;
    }
    if (plainStart < source.length) result.push({ type: 'text', text: source.slice(plainStart) });
    return result.flatMap(part => part.type === 'text' ? powerTokens(part.text) : [part]);
  }

  function operand(value) {
    const parts = tokens(value);
    if (parts.some(part => part.type !== 'text')) {
      const nodes = [];
      for (const part of parts) {
        if (part.type === 'power') {
          nodes.push(`<msup>${nodes.pop() || '<mrow></mrow>'}${operand(part.exponent)}</msup>`);
        } else {
          nodes.push(part.type === 'fraction' ? fractionMath(part) :
            `<mtext xml:space="preserve">${escape(part.text)}</mtext>`);
        }
      }
      return `<mrow>${nodes.join('')}</mrow>`;
    }
    if (/^\d+(?:[.,]\d+)?$/.test(value)) return `<mn>${escape(value)}</mn>`;
    if (/^[a-zA-Z]+[₀-₉]*$/.test(value)) return `<mi>${escape(value)}</mi>`;
    return `<mrow><mtext xml:space="preserve">${escape(value)}</mtext></mrow>`;
  }

  function fractionMath(part) {
    return `<mfrac>${operand(part.numerator)}${operand(part.denominator)}</mfrac>`;
  }

  function html(value, { fractions = true } = {}) {
    return (fractions ? tokens(value) : powerTokens(String(value))).map(part => part.type === 'text' ? escape(part.text) :
      part.type === 'power' ? `<sup class="math-power">${html(part.exponent, { fractions })}</sup>` :
      `<math xmlns="http://www.w3.org/1998/Math/MathML" class="inline-fraction" display="inline" aria-label="${escape(part.source)}">${fractionMath(part)}</math>`).join('');
  }

  // Pure Arial-like advances work offline and in a document-free VM. Rich SVG
  // fragments use textLength so the actual glyphs occupy these reserved widths.
  function width(value, size) {
    let units = 0;
    for (const ch of value.normalize('NFD')) {
      if (/\p{M}/u.test(ch)) continue;
      if (/\s/.test(ch)) units += 0.28;
      else if (/[ilI.,:;!'|]/.test(ch)) units += 0.28;
      else if (/[mwMW@]/.test(ch)) units += 0.85;
      else if (/[()₀-₉]/.test(ch)) units += 0.38;
      else if (/[A-Z+−=×÷<>]/.test(ch)) units += 0.67;
      else units += 0.56;
    }
    return units * size;
  }

  function textElement(x, y, value, size, color, anchor, length) {
    const fit = length === undefined ? '' :
      ` xml:space="preserve" textLength="${length}" lengthAdjust="spacingAndGlyphs"`;
    return `<text x="${escape(x)}" y="${escape(y)}" font-size="${escape(size)}" fill="${escape(color)}" stroke="none" text-anchor="${escape(anchor)}" font-family="Arial, sans-serif" font-weight="700" paint-order="stroke fill"${fit}>${escape(value)}</text>`;
  }

  function layout(value, size, color) {
    const pieces = tokens(value).map(part => {
      if (part.type === 'text') {
        const length = width(part.text, size);
        return {
          width: length, top: -0.8 * size, bottom: 0.2 * size,
          draw: (x, y) => textElement(x, y, part.text, size, color, 'start', length)
        };
      }
      if (part.type === 'power') {
        const exponent = layout(part.exponent, size * 0.7, color);
        const offset = -0.55 * size;
        return {
          width: exponent.width,
          top: offset + exponent.top,
          bottom: offset + exponent.bottom,
          draw: (x, y) => exponent.draw(x, y + offset)
        };
      }
      const numerator = layout(part.numerator, size * 0.72, color);
      const denominator = layout(part.denominator, size * 0.72, color);
      const length = Math.max(numerator.width, denominator.width) + size * 0.3;
      const rule = -0.28 * size;
      const numeratorY = Math.min(-0.8 * size, rule - size * 0.16 - numerator.bottom);
      const denominatorY = Math.max(0.5 * size, rule + size * 0.16 - denominator.top);
      return {
        width: length + size * 0.16,
        top: numeratorY + numerator.top,
        bottom: denominatorY + denominator.bottom,
        draw: (x, y) => numerator.draw(x + (length - numerator.width) / 2, y + numeratorY) +
          denominator.draw(x + (length - denominator.width) / 2, y + denominatorY) +
          `<line x1="${x}" y1="${y + rule}" x2="${x + length}" y2="${y + rule}" fill="none" stroke="${escape(color)}" stroke-width="${Math.max(1, size * 0.06)}"/>`
      };
    });
    return {
      width: pieces.reduce((sum, piece) => sum + piece.width, 0),
      top: Math.min(0, ...pieces.map(piece => piece.top)),
      bottom: Math.max(0, ...pieces.map(piece => piece.bottom)),
      draw: (x, y) => {
        let offset = x;
        return pieces.map(piece => {
          const drawing = piece.draw(offset, y);
          offset += piece.width;
          return drawing;
        }).join('');
      }
    };
  }

  function svgText(x, y, value, size = 16, color = '#213c44', anchor = 'middle') {
    const fontSize = Number(size);
    const originX = Number(x);
    const originY = Number(y);
    if (!Number.isFinite(fontSize) || fontSize <= 0 || !Number.isFinite(originX) || !Number.isFinite(originY)) {
      throw new TypeError('SVG text requires finite coordinates and a positive font size.');
    }
    if (!['start', 'middle', 'end'].includes(anchor)) {
      throw new RangeError('Unsupported SVG text anchor.');
    }
    const source = String(value);
    if (!tokens(source).some(part => part.type !== 'text')) {
      return textElement(originX, originY, source, fontSize, color, anchor);
    }
    const box = layout(source, fontSize, color);
    const left = originX - (anchor === 'start' ? 0 : anchor === 'end' ? box.width : box.width / 2);
    return `<g role="img" aria-label="${escape(source)}"><g aria-hidden="true">${box.draw(left, originY)}</g></g>`;
  }

  window.MathFormat = Object.freeze({ html, tokens, svgText });
})();
