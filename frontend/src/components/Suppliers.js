import React, { useState, useEffect } from 'react';
import { suppliersAPI } from '../api/api';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState({
    SupplierName: '',
    ContactPerson: '',
    Phone: '',
    Email: '',
    Address: '',
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await suppliersAPI.getAll();
      setSuppliers(response.data);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      alert('Error fetching suppliers');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSupplier) {
        await suppliersAPI.update(editingSupplier.SupplierID, formData);
      } else {
        await suppliersAPI.create(formData);
      }
      fetchSuppliers();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error saving supplier:', error);
      alert('Error saving supplier');
    }
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      SupplierName: supplier.SupplierName,
      ContactPerson: supplier.ContactPerson || '',
      Phone: supplier.Phone || '',
      Email: supplier.Email || '',
      Address: supplier.Address || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await suppliersAPI.delete(id);
        fetchSuppliers();
      } catch (error) {
        console.error('Error deleting supplier:', error);
        alert('Error deleting supplier');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      SupplierName: '',
      ContactPerson: '',
      Phone: '',
      Email: '',
      Address: '',
    });
    setEditingSupplier(null);
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Suppliers</h2>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            Add Supplier
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Supplier Name</th>
              <th>Contact Person</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((supplier) => (
              <tr key={supplier.SupplierID}>
                <td>{supplier.SupplierID}</td>
                <td>{supplier.SupplierName}</td>
                <td>{supplier.ContactPerson || '-'}</td>
                <td>{supplier.Phone || '-'}</td>
                <td>{supplier.Email || '-'}</td>
                <td>{supplier.Address || '-'}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleEdit(supplier)} style={{ marginRight: '0.5rem' }}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(supplier.SupplierID)}>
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
              <h2>{editingSupplier ? 'Edit Supplier' : 'Add Supplier'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Supplier Name</label>
                <input
                  type="text"
                  name="SupplierName"
                  value={formData.SupplierName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Contact Person</label>
                  <input
                    type="text"
                    name="ContactPerson"
                    value={formData.ContactPerson}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="text"
                    name="Phone"
                    value={formData.Phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="Email"
                  value={formData.Email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="Address"
                  value={formData.Address}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingSupplier ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suppliers;

