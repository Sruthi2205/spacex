const mongoose = require("mongoose");

const launchSchema = new mongoose.Schema(
  {
    missionName: {
      type: String,
      required: true,
    },
    rocketName: {
      type: String,
      required: true,
    },
    launchDate: {
      type: Date,
      required: true,
    },
    launchSite: {
      type: String,
      default: "",
    },
    success: {
      type: Boolean,
      default: false,
    },
  },
);

module.exports = mongoose.model("Launch", launchSchema);