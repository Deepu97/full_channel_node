const { DataTypes } = require("sequelize");
const sequelize = require("../config/db"); // Adjust path if needed

const Permission = sequelize.define("Permission", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  permission: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: "permission", // Your actual MySQL table name
  timestamps: false,       // Disable createdAt, updatedAt
});

module.exports = Permission;
