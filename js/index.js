// Global Elements
//============================================================
// = MENU
//============================================================
let minimizeIcon = document.querySelector(".icon");
let extendIcon = document.querySelector(".menu header i");
let menu = document.querySelector(".menu");
let search = document.querySelector(".menu section:nth-of-type(1) input");
let tabs = Array.from(
  document.querySelectorAll(
    ".menu section:nth-of-type(2) > div:not(:first-child)"
  )
);
let tab1 = document.querySelector("main section[ data-tab = 'task' ]");
let tab2 = document.querySelector("main section[ data-tab = 'sticky' ]");
let settingsContainer = document.querySelector(".menu section:nth-of-type(4)");
let settingBtn = document.querySelector(
  ".menu section:nth-of-type(4) div:first-child"
);
let settingContent = document.querySelector(
  ".menu section:nth-of-type(4) .container"
);
let clearTasks = document.querySelector(
  ".menu section:nth-of-type(4) .container > div:first-child"
);
let clearLists = document.querySelector(
  ".menu section:nth-of-type(4) .container > div:nth-child(2)"
);
let clearSticky = document.querySelector(
  ".menu section:nth-of-type(4) .container > div:nth-child(3)"
);
let clearPomodoro = document.querySelector(
  ".menu section:nth-of-type(4) .container > div:nth-child(4)"
);
//============================================================
// = TASKS
//============================================================
let main = document.querySelector("main");
let tabContent = Array.from(
  document.querySelectorAll(".app main .container > section")
);
let form = document.querySelector("section[data-tab='task'] form");
let select = document.querySelector("section[data-tab='task'] form select");
let taskField = document.querySelector(
  "section[data-tab='task'] form textarea"
);
let addBtn = document.querySelector("section[data-tab='task'] form input");
let tasksContainer = document.querySelector(
  "section[data-tab='task'] .tasks-container"
);
let addListIcon = document.querySelector(
  ".menu section:nth-of-type(3) > div:first-child i"
);
let listForm = document.querySelector(".menu section:nth-of-type(3) > form ");
let listInput = document.querySelector(
  ".menu section:nth-of-type(3) > form input:first-child"
);
let addList = document.querySelector(
  ".menu section:nth-of-type(3) >  form input:last-child"
);
let listsContainer = document.querySelector(
  ".menu section:nth-of-type(3) > div:last-child"
);
let all = document.querySelector(".menu section:nth-of-type(3) .all");
//============================================================
// = STICKY
//============================================================
let stickyContainer = document.querySelector(
  "section[data-tab='sticky'] .sticky-container"
);
let optionBox = document.querySelector(
  "section[data-tab='sticky']  .sticky-container .box"
);
let stickyForm = document.querySelector(
  "section[data-tab='sticky'] .sticky-container .box form"
);
let headerLabel = document.querySelector(
  "section[data-tab='sticky']  .sticky-container .box form .head label"
);

let description = document.querySelector(
  "section[data-tab='sticky'] .sticky-container .box form .body textarea"
);

let descriptionLabel = document.querySelector(
  "section[data-tab='sticky'] .sticky-container .box form .body label"
);
let addSticky = document.querySelector(
  "section[data-tab='sticky'] .sticky-container .box input[type = 'submit' ]"
);
let colors = Array.from(
  document.querySelectorAll(
    "section[data-tab='sticky'] .sticky-container .box form .foot .colors-container span"
  )
);
//============================================================
// = POMODORO
//============================================================
let pomodoroSettingIcon = document.querySelector(
  "section[data-tab='pomodoro' ] .content > i "
);

let modal = document.querySelector("section[data-tab='pomodoro' ] .modal");

let pomodoroOverlay = document.querySelector(
  "section[data-tab='pomodoro' ] .overlay"
);

let input1 = document.querySelector(
  "section[data-tab='pomodoro' ] .modal .wrapper .session > input"
);

let input2 = document.querySelector(
  "section[data-tab='pomodoro' ] .modal .wrapper .short-break > input"
);

let input3 = document.querySelector(
  "section[data-tab='pomodoro' ] .modal .wrapper .long-break > input"
);

let close = document.querySelector(
  "section[data-tab='pomodoro' ] .modal header > i "
);

let timer = document.querySelector(
  "section[data-tab='pomodoro' ] .content .timer"
);
let time = document.querySelector(
  "section[data-tab='pomodoro' ] .content .timer .time"
);
let progress = document.querySelector(
  "section[data-tab='pomodoro' ] .content .timer .line"
);

let start = document.querySelector(
  "section[data-tab='pomodoro' ] .content .timer button:first-of-type"
);
let reset = document.querySelector(
  "section[data-tab='pomodoro' ] .content .timer button:last-child"
);

let activeBackground = document.querySelector(
  "section[data-tab='pomodoro' ] .content .current-session > span:first-child"
);
let pomo = document.querySelector(
  "section[data-tab='pomodoro' ] .content .current-session span:nth-of-type(2)"
);
let sBreak = document.querySelector(
  "section[data-tab='pomodoro' ] .content .current-session span:nth-of-type(3)"
);
let lBreak = document.querySelector(
  "section[data-tab='pomodoro' ] .content .current-session span:nth-of-type(4)"
);
let sessionsNumber = document
  .getElementById("sessions-no")
  .querySelector("span");
let focusTime = document.querySelector("#focus > span");
//============================================================
// = GLOBAL
//============================================================
let note = document.querySelector(".app .notification");
let overlay = document.querySelector(".app .overlay");
//============================================================
//Global Variables
//============================================================
//============================================================
// = TASKS
//============================================================
let lists = [];
let tasks = [];
let isDeletedList = false;
let isDeletedTask = false;
//============================================================
// = STICKY
//============================================================
let stickers = [];
let isEditingSticky = null;
let isDeletedSticky = false;
//============================================================
// = POMODORO
//============================================================
let mode = {
  pomodoro: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};
let keys = Object.keys(mode);
let key = keys[0];
let currentMode = mode[key];
let sessions = 0;
let prog = 100;
let total = currentMode;
let isStarted = false;
let counter = 0;
let totalTime = 0;
//============================================================
//Global Listeners
//============================================================
//============================================================
// = MENU
//============================================================
minimizeIcon.addEventListener("click", () => {
  minimizeIcon.classList.toggle("active");
  menu.classList.toggle("active");
  if (main.classList.contains("active")) {
    main.classList.remove("active");
  }
});

extendIcon.addEventListener("click", () => {
  menu.classList.toggle("active");
  minimizeIcon.classList.toggle("active");
  if (!main.classList.contains("active")) {
    main.classList.add("active");
  }
});

search.addEventListener("input", (e) => {
  if (tab1.classList.contains("active")) {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let filteredTasks = tasks.filter((task) =>
      task.name.toUpperCase().includes(e.target.value.toUpperCase())
    );
    tasksContainer.innerHTML = "";
    for (let i = 0; i < filteredTasks.length; i++) {
      createTask(filteredTasks[i]);
    }
  } else if (tab2.classList.contains("active")) {
    stickers = JSON.parse(localStorage.getItem("stickers")) || [];
    let filteredSickers = stickers.filter((sticky) =>
      sticky.header.toUpperCase().includes(e.target.value.toUpperCase())
    );
    stickyContainer.querySelectorAll(".sticky").forEach((e) => e.remove());
    for (let i = 0; i < filteredSickers.length; i++) {
      createSticky(filteredSickers[i]);
    }
  }
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tabContent.forEach((v) => v.classList.remove("active"));
    tab.classList.add("active");
    const targetContent = document.querySelector(
      `section[data-tab="${tab.dataset.tab}"]`
    );
    if (targetContent) targetContent.classList.add("active");
  });
});

listForm.onsubmit = (e) => e.preventDefault();

addListIcon.addEventListener("click", () => {
  listInput.classList.toggle("active");
  addList.classList.toggle("active");
});

listInput.addEventListener("input", (e) => {
  listInput.value = e.target.value;
});

addList.addEventListener("click", () => {
  if (listInput.value.trim().length !== 0) {
    let list = {
      name: listInput.value,
      id: generateID(),
    };
    createList(list);
    saveList(list);
    listInput.value = "";
    displayLists();
    updateSelect();
  }
});

clearTasks.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole tasks ?",
    () => {
      localStorage.removeItem("tasks");
      displayTasks();
    },
    "clear"
  );
});

settingBtn.addEventListener("click", function () {
  settingsContainer.classList.toggle("active");
  settingContent.classList.toggle("active");
});

clearSticky.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole sticky notes ?",
    () => {
      localStorage.removeItem("stickers");
      displaySticky();
    },
    "clear"
  );
});

clearLists.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole lists ?",
    () => {
      localStorage.removeItem("lists");
      localStorage.removeItem("tasks");
      displayLists();
      displayTasks();
    },
    "clear"
  );
});
clearPomodoro.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole pomodoro data ?",
    () => {
      localStorage.removeItem("sessions");
      localStorage.removeItem("focus");
      displayFocusTime();
      displaySessionNo();
    },
    "clear"
  );
});
//============================================================
// = TASKS
//============================================================
form.onsubmit = function (e) {
  e.preventDefault();
};

taskField.addEventListener("input", (e) => {
  taskField.style.height = "45px";
  taskField.style.height = taskField.scrollHeight + 5 + "px";
  taskField.value = e.currentTarget.value;
});

addBtn.addEventListener("click", () => {
  taskField.classList.add("active");
  addBtn.value = "Add Task";
  if (taskField.value.trim().length !== 0) {
    let task = {
      id: generateID(),
      name: taskField.value.trim(),
      category: select.value.trim(),
      status: false,
    };
    taskField.value = "";
    addNewTask(task);
    displayTasks();
  }
});

listsContainer.addEventListener("click", (e) => {
  let myList = Array.from(listsContainer.children);
  all.classList.remove("active");

  myList.forEach((c) => {
    c.classList.remove("active");
  });
  e.target.parentNode.classList.add("active");
  all.addEventListener("click", () => {
    myList.forEach((e) => e.classList.remove("active"));
    all.classList.add("active");
    displayTasks();
  });
});
//============================================================
// = STICKY
//============================================================
stickyForm.onsubmit = (e) => e.preventDefault();
let header = document.querySelector(
  "section[data-tab='sticky'] .sticky-container .box form .head input"
);

addSticky.addEventListener("click", () => {
  let color = "";
  colors.forEach((e) => {
    if (e.classList.contains("active")) color = e.classList.item(0);
  });
  if (
    header.value.length === 0 ||
    description.value.length === 0 ||
    color === ""
  ) {
    notification("Fields Cannot Be Empty");
  } else if (isEditingSticky !== null) {
    let newHeader = header.value.trim();
    let newDescription = description.value.trim();
    stickers = JSON.parse(localStorage.getItem("stickers"));
    stickers = stickers.map((s) =>
      String(s.id) === String(isEditingSticky)
        ? { ...s, header: newHeader, description: newDescription, color: color }
        : s
    );
    localStorage.setItem("stickers", JSON.stringify(stickers));
    displaySticky();
    header.value = "";
    description.value = "";
    addSticky.value = "Add";
    isEditingSticky = null;
  } else {
    let sticky = {
      id: generateID(),
      header: header.value.trim(),
      description: description.value.trim(),
      color: color,
    };
    saveSticky(sticky);
    createSticky(sticky);
    header.value = "";
    description.value = "";
  }
});

header.addEventListener("focus", () => {
  headerLabel.classList.add("active");
});

header.addEventListener("blur", () => {
  if (header.value.length === 0) headerLabel.classList.remove("active");
});

description.addEventListener("focus", () => {
  descriptionLabel.classList.add("active");
});

description.addEventListener("blur", () => {
  if (description.value.length === 0)
    descriptionLabel.classList.remove("active");
});

colors.forEach((e) => {
  e.style.backgroundColor = `#${e.classList.item(0)}`;
  e.addEventListener("click", () => {
    colors.forEach((e) => e.classList.remove("active"));
    e.classList.add("active");
  });
});
//============================================================
// = POMODORO
//============================================================
pomo.addEventListener("click", () => {
  clearInterval(counter);
  settings("pomodoro", "START");
  handleClass(1);
  displaySession(currentMode);
});

sBreak.addEventListener("click", () => {
  clearInterval(counter);
  settings("short", "START");
  handleClass(2);
  displaySession(currentMode);
});

lBreak.addEventListener("click", () => {
  clearInterval(counter);
  settings("long", "START");
  handleClass(3);
  displaySession(currentMode);
});

start.addEventListener("click", () => {
  if (isStarted === false) {
    isStarted = true;
    start.innerHTML = "PAUSE";
    counter = displayUpdates(currentMode);
  } else {
    isStarted = false;
    start.innerHTML = "START";
    clearInterval(counter);
    displaySession(currentMode);
  }
});

reset.addEventListener("click", () => {
  clearInterval(counter);
  settings(key, "START");
  displaySession(currentMode);
});

pomodoroSettingIcon.addEventListener("click", () => {
  pomodoroOverlay.classList.add("active");
  modal.classList.add("active");
});

input1.addEventListener("input", (e) => {
  input1.value = e.target.value;
  if (input1.value < 5 || input1.value > 120) createError("5 and 120");
  else if (modal.querySelector(".error"))
    modal.querySelector(".error").remove();
});

input2.addEventListener("input", (e) => {
  input2.value = e.target.value;
  if (input2.value < 5 || input2.value > 10) createError("5 and 10");
  else if (modal.querySelector(".error"))
    modal.querySelector(".error").remove();
});

input3.addEventListener("input", (e) => {
  input3.value = e.target.value;
  if (input3.value < 15 || input3.value > 30) createError("15 and 30");
  else if (modal.querySelector(".error"))
    modal.querySelector(".error").remove();
});

close.addEventListener("click", () => {
  pomodoroOverlay.classList.remove("active");
  modal.classList.remove("active");
  if (
    !(
      input1.value < 5 ||
      input1.value > 120 ||
      input2.value < 5 ||
      input2.value > 10 ||
      input3.value < 15 ||
      input3.value > 30
    )
  )
    mode = {
      pomodoro: +input1.value * 60,
      short: +input2.value * 60,
      long: +input3.value * 60,
    };

  if (pomo.classList.contains("active")) key = "pomodoro";
  else if (sBreak.classList.contains("active")) key = "short";
  else if (lBreak.classList.contains("active")) key = "long";
  settings(key, "START");
  clearInterval(counter);
  displaySession(currentMode);
});
//============================================================
// = GLOBAL
//============================================================
window.onload = () => {
  displayTasks();
  displayLists();
  displaySticky();
  updateSelect();
  displaySessionNo();
  displayFocusTime();
};
//============================================================
//Global Functions
//============================================================
//============================================================
// = LISTS
//============================================================
function saveList(list) {
  lists.push({ name: list.name, id: list.id });
  localStorage.setItem("lists", JSON.stringify(lists));
}

function displayLists() {
  listsContainer.innerHTML = "";
  lists = JSON.parse(localStorage.getItem("lists")) || [];
  for (let i = 0; i < lists.length; i++) {
    createList(lists[i]);
  }
}

function createList(list) {
  let content = list.name;
  let div = document.createElement("div");
  let span = document.createElement("span");
  let text = document.createTextNode(content);
  let trash = document.createElement("i");
  div.className = "box";
  trash.className = "fa-solid fa-trash-can";
  span.appendChild(text);
  div.appendChild(span);
  div.appendChild(trash);
  listsContainer.appendChild(div);
  trash.style.color = "red";
  span.addEventListener("click", (e) => {
    if (e.currentTarget.tagName === "SPAN") {
      div.classList.add("active");
      if (localStorage.getItem("tasks")) {
        tasks = JSON.parse(localStorage.getItem("tasks"));
        let filteredTasks = tasks.filter((e) => e.category === content);
        tasksContainer.innerHTML = "";
        for (let i = 0; i < filteredTasks.length; i++) {
          createTask(filteredTasks[i]);
        }
      } else {
        tasksContainer.innerHTML = "";
      }
    }
  });
  trash.addEventListener("click", () => {
    confirmOption(
      "Are You Sure!",
      () => {
        div.remove();
        deleteList(list);
      },
      "list"
    );
  });
}

function deleteList(list) {
  if (!localStorage.getItem("lists")) return;
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = tasks.filter((e) => e.category !== list.name);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
  lists = JSON.parse(localStorage.getItem("lists"));
  lists = lists.filter((e) => e.id !== list.id);
  localStorage.setItem("lists", JSON.stringify(lists));
  displayTasks();
  updateSelect();
}
//============================================================
// = TASKS
//============================================================
function updateSelect() {
  if (!localStorage.getItem("lists")) return;
  select.innerHTML = "";
  let defaultOption = document.createElement("option");
  let defaultContent = document.createTextNode("unset");
  defaultOption.value = "unset";
  defaultOption.appendChild(defaultContent);
  select.appendChild(defaultOption);
  lists = JSON.parse(localStorage.getItem("lists"));
  lists.forEach((e) => {
    let opt = document.createElement("option");
    let optContent = document.createTextNode(e.name);
    opt.value = e.name;
    opt.appendChild(optContent);
    select.appendChild(opt);
  });
}

function generateID() {
  return Date.now();
}

function createTask(task) {
  let { name, id, category: cat } = task;
  let taskElement = document.createElement("div");
  let check = document.createElement("div");
  let category = document.createElement("div");
  let update = document.createElement("div");
  let icon1 = document.createElement("i");
  let taskContent = document.createTextNode(name);
  let categoryContent = document.createTextNode(cat);
  let icon2 = document.createElement("i");
  let icon3 = document.createElement("i");
  taskElement.className = "task";
  taskElement.id = id;
  if (task.status === true) {
    taskElement.classList.add("active");
  }
  check.className = "check";
  category.className = "category";
  update.className = "update";
  icon1.classList.add("fa-solid", "fa-check");
  icon2.classList.add("fa-solid", "fa-pencil");
  icon3.classList.add("fa-solid", "fa-trash-can");
  check.appendChild(icon1);
  check.appendChild(taskContent);
  category.appendChild(categoryContent);
  update.appendChild(icon2);
  update.appendChild(icon3);
  taskElement.appendChild(check);
  taskElement.appendChild(category);
  taskElement.appendChild(update);
  tasksContainer.appendChild(taskElement);
  check.addEventListener("click", () => {
    taskElement.classList.toggle("active");
    if (!check.isContentEditable) {
      if (taskElement.classList.contains("active")) {
        checked(task, true);
      } else {
        checked(task, false);
      }
    }
  });

  icon2.addEventListener("click", () => {
    if (!check.isContentEditable) {
      check.contentEditable = "true";
      check.classList.add("edit");
      check.focus();
      icon2.classList.remove("fa-pencil");
      icon2.classList.add("fa-floppy-disk");
      icon2.style.color = "#009688";
    } else {
      let newValue = check.textContent.trim();
      if (newValue === "") {
        notification("Field Cannot Be Empty");
        return;
      }
      editTask(task, newValue);
      check.contentEditable = "false";
      check.classList.remove("edit");
      icon2.classList.remove("fa-floppy-disk");
      icon2.classList.add("fa-pencil");
    }
  });

  icon3.addEventListener("click", () => {
    confirmOption("Are You Sure", () => deleteTask(task), "task");
  });
}

function addNewTask(task) {
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function editTask(oldTask, newValue) {
  tasks = tasks.map((t) => {
    if (+t.id === +oldTask.id) {
      return { ...t, name: newValue };
    }
    return t;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function deleteTask(task) {
  document.getElementById(`${task.id}`).remove();
  tasks = tasks.filter((e) => e.id !== task.id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function checked(task, typeChecked) {
  if (typeChecked) {
    tasks = tasks.map((e) => (e.id === +task.id ? { ...e, status: true } : e));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } else {
    tasks = tasks.map((e) => (e.id === +task.id ? { ...e, status: false } : e));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}

function displayTasks() {
  tasksContainer.innerHTML = "";
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  for (let i = 0; i < tasks.length; i++) {
    createTask(tasks[i]);
  }
}
//============================================================
// = STICKY
//============================================================
function saveSticky(sticky) {
  stickers.push(sticky);
  localStorage.setItem("stickers", JSON.stringify(stickers));
}

function displaySticky() {
  stickyContainer.querySelectorAll(".sticky").forEach((e) => e.remove());
  stickers = JSON.parse(localStorage.getItem("stickers")) || [];
  stickers.forEach((sticky) => {
    createSticky(sticky);
  });
}

function createSticky(sticky) {
  let { header, description, color } = sticky;
  let stickyElement = document.createElement("div");
  let front = document.createElement("div");
  let icon = document.createElement("i");
  let back = document.createElement("div");
  let update = document.createElement("div");
  let edit = document.createElement("i");
  let trash = document.createElement("i");
  let frontContent = document.createTextNode(header);
  let backContent = document.createTextNode(description);
  stickyElement.className = "sticky";
  front.className = "front";
  back.className = "back";
  update.className = "update";
  icon.className = "fa-solid fa-thumbtack";
  edit.className = "fa-solid fa-pen-to-square";
  trash.className = "fa-solid fa-trash";
  front.style.backgroundColor = `#${color}`;
  back.style.backgroundColor = `#${color}`;
  front.appendChild(icon);
  front.appendChild(frontContent);
  back.appendChild(backContent);
  update.appendChild(edit);
  update.appendChild(trash);
  front.appendChild(update);
  stickyElement.appendChild(front);
  stickyElement.appendChild(back);
  stickyContainer.appendChild(stickyElement);
  stickyElement.addEventListener("click", (e) => {
    if (e.target.tagName !== "I") stickyElement.classList.toggle("active");
  });
  trash.addEventListener("click", () => {
    confirmOption(
      "Are you Sure!",
      () => {
        deleteSticky(sticky);
        stickyElement.remove();
      },
      "sticky"
    );
  });
  edit.addEventListener("click", () => editSticky(sticky));
}

function deleteSticky(sticky) {
  let { id } = sticky;
  stickers = JSON.parse(localStorage.getItem("stickers"));
  stickers = stickers.filter((s) => s.id !== +id);
  localStorage.setItem("stickers", JSON.stringify(stickers));
}

function editSticky(sticky) {
  let { header: h, description: d, color: co, id } = sticky;

  header.value = h;
  description.value = d;
  colors.forEach((c) => c.classList.remove("active"));
  colors.forEach((c) => {
    if (String(c.classList.item(0)) === String(co)) c.classList.add("active");
  });
  headerLabel.classList.add("active");
  descriptionLabel.classList.add("active");
  addSticky.value = "Save";
  isEditingSticky = id;
}
//============================================================
// = POMODORO
//============================================================
function displaySession(current) {
  let min = Math.floor(current / 60)
    .toString()
    .padStart(2, "0");
  let sec = (current % 60).toString().padStart(2, "0");
  time.innerHTML = `${min}:${sec}`;
  progress.style.setProperty("--progress", `${prog || 100}%`);
}

function displayUpdates() {
  if (key === "pomodoro") totalTime += currentMode;
  let counter = setInterval(() => {
    currentMode--;
    prog = (currentMode / total) * 100;
    displaySession(currentMode);
    if (currentMode === 0) {
      clearInterval(counter);
      start.innerHTML = "START";
      if (key === "pomodoro") {
        sessions++;
        saveSessions();
        calcFocusTime();
        console.log(currentMode);

        sessionsNumber.innerHTML = sessions;
        if (sessions % 4 === 0) {
          lBreak.click();
          console.log(sessions);
        } else {
          sBreak.click();
        }
      } else {
        pomo.click();
      }
    }
  }, 1000);
  return counter;
}

function createError(range) {
  if (modal.querySelector(".error")) modal.querySelector(".error").remove();
  let div = document.createElement("div");
  div.className = "error";
  let text = document.createTextNode(
    `Error please enter a valid number between ${range}`
  );
  div.style.color = "red";
  div.style.fontSize = "14px";
  div.style.textAlign = "center";
  div.appendChild(text);
  modal.appendChild(div);
}

function settings(keyValue, startMsg) {
  start.innerHTML = startMsg;
  key = keyValue;
  currentMode = mode[key];
  prog = 100;
  total = currentMode;
}

function handleClass(num) {
  [pomo, sBreak, lBreak].forEach((e) => e.classList.remove("active"));
  if (num === 1) {
    activeBackground.style.transform = "translateX(0)";
    pomo.classList.add("active");
  } else if (num === 2) {
    activeBackground.style.transform = `translateX(${sBreak.offsetWidth}px)`;
    sBreak.classList.add("active");
  } else {
    activeBackground.style.transform = `translateX(${
      lBreak.offsetWidth * 2
    }px)`;
    lBreak.classList.add("active");
  }
}

function saveSessions() {
  localStorage.setItem("sessions", JSON.stringify(sessions));
}

function displaySessionNo() {
  sessions = JSON.parse(localStorage.getItem("sessions")) || 0;
  sessionsNumber.innerHTML = sessions;
}

function calcFocusTime() {
  let mins = totalTime / 60;
  let hrs = Math.floor(mins / 60);
  focusTime.innerHTML = `${hrs} hrs ${mins} min`;
  localStorage.setItem("focus", JSON.stringify(totalTime));
}
function displayFocusTime() {
  totalTime = JSON.parse(localStorage.getItem("focus")) || 0;
  let mins = totalTime / 60;
  let hrs = Math.floor(mins / 60);
  focusTime.innerHTML = `${hrs} hrs ${mins} min`;
}
//============================================================
// = GLOBAL
//============================================================
function notification(text) {
  note.innerHTML = text;
  note.classList.add("active");
  setTimeout(() => {
    note.classList.remove("active");
  }, 1000);
}

function confirmOption(message, callback, type) {
  createConfirmBody(message, callback, type);
  overlay.classList.add("active");
  note.classList.add("active", "confirm");
}

function createConfirmBody(message, callback, type) {
  note.innerHTML = "";
  let h5 = document.createElement("h5");
  let content = document.createTextNode(message);
  let div = document.createElement("div");
  let span1 = document.createElement("span");
  let span2 = document.createElement("span");
  let yes = document.createTextNode("yes");
  let no = document.createTextNode("no");
  h5.appendChild(content);
  span1.appendChild(yes);
  span2.appendChild(no);
  div.appendChild(span1);
  div.appendChild(span2);
  note.appendChild(h5);
  note.appendChild(div);
  span1.addEventListener("click", () => {
    switch (type) {
      case "list":
        isDeletedList = true;
        callback();
        note.classList.remove("active");
        overlay.classList.remove("active");
        break;
      case "task":
        isDeletedTask = true;
        callback();
        note.classList.remove("active");
        overlay.classList.remove("active");
        break;
      case "sticky":
        isDeletedSticky = true;
        callback();
        note.classList.remove("active");
        overlay.classList.remove("active");
        break;
      case "clear":
        callback();
        note.classList.remove("active");
        overlay.classList.remove("active");
    }
  });
  span2.addEventListener("click", () => {
    note.classList.remove("active");
    overlay.classList.remove("active");
  });
}
