const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));

app.get("/", (req, res) => res.json({ status: "ok", message: "Job Tracker API is live" }));

// 404 fallback
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

module.exports = app;
