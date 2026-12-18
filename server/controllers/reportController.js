
const mongoose = require("mongoose");
const Report = require("../models/Report");

// Create a new garbage report
const createReport = async (req, res) => {
  try {
    const { area, landmark, description, wasteType } = req.body;

    if (!area || !landmark || !description || !wasteType) {
      return res.status(400).json({
        message: "Please provide all required report details",
      });
    }

    const report = await Report.create({
      area,
      landmark,
      description,
      wasteType,
      reportedBy: req.user._id,
    });

    return res.status(201).json({
      message: "Garbage report submitted successfully",
      report,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create report",
      error: error.message,
    });
  }
};

// Get reports submitted by the logged-in citizen
const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({
      reportedBy: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your reports retrieved successfully",
      count: reports.length,
      reports,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve your reports",
      error: error.message,
    });
  }
};

// Get all reports (admin only)
const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "All reports retrieved successfully",
      count: reports.length,
      reports,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve reports",
      error: error.message,
    });
  }
};

// Update a citizen's own report while it is still Reported
const updateMyReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    if (report.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can only update your own reports",
      });
    }

    if (report.status !== "Reported") {
      return res.status(403).json({
        message: "Only reports with Reported status can be edited",
      });
    }

    const allowedFields = [
      "area",
      "landmark",
      "description",
      "wasteType",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        report[field] = req.body[field];
      }
    });

    await report.save();

    return res.status(200).json({
      message: "Report updated successfully",
      report,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update report",
      error: error.message,
    });
  }
};

// Admin updates report status
const updateReportStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    const allowedStatuses = [
      "Reported",
      "In Progress",
      "Collected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid report status",
      });
    }

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    report.status = status;
    await report.save();

    return res.status(200).json({
      message: "Report status updated successfully",
      report,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update report status",
      error: error.message,
    });
  }
};

// Delete report
const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid report ID",
      });
    }

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    // Citizens can delete only their own reports
    // while the status is still Reported.
    if (req.user.role === "citizen") {
      if (report.reportedBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You can only delete your own reports",
        });
      }

      if (report.status !== "Reported") {
        return res.status(403).json({
          message: "Only reports with Reported status can be deleted",
        });
      }
    }

    await report.deleteOne();

    return res.status(200).json({
      message: "Report deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete report",
      error: error.message,
    });
  }
};

module.exports = {
  createReport,
  getMyReports,
  getAllReports,
  updateMyReport,
  updateReportStatus,
  deleteReport,
};
