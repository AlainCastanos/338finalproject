// checklist on the prep, start and during pages + the progress box on the home page
// progress gets saved with localStorage so it's still there when you come back
// https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

// get the saved checkboxes, or an empty object if there's nothing yet
function loadProgress() {
  let saved = localStorage.getItem("elo-checklist");
  if (saved) {
    return JSON.parse(saved);
  }
  return {};
}

function saveProgress(data) {
  localStorage.setItem("elo-checklist", JSON.stringify(data));
}


// ---------- checklist on the phase pages ----------
let checklist = document.querySelector(".checklist");

if (checklist) {
  let phase = checklist.dataset.phase;
  let boxes = checklist.querySelectorAll(".steps input");
  let bar = checklist.querySelector("progress");
  let status = checklist.querySelector(".checklist-status");
  let doneMessage = checklist.querySelector(".checklist-done");
  let resetButton = checklist.querySelector(".reset-button");

  // the bar and reset button are hidden in the html because they don't work without js
  checklist.querySelector(".checklist-progress").hidden = false;
  checklist.querySelector(".checklist-actions").hidden = false;

  // update the bar and the "x of 5" text
  function updateDisplay() {
    let done = 0;
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) {
        done++;
      }
    }
    bar.value = done;
    status.textContent = done + " of " + boxes.length + " steps done";
    if (done == boxes.length) {
      doneMessage.hidden = false;
    } else {
      doneMessage.hidden = true;
    }
  }

  function save() {
    // load everything first so I don't erase the other pages
    let data = loadProgress();
    data[phase] = [];
    for (let i = 0; i < boxes.length; i++) {
      data[phase].push(boxes[i].checked);
    }
    saveProgress(data);
  }

  // check the boxes that were saved last time
  let saved = loadProgress();
  if (saved[phase]) {
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].checked = saved[phase][i];
    }
  }
  updateDisplay();

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("change", function () {
      save();
      updateDisplay();
    });
  }

  resetButton.addEventListener("click", function () {
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].checked = false;
    }
    save();
    updateDisplay();
  });
}


// ---------- progress box on the home page ----------
let tracker = document.querySelector(".my-progress");

if (tracker) {
  tracker.hidden = false;
  let data = loadProgress();
  let rows = tracker.querySelectorAll(".phase-progress li");

  for (let i = 0; i < rows.length; i++) {
    let phase = rows[i].dataset.phase;
    let bar = rows[i].querySelector("progress");
    let done = 0;

    if (data[phase]) {
      for (let j = 0; j < data[phase].length; j++) {
        if (data[phase][j] == true) {
          done++;
        }
      }
    }

    bar.value = done;
    rows[i].querySelector(".count").textContent = done + " of " + bar.max + " steps";
    if (done == bar.max) {
      rows[i].classList.add("complete");
    }
  }
}
