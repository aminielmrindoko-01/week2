const express = require('express');
const app = express();

// Middleware to read JSON body
app.use(express.json());

// In-memory data store (temporary database)
let products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" }
];


// =======================
// 🟢 HOME ROUTE
// =======================
app.get('/', (req, res) => {
    res.send('My Week 2 CRUD API is working!');
});


// =======================
// 📥 GET ALL PRODUCTS
// =======================
app.get('/products', (req, res) => {
    res.json(products);
});


// =======================
// 📥 GET SINGLE PRODUCT
// =======================
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});


// =======================
// ➕ CREATE PRODUCT (POST)
// =======================
app.post('/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});


// =======================
// ✏️ UPDATE PRODUCT (PUT)
// =======================
app.put('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    product.name = req.body.name;

    res.json({
        message: "Product updated successfully",
        product
    });
});


// =======================
// ❌ DELETE PRODUCT
// =======================
app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(index, 1);

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});


// =======================
// 🚀 START SERVER
// =======================
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});