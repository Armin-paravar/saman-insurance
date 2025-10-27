// modal
$("[data-toggle='modal']").click(function () {
  $("#popup").fadeIn();
  $("body").css("overflow", "hidden");
});

$("[data-close]").click(function () {
  $(this).parents(".modal").fadeOut();
  $("body").css("overflow", "auto");
});
//prev
const PrevItem = document.querySelectorAll(".prev-item span i");

PrevItem.forEach((items) => {
  items.className = "fa-solid fa-lock-open text-2xl text-white";
});
//active-here
const ActiveIcon = document.querySelector(".active-here span i");
const Mapitem = document.querySelectorAll(".map-item");
Mapitem.forEach((element) => {
  if (element.classList.contains("active-here")) {
    let num = element.getAttribute("data-num");
    element.classList.add(`animate-jump-${num}`);
  }
});

ActiveIcon.className = "fa fa-location-dot text-3xl text-white";
//next
const NextItem = document.querySelectorAll(".next-item span i");

NextItem.forEach((items) => {
  items.className = "fa-solid fa-lock-keyhole text-2xl text-white mb-1";
});
