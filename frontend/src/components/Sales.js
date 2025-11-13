import React, { useState, useEffect } from 'react';
import { salesAPI, productsAPI, customersAPI } from '../api/api';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    CustomerID: '',
    items: [{ ProductID: '', Quantity: 1 }],
  });

  useEffect(() => {
    fetchSales();
    fetchProducts();
    fetchCustomers();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await salesAPI.getAll();
      setSales(response.data);
    } catch (error) {
      console.error('Error fetching sales:', error);
      alert('Error fetching sales');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await customersAPI.getAll();
      setCustomers(response.data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { ProductID: '', Quantity: 1 }],
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await salesAPI.create(formData);
      fetchSales();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error creating sale:', error);
      alert(error.response?.data?.error || 'Error creating sale');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sale?')) {
      try {
        await salesAPI.delete(id);
        fetchSales();
      } catch (error) {
        console.error('Error deleting sale:', error);
        alert('Error deleting sale');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      CustomerID: '',
      items: [{ ProductID: '', Quantity: 1 }],
    });
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Sales</h2>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            New Sale
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Sale ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.SaleID}>
                <td>{sale.SaleID}</td>
                <td>{new Date(sale.SaleDate).toLocaleDateString()}</td>
                <td>{sale.CustomerName || 'Walk-in Customer'}</td>
                <td>${sale.TotalAmount}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(sale.SaleID)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Sale</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Customer (Optional)</label>
                <select
                  name="CustomerID"
                  value={formData.CustomerID}
                  onChange={handleInputChange}
                >
                  <option value="">Walk-in Customer</option>
                  {customers.map((customer) => (
                    <option key={customer.CustomerID} value={customer.CustomerID}>
                      {customer.Name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Items</label>
                {formData.items.map((item, index) => (
                  <div key={index} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-end' }}>
                    <div style={{ flex: 2 }}>
                      <label>Product</label>
                      <select
                        value={item.ProductID}
                        onChange={(e) => handleItemChange(index, 'ProductID', e.target.value)}
                        required
                      >
                        <option value="">Select Product</option>
                        {products.map((product) => (
                          <option key={product.ProductID} value={product.ProductID}>
                            {product.Brand} {product.Model} - Size {product.Size} ({product.Color}) - ${product.Price} - Stock: {product.StockQuantity}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label>Quantity</label>
                      <input
                        type="number"
                        min="1"
                        value={item.Quantity}
                        onChange={(e) => handleItemChange(index, 'Quantity', parseInt(e.target.value))}
                        required
                      />
                    </div>
                    {formData.items.length > 1 && (
                      <button type="button" className="btn btn-danger" onClick={() => removeItem(index)}>
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" className="btn btn-secondary" onClick={addItem}>
                  Add Item
                </button>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Sale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;

