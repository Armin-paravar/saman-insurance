// form name validation

function formnamechecker() {
  let name = document.getElementById("firstname");
  let errorMsg = document.getElementById("errormsg-name");
  if (name.value.length == "") {
    errorMsg.style.display = "none";
    name.style.border = "1px solid lightgray";
    errorMsg.innerHTML = "";
    name.blur();
    return false;
  } else if (name.value.length < 5) {
    errorMsg.innerHTML = "حداقل 5 کاراکتر وارد کنید";
    errorMsg.style.display = "block";
    name.style.border = "2px solid #ff0000";
    return false;
  } else {
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    name.style.border = "2px solid #2ecc71";

    return true;
  }
}
// form email validation

function formemailchecker() {
  let mailRegex =
    /^[a-zA-Z][a-zA-Z0-9\-\_\.]+@[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}$/;
  let email = document.getElementById("email");
  let errorMsg = document.getElementById("errormsg-email");
  if (email.value.match(mailRegex)) {
    errorMsg.style.display = "none";
    email.style.border = "2px solid #2ecc71";

    return true;
  } else if (email.value == "") {
    errorMsg.style.display = "none";
    email.style.border = "1px solid lightgray";
    email.blur();
    return false;
  } else {
    email.style.border = "2px solid #ff0000";
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "ایمیل وارد شده صحیح نیست";
    return false;
  }
}
// form phone number validation

function formphonechecker() {
  let phonenumber = document.getElementById("phonenumber");
  let errorMsg = document.getElementById("errormsg-phone");
  if (phonenumber.value.length == "") {
    errorMsg.style.display = "none";
    phonenumber.blur();
    phonenumber.style.border = "1px solid lightgray";
    errorMsg.innerHTML = "";
    return false;
  } else if (phonenumber.value.length !== 11 || isNaN(phonenumber.value)) {
    errorMsg.innerHTML = "شماره تلفن وارد شده صحیح نیست";
    errorMsg.style.display = "block";
    phonenumber.style.border = "2px solid #ff0000";
    return false;
  } else {
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    phonenumber.style.border = "2px solid #2ecc71";
    return true;
  }
}

// form title validation

function formtitlechecker() {
  let title = document.getElementById("title");
  let errorMsg = document.getElementById("errormsg-title");
  if (title.value.length == "") {
    errorMsg.style.display = "none";
    title.style.border = "1px solid lightgray";
    errorMsg.innerHTML = "";
    title.blur();
    return false;
  } else if (title.value.length < 6) {
    errorMsg.innerHTML = "حداقل 6 کاراکتر وارد کنید";
    errorMsg.style.display = "block";
    title.style.border = "2px solid #ff0000";
    return false;
  } else {
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    title.style.border = "2px solid #2ecc71";
    return true;
  }
}

// form text number validation

function formtextchecker() {
  let message = document.getElementById("message");

  let errorMsg = document.getElementById("errormsg-text");
  if (message.value.length == "") {
    errorMsg.style.display = "none";
    message.style.border = "1px solid lightgray";
    errorMsg.innerHTML = "";
    message.blur();

    return false;
  } else if (message.value.length < 15) {
    errorMsg.innerHTML = "حداقل 15 کاراکتر وارد کنید";
    errorMsg.style.display = "block";
    message.style.border = "2px solid #ff0000";
    return false;
  } else {
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    message.style.border = "2px solid #2ecc71";
    return true;
  }
}

// submit form

document.getElementById("form").addEventListener("submit", function (event) {
  let errorMsg = document.getElementById("errormsg-form");

  event.preventDefault();
  if (formnamechecker() == false) {
    errorMsg.innerHTML = "لطفا نام خود را وارد کنید";
    errorMsg.style.display = "block";
  } else if (formemailchecker() == false) {
    errorMsg.innerHTML = "لطفا ایمیل خود را وارد کنید";
    errorMsg.style.display = "block";
  } else if (formphonechecker() == false) {
    errorMsg.innerHTML = "لطفا شماره خود را وارد کنید";
    errorMsg.style.display = "block";
  } else if (formtitlechecker() == false) {
    errorMsg.innerHTML = "لطفا عنوان خود را وارد کنید";
    errorMsg.style.display = "block";
  } else if (formtextchecker() == false) {
    errorMsg.innerHTML = "لطفا نظر خود را وارد کنید";
    errorMsg.style.display = "block";
  } else {
    errorMsg.style.display = "none";
    errorMsg.innerHTML = "";
    window.location.pathname = "/src/index.html";
  }
});
