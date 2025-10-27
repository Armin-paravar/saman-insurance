var swiper = new Swiper(".CategorySwiper", {
  slidesPerView: "auto",
  spaceBetween: 15,
  freeMode: true,
  navigation: {
    nextEl: ".saman-coin-next",
    prevEl: ".saman-coin-prev",
  },
  //   breakpoints: {
  //     601: {
  //       slidesPerView: 2,
  //       spaceBetween: 20,
  //     },

  //     1024: {
  //       slidesPerView: 3,
  //       spaceBetween: 50,
  //     },
  //   },
});
// modal
$("[data-toggle='modal']").click(function () {
  $("#popup").fadeIn();
  $("body").css("overflow", "hidden");
});

$("[data-close]").click(function () {
  $(this).parents(".modal").fadeOut();
  $("body").css("overflow", "auto");
});

// submenu
// let menuDropdown = document.querySelector(".categoryMenu");

// categoryDropdown.addEventListener("click", (event) => {
//   event.stopPropagation();
//   menuDropdown.classList.toggle("show");
// });
// document.addEventListener("click", (event) => {
//   if (!menuDropdown.contains(event.target)) {
//     menuDropdown.classList.remove("show");
//   }
// });

const items = document.querySelectorAll("#categoryDropdown");
const menuDropdown = document.querySelectorAll(".categoryMenu");

items.forEach((items) => {
  items.addEventListener("click", (event) => {
    event.stopPropagation();
    menuDropdown.forEach((content) => content.classList.remove("show"));

    const targetId = items.getAttribute("data-target");
    const targetContent = document.getElementById(targetId);

    // باز کردن محتوای هدف
    if (targetContent) {
      targetContent.classList.add("show");
    }
  });
});
menuDropdown.forEach((content) => {
  content.addEventListener("click", (event) => {
    event.stopPropagation(); // جلوگیری از رسیدن رویداد کلیک به document
  });
});
document.addEventListener("click", (event) => {
  menuDropdown.forEach((content) => content.classList.remove("show"));
});
