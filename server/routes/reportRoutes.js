
const express = require("express");

const router = express.Router();

// Import report controller functions
const {
  createReport,
  getMyReports,
  getAllReports,
  updateMyReport,
  updateReportStatus,
  deleteReport,
} = require("../controllers/reportController");

// Import authentication and authorization middleware
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Citizen: Create a new garbage report
router.post("/", protect, authorizeRoles("citizen"), createReport);

// Citizen: View their own reports
router.get("/my-reports", protect, authorizeRoles("citizen"), getMyReports);

// Admin: View all garbage reports
router.get("/", protect, authorizeRoles("admin"), getAllReports);

// Citizen: Edit their own report
router.put("/my-reports/:id", protect, authorizeRoles("citizen"), updateMyReport);

// Admin: Update report status
router.put("/:id/status", protect, authorizeRoles("admin"), updateReportStatus);

// Citizen or Admin: Delete a report
router.delete("/:id", protect, authorizeRoles("citizen", "admin"), deleteReport);

module.exports = router;
