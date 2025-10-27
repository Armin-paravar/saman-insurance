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
const form = document.querySelector("form");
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
form.addEventListener("submit", (e) => {
  let messagesError = [];
  if (
    Name.value.trim() == "" &&
    nationalId.value.trim() == "" &&
    mahsole.value.trim() == 0 &&
    phonenumber.value.trim() == "" &&
    city.value.trim() == 0 &&
    provinces.value.trim() == 0 &&
    tozih.value.trim() == ""
  ) {
    Toast.fire({
      icon: "error",
      title: "لطفا فرم را تکمیل کنید",
    });
    Name.style.border = "none";
    mahsole.style.border = "none";
    nationalId.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("لطفا فرم را تکمیل کنید");
  } else if (Name.value == "") {
    Toast.fire({
      icon: "error",
      title: " نام خود را وارد کنید",
    });
    Name.style.border = "red 1px solid";
    mahsole.style.border = "none";
    nationalId.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";

    messagesError.push("نام خود را وارد کنید");
  } else if (Name.value.trim().length < 5) {
    Toast.fire({
      icon: "error",
      title: "نام و خانوادگی : حداقل 5 کاراکتر وارد کنید",
    });
    Name.style.border = "red 1px solid";
    mahsole.style.border = "none";
    nationalId.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("حداقل 5  کاراکتر وارد کنید");
  } else if (nationalId.value == "") {
    Toast.fire({
      icon: "error",
      title: " کد ملی خود را وارد کنید",
    });
    nationalId.style.border = "red 1px solid";
    Name.style.border = "none";
    mahsole.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";

    messagesError.push("کد ملی خود  را وارد کنید");
  } else if (isNationalIdValid(nationalId.value) == false) {
    Toast.fire({
      icon: "error",
      title: "کد ملی وارد شده صحیح نیست",
    });
    nationalId.style.border = "red 1px solid";
    Name.style.border = "none";
    mahsole.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("کد ملی وارد شده صحیح نیست");
  } else if (mahsole.value == 0) {
    Toast.fire({
      icon: "error",
      title: "محصول مورد نظر خود را انتخاب کنید",
    });
    mahsole.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("محصول مورد نظر خود را انتخاب کنید");
  } else if (phonenumber.value == "") {
    Toast.fire({
      icon: "error",
      title: "شماره تلفن خود را وارد کنید",
    });
    phonenumber.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    mahsole.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("شماره تلفن خود را وارد کنید");
  } else if (
    !phonenumber.value.match(phonenumbervalid) ||
    phonenumber.value.trim().length > 11
  ) {
    Toast.fire({
      icon: "error",
      title: "شماره تلفن وارد شده صحیح نیست",
    });
    phonenumber.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    mahsole.style.border = "none";
    city.style.border = "none";
    provinces.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("شماره تلفن وارد شده صحیح نیست");
  } else if (provinces.value == 0) {
    Toast.fire({
      icon: "error",
      title: "استان مورد نظر را انتخاب کنید",
    });
    provinces.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    mahsole.style.border = "none";
    city.style.border = "none";
    phonenumber.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("استان مورد نظر را انتخاب کنید");
  } else if (city.value == 0) {
    Toast.fire({
      icon: "error",
      title: "َشهر مورد نظر را انتخاب کنید",
    });
    city.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    mahsole.style.border = "none";
    provinces.style.border = "none";
    phonenumber.style.border = "none";
    tozih.style.border = "none";
    messagesError.push("َشهر مورد نظر را انتخاب کنید");
  } else if (tozih.value.trim().length < 6) {
    Toast.fire({
      icon: "error",
      title: "توضیحات : حداقل 6 کاراکتر وارد کنید",
    });
    tozih.style.border = "red 1px solid";
    Name.style.border = "none";
    nationalId.style.border = "none";
    mahsole.style.border = "none";
    provinces.style.border = "none";
    phonenumber.style.border = "none";
    city.style.border = "none";
    messagesError.push("حداقل 6 کاراکتر وارد کنید");
  }
  messagesError.length > 0 ? e.preventDefault() : "";
});

// btn to form
$("#btn-moshavere").on("click", function (e) {
  e.preventDefault();
  const top = $("form").offset().top;
  $("html, body").animate({ scrollTop: top - 260 }, 1000);
});
// span to tabs
$("#span-to-tabs").on("click", function (e) {
  e.preventDefault();
  const top = $("#ootb-tabcordion").offset().top;
  $("html, body").animate({ scrollTop: top - 150 }, 1000);
});
// tabs
(function () {
  "use strict";

  const keyboardSupport = function (container, hasTabs) {
    const tablist = container.querySelectorAll('[role="tablist"]')[0];
    let tabs;
    let panels;

    const generateArrays = function () {
      panels = container.querySelectorAll('[role="tabpanel"]');
      tabs = container.querySelectorAll('[role="tab"]');
    };

    generateArrays();

    // For easy reference
    const keys = {
      end: 35,
      home: 36,
      left: 37,
      up: 38,
      right: 39,
      down: 40,
      delete: 46,
      enter: 13,
      space: 32,
    };

    // Add or subtract depending on key pressed
    const direction = {
      37: -1,
      38: -1,
      39: 1,
      40: 1,
    };

    // Deactivate all tabs and tab panels
    const deactivateTabs = function () {
      for (let t = 0; t < tabs.length; t++) {
        tabs[t].setAttribute("tabindex", "-1");
        tabs[t].setAttribute("aria-selected", "false");
      }
    };

    // Activates any given tab panel
    const activateTab = function (tab, setFocus) {
      setFocus = setFocus || true;
      // Deactivate all other tabs
      deactivateTabs();

      // Remove tabindex attribute
      tab.removeAttribute("tabindex");

      // Set the tab as selected
      tab.setAttribute("aria-selected", "true");

      // Set focus when required
      if (setFocus) {
        tab.focus();
      }
    };

    const triggerTabClick = function (e) {
      const clickedId = e.target.getAttribute("id");
      if (clickedId) {
        const clickedTab = container.querySelector(
          '[aria-controls="' + clickedId + '"]'
        );
        clickedTab.click();
        document.getElementById(clickedId).scrollIntoView({
          behavior: "smooth",
        });
      }
    };

    const accordionClickEventListener = function (event) {
      triggerTabClick(event);
    };

    // When a tab is clicked, activateTab is fired to activate it
    const clickEventListener = function (event) {
      const tab = event.target;
      activateTab(tab, false);
    };

    // Make a guess
    const focusFirstTab = function () {
      const target = hasTabs ? tabs : panels;
      target[0].focus();
    };

    // Make a guess
    const focusLastTab = function () {
      const target = hasTabs ? tabs : panels;
      target[target.length - 1].focus();
    };

    // Either focus the next, previous, first, or last tab
    // depending on key pressed
    const switchTabOnArrowPress = function (event) {
      const pressed = event.keyCode;

      if (direction[pressed]) {
        const target = event.target;
        const targetElems = hasTabs ? tabs : panels;
        if (target.index !== undefined) {
          if (targetElems[target.index + direction[pressed]]) {
            targetElems[target.index + direction[pressed]].focus();
          } else if (pressed === keys.left || pressed === keys.up) {
            focusLastTab();
          } else if (pressed === keys.right || pressed == keys.down) {
            focusFirstTab();
          }
        }
      }
    };

    // When a tablist's aria-orientation is set to vertical,
    // only up and down arrow should function.
    // In all other cases only left and right arrow function.
    const determineOrientation = function (event) {
      const key = event.keyCode;
      const vertical = tablist
        ? tablist.getAttribute("aria-orientation") === "vertical"
        : null;
      let proceed = false;

      if (vertical || !hasTabs) {
        if (key === keys.up || key === keys.down) {
          event.preventDefault();
          proceed = true;
        }
      } else {
        if (key === keys.left || key === keys.right) {
          proceed = true;
        }
      }

      if (proceed) {
        switchTabOnArrowPress(event);
      }
    };

    // Handle keydown on tabs
    const keydownEventListener = function (event) {
      const key = event.keyCode;
      switch (key) {
        case keys.end:
          event.preventDefault();
          // Activate last tab
          focusLastTab();
          break;
        case keys.home:
          event.preventDefault();
          // Activate first tab
          focusFirstTab();
          break;

        // Up and down are in keydown
        // because we need to prevent page scroll >:)
        case keys.up:
        case keys.down:
          determineOrientation(event);
          break;
      }
    };

    // Handle keyup on tabs
    const keyupEventListener = function (event) {
      const key = event.keyCode;
      switch (key) {
        case keys.left:
        case keys.right:
          determineOrientation(event);
          break;
        case keys.enter:
        case keys.space:
          if (hasTabs) {
            activateTab(event.target);
          } else {
            triggerTabClick(event);
          }
          break;
      }
    };

    const addListeners = function (index) {
      const target = hasTabs ? tabs[index] : panels[index];
      tabs[index].addEventListener("click", clickEventListener);
      if (target) {
        if (!hasTabs) {
          target.addEventListener("click", accordionClickEventListener);
        }
        target.addEventListener("keydown", keydownEventListener);
        target.addEventListener("keyup", keyupEventListener);
        // Build an array with all tabs (<button>s) in it
        target.index = index;
      }
    };

    // Bind listeners
    for (let i = 0; i < tabs.length; ++i) {
      addListeners(i);
    }

    // Accordion mode
    if (!hasTabs) {
      for (const panel of panels) {
        panel.onclick = function (e) {
          triggerTabClick(e);
        };
      }
    }
  };

  const toggleClass = function (otherElems, thisELem, className = "is-active") {
    for (const otherElem of otherElems) {
      otherElem.classList.remove(className);
    }
    thisELem.classList.add(className);
  };

  const toggleVerticalTabs = function (tabContainer, tabs, items, item) {
    item.onclick = function (e) {
      const currId = item.getAttribute("id");
      const tab = tabContainer.querySelector(
        '.ootb-tabcordion--tabs [aria-controls="' + currId + '"]'
      );
      toggleClass(tabs, tab);
      toggleClass(items, item);
    };
  };

  const toggleTabs = function (tabContainer) {
    const tabs = tabContainer.querySelectorAll(".ootb-tabcordion--tabs .tab");
    const items = tabContainer.querySelectorAll(".ootb-tabcordion--entry");
    for (const tab of tabs) {
      tab.onclick = function () {
        const target = tab.getAttribute("aria-controls");
        const content = document.getElementById(target);
        toggleClass(tabs, tab);
        toggleClass(items, content);
      };
    }
    for (const item of items) {
      toggleVerticalTabs(tabContainer, tabs, items, item);
    }
  };

  const hasTabs = function (container) {
    return container.classList.contains("has-tabs");
  };

  const modeSwitcher = function (tabContainer, containerWidth) {
    const tabs = tabContainer.querySelectorAll(".tab");
    const container = tabs[0].closest(".ootb-tabcordion");
    let totalW = 0;
    for (const tab of tabs) {
      totalW += tab.offsetWidth;
    }
    if (totalW >= containerWidth) {
      container.classList.remove("has-tabs");
    } else {
      container.classList.add("has-tabs");
    }
    keyboardSupport(tabContainer, hasTabs(container));
  };

  const resizeObserver = new ResizeObserver((entries) => {
    for (let entry of entries) {
      modeSwitcher(entry.target, entry.contentRect.width);
    }
  });

  const tabContainers = document.querySelectorAll(".ootb-tabcordion");
  for (const tabContainer of tabContainers) {
    const tabList = tabContainer.querySelector(".ootb-tabcordion--tabs");
    resizeObserver.observe(tabList);
    toggleTabs(tabContainer);
    keyboardSupport(tabContainer, hasTabs(tabContainer));
  }
})();
// // faq quesetion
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
