let products = {
    mirchi: [{
        name: "3d wonder",
        price: 30000,
        image: "./assets/images/3d.webp"
    },
    {
        name: "341 mirchi",
        price: 24000,
        image: "./assets/images/341.webp"
    },
    {
        name: "tomato mirchi",
        price: 38500,
        image: "./assets/images/tomato mirchi.webp"
    }
    ],
    cotton: [{
        name: "A1 cotton",
        price: 9200,
        image: "./asssets/images/a1 cotton.webp"
    },
    {
        name: "A2 cotton",
        price: 7200,
        image: "./assets/images/a2 cotton.webp"
    },
    {
        name: "cotton seeds",
        price: 5100,
        image: "./assets/images/cotton-seeds.webp"
    }
    ],
    turmeric: [{
        name: "dry turmeric",
        price: 12000,
        image: "./assets/images/dry turmeric.webp"
    },
    {
        name: "wet turmeric",
        price: 7000,
        image: "./assets/images/wet turmeric.webp"
    }],
    corn: [{
        name: "local",
        price: 2200,
        image: "./assets/images/local corn.webp"
    }, {
        name: "hybrid seed",
        price: 3200,
        image: "./assets/images/hybrid corn.webp"
    },
    {
        name: "maize corn",
        price: 3900,
        image: "./assets/images/maize corn.webp"
    }],
    paddy: [{
        name: "1010 local",
        price: 2300,
        image: "./assets/images/local paddy.webp"
    }, {
        name: "999 seed",
        price: 2800,
        image: "./assets/images/999 seed.webp"
    }, {
        name: "basmati",
        price: 3300,
        image: "./assets/images/basmati seed.webp"
    }],
    nuts: [{
        name: "dry nuts",
        price: 9200,
        image: "./assets/images/dry nuts.webp"
    }, {
        name: "wet nuts",
        price: 5200,
        image: "./assets/images/wet nuts.webp"
    }]
}

function showtypes(crop) {

    let result = document.getElementById("productTypes");

    result.innerHTML = "";

    if (!products[crop]) {
        result.innerHTML = "Products not available";
        return;
    }

    let cards = products[crop].map(function (item, index) {

        return `
            <div class="product-card">

                <img src="${item.image}" alt="${item.name}">

                <strong>${item.name}</strong>

                <p>Price: ₹${item.price} /quintal</p>

                <button  onclick="addCart('${crop}', ${index})">
                    Add to Cart
                </button>

            </div>
        `;

    });
   

    result.innerHTML = cards.join("");


}
let cart = [];
function addCart(crop, index) {

    let item = products[crop][index];

    // Check existing product
    let existing = cart.find(function (product) {

        return product.crop === crop &&
            product.name === item.name;
    });
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            crop: crop,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }
    displayCart();
    alert(item.name + " added to cart");
}
// Increase quantity
function increase(index) {
    cart[index].quantity++;
    displayCart();
}
// Decrease quantity
function decrease(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    displayCart();
}


// Display cart products
function displayCart() {

    let result = document.getElementById("cartProducts");
    let count = document.getElementById("cartCount");
    let total = document.getElementById("grandTotal");
    result.innerHTML = "";
    let grandTotal = 0;

    cart.forEach(function (item, index) {
        let itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;
        result.innerHTML += `
            <div class="cart-card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price} / quintal</p>
                <div class="quantity">
                    <button onclick="decrease(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increase(${index})">+</button>
                </div>
                <p>Subtotal: ₹${itemTotal}</p>
            </div>
        `;

    });

    let totalQuantity = cart.reduce(function (sum, item) {
        return sum + item.quantity;
    }, 0);
    count.innerHTML = "Cart Items: " + totalQuantity;
    total.innerHTML = "Total Amount: ₹" + grandTotal;

}


// Place order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let orderTotal = cart.reduce(function (sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    alert(
        "Order Placed Successfully!\n" +
        "Total Items: " + cart.length + "\n" +
        "Total Amount: ₹" + orderTotal
    );
    cart = [];
    displayCart();

     document.getElementById("productTypes").innerHTML = "";

}

//  loginform


let name1 = document.getElementById("name");
let last = document.getElementById("surname");
let mail = document.getElementById("email");
let pass = document.getElementById("password");
let mob = document.getElementById("mobile");

let form = document.getElementById("fo");
let login = document.getElementById("login");

let result = document.getElementById("result");
let res1 = document.getElementById("res1");
let resEmail = document.getElementById("resEmail");
let res2 = document.getElementById("res2");
let res3 = document.getElementById("res3");

// Submit form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let valid = true;

    // Clear previous errors
    result.innerText = "";
    res1.innerText = "";
    resEmail.innerText = "";
    res2.innerText = "";
    res3.innerText = "";

    // First name validation
    if (name1.value.trim() === "" || name1.value.startsWith(" ")) {
        result.innerText = "Enter first name";
        valid = false;
    }

    // Last name validation
    if (last.value.trim() === "" || last.value.startsWith(" ")) {
        res1.innerText = "Enter last name";
        valid = false;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) {
        resEmail.innerText = "Enter valid email";
        valid = false;
    }

    // Password validation
    if (pass.value.length >= 8 && pass.value.includes("@")) {
        res2.innerText = "";
    } else {
        res2.innerText = "Password must contain 8 characters and @";
        valid = false;
    }

    // Mobile validation
    if (/^[6-9]\d{9}$/.test(mob.value)) {
        res3.innerText = "";
    } else {
        res3.innerText = "Invalid mobile number";
        valid = false;
    }

    // Successful or invalid submission
    if (valid === true) {

        alert("Login Successful!");

        form.reset();

        login.style.display = "none";

    } else {

        alert("Invalid Details! Please enter correct details.");

        form.reset();

    }

});

// Close form
function closeLogin() {
    login.style.display = "none";
}

// Open form
function openLogin(event) {
    event.preventDefault();
    login.style.display = "block";
}
