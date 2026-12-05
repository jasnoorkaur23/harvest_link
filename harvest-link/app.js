const express = require("express");
const path = require("path");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const donationRoutes = require("./routes/donations");
const ngoRoutes = require("./routes/ngos");
const statsRoutes = require("./routes/stats");
const imageRoutes = require("./routes/images");

const app = express();

app.use(cors());
app.use(express.json());

// API
app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/ngos", ngoRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/images", imageRoutes);

// static files: uploaded food photos + the front end
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const clientDir = path.join(__dirname, "client", "dist"); // the built React app
app.use(express.static(clientDir));

// unknown API route
app.use("/api", function (req, res) {
    res.status(404).json({ message: "API route not found." });
});

// any other page address (/donor, /ngo ...) gets the React app, so refresh works
app.use(function (req, res, next) {
    if (req.method !== "GET") return next();
    res.sendFile(path.join(clientDir, "index.html"));
});

// last-resort error handler
app.use(function (err, req, res, next) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong on the server." });
});

module.exports = app;
