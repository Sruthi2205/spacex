const Launch = require("../models/Launch");

// Get All Launches (with filtering & pagination)
const getLaunches = async (req, res) => {
  try {
    const { rocketName, missionName, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (rocketName) {
      filter.rocketName = { $regex: rocketName, $options: "i" };
    }

    if (missionName) {
      filter.missionName = { $regex: missionName, $options: "i" };
    }

    const launches = await Launch.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Launch.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: launches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Launch By ID
const getLaunchById = async (req, res) => {
  try {
    const launch = await Launch.findById(req.params.id);

    if (!launch) {
      return res.status(404).json({
        success: false,
        message: "Launch not found",
      });
    }

    res.status(200).json({
      success: true,
      data: launch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Launch
const createLaunch = async (req, res) => {
  try {
    const launch = await Launch.create(req.body);

    res.status(201).json({
      success: true,
      data: launch,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Launch
const updateLaunch = async (req, res) => {
  try {
    const launch = await Launch.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!launch) {
      return res.status(404).json({
        success: false,
        message: "Launch not found",
      });
    }

    res.status(200).json({
      success: true,
      data: launch,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Launch
const deleteLaunch = async (req, res) => {
  try {
    const launch = await Launch.findByIdAndDelete(req.params.id);

    if (!launch) {
      return res.status(404).json({
        success: false,
        message: "Launch not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Launch deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getLaunches,
  getLaunchById,
  createLaunch,
  updateLaunch,
  deleteLaunch,
};