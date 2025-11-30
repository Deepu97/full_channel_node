const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Teacher = sequelize.define('teacher', {
  firstname: { type: DataTypes.STRING(55)},
  lastname: { type: DataTypes.STRING(45) },
  city: { type: DataTypes.STRING(45) },
  email: { type: DataTypes.STRING(45) },
  contactnumber: { type: DataTypes.STRING(45)},
  pincode: { type: DataTypes.STRING(45) },
  create_by_id: { type: DataTypes.INTEGER },
  update_by_id: { type: DataTypes.INTEGER }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  freezeTableName: true // prevent Sequelize from pluralizing 'teacher'
});

module.exports = Teacher;
