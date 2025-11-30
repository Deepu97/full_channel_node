const express = require('express');
const tableRouter = express.Router();
const saveRouter = require('./saveRouter');

// Mount saveRouter for any :table route
tableRouter.use('/:table', (req, res, next) => {
  req.table = req.params.table;
  next();
}, saveRouter); 

module.exports = tableRouter;
