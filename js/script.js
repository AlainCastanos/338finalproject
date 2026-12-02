// SI 338 final project - stuff that runs on every page
// 1. footer year
// 2. mobile menu button
// 3. "on this page" links highlight the section you're reading
// (the checklist is in checklist.js and the FAQ is in faq.js)

// footer year
document.getElementById("year").textContent = new Date().getFullYear();


// MOBILE MENU
// follows the disclosure pattern from the WAI-ARIA Authoring Practices:
// https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
// the button has "hidden" in the html, so if JS doesn't load the links just show like before.
// the CSS hides the list when aria-expanded="false", so the ARIA state and the look can't get out of sync.
let menuButton = document.querySelector(".menu-button");
let menuList = document.getElementById("main-menu");

if (menuButton && menuList) {
  menuButton.hidden = false;

  menuButton.addEventListener("click", function () {
    let isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", !isOpen);
  });

  // escape closes the menu and sends focus back to the button so keyboard users don't get lost
  document.querySelector(".topnav").addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}


// ON THIS PAGE - highlight where you are
// on wide screens the jump links become a sticky sidebar, so it's nice to show which section you're in.
// IntersectionObserver tells me when a section crosses a thin band near the top of the screen:
// https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
// aria-current="location" is the right value for "where you are on this page":
// https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current
let jumpLinks = document.querySelectorAll(".jump-links a");

function markCurrent(id) {
  for (let i = 0; i < jumpLinks.length; i++) {
    if (jumpLinks[i].getAttribute("href") === "#" + id) {
      jumpLinks[i].setAttribute("aria-current", "location");
    } else {
      jumpLinks[i].removeAttribute("aria-current");
    }
  }
}

if (jumpLinks.length > 0 && "IntersectionObserver" in window) {
  // the band is from 15% to 25% down the screen (top -15%, bottom -75%)
  let observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        markCurrent(entry.target.id);
      }
    });
  }, { rootMargin: "-15% 0px -75% 0px" });

  for (let i = 0; i < jumpLinks.length; i++) {
    let section = document.querySelector(jumpLinks[i].getAttribute("href"));
    if (section) {
      observer.observe(section);
    }
  }
}

// JavaScript in this project was written with help from Claude (Anthropic), November 2026.
// I used it to explain the WAI-ARIA patterns and to review/debug my code; I tested and edited everything myself.
