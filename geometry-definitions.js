(() => {
  "use strict";

  const registries = new Map();
  const mounted = new WeakMap();
  let sequence = 0;
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const clamp = t => Math.max(0, Math.min(1, t));
  const snapshotProgress = spec => spec.printProgress ?? 0.5;
  const loops = spec => spec.loop !== false;

  function register(grade, registry) {
    if (!Number.isInteger(Number(grade)) || !registry || typeof registry !== "object" || Array.isArray(registry)) {
      throw new TypeError("GeometryDefinitions: lớp hoặc danh sách không hợp lệ.");
    }
    const key = Number(grade);
    const entries = Object.entries(registry);
    const existing = registries.get(key) || Object.create(null);
    for (const [id, spec] of entries) {
      if (!id || Object.hasOwn(existing, id) || !spec || typeof spec.title !== "string" ||
          !spec.title.trim() || typeof spec.frame !== "function" ||
          (spec.duration !== undefined && (!Number.isFinite(spec.duration) || spec.duration <= 0)) ||
          (spec.loop !== undefined && typeof spec.loop !== "boolean") ||
          (spec.interactive !== undefined && (typeof spec.interactive !== "string" || !spec.interactive.trim())) ||
          (spec.printProgress !== undefined && (!Number.isFinite(spec.printProgress) || spec.printProgress < 0 || spec.printProgress > 1))) {
        throw new TypeError(`GeometryDefinitions: định nghĩa không hợp lệ hoặc trùng: ${grade}/${id}.`);
      }
    }
    const next = Object.assign(Object.create(null), existing);
    entries.forEach(([id, spec]) => { next[id] = Object.freeze({ ...spec }); });
    registries.set(key, Object.freeze(next));
  }

  function frameAt(spec, t) {
    const frame = spec.frame(clamp(t));
    if (!frame || typeof frame.body !== "string" || typeof frame.caption !== "string") {
      throw new TypeError(`GeometryDefinitions: frame không hợp lệ: ${spec.title}.`);
    }
    return frame;
  }

  function render(grade, lesson) {
    const spec = registries.get(Number(grade))?.[lesson.id];
    if (!spec) return "";
    const id = `geometry-definition-${++sequence}`;
    const initial = frameAt(spec, 0);
    const print = frameAt(spec, snapshotProgress(spec));
    const svg = (frame, describedBy) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" role="img" aria-label="${escape(spec.title)}" aria-describedby="${describedBy}">${frame.body}</svg>`;
    return `<figure class="geometry-definition" data-geometry-grade="${Number(grade)}" data-geometry-lesson="${escape(lesson.id)}" aria-labelledby="${id}-title">
      <figcaption id="${id}-title">${escape(spec.title)}</figcaption>
      <div class="geometry-definition-screen">
        ${svg(initial, `${id}-caption`)}
        <p id="${id}-caption" data-geometry-caption>${escape(initial.caption)}</p>
        <div class="geometry-definition-controls">
          <button type="button" class="secondary" data-geometry-play aria-pressed="false">Phát</button>
          <button type="button" class="secondary" data-geometry-replay>Phát lại</button>
        </div>
        <p class="geometry-definition-help" id="${id}-help">${loops(spec) ? "Hình tự chuyển động và lặp lại; bấm Tạm dừng để xem kỹ." : "Chuyển động chậm, dừng ở hình kết luận."}</p>
        <p class="geometry-definition-help" data-geometry-motion hidden>Đã giảm chuyển động: hình đứng yên ở trạng thái minh họa.</p>
        <span class="geometry-definition-status" data-geometry-status role="status" aria-live="polite" aria-atomic="true"></span>
      </div>
      <div class="geometry-definition-print">${svg(print, `${id}-print-caption`)}<p id="${id}-print-caption">${escape(print.caption)}</p></div>
    </figure>`;
  }

  function mountOne(root) {
    mounted.get(root)?.();
    const spec = registries.get(Number(root.dataset.geometryGrade))[root.dataset.geometryLesson];
    const screen = root.querySelector(".geometry-definition-screen");
    const image = screen.querySelector("svg");
    const caption = screen.querySelector("[data-geometry-caption]");
    const play = screen.querySelector("[data-geometry-play]");
    const replay = screen.querySelector("[data-geometry-replay]");
    const slider = screen.querySelector("[data-geometry-progress]");
    const status = screen.querySelector("[data-geometry-status]");
    const note = screen.querySelector("[data-geometry-motion]");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Looping specs (the default) always animate on their own, without a slider.
    const motion = { get matches() { return motionQuery.matches && !loops(spec); } };
    const printMedia = window.matchMedia("print");
    const duration = Math.max(8000, spec.duration ?? 10000);
    const listeners = [];
    let disposed = false, printing = false, away = false;
    let playing = !motion.matches;
    let raf = null, lastTime = null, lastPaint = -Infinity, elapsed = 0, progress = 0;
    let requestedProgress = null;
    const listen = (target, event, handler) => {
      target.addEventListener(event, handler);
      listeners.push(() => target.removeEventListener(event, handler));
    };
    const announce = prefix => { status.textContent = `${prefix} ${caption.textContent}`; };
    function controls() {
      play.textContent = playing ? "Tạm dừng" : "Phát";
      play.setAttribute("aria-pressed", String(playing));
      play.disabled = motion.matches;
      note.hidden = !motion.matches;
    }
    function paint(t) {
      progress = clamp(t);
      const frame = frameAt(spec, progress);
      image.innerHTML = frame.body;
      caption.textContent = frame.caption;
      if (slider) {
        slider.value = String(Math.round(progress * 100));
        slider.setAttribute("aria-valuetext", `${Math.round(progress * 100)}% — ${frame.caption}`);
      }
    }
    function cancel() {
      if (raf !== null) window.cancelAnimationFrame(raf);
      raf = null;
      lastTime = null;
    }
    const unavailable = () => disposed || document.hidden || printing || printMedia.matches || away;
    function schedule() {
      if (!unavailable() && ((playing && !motion.matches) || requestedProgress !== null) && raf === null) {
        raf = window.requestAnimationFrame(tick);
      }
    }
    function tick(time) {
      raf = null;
      if (unavailable()) { lastTime = null; return; }
      if (requestedProgress !== null) {
        if (time - lastPaint >= 50) {
          paint(requestedProgress);
          lastPaint = time;
          requestedProgress = null;
          elapsed = 800 + progress * (duration - 1600);
          announce("Đã điều chỉnh.");
        }
        schedule();
        return;
      }
      if (!playing || motion.matches) { lastTime = null; return; }
      if (lastTime !== null) elapsed += Math.min(100, Math.max(0, time - lastTime));
      lastTime = time;
      // Hold both endpoints for 0.8 s; normalized frames still cover the full definition.
      if (time - lastPaint >= 50) {
        paint((elapsed - 800) / (duration - 1600));
        lastPaint = time;
        if (elapsed >= duration) {
          if (loops(spec)) {
            // Hold the conclusion for 2.5 s, then restart.
            if (elapsed >= duration + 2500) { elapsed = 0; paint(0); }
            schedule();
            return;
          }
          playing = false;
          controls();
          announce("Kết thúc.");
          lastTime = null;
          return;
        }
      }
      schedule();
    }
    function syncEnvironment() {
      cancel();
      schedule();
    }
    listen(play, "click", () => {
      if (motion.matches) return;
      cancel();
      if (requestedProgress !== null) {
        paint(requestedProgress);
        elapsed = 800 + progress * (duration - 1600);
        requestedProgress = null;
      }
      if (!playing && progress >= 1) { elapsed = 0; paint(0); }
      playing = !playing;
      controls();
      announce(playing ? "Đang phát." : "Đã tạm dừng.");
      schedule();
    });
    listen(replay, "click", () => {
      cancel();
      requestedProgress = null;
      elapsed = 0;
      playing = !motion.matches;
      paint(motion.matches ? snapshotProgress(spec) : 0);
      controls();
      announce(motion.matches ? "Hình minh họa đứng yên." : "Phát lại từ đầu.");
      schedule();
    });
    if (slider) listen(slider, "input", () => {
      cancel();
      playing = false;
      requestedProgress = Number(slider.value) / 100;
      controls();
      schedule();
    });
    listen(motionQuery, "change", () => {
      if (loops(spec)) return;
      cancel();
      requestedProgress = null;
      playing = false;
      if (motion.matches) paint(snapshotProgress(spec));
      elapsed = 800 + progress * (duration - 1600);
      controls();
    });
    listen(document, "visibilitychange", syncEnvironment);
    listen(window, "pagehide", () => { away = true; cancel(); });
    listen(window, "pageshow", () => { away = false; syncEnvironment(); });
    listen(window, "beforeprint", () => { printing = true; cancel(); });
    listen(window, "afterprint", () => { printing = false; syncEnvironment(); });
    listen(printMedia, "change", syncEnvironment);
    paint(motion.matches ? snapshotProgress(spec) : 0);
    controls();
    schedule();
    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      cancel();
      listeners.forEach(remove => remove());
      mounted.delete(root);
    };
    mounted.set(root, cleanup);
    return cleanup;
  }

  window.GeometryDefinitions = Object.freeze({
    register,
    render,
    mount(container) {
      const cleanups = Array.from(container.querySelectorAll("[data-geometry-lesson]"), mountOne);
      return () => cleanups.forEach(cleanup => cleanup());
    },
    getRegistry: grade => registries.get(Number(grade))
  });
})();
