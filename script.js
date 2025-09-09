// Fake login data (You can replace this with backend check)
const USER = {
  username: "admin",
  password: "12345"
};

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (username === USER.username && password === USER.password) {
    errorMsg.style.color = "green";
    errorMsg.textContent = "✅ Login successful!";
    setTimeout(() => {
      window.location.href = "dashboard.html"; // redirect after login
    }, 1500);
  } else {
    errorMsg.style.color = "red";
    errorMsg.textContent = "❌ Invalid username or password";
  }
});

// Toggle password visibility
document.getElementById("togglePassword").addEventListener("click", function() {
  const passwordField = document.getElementById("password");
  if (passwordField.type === "password") {
    passwordField.type = "text";
    this.textContent = "🙈";
  } else {
    passwordField.type = "password";
    this.textContent = "👁";
  }
});
