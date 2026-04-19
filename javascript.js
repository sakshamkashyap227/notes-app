window.onload = function () {
  var saved = localStorage.getItem("notes");

  if (saved) {
    saved.split("||").forEach(createNote);
  }
};

function addNote() {
  createNote("");
}

function createNote(textValue) {
  var notesDiv = document.getElementById("notes");

  var noteDiv = document.createElement("div");
  noteDiv.className = "note";

  var text = document.createElement("textarea");
  text.value = textValue;

  var saveBtn = document.createElement("button");
  saveBtn.innerHTML = "Save";
  saveBtn.className = "save";
  saveBtn.onclick = function () {
    pinNote(noteDiv);
    saveNotes();
  };

  var delBtn = document.createElement("button");
  delBtn.innerHTML = "Delete";
  delBtn.className = "delete";

  var clicked = false;

  delBtn.onclick = function () {
    if (!clicked) {
      text.value = "";
      clicked = true;
      delBtn.innerHTML = "Remove";
    } else {
      noteDiv.remove();
    }
    saveNotes();
  };

  text.oninput = function () {
    clicked = false;
    delBtn.innerHTML = "Delete";
  };

  noteDiv.append(text, saveBtn, delBtn);
  notesDiv.appendChild(noteDiv);
}

function pinNote(note) {
  document.getElementById("notes").prepend(note);
  note.style.border = "2px solid gold";
}

function saveNotes() {
  var texts = document.getElementsByTagName("textarea");
  var data = [];

  for (var i = 0; i < texts.length; i++) {
    data.push(texts[i].value);
  }

  localStorage.setItem("notes", data.join("||"));
}