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
//MAKESURE alert
function SweetAlertMAKESURE() {
  Swal.fire({
    title: "آیا از حذف این یادآور اطمینان دارید؟",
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
        text: "یادآور شما با موفقیت حذف شد!",
        icon: "success",
      });
    }
  });
}
const makeSure = document.getElementById("makeSure");
makeSure.addEventListener("click", SweetAlertMAKESURE);
// line clamp
const lineClamp = document.getElementById("line-clamp");
const readMore = document.getElementById("read-more");
//res
var responsive = window.matchMedia("(min-width: 640px)");
if (responsive.matches) {
  readMore.classList.remove("hidden");
  readMore.addEventListener("click", () => {
    lineClamp.classList.toggle("line-clamp-1");
    // تکست مشاهده
    if (!lineClamp.classList.contains("line-clamp-1"))
      readMore.innerHTML =
        "مشاهده کمتر <i class='fa-regular fa-chevron-up'></i>";
    else
      readMore.innerHTML =
        "مشاهده بیشتر <i class='fa-regular fa-chevron-down'></i>";
  });
} else {
  lineClamp.classList.remove("line-clamp-1");
}
