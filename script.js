document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // form submit hone se rokta hai

  // Fields ko get karo
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Error message holders
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let messageError = document.getElementById("messageError");
  let successMessage = document.getElementById("successMessage");
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Validate Name
  if (name === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  // Validate Email
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // basic regex for email
  if (email === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Validate Message
  if (message === "") {
    messageError.textContent = "Message is required.";
    isValid = false;
  }

  // If everything is valid
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    document.getElementById("contactForm").reset(); // form clear karna
  }
});