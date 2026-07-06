const mongoose = require("mongoose");

const rocketSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
  },
);

module.exports = mongoose.model("Rocket", rocketSchema);