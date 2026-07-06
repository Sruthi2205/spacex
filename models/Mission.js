const mongoose = require("mongoose");

const missionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    manufacturers: [
      {
        type: String,
      },
    ],
    wikipedia: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
  },
 
);

module.exports = mongoose.model("Mission", missionSchema);