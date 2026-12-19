import {
  FaUsers,
  FaTaxi,
  FaIdCard,
  FaMoneyBillWave,
  FaChartLine,
  FaExclamationCircle,
  FaCalendarAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaTachometerAlt,
  FaUserShield,
  FaPalette,
  FaHistory,
  FaCheck,
  FaTimes,
  FaRoad,
} from "react-icons/fa";
import PublicLayout, { PageBanner, CtaBand } from "./PublicLayout";
import "./landing.css";

const GROUPS = [
  {
    kicker: "People & vehicles",
    title: "Know every rider and every Keke",
    items: [
      {
        icon: FaUsers,
        title: "Member registry",
        text: "A complete record for every rider.",
        points: [
          "Passport photograph uploaded from the computer",
          "Contact, address, licence and next-of-kin details",
          "Union and route assignment, registration fee status",
          "Search, sort and page through members; edit records any time",
          "Remove a record with a reason, and restore it from the Removal Log",
        ],
      },
      {
        icon: FaTaxi,
        title: "Keke registry",
        text: "Every vehicle tied to its owner and route.",
        points: [
          "Plate, chassis and engine numbers, brand, colour and photo",
          "Owner, first driver and second driver",
          "Permit, insurance and road-worthiness status",
          "Valid, expiring and expired permits flagged at a glance",
        ],
      },
      {
        icon: FaIdCard,
        title: "QR ID cards",
        text: "A printable identity card for each rider.",
        points: [
          "Photo, membership number, union, route and Keke number",
          "A QR code unique to each rider for quick verification",
          "Print straight from the screen",
        ],
      },
    ],
  },
  {
    kicker: "Money",
    title: "Every naira has a record",
    items: [
      {
        icon: FaMoneyBillWave,
        title: "Payments & receipts",
        text: "Dues, levies and fines in one ledger.",
        points: [
          "Registration fees, monthly dues, daily levies, permits, fines, donations and special levies",
          "Cash, transfer or POS, with Completed, Pending or Failed status",
          "A receipt number generated automatically for each payment",
          "Correct or remove entries when needed",
        ],
      },
      {
        icon: FaChartLine,
        title: "Reports & exports",
        text: "Eight ready-made reports.",
        points: [
          "Members, payments, permits, complaints, revenue, registrations, active Kekes and suspended riders",
          "Download as PDF, export to Excel, or print",
          "A list of recent exports for reference",
        ],
      },
    ],
  },
  {
    kicker: "Operations",
    title: "Run the association day to day",
    items: [
      {
        icon: FaExclamationCircle,
        title: "Complaints",
        text: "Nothing falls through the cracks.",
        points: [
          "Log route disputes, fare disputes, damage, conduct and permit issues",
          "Each complaint gets a number and a status from Open to Resolved",
        ],
      },
      {
        icon: FaCalendarAlt,
        title: "Meetings & notices",
        text: "Keep members informed.",
        points: [
          "Schedule meetings with date, time and venue",
          "Publish notices: meetings, strikes, route changes, permit deadlines, holidays and safety",
        ],
      },
      {
        icon: FaEnvelope,
        title: "Messaging",
        text: "A direct line to administrators.",
        points: [
          "In-app, SMS or email messages to one or many administrators",
          "Inbox and sent folders with unread counts",
        ],
      },
      {
        icon: FaPhoneAlt,
        title: "Emergency contacts",
        text: "Help one tap away.",
        points: [
          "Police, FRSC, ambulance, local council and union leaders",
          "A Call button that dials directly from a phone",
        ],
      },
    ],
  },
  {
    kicker: "Control & trust",
    title: "Stay in charge of the system",
    items: [
      {
        icon: FaTachometerAlt,
        title: "Dashboard",
        text: "The whole association at a glance.",
        points: [
          "Members, Kekes, drivers and revenue cards with trends",
          "Revenue chart and Keke status breakdown",
          "Quick actions and recent activity",
        ],
      },
      {
        icon: FaUserShield,
        title: "Roles & accounts",
        text: "The right access for the right person.",
        points: [
          "Separate Super Admin and Admin roles",
          "Add, suspend or remove administrator accounts",
          "Personal profile with photograph",
        ],
      },
      {
        icon: FaPalette,
        title: "Branding & themes",
        text: "Make it the association's own.",
        points: [
          "Upload the association logo",
          "Set the website name and motto",
          "Choose theme colours that apply across the app",
        ],
      },
      {
        icon: FaHistory,
        title: "Activity & alerts",
        text: "Know what happened and when.",
        points: [
          "An activity log of registrations, payments and sign-ins",
          "Notifications for new members, payments and expiring permits",
        ],
      },
    ],
  },
];

const COMPARE = [
  ["Finding a rider's record", "Searching through notebooks", "Search by name, number or phone"],
  ["Confirming a rider's identity", "Relying on memory or paperwork", "Scan the QR code on the ID card"],
  ["Tracking dues and levies", "Reconciling by hand", "Every payment recorded with a receipt"],
  ["Producing a report", "Hours or days of counting", "One click to PDF or Excel"],
  ["Knowing who changed what", "Not possible", "Recorded in the activity log"],
];

const ROADMAP = [
  "Online payments through a payment gateway",
  "Live SMS and email delivery",
  "A public page that verifies a rider from the QR code",
  "Layouts tuned for phones and tablets",
  "Offline support for field registration",
];

export default function FeaturesPage() {
  return (
    <PublicLayout>
      <PageBanner
        crumb="Features"
        kicker="Features"
        title="Everything your association needs"
        text="Registration, payments, communication and reporting, designed around how a Keke association actually works."
      />

      {GROUPS.map((group) => (
        <section key={group.kicker} className="landing-section landing-group">
          <div className="landing-group-head">
            <span className="landing-kicker">{group.kicker}</span>
            <h2>{group.title}</h2>
          </div>
          <div className="landing-detail-grid">
            {group.items.map(({ icon: Icon, title, text, points }) => (
              <article key={title} className="landing-detail">
                <span className="landing-feature-icon"><Icon /></span>
                <h3>{title}</h3>
                <p className="landing-detail-text">{text}</p>
                <ul>
                  {points.map((p) => (
                    <li key={p}><FaCheck /> {p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* ---------- Comparison ---------- */}
      <section className="landing-section">
        <div className="landing-section-head">
          <span className="landing-kicker">The difference</span>
          <h2>Paper and phone contacts versus KERA</h2>
        </div>
        <div className="landing-compare" role="table">
          <div className="landing-compare-row head" role="row">
            <span role="columnheader" />
            <span role="columnheader"><FaTimes /> Paper &amp; phone contacts</span>
            <span role="columnheader"><FaCheck /> KERA</span>
          </div>
          {COMPARE.map(([task, before, after]) => (
            <div key={task} className="landing-compare-row" role="row">
              <strong role="cell">{task}</strong>
              <span role="cell" className="before">{before}</span>
              <span role="cell" className="after">{after}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Roadmap ---------- */}
      <section className="landing-section">
        <div className="landing-roadmap">
          <div>
            <span className="landing-kicker on-dark">What's next</span>
            <h2>On the roadmap</h2>
            <p>KERA keeps growing. These improvements are planned next.</p>
          </div>
          <ul>
            {ROADMAP.map((r) => (
              <li key={r}><FaRoad /> {r}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="See it for yourself"
        text="Create an account and explore every module."
      />
    </PublicLayout>
  );
}