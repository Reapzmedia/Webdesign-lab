import express from "express";
import { Op } from "sequelize";
import sequelize from "./db.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Category routes
app.get("/api/categories", async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/categories/:id", async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/categories", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }
    const category = await Category.create({ name });
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/categories/:id/products", async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    const products = await Product.findAll({
      where: { categoryId: req.params.id },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Product routes
app.get("/api/products", async (req, res) => {
  try {
    const { minPrice } = req.query;
    const where = {};

    if (minPrice !== undefined && minPrice !== "") {
      const parsedMinPrice = Number(minPrice);
      if (Number.isNaN(parsedMinPrice)) {
        return res.status(400).json({ error: "minPrice must be a valid number" });
      }
      where.price = { [Op.gte]: parsedMinPrice };
    }

    const products = await Product.findAll({ where });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const { name, price, categoryId } = req.body;
    if (!name || price === undefined || Number.isNaN(Number(price))) {
      return res.status(400).json({ error: "Valid name and price are required" });
    }

    if (categoryId !== undefined && categoryId !== null) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
    }

    const product = await Product.create({
      name,
      price: Number(price),
      categoryId: categoryId ?? null,
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const { name, price, categoryId } = req.body;
    if (name !== undefined) product.name = name;
    if (price !== undefined) {
      if (Number.isNaN(Number(price))) {
        return res.status(400).json({ error: "price must be a valid number" });
      }
      product.price = Number(price);
    }
    if (categoryId !== undefined) {
      if (categoryId !== null) {
        const category = await Category.findByPk(categoryId);
        if (!category) {
          return res.status(404).json({ error: "Category not found" });
        }
      }
      product.categoryId = categoryId;
    }

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

sequelize
  .sync()
  .then(() => {
    console.log("Database synced.");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to sync database:", error);
  });
