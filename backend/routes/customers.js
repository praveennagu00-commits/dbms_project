const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all customers
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Customers ORDER BY CustomerID DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get customer by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Customers WHERE CustomerID = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new customer
router.post('/', async (req, res) => {
  try {
    const { Name, ContactNumber, Email, Address, LoyaltyPoints } = req.body;
    const [result] = await db.query(
      'INSERT INTO Customers (Name, ContactNumber, Email, Address, LoyaltyPoints) VALUES (?, ?, ?, ?, ?)',
      [Name, ContactNumber, Email, Address, LoyaltyPoints || 0]
    );
    res.status(201).json({ id: result.insertId, message: 'Customer created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update customer
router.put('/:id', async (req, res) => {
  try {
    const { Name, ContactNumber, Email, Address, LoyaltyPoints } = req.body;
    const [result] = await db.query(
      'UPDATE Customers SET Name = ?, ContactNumber = ?, Email = ?, Address = ?, LoyaltyPoints = ? WHERE CustomerID = ?',
      [Name, ContactNumber, Email, Address, LoyaltyPoints, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ message: 'Customer updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete customer
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Customers WHERE CustomerID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

