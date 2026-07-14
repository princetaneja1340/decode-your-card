(function () {
  const destinations = [
    { key: "usa", flag: "🇺🇸", name: "USA", code: "USD", rate: 83 },
    { key: "uk", flag: "🇬🇧", name: "UK", code: "GBP", rate: 105 },
    { key: "japan", flag: "🇯🇵", name: "Japan", code: "JPY", rate: 0.55 },
    { key: "sg", flag: "🇸🇬", name: "Singapore", code: "SGD", rate: 62 },
    { key: "uae", flag: "🇦🇪", name: "UAE", code: "AED", rate: 22.5 },
    { key: "thai", flag: "🇹🇭", name: "Thailand", code: "THB", rate: 2.4 },
  ];

  let dest = destinations[0];
  let cardType = "regular";
  let dccChoice = "local";

  const destGrid = document.getElementById("destGrid");
  destinations.forEach((d, i) => {
    const btn = document.createElement("button");
    btn.className = "pick-card" + (i === 0 ? " seen" : "");
    btn.innerHTML = `<div class="icon">${d.flag}</div><div class="title">${d.name}</div><div class="caption">${d.code} · ₹${d.rate.toFixed(2)}</div>`;
    btn.addEventListener("click", () => {
      dest = d;
      destGrid.querySelectorAll(".pick-card").forEach((c) => c.classList.remove("seen"));
      btn.classList.add("seen");
      recalc();
    });
    destGrid.appendChild(btn);
  });

  document.querySelectorAll("[data-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-card]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cardType = btn.dataset.card;
      recalc();
    });
  });
  document.querySelectorAll("[data-dcc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-dcc]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      dccChoice = btn.dataset.dcc;
      recalc();
    });
  });

  const spendEl = document.getElementById("spend");
  bindSlider(spendEl, document.getElementById("spendOut"), (v) => Math.round(v).toLocaleString("en-IN"));
  spendEl.addEventListener("input", recalc);

  const FOREX = 0.035;
  const GST = 0.18;
  const DCC = 0.065;

  function cost(base, card, dcc) {
    let c = base;
    if (card === "regular") c *= 1 + FOREX * (1 + GST);
    if (dcc === "inr") c *= 1 + DCC;
    return c;
  }

  const els = {
    your: document.getElementById("yourCost"),
    worst: document.getElementById("worstCost"),
    saved: document.getElementById("savedAmount"),
    note: document.getElementById("tripNote"),
  };

  function recalc() {
    const spend = parseFloat(spendEl.value);
    const base = spend * dest.rate;
    const yourCost = cost(base, cardType, dccChoice);
    const worstCost = cost(base, "regular", "inr");
    const saved = worstCost - yourCost;

    animateNumber(els.your, yourCost, { format: fmtINR });
    animateNumber(els.worst, worstCost, { format: fmtINR });
    animateNumber(els.saved, saved, { format: fmtINR });

    const isOptimal = cardType === "zeroforex" && dccChoice === "local";
    els.note.innerHTML = isOptimal
      ? `<strong style="color:var(--green);">Best possible combo.</strong> Zero-forex card + paying in ${dest.code} — you're only paying the real conversion cost, nothing extra.`
      : `Switching to a zero-forex card and paying in ${dest.code} instead of INR would save you <strong style="color:var(--green);">${fmtINR(worstCost - base)}</strong> on this trip alone.`;
  }

  recalc();
})();
