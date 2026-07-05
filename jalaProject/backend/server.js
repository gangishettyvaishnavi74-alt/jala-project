const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // This forces the use of Google DNS
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Employee = require('./models/Employee');

const app = express();
let employees = [];
let nextId = 1;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI || process.env.MONGO_URL;

async function connectToDatabase() {
  if (!mongoUri) {
    console.error('Missing MongoDB connection string. Set MONGO_URI in backend/.env');
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 20000,
      family: 4
    });
    console.log('MongoDB Connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
}

connectToDatabase();

// API Routes

// CREATE an employee (POST)
app.post('/api/employees', async (req, res) => {
  try {
    const newEmployee = {
      _id: String(nextId++),
      ...req.body,
      createdAt: new Date().toISOString()
    };

    employees = [newEmployee, ...employees];
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

// READ all employees (GET)
app.get('/api/employees', async (req, res) => {
  try {
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

// DELETE an employee (DELETE)
app.delete('/api/employees/:id', async (req, res) => {
  try {
    employees = employees.filter(emp => emp._id !== req.params.id);
    res.status(200).json({ message: 'Employee deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

// UPDATE an employee (PUT)
app.put('/api/employees/:id', async (req, res) => {
  try {
    employees = employees.map(emp => emp._id === req.params.id ? { ...emp, ...req.body } : emp);
    const updatedEmployee = employees.find(emp => emp._id === req.params.id);
    res.status(200).json(updatedEmployee);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));