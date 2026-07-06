const express = require("express");
const router = express.Router();

const {
  getRockets,
  getRocketById,
  createRocket,
  updateRocket,
  deleteRocket,
  searchRockets,
} = require("../controllers/rocketController");

// Public Routes
router.get("/", getRockets);
router.get("/search", searchRockets);
router.get("/:id", getRocketById);

// Protected Routes
router.post("/",  createRocket);
router.put("/:id", updateRocket);
router.delete("/:id", deleteRocket);

module.exports = router;