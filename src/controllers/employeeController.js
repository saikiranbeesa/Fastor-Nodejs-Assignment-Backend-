const jwt = require('jsonwebtoken');
const { Employee } = require('../models');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '1h'
  });
};

// Register employee
const registerEmployee = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if employee exists
    const employeeExists = await Employee.findOne({ where: { email } });

    if (employeeExists) {
      return res.status(400).json({ message: 'Employee already exists' });
    }

    // Create employee
    const employee = await Employee.create({
      name,
      email,
      password
    });

    if (employee) {
      res.status(201).json({
        id: employee.id,
        name: employee.name,
        email: employee.email,
        token: generateToken(employee.id)
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Login employee
const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for employee
    const employee = await Employee.findOne({ where: { email } });

    if (employee && (await employee.comparePassword(password))) {
      res.status(200)
      res.json({
        message: 'Login successful',
        token: generateToken(employee.id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  registerEmployee,
  loginEmployee
};