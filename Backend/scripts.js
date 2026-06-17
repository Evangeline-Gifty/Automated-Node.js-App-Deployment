const API_URL = "http://backend-service:5000/products";

async function getProducts() {
    const response = await fetch(API_URL);
    const data = await response.json();

    let html = "";

    data.forEach(product => {
        html += `<li>${product.name} - ₹${product.price}</li>`;
    });

    document.getElementById("products").innerHTML = html;
}

async function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            price
        })
    });

    getProducts();
}

getProducts();