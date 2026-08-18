// COMMON FUNCTIONS USED BY ALL PAGES
const API_BASE_URL = "http://localhost:3000";

// Common HTTP request helper used by the CRUD member functions in user.js and booking.js.
async function apiRequest(url, method = "GET", data = null) {
    const options = { method };

    if (data !== null && method !== "GET" && method !== "DELETE") {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    if (method === "DELETE") {
        return true;
    }

    return response.json();
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

function setCurrentUser(user, role = "customer") {
    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("role", role);
}

function clearSession() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
}

function initTheme() {
    const themeBtn = document.getElementById("themeBtn");
    const themeIcon = document.getElementById("themeIcon");
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem("theme") || "light-mode";
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(savedTheme);
    updateThemeIcon(themeIcon);

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        document.body.classList.toggle("dark-mode");
        const theme = document.body.classList.contains("dark-mode") ? "dark-mode" : "light-mode";
        localStorage.setItem("theme", theme);
        updateThemeIcon(themeIcon);
    });
}

function updateThemeIcon(themeIcon) {
    if (!themeIcon) return;
    if (document.body.classList.contains("dark-mode")) {
        themeIcon.classList.remove("bi-moon-stars-fill");
        themeIcon.classList.add("bi-sun-fill");
    } else {
        themeIcon.classList.remove("bi-sun-fill");
        themeIcon.classList.add("bi-moon-stars-fill");
    }
}

async function setupLogout(buttonId = "logoutBtn") {
    const logoutBtn = document.getElementById(buttonId);
    if (!logoutBtn) return;

    logoutBtn.addEventListener("click", async () => {
        const result = await Swal.fire({
            title: "Logout?",
            text: "Are you sure you want to logout?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Logout",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#dc3545",
            cancelButtonColor: "#6c757d",
            reverseButtons: true
        });

        if (result.isConfirmed) {
            clearSession();
            await Swal.fire({
                icon: "success",
                title: "Logged Out",
                text: "You have been logged out successfully.",
                timer: 1500,
                showConfirmButton: false
            });
            window.location.href = "../pages/login.html";
        }
    });
}

function statusBadgeClass(status) {
    const classes = {
        Pending: "badge-pending",
        Accepted: "badge-accepted",
        Completed: "badge-completed",
        Rejected: "badge-rejected"
    };
    return classes[status] || "";
}

function formatDateTime(value) {
    return value ? new Date(value).toLocaleString() : "-";
}

function showServerError(message = "JSON Server is not running") {
    Swal.fire({ icon: "error", title: "Server Error", text: message });
}

initTheme();