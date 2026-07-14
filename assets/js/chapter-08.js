(function () {
  const items = document.querySelectorAll(".checklist-item");
  const progress = document.getElementById("checklistProgress");

  function update() {
    const checked = document.querySelectorAll(".checklist-item.checked").length;
    progress.textContent = `${checked} of ${items.length} committed`;
    if (checked === items.length) {
      progress.textContent = `All ${items.length} committed — you're set up right.`;
      progress.style.color = "var(--green)";
    } else {
      progress.style.color = "var(--text-muted)";
    }
  }

  items.forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("checked");
      const box = item.querySelector(".box");
      box.textContent = item.classList.contains("checked") ? "✓" : "";
      update();
    });
  });
  update();
})();
