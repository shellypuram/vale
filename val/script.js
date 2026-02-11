const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.querySelector(".card");

let yesHovered = false;

// YES button grows on first hover
yesBtn.addEventListener("mouseenter", () => {
  if (!yesHovered) {
    yesBtn.style.transform = "scale(1.3)";
    yesHovered = true;
  }
});

// NO button escapes but stays inside card
noBtn.addEventListener("mouseenter", () => {
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
});

// YES → next page
yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});
