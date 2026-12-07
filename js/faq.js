// faq page - click a question to open the answer, plus a search box
// accordion idea from https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
// in the html each question is just an h3, this turns it into a button.
// that way if js doesn't load you can still read all the answers

let faqItems = document.querySelectorAll(".faq-item");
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
  let heading = faqItems[i].querySelector("h3");
  let answer = faqItems[i].querySelector(".faq-answer");

  let button = document.createElement("button");
  button.className = "faq-question";
  button.textContent = heading.textContent;
  answer.id = faqItems[i].id + "-answer";
  button.setAttribute("aria-controls", answer.id);

  heading.textContent = "";
  heading.appendChild(button);
  setOpen(faqItems[i], false);

  button.addEventListener("click", function () {
    if (button.getAttribute("aria-expanded") == "true") {
      setOpen(faqItems[i], false);
    } else {
      setOpen(faqItems[i], true);
    }
  });
}

document.querySelector(".faq-tools").hidden = false;

// expand all / collapse all buttons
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


// search - hide the questions that don't have the word in them
searchBox.addEventListener("input", function () {
  let word = searchBox.value.toLowerCase();
  let shown = 0;

  for (let i = 0; i < faqItems.length; i++) {
    let text = faqItems[i].textContent.toLowerCase();
    if (text.includes(word)) {
      faqItems[i].hidden = false;
      shown++;
    } else {
      faqItems[i].hidden = true;
    }
  }

  // hide a whole section if none of its questions are showing
  let groups = document.querySelectorAll(".faq-group");
  for (let i = 0; i < groups.length; i++) {
    let items = groups[i].querySelectorAll(".faq-item");
    let anyShown = false;
    for (let j = 0; j < items.length; j++) {
      if (items[j].hidden == false) {
        anyShown = true;
      }
    }
    groups[i].hidden = !anyShown;
  }

  if (word == "") {
    results.textContent = "Showing all questions";
  } else if (shown == 1) {
    results.textContent = "1 question matches";
  } else {
    results.textContent = shown + " questions match";
  }

  if (shown == 0) {
    noResults.hidden = false;
  } else {
    noResults.hidden = true;
  }
});
