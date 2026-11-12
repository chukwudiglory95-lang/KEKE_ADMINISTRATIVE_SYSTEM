import { useState } from "react";
import { FaCalendarPlus } from "react-icons/fa";
import PageHeader from "../../components/layout/PageHeader";
import DeleteButton from "../../components/common/DeleteButton";
import ScheduleMeetingModal from "../../components/modals/ScheduleMeetingModal";

// Every meeting needs a stable id so the right one is deleted.
const INITIAL_MEETINGS = [
  { id: "mtg-1", day: "15", month: "Sep", title: "General Union Meeting", detail: "10:00 AM • Union Hall, Wuse" },
  { id: "mtg-2", day: "20", month: "Sep", title: "Executive Committee Review", detail: "2:00 PM • KERA Office" },
  { id: "mtg-3", day: "28", month: "Sep", title: "Route Reassignment Meeting", detail: "11:00 AM • Kubwa Branch" },
  { id: "mtg-4", day: "05", month: "Aug", title: "Quarterly General Meeting", detail: "10:00 AM • Union Hall, Wuse" },
];

export default function Meetings() {
  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
  const [showSchedule, setShowSchedule] = useState(false);

  // TODO: with a backend this becomes e.g. api.delete(`/meetings/${id}`)
  const handleDelete = (meeting) => {
    setMeetings((prev) => prev.filter((m) => m.id !== meeting.id));
  };

  return (
    <>
      <PageHeader
        title="Meetings"
        subtitle="Schedule and manage union meetings"
      />

      <div className="card">
        <div className="module-toolbar">
          <div />
          <button className="btn-primary" onClick={() => setShowSchedule(true)}>
            <FaCalendarPlus /> Schedule Meeting
          </button>
        </div>

        {meetings.length === 0 && (
          <p style={{ textAlign: "center", color: "#9aa0b4", fontSize: 13, margin: "24px 0" }}>
            No meetings scheduled.
          </p>
        )}

        <ul className="meeting-list">
          {meetings.map((m) => (
            <li key={m.id} className="meeting-item">
              <div className="meeting-date">
                <strong>{m.day}</strong>
                <span>{m.month}</span>
              </div>
              <div className="meeting-info">
                <h4>{m.title}</h4>
                <p>{m.detail}</p>
              </div>
              <DeleteButton
                itemType="Meeting"
                itemName={m.title}
                onConfirm={() => handleDelete(m)}
              />
            </li>
          ))}
        </ul>
      </div>

      {showSchedule && (
        <ScheduleMeetingModal
          onClose={() => setShowSchedule(false)}
          onSave={(meeting) =>
            setMeetings((prev) => [{ id: `mtg-${Date.now()}`, ...meeting }, ...prev])
          }
        />
      )}
    </>
  );
}