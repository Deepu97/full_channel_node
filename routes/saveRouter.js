const express = require('express');
const router = express.Router({ mergeParams: true });
const saveService = require('../services/saveService');
const fs = require('fs');
const path = require('path');

const validateAgainstDbJson = require('../utils/convertDbJsonToAjv');
const filterWithViewJson = require('../utils/filterWithViewJson');

// Load DB schema from db.json
const loadDbSchema = (table) => {
  try {
    const schemaPath = path.join(__dirname, `../vconfig/${table}/db.json`);
    const schemaData = fs.readFileSync(schemaPath, 'utf-8');
    return JSON.parse(schemaData);
  } catch (err) {
    console.error(`Error loading db.json for "${table}":`, err.message);
    return null;
  }
};

// -------------------- Save --------------------
router.post('/save', async (req, res) => {
  const table = req.table;
 
  // const create={"created_by_id":1,"updated_by_id":1};
  const data = req.body;
 
  const dbSchema = loadDbSchema(table);
  if (!dbSchema) return res.status(500).json({ success: false, errors: ['Failed to load schema'] });

  const errors = validateAgainstDbJson(dbSchema, data);
  if (errors.length > 0) return res.status(400).json({ success: false, errors });

  const result = await saveService.save(table, data);
  res.status(result.success ? 200 : 500).json(result);
});

//-------------------- Save All --------------------
router.post('/saveAll', async (req, res) => {
  const table = req.table;
  const records = req.body;

  const dbSchema = loadDbSchema(table);
  if (!dbSchema) return res.status(500).json({ success: false, errors: ['Failed to load schema'] });

  for (const data of records) {
    const errors = validateAgainstDbJson(dbSchema, data);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }
  }

  const result = await saveService.saveAll(table, records);
  res.status(result.success ? 200 : 500).json(result);
});

// -------------------- Update --------------------
router.patch('/:id', async (req, res) => {
  const table = req.table;
  const id = req.params.id;
  const data = req.body;

  const dbSchema = loadDbSchema(table);
  if (!dbSchema) return res.status(500).json({ success: false, errors: ['Failed to load schema'] });

  const errors = validateAgainstDbJson(dbSchema, data);
  if (errors.length > 0) return res.status(400).json({ success: false, errors });

  const result = await saveService.update(table, id, data);
  res.status(result.success ? 200 : 500).json(result);
});

// -------------------- Delete --------------------
router.delete('/:id', async (req, res) => {
  const table = req.table || req.baseUrl.replace('/', '');
  const id = req.params.id;

  const result = await saveService.delete(table, id);
  if (!result) {
    return res.status(404).json({ success: false, message: `No record found with id ${id}` });
  }

  res.status(result.success ? 200 : 500).json(result);
});

// -------------------- Get by ID --------------------
router.get('/:id', async (req, res) => {
  const table = req.table;
  const id = req.params.id;

  const result = await saveService.getById(table, id);
  if (!result.success) return res.status(500).json(result);

  const filtered = filterWithViewJson(table, [result.data]);
  res.status(200).json({ ...result, data: filtered[0] });
});

// -------------------- Get All --------------------
router.get('/', async (req, res) => {
  const table = req.table;

  const result = await saveService.getAll(table);
  if (!result.success) return res.status(500).json(result);

  const filtered = filterWithViewJson(table, result.data);
  res.status(200).json({ ...result, data: filtered });
});

// -------------------- Filter --------------------
router.get('/filter', async (req, res) => {
  const table = req.table;
  const filters = req.body;

  const result = await saveService.filter(table, filters);
  if (!result.success) return res.status(500).json(result);

  const filtered = filterWithViewJson(table, result.data);
  res.status(200).json({ ...result, data: filtered });
});

// -------------------- Draft --------------------
router.post('/draft', async (req, res) => {
  const table = req.table || req.baseUrl.replace('/', '');
  const data = req.body;

  data.status = data.status || 'draft';

  const dbSchema = loadDbSchema(table);
  if (!dbSchema) return res.status(500).json({ success: false, errors: ['Failed to load schema'] });

  const errors = validateAgainstDbJson(dbSchema, data);
  if (errors.length > 0) return res.status(400).json({ success: false, errors });

  const result = await saveService.save(table, data);
  res.status(result.success ? 200 : 500).json(result);
});

module.exports = router;
