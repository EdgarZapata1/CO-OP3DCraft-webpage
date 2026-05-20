const form = document.getElementById("contact-form");
const messageEl = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation
  if (name === "" || email === "" || message === "") {
    messageEl.textContent = "Please fill out all fields.";
    messageEl.style.color = "red";
    return;
  }

  // Email validation
  if (!email.includes("@")) {
    messageEl.textContent = "Please enter a valid email.";
    messageEl.style.color = "red";
    return;
  }

  // Success
  messageEl.textContent = "Message sent successfully!";
  messageEl.style.color = "green";

  form.reset();
});
