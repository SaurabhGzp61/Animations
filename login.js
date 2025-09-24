document.addEventListener("DOMContentLoaded", () => {
    const loginToggle = document.getElementById("login-toggle");
    const registerToggle = document.getElementById("register-toggle");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
  
    loginToggle.addEventListener("click", () => {
      loginToggle.classList.add("active");
      registerToggle.classList.remove("active");
  
      loginForm.classList.add("active");
      registerForm.classList.remove("active");
    });
  
    registerToggle.addEventListener("click", () => {
      registerToggle.classList.add("active");
      loginToggle.classList.remove("active");
  
      registerForm.classList.add("active");
      loginForm.classList.remove("active");
    });
  
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Logged in successfully!");
    });
  
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Registered successfully!");
    });
  });
  