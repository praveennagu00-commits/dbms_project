const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all sales with customer info
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, c.Name as CustomerName 
      FROM Sales s 
      LEFT JOIN Customers c ON s.CustomerID = c.CustomerID 
      ORDER BY s.SaleID DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sale by ID with details
router.get('/:id', async (req, res) => {
  try {
    const [sale] = await db.query(`
      SELECT s.*, c.Name as CustomerName, c.Email as CustomerEmail 
      FROM Sales s 
      LEFT JOIN Customers c ON s.CustomerID = c.CustomerID 
      WHERE s.SaleID = ?
    `, [req.params.id]);
    
    if (sale.length === 0) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    const [details] = await db.query(`
      SELECT sd.*, p.Brand, p.Model, p.Size, p.Color 
      FROM SalesDetails sd 
      JOIN Products p ON sd.ProductID = p.ProductID 
      WHERE sd.SaleID = ?
    `, [req.params.id]);

    res.json({ ...sale[0], details });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new sale with details
router.post('/', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    
    const { CustomerID, items } = req.body;
    
    // Calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      const [product] = await connection.query('SELECT Price FROM Products WHERE ProductID = ?', [item.ProductID]);
      if (product.length === 0) {
        throw new Error(`Product ${item.ProductID} not found`);
      }
      totalAmount += product[0].Price * item.Quantity;
    }

    // Create sale
    const [saleResult] = await connection.query(
      'INSERT INTO Sales (CustomerID, TotalAmount) VALUES (?, ?)',
      [CustomerID || null, totalAmount]
    );
    const saleId = saleResult.insertId;

    // Create sale details and update stock
    for (const item of items) {
      const [product] = await connection.query('SELECT Price, StockQuantity FROM Products WHERE ProductID = ?', [item.ProductID]);
      const price = product[0].Price;
      const currentStock = product[0].StockQuantity;

      if (currentStock < item.Quantity) {
        throw new Error(`Insufficient stock for product ${item.ProductID}`);
      }

      await connection.query(
        'INSERT INTO SalesDetails (SaleID, ProductID, Quantity, Price) VALUES (?, ?, ?, ?)',
        [saleId, item.ProductID, item.Quantity, price]
      );

      await connection.query(
        'UPDATE Products SET StockQuantity = StockQuantity - ? WHERE ProductID = ?',
        [item.Quantity, item.ProductID]
      );
    }

    // Update customer loyalty points (1 point per dollar)
    if (CustomerID) {
      const pointsToAdd = Math.floor(totalAmount);
      await connection.query(
        'UPDATE Customers SET LoyaltyPoints = LoyaltyPoints + ? WHERE CustomerID = ?',
        [pointsToAdd, CustomerID]
      );
    }

    await connection.commit();
    res.status(201).json({ id: saleId, message: 'Sale created successfully', totalAmount });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
});

// Delete sale
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Sales WHERE SaleID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json({ message: 'Sale deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

