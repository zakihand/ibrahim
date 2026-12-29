
// =======================================
// THANA INSTITUTE OF TECHNOLOGY
// JAVASCRIPT
// =======================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// Close mobile menu when a link is clicked

document.querySelectorAll(".navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// 2. AUTOMATIC FOOTER YEAR

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// 3. TOAST NOTIFICATION

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);

}


// 4. CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const course = document.getElementById("course").value;

    const message = document.getElementById("message").value.trim();


    // Check empty fields

    if (!name || !email || !phone || !course || !message) {

        showToast("Please fill in all fields!");

        return;

    }


    // Display success message

    showToast("Thank you, " + name + "! Your inquiry has been received in this demo.");

    // Reset form

    contactForm.reset();

});


// 5. COURSE CARD ANIMATION

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


const animatedElements = document.querySelectorAll(
    ".course-card, .why-card, .welcome-image, .welcome-content, .feature"
);

animatedElements.forEach(function(element) {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});


// 6. REVEAL ANIMATIONS

const animationStyle = document.createElement("style");

animationStyle.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(animationStyle);


// 7. NAVBAR SCROLL EFFECT

const header = document.querySelector(".header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.12)";

    } else {

        header.style.boxShadow = "0 3px 20px rgba(0,0,0,0.06)";

    }

});


// 8. WELCOME MESSAGE

console.log("Welcome to Thana Institute of Technology!");

console.log("Technical Education | Digital Skills | Bright Future");
