/*
 * Lets exercise snippets carry their own <script>.
 * Snippets are injected with innerHTML, so their <script> tags never run on their own.
 * Use A11yExercise.runScripts as the FIRST check of an exercise: it runs every <script>
 * in the preview with one variable in scope, `root` (the preview element), so the
 * learner's code can find its own elements with root.querySelector(...).
 *
 *   checks: [ A11yExercise.scriptCheck, ...other checks ]
 *
 * Also: A11yExercise.keepFocus(fn) runs a behaviour test and puts focus back where it was,
 * so pressing "Run checks" doesn't leave focus inside the preview.
 * Load after exercise.js.
 */
(function () {
  const A = window.A11yExercise;
  if (!A) throw new Error("Load exercise.js before exercise-scripts.js");

  A.runScripts = function (root) {
    const scripts = Array.from(root.querySelectorAll("script"));
    for (const s of scripts) {
      new Function("root", s.textContent)(root);
    }
    return scripts.length;
  };

  A.scriptCheck = function (root) {
    try {
      const n = A.runScripts(root);
      return n
        ? { pass: true, label: `Your <script> ran (${n})` }
        : { pass: true, warn: true, label: "No <script> found", why: "Behaviour checks below need your script." };
    } catch (e) {
      return { pass: false, label: "Your <script> threw an error", why: e.message };
    }
  };

  A.keepFocus = function (fn) {
    const before = document.activeElement;
    try { return fn(); }
    finally { if (before && before.focus) before.focus({ preventScroll: true }); }
  };

  /* Fire a keydown at the focused element (or `el`) the way a key press would reach JS listeners. */
  A.press = function (key, el) {
    const target = el || document.activeElement;
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  };
})();
