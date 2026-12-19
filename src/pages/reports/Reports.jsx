import { useState } from "react";
import { FaFilePdf, FaFileExcel, FaPrint, FaHistory } from "react-icons/fa";
import PageHeader from "../../components/layout/PageHeader";
import DeleteButton from "../../components/common/DeleteButton";
import RemovalLog from "../../components/tables/RemovalLog";
import { exportToPDF, exportToExcel, printReport } from "../../utils/exportUtils";

// Each report has its own column shape + sample rows. In a real build,
// swap MOCK_ROWS for data pulled from your API/shared data layer.
const REPORTS = [
  {
    title: "Members Report",
    detail: "Full list of registered riders and status.",
    columns: [
      { key: "name", label: "Name" },
      { key: "membershipNo", label: "Membership No" },
      { key: "union", label: "Union" },
      { key: "status", label: "Status" },
    ],
    rows: [
      { name: "Adeola Adebayo", membershipNo: "KERA-0234", union: "Wuse Union", status: "Active" },
      { name: "Chinedu Okafor", membershipNo: "KERA-0189", union: "Nyanya Union", status: "Active" },
      { name: "Musa Abdullahi", membershipNo: "KERA-0301", union: "Kubwa Union", status: "Pending" },
      { name: "Emeka Johnson", membershipNo: "KERA-0410", union: "Gwarinpa Union", status: "Suspended" },
    ],
  },
  {
    title: "Payments Report",
    detail: "Dues, levies, fines, and registration fees.",
    columns: [
      { key: "id", label: "Payment ID" },
      { key: "member", label: "Member" },
      { key: "amount", label: "Amount" },
      { key: "type", label: "Type" },
      { key: "status", label: "Status" },
    ],
    rows: [
      { id: "PAY-1042", member: "Okafor Chinedu", amount: "₦25,000", type: "Monthly Dues", status: "Completed" },
      { id: "PAY-1041", member: "Emeka Johnson", amount: "₦1,000", type: "Registration Fee", status: "Completed" },
      { id: "PAY-1040", member: "Musa Abdullahi", amount: "₦20,000", type: "Permit Payment", status: "Pending" },
    ],
  },
  {
    title: "Permits Report",
    detail: "Permit issuance, renewals, and expiries.",
    columns: [
      { key: "kekeNo", label: "Keke No" },
      { key: "owner", label: "Owner" },
      { key: "permit", label: "Permit Status" },
    ],
    rows: [
      { kekeNo: "KK-0234", owner: "Adeola Adebayo", permit: "Valid" },
      { kekeNo: "KK-0301", owner: "Musa Abdullahi", permit: "Expiring" },
      { kekeNo: "KK-0410", owner: "Emeka Johnson", permit: "Expired" },
    ],
  },
  {
    title: "Complaints Report",
    detail: "Logged complaints and resolution status.",
    columns: [
      { key: "id", label: "Complaint No" },
      { key: "member", label: "Member" },
      { key: "category", label: "Category" },
      { key: "status", label: "Status" },
    ],
    rows: [
      { id: "CMP-0089", member: "Musa Abdullahi", category: "Route Dispute", status: "Open" },
      { id: "CMP-0088", member: "Ibrahim Yusuf", category: "Fare Dispute", status: "In Progress" },
      { id: "CMP-0087", member: "Emeka Johnson", category: "Vehicle Damage", status: "Resolved" },
    ],
  },
  {
    title: "Revenue Report",
    detail: "Daily, weekly, and monthly revenue totals.",
    columns: [
      { key: "period", label: "Period" },
      { key: "revenue", label: "Revenue" },
    ],
    rows: [
      { period: "Jul 2025", revenue: "₦950,000" },
      { period: "Aug 2025", revenue: "₦1,150,000" },
      { period: "Sep 2025", revenue: "₦1,850,000" },
    ],
  },
  {
    title: "Registrations Report",
    detail: "New member and Keke registrations.",
    columns: [
      { key: "date", label: "Date" },
      { key: "type", label: "Type" },
      { key: "name", label: "Name" },
    ],
    rows: [
      { date: "Sep 9, 2025", type: "Member", name: "Adeola Adebayo" },
      { date: "Sep 7, 2025", type: "Keke", name: "KK-0512" },
    ],
  },
  {
    title: "Active Kekes Report",
    detail: "All currently active registered vehicles.",
    columns: [
      { key: "kekeNo", label: "Keke No" },
      { key: "plate", label: "Plate No" },
      { key: "owner", label: "Owner" },
    ],
    rows: [
      { kekeNo: "KK-0234", plate: "ABJ-234-KM", owner: "Adeola Adebayo" },
      { kekeNo: "KK-0098", plate: "ABJ-098-KM", owner: "Ibrahim Yusuf" },
    ],
  },
  {
    title: "Suspended Riders Report",
    detail: "Riders currently under suspension.",
    columns: [
      { key: "name", label: "Name" },
      { key: "membershipNo", label: "Membership No" },
      { key: "reason", label: "Reason" },
    ],
    rows: [
      { name: "Emeka Johnson", membershipNo: "KERA-0410", reason: "Outstanding dues" },
    ],
  },
];

const FORMATS = {
  PDF: exportToPDF,
  Excel: exportToExcel,
  Print: printReport,
};

export default function Reports() {
  const [removed, setRemoved] = useState([]); // report cards taken off this page
  const [history, setHistory] = useState([]); // recent exports

  const removedTitles = removed.map((e) => e.record.title);
  const visibleReports = REPORTS.filter((r) => !removedTitles.includes(r.title));

  // Runs the export, then records it in "Recent exports".
  const generate = (report, format) => {
    FORMATS[format](report.title, report.columns, report.rows);
    setHistory((prev) =>
      [
        { id: `${report.title}-${format}-${Date.now()}`, title: report.title, format, time: new Date().toLocaleString() },
        ...prev,
      ].slice(0, 8)
    );
  };

  // A report card is a template, so "delete" takes it off this page and
  // keeps it in the Removed Reports list, where it can be restored.
  const removeReport = (report) => {
    setRemoved((prev) => [
      { id: `${report.title}-${Date.now()}`, record: report, reason: null, notes: "", removedAt: new Date().toLocaleString() },
      ...prev,
    ]);
  };

  const restoreReport = (entry) => {
    setRemoved((prev) => prev.filter((e) => e.id !== entry.id));
  };

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Generate and export membership, payment, and activity reports"
      />

      {visibleReports.length === 0 && (
        <div className="card">
          <p style={{ textAlign: "center", color: "#9aa0b4", fontSize: 13, margin: "16px 0" }}>
            All reports have been removed. Restore them from the list below.
          </p>
        </div>
      )}

      <div className="report-grid">
        {visibleReports.map((r) => (
          <div key={r.title} className="card report-card">
            <div className="report-card-head">
              <h4>{r.title}</h4>
              <DeleteButton
                itemType="Report"
                itemName={r.title}
                onConfirm={() => removeReport(r)}
              />
            </div>
            <p>{r.detail}</p>
            <div className="report-actions">
              <button onClick={() => generate(r, "PDF")}>
                <FaFilePdf /> PDF
              </button>
              <button onClick={() => generate(r, "Excel")}>
                <FaFileExcel /> Excel
              </button>
              <button onClick={() => generate(r, "Print")}>
                <FaPrint /> Print
              </button>
            </div>
          </div>
        ))}
      </div>

      <RemovalLog
        title="Removed Reports"
        entries={removed}
        nameOf={(report) => report.title}
        onRestore={restoreReport}
      />

      {history.length > 0 && (
        <div className="card removal-log">
          <div className="removal-log-toggle" style={{ cursor: "default" }}>
            <FaHistory /> Recent exports <span className="count" style={{ background: "#eef1f8", color: "#4b5170" }}>{history.length}</span>
            <button
              type="button"
              className="btn-outline"
              style={{ marginLeft: "auto" }}
              onClick={() => setHistory([])}
            >
              Clear all
            </button>
          </div>
          <ul className="removal-list">
            {history.map((h) => (
              <li key={h.id} className="removal-item">
                <div className="removal-info">
                  <strong>{h.title}</strong>
                  <small>
                    <span className="badge badge-blue">{h.format}</span> · {h.time}
                  </small>
                </div>
                <DeleteButton
                  itemType="Export record"
                  itemName={`${h.title} (${h.format})`}
                  onConfirm={() => setHistory((prev) => prev.filter((x) => x.id !== h.id))}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}