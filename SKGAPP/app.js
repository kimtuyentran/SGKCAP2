(() => {
  "use strict";

  const books = { 6: window.MATH_CONTENT || {}, ...window.MATH_GRADES };
  const visualLibraries = { 6: window.MathVisuals, ...window.MATH_VISUAL_GRADES };
  const math = window.MathFormat;
  if (!math) throw new Error("Chưa nạp được định dạng phân số. Hãy giữ math-format.js cùng thư mục với index.html.");
  const geometryDefinitions = window.GeometryDefinitions;
  if (!geometryDefinitions) throw new Error("Chưa nạp được geometry-definitions.js.");
  const exerciseVisuals = window.GeometryExercises;
  if (!exerciseVisuals) throw new Error("Chưa nạp được exercise-visuals.js.");
  const format = value => math.html(value);
  const content = document.getElementById("content");
  const search = document.getElementById("search");
  const notice = document.getElementById("notice");
  const progressKey = "goc-toan-completed-v1";
  const answers = new Map();
  let completed = new Set();
  let route = { grade: 6, volume: 1, lessonId: "" };
  let disposeDefinition = () => {};
  const currentBook = () => books[route.grade]?.[route.volume];
  const currentVisuals = () => {
    const library = visualLibraries[route.grade];
    if (!library) throw new Error(`Chưa nạp được hình minh họa Toán ${route.grade}. Hãy giữ các tệp nguồn cùng thư mục với index.html.`);
    return library;
  };

  const escape = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const url = (grade, volume, lessonId = "") => `#lop-${grade}/tap-${volume}${lessonId ? `/${lessonId}` : ""}`;
  const allLessons = book => book ? book.chapters.flatMap(chapter => chapter.lessons) : [];
  const label = lesson => lesson.number ? `Bài ${lesson.number}. ${lesson.title}` : lesson.title;
  const matchesLesson = (lesson, term) => normalize(`${label(lesson)} ${lesson.intro} ${lesson.definition}`).includes(term);
  const showNotice = (message, category = "storage") => {
    notice.textContent = message;
    notice.dataset.category = category;
    notice.hidden = false;
  };

  try {
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      const ids = JSON.parse(saved);
      if (Array.isArray(ids) && ids.every(id => typeof id === "string")) completed = new Set(ids);
      else showNotice("Dữ liệu tiến độ không đúng định dạng. Em vẫn có thể học và đánh dấu lại các bài.");
    }
  } catch (error) {
    if (error instanceof SyntaxError || error.name === "SecurityError") {
      showNotice("Trình duyệt không đọc được tiến độ đã lưu. Em vẫn học bình thường; tiến độ hiện tại được giữ trong phiên này.");
    } else {
      throw error;
    }
  }

  const heroArt = `<svg class="hero-art" viewBox="0 0 300 250" role="img" aria-label="Minh họa hình học và một cuốn vở toán">
    <circle cx="164" cy="120" r="102" fill="#d7ebdd"/>
    <g transform="rotate(-9 154 132)"><rect x="73" y="64" width="163" height="147" rx="13" fill="#fff" stroke="#b4cdbd" stroke-width="2"/><path d="M96 65v144" stroke="#e0a68a" stroke-width="2"/><path d="M111 98h104M111 124h104M111 150h104M111 176h104" stroke="#dce9e0" stroke-width="2"/><text x="118" y="122" font-size="27" fill="#16766a" font-family="Georgia">a² + b²</text><text x="123" y="169" font-size="25" fill="#698a78" font-family="Georgia">1, 2, 3…</text></g>
    <path d="M204 40l52 11-41 40z" fill="#efbd73" stroke="#d39a4c" stroke-width="2"/><circle cx="61" cy="65" r="22" fill="#b6cbe3" stroke="#829ebe" stroke-width="2"/><path d="M43 169l31 14-14 31-31-14z" fill="#8cbaa7" stroke="#60917b" stroke-width="2"/><path d="M244 159l-42 60 9 7 43-60z" fill="#e6a05b"/><path d="M202 219l-3 13 12-6z" fill="#335b50"/><text x="31" y="126" font-size="29" fill="#6a987e">+</text><text x="246" y="117" font-size="24" fill="#bd944d">÷</text><circle cx="274" cy="187" r="5" fill="#abc6b5"/>
  </svg>`;
  const bookIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-2H4zM13 7a3 3 0 0 1 3-3h5v15h-4a4 4 0 0 0-4 2"/><path d="M7 8h3M7 12h3M16 8h2M16 12h2"/></svg>';
  const gridIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';

  function renderNavigation(book) {
    document.getElementById("grade-nav").innerHTML = [6, 7, 8, 9].map(grade =>
      `<a class="grade-tile" data-grade="${grade}" href="${url(grade, route.volume)}" ${grade === route.grade ? 'aria-current="page"' : ""}><span class="grade-label">Lớp</span><strong class="grade-number">${grade}</strong><span class="grade-check" aria-hidden="true">✓</span></a>`
    ).join("");
    document.getElementById("sidebar-title").textContent = `Toán lớp ${route.grade}`;
    document.getElementById("volume-nav").innerHTML = [1, 2].map(volume => {
      const volumeBook = books[route.grade]?.[volume];
      const count = volumeBook ? `${allLessons(volumeBook).filter(lesson => lesson.number).length} bài học` : "Chưa nạp";
      return `<a class="volume-tile" href="${url(route.grade, volume)}" ${volume === route.volume ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${bookIcon}</span><span>Tập ${volume}<small>${count}</small></span></a>`;
    }).join("");
    search.disabled = !book;
    const term = normalize(search.value.trim());
    const matches = lesson => matchesLesson(lesson, term);
    const lessons = allLessons(book);
    const matchingCount = lessons.filter(matches).length;
    document.getElementById("search-status").textContent = term ? `${matchingCount} bài phù hợp trong tập ${route.volume}` : "";
    document.getElementById("lesson-nav").innerHTML = `<a class="overview-link" href="${url(route.grade, route.volume)}" ${!route.lessonId ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${gridIcon}</span><span>Tổng quan<small>${lessons.length} bài</small></span><span class="nav-arrow" aria-hidden="true">→</span></a>` +
      (book ? book.chapters.map(chapter => {
        const filtered = chapter.lessons.filter(matches);
        if (!filtered.length) return "";
        const active = chapter.lessons.some(lesson => lesson.id === route.lessonId);
        const chapterBadge = chapter.title.match(/^Chương ([IVX]+)/)?.[1] || (chapter.lessons.every(lesson => lesson.kind === "review") ? "↻" : "✎");
        const title = chapter.title.replace(/^Chương [IVX]+\.\s*/, "");
        return `<details class="chapter-nav" ${active || term ? "open" : ""}><summary aria-label="${escape(chapter.title)}, ${filtered.length} bài"><span class="chapter-badge" aria-hidden="true">${chapterBadge}</span><span class="chapter-nav-title">${escape(title)}<small>${filtered.length} bài</small></span><span class="chapter-chevron" aria-hidden="true">⌄</span></summary><div class="lesson-tile-grid">${filtered.map(lesson => {
          const done = completed.has(lesson.id);
          const kind = lesson.number ? `Bài ${lesson.number}` : lesson.kind === "review" ? "Ôn tập" : "Thực hành";
          const badge = lesson.number || (lesson.kind === "review" ? "↻" : "✎");
          return `<a class="lesson-tile" data-completed="${done}" href="${url(route.grade, route.volume, lesson.id)}" ${route.lessonId === lesson.id ? 'aria-current="page"' : ""}><span class="lesson-tile-top"><span class="lesson-badge" aria-hidden="true">${badge}</span><span class="lesson-dot" aria-label="${done ? "Đã học" : "Chưa đánh dấu"}">${done ? "✓" : "·"}</span></span><small class="lesson-tile-kind">${kind}</small><span class="lesson-tile-title">${escape(lesson.title)}</span></a>`;
        }).join("")}</div></details>`;
      }).join("") : '<p class="chapter-preview">Mục lục sẽ được bổ sung khi có tài liệu.</p>');
  }

  function renderOverview(book) {
    const lessons = allLessons(book);
    const numbered = lessons.filter(lesson => lesson.number);
    const done = lessons.filter(lesson => completed.has(lesson.id)).length;
    const term = normalize(search.value.trim());
    const chapters = book.chapters.map(chapter => ({
      ...chapter,
      lessons: chapter.lessons.filter(lesson => matchesLesson(lesson, term))
    })).filter(chapter => chapter.lessons.length);
    const first = lessons.find(lesson => !completed.has(lesson.id)) || lessons[0];
    content.innerHTML = `<div class="breadcrumb">Tủ sách <span>/</span> Lớp ${route.grade} <span>/</span> Tập ${route.volume}</div>
      <section class="hero"><div><span class="tag">TOÁN ${route.grade} · TẬP ${route.volume}</span><h1>Nhìn hình.<br>Hiểu toán.</h1><p>Khám phá · Thử làm · Ghi nhớ</p><a class="primary" href="${url(route.grade, route.volume, first.id)}">${done ? "Học tiếp" : "Bắt đầu"} <span aria-hidden="true">→</span></a></div>${heroArt}</section>
      <div class="stats"><div class="stat"><span class="stat-icon" aria-hidden="true">▤</span><div><strong>${numbered.length}</strong><small>Bài học chính</small></div></div><div class="stat"><span class="stat-icon" aria-hidden="true">✎</span><div><strong>${lessons.length * 2}</strong><small>Ví dụ có lời giải</small></div></div><div class="stat"><span class="stat-icon" aria-hidden="true">✓</span><div><strong>${done}/${lessons.length}</strong><small>Bài đã đánh dấu học</small></div></div></div>
      <div class="section-heading"><h2>${term ? "Kết quả tìm bài" : "Chọn một chủ đề"}</h2><span>${book.chapters.length} nhóm nội dung</span></div>
      <div class="chapter-grid">${chapters.map(chapter => {
        const title = chapter.title.replace(/^Chương [IVX]+\.\s*/, "");
        const chapterLabel = chapter.title.match(/^Chương [IVX]+/)?.[0] || (chapter.lessons.every(lesson => lesson.kind === "review") ? "ÔN TẬP" : "THỰC HÀNH");
        return `<section class="chapter-card"><a class="chapter-art" href="${url(route.grade, route.volume, chapter.lessons[0].id)}" aria-label="Học ${escape(title)}">${currentVisuals().chapter(chapter)}</a><div class="chapter-top"><div><small>${escape(chapterLabel)} · ${chapter.lessons.length} bài</small><h3>${escape(title)}</h3></div><a class="chapter-go" href="${url(route.grade, route.volume, chapter.lessons[0].id)}" aria-label="Mở ${escape(title)}">→</a></div></section>`;
      }).join("")}</div>
      ${chapters.length ? "" : '<div class="empty-state"><h2>Chưa tìm thấy bài phù hợp</h2><p>Em thử tên chủ đề ngắn hơn hoặc chuyển sang tập còn lại. Có thể tìm không dấu.</p><button class="secondary" data-action="clear-search">Xóa từ khóa</button></div>'}
      <div class="learn-path" aria-label="Cách học"><div><svg viewBox="0 0 60 45" aria-hidden="true"><path d="M5 23Q30-8 55 23Q30 54 5 23Z"/><circle cx="30" cy="23" r="8"/></svg><span>Nhìn hình</span></div><span aria-hidden="true">→</span><div><svg viewBox="0 0 60 45" aria-hidden="true"><path d="M16 32L39 9L48 18L25 41L13 44Z"/><path d="M34 14L43 23"/></svg><span>Thử làm</span></div><span aria-hidden="true">→</span><div><svg viewBox="0 0 60 45" aria-hidden="true"><circle cx="30" cy="23" r="19"/><path d="M19 23L27 31L42 15"/></svg><span>Kiểm tra</span></div></div>`;
  }

  function renderUnavailable() {
    content.innerHTML = `<div class="breadcrumb">Tủ sách <span>/</span> Lớp ${route.grade} <span>/</span> Tập ${route.volume}</div><section class="empty-state"><div class="empty-symbol" aria-hidden="true">▤</div><span class="eyebrow">CHƯA NẠP ĐƯỢC TÀI LIỆU</span><h1>Toán ${route.grade} · Tập ${route.volume}</h1><p>Hãy giữ các tệp dữ liệu, định dạng toán và hình minh họa cùng thư mục với index.html, hoặc mở bản goc-toan.html đã gộp.</p><a class="primary" href="${url(6, 1)}">Về Toán lớp 6 <span aria-hidden="true">→</span></a></section>`;
  }

  function renderLesson(book, lesson) {
    const lessons = allLessons(book);
    const index = lessons.indexOf(lesson);
    const chapter = book.chapters.find(item => item.lessons.includes(lesson));
    if (typeof lesson.definition !== "string" || !lesson.definition.trim()) {
      throw new Error(`Bài ${lesson.id} chưa có định nghĩa ngắn.`);
    }
    const midpointPilot = route.grade === 6 && lesson.id === "v2-b35";
    const definitionVisual = midpointPilot
      ? currentVisuals().definition(lesson)
      : geometryDefinitions.render(route.grade, lesson) || currentVisuals().definition?.(lesson) || "";
    content.innerHTML = `<div class="breadcrumb"><a href="${url(route.grade, route.volume)}">Toán ${route.grade} · Tập ${route.volume}</a><span>/</span>${escape(chapter.title)}</div>
      <article><header class="lesson-header"><span class="tag">${lesson.kind === "review" ? "ÔN TẬP" : lesson.kind === "activity" ? "THỰC HÀNH" : `BÀI ${lesson.number}`}</span><h1>${escape(lesson.title)}</h1><div class="lesson-meta"><span>SGK · Trang ${lesson.page}</span><span>·</span><span>2 ví dụ</span></div></header>
      <section class="lesson-definition" aria-label="Định nghĩa ngắn"><span>ĐỊNH NGHĨA NGẮN</span><p>${format(lesson.definition)}</p>${definitionVisual}</section>
      <section class="visual-lesson"><h2><span class="step-number">01</span> Nhìn hình, hiểu bài</h2>${currentVisuals().lesson(lesson, chapter)}</section>
      ${lesson.theory.some(concept => concept.formula) ? `<div class="key-formulas" aria-label="Công thức cần nhớ">${lesson.theory.filter(concept => concept.formula).map(concept => `<div><small>${escape(concept.title)}</small><div class="formula">${format(concept.formula)}</div></div>`).join("")}</div>` : ""}
      <details class="lesson-notes"><summary>Lời giảng & quy tắc <span>Mở xem chi tiết</span></summary><div class="notes-body"><p class="intro">${format(lesson.intro)}</p><section class="goals"><h2>Mục tiêu</h2><ul>${lesson.goals.map(goal => `<li>${format(goal)}</li>`).join("")}</ul></section>${lesson.theory.map(concept => `<div class="concept"><h3>${escape(concept.title)}</h3><p>${format(concept.text)}</p>${concept.formula ? `<div class="formula">${format(concept.formula)}</div>` : ""}</div>`).join("")}<aside class="tip"><h2>Đừng nhầm nhé</h2>${format(lesson.tip)}</aside></div></details>
      <section class="lesson-section examples-section"><h2><span class="step-number">02</span> Thử làm</h2><div class="example-grid">${lesson.examples.map((example, exampleIndex) => `<div class="example"><span class="example-label">VÍ DỤ ${exampleIndex + 1}</span><h3>${format(example.question)}</h3>${exerciseVisuals.render(route.grade, lesson, "example", exampleIndex)}<details><summary>Xem cách giải</summary><div class="solution"><ol>${example.steps.map(step => `<li>${format(step)}</li>`).join("")}</ol><div class="answer"><strong>Kết quả: </strong>${format(example.answer)}</div></div></details></div>`).join("")}</div></section>
      <section class="lesson-section quiz"><h2><span class="step-number">03</span> Chọn đáp án</h2><p class="quiz-question">${format(lesson.quiz.question)}</p>${exerciseVisuals.render(route.grade, lesson, "quiz")}<div class="quiz-options">${lesson.quiz.options.map((option, optionIndex) => `<button class="quiz-option" data-answer="${optionIndex}" aria-pressed="false"><span class="choice-letter">${String.fromCharCode(65 + optionIndex)}</span><span class="choice-value">${format(option)}</span></button>`).join("")}</div><div id="quiz-feedback" role="status" hidden></div></section>
      <div class="lesson-actions"><button class="primary" data-action="complete">${completed.has(lesson.id) ? "✓ Đã học bài này · Bỏ đánh dấu" : "✓ Đánh dấu đã học bài này"}</button><button class="print-button" data-action="print">In bài học / Lưu PDF</button></div>
      <nav class="page-nav" aria-label="Bài trước và bài sau">${index > 0 ? `<a href="${url(route.grade, route.volume, lessons[index - 1].id)}"><small>← BÀI TRƯỚC</small>${escape(label(lessons[index - 1]))}</a>` : ""}${index < lessons.length - 1 ? `<a href="${url(route.grade, route.volume, lessons[index + 1].id)}"><small>BÀI TIẾP THEO →</small>${escape(label(lessons[index + 1]))}</a>` : `<a href="${url(route.grade, route.volume === 1 ? 2 : 1)}"><small>${route.volume === 1 ? "SANG TẬP 2" : "ÔN LẠI TẬP 1"} →</small>Tiếp tục hành trình học toán</a>`}</nav></article>`;
    const disposeGeometry = geometryDefinitions.mount(content);
    const disposeExisting = currentVisuals().mountDefinition?.(content) || (() => {});
    disposeDefinition = () => { disposeGeometry(); disposeExisting(); };
    if (answers.has(lesson.id)) showAnswer(lesson, answers.get(lesson.id));
  }

  function showAnswer(lesson, selected) {
    answers.set(lesson.id, selected);
    document.querySelectorAll(".quiz-option").forEach((button, index) => {
      button.classList.toggle("selected", index === selected);
      button.setAttribute("aria-pressed", String(index === selected));
    });
    const correct = selected === lesson.quiz.answer;
    const feedback = document.getElementById("quiz-feedback");
    feedback.className = `quiz-feedback${correct ? "" : " incorrect"}`;
    feedback.innerHTML = format(correct ? `Đúng rồi! ${lesson.quiz.explanation}` : "Chưa đúng rồi. Em đọc lại kiến thức hoặc lời giải ví dụ rồi thử chọn đáp án khác nhé.");
    feedback.hidden = false;
  }

  function render() {
    disposeDefinition();
    disposeDefinition = () => {};
    const book = currentBook();
    renderNavigation(book);
    if (!book) renderUnavailable();
    else if (route.lessonId) {
      const lesson = allLessons(book).find(item => item.id === route.lessonId);
      if (lesson) renderLesson(book, lesson);
      else {
        route.lessonId = "";
        history.replaceState(null, "", url(route.grade, route.volume));
        showNotice("Không tìm thấy bài ở đường dẫn này. Em hãy chọn lại bài từ mục lục.", "route");
        renderNavigation(book);
        renderOverview(book);
      }
    } else renderOverview(book);
    const activeLesson = allLessons(book).find(item => item.id === route.lessonId);
    const title = activeLesson ? activeLesson.title : `Toán ${route.grade} · Tập ${route.volume}`;
    document.title = `${title} | Góc Toán`;
    document.querySelector(".site-footer").textContent = `Theo chủ đề SGK Toán ${route.grade} · Kết nối tri thức. Định nghĩa, hình minh họa và ví dụ tự soạn.`;
  }

  function readRoute() {
    if (notice.dataset.category === "route") {
      notice.hidden = true;
      notice.textContent = "";
    }
    const match = location.hash.match(/^#lop-([6-9])\/tap-([12])(?:\/([a-z0-9-]+))?$/);
    const next = match ? { grade: Number(match[1]), volume: Number(match[2]), lessonId: match[3] || "" } : { grade: 6, volume: 1, lessonId: "" };
    if (!match && location.hash) showNotice("Đường dẫn chưa hợp lệ. Đã mở tổng quan Toán 6, tập 1.", "route");
    if (route.grade !== next.grade || route.volume !== next.volume) search.value = "";
    route = next;
    render();
  }

  search.addEventListener("input", () => {
    const book = currentBook();
    renderNavigation(book);
    if (book && !route.lessonId) renderOverview(book);
  });
  document.querySelector(".skip-link").addEventListener("click", event => {
    event.preventDefault();
    const main = document.getElementById("main");
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: "start" });
  });
  content.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.action === "clear-search") {
      search.value = "";
      render();
      search.focus();
      return;
    }
    if (button.dataset.action === "print") {
      window.print();
      return;
    }
    const lesson = allLessons(currentBook()).find(item => item.id === route.lessonId);
    if (!lesson) return;
    if (button.dataset.answer !== undefined) showAnswer(lesson, Number(button.dataset.answer));
    if (button.dataset.action === "complete") {
      if (completed.has(lesson.id)) completed.delete(lesson.id);
      else completed.add(lesson.id);
      try {
        localStorage.setItem(progressKey, JSON.stringify([...completed]));
      } catch (error) {
        if (error.name === "SecurityError" || error.name === "QuotaExceededError") {
          showNotice("Trình duyệt không cho lưu tiến độ. Đánh dấu của em chỉ được giữ trong phiên học này.");
        } else {
          throw error;
        }
      }
      button.textContent = completed.has(lesson.id) ? "✓ Đã học bài này · Bỏ đánh dấu" : "✓ Đánh dấu đã học bài này";
      renderNavigation(currentBook());
    }
  });
  let printDetails = [];
  window.addEventListener("beforeprint", () => {
    printDetails = [...content.querySelectorAll("article details")].map(element => ({ element, open: element.open }));
    printDetails.forEach(({ element }) => { element.open = true; });
  });
  window.addEventListener("afterprint", () => {
    printDetails.forEach(({ element, open }) => { element.open = open; });
    printDetails = [];
  });
  window.addEventListener("hashchange", () => {
    readRoute();
    document.getElementById("main").focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 800px)").matches && route.lessonId) {
      document.getElementById("main").scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  });
  readRoute();
})();
