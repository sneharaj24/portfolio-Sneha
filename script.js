const phrases = [
  "Software Developer ",
  "AI/ML Enthusiast ",
  "MCA Graduate",
];
let index = 0;
let char = 0;
let isDeleting = false;

const changingText = document.getElementById("changing-text");

function type() {
  const current = phrases[index];
  const display = isDeleting
    ? current.substring(0, char--)
    : current.substring(0, char++);

  changingText.textContent = display;

  if (!isDeleting && char === current.length) {
    isDeleting = true;
    setTimeout(type, 1500);
  } else if (isDeleting && char === 0) {
    isDeleting = false;
    index = (index + 1) % phrases.length;
    setTimeout(type, 500);
  } else {
    setTimeout(type, isDeleting ? 40 : 100);
  }
}

document.addEventListener("DOMContentLoaded", type);
