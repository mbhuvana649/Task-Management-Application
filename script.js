const token=localStorage.getItem("token");
const API_URL = "https://task-management-api-2026.onrender.com/api/tasks";

const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDescription = document.getElementById("task-description");
const taskDate = document.getElementById("task-date");
const tasksContainer = document.getElementById("tasks-container");

let editingTaskId = null;

async function loadTasks() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        
        if (!response.ok) throw new Error("Failed to load tasks");

        const tasks = await response.json();
        tasksContainer.innerHTML = "";

        if (tasks.length === 0) {
            tasksContainer.innerHTML =
                "<p>No tasks yet. Add your first task!</p>";
            return;
        }

        tasks.forEach(task => {
            const taskDiv = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "";

            const date = document.createElement("p");
            date.textContent = task.date || "";

            const status = document.createElement("p");
            status.textContent = task.completed ? "Completed" : "Pending";

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed
                ? "Mark as Pending"
                : "Mark as Completed";

            completeButton.addEventListener("click", () => {
                toggleTaskStatus(task);
            });

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editTask(task));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteTask(task.id));

            taskDiv.append(
                title, description, date, status,
                completeButton, editButton, deleteButton
            );

            tasksContainer.appendChild(taskDiv);
        });

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// Add or update task
taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        date: taskDate.value
    };

    if (!taskData.title) {
        alert("Please enter a task title");
        return;
    }

    try {
        const isEditing = editingTaskId !== null;

        const response = await fetch(
            isEditing ? `${API_URL}/${editingTaskId}` : API_URL,

            {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify(taskData)
            }
        );

        if (!response.ok) throw new Error("Task operation failed");

        alert(isEditing
            ? "Task updated successfully!"
            : "Task added successfully!");

        editingTaskId = null;
        taskForm.reset();
        taskForm.querySelector('button[type="submit"]').textContent = "Add Task";

        await loadTasks();

    } catch (error) {
        console.error("Error saving task:", error);
        alert("Unable to save task.");
    }
});

// Edit task
function editTask(task) {
    editingTaskId = task.id;
    taskTitle.value = task.title;
    taskDescription.value = task.description || "";
    taskDate.value = task.date || "";

    taskForm.querySelector('button[type="submit"]').textContent = "Update Task";
    taskTitle.focus();
}

// Complete or pending task
async function toggleTaskStatus(task) {
    try {
        const response = await fetch(`${API_URL}/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        if (!response.ok) throw new Error("Status update failed");

        await loadTasks();

    } catch (error) {
        console.error("Error updating status:", error);
        alert("Unable to update task status.");
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });


        if (!response.ok) throw new Error("Delete failed");

        alert("Task deleted successfully!");

        if (editingTaskId === id) {
            editingTaskId = null;
            taskForm.reset();
            taskForm.querySelector('button[type="submit"]').textContent = "Add Task";
        }

        await loadTasks();

    } catch (error) {
        console.error("Error deleting task:", error);
        alert("Unable to delete task.");
    }
}

loadTasks();
const logoutBtn = document.getElementById("logout-btn");

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "login.html";
});