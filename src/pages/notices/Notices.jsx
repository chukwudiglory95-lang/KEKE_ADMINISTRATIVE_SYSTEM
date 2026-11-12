import { useState } from "react";
import { FaBullhorn } from "react-icons/fa";
import PageHeader from "../../components/layout/PageHeader";
import DeleteButton from "../../components/common/DeleteButton";
import NewNoticeModal from "../../components/modals/NewNoticeModal";

const TAG_BADGE = {
  "Meeting Notice": "badge-blue",
  "Strike Notice": "badge-red",
  "Route Change": "badge-yellow",
  "Permit Deadline": "badge-yellow",
  "Public Holiday": "badge-gray",
  "Safety Information": "badge-green",
};

// Every notice needs a stable id so the right one is deleted.
const INITIAL_NOTICES = [
  { id: "ntc-1", tag: "Meeting Notice", title: "Union Meeting Notice", detail: "All members are to attend the union meeting scheduled for September 15th at the Union Hall, Wuse.", date: "Sep 8, 2025" },
  { id: "ntc-2", tag: "Route Change", title: "New Keke Registration Open", detail: "Registration for new kekes is now ongoing at the KERA office. Bring valid ID and vehicle documents.", date: "Sep 5, 2025" },
  { id: "ntc-3", tag: "Permit Deadline", title: "Payment Reminder", detail: "Kindly pay your monthly dues before the 15th to avoid late penalties.", date: "Sep 3, 2025" },
  { id: "ntc-4", tag: "Safety Information", title: "Safety Training", detail: "Mandatory safety training for all drivers holds this Saturday at 9:00 AM.", date: "Aug 28, 2025" },
];

export default function Notices() {
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [showNew, setShowNew] = useState(false);

  // TODO: with a backend this becomes e.g. api.delete(`/notices/${id}`)
  const handleDelete = (notice) => {
    setNotices((prev) => prev.filter((n) => n.id !== notice.id));
  };

  return (
    <>
      <PageHeader
        title="Notices"
        subtitle="Publish announcements, notices, and safety information"
      />

      <div className="card">
        <div className="module-toolbar">
          <div />
          <button className="btn-primary" onClick={() => setShowNew(true)}>
            <FaBullhorn /> New Notice
          </button>
        </div>

        {notices.length === 0 && (
          <p style={{ textAlign: "center", color: "#9aa0b4", fontSize: 13, margin: "24px 0" }}>
            No notices published.
          </p>
        )}

        <ul className="notice-feed">
          {notices.map((n) => (
            <li key={n.id} className="notice-feed-item">
              <div className="feed-top">
                <span className={`badge ${TAG_BADGE[n.tag]}`}>{n.tag}</span>
                <span className="row-actions">
                  <span className="notice-date">{n.date}</span>
                  <DeleteButton
                    itemType="Notice"
                    itemName={n.title}
                    onConfirm={() => handleDelete(n)}
                  />
                </span>
              </div>
              <h4>{n.title}</h4>
              <p>{n.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      {showNew && (
        <NewNoticeModal
          onClose={() => setShowNew(false)}
          onSave={(notice) =>
            setNotices((prev) => [{ id: `ntc-${Date.now()}`, ...notice }, ...prev])
          }
        />
      )}
    </>
  );
}