
const {
  checkValueType,
  checkMinLength,
  checkMaxLength,
  checkMinValue,
  checkMaxValue
} = require('./validateFromJson');

const path = require('path');
const fs = require('fs');

const validateRequestFromJson = (table, request) => {
  const filePath = path.join(__dirname, '..', 'vconfig', table, 'create.json');


  if (!fs.existsSync(filePath)) {
    return { error: true, messages: [`Schema not found for table '${table}'`] };
  }

  const inputJson = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const fields = inputJson.Parameter.fields;
  const messages = [];
  const uniqueChk = {};

  fields.forEach(field => {
    const key = field.field_id;
    if (!key) return;

    const label = field.field_label || key;
    const value = request[key];

    if (field.field_mandatory === 'yes' && (!value || value.toString().trim() === '')) {
      messages.push(`${label} is required`);
      return;
    }

    if (!value) return;

    if (field.field_value_type && !checkValueType(value, field.field_value_type)) {
      messages.push(`${label} is not a valid ${field.field_value_type}`);
    }

    if (field.field_minlength && !checkMinLength(value, parseInt(field.field_minlength))) {
      messages.push(`${label} should be at least ${field.field_minlength} characters`);
    }

    if (field.field_maxlength && !checkMaxLength(value, parseInt(field.field_maxlength))) {
      messages.push(`${label} should be at most ${field.field_maxlength} characters`);
    }

    if (field.field_minvalue && !checkMinValue(value, parseInt(field.field_minvalue))) {
      messages.push(`${label} should be >= ${field.field_minvalue}`);
    }

    if (field.field_maxvalue && !checkMaxValue(value, parseInt(field.field_maxvalue))) {
      messages.push(`${label} should be <= ${field.field_maxvalue}`);
    }

    if (field.field_unique === 'yes') {
      uniqueChk[key] = value;
    }
  });

  return {
    error: messages.length > 0,
    messages,
    uniqueChk
  };
};

module.exports = { validateRequestFromJson };
