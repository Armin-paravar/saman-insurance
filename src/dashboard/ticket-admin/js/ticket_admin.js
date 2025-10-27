// date
$("#date-start").persianDatepicker({
  format: "YYYY/MM/DD",
  initialValue: false,
  responsive: true,
  toolbox: {
    calendarSwitch: {
      enabled: false,
    },
  },
  onShow: function () {
    $(this).attr("readonly", true);
  },
});
$("#date-end").persianDatepicker({
  format: "YYYY/MM/DD",
  initialValue: false,
  responsive: true,
  toolbox: {
    calendarSwitch: {
      enabled: false,
    },
  },
  onShow: function () {
    $(this).attr("readonly", true);
  },
});
// toast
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

///table data label
const thElements = document.querySelectorAll("thead th");

const rows = document.querySelectorAll("tbody tr");

rows.forEach((row) => {
  const tdElements = row.querySelectorAll("tr td");
  tdElements.forEach((td, index) => {
    const thText = thElements[index].innerHTML.trim();
    td.setAttribute("data-label", thText);
  });
});

//
////////select score

$("select.select-club-services").each(function () {
  const dropdown = $("<div />").addClass("select-club-services selectDropdown");

  $(this).wrap(dropdown);

  let label = $("<span />")
    .text($(this).attr("placeholder"))
    .addClass("span")
    .insertAfter($(this));
  let list = $("<ul />");

  $(this)
    .find("option")
    .each(function () {
      list.append($("<li />").append($("<a />").text($(this).text())));
    });

  list.insertAfter($(this));

  if ($(this).find("option:selected").length) {
    label.text($(this).find("option:selected").text());
    list
      .find("li:contains(" + $(this).find("option:selected").text() + ")")
      .addClass("active");
    $(this).parent().addClass("filled");
  }
});

$(document).on("click touch", ".selectDropdown ul li a", function (e) {
  e.preventDefault();
  var dropdown = $(this).parent().parent().parent();
  var active = $(this).parent().hasClass("active");
  var label = active
    ? dropdown.find("select").attr("placeholder")
    : $(this).text();

  dropdown.find("option").prop("selected", false);
  dropdown.find("ul li").removeClass("active");

  dropdown.toggleClass("filled", !active);
  dropdown.children("span").text(label);

  if (!active) {
    dropdown
      .find("option:contains(" + $(this).text() + ")")
      .prop("selected", true);
    $(this).parent().addClass("active");
  }

  dropdown.removeClass("open");
});

$(".select-club-services > span").on("click touch", function (e) {
  var self = $(this).parent();
  self.toggleClass("open");
});

$(document).on("click touch", function (e) {
  var dropdown = $(".select-club-services");
  //   console.log(document.querySelector("select.select-club-services").value);
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});

// filter
let filterclick = document.getElementById("filter-click");
let filteritems = document.getElementById("filter-items");
filterclick.addEventListener("click", (event) => {
  event.stopPropagation();
  filteritems.classList.toggle("show");
});
