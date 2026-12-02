
/* =========================
   WELCOME GREETING
========================= */

// Set greeting based on visitor's local time

function setGreeting() {

    const greetingText = document.getElementById("greetingText");

    if (!greetingText) {
        return;
    }

    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {

        greetingText.textContent = "Good Morning!";

    } else if (currentHour >= 12 && currentHour < 18) {

        greetingText.textContent = "Good Afternoon!";

    } else {

        greetingText.textContent = "Good Evening!";

    }

}


// OPEN PORTFOLIO

function enterPortfolio() {

    const welcomeScreen = document.getElementById("welcomeScreen");

    if (!welcomeScreen) {
        return;
    }

    welcomeScreen.classList.add("hide");

    document.body.classList.remove("welcome-active");

}


// SHOW WELCOME SCREEN WHEN PAGE LOADS

document.body.classList.add("welcome-active");

setGreeting();


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const sections = document.querySelectorAll(
    ".section, .contact-section"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {

    section.classList.add("reveal");

    observer.observe(section);

});


/* =========================
   PROJECT FOLDER FUNCTION
========================= */

function toggleFolder(folderId, buttonElement) {

    const folder = document.getElementById(folderId);

    const button = buttonElement ||
        document.querySelector(`[aria-controls="${folderId}"]`);

    if (!folder || !button) {
        return;
    }

    const arrow = button.querySelector(".folder-arrow");

    if (!arrow) {
        return;
    }

    folder.classList.toggle("active");

    const isOpen = folder.classList.contains("active");

    arrow.textContent = isOpen ? "−" : "+";

    button.setAttribute("aria-expanded", isOpen);

}


/* =========================
   SOCIAL MEDIA POPUP
========================= */

// OPEN SOCIAL MEDIA POPUP

function openSocials() {

    const popup = document.getElementById("socialPopup");

    if (popup) {
        popup.classList.add("active");
    }

}


// CLOSE SOCIAL MEDIA POPUP

function closeSocials() {

    const popup = document.getElementById("socialPopup");

    if (popup) {
        popup.classList.remove("active");
    }

}


// CLOSE WHEN CLICKING OUTSIDE

const socialPopup = document.getElementById("socialPopup");

if (socialPopup) {

    socialPopup.addEventListener("click", function(event) {

        if (event.target === socialPopup) {
            closeSocials();
        }

    });

}


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSocials();
    }

});


/* =========================
   CONSOLE MESSAGE
========================= */

console.log("JCD Portfolio Successfully Loaded!");
console.log("Welcome Greeting Ready!");
console.log("IT24A Project Folder Ready!");
console.log("IT21A Project Folder Ready!");
console.log("IT20A Project Folder Ready!");
console.log("Event Driven Programming Folder Ready!");
console.log("Social Media Popup Ready!");
