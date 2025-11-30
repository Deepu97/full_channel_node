const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Student = sequelize.define('student', {
  firstname: { type: DataTypes.STRING },
  lastname: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
  contactnumber: { type: DataTypes.BIGINT },
  pincode: { type: DataTypes.STRING },
  // status: { type: DataTypes.STRING, defaultValue: 'active' },
  create_by_id: { type: DataTypes.INTEGER },
  update_by_id: { type: DataTypes.INTEGER }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  freezeTableName: true // to prevent pluralizing 'student'
});

module.exports = Student;
