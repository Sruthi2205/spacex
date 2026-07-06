const express = require("express");
const router = express.Router();

const {
  getCapsules,
  getCapsuleById,
  createCapsule,
  updateCapsule,
  deleteCapsule,
} = require("../controllers/capsuleController");

const authMiddleware = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getCapsules);
router.get("/:id", getCapsuleById);

// Protected Routes
router.post("/", createCapsule);
router.put("/:id", updateCapsule);
router.delete("/:id", deleteCapsule);

module.exports = router;