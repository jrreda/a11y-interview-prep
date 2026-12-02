/*
 * Code-fix exercise component + small a11y check helpers.
 *
 * Usage:
 *   <div class="exercise" id="ex1"></div>
 *   <script src="../assets/exercise.js"></script>
 *   <script>
 *     A11yExercise.mount(document.getElementById("ex1"), {
 *       starter: "<div>…</div>",
 *       solution: "<button>…</button>",          // optional, shown on demand
 *       globals: { save() { … } },               // functions the snippet's inline handlers call
 *       checks: [ (root, A) => ({ pass, label, why, warn }) ]
 *     });
 *   </script>
 *
 * The learner edits HTML, presses "Run checks", the snippet renders live in the preview
 * (so they can Tab into it and press keys), and each check reports pass / fail / warning.
 */
(function () {
  const A = {};

  /* Simplified accessible-name computation, in the order the APG lists
     (https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/):
       1 aria-labelledby  2 aria-label  3 native (<label>, alt)  4 content (roles named from content)
       5 fallback: title, then placeholder.
     Returns { name, source }. The real algorithm is the W3C "Accessible Name and Description Computation" spec. */
  const NAME_FROM_CONTENT = ["button", "link", "checkbox", "radio", "tab", "menuitem", "option", "heading", "cell", "switch"];
  const squash = s => String(s).replace(/\s+/g, " ").trim();

  A.nameSource = function (el) {
    const doc = el.ownerDocument;
    const lb = el.getAttribute("aria-labelledby");
    if (lb) {
      const t = squash(lb.split(/\s+/).map(id => doc.getElementById(id)).filter(Boolean).map(n => n.textContent).join(" "));
      if (t) return { name: t, source: "aria-labelledby" };
    }
    const al = squash(el.getAttribute("aria-label") || "");
    if (al) return { name: al, source: "aria-label" };
    if (el.labels && el.labels.length) {
      const t = squash(Array.from(el.labels).map(l => A.nameFromContent(l)).join(" "));
      if (t) return { name: t, source: "label element" };
    }
    if (el.tagName === "IMG" && el.hasAttribute("alt")) return { name: squash(el.getAttribute("alt")), source: "alt" };
    if (NAME_FROM_CONTENT.includes(A.role(el))) {
      const t = squash(A.nameFromContent(el));
      if (t) return { name: t, source: "content" };
    }
    const title = squash(el.getAttribute("title") || "");
    if (title) return { name: title, source: "title (fallback)" };
    const ph = squash(el.getAttribute("placeholder") || "");
    if (ph) return { name: ph, source: "placeholder (fallback)" };
    return { name: "", source: "none" };
  };
  A.accessibleName = el => A.nameSource(el).name;

  /* The text a sighted user sees on or beside the control (for 2.5.3 Label in Name).
     Buttons and links: their visible content. Form fields: their <label> text. */
  A.visibleText = function (el) {
    const vis = node => {
      if (node.nodeType === 3) return node.textContent;
      if (node.nodeType !== 1) return "";
      if (node.getAttribute("aria-hidden") === "true" || node.hidden || node.classList.contains("visually-hidden")) return "";
      if (node.tagName === "svg") return "";
      if (node.tagName === "IMG") return node.getAttribute("alt") || "";
      return Array.from(node.childNodes).map(vis).join("");
    };
    if (el.labels && el.labels.length) return squash(Array.from(el.labels).map(vis).join(" "));
    if (NAME_FROM_CONTENT.includes(A.role(el))) return squash(vis(el));
    return "";
  };
  A.nameFromContent = function (node) {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1) return "";
    if (node.getAttribute("aria-hidden") === "true" || node.hidden) return "";
    const tag = node.tagName.toLowerCase();
    if (tag === "img") return node.getAttribute("alt") || "";
    const al = node.getAttribute("aria-label");
    if (al && al.trim()) return " " + al.trim() + " ";
    if (tag === "svg") {
      const title = node.querySelector("title");
      return title ? " " + title.textContent.trim() + " " : "";
    }
    return Array.from(node.childNodes).map(A.nameFromContent).join("");
  };

  /* Role a control exposes, simplified. */
  A.role = function (el) {
    const explicit = el.getAttribute("role");
    if (explicit) return explicit.split(/\s+/)[0];
    const tag = el.tagName.toLowerCase();
    if (tag === "button") return "button";
    if (tag === "a" && el.hasAttribute("href")) return "link";
    if (tag === "input") {
      const t = (el.getAttribute("type") || "text").toLowerCase();
      return ({ button: "button", submit: "button", reset: "button", checkbox: "checkbox", radio: "radio" })[t] || "textbox";
    }
    return "generic";
  };

  A.isFocusable = function (el) {
    if (el.disabled) return false;
    const ti = el.getAttribute("tabindex");
    if (ti !== null) return parseInt(ti, 10) >= 0;
    return el.matches("button, a[href], input, select, textarea, summary");
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }

  A.mount = function (host, opts) {
    const id = host.id || ("ex" + Math.random().toString(36).slice(2, 7));
    host.innerHTML = `
      <div class="exercise-grid">
        <div class="exercise-pane">
          <h3><label for="${id}-code">Your code (editable)</label></h3>
          <textarea class="code" id="${id}-code" spellcheck="false"></textarea>
          <div class="actions">
            <button type="button" class="btn" data-run>Run checks</button>
            <button type="button" class="btn secondary" data-reset>Reset</button>
            ${opts.solution ? '<button type="button" class="btn secondary" data-solution>Show a solution</button>' : ""}
          </div>
        </div>
        <div class="exercise-pane">
          <h3 id="${id}-pv">Live preview: Tab into it and press Enter / Space</h3>
          <div class="preview" data-preview role="region" aria-labelledby="${id}-pv"></div>
          <h3 id="${id}-lg">What your code did</h3>
          <ul class="log" data-log aria-labelledby="${id}-lg" aria-live="polite"></ul>
          <h3 id="${id}-ck" style="margin-top:1rem">Checks</h3>
          <ul class="checks" data-checks aria-labelledby="${id}-ck" aria-live="polite"></ul>
        </div>
      </div>`;
    const ta = host.querySelector("textarea");
    const preview = host.querySelector("[data-preview]");
    const log = host.querySelector("[data-log]");
    const list = host.querySelector("[data-checks]");
    ta.value = opts.starter.trim();

    // Expose snippet globals, with logging so the learner sees how each call happened.
    Object.entries(opts.globals || {}).forEach(([name, fn]) => {
      window[name] = function () {
        const ev = window.event;
        const how = ev ? (ev.detail === 0 && ev.type === "click" ? "keyboard (Enter/Space)" : ev.type === "click" ? "mouse click" : ev.type) : "call";
        const li = document.createElement("li");
        li.textContent = `${name}() ran via ${how}`;
        log.appendChild(li);
        log.scrollTop = log.scrollHeight;
        return fn.apply(this, arguments);
      };
    });

    function run() {
      preview.innerHTML = ta.value;
      list.innerHTML = "";
      let allPass = true;
      opts.checks.forEach(check => {
        let r;
        try { r = check(preview, A); } catch (e) { r = { pass: false, label: "Check crashed: " + e.message }; }
        const li = document.createElement("li");
        li.className = r.pass ? (r.warn ? "warn" : "pass") : "fail";
        if (!r.pass) allPass = false;
        li.innerHTML = esc(r.label) + (r.why ? `<span class="why">${esc(r.why)}</span>` : "");
        list.appendChild(li);
      });
      const li = document.createElement("li");
      li.className = allPass ? "pass" : "fail";
      li.innerHTML = allPass
        ? "<strong>All checks pass.</strong><span class=\"why\">Now prove it by hand: Tab into the preview and press Enter, then Space, on each control.</span>"
        : "<strong>Not there yet.</strong> Fix the ✗ items and run again.";
      list.appendChild(li);
    }

    host.querySelector("[data-run]").addEventListener("click", run);
    host.querySelector("[data-reset]").addEventListener("click", () => { ta.value = opts.starter.trim(); log.innerHTML = ""; run(); });
    const sol = host.querySelector("[data-solution]");
    if (sol) sol.addEventListener("click", () => { ta.value = opts.solution.trim(); run(); });
    run();
  };

  window.A11yExercise = A;
})();
