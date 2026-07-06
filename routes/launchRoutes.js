const express = require("express");
const router = express.Router();

const {
  getLaunches,
  getLaunchById,
  createLaunch,
  updateLaunch,
  deleteLaunch,
} = require("../controllers/launchController");

const authMiddleware = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getLaunches);
router.get("/:id", getLaunchById);

// Protected Routes
router.post("/", createLaunch);
router.put("/:id", updateLaunch);
router.delete("/:id", deleteLaunch);

module.exports = router;