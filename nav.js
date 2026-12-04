const menuButton = document.querySelector(".menu");
const navMenu = document.getElementById("nav-menu");
const navbar = document.querySelector(".navbar");

if (menuButton && navMenu && navbar) {
    const closeMenu = () => {
        navbar.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    };

    menuButton.addEventListener("click", () => {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
        navbar.classList.toggle("menu-open", !isExpanded);
        menuButton.setAttribute("aria-expanded", String(!isExpanded));
        menuButton.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
    });

    navMenu.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
            closeMenu();
            menuButton.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 872) {
            closeMenu();
        }
    });
}
