(function () {
  const scenarios = [
    {
      title: "The bank SMS",
      setting: "Friday afternoon. Your phone buzzes with a text claiming to be from your bank.",
      message: 'HDFCBK · 2 min ago\n\nDear Customer, your HDFC card ending 7821 has been temporarily blocked due to suspicious activity. To re-activate immediately, verify here:\n\nhttps://hdfc-secure-verify.in/unlock\n\n- HDFC Bank Security',
      options: [
        { text: "Click the link and verify quickly", correct: false },
        { text: "Call HDFC using the number on the back of your card", correct: true },
        { text: "Reply STOP to opt out", correct: false },
        { text: "Forward it to a friend to check if it's real", correct: false },
      ],
      explain: "Banks never send unmasked verification links over SMS for \"unblocking.\" The domain \"hdfc-secure-verify.in\" is not HDFC's real domain. Always call the number printed on your physical card — never a number or link from the message itself.",
    },
    {
      title: "The ATM that felt off",
      setting: "You're withdrawing cash at a standalone ATM late at night. The card slot has a slight wobble, and there's a thin strip taped over the keypad's edge.",
      message: "Physical observation, no text message this time — just what you see and feel at the machine.",
      options: [
        { text: "Use it anyway, you're already there", correct: false },
        { text: "Cover the keypad with your hand while entering PIN, but proceed", correct: false },
        { text: "Walk away and use a bank-branch ATM instead", correct: true },
        { text: "Try a different card in the same machine to test it", correct: false },
      ],
      explain: "A wobbly card slot and a taped keypad edge are classic signs of a skimming device and a hidden camera. Never test a suspicious ATM with any card. Bank-branch ATMs are checked far more frequently and are a much safer default at night.",
    },
    {
      title: "The 'better rate' at checkout",
      setting: "You're paying for a hotel in Bangkok. The terminal asks: \"Would you like to pay in INR (₹3,850) or THB (฿12,600)?\"",
      message: "Terminal prompt: \"Paying in your home currency locks in today's rate — no surprises!\"",
      options: [
        { text: "Choose INR — no surprises sounds safer", correct: false },
        { text: "Choose THB — let your bank do the conversion", correct: true },
        { text: "Ask the cashier which is cheaper", correct: false },
        { text: "Split the payment across two cards", correct: false },
      ],
      explain: "This is Dynamic Currency Conversion (DCC). \"Pay in your home currency\" sounds convenient but locks in a rate that's 5-7% worse than your bank's actual conversion. Always choose the local currency (THB here) — your card network converts it at a far better rate.",
    },
    {
      title: "The call from 'the bank'",
      setting: "Your phone rings. Caller ID shows a local number. The caller says they're from your bank's fraud department and a large transaction is pending.",
      message: '"Sir, we have detected a transaction of ₹45,000 on your card. To block this, please confirm the OTP that was just sent to your phone."',
      options: [
        { text: "Read out the OTP to confirm and block it", correct: false },
        { text: "Hang up and call the bank's official number yourself", correct: true },
        { text: "Ask them to email you proof first", correct: false },
        { text: "Give them the last 4 digits of your card to verify identity", correct: false },
      ],
      explain: "No bank employee will ever ask you to read out an OTP — an OTP exists specifically to authorize a transaction that YOU initiate. This is vishing (voice phishing). Hang up immediately and call your bank's official number from the back of your card.",
    },
    {
      title: "The online store that felt too good",
      setting: "You find a site selling a phone at 40% off retail. Checkout asks for your card number, expiry, CVV — and then also your card's PIN \"for verification.\"",
      message: "Checkout form: Card Number · Expiry · CVV · Card PIN (required)",
      options: [
        { text: "Enter everything, the discount is worth it", correct: false },
        { text: "Enter card details but skip the PIN field", correct: false },
        { text: "Close the site — no legitimate checkout ever asks for your PIN", correct: true },
        { text: "Use a different card in case this one gets compromised", correct: false },
      ],
      explain: "Your card PIN is never required for online (card-not-present) transactions — only CVV and OTP are. Any checkout form asking for your PIN is a scam designed to fully clone your card. This is a hard stop, regardless of the deal.",
    },
  ];

  let idx = 0;
  let score = 0;
  const els = {
    qNum: document.getElementById("qNum"),
    qTitle: document.getElementById("qTitle"),
    qSetting: document.getElementById("qSetting"),
    qMessage: document.getElementById("qMessage"),
    qOptions: document.getElementById("qOptions"),
    qFeedback: document.getElementById("qFeedback"),
    qNextWrap: document.getElementById("qNextWrap"),
    qNext: document.getElementById("qNext"),
    scoreOut: document.getElementById("scoreOut"),
    scene: document.querySelector(".scene"),
    doneClose: document.getElementById("doneClose"),
    doneTitle: document.getElementById("doneTitle"),
    doneBody: document.getElementById("doneBody"),
  };

  function render() {
    const s = scenarios[idx];
    els.qNum.textContent = idx + 1;
    els.qTitle.textContent = s.title;
    els.qSetting.textContent = s.setting;
    els.qMessage.textContent = s.message;
    els.qOptions.innerHTML = "";
    els.qFeedback.style.display = "none";
    els.qNextWrap.style.display = "none";

    s.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<span class="letter">${String.fromCharCode(65 + i)}</span><span>${opt.text}</span>`;
      btn.addEventListener("click", () => handleAnswer(opt, btn));
      els.qOptions.appendChild(btn);
    });
  }

  function handleAnswer(opt, btn) {
    const buttons = els.qOptions.querySelectorAll(".option-btn");
    buttons.forEach((b) => (b.disabled = true));
    if (opt.correct) {
      btn.classList.add("correct");
      score++;
      els.scoreOut.textContent = score;
    } else {
      btn.classList.add("incorrect");
      const correctBtn = Array.from(buttons).find((b, i) => scenarios[idx].options[i].correct);
      if (correctBtn) correctBtn.classList.add("correct");
    }
    const s = scenarios[idx];
    els.qFeedback.style.display = "block";
    els.qFeedback.className = "feedback-panel " + (opt.correct ? "correct" : "incorrect");
    els.qFeedback.innerHTML = `<div class="verdict">${opt.correct ? "Correct — you spotted it." : "Not quite."}</div><p style="margin-top:0.5em;">${s.explain}</p>`;
    els.qNextWrap.style.display = "block";
  }

  els.qNext.addEventListener("click", () => {
    idx++;
    if (idx >= scenarios.length) {
      els.scene.style.display = "none";
      els.doneClose.style.display = "block";
      const pct = Math.round((score / scenarios.length) * 100);
      els.doneTitle.textContent = `You scored ${score} / ${scenarios.length}.`;
      els.doneBody.textContent =
        pct >= 80
          ? "Sharp eye — you'd catch most real-world fraud attempts before they cost you anything."
          : "A few of these are worth re-reading — fraud almost always looks legitimate at first glance. That's the whole trick.";
    } else {
      render();
    }
  });

  render();
})();
