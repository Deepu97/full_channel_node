function validateAgainstDbJson(dbJson, data) {
    const errors = [];
  
    const typeMap = {
      int: 'integer',
      bigint: 'integer',
      tinyint: 'integer',
      varchar: 'string',
      text: 'string',
      date: 'string',
      timestamp: 'string'
    };
  
    dbJson.columns.forEach(column => {
      const key = column.name;
      if (!key) return;
  
      const value = data[key];
      const required = column.IS_NULLABLE === "NO";
      const expectedType = typeMap[column.DATA_TYPE.toLowerCase()] || "string";
  
      // Required check
      if (required && (value === undefined || value === null || value === '')) {
        errors.push(`${key} is required`);
        return;
      }
  
      // Skip type check if value is undefined/null for optional fields
      if (value === undefined || value === null) return;
  
      // Type check
      const actualType = typeof value;
      if (
        (expectedType === "integer" && !Number.isInteger(value)) ||
        (expectedType === "string" && typeof value !== "string")
      ) {
        errors.push(`${key} should be of type ${expectedType}`);
      }
  
      // Length check
      if (
        expectedType === "string" &&
        column.CHARACTER_MAXIMUM_LENGTH &&
        value.length > column.CHARACTER_MAXIMUM_LENGTH
      ) {
        errors.push(`${key} should not exceed ${column.CHARACTER_MAXIMUM_LENGTH} characters`);
      }
    });
  
    return errors;
  }
  
  module.exports = validateAgainstDbJson;
  