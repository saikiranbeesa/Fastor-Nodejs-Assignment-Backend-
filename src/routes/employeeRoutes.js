const express = require('express');
const router = express.Router();
const {
  registerEmployee,
  loginEmployee
} = require('../controllers/employeeController');

// Public routes
router.post('/register', registerEmployee);
router.post('/login', loginEmployee);

module.exports = router;