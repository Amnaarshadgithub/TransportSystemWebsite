const { body, param } = require("express-validator");

exports.createRouteRules = [
  body("routeName").trim().isLength({ min: 2 }).withMessage("routeName is required"),
  body("startPoint").trim().notEmpty().withMessage("startPoint is required"),
  body("endPoint").trim().notEmpty().withMessage("endPoint is required"),
  body("vehicleId").isInt({ gt: 0 }).withMessage("vehicleId must be a valid integer id"),
];

exports.updateRouteRules = [
  param("id").isInt({ gt: 0 }).withMessage("Invalid route id"),
  body("routeName").optional().trim().isLength({ min: 2 }).withMessage("routeName too short"),
  body("startPoint").optional().trim().notEmpty().withMessage("startPoint cannot be empty"),
  body("endPoint").optional().trim().notEmpty().withMessage("endPoint cannot be empty"),
  body("vehicleId").optional().isInt({ gt: 0 }).withMessage("vehicleId must be a valid integer id"),
];
