const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

function updateCartLink() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartLink = document.getElementById("cartLink");
    if (cartLink) {
        cartLink.innerHTML = `🛒 Cart (${cart.length})`;
    }
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart = cart.filter(item => item !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}

function renderCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    updateCartLink();

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <h3>Your cart is empty.</h3>
                <p>Add products from the home page to get started.</p>
            </div>
        `;
        total.innerText = "Total: $0";
        return;
    }

    let totalPrice = 0;

    Promise.all(cart.map(id => fetch(`https://dummyjson.com/products/${id}`).then(response => response.json())))
        .then(products => {
            cartItems.innerHTML = "";
            products.forEach(product => {
                totalPrice += product.price;

                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="${product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/300x200'}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p><strong>Price:</strong> $${product.price}</p>
                    <p>⭐ ${product.rating}</p>
                    <button onclick="removeFromCart(${product.id})">Remove</button>
                `;
                cartItems.appendChild(card);
            });

            total.innerText = `Total: $${totalPrice.toFixed(2)}`;
        })
        .catch(error => {
            console.log(error);
            cartItems.innerHTML = `
                <div class="empty-state">
                    <h3>Unable to load cart right now.</h3>
                </div>
            `;
        });
}

renderCart();