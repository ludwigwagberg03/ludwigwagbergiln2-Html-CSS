document.addEventListener("DOMContentLoaded", function () {
    const menuicon = document.getElementById("mobile-menu-icon");
    const closebtn = document.getElementById("mobile-menu-close");
    const menu = document.getElementById("mobile-menu");

    menuicon.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    closebtn.addEventListener("click", () => {
        menu.classList.remove("active")
    })
});
