const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const inventory = [
  { id: 1, product: "Laptop", category: "Electronics", price: 50000 },
  { id: 2, product: "Mobile", category: "Electronics", price: 20000 },
  { id: 3, product: "Chair", category: "Furniture", price: 3000 },
  { id: 4, product: "Table", category: "Furniture", price: 7000 },
  { id: 5, product: "Shoes", category: "Fashion", price: 1500 }
];

app.get("/search", (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let result = inventory;

  if (q) {
    result = result.filter(item =>
      item.product.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (category) {
    result = result.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (minPrice) {
    result = result.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    result = result.filter(item => item.price <= Number(maxPrice));
  }

  res.json(result);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});