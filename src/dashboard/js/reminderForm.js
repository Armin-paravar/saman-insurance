$("#dateReminder").persianDatepicker({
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
  let dropdown = $(".select-club-services");
  //   console.log(document.querySelector("select.select-club-services").value);
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});
//////select type insurance

$("#option-reminder").each(function () {
  const dropdown = $("<div />").addClass(
    "select-club-services2 selectDropdownInsurance"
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

$(document).on("click touch", ".selectDropdownInsurance ul li a", function (e) {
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
  let dropdown = $(".select-club-services2");

  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});
//////select type insurance

$("#notify").each(function () {
  const dropdown = $("<div />").addClass(
    "select-club-services3 selectDropdownNotify"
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

$(document).on("click touch", ".selectDropdownNotify ul li a", function (e) {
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

$(".select-club-services3 > span").on("click touch", function (e) {
  var self = $(this).parent();
  self.toggleClass("open");
});

$(document).on("click touch", function (e) {
  let dropdown = $(".select-club-services3");
  // console.log(document.querySelector("select.select-club-services").value);
  // console.log(document.querySelector("#option-reminder").value);
  // console.log(document.querySelector("#notify").value);
  // console.log("----");
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});
// validate
const form = document.querySelector("form");
const message = document.getElementById("message");
const dateReminder = document.getElementById("dateReminder");
const insurance = document.getElementById("main_select_services");

form.addEventListener("submit", (e) => {
  let messagesError = [];
  if (dateReminder.value.trim() == "" && message.value.trim() == 0) {
    Toast.fire({
      icon: "error",
      title: "لطفا فرم را تکمیل کنید",
    });
    message.classList.add("error-input");
    dateReminder.parentElement.classList.add("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (dateReminder.value.trim() == "") {
    Toast.fire({
      icon: "error",
      title: "لطفا تاریخ یادآوری را وارد کنید ",
    });
    message.classList.remove("error-input");
    dateReminder.parentElement.classList.add("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
    //
  } else if (message.value.trim() == "") {
    Toast.fire({
      icon: "error",
      title: " توضیحات : حداقل 6 کاراکتر وارد کنید",
    });

    message.classList.add("error-input");
    dateReminder.parentElement.classList.remove("error-input");

    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (message.value.trim().length < 6) {
    Toast.fire({
      icon: "error",
      title: " توضیحات : حداقل 6 کاراکتر وارد کنید",
    });

    message.classList.add("error-input");
    dateReminder.parentElement.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  }
  messagesError.length > 0 ? e.preventDefault() : "";
});
