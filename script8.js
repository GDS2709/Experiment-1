// ----------------------------
// Parent Class
// ----------------------------
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getInfo() {
        return `${this.name} - ₹${this.price}`;
    }
}

// ----------------------------
// Child Classes
// ----------------------------
class ElectronicProduct extends Product {
    constructor(name, price, brand) {
        super(name, price);
        this.brand = brand;
    }

    getCategory() {
        return `Electronics • Brand: ${this.brand}`;
    }
}

class ClothingProduct extends Product {
    constructor(name, price, size) {
        super(name, price);
        this.size = size;
    }

    getCategory() {
        return `Clothing • Size: ${this.size}`;
    }
}

// ----------------------------
// Product List
// ----------------------------
const products = [
    new ElectronicProduct("Smartphone", 14999, "Samsung"),
    new ElectronicProduct("Laptop", 52000, "Lenovo"),
    new ClothingProduct("T-shirt", 499, "M"),
    new ClothingProduct("Jeans", 1299, "32"),
];

// ----------------------------
// Render Products
// ----------------------------
function displayProducts() {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <div class="product-title">${product.name}</div>
            <div class="product-price">₹${product.price}</div>
            <div class="product-category">${product.getCategory()}</div>
        `;
        container.appendChild(card);
    });
}

displayProducts();

// ----------------------------
// Theme Toggle
// ----------------------------
document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark-theme");
};
