
const settings = {
    whatsapp: "201202844027",
    instagram: "https://www.instagram.com/ruby_dupey.eg/"
};

const productPrice = 270;

let cart = {};

const cartItems = document.getElementById("cartItems");
const productsTotal = document.getElementById("productsTotal");
const checkoutProductsTotal = document.getElementById("checkoutProductsTotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const grandTotalElement = document.getElementById("grandTotal");
const governorateSelect = document.getElementById("governorate");

// ADD PRODUCTS TO CART
document.querySelectorAll(".add-to-cart-btn").forEach(button => {
    button.addEventListener("click", function () {

        const product = this.dataset.product;

        if (cart[product]) {
            cart[product]++;
        } else {
            cart[product] = 1;
        }

        updateCart();

        document.getElementById("checkout").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// UPDATE CART DISPLAY
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let hasItems = false;

    for (const product in cart) {

        if (cart[product] <= 0) {
            delete cart[product];
            continue;
        }

        hasItems = true;

        const quantity = cart[product];
        const itemTotal = quantity * productPrice;

        total += itemTotal;

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div class="cart-item-info">
                <h3>${product}</h3>
                <p>${productPrice} EGP each</p>
            </div>

            <div class="cart-quantity">
                <button type="button" class="minus-btn">-</button>
                <span>${quantity}</span>
                <button type="button" class="plus-btn">+</button>
            </div>

            <div class="cart-item-price">
                ${itemTotal} EGP
            </div>

            <button type="button" class="remove-btn">
                Remove
            </button>
        `;

        item.querySelector(".minus-btn").addEventListener("click", () => {
            cart[product]--;
            updateCart();
        });

        item.querySelector(".plus-btn").addEventListener("click", () => {
            cart[product]++;
            updateCart();
        });

        item.querySelector(".remove-btn").addEventListener("click", () => {
            delete cart[product];
            updateCart();
        });

        cartItems.appendChild(item);
    }

    if (!hasItems) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    productsTotal.textContent = total;
    checkoutProductsTotal.textContent = total;

    updateDelivery();
}

// DELIVERY FEE
function updateDelivery() {

    const governorate = governorateSelect.value;

    let delivery = 0;

    if (governorate !== "") {
        delivery = governorate === "Alexandria" ? 60 : 80;
    }

    const total = calculateProductsTotal() + delivery;

    deliveryFeeElement.textContent = delivery;
    grandTotalElement.textContent = total;
}

// CALCULATE PRODUCTS TOTAL
function calculateProductsTotal() {

    let total = 0;

    for (const product in cart) {
        total += cart[product] * productPrice;
    }

    return total;
}

// UPDATE DELIVERY WHEN GOVERNORATE CHANGES
governorateSelect.addEventListener("change", updateDelivery);

// CHECKOUT AND SEND ORDER TO WHATSAPP
document.getElementById("checkoutForm").addEventListener("submit", function (e) {

    e.preventDefault();

    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const governorate = governorateSelect.value;
    const address = document.getElementById("customerAddress").value.trim();
    const notes = document.getElementById("orderNotes").value.trim();

    const productsTotal = calculateProductsTotal();

    const delivery = governorate === "Alexandria" ? 60 : 80;

    const grandTotal = productsTotal + delivery;

    let message = `Hello Ruby Dupey! 💄
I would like to confirm my order.

CUSTOMER DETAILS
Name: ${name}
Phone: ${phone}
Governorate: ${governorate}
Address: ${address}
// Google Maps Location: ${location}

ORDER DETAILS
`;

    for (const product in cart) {
        message += `
${product}
Quantity: ${cart[product]}
Price per item: ${productPrice} EGP
Subtotal: ${cart[product] * productPrice} EGP
`;
    }

    message += `
Products Total: ${productsTotal} EGP
Delivery Fee: ${delivery} EGP
GRAND TOTAL: ${grandTotal} EGP
`;

    if (notes) {
        message += `
Additional Notes: ${notes}
`;
    }

    message += `
Thank you!`;

    const whatsappURL =
        `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});

// SOCIAL LINKS
const whatsappLink = document.getElementById("whatsappLink");
const instagramLink = document.getElementById("instagramLink");

if (whatsappLink) {
    whatsappLink.href = `https://wa.me/${settings.whatsapp}`;
}

if (instagramLink) {
    instagramLink.href = settings.instagram;
}

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}

const map = L.map("deliveryMap").setView([30.0444, 31.2357], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let deliveryMarker = null;

function selectLocation(lat, lng) {

    if (deliveryMarker) {
        map.removeLayer(deliveryMarker);
    }

    deliveryMarker = L.marker([lat, lng], {
        draggable: true
    }).addTo(map);

    document.getElementById("latitude").value = lat;
    document.getElementById("longitude").value = lng;

    document.getElementById("selectedLocation").textContent =
        `Selected Location: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;

    deliveryMarker.on("dragend", function () {
        const position = deliveryMarker.getLatLng();
        selectLocation(position.lat, position.lng);
    });
}

// map.on("click", function (e) {
//     selectLocation(e.latlng.lat, e.latlng.lng);
// });

// document.getElementById("locateMe").addEventListener("click", function () {

//     if (!navigator.geolocation) {
//         alert("Your browser does not support location services.");
//         return;
//     }

//     navigator.geolocation.getCurrentPosition(
//         function (position) {

//             const lat = position.coords.latitude;
//             const lng = position.coords.longitude;

//             map.setView([lat, lng], 16);

//             selectLocation(lat, lng);
//         },
//         function () {
//             alert("Please allow location access or select your location manually on the map.");
//         }
//     );
// });
