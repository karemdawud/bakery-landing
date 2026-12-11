/* ============================================================
   One small job: open and close the menu on a phone.

   On a laptop the links are always visible and this button is
   hidden, so this script does nothing there.
   ============================================================ */

const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  // classList.toggle adds the class if it is missing, removes it if not.
  const isOpen = nav.classList.toggle("is-open");

  // aria-expanded tells a screen reader whether the menu is open.
  menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Close the menu after a link is tapped, so it does not cover the page.
nav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
