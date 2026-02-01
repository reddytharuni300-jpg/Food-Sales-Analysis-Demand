const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

const data = JSON.parse(fs.readFileSync("data.json"));

// API: Get all sales data
app.get("/sales", (req, res) => {
  res.json(data);
});

// API: Demand analysis (total quantity per food)
app.get("/demand", (req, res) => {
  const demand = {};

  data.forEach(item => {
    if (!demand[item.food_item]) {
      demand[item.food_item] = 0;
    }
    demand[item.food_item] += item.quantity_sold;
  });

  res.json(demand);
});

// API: Revenue analysis
app.get("/revenue", (req, res) => {
  const revenue = {};

  data.forEach(item => {
    const total = item.price * item.quantity_sold;
    if (!revenue[item.food_item]) {
      revenue[item.food_item] = 0;
    }
    revenue[item.food_item] += total;
  });

  res.json(revenue);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
