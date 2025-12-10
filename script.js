// ===== Helper: show error message =====
function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add("show");
    }
}

// ===== Helper: clear all errors in a form =====
function clearErrors(form) {
    const errors = form.querySelectorAll(".error");
    errors.forEach(err => {
        err.textContent = "";
        err.classList.remove("show");
    });
}

// ===== Login Validation =====
function validateLogin(event) {
    event.preventDefault(); // stop form submit

    const form = event.target;
    clearErrors(form);

    const email = form.loginEmail.value.trim();
    const password = form.loginPassword.value.trim();

    let isValid = true;

    if (email === "") {
        showError("loginEmailError", "Email is required.");
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("loginEmailError", "Enter a valid email.");
        isValid = false;
    }

    if (password === "") {
        showError("loginPasswordError", "Password is required.");
        isValid = false;
    } else if (password.length < 6) {
        showError("loginPasswordError", "Password must be at least 6 characters.");
        isValid = false;
    }

    if (isValid) {
        alert("Login successful! (Front-end validation only)");
        form.reset();
    }
}

// ===== Sign-Up Validation =====
function validateSignup(event) {
    event.preventDefault();

    const form = event.target;
    clearErrors(form);

    const name = form.signupName.value.trim();
    const email = form.signupEmail.value.trim();
    const password = form.signupPassword.value.trim();
    const confirmPassword = form.signupConfirmPassword.value.trim();

    let isValid = true;

    if (name === "") {
        showError("signupNameError", "Name is required.");
        isValid = false;
    }

    if (email === "") {
        showError("signupEmailError", "Email is required.");
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("signupEmailError", "Enter a valid email.");
        isValid = false;
    }

    if (password === "") {
        showError("signupPasswordError", "Password is required.");
        isValid = false;
    } else if (password.length < 6) {
        showError("signupPasswordError", "Password must be at least 6 characters.");
        isValid = false;
    }

    if (confirmPassword === "") {
        showError("signupConfirmPasswordError", "Please confirm your password.");
        isValid = false;
    } else if (password !== confirmPassword) {
        showError("signupConfirmPasswordError", "Passwords do not match.");
        isValid = false;
    }

    if (isValid) {
        alert("Sign-Up successful! (Front-end validation only)");
        form.reset();
    }
}

// Attach functions when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginForm) {
        loginForm.addEventListener("submit", validateLogin);
    }
    if (signupForm) {
        signupForm.addEventListener("submit", validateSignup);
    }
});
