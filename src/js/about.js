// swiper
var swiper2 = new Swiper(".mySwiper2", {
  grabCursor: true,
  effect: "creative",
  creativeEffect: {
    prev: {
      shadow: true,
      translate: [0, 0, -800],
      rotate: [180, 0, 0],
    },
    next: {
      shadow: true,
      translate: [0, 0, -800],
      rotate: [-180, 0, 0],
    },
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next4",
    prevEl: ".swiper-button-prev4",
  },
});

// card
const card = document.querySelector(".card");
let isMouseOver = false;
let rotateX = 0;
let rotateY = 0;

function lerp(start, end, t) {
  return start * (1 - t) + end * t;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateCardTransform() {
  const transformString = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  card.style.transform = transformString;
}

function animate() {
  if (!isMouseOver) {
    rotateX = lerp(rotateX, 0, 0.05);
    rotateY = lerp(rotateY, 0, 0.05);
  }

  updateCardTransform();
  requestAnimationFrame(animate);
}

card.addEventListener("mousemove", (e) => {
  if (!isMouseOver) return;

  const rect = card.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const mouseX = e.clientX - centerX;
  const mouseY = e.clientY - centerY;

  rotateY = clamp(mouseX / 10, -15, 15);
  rotateX = clamp(-mouseY / 10, -15, 15);
});

card.addEventListener("mouseenter", () => {
  isMouseOver = true;
  card.style.transition = "none";
});

card.addEventListener("mouseleave", () => {
  isMouseOver = false;
  card.style.transition = "transform 0.1s";
});

if (window.innerWidth > 768) animate();

// card2
const card2 = document.querySelector(".card2");
let isMouseOver2 = false;
let rotateX2 = 0;
let rotateY2 = 0;

function lerp2(start, end, t) {
  return start * (1 - t) + end * t;
}

function clamp2(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateCardTransformCard2() {
  const transformString = `rotateX(${rotateX2}deg) rotateY(${rotateY2}deg)`;
  card2.style.transform = transformString;
}

function animateCard2() {
  if (!isMouseOver2) {
    rotateX2 = lerp2(rotateX2, 0, 0.05);
    rotateY2 = lerp2(rotateY2, 0, 0.05);
  }

  updateCardTransformCard2();
  requestAnimationFrame(animateCard2);
}

card2.addEventListener("mousemove", (e) => {
  if (!isMouseOver2) return;

  const rect = card2.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const mouseX = e.clientX - centerX;
  const mouseY = e.clientY - centerY;

  rotateY2 = clamp2(mouseX / 10, -15, 15);
  rotateX2 = clamp2(-mouseY / 10, -15, 15);
});

card2.addEventListener("mouseenter", () => {
  isMouseOver2 = true;
  card2.style.transition = "none";
});

card2.addEventListener("mouseleave", () => {
  isMouseOver2 = false;
  card2.style.transition = "transform 0.1s";
});

if (window.innerWidth > 768) animateCard2();

// card
const handleCart1 = document.querySelector(".flip-card");
const flipCardInner = document.querySelector(".flip-card-inner");
handleCart1.addEventListener("click", () => {
  flipCardInner.classList.toggle("rotate");
});

const handleCart2 = document.querySelector(".flip-card2");
const flipCardInner2 = document.querySelector(".flip-card-inner2");
handleCart2.addEventListener("click", () => {
  flipCardInner2.classList.toggle("rotate");
});
