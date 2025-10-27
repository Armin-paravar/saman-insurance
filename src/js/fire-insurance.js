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
//login validtion
let Name = document.querySelector("#name");
let nationalId = document.querySelector("#nationalId");
let mahsole = document.querySelector("#mahsole");
let phonenumber = document.querySelector("#phonenumber");
let city = document.querySelector("#city");
let provinces = document.querySelector("#provinces");
let tozih = document.querySelector("#tozih");
const form = document.querySelector("#form-moshavere");
let phonenumbervalid = /((0?9)|(\+?989))\d{2}\W?\d{3}\W?\d{4}/g;
// nationalid validation

function isNationalIdValid(nationalid) {
  if (nationalid.length < 8 || 10 < nationalid.length) {
    return false;
  }

  if (
    nationalid == "0000000000" ||
    nationalid == "1111111111" ||
    nationalid == "2222222222" ||
    nationalid == "3333333333" ||
    nationalid == "4444444444" ||
    nationalid == "5555555555" ||
    nationalid == "6666666666" ||
    nationalid == "7777777777" ||
    nationalid == "8888888888" ||
    nationalid == "9999999999"
  ) {
    return false;
  }

  if (nationalid.length < 10) {
    let zeroNeeded = 10 - nationalid.length;

    let zeroString = "";
    if (zeroNeeded == 2) {
      zeroString = "00";
    } else {
      zeroString = "0";
    }

    nationalid = zeroString.concat(nationalid);
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += nationalid.charAt(i) * (10 - i);
  }

  let mod = sum % 11;

  let finalValue;
  if (mod >= 2) {
    finalValue = 11 - mod;
  } else {
    finalValue = mod;
  }

  if (finalValue == nationalid.charAt(9)) {
    return true;
  } else {
    return false;
  }
}
// form.addEventListener("submit", (e) => {
//   let messagesError = [];
//   if (
//     Name.value.trim() == "" &&
//     nationalId.value.trim() == "" &&
//     mahsole.value.trim() == 0 &&
//     phonenumber.value.trim() == "" &&
//     city.value.trim() == 0 &&
//     provinces.value.trim() == 0 &&
//     tozih.value.trim() == ""
//   ) {
//     Toast.fire({
//       icon: "error",
//       title: "لطفا فرم را تکمیل کنید",
//     });
//     Name.style.border = "none";
//     mahsole.style.border = "none";
//     nationalId.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("لطفا فرم را تکمیل کنید");
//   } else if (Name.value == "") {
//     Toast.fire({
//       icon: "error",
//       title: " نام خود را وارد کنید",
//     });
//     Name.style.border = "red 1px solid";
//     mahsole.style.border = "none";
//     nationalId.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";

//     messagesError.push("نام خود را وارد کنید");
//   } else if (Name.value.trim().length < 5) {
//     Toast.fire({
//       icon: "error",
//       title: "نام و خانوادگی : حداقل 5 کاراکتر وارد کنید",
//     });
//     Name.style.border = "red 1px solid";
//     mahsole.style.border = "none";
//     nationalId.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("حداقل 5  کاراکتر وارد کنید");
//   } else if (nationalId.value == "") {
//     Toast.fire({
//       icon: "error",
//       title: " کد ملی خود را وارد کنید",
//     });
//     nationalId.style.border = "red 1px solid";
//     Name.style.border = "none";
//     mahsole.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";

//     messagesError.push("کد ملی خود  را وارد کنید");
//   } else if (isNationalIdValid(nationalId.value) == false) {
//     Toast.fire({
//       icon: "error",
//       title: "کد ملی وارد شده صحیح نیست",
//     });
//     nationalId.style.border = "red 1px solid";
//     Name.style.border = "none";
//     mahsole.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("کد ملی وارد شده صحیح نیست");
//   } else if (mahsole.value == 0) {
//     Toast.fire({
//       icon: "error",
//       title: "محصول مورد نظر خود را انتخاب کنید",
//     });
//     mahsole.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("محصول مورد نظر خود را انتخاب کنید");
//   } else if (phonenumber.value == "") {
//     Toast.fire({
//       icon: "error",
//       title: "شماره تلفن خود را وارد کنید",
//     });
//     phonenumber.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     mahsole.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("شماره تلفن خود را وارد کنید");
//   } else if (
//     !phonenumber.value.match(phonenumbervalid) ||
//     phonenumber.value.trim().length > 11
//   ) {
//     Toast.fire({
//       icon: "error",
//       title: "شماره تلفن وارد شده صحیح نیست",
//     });
//     phonenumber.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     mahsole.style.border = "none";
//     city.style.border = "none";
//     provinces.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("شماره تلفن وارد شده صحیح نیست");
//   } else if (provinces.value == 0) {
//     Toast.fire({
//       icon: "error",
//       title: "استان مورد نظر را انتخاب کنید",
//     });
//     provinces.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     mahsole.style.border = "none";
//     city.style.border = "none";
//     phonenumber.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("استان مورد نظر را انتخاب کنید");
//   } else if (city.value == 0) {
//     Toast.fire({
//       icon: "error",
//       title: "َشهر مورد نظر را انتخاب کنید",
//     });
//     city.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     mahsole.style.border = "none";
//     provinces.style.border = "none";
//     phonenumber.style.border = "none";
//     tozih.style.border = "none";
//     messagesError.push("َشهر مورد نظر را انتخاب کنید");
//   } else if (tozih.value.trim().length < 6) {
//     Toast.fire({
//       icon: "error",
//       title: "توضیحات : حداقل 6 کاراکتر وارد کنید",
//     });
//     tozih.style.border = "red 1px solid";
//     Name.style.border = "none";
//     nationalId.style.border = "none";
//     mahsole.style.border = "none";
//     provinces.style.border = "none";
//     phonenumber.style.border = "none";
//     city.style.border = "none";
//     messagesError.push("حداقل 6 کاراکتر وارد کنید");
//   }
//   messagesError.length > 0 ? e.preventDefault() : "";
// });

// btn to form
$("#btn-moshavere").on("click", function (e) {
  e.preventDefault();
  const top = $("#form-moshavere").offset().top;
  $("html, body").animate({ scrollTop: top - 300 }, 1000);
});

// طرح‌های مسکونی بیمه آتش‌سوزی

let Buttons = document.querySelectorAll(".selectSection button");

for (let button of Buttons) {
  button.addEventListener("click", (e) => {
    const et = e.target;
    const active = document.querySelector(".active");
    if (active) {
      active.classList.remove("active");
    }
    et.classList.add("active");

    let allContent = document.querySelectorAll(".content");

    for (let content of allContent) {
      if (
        content.getAttribute("data-number") ===
        button.getAttribute("data-number")
      ) {
        content.style.display = "flex";
      } else {
        content.style.display = "none";
      }
    }
  });
}
// طرح‌های کسب و کار بیمه آتش‌سوزی

let Buttons2 = document.querySelectorAll(".selectSection2 button");

for (let button of Buttons2) {
  button.addEventListener("click", (e) => {
    const et = e.target;
    const active = document.querySelector(".active2");
    if (active) {
      active.classList.remove("active2");
    }
    et.classList.add("active2");

    let allContent2 = document.querySelectorAll(".content2");

    for (let content of allContent2) {
      if (
        content.getAttribute("data-number") ===
        button.getAttribute("data-number")
      ) {
        content.style.display = "flex";
      } else {
        content.style.display = "none";
      }
    }
  });
}
// accordian
const items = document.querySelectorAll(".accordion button");

function toggleAccordion() {
  const itemToggle = this.getAttribute("aria-expanded");

  for (i = 0; i < items.length; i++) {
    items[i].setAttribute("aria-expanded", "false");
  }

  if (itemToggle == "false") {
    this.setAttribute("aria-expanded", "true");
  }
}

items.forEach((item) => item.addEventListener("click", toggleAccordion));
