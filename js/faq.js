export function initFaq() {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((btn, index) => {
    const item = btn.closest(".faq-item");
    const answer = item?.querySelector(".faq-answer");
    const icon = btn.querySelector("span");

    if (answer) {
      if (!answer.id) answer.id = `faq-answer-${index + 1}`;
      btn.setAttribute("aria-controls", answer.id);
    }
    btn.setAttribute("aria-expanded", "false");
    if (icon) icon.textContent = "＋";

    btn.addEventListener("click", () => {
      if (!item) return;
      const isOpen = item.classList.contains("active");

      questions.forEach((otherBtn) => {
        const otherItem = otherBtn.closest(".faq-item");
        const otherIcon = otherBtn.querySelector("span");
        otherItem?.classList.remove("active");
        otherBtn.setAttribute("aria-expanded", "false");
        if (otherIcon) otherIcon.textContent = "＋";
      });

      if (!isOpen) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
        if (icon) icon.textContent = "−";
      }
    });
  });
}