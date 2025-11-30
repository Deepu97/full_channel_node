
const sequelize = require("../config/db");
const { QueryTypes } = require("sequelize");

// This function checks if the user's role has permission for the given module + action
const isAuthorized = async (module, action, headers) => {
  const permissionKey = `${module}.${action}`;
  const role = headers['role']; 

  if (!role) return false;

  try {
    const results = await sequelize.query(
      "SELECT * FROM permission WHERE role = ? AND permission = ?",
      {
        replacements: [role, permissionKey],
        type: QueryTypes.SELECT,
      }
    );

    return results.length > 0;
  } catch (err) {
    console.error("Authorization error:", err);
    return false;
  }
};

module.exports = {
  isAuthorized,
  // export other utils if any
};
