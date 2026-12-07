// runs on every page: footer year + mobile menu button

// footer year
document.getElementById("year").textContent = new Date().getFullYear();


// mobile menu
// the button is hidden in the html so without js the links just show like normal.
// the css hides the list when aria-expanded is false
let menuButton = document.querySelector(".menu-button");

if (menuButton) {
  menuButton.hidden = false;

  menuButton.addEventListener("click", function () {
    if (menuButton.getAttribute("aria-expanded") == "true") {
      menuButton.setAttribute("aria-expanded", "false");
    } else {
      menuButton.setAttribute("aria-expanded", "true");
    }
  });
}
