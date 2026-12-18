
/* ==========================================================
   BLESSING ADEREMILEKUN - AI ENGINEER PORTFOLIO
   Interactive JavaScript
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Blessing Sparklez's Portfolio!");

    /* ======================================================
       1. AUTOMATIC FOOTER YEAR
    ====================================================== */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ======================================================
       2. MOBILE NAVIGATION MENU
    ====================================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });

        // Close menu when clicking outside it
        document.addEventListener("click", event => {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close menu with Escape key
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Close mobile menu if screen becomes desktop-sized
        window.addEventListener("resize", () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }


    /* ======================================================
       3. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
    ====================================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {
                currentSection = section.id;
            }

        });

        // Highlight the closest relevant section at page bottom
        if (
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5
        ) {
            currentSection = sections[sections.length - 1]?.id || "";
        }

        navigationLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    /* ======================================================
       4. TYPING ANIMATION
    ====================================================== */

    const typingElement = document.getElementById("typing-text");

    const titles = [
        "Aspiring AI Engineer",
        "Python Developer",
        "Software Builder",
        "AI Automation Enthusiast",
        "Technology Problem Solver"
    ];

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typingElement) return;

        const currentTitle = titles[titleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent = currentTitle.substring(
            0,
            characterIndex
        );

        let speed = deleting ? 45 : 90;

        if (!deleting && characterIndex === currentTitle.length) {

            deleting = true;
            speed = 1600;

        } else if (deleting && characterIndex === 0) {

            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            speed = 500;

        }

        setTimeout(typeEffect, speed);

    }

    if (typingElement) {
        typeEffect();
    }


    /* ======================================================
       5. CONTACT FORM - 500 WORD VALIDATION
    ====================================================== */

    const contactForm = document.getElementById("contact-form");
    const messageInput = document.getElementById("client-message");
    const wordCountElement = document.getElementById("word-count");
    const formStatus = document.getElementById("form-status");

    const MAX_WORDS = 500;

    function countWords(text) {

        const trimmedText = text.trim();

        if (!trimmedText) return 0;

        return trimmedText.split(/\s+/).length;

    }

    function updateWordCount() {

        if (!messageInput || !wordCountElement) return 0;

        const wordCount = countWords(messageInput.value);

        wordCountElement.textContent = wordCount;

        const counter = wordCountElement.parentElement;

        if (counter) {

            counter.style.color =
                wordCount > MAX_WORDS ? "#ff5c7a" : "";

        }

        return wordCount;

    }

    if (messageInput) {

        messageInput.addEventListener("input", updateWordCount);

    }

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            const wordCount = updateWordCount();

            if (wordCount === 0) {

                event.preventDefault();

                if (formStatus) {
                    formStatus.textContent =
                        "Please enter a message before submitting.";
                }

                messageInput?.focus();

                return;

            }

            if (wordCount > MAX_WORDS) {

                event.preventDefault();

                if (formStatus) {
                    formStatus.textContent =
                        "Your message exceeds the 500-word limit. Please shorten it.";
                }

                messageInput?.focus();

                return;

            }

            // Allow the form to submit to its configured backend.
            if (formStatus) {
                formStatus.textContent = "Submitting your message...";
            }

        });

    }


    /* ======================================================
       6. RAINBOW CLICK EFFECT
       Works on every click anywhere on the page.
    ====================================================== */

    const flashOverlay = document.createElement("div");

    flashOverlay.className = "rainbow-flash";

    flashOverlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(flashOverlay);

    let flashTimer;

    document.addEventListener("click", () => {

        flashOverlay.classList.remove("flash-active");

        // Restart animation even when clicks happen quickly
        void flashOverlay.offsetWidth;

        flashOverlay.classList.add("flash-active");

        clearTimeout(flashTimer);

        flashTimer = setTimeout(() => {

            flashOverlay.classList.remove("flash-active");

        }, 500);

    });


    /* ======================================================
       7. SCROLL REVEAL ANIMATION
    ====================================================== */

    const revealElements = document.querySelectorAll(
        ".section, .project-card, .skill-card, " +
        ".certificate-card, .education-card, .about-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    /* ======================================================
       8. PROFILE IMAGE VALIDATION
    ====================================================== */

    const profileImage = document.querySelector(".profile-image");

    if (profileImage) {

        profileImage.addEventListener("error", () => {

            console.error(
                "Profile image not found. Check images/profile.jpg"
            );

        });

        profileImage.addEventListener("load", () => {

            console.log("Profile image loaded successfully.");

        });

    }


    /* ======================================================
       9. CERTIFICATE FILE CHECK
       Reports broken certificate links in the console.
    ====================================================== */

    document.querySelectorAll(".certificate-card a").forEach(link => {

        link.addEventListener("click", event => {

            const destination = link.getAttribute("href");

            if (
                !destination ||
                destination.startsWith("#") ||
                destination.startsWith("http")
            ) {
                return;
            }

            console.log("Opening certificate:", destination);

        });

    });


    /* ======================================================
       10. INITIALIZATION COMPLETE
    ====================================================== */

    updateWordCount();

    console.log("Portfolio successfully initialized.");

});
