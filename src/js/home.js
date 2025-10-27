AOS.init({
  once: true,
});
const Toast = Swal.mixin({
  toast: true,
  position: "top-right",
  showConfirmButton: false,
  timer: 4000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});
// animation
const scrollers = document.querySelectorAll(".scroller");

// If a user hasn't opted in for recuded motion, then we add the animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    // add data-animated="true" to every `.scroller` on the page
    scroller.setAttribute("data-animated", true);

    // Make an array from the elements within `.scroller-inner`
    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);

    // For each item in the array, clone it
    // add aria-hidden to it
    // add it into the `.scroller-inner`
    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}
// news
var swiper = new Swiper(".swiper-news", {
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  slidesPerView: 1,
  loop: true,
  autoplay: {
    delay: 4000,
  },
  navigation: {
    nextEl: ".news-next",
    prevEl: ".news-prev",
  },
  breakpoints: {
    601: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 50,
    },
  },
});

// swiper
const swiperbanner = new Swiper(".bannerSwiper", {
  // Optional parameters
  slidesPerView: 2,
  slidesPerView: "auto",

  loop: true,
  autoplay: {
    delay: 4000,
  },
  // If we need pagination
  pagination: {
    clickable: true,
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
////////
const swipervideo = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  loop: false,
  centeredSlides: true,
  coverflowEffect: {
    rotate: 0,
    depth: 1000,
    modifier: 1,
  },
  navigation: {
    nextEl: ".swiper-button-next2",
    prevEl: ".swiper-button-prev2",
  },
});

