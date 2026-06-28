const productsDiv = document.getElementById("products");

function updateCartLink() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartLink = document.getElementById("cartLink");
    if (cartLink) {
        cartLink.innerHTML = `🛒 Cart (${cart.length})`;
    }
}

function viewProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "product.html";
}

function addToCart(id) {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (!cart.includes(id)) {
        cart.push(id);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Product added to cart");
    } else {
        alert("This product is already in your cart");
    }
    updateCartLink();
}

function renderProducts() {
    fetch("https://dummyjson.com/products?limit=24")
        .then(response => response.json())
        .then(data => {
            productsDiv.innerHTML = "";
            data.products.forEach(product => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="${product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/300x200'}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p>${product.category}</p>
                    <p>$${product.price}</p>
                    <p>⭐ ${product.rating}</p>
                    <div class="card-actions">
                        <button onclick="viewProduct(${product.id})">View Details</button>
                        <button onclick="addToCart(${product.id})">Add To Cart</button>
                    </div>
                `;
                productsDiv.appendChild(card);
            });
        })
        .catch(error => {
            console.log(error);
        });
}

updateCartLink();
renderProducts();