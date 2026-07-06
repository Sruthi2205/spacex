const Mission = require("../models/Mission");

// Get All Missions (with filtering & pagination)
const getMissions = async (req, res) => {
  try {
    const { name, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    const missions = await Mission.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Mission.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: missions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search Mission by Name
const searchMissions = async (req, res) => {
  try {
    const { name } = req.query;

    const missions = await Mission.find({
      name: { $regex: name || "", $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: missions.length,
      data: missions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Mission By ID
const getMissionById = async (req, res) => {
  try {
    const mission = await Mission.findById(req.params.id);

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found",
      });
    }

    res.status(200).json({
      success: true,
      data: mission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Mission
const createMission = async (req, res) => {
  try {
    const mission = await Mission.create(req.body);

    res.status(201).json({
      success: true,
      data: mission,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Mission
const updateMission = async (req, res) => {
  try {
    const mission = await Mission.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found",
      });
    }

    res.status(200).json({
      success: true,
      data: mission,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Mission
const deleteMission = async (req, res) => {
  try {
    const mission = await Mission.findByIdAndDelete(req.params.id);

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Mission deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getMissions,
  searchMissions,
  getMissionById,
  createMission,
  updateMission,
  deleteMission,
};