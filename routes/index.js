const express = require("express");
const router = express.Router();
const saveRouter = require('./saveRouter');
const channelsController = require("../controllers/channelsController");
const authController = require("../controllers/authController");
const { authorize } = require("../middlewares/authMiddleware");

// Parse JSON bodies
router.use(express.json());

// ------------------ Auth Routes ------------------
router.post("/signup", authController.signup);
router.post("/login", authController.login);

// ------------------ Example Protected Test Route ------------------
router.get("/test-protected", authorize("channels", "view"), (req, res) => {
  res.json({ message: "You have access to view channels" });
});

// ------------------ Dynamic Table Mount ------------------
router.use('/api/:table', (req, res, next) => {
  req.table = req.params.table;
  next();
}, saveRouter);
console.log(" hii");

// ------------------ 404 Handler ------------------
router.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
  console.log("hello");
});

module.exports = router;
