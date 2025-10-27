// script.js

document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
  
    // Check and apply saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      body.classList.add("dark-mode");
    }
  
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      const newTheme = body.classList.contains("dark-mode") ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
    });
  });