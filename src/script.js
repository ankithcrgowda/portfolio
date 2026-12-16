(function () {
  "use strict";

  // Function to update active state for navbar links
  const updateNavbarLinks = () => {
    let navbarlinks = document.querySelectorAll(".navbar-nav .nav-link");
    navbarlinks.forEach((navbarlink) => {
      navbarlink.addEventListener("click", function () {
        navbarlinks.forEach((link) => link.classList.remove("active"));
        this.classList.add("active");
      });
    });
  };

  // Function to update active state based on scroll position
  const navbarlinksActive = () => {
    let position = window.scrollY + 200;
    let navbarlinks = document.querySelectorAll(".navbar-nav .nav-link");
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;

    if (atBottom && navbarlinks.length > 0) {
      navbarlinks.forEach((link) => link.classList.remove("active"));
      navbarlinks[navbarlinks.length - 1].classList.add("active");
      return;
    }

    navbarlinks.forEach((navbarlink) => {
      if (!navbarlink.hash) return;
      let section = document.querySelector(navbarlink.hash);
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const bottom = top + section.offsetHeight;
      if (position >= top && position < bottom) {
        navbarlinks.forEach((link) => link.classList.remove("active"));
        navbarlink.classList.add("active");
      }
    });
  };

  // Initialize Typed.js
  new Typed(".typed", {
    strings: [
      "Full Stack Web Developer",
      "Java Backend Developer",
      "Spring Boot Developer",
      "REST API Developer",
      "Cloud & DevOps Enthusiast"
    ],
    loop: true,
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 2000,
  });

  // Initialize AOS
  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
    once: false,
    mirror: false,
  });

  // Call the function to update navbar links
  updateNavbarLinks();

  // Call the function to update active state based on scroll position
  window.addEventListener("load", navbarlinksActive);
  window.addEventListener("scroll", navbarlinksActive);
})();
