// Selecting elements from the DOM
let noteInput = document.getElementById("noteInput");
let saveBtn = document.getElementById("saveBtn");
let loadBtn = document.getElementById("loadBtn");
let clearBtn = document.getElementById("clearBtn");

// ✅ On Page Load: Automatically load notes if they exist in localStorage
window.onload = function () {
  let savedNote = localStorage.getItem("userNotes");

  if (savedNote) {
    noteInput.value = savedNote;
  }
};

// ✅ Save Notes Button Click
saveBtn.addEventListener("click", function () {
  let noteText = noteInput.value.trim(); // Remove extra spaces

  // Validation: Do not save empty notes
  if (noteText === "") {
    alert("Please enter some notes before saving!");
    return;
  }

  // Save notes to localStorage
  localStorage.setItem("userNotes", noteText);
  alert("Notes saved successfully!");
});

// ✅ Load Notes Button Click
loadBtn.addEventListener("click", function () {
  let savedNote = localStorage.getItem("userNotes");

  if (savedNote) {
    noteInput.value = savedNote;
  } else {
    alert("No saved notes found!");
  }
});

// ✅ Clear Notes Button Click
clearBtn.addEventListener("click", function () {
  localStorage.removeItem("userNotes"); // Remove notes from localStorage
  noteInput.value = ""; // Clear textarea
  alert("Notes cleared successfully!");
});
