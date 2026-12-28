
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const successMessage = document.getElementById("successMessage");

// Display validation errors
function showError(input, message) {
    const errorElement = input.parentElement.querySelector(".error-message");

    errorElement.textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

// Display valid field state
function showSuccess(input) {
    const errorElement = input.parentElement.querySelector(".error-message");

    errorElement.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

// Validate full name
function validateName() {
    const value = fullName.value.trim();

    if (value.length < 3) {
        showError(fullName, "Name must contain at least 3 characters.");
        return false;
    }

    showSuccess(fullName);
    return true;
}

// Validate email
function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(email, "Please enter a valid email address.");
        return false;
    }

    showSuccess(email);
    return true;
}

// Validate phone number
function validatePhone() {
    const value = phone.value.trim();
    const phonePattern = /^\+?[0-9\s()-]{7,20}$/;

    if (!phonePattern.test(value) || value.replace(/\D/g, "").length < 7) {
        showError(phone, "Please enter a valid phone number.");
        return false;
    }

    showSuccess(phone);
    return true;
}

// Validate password
function validatePassword() {
    if (password.value.length < 8) {
        showError(password, "Password must be at least 8 characters.");
        return false;
    }

    showSuccess(password);
    return true;
}

// Validate password confirmation
function validateConfirmPassword() {
    if (confirmPassword.value === "" ||
        confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match.");
        return false;
    }

    showSuccess(confirmPassword);
    return true;
}

// Validate a field when the user leaves it
fullName.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);

// Recheck confirmation when password changes
password.addEventListener("input", () => {
    if (confirmPassword.value !== "") {
        validateConfirmPassword();
    }
});

// Hide old success message when editing
form.addEventListener("input", () => {
    successMessage.classList.remove("show");
});

// Handle form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isPasswordValid &&
        isConfirmPasswordValid;

    if (isFormValid) {
        successMessage.classList.add("show");
        form.reset();

        document.querySelectorAll(".form-group input").forEach(input => {
            input.classList.remove("valid", "invalid");
        });

        document.querySelectorAll(".error-message").forEach(error => {
            error.textContent = "";
        });
    }
});

// Display current year
document.getElementById("year").textContent = new Date().getFullYear();
