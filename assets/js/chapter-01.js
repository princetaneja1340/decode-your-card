(function () {
  const players = {
    you: {
      title: "💳 You — the Cardholder",
      body: "You tap the card. Your bank puts a hold on the amount from your credit limit — no money has moved yet. Think of it as a reservation, not a payment.",
    },
    merchant: {
      title: "🏪 Merchant — the Seller",
      body: "Swiggy accepted your card because customers expect it. In exchange, they pay the MDR (roughly 1.5–2%) out of every transaction — and wait 1-3 days to actually receive the money.",
    },
    acquirer: {
      title: "⚙️ Acquirer — Gateway & Bank",
      body: "Razorpay routes the transaction, encrypts it, runs fraud checks, and gives Swiggy the dashboard to track payments. They take a small cut (~0.3%) for the plumbing.",
    },
    network: {
      title: "🌐 Network — the Rails",
      body: "Visa or Mastercard don't hold your money or issue your card. They just provide the global rails that let an HDFC card work at a Razorpay terminal — for the smallest cut of all (~0.1%).",
    },
    issuer: {
      title: "🏛️ Issuer — Your Bank",
      body: "HDFC takes on the credit risk (what if you never pay?) and funds your rewards. That's why they take the largest cut (~1.1% interchange) of the MDR.",
    },
  };

  const grid = document.getElementById("playerGrid");
  const panel = document.getElementById("playerPanel");
  initTapGroup(grid, panel, players, (p) => `<h4>${p.title}</h4><p>${p.body}</p>`);

  const rates = { issuer: 0.011, network: 0.001, gateway: 0.003 };
  const txnEl = document.getElementById("txnAmount");
  const out = {
    txn: document.getElementById("txnOut"),
    issuer: document.getElementById("cutIssuer"),
    network: document.getElementById("cutNetwork"),
    gateway: document.getElementById("cutGateway"),
    merchant: document.getElementById("cutMerchant"),
  };

  function recalc() {
    const amt = parseFloat(txnEl.value);
    const issuer = amt * rates.issuer;
    const network = amt * rates.network;
    const gateway = amt * rates.gateway;
    const merchant = amt - issuer - network - gateway;
    out.txn.textContent = fmtINR(amt);
    out.issuer.textContent = fmtINR(issuer);
    out.network.textContent = fmtINR(network);
    out.gateway.textContent = fmtINR(gateway);
    out.merchant.textContent = fmtINR(merchant);
  }
  bindSlider(txnEl, null, null);
  txnEl.addEventListener("input", recalc);
  recalc();
})();
