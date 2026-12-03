(function () {
  'use strict';

  const registries = new Map();
  const textbookKinds = {
    'sgk-multipleChoice': 'multipleChoice',
    'sgk-trueFalse': 'trueFalse',
    'sgk-shortAnswer': 'shortAnswer'
  };
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  function register(grade, registry) {
    if (![6, 7, 8, 9].includes(grade) || !registry || typeof registry !== 'object' || Array.isArray(registry)) {
      throw new TypeError('GeometryExercises: lớp hoặc danh sách hình không hợp lệ.');
    }
    const books = grade === 6 ? window.MATH_CONTENT : window.MATH_GRADES?.[grade];
    if (!books) throw new Error(`GeometryExercises: chưa nạp dữ liệu lớp ${grade}.`);
    const lessons = Object.values(books).flatMap(book => book.chapters.flatMap(chapter => chapter.lessons));
    const validKeys = new Set(lessons.flatMap(lesson => {
      const textbook = window.SGK_PRACTICE?.[lesson.id];
      return [
        ...lesson.examples.map((_, index) => `${lesson.id}:example:${index}`),
        `${lesson.id}:quiz`,
        ...Object.entries(textbookKinds).flatMap(([kind, field]) =>
          (textbook?.[field] || []).map((_, index) => `${lesson.id}:${kind}:${index}`))
      ];
    }));
    const existing = registries.get(grade) || new Map();
    const entries = Object.entries(registry);
    for (const [key, spec] of entries) {
      if (!validKeys.has(key) || existing.has(key) || !spec ||
          typeof spec.body !== 'string' || !spec.body.trim() ||
          typeof spec.caption !== 'string' || !spec.caption.trim()) {
        throw new TypeError(`GeometryExercises: hình không hợp lệ hoặc trùng: ${grade}/${key}.`);
      }
    }
    const next = new Map(existing);
    entries.forEach(([key, spec]) => next.set(key, Object.freeze({ ...spec })));
    registries.set(grade, next);
  }

  function render(grade, lesson, kind, index) {
    if (kind !== 'example' && kind !== 'quiz' && !Object.prototype.hasOwnProperty.call(textbookKinds, kind)) {
      throw new RangeError('GeometryExercises: loại bài tập không hợp lệ.');
    }
    const field = textbookKinds[kind];
    const exercise = field ? window.SGK_PRACTICE?.[lesson.id]?.[field]?.[index]
      : kind === 'quiz' ? lesson.quiz : lesson.examples[index];
    if (!exercise) throw new RangeError(`GeometryExercises: không tìm thấy bài tập ${lesson.id}/${kind}/${index}.`);
    const key = `${lesson.id}:${kind}${kind !== 'quiz' ? `:${index}` : ''}`;
    const spec = registries.get(grade)?.get(key);
    if (!spec) return '';
    return `<figure class="exercise-illustration" data-geometry-exercise="${escape(key)}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" role="img" aria-label="${escape(`${exercise.question || exercise.statement} ${spec.caption}`)}">${spec.body}</svg><figcaption>${window.MathFormat.html(spec.caption)}</figcaption></figure>`;
  }

  window.GeometryExercises = Object.freeze({ register, render });
})();
