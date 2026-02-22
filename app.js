const form = document.querySelector("form");
const inputs = document.querySelectorAll("form input");

// Function to show error
function showError(input, message) {
    let error = input.nextElementSibling;

    if (!error || !error.classList.contains("error-message")) {
        error = document.createElement("small");
        error.classList.add("error-message");
        error.style.color = "red";
        error.style.fontSize = "12px";
        error.style.display = "block";
        error.style.margin = "5px 0 10px 10px";
        input.after(error);
    }

    error.innerText = message;
    input.style.border = "1px solid red";
}

// Function to show success
function showSuccess(input) {
    let error = input.nextElementSibling;

    if (error && error.classList.contains("error-message")) {
        error.remove();
    }

    input.style.border = "1px solid green";
}

// Real-time validation
inputs.forEach(input => {
    input.addEventListener("input", () => {
        if (input.type === "text") {
            if (input.value.trim().length < 3) {
                showError(input, "Username must be at least 3 characters");
            } else {
                showSuccess(input);
            }
        }

        if (input.type === "email") {
            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!emailPattern.test(input.value.trim())) {
                showError(input, "Enter valid email address");
            } else {
                showSuccess(input);
            }
        }

        if (input.type === "tel") {
            const mobilePattern = /^[0-9]{10}$/;
            if (!mobilePattern.test(input.value.trim())) {
                showError(input, "Enter valid 10-digit mobile number");
            } else {
                showSuccess(input);
            }
        }

        if (input.type === "password") {
            if (input.value.length < 6) {
                showError(input, "Password must be at least 6 characters");
            } else {
                showSuccess(input);
            }
        }
    });
});

// Submit validation
form.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent reload

    let isValid = true;

    inputs.forEach(input => {
        if (input.style.border === "1px solid red" || input.value.trim() === "") {
            isValid = false;
        }
    });

    if (isValid) {
        alert("Login Successful ✅");
        form.reset();
        inputs.forEach(input => input.style.border = "1px solid #ddd");
    } else {
        alert("Please fix errors before submitting ❌");
    }
});