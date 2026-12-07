
// =====================================
// 1. VOLUNTEER REGISTRATION FORM
// =====================================

const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for joining our campaign!");

    volunteerForm.reset();

});


// =====================================
// 2. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting us!");

    contactForm.reset();

});


// =====================================
// 3. PHOTO GALLERY IMAGE PREVIEW
// =====================================

const images = document.querySelectorAll(".gallery img");

images.forEach(function(image) {

    image.addEventListener("click", function() {

        const preview = document.createElement("div");

        preview.className = "image-preview";

        const bigImage = document.createElement("img");

        bigImage.src = image.src;

        bigImage.alt = image.alt;

        preview.appendChild(bigImage);

        document.body.appendChild(preview);

        preview.addEventListener("click", function() {

            preview.remove();

        });

    });

});


// =====================================
// 4. AUTOMATIC COPYRIGHT YEAR
// =====================================

const copyright = document.getElementById("copyright");

copyright.textContent = "© " + new Date().getFullYear() +
                        " All Rights Reserved";


// =====================================
// 5. AWARENESS TIP OF THE DAY
// =====================================

const tips = [

    "Save water to protect our environment.",

    "Always use strong passwords online.",

    "Wash your hands regularly to stay healthy.",

    "Every child deserves quality education.",

    "Plant trees and reduce plastic waste.",

    "Never share your OTP with anyone.",

    "Respect everyone and promote equality."

];

const categories = [

    "Environment",
    "Cyber Safety",
    "Health",
    "Education",
    "Environment",
    "Cyber Safety",
    "Social Responsibility"

];

const tipText = document.getElementById("dailyTipText");

const tipCategory = document.getElementById("dailyTipCategory");

const tipButton = document.getElementById("newTipButton");

let tipNumber = new Date().getDate() % tips.length;


// Function to display a tip

function showTip() {

    tipText.textContent = tips[tipNumber];

    tipCategory.textContent = categories[tipNumber];

}


// Show first tip

showTip();


// Button to show another tip

tipButton.addEventListener("click", function() {

    tipNumber++;

    if (tipNumber >= tips.length) {

        tipNumber = 0;

    }

    showTip();

});


// =====================================
// 6. TESTIMONIALS SLIDER
// =====================================

const reviews = [

    {
        message: "Being part of an awareness campaign reminds us that even small efforts can help our community.",
        name: "A Community Volunteer",
        role: "Volunteer"
    },

    {
        message: "Learning about cyber safety encourages people to protect their information and stay safe online.",
        name: "A Student Participant",
        role: "Student"
    },

    {
        message: "Planting trees and keeping our surroundings clean are simple steps towards a healthier environment.",
        name: "An Environment Supporter",
        role: "Community Member"
    }

];

let reviewNumber = 0;


// Get HTML elements

const reviewText = document.getElementById("testimonialText");

const reviewName = document.getElementById("testimonialName");

const reviewRole = document.getElementById("testimonialRole");

const previousButton = document.getElementById("previousTestimonial");

const nextButton = document.getElementById("nextTestimonial");

const dots = document.getElementById("testimonialDots");


// Create navigation dots

for (let i = 0; i < reviews.length; i++) {

    const dot = document.createElement("button");

    dot.className = "testimonial-dot";

    dot.type = "button";

    dot.addEventListener("click", function() {

        reviewNumber = i;

        showReview();

    });

    dots.appendChild(dot);

}


// Function to display testimonial

function showReview() {

    reviewText.textContent = reviews[reviewNumber].message;

    reviewName.textContent = reviews[reviewNumber].name;

    reviewRole.textContent = reviews[reviewNumber].role;


    // Update active dot

    const allDots = dots.querySelectorAll("button");

    for (let i = 0; i < allDots.length; i++) {

        allDots[i].classList.remove("active");

    }

    allDots[reviewNumber].classList.add("active");

}


// Previous testimonial button

previousButton.addEventListener("click", function() {

    reviewNumber--;

    if (reviewNumber < 0) {

        reviewNumber = reviews.length - 1;

    }

    showReview();

});


// Next testimonial button

nextButton.addEventListener("click", function() {

    reviewNumber++;

    if (reviewNumber >= reviews.length) {

        reviewNumber = 0;

    }

    showReview();

});


// Show first testimonial

showReview();


// Automatically change testimonial after 6 seconds

setInterval(function() {

    reviewNumber++;

    if (reviewNumber >= reviews.length) {

        reviewNumber = 0;

    }

    showReview();

}, 6000);

