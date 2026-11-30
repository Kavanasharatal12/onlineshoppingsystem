function togglePassword(fieldId) {
    const passwordField = document.getElementById(fieldId);
    passwordField.type = passwordField.type === "password" ? "text" : "password";
}

document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
    } else if (password !== confirmPassword) {
        alert("Passwords do not match.");
    } else {
        alert("Successfully registered!");
        window.location.href = "login.html";
    }
});
