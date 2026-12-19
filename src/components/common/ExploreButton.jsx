import { useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaTaxi,
  FaMoneyBillWave,
  FaExclamationCircle,
  FaCalendarAlt,
  FaBullhorn,
  FaEnvelope,
  FaChartLine,
  FaPhoneAlt,
  FaCog,
  FaArrowRight,
} from "react-icons/fa";
import Modal from "../modals/Modal";
import "../../styles/explore.css";

// The suggested order for setting up a new association in KERA.
const STEPS = [
  { to: "/members", icon: FaUsers, title: "Register your members", text: "Add riders with passport photos and print their QR ID cards." },
  { to: "/kekes", icon: FaTaxi, title: "Register their Kekes", text: "Link each vehicle to an owner, driver, route and permit." },
  { to: "/payments", icon: FaMoneyBillWave, title: "Record payments", text: "Dues, levies and fines, each with an automatic receipt." },
  { to: "/complaints", icon: FaExclamationCircle, title: "Track complaints", text: "Log issues and follow them from Open to Resolved." },
  { to: "/meetings", icon: FaCalendarAlt, title: "Schedule meetings", text: "Plan union meetings with a date, time and venue." },
  { to: "/notices", icon: FaBullhorn, title: "Publish notices", text: "Announce meetings, route changes and safety information." },
  { to: "/messages", icon: FaEnvelope, title: "Message administrators", text: "Send in-app, SMS or email messages to your team." },
  { to: "/reports", icon: FaChartLine, title: "Generate reports", text: "Export any report to PDF or Excel, or print it." },
  { to: "/emergency", icon: FaPhoneAlt, title: "Emergency contacts", text: "Police, FRSC and union leaders, one tap away." },
  { to: "/settings", icon: FaCog, title: "Settings", text: "Logo, theme colours and administrator accounts." },
];

/**
 * Drop-in replacement for the hero banner's "Explore Dashboard" button.
 * Opens a quick tour; every step is a shortcut to that module.
 */
export default function ExploreButton({ className = "explore-btn" }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        Explore Dashboard →
      </button>

      {open &&
        createPortal(
          <Modal title="Quick Tour — where would you like to start?" size="lg" onClose={() => setOpen(false)}>
            <p className="tour-intro">
              Follow the steps in order to set up your association, or jump straight to
              any module.
            </p>

            <div className="tour-list">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <button
                    key={step.to}
                    type="button"
                    className="tour-step"
                    onClick={() => go(step.to)}
                  >
                    <span className="tour-number">{index + 1}</span>
                    <span className="tour-icon">
                      <Icon />
                    </span>
                    <span className="tour-text">
                      <strong>{step.title}</strong>
                      <small>{step.text}</small>
                    </span>
                    <FaArrowRight className="tour-arrow" />
                  </button>
                );
              })}
            </div>
          </Modal>,
          document.body
        )}
    </>
  );
}