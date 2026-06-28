const productDiv = document.getElementById("product");
const id = localStorage.getItem("productId");

function updateCartLink() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartLink = document.getElementById("cartLink");
    if (cartLink) {
        cartLink.innerHTML = `🛒 Cart (${cart.length})`;
    }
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

if (!id) {
    productDiv.innerHTML = "<p>No product selected. Please go back to the products page.</p>";
} else {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(response => response.json())
        .then(product => {
            productDiv.innerHTML = `
                <img src="${product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/300x300'}" alt="${product.title}">
                <h2>${product.title}</h2>
                <p>${product.description}</p>
                <h3>Price: $${product.price}</h3>
                <p>⭐ ${product.rating}</p>
                <p><strong>Brand:</strong> ${product.brand}</p>
                <p><strong>Category:</strong> ${product.category}</p>
                <button onclick="addToCart(${product.id})">Add To Cart</button>
            `;
        })
        .catch(error => {
            console.log(error);
        });
}

updateCartLink();
