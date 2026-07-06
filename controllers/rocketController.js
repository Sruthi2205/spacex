const Rocket = require("../models/Rocket");

// Get All Rockets (with search, filtering & pagination)
const getRockets = async (req, res) => {
  try {
    const {
      name,
      company,
      country,
      active,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    if (company) {
      filter.company = { $regex: company, $options: "i" };
    }

    if (country) {
      filter.country = { $regex: country, $options: "i" };
    }

    if (active !== undefined) {
      filter.active = active === "true";
    }

    const rockets = await Rocket.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Rocket.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: rockets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search Rockets by Name
const searchRockets = async (req, res) => {
  try {
    const { name } = req.query;

    const rockets = await Rocket.find({
      name: { $regex: name || "", $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: rockets.length,
      data: rockets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Rocket By ID
const getRocketById = async (req, res) => {
  try {
    const rocket = await Rocket.findById(req.params.id);

    if (!rocket) {
      return res.status(404).json({
        success: false,
        message: "Rocket not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rocket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Rocket
const createRocket = async (req, res) => {
  try {
    const rocket = await Rocket.create(req.body);

    res.status(201).json({
      success: true,
      data: rocket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Rocket
const updateRocket = async (req, res) => {
  try {
    const rocket = await Rocket.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!rocket) {
      return res.status(404).json({
        success: false,
        message: "Rocket not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rocket,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Rocket
const deleteRocket = async (req, res) => {
  try {
    const rocket = await Rocket.findByIdAndDelete(req.params.id);

    if (!rocket) {
      return res.status(404).json({
        success: false,
        message: "Rocket not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Rocket deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getRockets,
  searchRockets,
  getRocketById,
  createRocket,
  updateRocket,
  deleteRocket,
};