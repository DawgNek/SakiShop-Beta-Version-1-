function xemthem(id) {
    window.location.href = `h1.html?id=${id}`;
}

function addToCart(id) {

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Đã thêm vào giỏ hàng!");
}