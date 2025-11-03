const sequelize = require('../config/database');
const { Sequelize } = require('sequelize');

const db = {
  sequelize,
  Sequelize,
};

// Import models
db.Employee = require('./employee')(sequelize, Sequelize);
db.Enquiry = require('./enquiry')(sequelize, Sequelize);

// Define associations
db.Employee.hasMany(db.Enquiry, {
  foreignKey: 'counselorId',
  as: 'claimedEnquiries'
});

db.Enquiry.belongsTo(db.Employee, {
  foreignKey: 'counselorId',
  as: 'counselor'
});

module.exports = db;