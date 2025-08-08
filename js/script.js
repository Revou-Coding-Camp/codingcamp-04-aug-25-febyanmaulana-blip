console.log("berhasil");

let tasklist = [];
let filteredTasklist = null; // null means no filter applied
let taskIdCounter = 0; // unique id for each task

// Filter toggle logic
let currentFilter = null;
const filterModes = [null, 'alphabetical', 'date', 'status'];
let currentFilterIndex = 0;

function toggleFilter() {
  currentFilterIndex = (currentFilterIndex + 1) % filterModes.length;
  currentFilter = filterModes[currentFilterIndex];

  const btn = document.getElementById("filter-toggle-btn");
  let label = "";
  switch (currentFilter) {
    case null:
      label = "No Filter";
      break;
    case "alphabetical":
      label = "Sort A-Z";
      break;
    case "date":
      label = "Sort by Date";
      break;
    case "status":
      label = "Sort by Status";
      break;
  }
  btn.textContent = label;

  applyCurrentFilter();
}

function validateform() {
  const taskInput = document.getElementById("task-input").value.trim();
  const dueDateInput = document.getElementById("due-date-input").value.trim();

  if (taskInput === "" || dueDateInput === "") {
    alert("Please fill in both task and due date.");
    return false;
  }

  addTask(taskInput, dueDateInput);

  document.getElementById("task-input").value = "";
  document.getElementById("due-date-input").value = "";

  return false; // prevent form submission and reload
}

function addTask(taskName, dueDate) {
  const task = {
    id: taskIdCounter++,
    name: taskName,
    date: dueDate,
    status: "Pending"
  };

  tasklist.push(task);
  applyCurrentFilter();
}

function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

function displayTasks() {
  const taskListElement = document.getElementById("task-list");

  const tasksToDisplay = filteredTasklist !== null ? filteredTasklist : tasklist;

  if (tasksToDisplay.length === 0) {
    taskListElement.innerHTML = `<p style="text-align:center;color:gray;">No tasks added yet.</p>`;
    return;
  }

  taskListElement.innerHTML = "<ul></ul>";
  const ul = taskListElement.querySelector("ul");

  ul.innerHTML = tasksToDisplay.map(task => `
    <li>
      <span>
        ${task.name} - <small>${formatDate(task.date)}</small> - <strong>${task.status}</strong>
      </span>
      <div>
        <button onclick="toggleStatus(${task.id})" class="btn-action">
          ${task.status === "Pending" ? "Mark Completed" : "Mark Pending"}
        </button>
        <button onclick="deleteTaskById(${task.id})" class="btn-action">Delete</button>
      </div>
    </li>
  `).join('');
}

function applyCurrentFilter() {
  if (!currentFilter) {
    filteredTasklist = null;
    displayTasks();
    return;
  }

  let sorted = [...tasklist];

  if (currentFilter === "alphabetical") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentFilter === "date") {
    sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (currentFilter === "status") {
    const statusOrder = { "Pending": 0, "Completed": 1 };
    sorted.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  }

  filteredTasklist = sorted;
  displayTasks();
}

function toggleStatus(id) {
  const task = tasklist.find(t => t.id === id);
  if (task) {
    const wasPending = task.status === "Pending";
    task.status = wasPending ? "Completed" : "Pending";
    applyCurrentFilter();

    if (wasPending) {
      // Fire confetti celebration on completion
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }
}

function deleteTaskById(id) {
  tasklist = tasklist.filter(task => task.id !== id);
  applyCurrentFilter();
}

function clearTasks() {
  tasklist = [];
  filteredTasklist = null;
  currentFilter = null;
  currentFilterIndex = 0;

  const btn = document.getElementById("filter-toggle-btn");
  btn.textContent = "No Filter";

  displayTasks();
  console.log("All tasks cleared.");
}

displayTasks();
