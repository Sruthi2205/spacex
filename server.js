const cors = require("cors");
const express = require("express");
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

require("dotenv").config();

const connectDB = require("./config/db");

const dns=require('dns');
dns.setServers(['8.8.8.8','1.1.1.1']);


connectDB();

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SpaceX is Running"
    });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/rockets", require("./routes/rocketRoutes"));
app.use("/api/launches", require("./routes/launchRoutes"));
app.use("/api/capsules", require("./routes/capsuleRoutes"));
app.use("/api/missions", require("./routes/missionRoutes"));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});


const startServer = async () => {
  try {


   const PORT = 5001

   app.listen(PORT, () => {
     console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();