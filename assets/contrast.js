/*
 * Contrast helpers + an interactive contrast checker.
 *
 * Formula from WCAG 2.2 (definitions of "relative luminance" and "contrast ratio"):
 *   channel c = sRGB value / 255;  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ^ 2.4
 *   L = 0.2126 R + 0.7152 G + 0.0722 B
 *   ratio = (L_lighter + 0.05) / (L_darker + 0.05)          (not rounded before comparing)
 * https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
 *
 * API (window.Contrast):
 *   Contrast.parse("#777" | "#777777" | "rgb(1,2,3)" | "rgba(1,2,3,0.5)") -> {r,g,b,a} or null
 *   Contrast.luminance({r,g,b}) -> 0..1
 *   Contrast.ratio(colorA, colorB) -> number (colors as strings or {r,g,b})
 *   Contrast.format(ratio) -> "4.48:1" (truncated, never rounded up)
 *   Contrast.backgroundOf(el) -> first non-transparent computed background up the tree (default white)
 *   Contrast.mount(host, { fg, bg }) -> interactive checker with colour pickers and AA verdicts
 */
(function () {
  const C = {};

  C.parse = function (input) {
    if (!input) return null;
    if (typeof input === "object") return input;
    const s = String(input).trim().toLowerCase();
    let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
    if (m) {
      let h = m[1];
      if (h.length === 3) h = h.split("").map(c => c + c).join("");
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 };
    }
    m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/);
    if (m) {
      let a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      return { r: +m[1], g: +m[2], b: +m[3], a };
    }
    return null;
  };

  const lin = v => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  C.luminance = ({ r, g, b }) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);

  C.ratio = function (a, b) {
    const A = C.parse(a), B = C.parse(b);
    if (!A || !B) return NaN;
    const la = C.luminance(A), lb = C.luminance(B);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };

  // Two decimals, unless rounding would push a failing value up to a threshold (4.4995 -> "4.499:1", not "4.50:1").
  // WCAG thresholds are compared against the unrounded ratio.
  C.format = function (r) {
    const two = r.toFixed(2);
    const crosses = [3, 4.5, 7].some(t => r < t && parseFloat(two) >= t);
    return (crosses ? (Math.floor(r * 1000) / 1000).toFixed(3) : two) + ":1";
  };

  C.toHex = function (c) {
    const p = C.parse(c);
    if (!p) return "#000000";
    return "#" + [p.r, p.g, p.b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
  };

  C.backgroundOf = function (el) {
    let n = el;
    while (n && n.nodeType === 1) {
      const bg = C.parse(getComputedStyle(n).backgroundColor);
      if (bg && bg.a > 0) return bg;
      n = n.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  C.mount = function (host, opts) {
    opts = opts || {};
    const id = host.id || "cc" + Math.random().toString(36).slice(2, 7);
    host.classList.add("contrast-checker");
    host.innerHTML = `
      <div class="cc-inputs">
        <div class="cc-field">
          <label for="${id}-fg">Text colour</label>
          <div class="cc-pair">
            <input type="color" id="${id}-fgp" aria-label="Text colour picker">
            <input type="text" id="${id}-fg" spellcheck="false" autocomplete="off">
          </div>
        </div>
        <div class="cc-field">
          <label for="${id}-bg">Background colour</label>
          <div class="cc-pair">
            <input type="color" id="${id}-bgp" aria-label="Background colour picker">
            <input type="text" id="${id}-bg" spellcheck="false" autocomplete="off">
          </div>
        </div>
        <button type="button" class="btn secondary" data-swap>Swap</button>
      </div>
      <div class="cc-sample" data-sample>
        <p class="cc-normal">Normal text, 16px. The quick brown fox.</p>
        <p class="cc-large">Large text, 24px</p>
        <span class="cc-ui" aria-hidden="true">UI border</span>
      </div>
      <p class="cc-ratio" aria-live="polite" data-ratio></p>
      <ul class="checks" data-verdicts aria-label="WCAG verdicts"></ul>`;
    const fg = host.querySelector(`#${id}-fg`), bg = host.querySelector(`#${id}-bg`);
    const fgp = host.querySelector(`#${id}-fgp`), bgp = host.querySelector(`#${id}-bgp`);
    const sample = host.querySelector("[data-sample]"), out = host.querySelector("[data-ratio]"), list = host.querySelector("[data-verdicts]");
    fg.value = opts.fg || "#777777"; bg.value = opts.bg || "#ffffff";

    function update(from) {
      if (from === "picker") { fg.value = fgp.value; bg.value = bgp.value; }
      const f = C.parse(fg.value), b = C.parse(bg.value);
      if (!f || !b) { out.textContent = "Enter colours as #rgb, #rrggbb or rgb(r, g, b)."; return; }
      fgp.value = C.toHex(f); bgp.value = C.toHex(b);
      sample.style.color = fg.value; sample.style.background = bg.value; sample.querySelector(".cc-ui").style.borderColor = fg.value;
      const r = C.ratio(f, b);
      out.textContent = "Contrast ratio " + C.format(r);
      const rows = [
        [r >= 4.5, "Normal text needs 4.5:1 (1.4.3, AA)"],
        [r >= 3, "Large text (24px, or about 18.67px bold) needs 3:1 (1.4.3, AA)"],
        [r >= 3, "UI component borders, focus rings and meaningful icons need 3:1 (1.4.11, AA)"],
        [r >= 7, "Normal text at AAA needs 7:1 (1.4.6, AAA, optional)"],
      ];
      list.innerHTML = rows.map(([ok, t]) => `<li class="${ok ? "pass" : "fail"}">${ok ? "Passes" : "Fails"}: ${t}</li>`).join("");
    }
    [fg, bg].forEach(i => i.addEventListener("input", () => update("text")));
    [fgp, bgp].forEach(i => i.addEventListener("input", () => update("picker")));
    host.querySelector("[data-swap]").addEventListener("click", () => { const t = fg.value; fg.value = bg.value; bg.value = t; update("text"); });
    update("text");
    return { update };
  };

  if (typeof module !== "undefined" && module.exports) module.exports = C;
  if (typeof window !== "undefined") window.Contrast = C;
})();
