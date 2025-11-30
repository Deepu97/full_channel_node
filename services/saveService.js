
// services/dynamicEntityService.js
const db = require('../models');

const getModel = (tableName) => {
  return db[tableName.toLowerCase()];
};

const save = async (tableName, data) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const created = await model.create(data);
    return { success: true, data: created };
  }
   catch (err) {
    return { success: false, message: `Failed to save: ${err.message}` };
  }
};

const saveAll = async (tableName, dataList) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const created = await model.bulkCreate(dataList);
    return { success: true, data: created };
  } catch (err) {
    return { success: false, message: `Failed to saveAll: ${err.message}` };
  }
};

const update = async (tableName, id, data) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const [affected] = await model.update(data, { where: { id } });
    if (affected === 0) return { success: false, message: 'No record updated' };

    const updated = await model.findByPk(id);
    return { success: true, data: updated };
  } catch (err) {
    return { success: false, message: `Failed to update: ${err.message}` };
  }
};

const updateStatus = async (tableName, id, status, updatedById) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const [affected] = await model.update(
      { status, update_by_id: updatedById },
      { where: { id } }
    );
    if (affected === 0) return { success: false, message: 'No record updated' };

    const updated = await model.findByPk(id);
    return { success: true, data: updated };
  } catch (err) {
    return { success: false, message: `Failed to update status: ${err.message}` };
  }
};

const remove = async (tableName, id) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const deleted = await model.destroy({ where: { id } });
    return deleted
      ? { success: true, data: { id } }
      : { success: false, message: `No record found with id ${id}` }; // <-- fix this
  } catch (err) {
    return { success: false, message: `Failed to delete: ${err.message}` };
  }
};


const getById = async (tableName, id) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const result = await model.findByPk(id);
    return { success: true, data: result };
  } catch (err) {
    return { success: false, message: `Failed to fetch by ID: ${err.message}` };
  }
};

const getAll = async (tableName) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const results = await model.findAll();
    return { success: true, data: results };
  } catch (err) {
    return { success: false, message: `Failed to fetch all: ${err.message}` };
  }
};

const filter = async (tableName, filters) => {
  const model = getModel(tableName);
  if (!model) return { success: false, message: `Model '${tableName}' not found` };

  try {
    const results = await model.findAll({ where: filters });
    return { success: true, data: results };
  } catch (err) {
    return { success: false, message: `Failed to filter: ${err.message}` };
  }
};

const getIsUnique = async (tableName, uniqueObj) => {
  const model = getModel(tableName);
  if (!model) return false;

  try {
    const record = await model.findOne({ where: uniqueObj });
    return !record;
  } catch (err) {
    console.error('Error checking uniqueness:', err.message);
    return false;
  }
};

module.exports = {
  save,
  saveAll,
  update,
  updateStatus,
  delete: remove,
  getById,
  getAll,
  filter,
  getIsUnique
};
