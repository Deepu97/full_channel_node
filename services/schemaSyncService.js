// // services/schemaSyncService.js

// const fs = require('fs');
// const path = require('path');
// const db = require('../config/db'); // assumes you use Sequelize or mysql2/promise

// const syncTableSchema = async (tableName) => {
//   try {
//     const schemaPath = path.join(__dirname, `../vconfig/${tableName}/db.json`);
//     const rawData = fs.readFileSync(schemaPath, 'utf-8');
//     const schema = JSON.parse(rawData);

//     const columns = schema.columns.map(col => {
//       const name = col.name;
//       const dataType = col.DATA_TYPE.toUpperCase();
//       const isNullable = col.IS_NULLABLE === 'YES' ? 'NULL' : 'NOT NULL';
//       const maxLength = col.CHARACTER_MAXIMUM_LENGTH
//         ? `(${col.CHARACTER_MAXIMUM_LENGTH})`
//         : '';
//       const defaultVal =
//         col.COLUMN_DEFAULT && col.COLUMN_DEFAULT.toLowerCase() !== 'null'
//           ? `DEFAULT '${col.COLUMN_DEFAULT}'`
//           : '';

//       return `\`${name}\` ${dataType}${maxLength} ${isNullable} ${defaultVal}`.trim();
//     });

//     const query = `CREATE TABLE IF NOT EXISTS \`${tableName}\` (
//       ${columns.join(',\n')}
//     );`;

//     console.log(`[SCHEMA SYNC] Executing:\n${query}`);

//     await db.query(query); // use db.execute or db.query depending on your lib
//     console.log(`[SCHEMA SYNC] Table '${tableName}' synced successfully`);
//   } catch (err) {
//     console.error(`[SCHEMA SYNC] Failed to sync table '${tableName}':`, err.message);
//   }
// };

// module.exports = { syncTableSchema };
