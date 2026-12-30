// ++ Waits until the entire HTML document is fully loaded before running any JavaScript.
document.addEventListener("DOMContentLoaded", () => {

    // ---------------------------------------------------------
    // 1. SMOOTH SCROLLING FOR NAVBAR LINKS
    // ---------------------------------------------------------
    // ++ Selects all anchor (<a>) tags inside '.nav-links' that start with '#'.
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
 
    // Loops through each navigation link and adds a click event listener.
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            // ++ Prevents the default instant jump so we can animate the scroll smoothly.
            e.preventDefault();

            // Gets the target section ID (e.g., "#about") from the link's href attribute.
            const targetId = link.getAttribute("href");
            // Finds the actual HTML section element that matches that ID.
            const targetSection = document.querySelector(targetId);

            // ++ Checks if the section exists, then scrolls to it smoothly.
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // ---------------------------------------------------------
    // 2. ACTIVE LINK HIGHLIGHTING ON SCROLL
    // ---------------------------------------------------------
    // Selects all <section> elements on the page.
    const sections = document.querySelectorAll("section");

    // Listens for whenever the user scrolls the window.
    window.addEventListener("scroll", () => {
        let currentSectionId = "";

        // Checks which section is currently in view based on scroll position.
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // If user has scrolled past the top of this section (with a 150px buffer)
            if (window.scrollY >= sectionTop - 150) {
                currentSectionId = section.getAttribute("id");
            }
        });

        // Updates the 'active' class on the navbar links so you can style it in CSS later.
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
// ---------------------------------------------------
  // 3. MOBILE MENU TOGGLE 
  // ---------------------------------------------------
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll("a");

    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      mobileMenu.classList.toggle("flex");

      const isOpen = !mobileMenu.classList.contains("hidden");
      menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        menuBtn.textContent = "☰";
      });
    });
  }
});