const goalForm = document.querySelector("#goal-form");
const goalMessage = document.querySelector("#goal-message");

goalForm.noValidate = true;

const fields = [...goalForm.querySelectorAll("input, select")].map((input) => {
    const error = document.createElement("small");
    error.id = `${input.id}-error`;
    error.className = "goal-error";
    error.hidden = true;

    input.after(error);
    input.setAttribute("aria-describedby", error.id);

    return { input, error };
});

goalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    goalMessage.textContent = "";

    let firstInvalidField = null;

    for (const { input, error } of fields) {
        let message = "";

        if (input.validity.badInput) {
            message = "Enter a number.";
        } else if (!input.value.trim()) {
            message = input.tagName === "SELECT"
                ? "Choose an option."
                : "Fill in this field.";
        } else if (input.id === "phone" &&
                   !/^[0-9()\s-]+$/.test(input.value)) {
            message = "Enter a 10-digit phone number.";
        } else if (input.id === "phone" &&
                   input.value.replace(/\D/g, "").length !== 10) {
            message = "Enter a 10-digit phone number.";
        } else if (!input.validity.valid) {
            message = input.validationMessage;
        }

        error.textContent = message;
        error.hidden = !message;

        if (message) {
            input.setAttribute("aria-invalid", "true");
            firstInvalidField ??= input;
        } else {
            input.removeAttribute("aria-invalid");
        }
    }

    if (firstInvalidField) {
        goalMessage.textContent = "Check the highlighted fields and try again.";
        firstInvalidField.focus();
        return;
    }

    const firstName = document.querySelector("#full-name").value.trim().split(/\s+/)[0];
    goalMessage.textContent = `You're ready to work toward your goal, ${firstName}!`;
});