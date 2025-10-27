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
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});

//////select year

$("#year-select").each(function () {
  const dropdown = $("<div />").addClass(
    "select-club-services2 selectDropdownYear"
  );

  $(this).wrap(dropdown);

  var label = $("<span />")
    .text($(this).attr("placeholder"))
    .addClass("span")
    .insertAfter($(this));
  var list = $("<ul />");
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

$(document).on("click touch", ".selectDropdownYear ul li a", function (e) {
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

$(".select-club-services2 > span").on("click touch", function (e) {
  var self = $(this).parent();
  self.toggleClass("open");
});

$(document).on("click touch", function (e) {
  var dropdown = $(".select-club-services2");
  // console.log(document.querySelector("select.select-club-services").value);
  // console.log(document.querySelector("#year-select").value);
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});

///table data label
// const thElements = document.querySelectorAll("thead th");

// const rows = document.querySelectorAll("tbody tr");

// rows.forEach((row) => {
//   const tdElements = row.querySelectorAll("#td");
//   tdElements.forEach((td, index) => {
//     const thText = thElements[index].innerHTML.trim();
//     td.setAttribute("data-label", thText);
//   });
// });

// coby to clipboard
let copyText = document.querySelectorAll(".copy-text");
copyText.forEach((element) => {
  element.querySelector("button").addEventListener("click", function () {
    let input = element.querySelector("input.text");
    input.select();
    document.execCommand("copy");
    element.querySelector("button span").textContent = "کپی شد";
    var newElement = document.createElement("i");
    newElement.className = "fa-regular fa-check-circle";
    var oldElement = element.querySelector("button svg");
    oldElement.replaceWith(newElement);
    window.getSelection().removeAllRanges();
    element.querySelector("button").style.background = "#3CCF4E";
    setTimeout(function () {
      element.querySelector("button span").textContent = "کپی کردن";
      var newElement = document.createElement("i");
      newElement.className = "fa fa-clone";
      var oldElement = element.querySelector("button svg");
      element.querySelector("button").style.background = "#3b82f6";
      oldElement.replaceWith(newElement);
    }, 3500);
  });
});
