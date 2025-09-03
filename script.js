const btn = document.getElementById("button");
const togglePasswordButton = document.getElementById("toggle-password");
const passwordField = document.getElementById("passwort");
const successMessage = document.getElementById("success-message");
let passwordVisible = false;

// Toggle password visibility
togglePasswordButton.addEventListener("click", () => {
  passwordVisible = !passwordVisible;
  passwordField.type = passwordVisible ? "text" : "password";
  togglePasswordButton.textContent = passwordVisible ? "🙈" : "👁️";
});

// Send form with EmailJS
document.getElementById("form").addEventListener("submit", function(event) {
  event.preventDefault();
  btn.value = "Sending...";

  const serviceID = "service_joumz5n";
  const templateID = "template_aqsocy4";

  console.log(Array.from(new FormData(this).entries())); // debug

  emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.value = "Send";

      // Show success message
      successMessage.style.display = "block";

      
    }, (err) => {
      btn.value = "Send";
      alert("Error: " + JSON.stringify(err));
    });

  this.reset();
});
