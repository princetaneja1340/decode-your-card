(function () {
  const fees = [
    {
      key: "annual",
      icon: "📅",
      title: "Annual Fee",
      caption: "The yearly cost of holding the card",
      body: "Charged once a year, often waived if you spend above a threshold (e.g. ₹1L/year). Ranges from ₹0 (lifetime free cards) to ₹10,000+ (super-premium cards). Check your card's waiver clause before your renewal date — call and ask if you're close.",
    },
    {
      key: "late",
      icon: "⏰",
      title: "Late Payment Fee",
      caption: "The penalty for missing your due date",
      body: "Tiered by balance — typically ₹100 for tiny balances up to ₹1,300+ for large ones. It hits the moment you cross midnight on the due date, even by a few minutes. Interest also starts accruing from your original purchase dates, not from today.",
    },
    {
      key: "cash",
      icon: "💸",
      title: "Cash Advance Fee",
      caption: "Withdrawing cash from your credit card",
      body: "A flat 2.5-3% fee up front, plus interest starting immediately — there's no grace period on cash withdrawals, unlike purchases. Pulling ₹10,000 in cash can cost you ₹300 instantly plus daily interest from minute one.",
    },
    {
      key: "forex",
      icon: "🌍",
      title: "Foreign Exchange Markup",
      caption: "The hidden cost of international spending",
      body: "Every international transaction gets a 2-3.5% markup over the interbank rate, plus 18% GST on that markup. On a ₹1,00,000 trip spend, that's roughly ₹3,000-4,000 in fees you never see itemized separately.",
    },
    {
      key: "overlimit",
      icon: "🚫",
      title: "Over-Limit Fee",
      caption: "When you exceed your credit limit",
      body: "If your bank allows over-limit transactions (many now block them outright), exceeding your limit can trigger a fee of 2.5% of the over-limit amount, plus it dents your utilization ratio hard.",
    },
    {
      key: "interest",
      icon: "📈",
      title: "Interest (Finance Charges)",
      caption: "The cost of carrying a balance",
      body: "36-42% APR on any balance you don't pay in full — see the Minimum Payment Trap chapter for how brutal this compounds. This is the single largest fee category most cardholders pay, and the easiest to avoid entirely.",
    },
    {
      key: "emi",
      icon: "🔄",
      title: "EMI Conversion Fee",
      caption: "Converting a purchase to EMIs",
      body: "A one-time processing fee (₹99-500) plus an effective interest rate that's often disguised as \"0% EMI\" — the cost is baked into the product's marked-up price instead. Always ask for the cash price first.",
    },
    {
      key: "rewards",
      icon: "🎁",
      title: "Reward Redemption Fee",
      caption: "The cost of using your own rewards",
      body: "Some cards charge ₹99-199 just to redeem points you already earned — for vouchers, statement credit, or catalogue items. Read the redemption terms before you accumulate points on a card that nickel-and-dimes you at the finish line.",
    },
  ];

  const grid = document.getElementById("feeGrid");
  const panel = document.getElementById("feePanel");
  const counter = document.getElementById("seenCounter");
  const seen = new Set();

  fees.forEach((fee) => {
    const btn = document.createElement("button");
    btn.className = "pick-card";
    btn.dataset.key = fee.key;
    btn.innerHTML = `<div class="icon">${fee.icon}</div><div class="title">${fee.title}</div><div class="caption">${fee.caption}</div>`;
    btn.addEventListener("click", () => {
      seen.add(fee.key);
      counter.textContent = `${seen.size} of 8 seen`;
      grid.querySelectorAll(".pick-card").forEach((c) => c.classList.remove("seen"));
      btn.classList.add("seen");
      panel.innerHTML = `<h4>${fee.icon} ${fee.title}</h4><p>${fee.body}</p>`;
      panel.classList.remove("detail-panel");
      void panel.offsetWidth;
      panel.classList.add("detail-panel");
    });
    grid.appendChild(btn);
  });
})();
