const loginForm = document.getElementById("login-form");
const registerBtn = document.getElementById("register-btn");
const message = document.getElementById("message");

const API_URL = "https://task-management-api-2026.onrender.com/api/auth";

// LOGIN
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        localStorage.setItem("token", data.token);
        message.textContent = "Login successful!";

        window.location.href = "tasks.html";

    } catch (error) {
        message.textContent = "Login failed. Check backend server.";
    }
});

// REGISTER
registerBtn.addEventListener("click", async () => {

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !email || !password) {
        message.textContent = "Please enter username, email and password.";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        message.textContent = "Registration successful! Please login.";

    } catch (error) {
        message.textContent = "Registration failed. Check backend server.";
    }
});