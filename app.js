const express = require('express');
const app = express();
const cors=require('cors');
const sequelize = require('./config/db');
const routes = require('./routes/index');
app.use(cors());
// Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routes
app.use('/', routes);


// Connect to DB
sequelize.authenticate()
  .then(() => console.log('Database connected'))
  .catch(err => console.error('DB connection error:', err));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// -------------------POSTMAN BODY
// sign up
// {
//   "username": "testuser",
//   "password": "test123",
//   "role": "user"
// }
// login

// {
//     "username": "testuser",
//   "password": "test123"
// }
// ---save
// {
//   "firstname": "Kajal",
//   "lastname": "Yadav",
//   "city": "Mumbai",
//   "address": "123, Andheri West",
//   "email": "kajal@example.com",
//   "contactnumber": 9876543210,
//   "pincode": "400053"
// }

