const overlay = document.querySelector(".overlay");

// email checker
let btn = document.getElementById("btnSumbit");
function checker() {
  let mailRegex =
    /^[a-zA-Z][a-zA-Z0-9\-\_\.]+@[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}$/;
  let emailId = document.getElementById("email-id");
  let errorMsg = document.getElementById("error-msg");

  if (emailId.value.match(mailRegex)) {
    btn.disabled = false;
    errorMsg.style.display = "none";
    emailId.style.border = "2px solid #2ecc71";
  } else if (emailId.value == "") {
    btn.disabled = true;
    errorMsg.style.display = "none";
    emailId.style.border = "none";
  } else {
    btn.disabled = true;
    errorMsg.style.display = "block";
    emailId.style.border = "2px solid #ff0000";
  }
}

// back to top
let btnbackTotop = $("#bazgasht");
$(window).scroll(function () {
  if ($(window).scrollTop() > 300) {
    btnbackTotop.addClass("show");
  } else {
    btnbackTotop.removeClass("show");
  }
});

btnbackTotop.on("click", function (e) {
  e.preventDefault();
  $("html, body").animate({ scrollTop: 0 }, 1000);
});

// loading
$(window).on("load", function () {
  $("#loading").hide();
  document.body.style.overflow = "auto";
});

// bottom navigtion
const navExpand = document.getElementById("nav-expand"),
  navExpandList = document.getElementById("nav-expand-list");

navExpand.addEventListener("click", () => {
  navExpandList.classList.toggle("show-list");
});

// navbar top
const navbar = document.getElementById("navbar");
const sticky = navbar.offsetTop;

function stickNavbar() {
  if (window.pageYOffset > sticky) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
}
window.onscroll = function () {
  stickNavbar();
};

// // faq quesetion footer
const itemsFooter = document.querySelectorAll(".accordion-footer button");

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
let userInfoDropdown = document.getElementById("user-menu");
let menu = document.querySelector(".menu-nav");

userInfoDropdown.addEventListener("click", () => {
  overlay.classList.add("active");
  menu.classList.toggle("show");
});
// overlay
overlay.addEventListener("click", (e) => {
  menu.classList.toggle("show");
  overlay.classList.remove("active");
});
