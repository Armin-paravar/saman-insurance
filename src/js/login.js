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

//login validtion
const userName = document.querySelector("#username");
const password = document.querySelector("#password");
const form = document.querySelector("form");
const error = document.querySelector("#error");
form.addEventListener("submit", (e) => {
  let messagesError = [];

  if (userName.value == "" && password.value == "") {
    Toast.fire({
      icon: "error",
      title: " رمز و نام خود را وارد کنید",
    });
    password.style.border = "none";
    userName.style.border = "none";
    messagesError.push(" رمز و نام خود را وارد کنید");
  } else if (userName.value == "") {
    Toast.fire({
      icon: "error",
      title: " نام خود را وارد کنید",
    });
    userName.style.border = "1px solid red";
    password.style.border = "none";
    messagesError.push("نام خود را وارد کنید");
  } else if (userName.value.trim().length < 3) {
    Toast.fire({
      icon: "error",
      title: "نام : حداقل 3 کاراکتر وارد کنید",
    });
    userName.style.border = "1px solid red";
    password.style.border = "none";
    messagesError.push("حداقل 3 کاراکتر وارد کنید");
  } else if (password.value.length == 0) {
    Toast.fire({
      icon: "error",
      title: " رمز عبور خود را وارد کنید",
    });
    password.style.border = "1px solid red";
    userName.style.border = "none";
    messagesError.push(" رمز عبور خود را وارد کنید");
  } else if (password.value !== "user") {
    Toast.fire({
      icon: "error",
      title: "رمز عبور یا نام اشتباه است ",
    });
    password.style.border = "1px solid red";
    userName.style.border = "none";
    messagesError.push("رمز عبور یا نام اشتباه است ");
  }

  messagesError.length > 0 ? e.preventDefault() : "";
}); // Functions for select elems with id & class

//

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
