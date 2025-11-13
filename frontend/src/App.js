import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Products from './components/Products';
import Customers from './components/Customers';
import Sales from './components/Sales';
import Suppliers from './components/Suppliers';
import Orders from './components/Orders';
import Employees from './components/Employees';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-logo">👟 Shoe Store</h1>
            <ul className="nav-menu">
              <li><Link to="/">Dashboard</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/customers">Customers</Link></li>
              <li><Link to="/sales">Sales</Link></li>
              <li><Link to="/suppliers">Suppliers</Link></li>
              <li><Link to="/orders">Orders</Link></li>
              <li><Link to="/employees">Employees</Link></li>
            </ul>
          </div>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/employees" element={<Employees />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

