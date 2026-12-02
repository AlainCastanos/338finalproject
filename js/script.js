// footer year
document.getElementById("year").textContent = new Date().getFullYear();

// checklist - count how many boxes are checked
let checkboxes = document.querySelectorAll(".steps input");
let progress = document.getElementById("progress");

function updateProgress() {
  let done = 0;
  for (let i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      done++;
    }
  }
  progress.textContent = "You've completed " + done + " of " + checkboxes.length + " steps"
}

if (progress) {
  for (let i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener("change", updateProgress);
  }
  updateProgress();
}
