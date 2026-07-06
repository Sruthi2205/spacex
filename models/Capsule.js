const mongoose = require("mongoose");

const capsuleSchema = new mongoose.Schema(
  {
    serial: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "retired", "destroyed", "unknown"],
      default: "unknown",
    },
    originalLaunch: {
      type: Date,
      default: null,
    },
    landings: {
      type: Number,
      default: 0,
    },
    details: {
      type: String,
      default: "",
    },
  },
);

module.exports = mongoose.model("Capsule", capsuleSchema);