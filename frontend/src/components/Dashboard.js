import React, { useState, useEffect } from 'react';
import { productsAPI, customersAPI, salesAPI, ordersAPI } from '../api/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCustomers: 0,
    totalSales: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, customersRes, salesRes, ordersRes] = await Promise.all([
        productsAPI.getAll(),
        customersAPI.getAll(),
        salesAPI.getAll(),
        ordersAPI.getAll(),
      ]);

      const totalRevenue = salesRes.data.reduce((sum, sale) => sum + parseFloat(sale.TotalAmount || 0), 0);

      setStats({
        totalProducts: productsRes.data.length,
        totalCustomers: customersRes.data.length,
        totalSales: salesRes.data.length,
        totalOrders: ordersRes.data.length,
        totalRevenue: totalRevenue.toFixed(2),
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div>
      <h1 className="card-title">Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Total Customers</h3>
          <p>{stats.totalCustomers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Sales</h3>
          <p>{stats.totalSales}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>${stats.totalRevenue}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

