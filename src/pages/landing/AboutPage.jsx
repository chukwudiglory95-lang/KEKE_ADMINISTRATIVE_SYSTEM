import {
  FaBullseye,
  FaEye,
  FaHandsHelping,
  FaBalanceScale,
  FaChartLine,
  FaFileAlt,
  FaIdCard,
  FaMoneyBillWave,
  FaHistory,
  FaUserShield,
  FaUserCog,
  FaCheckCircle,
  FaTimesCircle,
  FaGraduationCap,
} from "react-icons/fa";
import PublicLayout, { PageBanner, CtaBand } from "./PublicLayout";
import { ASSOCIATION, BUILT_BY } from "./siteInfo";
import "./landing.css";

const VALUES = [
  {
    icon: FaHandsHelping,
    title: "Unity",
    text: "One shared record of riders, vehicles and decisions, so every executive and administrator works from the same facts.",
  },
  {
    icon: FaBalanceScale,
    title: "Discipline",
    text: "Clear roles, recorded payments and a trail of who did what keep the association orderly and accountable.",
  },
  {
    icon: FaChartLine,
    title: "Progress",
    text: "Reports and a live overview turn everyday records into insight the association can plan with.",
  },
];

const PROBLEMS = [
  { icon: FaFileAlt, title: "Paper registers", text: "Records get lost, misread or duplicated, and finding one rider can take a long time." },
  { icon: FaIdCard, title: "Unverified identity", text: "Without a reliable record, confirming that a rider is a registered member is difficult." },
  { icon: FaMoneyBillWave, title: "Hard-to-track money", text: "Dues, levies and fines are difficult to reconcile when they live in notebooks." },
  { icon: FaHistory, title: "No audit trail", text: "Nobody can easily say who changed a record, or when." },
];

const SUPER_ADMIN = [
  "Views every member, Keke, payment, complaint and announcement",
  "Monitors administrator activity through the activity log",
  "Manages branding, notices and administrator accounts",
  "Generates and exports reports to PDF and Excel",
  "Manages system settings and permissions",
];

const ADMIN = [
  "Registers and updates members and Kekes",
  "Assigns Keke numbers, unions and routes",
  "Uploads passport photographs and vehicle images",
  "Records payments and issues receipts",
  "Records and resolves complaints",
  "Sends announcements and messages",
];

export default function AboutPage() {
  return (
    <PublicLayout>
      <PageBanner
        crumb="About"
        kicker="About KERA"
        title="One system for the whole association"
        text={`KERA is the administration platform of the ${ASSOCIATION.name}, ${ASSOCIATION.branch}.`}
      />

      {/* ---------- Who it is for ---------- */}
      <section className="landing-section landing-split">
        <div>
          <span className="landing-kicker">Who it is for</span>
          <h2>Built around how a Keke association really works</h2>
          <p className="landing-lead">
            Behind every Keke is a rider, and behind every group of riders is an
            association that must keep order: registering members and vehicles,
            collecting dues, issuing permits, settling complaints, calling meetings and
            responding to emergencies.
          </p>
          <p className="landing-lead">
            KERA brings all of that into one secure, web-based system, so the
            association can digitise its administration, keep better records, monitor
            operations and communicate with its administrators from a single place.
          </p>
        </div>

        <div className="landing-mv">
          <article>
            <span><FaBullseye /></span>
            <h3>Our mission</h3>
            <p>To give the association a reliable, easy-to-use platform for managing riders, vehicles, payments and communication.</p>
          </article>
          <article>
            <span><FaEye /></span>
            <h3>Our vision</h3>
            <p>A well-organised, accountable and safer Keke community across Abuja. {ASSOCIATION.slogan}</p>
          </article>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="landing-section">
        <div className="landing-section-head">
          <span className="landing-kicker">Our motto</span>
          <h2>{ASSOCIATION.motto}</h2>
          <p>Three words that guide the association, and the way KERA is designed.</p>
        </div>
        <div className="landing-values">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="landing-value">
              <span className="landing-feature-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Why ---------- */}
      <section className="landing-section">
        <div className="landing-section-head">
          <span className="landing-kicker">Why KERA</span>
          <h2>The problems it was built to solve</h2>
        </div>
        <div className="landing-feature-grid">
          {PROBLEMS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="landing-feature">
              <span className="landing-feature-icon problem"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Roles ---------- */}
      <section className="landing-section">
        <div className="landing-section-head">
          <span className="landing-kicker">Roles</span>
          <h2>Clear responsibilities for every user</h2>
          <p>Day-to-day work and oversight are separated, so the association stays both efficient and accountable.</p>
        </div>
        <div className="landing-roles">
          <article className="landing-role">
            <header>
              <span><FaUserShield /></span>
              <div>
                <h3>Super Admin</h3>
                <small>Executives and oversight</small>
              </div>
            </header>
            <ul>
              {SUPER_ADMIN.map((t) => (
                <li key={t}><FaCheckCircle /> {t}</li>
              ))}
            </ul>
            <p className="landing-role-note">
              <FaTimesCircle /> Does not register riders or Kekes, or edit rider records. Those duties belong to the Admin.
            </p>
          </article>

          <article className="landing-role">
            <header>
              <span><FaUserCog /></span>
              <div>
                <h3>Admin</h3>
                <small>Daily operations</small>
              </div>
            </header>
            <ul>
              {ADMIN.map((t) => (
                <li key={t}><FaCheckCircle /> {t}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* ---------- Credit ---------- */}
      {BUILT_BY && (
        <section className="landing-section">
          <div className="landing-credit">
            <span><FaGraduationCap /></span>
            <p>{BUILT_BY}</p>
          </div>
        </section>
      )}

      <CtaBand />
    </PublicLayout>
  );
}