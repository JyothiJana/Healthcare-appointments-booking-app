// server.js
const express = require("express");
const path = require("path");
const cors = require("cors");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");

const app = express();
app.use(cors());
app.use(express.json());

// Serve doctor images
app.use("/images", express.static(path.join(__dirname, "public/images")));


// SQLite database
const dbPath = path.join(__dirname, "doctorsData.db");
let db = null;

// Initialize DB connection and server
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    app.listen(3000, () => {
      console.log("Server running at http://localhost:3000/");
    });
  } catch (e) {
    console.error(`DB Error: ${e.message}`);
    process.exit(1);
  }
};

initializeDBAndServer();

// API: Get all doctors
app.get("/getDoctorsData", async (req, res) => {
  try {
    const getDoctorsQuery = `SELECT * FROM doctors`;
    const doctors = await db.all(getDoctorsQuery);
    res.status(200).json(doctors);
  } catch (error) {
    console.error("Error fetching doctors:", error.message);
    res.status(500).json({ error: "Failed to fetch doctors data" });
  }
});
