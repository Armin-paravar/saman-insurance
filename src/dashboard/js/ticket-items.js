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

const onButtonClick = (messageInput, chatMessages) => {
  messageInput.rows = 1;

  const messageText = messageInput.value;

  if (messageText.trim() === "") {
    return false;
  }

  const messageDiv = document.createElement("div");
  const bubbleDiv = document.createElement("div");
  const bubbleTextDiv = document.createElement("p");
  const timediv = document.createElement("div");
  const timespan1 = document.createElement("span");
  const timespan2 = document.createElement("span");
  const timeicon = document.createElement("i");

  messageDiv.classList.add("user-message");
  // add time and icon
  bubbleDiv.classList.add("text");
  timediv.className = "text-color-gray flex gap-1 items-center";

  bubbleTextDiv.innerText = messageText;
  // add zero before time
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
  bubbleDiv.appendChild(bubbleTextDiv);

  messageDiv.appendChild(bubbleDiv);
  timediv.appendChild(timeicon);
  timediv.appendChild(timespan1);
  timediv.appendChild(timespan2);
  messageDiv.appendChild(timediv);

  chatMessages.appendChild(messageDiv);
  messageInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
};
