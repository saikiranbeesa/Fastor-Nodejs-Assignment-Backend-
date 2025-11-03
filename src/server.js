const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./models');
// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const employeeRoutes = require('./routes/employeeRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');

app.use('/api/employees', employeeRoutes);
app.use('/api/enquiries', enquiryRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'CRM API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;

// Sync database and start server
db.sequelize.sync({ force: true }) // This will create the tables
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error('Unable to sync database:', error);
  });