const button = document.querySelector("#theme-toggle");

button.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    button.textContent = darkMode
        ? "☀️ Modo claro"
        : "🌙 Modo escuro";

});