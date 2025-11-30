// const inputJson = require('./input.json'); // adjust path as per your project structure

const isNum = (s) => {
    return !isNaN(parseFloat(s)) && isFinite(s);
  };
  
  const isInt = (s) => {
    return /^\d+$/.test(s);
  };
  
  const validateCharacters = (s, invalidChars) => {
    if (!s || typeof s !== "string") return true;
    for (let c of s) {
      if (invalidChars.includes(c)) {
        return false;
      }
    }
    return !(s[0] === '.' || s[0] === "'");
  };
  
  const isAlphanum = (s) => {
    const invalidChars = "#'\"\\/!@$%^&*?.:~`()-_=+{}[]|<>,;";
    return validateCharacters(s, invalidChars);
  };
  
  const isDescription = (s) => {
    const invalidChars = '\'"\\!$%^&*:~`()={}[]|<>;';
    return validateCharacters(s, invalidChars);
  };
  
  const isName = (s) => {
    const invalidChars = '#"\\!@$%^&*?:~`()_+=[]{|}<>;1234567890';
    return validateCharacters(s, invalidChars);
  };
  
  const isSpecialCharacter = (s) => {
    const invalidChars = ' "#\\!@$%^&*?:~`+={}[]|<>;';
    return validateCharacters(s, invalidChars);
  };
  
  const isCompanyName = (s) => {
    const invalidChars = '#"!@$%^&*?:~`_+=[]{|}<>;\'';
    return validateCharacters(s, invalidChars);
  };
  
  const isPropertyName = (s) => {
    const invalidChars = '#\\!@$%^*?:~`_+=[]{|}<>'
    return validateCharacters(s, invalidChars);
  };
  
  const isNumText = (s) => {
    const invalidChars = '\'"\\!@$%^&*?:~`()_+=[]{|}<>'
    return validateCharacters(s, invalidChars);
  };
  
  const isUsername = (s) => {
    const invalidChars = '#\'"\\/ !$%^&*@';
    return validateCharacters(s, invalidChars);
  };
  
  const isAddress = (s) => {
    const invalidChars = '\\!@$%^*?~`_+=[]{|}<>'
    return validateCharacters(s, invalidChars);
  };
  
  const isCompanyUrl = (url) => {
    if (!url.startsWith("http")) {
      url = "http://" + url;
    }
    const regex = /^(((ht|f)tps?):\/\/)([0-9a-zA-Z\-]+\.)+[a-zA-Z]{2,6}(:[0-9]+)?(\/\S*)?$/;
    return regex.test(url);
  };
  
  const isEmail = (email) => {
    const regex = /^[-_.a-z0-9]+@(([-_a-z0-9]+\.)+[a-z]{2,6}|(\d{1,3}\.){3}\d{1,3})$/i;
    return regex.test(email);
  };
  
  const trim = (s) => {
    if (typeof s !== "string") return s;
    return s.trim().replace(/\s+/g, ' ');
  };
  
  const checkEmail = (email) => {
    email = trim(email);
    return email.length >= 8 && email.length <= 50 && isEmail(email);
  };
  
  const validateMobileNumber = (number) => {
    return /^[0-9]{10}$/.test(number);
  };
  
  const checkMinLength = (value, minLen) => {
    return value.length >= minLen;
  };
  
  const checkMaxLength = (value, maxLen) => {
    return value.length <= maxLen;
  };
  
  const checkMinValue = (value, minVal) => {
    try {
      return parseInt(value) >= parseInt(minVal);
    } catch {
      return false;
    }
  };
  
  const checkMaxValue = (value, maxVal) => {
    try {
      return parseInt(value) <= parseInt(maxVal);
    } catch {
      return false;
    }
  };
  
  const checkValueType = (value, type) => {
    switch (type) {
      case "Email": return checkEmail(value);
      case "Mobile": return validateMobileNumber(value);
      case "Interger": return isInt(value);
      case "Number": return isNum(value);
      case "AlphaNum": return isAlphanum(value);
      case "Name": return isName(value);
      case "SpecialCharacter": return isSpecialCharacter(value);
      case "CompanyName": return isCompanyName(value);
      case "Description": return isDescription(value);
      case "PropertyName": return isPropertyName(value);
      case "NumText": return isNumText(value);
      case "UserName": return isUsername(value);
      case "Address": return isAddress(value);
      case "Url": return isCompanyUrl(value);
      default: return true;
    }
  };
  
  module.exports = {
    isNum,
    isInt,
    isAlphanum,
    isDescription,
    isName,
    isSpecialCharacter,
    isCompanyName,
    isPropertyName,
    isNumText,
    isUsername,
    isAddress,
    isCompanyUrl,
    isEmail,
    trim,
    checkEmail,
    validateMobileNumber,
    checkMinLength,
    checkMaxLength,
    checkMinValue,
    checkMaxValue,
    checkValueType
  };
  

