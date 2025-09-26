// frontend/src/App.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [editingUserId, setEditingUserId] = useState(null);

  const API_URL = 'http://localhost:5000/api/users';

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const createUser = async () => {
    try {
      await axios.post(API_URL, form);
      fetchUsers();
    } catch (err) {
      console.error('Error creating user:', err);
    }
  };

  const updateUser = async () => {
    try {
      await axios.put(`${API_URL}/${editingUserId}`, form);
      fetchUsers();
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingUserId) {
      await updateUser();
    } else {
      await createUser();
    }

    setForm({ name: '', email: '' });
    setEditingUserId(null);
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditingUserId(user._id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this user?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Users CRUD (React + Axios)</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleInputChange}
          required
        />
        <button type="submit">
          {editingUserId ? 'Update' : 'Add'} User
        </button>
      </form>

      <hr />

      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <strong>{user.name}</strong> ({user.email})
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
