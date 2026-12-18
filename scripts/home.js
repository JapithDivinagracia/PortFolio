
/* ==========================================
   JCD PERSONAL PORTFOLIO
   HOME PAGE JAVASCRIPT
   File: scripts/home.js
========================================== */


/* ==========================================
   1. NAVIGATION ACTIVE LINK
========================================== */

// Get all navigation links
const navigationLinks = document.querySelectorAll(".nav-links a");

// Get all sections with IDs
const pageSections = document.querySelectorAll("main section[id]");

// Detect which section is currently visible
function updateActiveNavigation() {

    let currentSection = "";

    pageSections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    // Highlight the matching navigation link
    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}


// Update navigation while scrolling
window.addEventListener("scroll", updateActiveNavigation);

// Run once when the page loads
updateActiveNavigation();


/* ==========================================
   2. AUTOMATIC COPYRIGHT YEAR
========================================== */

// Find the footer paragraph
const footerText = document.querySelector(".footer p");

// Update the copyright year automatically
if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.textContent =
        "© " + currentYear +
        " Japith Clint Divinagracia. All Rights Reserved.";

}


/* ==========================================
   3. PAGE LOADED MESSAGE
========================================== */

// Display a message in the browser console
console.log("JCD Home Page Successfully Loaded!");
console.log("Home Navigation Ready!");
console.log("Home Page JavaScript Ready!");
