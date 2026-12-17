const loginForm = document.querySelector("#login-form");
const usernameInput = document.querySelector("#uname");
const passwordInput = document.querySelector("#pwd");
const errorModal = document.querySelector(".modal");

const VALID_USER = "admin";
const VALID_PASS = "1234";

function showModal() {
    if (errorModal) {
        errorModal.style.display = "block";
    }
}

function hideModal() {
    if (errorModal) {
        errorModal.style.display = "none";
    }
}

window.dismissModal = hideModal;

if (loginForm && usernameInput && passwordInput) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const userValue = usernameInput.value.trim();
        const passValue = passwordInput.value.trim();

        if (userValue === VALID_USER && passValue === VALID_PASS) {
            window.location.href = "index.html";
        } else {
            showModal();
            passwordInput.value = "";
            passwordInput.focus();
        }
    });
}

const retryButton = errorModal
    ? errorModal.querySelector("button")
    : null;

if (retryButton) {
    retryButton.addEventListener("click", hideModal);
}

window.addEventListener("click", function (event) {
    if (event.target === errorModal) {
        hideModal();
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleBtn = document.querySelector(".btn-toggle-nav");

    if (sidebar && toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }
});
