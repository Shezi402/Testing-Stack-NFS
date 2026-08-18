const Application = require("../models/Application");

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.userId }).sort({ createdAt: -1 });
    return res.status(200).json(applications);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.userId });
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.status(200).json(application);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.createApplication = async (req, res) => {
  try {
    const { company, role, status, appliedDate, notes } = req.body;

    if (!company || !role) {
      return res.status(400).json({ message: "Company and role are required" });
    }

    const application = await Application.create({
      user: req.userId,
      company,
      role,
      status,
      appliedDate,
      notes,
    });

    return res.status(201).json(application);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.updateApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    return res.status(200).json(application);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    return res.status(200).json({ message: "Application deleted" });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Application not found" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
