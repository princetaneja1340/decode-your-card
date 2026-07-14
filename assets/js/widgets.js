// Reusable interactive primitives shared by chapter scripts.

const fmtINR = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

// Bind a <input type=range> to a live output + optional gradient fill.
function bindSlider(inputEl, outputEl, formatFn) {
  const update = () => {
    const min = parseFloat(inputEl.min || 0);
    const max = parseFloat(inputEl.max || 100);
    const val = parseFloat(inputEl.value);
    const pct = ((val - min) / (max - min)) * 100;
    inputEl.style.setProperty("--fill", pct + "%");
    if (outputEl) outputEl.textContent = formatFn ? formatFn(val) : val;
  };
  inputEl.addEventListener("input", update);
  update();
  return update;
}

// Animate a number from its current displayed value to a target value.
function animateNumber(el, to, opts = {}) {
  const duration = opts.duration ?? 500;
  const format = opts.format ?? ((n) => Math.round(n).toLocaleString("en-IN"));
  const from = parseFloat(el.dataset.raw || "0");
  const start = performance.now();
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    el.textContent = format(to);
    el.dataset.raw = to;
    return;
  }

  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = from + (to - from) * eased;
    el.textContent = format(val);
    if (t < 1) requestAnimationFrame(frame);
    else el.dataset.raw = to;
  }
  requestAnimationFrame(frame);
}

// Simple tap-to-reveal card group: clicking a card shows its detail panel.
function initTapGroup(groupEl, panelEl, dataMap, renderFn) {
  const cards = groupEl.querySelectorAll("[data-key]");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
      const key = card.dataset.key;
      panelEl.innerHTML = renderFn(dataMap[key]);
      panelEl.classList.remove("detail-panel");
      void panelEl.offsetWidth;
      panelEl.classList.add("detail-panel");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-widget='counter']").forEach((el) => {
    el.dataset.raw = el.textContent.replace(/[^\d.-]/g, "") || "0";
  });
});
