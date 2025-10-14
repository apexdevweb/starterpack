const mblCtnr = document.querySelector(".mobile__container");
const navContent = document.querySelector(".navbar__container");

mblCtnr.addEventListener("click", () => {
  //   navContent.classList.toggle("view");
  if (navContent.classList.contains("view")) {
    navContent.classList.remove("view");
  } else {
    navContent.classList.add("view");
  }
});
