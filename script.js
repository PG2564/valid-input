const form = document.getElementById("signupForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value);

    if (name === "") {
        message.textContent = "Please enter your name.";
        message.style.color = "orange";
        return;
    }

    if (isNaN(age)) {
        message.textContent = "Please enter a valid age.";
        message.style.color = "orange";
        return;
    }

    if (age < 18) {
        message.textContent = "You must be at least 18 years old to sign up.";
        message.style.color = "red";
    } else {
        message.textContent = `Welcome, ${name}! Your registration is successful.`;
        message.style.color = "green";
        form.reset();
    }
});
