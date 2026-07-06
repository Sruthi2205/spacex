const express = require("express");
const router = express.Router();

const {
  getMissions,
  getMissionById,
  createMission,
  updateMission,
  deleteMission,
  searchMissions,
} = require("../controllers/missionController");



// Public Routes
router.get("/", getMissions);
router.get("/search", searchMissions);
router.get("/:id", getMissionById);

// Protected Routes
router.post("/",createMission);
router.put("/:id",updateMission);
router.delete("/:id",deleteMission);

module.exports = router;