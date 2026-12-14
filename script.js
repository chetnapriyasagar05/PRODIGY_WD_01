// NAVBAR SCROLL EFFECT

let navbar = document.getElementById("navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// MOBILE MENU

let toggle = document.getElementById("menuToggle");
let menu = document.getElementById("navMenu");

toggle.addEventListener("click", function() {

    menu.classList.toggle("show");

    let isOpen = menu.classList.contains("show");

    toggle.setAttribute("aria-expanded", isOpen);

    toggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

let links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("show");

        toggle.textContent = "☰";

        toggle.setAttribute("aria-expanded", "false");

    });

});