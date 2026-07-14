(function () {
  const days = {
    1: { tag: "fresh", label: "Fresh cycle starts", body: "Day 1 of your new 30-day billing cycle. Every purchase from here counts toward your next statement." },
    5: { tag: "statement", label: "Statement closes", body: "Your statement is generated. Every transaction from the past 30 days is summed up. Your reported credit utilization is calculated at this exact moment — this is the number that reaches CIBIL." },
    18: { tag: "reminder", label: "Payment reminder", body: "Most banks send a reminder around here — an SMS/email nudging you before the due date. Don't wait for it; set your own auto-pay." },
    25: { tag: "due", label: "Payment due", body: "Full statement balance is due today. Pay before midnight to avoid interest and a late fee. Auto-pay for the full amount removes the risk of missing this entirely." },
    26: { tag: "late", label: "Grace period ends", body: "Miss the 25th and two things happen: a late fee (₹500-1,300) hits your next statement, and interest starts accruing retroactively from your original purchase dates — not from today." },
  };

  const cal = document.getElementById("calendar");
  const dow = ["M", "T", "W", "T", "F", "S", "S"];
  dow.forEach((d) => {
    const el = document.createElement("div");
    el.className = "cal-dow";
    el.textContent = d;
    cal.appendChild(el);
  });

  const firstDayOffset = 2; // month starts on a Wednesday (col index 2)
  for (let i = 0; i < firstDayOffset; i++) {
    const el = document.createElement("div");
    el.className = "cal-day empty";
    cal.appendChild(el);
  }

  const icons = { fresh: "✨", statement: "📅", reminder: "🔔", due: "💳", late: "⚠️" };

  for (let d = 1; d <= 30; d++) {
    const el = document.createElement("button");
    el.className = "cal-day";
    const meta = days[d];
    if (meta) el.classList.add(meta.tag);
    el.innerHTML = `<span>${d}</span>${meta ? `<span class="tag-dot">${icons[meta.tag]}</span>` : ""}`;
    el.addEventListener("click", () => {
      document.querySelectorAll(".cal-day").forEach((c) => c.classList.remove("is-active"));
      el.classList.add("is-active");
      const panel = document.getElementById("calPanel");
      if (meta) {
        panel.innerHTML = `<h4>Day ${d} · ${meta.label}</h4><p>${meta.body}</p>`;
      } else {
        panel.innerHTML = `<h4>Day ${d}</h4><p>A quiet day in the cycle — any purchase here just adds to the running statement total due on the 25th.</p>`;
      }
      panel.classList.remove("detail-panel");
      void panel.offsetWidth;
      panel.classList.add("detail-panel");
    });
    cal.appendChild(el);
  }
})();
