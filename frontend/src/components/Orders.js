import React, { useState, useEffect } from 'react';
import { ordersAPI, suppliersAPI, productsAPI } from '../api/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    SupplierID: '',
    items: [{ ProductID: '', Quantity: 1, Price: 0 }],
  });

  useEffect(() => {
    fetchOrders();
    fetchSuppliers();
    fetchProducts();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getAll();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Error fetching orders');
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await suppliersAPI.getAll();
      setSuppliers(response.data);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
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
      items: [...formData.items, { ProductID: '', Quantity: 1, Price: 0 }],
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ordersAPI.create(formData);
      fetchOrders();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error creating order:', error);
      alert(error.response?.data?.error || 'Error creating order');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await ordersAPI.delete(id);
        fetchOrders();
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Error deleting order');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      SupplierID: '',
      items: [{ ProductID: '', Quantity: 1, Price: 0 }],
    });
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Orders</h2>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            New Order
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Supplier</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.OrderID}>
                <td>{order.OrderID}</td>
                <td>{new Date(order.OrderDate).toLocaleDateString()}</td>
                <td>{order.SupplierName}</td>
                <td>${order.TotalAmount}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(order.OrderID)}>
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
              <h2>New Order</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Supplier</label>
                <select
                  name="SupplierID"
                  value={formData.SupplierID}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map((supplier) => (
                    <option key={supplier.SupplierID} value={supplier.SupplierID}>
                      {supplier.SupplierName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Items</label>
                {formData.items.map((item, index) => (
                  <div key={index} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '5px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
                      <div>
                        <label>Product</label>
                        <select
                          value={item.ProductID}
                          onChange={(e) => {
                            const selectedProduct = products.find(p => p.ProductID === parseInt(e.target.value));
                            handleItemChange(index, 'ProductID', e.target.value);
                            if (selectedProduct) {
                              handleItemChange(index, 'Price', selectedProduct.Price);
                            }
                          }}
                          required
                        >
                          <option value="">Select Product</option>
                          {products.map((product) => (
                            <option key={product.ProductID} value={product.ProductID}>
                              {product.Brand} {product.Model} - Size {product.Size} ({product.Color})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label>Quantity</label>
                        <input
                          type="number"
                          min="1"
                          value={item.Quantity}
                          onChange={(e) => handleItemChange(index, 'Quantity', parseInt(e.target.value))}
                          required
                        />
                      </div>
                      <div>
                        <label>Price per Unit</label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={item.Price}
                          onChange={(e) => handleItemChange(index, 'Price', parseFloat(e.target.value))}
                          required
                        />
                      </div>
                      {formData.items.length > 1 && (
                        <button type="button" className="btn btn-danger" onClick={() => removeItem(index)}>
                          Remove
                        </button>
                      )}
                    </div>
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
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;

