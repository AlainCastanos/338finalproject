// READINESS CHECKLIST (prep / start / during pages) + YOUR PROGRESS (home page)
//
// progress is saved with localStorage so it's still there when you come back:
// https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
// everything is saved under ONE key so the home page can read all 3 phases at once.
// it looks like this:  { "prep": [true, false, true, false, false], "start": [...], "during": [...] }

const STORAGE_KEY = "elo-checklist";

// localStorage can throw an error (storage turned off, some private browsing modes)
// so these use try/catch - if saving fails the checklist still works, it just doesn't remember
function loadProgress() {
  try {
    let saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    // nothing saved or can't read it - start empty
  }
  return {};
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    return false;
  }
}

function countDone(list) {
  let done = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === true) {
      done++;
    }
  }
  return done;
}


// ---------- CHECKLIST ON THE PHASE PAGES ----------
let checklist = document.querySelector(".checklist");

if (checklist) {
  let phase = checklist.dataset.phase;
  let boxes = checklist.querySelectorAll(".steps input[type='checkbox']");
  let bar = checklist.querySelector("progress");
  let status = checklist.querySelector(".checklist-status");
  let doneMessage = checklist.querySelector(".checklist-done");
  let resetButton = checklist.querySelector(".reset-button");
  let storageNote = checklist.querySelector(".storage-note");
  // live region - screen readers read whatever text I put in here
  // https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role
  let live = checklist.querySelector(".checklist-live");

  // these are hidden in the html because they're useless without JS
  checklist.querySelector(".checklist-progress").hidden = false;
  checklist.querySelector(".checklist-actions").hidden = false;

  // check the boxes that were saved last time
  function restoreBoxes() {
    let saved = loadProgress()[phase] || [];
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].checked = saved[i] === true;
    }
  }

  // update the bar, the "x of 5" text and the finished message. returns how many are done
  function updateDisplay() {
    let done = 0;
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) {
        done++;
      }
    }
    bar.max = boxes.length;
    bar.value = done;
    bar.textContent = done + " of " + boxes.length;
    status.textContent = done + " of " + boxes.length + " steps done";
    doneMessage.hidden = done !== boxes.length;
    return done;
  }

  function save() {
    // load first so saving this phase doesn't wipe out the other two
    let data = loadProgress();
    data[phase] = [];
    for (let i = 0; i < boxes.length; i++) {
      data[phase].push(boxes[i].checked);
    }
    if (!saveProgress(data)) {
      storageNote.hidden = false;
    }
  }

  // name of the step, taken from its label (ex: "Reflect on your position")
  function stepName(box) {
    return checklist.querySelector("label[for='" + box.id + "']").textContent.trim();
  }

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("change", function () {
      save();
      let done = updateDisplay();

      // the checkbox already says "checked" itself, so the message adds the overall progress
      let message = stepName(boxes[i]) + (boxes[i].checked ? " done. " : " not done. ");
      message += done + " of " + boxes.length + " steps done.";
      if (done === boxes.length) {
        message += " You finished this phase!";
      }
      live.textContent = message;
    });
  }

  resetButton.addEventListener("click", function () {
    for (let i = 0; i < boxes.length; i++) {
      boxes[i].checked = false;
    }
    save();
    updateDisplay();
    live.textContent = "Progress reset. 0 of " + boxes.length + " steps done.";
    // the reset button stays where it is, but the natural next thing is step 1,
    // so focus goes there instead of getting stuck at the bottom
    boxes[0].focus();
  });

  // if the same page is open in two tabs, keep them matching
  // (the storage event only fires in the OTHER tabs, not the one that saved)
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY || event.key === null) {
      restoreBoxes();
      updateDisplay();
    }
  });

  restoreBoxes();
  updateDisplay();
}


// ---------- YOUR PROGRESS ON THE HOME PAGE ----------
let tracker = document.querySelector(".my-progress");

function updateTracker() {
  let data = loadProgress();
  let rows = tracker.querySelectorAll("[data-phase]");
  let nextRow = null;
  let started = false;

  for (let i = 0; i < rows.length; i++) {
    let bar = rows[i].querySelector("progress");
    let done = countDone(data[rows[i].dataset.phase] || []);
    bar.value = done;
    bar.textContent = done + " of " + bar.max;
    rows[i].querySelector(".count").textContent = done + " of " + bar.max + " steps";
    rows[i].classList.toggle("complete", done == bar.max);

    if (done > 0) {
      started = true;
    }
    // first phase that isn't finished is where they should go next
    if (nextRow === null && done < bar.max) {
      nextRow = rows[i];
    }
  }

  // build the "what to do next" sentence with a real link in it
  let nextUp = tracker.querySelector(".next-up");
  nextUp.textContent = "";
  if (nextRow === null) {
    nextUp.textContent = "You finished all three phases. Great work!";
  } else {
    let link = document.createElement("a");
    link.href = nextRow.querySelector("a").getAttribute("href");
    link.textContent = nextRow.querySelector("a").textContent;
    if (started) {
      nextUp.append("Pick up where you left off: ", link, ".");
    } else {
      nextUp.append("You haven't checked off any steps yet. Start with ", link, ".");
    }
  }
}

if (tracker) {
  tracker.hidden = false;
  updateTracker();

  // if they check things in another tab and come back, update
  window.addEventListener("storage", updateTracker);
}
