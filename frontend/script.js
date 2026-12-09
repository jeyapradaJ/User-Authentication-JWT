
const API_URL = "http://localhost:5000/api/auth";

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");

    message.textContent = "";
}

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");

    message.textContent = "";
}

// User Registration
registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userData = {
        name: document.getElementById("registerName").value,
        email: document.getElementById("registerEmail").value,
        password: document.getElementById("registerPassword").value
    };

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const data = await response.json();
        message.textContent = data.message;
        message.style.color = response.ok ? "green" : "red";

        if (response.ok) {
            registerForm.reset();
            showLogin();
            message.textContent = "Registration successful! Please log in.";
            message.style.color = "green";
        }
    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        message.style.color = "red";
    }
});

// User Login
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userData = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            sessionStorage.setItem("authToken", data.token);
            message.textContent = "Login successful! Welcome, " + data.user.name;
            message.style.color = "green";
            loginForm.reset();
        } else {
            message.textContent = data.message;
            message.style.color = "red";
        }
    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        message.style.color = "red";
    }
});

// Access Protected Route
document.getElementById("protectedBtn").addEventListener("click", async () => {
    const token = sessionStorage.getItem("authToken");
    const protectedMessage = document.getElementById("protectedMessage");

    if (!token) {
        protectedMessage.textContent = "Please login first!";
        protectedMessage.style.color = "red";
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/protected", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        protectedMessage.textContent = data.message;
        protectedMessage.style.color = response.ok ? "green" : "red";

    } catch (error) {
        protectedMessage.textContent = "Unable to access protected route.";
        protectedMessage.style.color = "red";
    }
});
