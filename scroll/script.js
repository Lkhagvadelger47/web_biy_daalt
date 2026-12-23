const date = document.getElementById("date");
date.textContent = new Date().getFullYear();

const navToggle = document.getElementById("nav-toggle");
const linksContainer = document.getElementById("links-container");
const links = document.getElementById("links");

navToggle.addEventListener("click", function () {
    const containerHeight = linksContainer.getBoundingClientRect().height;
    const linksHeight = links.getBoundingClientRect().height;

    if (containerHeight === 0) {
        linksContainer.style.height = `${linksHeight}px`;
    } else {
        linksContainer.style.height = 0;
    }
});

const navbar = document.getElementById("nav");
const topLink = document.getElementById("top-link");
const navLogo = document.querySelector(".nav-logo");
const navLinks = document.querySelectorAll("#links a");

window.addEventListener("scroll", function () {
    const scrollHeight = window.scrollY;
    const navHeight = navbar.getBoundingClientRect().height;

    if (scrollHeight > navHeight) {
        navbar.classList.add("fixed", "top-0", "left-0", "bg-white", "shadow-md");
        navbar.classList.remove("lg:bg-transparent");
        navLogo.classList.remove("lg:text-white");
        navLinks.forEach((link) => link.classList.remove("lg:text-white"));
    } else {
        navbar.classList.remove("fixed", "top-0", "left-0", "bg-white", "shadow-md");
        navbar.classList.add("lg:bg-transparent");
        navLogo.classList.add("lg:text-white");
        navLinks.forEach((link) => link.classList.add("lg:text-white"));
    }

    if (scrollHeight > 500) {
        topLink.classList.remove("opacity-0", "pointer-events-none");
    } else {
        topLink.classList.add("opacity-0", "pointer-events-none");
    }
});

const scrollLinks = document.querySelectorAll(".scroll-link");

scrollLinks.forEach( function (link) {
    link.addEventListener("click", function (e) {
        e.preventDefault();
            const id = e.currentTarget.getAttribute("href").slice(1);
            const element = document.getElementById(id);

            const navHeight = navbar.getBoundingClientRect().height;
            const containerHeight = linksContainer.getBoundingClientRect().height;
            const fixedNav = navbar.classList.contains("fixed");

            let position = element.offsetTop - navHeight;

            if (!fixedNav) {
                position = position - navHeight;
            }
            if (navHeight > 82) {
                position = position + containerHeight;
            }

            window.scrollTo({
                left: 0,
                top: position,
            });

        linksContainer.style.height = 0;
    });
});