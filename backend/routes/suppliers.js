const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all suppliers
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Suppliers ORDER BY SupplierID DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get supplier by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new supplier
router.post('/', async (req, res) => {
  try {
    const { SupplierName, ContactPerson, Phone, Email, Address } = req.body;
    const [result] = await db.query(
      'INSERT INTO Suppliers (SupplierName, ContactPerson, Phone, Email, Address) VALUES (?, ?, ?, ?, ?)',
      [SupplierName, ContactPerson, Phone, Email, Address]
    );
    res.status(201).json({ id: result.insertId, message: 'Supplier created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update supplier
router.put('/:id', async (req, res) => {
  try {
    const { SupplierName, ContactPerson, Phone, Email, Address } = req.body;
    const [result] = await db.query(
      'UPDATE Suppliers SET SupplierName = ?, ContactPerson = ?, Phone = ?, Email = ?, Address = ? WHERE SupplierID = ?',
      [SupplierName, ContactPerson, Phone, Email, Address, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json({ message: 'Supplier updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete supplier
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json({ message: 'Supplier deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

