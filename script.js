
// WEBSITE CONTACT SETTINGS

const settings = {

    whatsapp: "201202844027",

    instagram: "https://www.instagram.com/ruby_dupey.eg/"

};


// WHATSAPP ORDER SYSTEM

function orderProduct(productName) {

    const message =
        `Hello Ruby Dupey! I want to order: ${productName}`;

    const url =
        `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

}


// PRODUCT ORDER BUTTONS

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.product;

        orderProduct(productName);

    });

});


// SOCIAL MEDIA LINKS

document.getElementById("whatsappLink").href =
    `https://wa.me/${settings.whatsapp}`;

document.getElementById("instagramLink").href =
    settings.instagram;


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});
