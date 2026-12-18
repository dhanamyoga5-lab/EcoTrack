
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthContext from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";

function CitizenDashboard() {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // New report form
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [wasteType, setWasteType] = useState("");
  const [description, setDescription] = useState("");

  // Reports
  const [reports, setReports] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Messages and loading
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Edit report
  const [editingReportId, setEditingReportId] = useState(null);
  const [editArea, setEditArea] = useState("");
  const [editLandmark, setEditLandmark] = useState("");
  const [editWasteType, setEditWasteType] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Fetch citizen reports
  const fetchReports = async () => {
    try {
      const response = await API.get("/reports/my-reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports(response.data.reports || response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your reports."
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchReports();
    } else {
      setFetching(false);
    }
  }, [token]);

  // Dashboard summary
  const summaryCards = [
    {
      icon: "📋",
      title: "Total Reports",
      count: reports.length,
      description: "Reports submitted by you",
    },
    {
      icon: "⏳",
      title: "In Progress",
      count: reports.filter(
        (report) => report.status === "In Progress"
      ).length,
      description: "Reports being processed",
    },
    {
      icon: "♻️",
      title: "Collected",
      count: reports.filter(
        (report) => report.status === "Collected"
      ).length,
      description: "Reports successfully collected",
    },
  ];

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Submit new report
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!token) {
      setError("Please log in again to submit a report.");
      return;
    }

    setLoading(true);

    try {
      await API.post(
        "/reports",
        {
          area: area.trim(),
          landmark: landmark.trim(),
          wasteType,
          description: description.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Waste report submitted successfully!");

      setArea("");
      setLandmark("");
      setWasteType("");
      setDescription("");

      await fetchReports();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit report. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Open edit form
  const handleEditClick = (report) => {
    setEditingReportId(report._id);
    setEditArea(report.area);
    setEditLandmark(report.landmark);
    setEditWasteType(report.wasteType);
    setEditDescription(report.description);

    setSuccess("");
    setError("");
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingReportId(null);
    setEditArea("");
    setEditLandmark("");
    setEditWasteType("");
    setEditDescription("");
  };

  // Update report
  const handleUpdateReport = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!editingReportId) return;

    setActionLoading(true);

    try {
      await API.put(
        `/reports/my-reports/${editingReportId}`,
        {
          area: editArea.trim(),
          landmark: editLandmark.trim(),
          wasteType: editWasteType,
          description: editDescription.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Waste report updated successfully!");

      handleCancelEdit();
      await fetchReports();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update report."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Delete report
  const handleDeleteReport = async (reportId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this waste report?"
    );

    if (!confirmed) return;

    setSuccess("");
    setError("");
    setActionLoading(true);

    try {
      await API.delete(`/reports/${reportId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess("Waste report deleted successfully!");

      if (editingReportId === reportId) {
        handleCancelEdit();
      }

      await fetchReports();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete report."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const statusOrder = [
    "Reported",
    "In Progress",
    "Collected",
  ];

  return (
    <MainLayout>
      <div className="citizen-dashboard">

        {/* Sidebar */}
        <aside className="citizen-sidebar">
          <div className="sidebar-brand">
            <h2>🌿 BinBridge</h2>
            <p>Citizen Portal</p>
          </div>

          <nav className="sidebar-nav">
            <a href="#overview" className="active">
              🏠 Dashboard
            </a>

            <a href="#submit-report">
              📝 Submit Waste Report
            </a>

            <a href="#my-reports">
              📋 My Reports
            </a>
          </nav>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>
        </aside>

        {/* Main Dashboard */}
        <main className="citizen-main">

          {/* Topbar */}
          <div className="citizen-topbar">
            <div>
              <h1>Citizen Dashboard</h1>
              <p>Manage your waste reports here.</p>
            </div>

            <div className="citizen-profile">
              <span>👤</span>
              <span>{user?.name || "Citizen"}</span>
            </div>
          </div>

          {/* Welcome Section */}
          <section
            className="citizen-welcome"
            id="overview"
          >
            <div>
              <h2>
                Welcome, {user?.name || "Citizen"}! 🌱
              </h2>

              <p>
                Together, let's build a cleaner and
                healthier community.
              </p>
            </div>

            <div className="welcome-illustration">
              ♻️
            </div>
          </section>

          {/* Summary Cards */}
          <section className="summary-section">
            <div className="section-heading">
              <h2>My Report Overview</h2>
              <p>Track your waste management activities.</p>
            </div>

            <div className="summary-grid">
              {summaryCards.map((card) => (
                <div
                  className="summary-card"
                  key={card.title}
                >
                  <div className="summary-card-icon">
                    {card.icon}
                  </div>

                  <div>
                    <h3>{card.title}</h3>

                    <p className="summary-count">
                      {card.count}
                    </p>

                    <p className="summary-description">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Submit Waste Report */}
          <section
            className="report-form-section"
            id="submit-report"
          >
            <div className="section-heading">
              <h2>Submit a Waste Report</h2>

              <p>
                Help keep your community clean by reporting
                waste collection issues.
              </p>
            </div>

            <form
              className="waste-report-form"
              onSubmit={handleSubmit}
            >
              <div className="report-form-group">
                <label htmlFor="area">Area</label>

                <input
                  id="area"
                  type="text"
                  placeholder="Enter the affected area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  required
                />
              </div>

              <div className="report-form-group">
                <label htmlFor="landmark">Landmark</label>

                <input
                  id="landmark"
                  type="text"
                  placeholder="Enter a nearby landmark"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  required
                />
              </div>

              <div className="report-form-group">
                <label htmlFor="wasteType">Waste Type</label>

                <select
                  id="wasteType"
                  value={wasteType}
                  onChange={(e) => setWasteType(e.target.value)}
                  required
                >
                  <option value="">Select waste type</option>
                  <option value="Household">Household</option>
                  <option value="Plastic">Plastic</option>
                  <option value="Construction">Construction</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="report-form-group">
                <label htmlFor="description">
                  Description
                </label>

                <textarea
                  id="description"
                  placeholder="Describe the waste issue..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="5"
                  required
                />
              </div>

              {error && (
                <p className="error-message">{error}</p>
              )}

              {success && (
                <p className="success-message">{success}</p>
              )}

              <button
                type="submit"
                className="report-submit-btn"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Report"}
              </button>
            </form>
          </section>

          {/* My Reports */}
          <section
            className="my-reports-section"
            id="my-reports"
          >
            <div className="section-heading">
              <h2>My Reports</h2>
              <p>View and manage your submitted reports.</p>
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            {success && (
              <p className="success-message">{success}</p>
            )}

            {fetching ? (
              <p>Loading your reports...</p>
            ) : reports.length === 0 ? (
              <div className="empty-reports">
                <span>📋</span>
                <h3>No Reports Yet</h3>
                <p>
                  Submit your first waste report to get started.
                </p>
              </div>
            ) : (
              <div className="my-reports-grid">
                {reports.map((report) => {
                  const currentIndex =
                    statusOrder.indexOf(report.status);

                  const canManage =
                    report.status === "Reported";

                  return (
                    <div
                      className="my-report-card"
                      key={report._id}
                    >
                      <div className="my-report-header">
                        <h3>{report.wasteType} Waste</h3>

                        <span
                          className={`report-status ${
                            report.status
                              ?.toLowerCase()
                              .replace(" ", "-")
                          }`}
                        >
                          {report.status}
                        </span>
                      </div>

                      <p>
                        <strong>Area:</strong> {report.area}
                      </p>

                      <p>
                        <strong>Landmark:</strong>{" "}
                        {report.landmark}
                      </p>

                      <p>
                        <strong>Description:</strong>{" "}
                        {report.description}
                      </p>

                      {/* Progress Tracker */}
                      <div className="report-progress">
                        {statusOrder.map((status, index) => (
                          <div
                            className={`progress-step ${
                              index <= currentIndex
                                ? "completed"
                                : ""
                            }`}
                            key={status}
                          >
                            <div className="progress-indicator">
                              <span className="progress-circle">
                                {index <= currentIndex
                                  ? "✓"
                                  : ""}
                              </span>

                              {index < 2 && (
                                <span
                                  className={`progress-line ${
                                    index < currentIndex
                                      ? "active"
                                      : ""
                                  }`}
                                />
                              )}
                            </div>

                            <span className="progress-label">
                              {status}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="report-date">
                        Submitted:{" "}
                        {new Date(
                          report.createdAt
                        ).toLocaleDateString()}
                      </p>

                      {/* Edit Form */}
                      {editingReportId === report._id && (
                        <form
                          className="edit-report-form"
                          onSubmit={handleUpdateReport}
                        >
                          <h4>Edit Waste Report</h4>

                          <div className="report-form-group">
                            <label>Area</label>
                            <input
                              type="text"
                              value={editArea}
                              onChange={(e) =>
                                setEditArea(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="report-form-group">
                            <label>Landmark</label>
                            <input
                              type="text"
                              value={editLandmark}
                              onChange={(e) =>
                                setEditLandmark(e.target.value)
                              }
                              required
                            />
                          </div>

                          <div className="report-form-group">
                            <label>Waste Type</label>
                            <select
                              value={editWasteType}
                              onChange={(e) =>
                                setEditWasteType(e.target.value)
                              }
                              required
                            >
                              <option value="Household">
                                Household
                              </option>
                              <option value="Plastic">
                                Plastic
                              </option>
                              <option value="Construction">
                                Construction
                              </option>
                              <option value="Other">
                                Other
                              </option>
                            </select>
                          </div>

                          <div className="report-form-group">
                            <label>Description</label>
                            <textarea
                              value={editDescription}
                              onChange={(e) =>
                                setEditDescription(e.target.value)
                              }
                              rows="4"
                              required
                            />
                          </div>

                          <div className="report-action-buttons">
                            <button
                              type="submit"
                              className="edit-save-btn"
                              disabled={actionLoading}
                            >
                              {actionLoading
                                ? "Saving..."
                                : "Save Changes"}
                            </button>

                            <button
                              type="button"
                              className="edit-cancel-btn"
                              onClick={handleCancelEdit}
                              disabled={actionLoading}
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}

                      {/* Edit and Delete Buttons */}
                      {canManage && (
                        <div className="report-action-buttons">
                          <button
                            type="button"
                            className="report-edit-btn"
                            onClick={() =>
                              handleEditClick(report)
                            }
                            disabled={actionLoading}
                          >
                            ✏️ Edit
                          </button>

                          <button
                            type="button"
                            className="report-delete-btn"
                            onClick={() =>
                              handleDeleteReport(report._id)
                            }
                            disabled={actionLoading}
                          >
                            🗑 Delete
                          </button>
                        </div>
                      )}

                      {!canManage && (
                        <p className="report-locked-message">
                          This report can no longer be edited
                          or deleted because processing has started.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

        </main>
      </div>
    </MainLayout>
  );
}

export default CitizenDashboard;
