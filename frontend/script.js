let cart = [];
let total = 0;

const addButtons = document.querySelectorAll(".addBtn");
const cartBox = document.getElementById("cart");
const cartBtn = document.getElementById("cartBtn");
const cartItems = document.getElementById("cartItems");
const totalSpan = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.parentElement;
        const name = card.dataset.name;
        const price = Number(card.dataset.price);

        cart.push({ name, price });
        total += price;

        cartCount.textContent = cart.length;
        updateCart();
    });
});

cartBtn.addEventListener("click", () => {
    cartBox.style.display = "block";
});

function updateCart() {
    cartItems.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
    });
    totalSpan.textContent = total;
}

document.getElementById("orderBtn").addEventListener("click", () => {
    fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            items: cart,
            total: total,
            paymentMethod:
                document.querySelector('input[name="payment"]:checked')
                .parentElement.textContent.trim()
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        cart = [];
        total = 0;
        cartCount.textContent = 0;
        updateCart();
    })
    .catch(() => alert("Server error"));
});