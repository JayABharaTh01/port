document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.querySelector(".hambar");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
});
