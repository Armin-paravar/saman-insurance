// loading
$(window).on("load", function () {
  $(".back-loading").hide();
  document.body.style.overflow = "auto";
});
// submenu
let userInfoDropdown = document.getElementById("userInfoDropdown");
let menu = document.querySelector(".menu");

userInfoDropdown.addEventListener("click", (event) => {
  menu.classList.toggle("show");
  event.stopPropagation();
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) {
    menu.classList.remove("show");
  }
});
// sidebar
const itemsFooter = document.querySelectorAll(".accordion button");

function toggleAccordionFooter() {
  const itemToggleFooter = this.getAttribute("aria-expanded");

  for (i = 0; i < itemsFooter.length; i++) {
    itemsFooter[i].setAttribute("aria-expanded", "false");
  }

  if (itemToggleFooter == "false") {
    this.setAttribute("aria-expanded", "true");
  }
}

itemsFooter.forEach((items) =>
  items.addEventListener("click", toggleAccordionFooter)
);
// ham menu
const sidebar = document.getElementById("sidebar");
const closebg = document.getElementById("close-bg");
const openbtn = document.querySelector(".openbtn");
$("#close-bg").click(function () {
  openbtn.classList.remove("active");
  sidebar.classList.toggle("translate100");
  closebg.classList.add("hidden");
  document.querySelector("body").classList.toggle("overflowToggle");
});

$(".openbtn").click(function () {
  $(this).toggleClass("active");
  sidebar.classList.toggle("translate100");
  closebg.classList.remove("hidden");
  document.querySelector("body").classList.toggle("overflowToggle");
});
// dark mode
const toggleSwitch = document.getElementById("input-darkmode");

function switchTheme(e) {
  if (e.target.checked) {
    localStorage.setItem("theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    localStorage.removeItem("theme");
    document.documentElement.setAttribute("data-theme", "light");
  }
}
toggleSwitch.addEventListener("change", switchTheme, false);
//function
if (localStorage.getItem("theme") == "dark") {
  localStorage.setItem("theme", "dark");
  toggleSwitch.checked = true;
  document.documentElement.setAttribute("data-theme", "dark");
} else {
  toggleSwitch.checked = false;
  localStorage.removeItem("theme");
  document.documentElement.setAttribute("data-theme", "light");
}

// hedear
let lastScroll = 0;
const header = document.querySelector("header");
if (window.pageYOffset > 0) {
  header.classList.add("scrollUp");
}
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll <= 0) {
    header.classList.remove("scrollUp");
    return;
  }

  if (currentScroll > lastScroll && !header.classList.contains("scrollDown")) {
    // down
    header.classList.remove("scrollUp");
    header.classList.add("scrollDown");
  } else if (
    currentScroll < lastScroll &&
    header.classList.contains("scrollDown")
  ) {
    // up
    header.classList.remove("scrollDown");
    header.classList.add("scrollUp");
  }
  lastScroll = currentScroll;
});

// notification
const notif_icon = document.getElementById("notif-icon");
const notification = document.getElementById("notification");
const close_notif = document.getElementById("close-notif");

notif_icon.addEventListener("click", (e) => {
  document.body.classList.add("overflowToggle");
  notification.children[0].classList.add("translate100");
  notification.classList.toggle("show");
});

//
document.addEventListener("click", (event) => {
  if (
    !notification.children[0].contains(event.target) &&
    !notif_icon.contains(event.target)
  ) {
    document.body.classList.remove("overflowToggle");
    notification.children[0].classList.remove("translate100");
    notification.classList.remove("show");
  }
});
//
close_notif.addEventListener("click", (e) => {
  document.body.classList.remove("overflowToggle");
  notification.children[0].classList.remove("translate100");
  notification.classList.remove("show");
});

// const NotifClick = document.querySelectorAll("#notif-option-click");
// const NotifOption = document.querySelectorAll(".notif-option");

// NotifClick.forEach((items) => {
//   items.addEventListener("click", (event) => {
//     event.stopPropagation();
//     NotifOption.forEach((content) => content.classList.remove("show"));

//     const targetId = items.getAttribute("data-target");
//     const targetContent = document.getElementById(targetId);

//     // باز کردن محتوای هدف
//     if (targetContent) {
//       targetContent.classList.add("show");
//     }
//   });
// });
// NotifOption.forEach((content) => {
//   content.addEventListener("click", (event) => {
//     event.stopPropagation(); // جلوگیری از رسیدن رویداد کلیک به 'document'
//   });
// });
// document.addEventListener("click", (event) => {
//   NotifOption.forEach((content) => content.classList.remove("show"));
// });

function setupElement(element, popup) {
  element.addEventListener("click", (e) => {
    e.stopPropagation();
    document
      .querySelectorAll(".notif-option")
      .forEach((popup) => popup.classList.remove("show"));

    popup.classList.toggle("show");
  });
}

document.querySelectorAll("#notif-option-click").forEach((element) => {
  let popup = element.children[1];

  if (popup && popup.classList.contains("notif-option")) {
    setupElement(element, popup);
  }
});
document.addEventListener("click", () => {
  document
    .querySelectorAll(".notif-option")
    .forEach((popup) => popup.classList.remove("show"));
});
// repeat animation
const notif_number = document.getElementById("notif-number");
setInterval(() => {
  notif_number.classList.add("notif-animation");
}, 10000);
setInterval(() => {
  if (notif_number.classList.contains("notif-animation")) {
    notif_number.classList.remove("notif-animation");
  }
}, 12000);
