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
  var dropdown = $(".select-club-services");
  //   console.log(document.querySelector("select.select-club-services").value);
  if (dropdown !== e.target && !dropdown.has(e.target).length) {
    dropdown.removeClass("open");
  }
});

// upload
const uploadArea = document.querySelector("#uploadArea");

const dropZoon = document.querySelector("#dropZoon");

const loadingText = document.querySelector("#loadingText");

const fileInput = document.querySelector("#fileInput");

const previewImage = document.querySelector("#previewImage");

const fileDetails = document.querySelector("#fileDetails");

const uploadedFile = document.querySelector("#uploadedFile");

const uploadedFileInfo = document.querySelector("#uploadedFileInfo");

const uploadedFiletextInfo = document.querySelector(".uploaded-file__name");

const uploadedFileIconText = document.querySelector(
  ".uploaded-file__icon-text"
);

const uploadedFileCounter = document.querySelector(".uploaded-file__counter");

const toolTipData = document.querySelector(".upload-area__tooltip-data");

const imagesTypes = ["jpeg", "png", "svg", "gif"];

toolTipData.innerHTML = [...imagesTypes].join(", .");

dropZoon.addEventListener("dragover", function (event) {
  event.preventDefault();

  dropZoon.classList.add("drop-zoon--over");
});

dropZoon.addEventListener("dragleave", function (event) {
  dropZoon.classList.remove("drop-zoon--over");
});

dropZoon.addEventListener("drop", function (event) {
  event.preventDefault();

  dropZoon.classList.remove("drop-zoon--over");

  const file = event.dataTransfer.files[0];

  uploadFile(file);
});

dropZoon.addEventListener("click", function (event) {
  fileInput.click();
});

fileInput.addEventListener("change", function (event) {
  const file = event.target.files[0];

  uploadFile(file);
});

function uploadFile(file) {
  const fileReader = new FileReader();
  const fileType = file.type;
  const fileSize = file.size;

  if (fileValidate(fileType, fileSize)) {
    dropZoon.classList.add("drop-zoon--Uploaded");

    loadingText.style.display = "block";
    previewImage.style.display = "none";

    uploadedFile.classList.remove("uploaded-file--open");
    uploadedFileInfo.classList.remove("uploaded-file__info--active");

    fileReader.addEventListener("load", function () {
      setTimeout(function () {
        uploadArea.classList.add("upload-area--open");

        loadingText.style.display = "none";
        previewImage.style.display = "block";

        fileDetails.classList.add("file-details--open");
        uploadedFile.classList.add("uploaded-file--open");
        uploadedFileInfo.classList.add("uploaded-file__info--active");
      }, 500);

      previewImage.setAttribute("src", fileReader.result);

      uploadedFiletextInfo.innerHTML = file.name;

      progressMove();
    });

    fileReader.readAsDataURL(file);
  } else {
    this;
  }
}

function progressMove() {
  let counter = 0;

  setTimeout(() => {
    let counterIncrease = setInterval(() => {
      if (counter === 100) {
        clearInterval(counterIncrease);
      } else {
        counter = counter + 10;
        uploadedFileCounter.innerHTML = `${counter}%`;
      }
    }, 100);
  }, 600);
}

function fileValidate(fileType, fileSize) {
  let isImage = imagesTypes.filter(
    (type) => fileType.indexOf(`image/${type}`) !== -1
  );

  if (isImage[0] === "jpeg") {
    uploadedFileIconText.innerHTML = "jpg";
  } else {
    uploadedFileIconText.innerHTML = isImage[0];
  }

  if (isImage.length !== 0) {
    if (fileSize <= 20000000) {
      return true;
    } else {
      return (
        Toast.fire({
          icon: "error",
          title: "فایل وارد شده باید کمتر از 20 مگابایت باشد",
        }),
        false
      );
    }
  } else {
    return (
      Toast.fire({
        icon: "error",
        title: "لطفا از نوع فایل ارسال شده مطمئن شوید",
      }),
      false
    );
  }
}

// validate
const form = document.querySelector("form");
const textInfo = document.getElementById("text-info");
const order = document.getElementById("order");
const message = document.getElementById("message");
const userCode = document.getElementById("user-code");
function isNumeric(value) {
  return /^\d+$/.test(value);
}
form.addEventListener("submit", (e) => {
  let messagesError = [];
  if (
    textInfo.value.trim() == "" &&
    order.value.trim() == "" &&
    message.value.trim() == 0 &&
    userCode.value.trim() == 0 &&
    fileInput.value.trim() == ""
  ) {
    Toast.fire({
      icon: "error",
      title: "لطفا فرم را تکمیل کنید",
    });
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (textInfo.value.trim() == "") {
    Toast.fire({
      icon: "error",
      title: " موضوع پیام را وارد کنید",
    });
    textInfo.classList.add("error-input");
    message.classList.remove("error-input");
    userCode.classList.remove("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
    //
  } else if (textInfo.value.trim().length < 3) {
    Toast.fire({
      icon: "error",
      title: "موضوع پیام : حداقل 3 کاراکتر وارد کنید",
    });
    textInfo.classList.add("error-input");
    userCode.classList.remove("error-input");
    message.classList.remove("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (userCode.value.trim() == "") {
    Toast.fire({
      icon: "error",
      title: "کد کارشناسی کاربر را وارد کنید",
    });
    userCode.classList.add("error-input");
    textInfo.classList.remove("error-input");
    message.classList.remove("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (
    userCode.value.trim().length < 2 ||
    !isNumeric(userCode.value.trim())
  ) {
    Toast.fire({
      icon: "error",
      title: "کد کارشناسی کاربر معتبر نیست",
    });
    userCode.classList.add("error-input");
    textInfo.classList.remove("error-input");
    message.classList.remove("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (message.value.trim() == "") {
    Toast.fire({
      icon: "error",
      title: " توضیحات : حداقل 6 کاراکتر وارد کنید",
    });
    userCode.classList.remove("error-input");
    textInfo.classList.remove("error-input");
    message.classList.add("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (message.value.trim().length < 6) {
    Toast.fire({
      icon: "error",
      title: " توضیحات : حداقل 6 کاراکتر وارد کنید",
    });

    textInfo.classList.remove("error-input");
    userCode.classList.remove("error-input");
    message.classList.add("error-input");
    order.classList.remove("error-input");
    messagesError.push("لطفا فرم را تکمیل کنید");
  }
  messagesError.length > 0 ? e.preventDefault() : "";
});
