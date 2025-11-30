
const Permission = require("../models/permissionModel");
const BaseResponse = require("../utils/BaseResponse");

// Role-based authorization middleware
const authorize = (module, action) => {
  return async (req, res, next) => {
    try {
      const role = req.user?.role;
      const requiredPermission = `${module}.${action}`;

      const hasPermission = await Permission.findOne({
        where: { role, permission: requiredPermission }
      });

      if (hasPermission) {
        return next();
      } else {
        return res.status(403).json(new BaseResponse(false, 'NOT_AUTHORIZED'));
      }
    } catch (err) {
      return res.status(500).json(new BaseResponse(false, 'AUTHORIZATION_ERROR', {}, err.message));
    }
  };
};

module.exports = {
  authorize
};

