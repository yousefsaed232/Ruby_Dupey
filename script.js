
// =================================
// RUBY DUPEY - WEBSITE SETTINGS
// =================================

const settings = {

    whatsapp: "9665XXXXXXXX",

    instagram: "https://instagram.com/yourpage",

    facebook: "https://facebook.com/yourpage",

    email: "yourmail@gmail.com"

};


// =================================
// WHATSAPP ORDER SYSTEM
// =================================

function orderProduct(productName) {

    const phone = settings.whatsapp;

    const message =
        `Hello Ruby Dupey! I want to order: ${productName}`;

    const url =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

}


// Connect products with WhatsApp

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.product;

        orderProduct(productName);

    });

});


// =================================
// SOCIAL MEDIA LINKS
// =================================

document.getElementById("whatsappLink").href =
    `https://wa.me/${settings.whatsapp}`;

document.getElementById("instagramLink").href =
    settings.instagram;

document.getElementById("facebookLink").href =
    settings.facebook;

document.getElementById("emailLink").href =
    `mailto:${settings.email}`;


// =================================
// MOBILE MENU
// =================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});
