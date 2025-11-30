const fs = require('fs');
const path = require('path');

function filterWithViewJson(table, dataArray) {
  const viewPath = path.join(__dirname, `../vconfig/${table}/view.json`);

  if (!fs.existsSync(viewPath)) return dataArray;

  const viewConfig = JSON.parse(fs.readFileSync(viewPath, 'utf-8'));
  const allowedFields = viewConfig.columns.map(col => col.dataIndex);

  return dataArray.map(item => {
    const filtered = {};
    allowedFields.forEach(field => {
      if (item !== null && field in item) filtered[field] = item[field];
    });
    return filtered;
  });
}

module.exports = filterWithViewJson;
