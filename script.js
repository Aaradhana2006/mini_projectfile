let items = 0;
let total = 0;

function showSection(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

function loginUser() {
    alert("Login Successful!");
    showSection("menu");
}

function addToCart(price) {
    items++;
    total += price;
    document.getElementById("items").innerText = items;
    document.getElementById("total").innerText = total;
}

function placeOrder() {
    if (items === 0) {
        alert("Cart is empty!");
    } else {
        showSection("order");
        items = 0;
        total = 0;
        document.getElementById("items").innerText = 0;
        document.getElementById("total").innerText = 0;
    }
}
