const express = require('express');
const router = express.Router();
const db = require('../database/db');

// Get all orders with supplier info
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT o.*, s.SupplierName 
      FROM Orders o 
      JOIN Suppliers s ON o.SupplierID = s.SupplierID 
      ORDER BY o.OrderID DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID with details
router.get('/:id', async (req, res) => {
  try {
    const [order] = await db.query(`
      SELECT o.*, s.SupplierName, s.ContactPerson 
      FROM Orders o 
      JOIN Suppliers s ON o.SupplierID = s.SupplierID 
      WHERE o.OrderID = ?
    `, [req.params.id]);
    
    if (order.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const [details] = await db.query(`
      SELECT od.*, p.Brand, p.Model, p.Size, p.Color 
      FROM OrderDetails od 
      JOIN Products p ON od.ProductID = p.ProductID 
      WHERE od.OrderID = ?
    `, [req.params.id]);

    res.json({ ...order[0], details });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new order with details
router.post('/', async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    
    const { SupplierID, items } = req.body;
    
    // Calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      totalAmount += item.Price * item.Quantity;
    }

    // Create order
    const [orderResult] = await connection.query(
      'INSERT INTO Orders (SupplierID, TotalAmount) VALUES (?, ?)',
      [SupplierID, totalAmount]
    );
    const orderId = orderResult.insertId;

    // Create order details and update stock
    for (const item of items) {
      await connection.query(
        'INSERT INTO OrderDetails (OrderID, ProductID, Quantity, Price) VALUES (?, ?, ?, ?)',
        [orderId, item.ProductID, item.Quantity, item.Price]
      );

      // Update product stock
      await connection.query(
        'UPDATE Products SET StockQuantity = StockQuantity + ? WHERE ProductID = ?',
        [item.Quantity, item.ProductID]
      );
    }

    await connection.commit();
    res.status(201).json({ id: orderId, message: 'Order created successfully', totalAmount });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM Orders WHERE OrderID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

