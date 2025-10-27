const ENTER_KEY = "Enter";

//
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
document.addEventListener("DOMContentLoaded", function () {
  function SweetAlertMAKESURE() {
    Swal.fire({
      title: "از بستن تیکت مطمئن هستید؟",
      text: "تیکت بعد از بسته شدن قابل تغییر نخواهد بود",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "بستن",
      confirmButtonText: "بله",
    }).then((result) => {
      if (result.isConfirmed) {
        Toast.fire({
          confirmButtonText: "بستن",
          text: "تیکت شما با موفقیت بسته شد!",
          icon: "success",
        });
      }
    });
  }
  const makeSure = document.getElementById("makeSure");
  makeSure.addEventListener("click", SweetAlertMAKESURE);
  //
  const messageInput = document.getElementById("message-input");
  const sendButton = document.getElementById("send-button");
  const chatMessages = document.getElementById("text-container");

  sendButton.addEventListener("click", () =>
    onButtonClick(messageInput, chatMessages)
  );
  // expend textArea
  function getScrollHeight(elm) {
    var savedValue = elm.value;
    elm.value = "";
    elm._baseScrollHeight = elm.scrollHeight;
    elm.value = savedValue;
  }

  function onExpandableTextareaInput({ target: elm }) {
    if (!elm.classList.contains("autoExpand") || !elm.nodeName == "TEXTAREA")
      return;
    var minRows = elm.getAttribute("data-min-rows") | 0,
      rows;
    !elm._baseScrollHeight && getScrollHeight(elm);

    elm.rows = minRows;
    rows = Math.ceil((elm.scrollHeight - elm._baseScrollHeight) / 16);
    elm.rows = minRows + rows;
  }

  // global delegated event listener
  document.addEventListener("input", onExpandableTextareaInput);

  // messageInput.addEventListener("keyup", (event) => {
  //   if (event.shiftKey && event.key == ENTER_KEY) {
  //     event.preventDefault();
  //   } else if (event.key === ENTER_KEY && !messageInput.value.trim() == "") {
  //     messageInput.rows = 1;
  //     sendButton.click();
  //   } else {
  //     event.preventDefault();
  //   }
  // });
});
function setupElement(element, popup) {
  element.addEventListener("click", (e) => {
    e.stopPropagation();
    document
      .querySelectorAll(".chat-option")
      .forEach((popup) => popup.classList.remove("show"));

    popup.classList.toggle("show");
  });
}

document.querySelectorAll(".edit-text").forEach((element) => {
  let popup = element.children[1];

  if (popup && popup.classList.contains("chat-option")) {
    setupElement(element, popup);
  }
});
let counter = document.querySelectorAll(".edit-text").length;
const onButtonClick = (messageInput, chatMessages) => {
  messageInput.rows = 1;

  const messageText = messageInput.value;

  if (messageText.trim() === "") {
    return false;
  }

  const messageDiv = document.createElement("div");
  const IconSupport = document.createElement("div");
  const IMGIconSupport = document.createElement("img");
  const deletePost = document.createElement("span");
  const deletePostIcon = document.createElement("i");
  const textANDtime = document.createElement("div");
  const bubbleDiv = document.createElement("div");
  const bubbleTextDiv = document.createElement("p");
  const timediv = document.createElement("div");
  const timespan1 = document.createElement("span");
  const timespan2 = document.createElement("span");
  const timeicon = document.createElement("i");

  messageDiv.classList.add("support-message");
  IconSupport.classList.add("icon-support");
  deletePost.classList.add("edit-text");
  deletePost.id = "edit-text";
  deletePostIcon.className = "fa-solid fa-ellipsis-vertical text-lg";
  // add time and icon
  textANDtime.className = "flex items-end flex-col gap-2";
  IMGIconSupport.src = "../../assets/image/logo/main.webp";
  bubbleDiv.classList.add("text");
  timediv.className = "text-color-gray flex gap-1 items-center";

  bubbleTextDiv.innerText = messageText;
  function zeros(i) {
    if (i < 10) {
      return "0" + i;
    } else {
      return i;
    }
  }
  const data = new Date();
  timeicon.className = "fa-light fa-clock text-sm mb-[2px]";
  timespan1.innerText = data.toLocaleDateString("fa-IR") + " - ";
  timespan2.innerText = `${zeros(data.getHours())}:${zeros(data.getMinutes())}`;

  counter++;
  deletePost.dataset.id = counter;

  const popup = document.createElement("div");
  const popupul = document.createElement("ul");
  const popupli = document.createElement("li");
  const popupbtn = document.createElement("button");
  const popupbtnicon = document.createElement("i");
  popup.classList.add("chat-option");
  popup.appendChild(popupul);
  popupul.appendChild(popupli);
  popupli.appendChild(popupbtn);
  popupbtn.innerText = "حذف پیام";
  popupbtnicon.className = "fa-regular fa-trash-alt text-lg";
  popupbtn.appendChild(popupbtnicon);
  deletePost.addEventListener("click", (e) => {
    e.stopPropagation();

    document
      .querySelectorAll(".chat-option.show")
      .forEach((p) => p.classList.remove("show"));

    popup.classList.toggle("show");
  });

  deletePost.appendChild(deletePostIcon);
  deletePost.appendChild(popup);

  bubbleDiv.appendChild(deletePost);
  bubbleDiv.appendChild(bubbleTextDiv);

  textANDtime.appendChild(bubbleDiv);
  textANDtime.appendChild(timediv);
  timediv.appendChild(timeicon);
  timediv.appendChild(timespan1);
  timediv.appendChild(timespan2);
  IconSupport.appendChild(IMGIconSupport);
  messageDiv.appendChild(textANDtime);
  messageDiv.appendChild(IconSupport);

  chatMessages.appendChild(messageDiv);
  messageInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

document.addEventListener("click", () => {
  document
    .querySelectorAll(".chat-option")
    .forEach((popup) => popup.classList.remove("show"));
});
