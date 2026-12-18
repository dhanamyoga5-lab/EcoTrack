
import {
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

import AuthContext from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";
import API from "../services/api";

function AdminDashboard() {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);

  const [selectedStatus, setSelectedStatus] = useState("");
  const [updatingReportId, setUpdatingReportId] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState("");

  const [deletingReportId, setDeletingReportId] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/reports", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const reportData = Array.isArray(response.data)
          ? response.data
          : response.data.reports || [];

        setReports(reportData);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load waste reports."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchReports();
  }, [token]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch = [
        report.area,
        report.landmark,
        report.wasteType,
        report.description,
        report.reportedBy?.name,
        report.reportedBy?.email,
      ].some((value) =>
        String(value || "").toLowerCase().includes(search)
      );

      const matchesStatus =
        statusFilter === "All" ||
        report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reports, searchTerm, statusFilter]);

  const totalReports = reports.length;

  const reportedCount = reports.filter(
    (report) => report.status === "Reported"
  ).length;

  const inProgressCount = reports.filter(
    (report) => report.status === "In Progress"
  ).length;

  const collectedCount = reports.filter(
    (report) => report.status === "Collected"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN");
  };

  const openReportDetails = (report) => {
    setSelectedReport(report);
    setSelectedStatus(report.status);
    setStatusMessage("");
    setStatusError("");
    setDeleteMessage("");
    setDeleteError("");
  };

  const handleStatusUpdate = async () => {
    if (!selectedReport || !selectedStatus) return;

    if (selectedStatus === selectedReport.status) {
      setStatusError("Please select a different status.");
      setStatusMessage("");
      return;
    }

    try {
      setUpdatingReportId(selectedReport._id);
      setStatusError("");
      setStatusMessage("");

      await API.put(
        `/reports/${selectedReport._id}/status`,
        { status: selectedStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedReport = {
        ...selectedReport,
        status: selectedStatus,
        updatedAt: new Date().toISOString(),
      };

      setReports((previousReports) =>
        previousReports.map((report) =>
          report._id === selectedReport._id
            ? updatedReport
            : report
        )
      );

      setSelectedReport(updatedReport);
      setStatusMessage(
        `Report status successfully updated to "${selectedStatus}".`
      );
    } catch (err) {
      setStatusError(
        err.response?.data?.message ||
          "Unable to update the report status. Please try again."
      );
    } finally {
      setUpdatingReportId(null);
    }
  };

  const handleDeleteReport = async (report) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete this ${report.wasteType || "waste"} report?`
    );

    if (!confirmed) return;

    try {
      setDeletingReportId(report._id);
      setDeleteError("");
      setDeleteMessage("");

      await API.delete(`/reports/${report._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports((previousReports) =>
        previousReports.filter(
          (item) => item._id !== report._id
        )
      );

      if (selectedReport?._id === report._id) {
        setSelectedReport(null);
      }

      setDeleteMessage("Report deleted successfully.");
    } catch (err) {
      setDeleteError(
        err.response?.data?.message ||
          "Unable to delete this report. Please try again."
      );
    } finally {
      setDeletingReportId(null);
    }
  };

  return (
    <MainLayout>
      <div className="admin-dashboard">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-brand">
            <h2>🌿 BinBridge</h2>
            <p>Admin Panel</p>
          </div>

          <nav className="admin-sidebar-nav">
            <a href="#overview" className="active">
              <span>📊</span> Dashboard
            </a>
            <a href="#reports">
              <span>📋</span> All Reports
            </a>
            <a href="#users">
              <span>👥</span> Citizens
            </a>
            <a href="#settings">
              <span>⚙️</span> Settings
            </a>
          </nav>

          <button
            className="admin-sidebar-logout"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </aside>

        <main className="admin-main">
          <header className="admin-topbar">
            <div>
              <h2>Admin Dashboard</h2>
              <p>Smart Waste Management System</p>
            </div>

            <div className="admin-profile">
              <span>👤</span>
              <div>
                <strong>{user?.name || "Administrator"}</strong>
                <small>Administrator</small>
              </div>
            </div>
          </header>

          <section className="admin-welcome" id="overview">
            <div>
              <span className="admin-welcome-label">
                ADMIN CONTROL PANEL
              </span>
              <h1>Welcome, {user?.name || "Admin"}!</h1>
              <p>
                Manage waste reports and help build
                cleaner communities with BinBridge.
              </p>
            </div>
            <div className="admin-welcome-icon">🏙️</div>
          </section>

          <section className="admin-summary-section">
            <div className="admin-section-heading">
              <h2>Waste Management Overview</h2>
              <p>Monitor all citizen waste reports.</p>
            </div>

            {loading ? (
              <p className="admin-loading">
                Loading report statistics...
              </p>
            ) : error ? (
              <p className="admin-error">{error}</p>
            ) : (
              <div className="admin-summary-grid">
                <div className="admin-summary-card total">
                  <div className="admin-summary-icon">📋</div>
                  <h3>Total Reports</h3>
                  <strong>{totalReports}</strong>
                  <p>All citizen reports</p>
                </div>

                <div className="admin-summary-card reported">
                  <div className="admin-summary-icon">📨</div>
                  <h3>Reported</h3>
                  <strong>{reportedCount}</strong>
                  <p>New reports submitted</p>
                </div>

                <div className="admin-summary-card progress">
                  <div className="admin-summary-icon">🚛</div>
                  <h3>In Progress</h3>
                  <strong>{inProgressCount}</strong>
                  <p>Reports being processed</p>
                </div>

                <div className="admin-summary-card collected">
                  <div className="admin-summary-icon">♻️</div>
                  <h3>Collected</h3>
                  <strong>{collectedCount}</strong>
                  <p>Successfully collected</p>
                </div>
              </div>
            )}
          </section>

          <section className="admin-reports-section" id="reports">
            <div className="admin-section-heading">
              <h2>All Citizen Reports</h2>
              <p>Search and view reports submitted by citizens.</p>
            </div>

            {deleteMessage && (
              <p className="admin-delete-success">
                ✓ {deleteMessage}
              </p>
            )}

            {deleteError && (
              <p className="admin-delete-error">
                {deleteError}
              </p>
            )}

            <div className="admin-report-filters">
              <input
                type="text"
                placeholder="Search area, landmark, waste type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Reported">Reported</option>
                <option value="In Progress">In Progress</option>
                <option value="Collected">Collected</option>
              </select>
            </div>

            {!loading && !error && (
              <p className="admin-results-count">
                Showing {filteredReports.length} of {reports.length} reports
              </p>
            )}

            {loading ? (
              <p className="admin-loading">Loading reports...</p>
            ) : error ? (
              <p className="admin-error">{error}</p>
            ) : filteredReports.length === 0 ? (
              <div className="admin-empty-reports">
                No matching reports found.
              </div>
            ) : (
              <div className="admin-reports-grid">
                {filteredReports.map((report) => (
                  <article
                    className="admin-report-card"
                    key={report._id}
                  >
                    <div className="admin-report-header">
                      <h3>{report.wasteType}</h3>
                      <span
                        className={`admin-report-status ${
                          report.status === "Reported"
                            ? "status-reported"
                            : report.status === "In Progress"
                            ? "status-progress"
                            : "status-collected"
                        }`}
                      >
                        {report.status}
                      </span>
                    </div>

                    <div className="admin-report-details">
                      <p>
                        <strong>Area:</strong>{" "}
                        {report.area || "Not provided"}
                      </p>
                      <p>
                        <strong>Landmark:</strong>{" "}
                        {report.landmark || "Not provided"}
                      </p>
                      <p>
                        <strong>Description:</strong>{" "}
                        {report.description || "Not provided"}
                      </p>
                      <p>
                        <strong>Citizen:</strong>{" "}
                        {report.reportedBy?.name ||
                          report.reportedBy?.email ||
                          "Citizen"}
                      </p>
                      <p>
                        <strong>Reported Date:</strong>{" "}
                        {formatDate(report.createdAt)}
                      </p>
                    </div>

                    <div className="admin-report-actions">
                      <button
                        className="admin-view-details-btn"
                        onClick={() => openReportDetails(report)}
                      >
                        View Full Details →
                      </button>

                      <button
                        className="admin-delete-report-btn"
                        onClick={() => handleDeleteReport(report)}
                        disabled={deletingReportId === report._id}
                      >
                        {deletingReportId === report._id
                          ? "Deleting..."
                          : "🗑 Delete Report"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {selectedReport && (
            <div
              className="admin-modal-overlay"
              onClick={() => setSelectedReport(null)}
            >
              <div
                className="admin-details-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="report-details-title"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-modal-header">
                  <div>
                    <span>BINBRIDGE REPORT</span>
                    <h2 id="report-details-title">
                      Report Details
                    </h2>
                  </div>

                  <button
                    className="admin-modal-close"
                    onClick={() => setSelectedReport(null)}
                    aria-label="Close report details"
                  >
                    ×
                  </button>
                </div>

                <div className="admin-modal-body">
                  <div className="admin-modal-status">
                    <span>Current Status</span>
                    <strong>{selectedReport.status}</strong>
                  </div>

                  <h3>Waste Information</h3>

                  <div className="admin-detail-row">
                    <span>Waste Type</span>
                    <strong>
                      {selectedReport.wasteType || "Not provided"}
                    </strong>
                  </div>

                  <div className="admin-detail-row">
                    <span>Area</span>
                    <strong>
                      {selectedReport.area || "Not provided"}
                    </strong>
                  </div>

                  <div className="admin-detail-row">
                    <span>Landmark</span>
                    <strong>
                      {selectedReport.landmark || "Not provided"}
                    </strong>
                  </div>

                  <div className="admin-detail-description">
                    <span>Description</span>
                    <p>
                      {selectedReport.description || "Not provided"}
                    </p>
                  </div>

                  <h3>Citizen Information</h3>

                  <div className="admin-detail-row">
                    <span>Citizen Name</span>
                    <strong>
                      {selectedReport.reportedBy?.name || "Not available"}
                    </strong>
                  </div>

                  <div className="admin-detail-row">
                    <span>Email</span>
                    <strong>
                      {selectedReport.reportedBy?.email || "Not available"}
                    </strong>
                  </div>

                  <h3>Report Information</h3>

                  <div className="admin-detail-row">
                    <span>Report ID</span>
                    <strong>{selectedReport._id}</strong>
                  </div>

                  <div className="admin-detail-row">
                    <span>Submitted On</span>
                    <strong>
                      {formatDate(selectedReport.createdAt)}
                    </strong>
                  </div>

                  <div className="admin-detail-row">
                    <span>Last Updated</span>
                    <strong>
                      {formatDate(selectedReport.updatedAt)}
                    </strong>
                  </div>

                  <div className="admin-status-update">
                    <h3>Update Report Status</h3>
                    <p>
                      Change the progress status of this waste report.
                    </p>

                    <label htmlFor="report-status-select">
                      Select New Status
                    </label>

                    <select
                      id="report-status-select"
                      value={selectedStatus}
                      onChange={(e) => {
                        setSelectedStatus(e.target.value);
                        setStatusMessage("");
                        setStatusError("");
                      }}
                      disabled={updatingReportId === selectedReport._id}
                    >
                      <option value="Reported">Reported</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Collected">Collected</option>
                    </select>

                    <button
                      className="admin-update-status-btn"
                      onClick={handleStatusUpdate}
                      disabled={
                        updatingReportId === selectedReport._id ||
                        selectedStatus === selectedReport.status
                      }
                    >
                      {updatingReportId === selectedReport._id
                        ? "Updating..."
                        : "Update Status"}
                    </button>

                    {statusMessage && (
                      <p className="admin-status-success">
                        ✓ {statusMessage}
                      </p>
                    )}

                    {statusError && (
                      <p className="admin-status-error">
                        {statusError}
                      </p>
                    )}
                  </div>

                  <div className="admin-modal-delete">
                    <h3>Delete This Report</h3>
                    <p>
                      Deleting this report permanently removes it
                      from the system.
                    </p>

                    <button
                      className="admin-delete-report-btn"
                      onClick={() => handleDeleteReport(selectedReport)}
                      disabled={
                        deletingReportId === selectedReport._id
                      }
                    >
                      {deletingReportId === selectedReport._id
                        ? "Deleting..."
                        : "🗑 Delete This Report"}
                    </button>
                  </div>

                  {deleteError && (
                    <p className="admin-delete-error">
                      {deleteError}
                    </p>
                  )}
                </div>

                <div className="admin-modal-footer">
                  <button
                    onClick={() => setSelectedReport(null)}
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </MainLayout>
  );
}

export default AdminDashboard;
