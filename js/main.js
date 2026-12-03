document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const detailBox = document.getElementById("dish-detail");
  const defaultMessage = "Hover or focus on a dish card to view its description here.";

  cards.forEach((card, index) => {
    card.setAttribute("tabindex", index + 1);

    const showInfo = () => {
      detailBox.textContent = card.dataset.detail;
    };

    const resetInfo = () => {
      detailBox.textContent = defaultMessage;
    };

    card.addEventListener("mouseenter", showInfo);
    card.addEventListener("mouseleave", resetInfo);
    card.addEventListener("focus", showInfo);
    card.addEventListener("blur", resetInfo);
  });
});