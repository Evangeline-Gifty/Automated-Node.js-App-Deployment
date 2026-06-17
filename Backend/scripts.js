const express = require("express");

const app = express();

app.use(express.json());

let products = [
    {
        name: "Laptop",
        price: 50000
    }
];

app.get("/products", (req, res) => {
    res.json(products);
});

app.post("/products", (req, res) => {
    const { name, price } = req.body;

    products.push({
        name,
        price
    });

    res.json({
        message: "Product Added"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});