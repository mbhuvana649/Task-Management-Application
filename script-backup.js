const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDescription = document.getElementById("task-description");
const taskDate = document.getElementById("task-date");
const tasksContainer = document.getElementById("tasks-container");
const emptyMessage = document.getElementById("empty-message");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    tasksContainer.innerHTML = "";

    if (tasks.length === 0) {
        tasksContainer.innerHTML = '<p id="empty-message">No tasks yet. Add your first task!</p>';
        return;
    }

    tasks.forEach((task, index) => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        taskItem.innerHTML = `
            <div class="task-details">
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.description || "No description")}</p>
                <p>Due Date: ${escapeHTML(task.date || "Not set")}</p>
                <p>Status: ${task.completed ? "Completed" : "Pending"}</p>
            </div>

            <div class="task-actions">
                <button class="complete-btn" onclick="toggleComplete(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        tasksContainer.appendChild(taskItem);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[character]));
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTask = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        date: taskDate.value,
        completed: false
    };

    if (!newTask.title) {
        alert("Please enter a task title.");
        return;
    }

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();

    alert("Task added successfully!");
});

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);

        saveTasks();
        displayTasks();
    }
}

function editTask(index) {
    const task = tasks[index];

    const newTitle = prompt("Edit task title:", task.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Task title cannot be empty.");
        return;
    }

    const newDescription = prompt("Edit task description:", task.description);
    if (newDescription === null) return;

    const newDate = prompt("Edit due date (YYYY-MM-DD):", task.date);
    if (newDate === null) return;

    tasks[index].title = newTitle.trim();
    tasks[index].description = newDescription.trim();
    tasks[index].date = newDate.trim();

    saveTasks();
    displayTasks();

    alert("Task updated successfully!");
}

displayTasks();
