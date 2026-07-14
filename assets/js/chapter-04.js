(function () {
  const inputs = {
    payment: document.getElementById("fPayment"),
    util: document.getElementById("fUtil"),
    history: document.getElementById("fHistory"),
    mix: document.getElementById("fMix"),
    inquiries: document.getElementById("fInquiries"),
  };
  const utilOut = document.getElementById("utilOut");
  const scoreOut = document.getElementById("scoreOut");
  const scoreBand = document.getElementById("scoreBand");

  const paymentFrac = [0.2, 0.6, 1.0];
  const historyFrac = [0.1, 0.4, 0.7, 1.0];
  const mixFrac = [0.3, 0.7, 1.0];
  const inquiriesFrac = [1.0, 0.6, 0.2];

  function utilFraction(util) {
    if (util <= 30) return 1 - (util / 30) * 0.2;
    return Math.max(0, 0.8 - ((util - 30) / 70) * 0.8);
  }

  function computeScore() {
    const p = paymentFrac[inputs.payment.value] * 210;
    const u = utilFraction(parseFloat(inputs.util.value)) * 180;
    const h = historyFrac[inputs.history.value] * 90;
    const m = mixFrac[inputs.mix.value] * 60;
    const i = inquiriesFrac[inputs.inquiries.value] * 60;
    return Math.round(300 + p + u + h + m + i);
  }

  function bandFor(score) {
    if (score < 580) return { label: "Poor", cls: "chip--amber", color: "var(--red)" };
    if (score < 670) return { label: "Fair", cls: "chip--amber", color: "var(--amber)" };
    if (score < 740) return { label: "Good", cls: "chip--violet", color: "var(--violet)" };
    return { label: "Excellent", cls: "chip--green", color: "var(--green)" };
  }

  function recalc() {
    const score = computeScore();
    animateNumber(scoreOut, score, { format: (n) => Math.round(n) });
    const band = bandFor(score);
    scoreBand.textContent = band.label;
    scoreBand.className = "chip " + band.cls;
    scoreOut.style.color = band.color;
  }

  bindSlider(inputs.util, utilOut, (v) => v + "%");
  Object.values(inputs).forEach((el) => el.addEventListener("input", recalc));
  recalc();

  const personas = {
    personaRohan: { payment: 0, util: 85, history: 0, mix: 0, inquiries: 1 },
    personaPriya: { payment: 2, util: 25, history: 1, mix: 1, inquiries: 0 },
    personaArjun: { payment: 2, util: 10, history: 3, mix: 2, inquiries: 0 },
  };

  Object.entries(personas).forEach(([id, profile]) => {
    document.getElementById(id).addEventListener("click", (e) => {
      document.querySelectorAll("#personaRohan, #personaPriya, #personaArjun").forEach((b) => b.classList.remove("is-active"));
      e.currentTarget.classList.add("is-active");
      inputs.payment.value = profile.payment;
      inputs.util.value = profile.util;
      inputs.history.value = profile.history;
      inputs.mix.value = profile.mix;
      inputs.inquiries.value = profile.inquiries;
      Object.values(inputs).forEach((el) => el.dispatchEvent(new Event("input")));
      recalc();
      document.querySelector(".module").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
