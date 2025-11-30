const { Sequelize } = require('sequelize');
// user-dblibraray
// database name-users
// password-123456@!A
const sequelize = new Sequelize('users', 'root', 'admin1', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});
module.exports = sequelize;