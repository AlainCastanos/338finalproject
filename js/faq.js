// FAQ PAGE - accordion + search
//
// accordion follows the WAI-ARIA Authoring Practices accordion pattern:
// https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
// - the question is a real <button> inside the heading (so it works with Enter/Space for free)
// - aria-expanded says if it's open, aria-controls points at the answer
//
// in the html each question is just an <h3> and a <div>. this script turns the h3 text into
// a button, so if JS doesn't load you still see every answer (progressive enhancement).

let faqItems = document.querySelectorAll(".faq-item");
let faqTools = document.querySelector(".faq-tools");
let searchBox = document.getElementById("faq-search");
let results = document.getElementById("faq-results");
let noResults = document.querySelector(".no-results");

// open or close one question
function setOpen(item, open) {
  item.querySelector(".faq-question").setAttribute("aria-expanded", open);
  item.querySelector(".faq-answer").hidden = !open;
}

// turn each h3 into a button
for (let i = 0; i < faqItems.length; i++) {
  let item = faqItems[i];
  let heading = item.querySelector("h3");
  let answer = item.querySelector(".faq-answer");

  let button = document.createElement("button");
  button.type = "button";
  button.className = "faq-question";
  button.textContent = heading.textContent;
  answer.id = item.id + "-answer";
  button.setAttribute("aria-controls", answer.id);

  heading.textContent = "";
  heading.appendChild(button);
  setOpen(item, false);

  button.addEventListener("click", function () {
    let isOpen = button.getAttribute("aria-expanded") === "true";
    setOpen(item, !isOpen);
  });
}

faqTools.hidden = false;

// expand all / collapse all
document.querySelector(".expand-all").addEventListener("click", function () {
  for (let i = 0; i < faqItems.length; i++) {
    setOpen(faqItems[i], true);
  }
});

document.querySelector(".collapse-all").addEventListener("click", function () {
  for (let i = 0; i < faqItems.length; i++) {
    setOpen(faqItems[i], false);
  }
});


// SEARCH
// hides questions that don't have the word in the question OR the answer,
// and opens the ones that match so you can see why they matched.
// the results text is a role="status" live region so screen readers hear how many matched.
// I wait until the person stops typing for a moment before updating it, otherwise
// a screen reader would try to read a new number after every single letter.
let searchTimer;

function filterQuestions() {
  let words = searchBox.value.trim().toLowerCase();
  let shown = 0;

  for (let i = 0; i < faqItems.length; i++) {
    let matches = faqItems[i].textContent.toLowerCase().includes(words);
    faqItems[i].hidden = !matches;
    if (matches) {
      shown++;
    }
    // only auto-open when there's actually a search, clearing the box closes them again
    setOpen(faqItems[i], matches && words !== "");
  }

  // hide a whole group (and its heading) if none of its questions match
  let groups = document.querySelectorAll(".faq-group");
  for (let i = 0; i < groups.length; i++) {
    groups[i].hidden = groups[i].querySelector(".faq-item:not([hidden])") === null;
  }

  noResults.hidden = shown > 0;
  return shown;
}

function showCount(shown) {
  if (searchBox.value.trim() === "") {
    results.textContent = "Showing all questions";
  } else if (shown === 1) {
    results.textContent = "1 question matches “" + searchBox.value.trim() + "”";
  } else {
    results.textContent = shown + " questions match “" + searchBox.value.trim() + "”";
  }
}

searchBox.addEventListener("input", function () {
  let shown = filterQuestions();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () {
    showCount(shown);
  }, 500);
});


// LINKING TO A QUESTION
// faq.html#scope-changes opens that question and puts focus on it,
// so other pages (and the ELO staff in emails) can link straight to one answer
function openFromLink() {
  if (location.hash === "") {
    return;
  }
  let item = document.getElementById(location.hash.substring(1));
  if (item && item.classList.contains("faq-item")) {
    // clear the search first in case it was hiding this question
    searchBox.value = "";
    filterQuestions();
    showCount(faqItems.length);
    setOpen(item, true);
    item.querySelector(".faq-question").focus();
  }
}

openFromLink();
window.addEventListener("hashchange", openFromLink);
