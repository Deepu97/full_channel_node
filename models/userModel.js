const { DataTypes } = require("sequelize");
const sequelize = require("../config/db"); 

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // Prevent duplicate usernames
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: "user", // If your actual MySQL table name is 'user'
  timestamps: false // Disable createdAt, updatedAt
});

module.exports = User;
