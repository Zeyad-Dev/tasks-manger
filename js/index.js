// ============================================================
// = API
// ============================================================
// Tasks, lists and sticky notes live in the Express + MongoDB API in server/.
// Use http://localhost:4000/api here while running the API on your machine.
const API_BASE_URL = "https://tasks-manger-api.vercel.app/api";

// Small wrapper around fetch: JSON in, JSON out, and a readable message when
// the API answers with a 4xx or 5xx status.
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      if (body.errors) message = body.errors.join(", ");
      else if (body.error) message = body.error;
    } catch (error) {
      // The body was not JSON; the status message is all we have.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

// The API stores a task as { title, completed, ... }. The rest of this file was
// written around { name, status }, so the two shapes are mapped here once.
function toTask(doc) {
  return {
    id: doc.id,
    name: doc.title,
    category: doc.category,
    status: doc.completed,
    priority: doc.priority,
    dueDate: doc.dueDate,
  };
}

function toNote(doc) {
  return {
    id: doc.id,
    header: doc.header,
    description: doc.description,
    color: doc.color,
  };
}

function toList(doc) {
  return { id: doc.id, name: doc.name };
}

// ============================================================
// = STATUS BAR
// ============================================================
const statusBar = document.querySelector(".app .status");

function showStatus(message, type = "info") {
  statusBar.textContent = message;
  statusBar.className = `status active ${type}`;
}

function hideStatus() {
  statusBar.className = "status";
}

// Show what went wrong and reload from the API, so the screen never claims
// something was saved when it was not.
async function reportError(error) {
  showStatus(`Couldn't save: ${error.message}`, "error");
  await loadAll();
}

// Load everything from the API. Runs on start, and again after a failed write.
async function loadAll() {
  showStatus("Loading your tasks...");

  try {
    const [taskDocs, noteDocs, listDocs] = await Promise.all([
      request("/tasks"),
      request("/notes"),
      request("/lists"),
    ]);

    tasks = taskDocs.map(toTask);
    stickers = noteDocs.map(toNote);
    lists = listDocs.map(toList);
    hideStatus();
  } catch (error) {
    showStatus(
      `Couldn't reach the API (${error.message}). Check your connection and reload the page.`,
      "error"
    );
  }

  displayTasks();
  displayLists();
  displaySticky();
  updateSelect();
}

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
    let filteredTasks = tasks.filter((task) =>
      task.name.toUpperCase().includes(e.target.value.toUpperCase())
    );
    tasksContainer.innerHTML = "";
    for (let i = 0; i < filteredTasks.length; i++) {
      createTask(filteredTasks[i]);
    }
  } else if (tab2.classList.contains("active")) {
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

addList.addEventListener("click", async () => {
  if (listInput.value.trim().length !== 0) {
    try {
      const created = await request("/lists", {
        method: "POST",
        body: JSON.stringify({ name: listInput.value.trim() }),
      });
      lists.push(toList(created));
      listInput.value = "";
      displayLists();
      updateSelect();
    } catch (error) {
      reportError(error);
    }
  }
});

clearTasks.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole tasks ?",
    async () => {
      try {
        await request("/tasks", { method: "DELETE" });
        tasks = [];
        displayTasks();
      } catch (error) {
        reportError(error);
      }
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
    async () => {
      try {
        await request("/notes", { method: "DELETE" });
        stickers = [];
        displaySticky();
      } catch (error) {
        reportError(error);
      }
    },
    "clear"
  );
});

clearLists.addEventListener("click", () => {
  confirmOption(
    "Are you sure want to clear the whole lists ?",
    async () => {
      try {
        await request("/lists", { method: "DELETE" });
        await request("/tasks", { method: "DELETE" });
        lists = [];
        tasks = [];
        displayLists();
        displayTasks();
        updateSelect();
      } catch (error) {
        reportError(error);
      }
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

addBtn.addEventListener("click", async () => {
  taskField.classList.add("active");
  addBtn.value = "Add Task";
  if (taskField.value.trim().length !== 0) {
    const title = taskField.value.trim();
    const category = select.value.trim();

    try {
      const created = await request("/tasks", {
        method: "POST",
        body: JSON.stringify({ title, category }),
      });
      tasks.unshift(toTask(created));
      taskField.value = "";
      displayTasks();
    } catch (error) {
      reportError(error);
    }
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

addSticky.addEventListener("click", async () => {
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
    try {
      const updated = await request(`/notes/${isEditingSticky}`, {
        method: "PATCH",
        body: JSON.stringify({
          header: header.value.trim(),
          description: description.value.trim(),
          color: color,
        }),
      });
      stickers = stickers.map((s) =>
        String(s.id) === String(isEditingSticky) ? toNote(updated) : s
      );
      displaySticky();
      header.value = "";
      description.value = "";
      addSticky.value = "Add";
      isEditingSticky = null;
    } catch (error) {
      reportError(error);
    }
  } else {
    try {
      const created = await request("/notes", {
        method: "POST",
        body: JSON.stringify({
          header: header.value.trim(),
          description: description.value.trim(),
          color: color,
        }),
      });
      stickers.unshift(toNote(created));
      displaySticky();
      header.value = "";
      description.value = "";
    } catch (error) {
      reportError(error);
    }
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
  loadAll();
  displaySessionNo();
  displayFocusTime();
};
//============================================================
//Global Functions
//============================================================
//============================================================
// = LISTS
//============================================================

function displayLists() {
  listsContainer.innerHTML = "";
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
      let filteredTasks = tasks.filter((task) => task.category === content);
      tasksContainer.innerHTML = "";
      for (let i = 0; i < filteredTasks.length; i++) {
        createTask(filteredTasks[i]);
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

async function deleteList(list) {
  try {
    // Deleting a list also deletes the tasks filed under it.
    await request(`/tasks?category=${encodeURIComponent(list.name)}`, {
      method: "DELETE",
    });
    await request(`/lists/${list.id}`, { method: "DELETE" });
    tasks = tasks.filter((task) => task.category !== list.name);
    lists = lists.filter((item) => item.id !== list.id);
    displayTasks();
    updateSelect();
  } catch (error) {
    reportError(error);
  }
}
//============================================================
// = TASKS
//============================================================
function updateSelect() {
  select.innerHTML = "";
  let defaultOption = document.createElement("option");
  let defaultContent = document.createTextNode("unset");
  defaultOption.value = "unset";
  defaultOption.appendChild(defaultContent);
  select.appendChild(defaultOption);
  lists.forEach((e) => {
    let opt = document.createElement("option");
    let optContent = document.createTextNode(e.name);
    opt.value = e.name;
    opt.appendChild(optContent);
    select.appendChild(opt);
  });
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

async function editTask(oldTask, newValue) {
  try {
    const updated = await request(`/tasks/${oldTask.id}`, {
      method: "PATCH",
      body: JSON.stringify({ title: newValue }),
    });
    tasks = tasks.map((t) => (t.id === oldTask.id ? toTask(updated) : t));
    displayTasks();
  } catch (error) {
    reportError(error);
  }
}

async function deleteTask(task) {
  try {
    await request(`/tasks/${task.id}`, { method: "DELETE" });
    document.getElementById(`${task.id}`).remove();
    tasks = tasks.filter((t) => t.id !== task.id);
  } catch (error) {
    reportError(error);
  }
}

async function checked(task, typeChecked) {
  try {
    const updated = await request(`/tasks/${task.id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: typeChecked }),
    });
    tasks = tasks.map((t) => (t.id === task.id ? toTask(updated) : t));
  } catch (error) {
    reportError(error);
  }
}

function displayTasks() {
  tasksContainer.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    createTask(tasks[i]);
  }
}
//============================================================
// = STICKY
//============================================================
function displaySticky() {
  stickyContainer.querySelectorAll(".sticky").forEach((e) => e.remove());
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

async function deleteSticky(sticky) {
  try {
    await request(`/notes/${sticky.id}`, { method: "DELETE" });
    stickers = stickers.filter((s) => s.id !== sticky.id);
  } catch (error) {
    reportError(error);
  }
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
