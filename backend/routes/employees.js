const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all employees
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Employees ORDER BY EmployeeID DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get employee by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Employees WHERE EmployeeID = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new employee
router.post('/', async (req, res) => {
  try {
    const { Name, Role, ContactNumber, Email, Schedule } = req.body;
    const [result] = await db.query(
      'INSERT INTO Employees (Name, Role, ContactNumber, Email, Schedule) VALUES (?, ?, ?, ?, ?)',
      [Name, Role, ContactNumber, Email, Schedule]
    );
    res.status(201).json({ id: result.insertId, message: 'Employee created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update employee
router.put('/:id', async (req, res) => {
  try {
    const { Name, Role, ContactNumber, Email, Schedule } = req.body;
    const [result] = await db.query(
      'UPDATE Employees SET Name = ?, Role = ?, ContactNumber = ?, Email = ?, Schedule = ? WHERE EmployeeID = ?',
      [Name, Role, ContactNumber, Email, Schedule, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json({ message: 'Employee updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete employee
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Employees WHERE EmployeeID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

