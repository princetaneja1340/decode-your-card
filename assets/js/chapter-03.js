(function () {
  const balanceEl = document.getElementById("balance");
  const aprEl = document.getElementById("apr");
  const fixedEl = document.getElementById("fixedAmount");
  const fixedControl = document.getElementById("fixedControl");
  const modeButtons = document.querySelectorAll("[data-mode]");

  let mode = "min";

  bindSlider(balanceEl, document.getElementById("balanceOut"), fmtINR);
  bindSlider(aprEl, document.getElementById("aprOut"), (v) => v + "%");
  bindSlider(fixedEl, document.getElementById("fixedOut"), fmtINR);

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mode = btn.dataset.mode;
      fixedControl.style.display = mode === "fixed" ? "block" : "none";
      recalc();
    });
  });

  function simulate(balance, apr, mode, fixedAmount) {
    const monthlyRate = apr / 100 / 12;

    if (mode === "full") {
      return {
        months: 1,
        totalInterest: 0,
        totalPaid: balance,
        stuck: false,
      };
    }

    let bal = balance;
    let totalInterest = 0;
    let totalPaid = 0;
    let months = 0;
    const CAP = 600; // 50 years safety cap

    while (bal > 1 && months < CAP) {
      const interest = bal * monthlyRate;
      let payment;
      if (mode === "min") {
        payment = Math.max(bal * 0.05, 500);
      } else {
        payment = fixedAmount;
      }
      payment = Math.min(payment, bal + interest);
      const principal = payment - interest;

      if (principal <= 0) {
        return { months, totalInterest, totalPaid, stuck: true };
      }

      bal -= principal;
      totalInterest += interest;
      totalPaid += payment;
      months++;
    }

    return { months, totalInterest, totalPaid, stuck: months >= CAP };
  }

  const els = {
    months: document.getElementById("statMonths"),
    interest: document.getElementById("statInterest"),
    total: document.getElementById("statTotal"),
    pct: document.getElementById("statPct"),
    segPrincipal: document.getElementById("segPrincipal"),
    segInterest: document.getElementById("segInterest"),
    legPrincipalPct: document.getElementById("legPrincipalPct"),
    legInterestPct: document.getElementById("legInterestPct"),
    summary: document.getElementById("trapSummary"),
  };

  function recalc() {
    const balance = parseFloat(balanceEl.value);
    const apr = parseFloat(aprEl.value);
    const fixedAmount = parseFloat(fixedEl.value);
    const result = simulate(balance, apr, mode, fixedAmount);

    if (result.stuck && mode !== "full") {
      els.months.textContent = "Never";
      els.months.dataset.raw = "0";
      animateNumber(els.interest, result.totalInterest, { format: (n) => fmtINR(n) + "+" });
      animateNumber(els.total, result.totalPaid, { format: (n) => fmtINR(n) + "+" });
      els.pct.textContent = "∞";
      els.summary.innerHTML = `<strong style="color:var(--red);">This payment doesn't even cover the interest.</strong> At ${apr}% APR on ${fmtINR(balance)}, your balance will grow forever instead of shrinking. Raise your payment above ${fmtINR(balance * (apr / 100 / 12))} just to break even.`;
    } else {
      const years = result.months / 12;
      const monthsLabel =
        mode === "full"
          ? "Same month"
          : years >= 1
          ? years.toFixed(1) + " yrs"
          : result.months + " mo";
      els.months.textContent = monthsLabel;
      els.months.dataset.raw = result.months;

      animateNumber(els.interest, result.totalInterest, { format: fmtINR });
      animateNumber(els.total, result.totalPaid, { format: fmtINR });

      const pct = balance > 0 ? (result.totalInterest / balance) * 100 : 0;
      els.pct.textContent = "+" + Math.round(pct) + "%";

      const principalPct = result.totalPaid > 0 ? (balance / result.totalPaid) * 100 : 100;
      const interestPct = 100 - principalPct;
      els.segPrincipal.style.width = principalPct + "%";
      els.segInterest.style.width = interestPct + "%";
      els.legPrincipalPct.textContent = Math.round(principalPct) + "%";
      els.legInterestPct.textContent = Math.round(interestPct) + "%";

      if (mode === "full") {
        els.summary.innerHTML = `<strong style="color:var(--green);">Zero interest.</strong> Pay ${fmtINR(balance)} in full before the due date and the bank earns nothing extra from you on this balance.`;
      } else {
        els.summary.innerHTML = `The trap: paying this way, you'll be in debt for <strong>${monthsLabel}</strong> and pay <strong style="color:var(--amber);">${fmtINR(result.totalInterest)}</strong> in interest — that's <strong>+${Math.round(pct)}%</strong> on top of what you originally owed.`;
      }
    }
  }

  [balanceEl, aprEl, fixedEl].forEach((el) => el.addEventListener("input", recalc));
  recalc();
})();
