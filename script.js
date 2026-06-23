function xemthem(id) {
    window.location.href = `h1.html?id=${id}`;
}

function xemthem1(id) {
    window.location.href = `chitietaodai.html?id=${id}`;
}

let cart = [];

function toggleCart() {
    document
        .getElementById("cart-panel")
        .classList.toggle("active");
}

function addToCart(name, price) {
    cart.push({
        name,
        price
    });

    updateCart();
}

function updateCart() {
    const items = document.getElementById("cart-items");

    items.innerHTML = "";

    cart.forEach(item => {
        items.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <span>${item.price}₫</span>
            </div>
        `;
    });

    document.getElementById("cart-count").textContent = cart.length;
}