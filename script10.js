// ----------------------------
// ELEMENT REFERENCES
// ----------------------------
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasksList = document.getElementById("tasksList");
const taskCount = document.getElementById("taskCount");
const clearAllBtn = document.getElementById("clearAllBtn");

const filterSelect = document.getElementById("filterSelect");
const searchInput = document.getElementById("searchInput");

const darkModeToggle = document.getElementById("darkMode");
const themeColorSelect = document.getElementById("themeColor");

const tipsContent = document.getElementById("tipsContent");
const refreshTipsBtn = document.getElementById("refreshTips");

const errorAlert = document.getElementById("errorAlert");
const errorMessage = document.getElementById("errorMessage");
const closeBtn = document.querySelector(".close-btn");

// ----------------------------
// DATA STORAGE
// ----------------------------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ----------------------------
// INITIAL LOAD
// ----------------------------
loadPreferences();
renderTasks();
fetchTips();

// ----------------------------
// ADD TASK
// ----------------------------
addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        showError("Task cannot be empty!");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

// ----------------------------
// RENDER TASKS
// ----------------------------
function renderTasks() {
    tasksList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filterSelect.value === "completed") return task.completed;
        if (filterSelect.value === "pending") return !task.completed;
        return true;
    });

    const searchText = searchInput.value.toLowerCase();
    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-item";

        div.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
            <span class="task-text ${task.completed ? "completed" : ""}">${task.text}</span>
            <div class="task-actions">
                <button class="btn-action btn-edit">Edit</button>
                <button class="btn-action btn-delete">Delete</button>
            </div>
        `;

        // Toggle complete
        div.querySelector(".task-checkbox").addEventListener("change", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Edit task
        div.querySelector(".btn-edit").addEventListener("click", () => {
            const newText = prompt("Edit task:", task.text);
            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                renderTasks();
            }
        });

        // Delete task
        div.querySelector(".btn-delete").addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        tasksList.appendChild(div);
    });

    taskCount.textContent = `${tasks.length} Tasks`;
}

// ----------------------------
// FILTER & SEARCH
// ----------------------------
filterSelect.addEventListener("change", renderTasks);
searchInput.addEventListener("input", renderTasks);

// ----------------------------
// CLEAR ALL
// ----------------------------
clearAllBtn.addEventListener("click", () => {
    if (confirm("Clear all tasks?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

// ----------------------------
// LOCAL STORAGE
// ----------------------------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----------------------------
// ERROR ALERT
// ----------------------------
function showError(msg) {
    errorMessage.textContent = msg;
    errorAlert.style.display = "flex";
}

closeBtn.addEventListener("click", () => {
    errorAlert.style.display = "none";
});

// ----------------------------
// DARK MODE & THEME
// ----------------------------
darkModeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark", darkModeToggle.checked);
    document.body.classList.toggle("light", !darkModeToggle.checked);
    localStorage.setItem("darkMode", darkModeToggle.checked);
});

themeColorSelect.addEventListener("change", () => {
    document.documentElement.style.setProperty(
        "--primary",
        getThemeColor(themeColorSelect.value)
    );
    localStorage.setItem("themeColor", themeColorSelect.value);
});

function loadPreferences() {
    const darkMode = localStorage.getItem("darkMode") === "true";
    const theme = localStorage.getItem("themeColor") || "blue";

    darkModeToggle.checked = darkMode;
    document.body.classList.add(darkMode ? "dark" : "light");
    themeColorSelect.value = theme;

    document.documentElement.style.setProperty("--primary", getThemeColor(theme));
}

function getThemeColor(color) {
    if (color === "green") return "#2ecc71";
    if (color === "purple") return "#9b59b6";
    return "#3498db";
}

// ----------------------------
// FETCH LIVE TIPS (API)
// ----------------------------
function fetchTips() {
    tipsContent.textContent = "Loading tips...";

    fetch("https://api.adviceslip.com/advice")
        .then(res => res.json())
        .then(data => {
            tipsContent.textContent = data.slip.advice;
        })
        .catch(() => {
            tipsContent.textContent = "Could not load tips.";
        });
}

refreshTipsBtn.addEventListener("click", fetchTips);
