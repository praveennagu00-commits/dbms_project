const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Products ORDER BY ProductID DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new product
router.post('/', async (req, res) => {
  try {
    const { Brand, Model, Size, Color, Price, StockQuantity } = req.body;
    const [result] = await db.query(
      'INSERT INTO Products (Brand, Model, Size, Color, Price, StockQuantity) VALUES (?, ?, ?, ?, ?, ?)',
      [Brand, Model, Size, Color, Price, StockQuantity]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const { Brand, Model, Size, Color, Price, StockQuantity } = req.body;
    const [result] = await db.query(
      'UPDATE Products SET Brand = ?, Model = ?, Size = ?, Color = ?, Price = ?, StockQuantity = ? WHERE ProductID = ?',
      [Brand, Model, Size, Color, Price, StockQuantity, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Products WHERE ProductID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

