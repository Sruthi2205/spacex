const Capsule = require("../models/Capsule");

const getCapsules = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    const capsules = await Capsule.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Capsule.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: capsules,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getCapsuleById = async (req, res) => {
  try {
    const capsule = await Capsule.findById(req.params.id);

    if (!capsule) {
      return res.status(404).json({
        success: false,
        message: "Capsule not found",
      });
    }

    res.status(200).json({
      success: true,
      data: capsule,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createCapsule = async (req, res) => {
  try {
    const capsule = await Capsule.create(req.body);

    res.status(201).json({
      success: true,
      data: capsule,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCapsule = async (req, res) => {
  try {
    const capsule = await Capsule.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!capsule) {
      return res.status(404).json({
        success: false,
        message: "Capsule not found",
      });
    }

    res.status(200).json({
      success: true,
      data: capsule,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteCapsule = async (req, res) => {
  try {
    const capsule = await Capsule.findByIdAndDelete(req.params.id);

    if (!capsule) {
      return res.status(404).json({
        success: false,
        message: "Capsule not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Capsule deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getCapsules,
  getCapsuleById,
  createCapsule,
  updateCapsule,
  deleteCapsule,
};