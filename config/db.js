const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected Successfully");
  } catch (error) {
    console.error(" Connection Failed");
  }
};

module.exports = connectDB;