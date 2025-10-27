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

//signup validtion
let Name = document.querySelector("#name");
let userName = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let ConfirmPassword = document.querySelector("#Confirm_Password");
const form = document.querySelector("form");
const error = document.querySelector("#error");
let mailRegex = /^[a-zA-Z][a-zA-Z0-9\-\_\.]+@[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}$/;
let lowerCaseLetters = /[a-z]/g;
let numbers = /[0-9]/g;

form.addEventListener("submit", (e) => {
  let messagesError = [];

  if (
    userName.value.trim() == "" &&
    password.value.trim() == "" &&
    Name.value.trim() == "" &&
    email.value.trim() == "" &&
    ConfirmPassword.value.trim() == ""
  ) {
    Toast.fire({
      icon: "error",
      title: "لطفا فرم را تکمیل کنید",
    });
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (Name.value == "") {
    Toast.fire({
      icon: "error",
      title: " نام خود را وارد کنید",
    });
    Name.style.border = "red 1px solid";
    email.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";

    messagesError.push("نام خود را وارد کنید");
  } else if (Name.value.trim().length < 5) {
    Toast.fire({
      icon: "error",
      title: "نام و خانوادگی : حداقل 5 کاراکتر وارد کنید",
    });
    Name.style.border = "red 1px solid";
    email.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("حداقل 5  کاراکتر وارد کنید");
  } else if (email.value == "") {
    Toast.fire({
      icon: "error",
      title: " ایمیل خود را وارد کنید",
    });
    email.style.border = "red 1px solid";
    Name.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";

    messagesError.push("ایمیل خود  را وارد کنید");
  } else if (!email.value.match(mailRegex)) {
    Toast.fire({
      icon: "error",
      title: "ایمیل وارد شده صحیح نیست",
    });
    email.style.border = "red 1px solid";
    Name.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";

    messagesError.push("ایمیل وارد شده صحیح نیست");
  } else if (userName.value == "") {
    Toast.fire({
      icon: "error",
      title: "نام کاربری خود را وارد کنید",
    });
    userName.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("نام کاربری خود را وارد کنید");
  } else if (userName.value.trim().length < 3) {
    Toast.fire({
      icon: "error",
      title: "نام کاربری : حداقل 3 کاراکتر وارد کنید",
    });
    userName.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    password.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("نام کاربری : حداقل 6 کاراکتر وارد کنید");
  } else if (password.value == "") {
    Toast.fire({
      icon: "error",
      title: "رمز عبور خود را وارد کنید",
    });
    password.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("حداقل یک حروف وارد کنید");
    messagesError.push("رمز عبور خود را وارد کنید");
  } else if (!password.value.match(lowerCaseLetters)) {
    Toast.fire({
      icon: "error",
      title: "رمز عبور : حداقل یک حروف وارد کنید",
    });
    password.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("حداقل یک حروف وارد کنید");
  } else if (!password.value.match(numbers)) {
    Toast.fire({
      icon: "error",
      title: "رمز عبور : حداقل یک عدد وارد کنید",
    });
    password.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("حداقل یک عدد وارد کنید");
  } else if (password.value.trim().length < 6) {
    Toast.fire({
      icon: "error",
      title: "رمز عبور : حداقل 6 کاراکتر وارد کنید",
    });
    password.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    ConfirmPassword.style.border = "none";
    messagesError.push("حداقل 6 کاراکتر وارد کنید");
  } else if (ConfirmPassword.value != password.value) {
    Toast.fire({
      icon: "error",
      title: "رمز عبور مطابقت ندارد",
    });
    ConfirmPassword.style.border = "red 1px solid";
    Name.style.border = "none";
    email.style.border = "none";
    userName.style.border = "none";
    password.style.border = "none";
    messagesError.push("رمز عبور مطابقت ندارد");
  }
  messagesError.length > 0 ? e.preventDefault() : "";
});
// password show
$(function () {
  $("body").on("click", ".eye-icon", function () {
    const eye = $(this).children("i");

    if (eye.hasClass("fa-eye-slash")) {
      eye.removeClass("fa-eye-slash");
      eye.addClass("fa-eye");
      $("#password").attr("type", "text");
    } else {
      eye.removeClass("fa-eye");
      eye.addClass("fa-eye-slash");
      $("#password").attr("type", "password");
    }
  });
});
// confirm password show
$(function () {
  $("body").on("click", ".eye-icon2", function () {
    const eye = $(this).children("i");
    if (eye.hasClass("fa-eye-slash")) {
      eye.removeClass("fa-eye-slash");
      eye.addClass("fa-eye");
      $("#Confirm_Password").attr("type", "text");
    } else {
      eye.removeClass("fa-eye");
      eye.addClass("fa-eye-slash");
      $("#Confirm_Password").attr("type", "password");
    }
  });
});
