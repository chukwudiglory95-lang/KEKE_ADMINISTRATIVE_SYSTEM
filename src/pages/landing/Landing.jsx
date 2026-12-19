import { useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import {
  FaUsers,
  FaTaxi,
  FaMoneyBillWave,
  FaChartLine,
  FaExclamationCircle,
  FaCalendarAlt,
  FaEnvelope,
  FaShieldAlt,
  FaHandshake,
  FaArrowRight,
  FaPlay,
  FaUserPlus,
  FaTachometerAlt,
  FaIdCard,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import PublicLayout, { CtaBand } from "./PublicLayout";
import { ASSOCIATION } from "./siteInfo";
import "./landing.css";

/* ------------------------------------------------------------------
   Home page of the public site.
   About, Features and Contact are separate pages (AboutPage.jsx,
   FeaturesPage.jsx, ContactPage.jsx).
   ------------------------------------------------------------------ */

// Put your chosen hero photograph at  public/landing-hero.jpg
// (a photo you own or are licensed to use). If the file is missing, a
// built-in illustration of a Keke fleet is shown instead.
const HERO_PHOTO = `${import.meta.env.BASE_URL}landing-hero.jpg`;

const STRIP = [
  { icon: FaUsers, title: "Members", text: "Manage your union members" },
  { icon: FaTaxi, title: "Keke Fleet", text: "Track and manage kekes" },
  { icon: FaMoneyBillWave, title: "Payments", text: "Record and track payments" },
  { icon: FaChartLine, title: "Reports", text: "Get insightful reports" },
];

const FEATURES = [
  { icon: FaUsers, title: "Member registry", text: "Register riders with passport photos, licence and next-of-kin details, and keep every record in one place." },
  { icon: FaTaxi, title: "Keke registry", text: "Link each vehicle to its owner, drivers, route, permit, insurance and road-worthiness status." },
  { icon: FaMoneyBillWave, title: "Payments & receipts", text: "Record dues, levies and fines. A receipt number is generated automatically for every payment." },
  { icon: FaIdCard, title: "QR ID cards", text: "Print a rider ID card carrying a QR code so a rider's identity can be verified with a scan." },
  { icon: FaExclamationCircle, title: "Complaints", text: "Log complaints and follow each one from Open to Resolved so nothing is forgotten." },
  { icon: FaCalendarAlt, title: "Meetings & notices", text: "Schedule union meetings and publish notices on routes, permits, holidays and safety." },
  { icon: FaEnvelope, title: "Messaging", text: "Send in-app, SMS or email messages from the Super Admin to administrators." },
  { icon: FaChartLine, title: "Reports", text: "Export membership, payment, permit and revenue reports to PDF or Excel, or print them." },
];

const STEPS = [
  { n: 1, title: "Create your account", text: "Sign up as an administrator in under a minute." },
  { n: 2, title: "Register riders and Kekes", text: "Add members and vehicles with photos and key details." },
  { n: 3, title: "Run the association", text: "Record payments, handle complaints and export reports." },
];

/* ------------------------------------------------------------------
   Illustration used when no hero photo is supplied
   ------------------------------------------------------------------ */
function Keke({ x, y, s, o = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx="102" cy="116" rx="92" ry="7" fill="#000" opacity="0.18" />
      <path d="M22 62 L30 30 Q33 22 44 22 L118 22 Q130 22 134 31 L148 62 Z" fill="#1b1b1b" />
      <rect x="22" y="60" width="122" height="34" rx="10" fill="#f4b400" />
      <path d="M140 60 L172 66 Q186 70 186 84 L186 94 L140 94 Z" fill="#f4b400" />
      <path d="M118 30 L146 60 L132 60 L108 32 Z" fill="#a9d8f5" />
      <rect x="40" y="34" width="62" height="24" rx="5" fill="#2e2e2e" />
      <circle cx="180" cy="80" r="5" fill="#fff6c4" />
      <circle cx="44" cy="98" r="17" fill="#1a1a1a" />
      <circle cx="44" cy="98" r="7" fill="#9aa0a6" />
      <circle cx="166" cy="102" r="14" fill="#1a1a1a" />
      <circle cx="166" cy="102" r="6" fill="#9aa0a6" />
    </g>
  );
}

function FleetIllustration() {
  return (
    <svg className="landing-illustration" viewBox="0 0 900 380" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="A row of Kekes">
      <defs>
        <linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe3f7" />
          <stop offset="1" stopColor="#f1f7fd" />
        </linearGradient>
        <linearGradient id="lroad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9ccd3" />
          <stop offset="1" stopColor="#9da2ac" />
        </linearGradient>
      </defs>
      <rect width="900" height="380" fill="url(#lsky)" />
      <circle cx="560" cy="150" r="64" fill="#7fb36b" opacity="0.55" />
      <circle cx="660" cy="140" r="80" fill="#6aa35a" opacity="0.6" />
      <circle cx="780" cy="165" r="70" fill="#7fb36b" opacity="0.55" />
      <rect y="228" width="900" height="152" fill="url(#lroad)" />
      <rect y="226" width="900" height="6" fill="#aeb3bb" />
      <Keke x={430} y={180} s={0.55} o={0.75} />
      <Keke x={470} y={172} s={0.7} o={0.85} />
      <Keke x={520} y={160} s={0.88} o={0.92} />
      <Keke x={580} y={142} s={1.12} />
      <Keke x={668} y={112} s={1.45} />
    </svg>
  );
}

/* ------------------------------------------------------------------
   A small, code-drawn preview of the real dashboard
   ------------------------------------------------------------------ */
function DashboardPreview() {
  return (
    <div className="landing-preview" aria-hidden="true">
      <div className="lp-window">
        <div className="lp-bar"><i /><i /><i /></div>
        <div className="lp-body">
          <div className="lp-side">
            <div className="lp-logo" />
            {["Dashboard", "Members", "Kekes", "Payments", "Reports", "Notices"].map((n, i) => (
              <div key={n} className={`lp-menu${i === 0 ? " active" : ""}`}>{n}</div>
            ))}
          </div>
          <div className="lp-main">
            <div className="lp-title">Dashboard</div>
            <div className="lp-cards">
              {[
                ["2,150", "Members"],
                ["1,075", "Kekes"],
                ["1,860", "Drivers"],
                ["₦2.45M", "Revenue"],
              ].map(([v, l]) => (
                <div key={l} className="lp-card"><b>{v}</b><span>{l}</span></div>
              ))}
            </div>
            <div className="lp-chart">
              <span className="lp-chart-title">Revenue overview</span>
              <svg viewBox="0 0 300 90" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lpfill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#3b82f6" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 78 C30 70 50 74 80 60 S130 56 160 44 S220 38 250 24 L300 12 L300 90 L0 90 Z" fill="url(#lpfill)" />
                <path d="M0 78 C30 70 50 74 80 60 S130 56 160 44 S220 38 250 24 L300 12" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   The page
   variant="preview" (recommended): fleet photo + dashboard preview
   variant="photo":                 large fleet photo only
   ------------------------------------------------------------------ */
export default function Landing({ variant = "preview" }) {
  const { isAuthenticated } = useAuth();
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <PublicLayout>
      {/* ---------- Hero ---------- */}
      <section className={`landing-hero variant-${variant}`}>
        <div className="landing-hero-media" aria-hidden="true">
          {photoOk ? (
            <img src={HERO_PHOTO} alt="" className="landing-photo" onError={() => setPhotoOk(false)} />
          ) : (
            <FleetIllustration />
          )}
        </div>

        <div className="landing-hero-inner">
          <div className="landing-hero-copy">
            <span className="landing-eyebrow">Keke &amp; Motorcycle Riders Association · {ASSOCIATION.branch}</span>
            <h1>
              Manage Your Keke Union<span>.</span> <em>Better.</em>
            </h1>
            <p>
              Easily register members, track vehicles, manage payments and run your
              operations with KERA.
            </p>
            <div className="landing-hero-actions">
              {isAuthenticated ? (
                <Link to="/" className="landing-btn landing-btn-gold">
                  <FaTachometerAlt /> Open Dashboard <FaArrowRight />
                </Link>
              ) : (
                <Link to="/register" className="landing-btn landing-btn-gold">
                  <FaUserPlus /> Get Started / Sign Up <FaArrowRight />
                </Link>
              )}
              <Link to="/features" className="landing-btn landing-btn-outline">
                <FaPlay /> Explore Features
              </Link>
            </div>
            {!isAuthenticated && (
              <small className="landing-hero-note">
                Already have an account? <Link to="/login">Sign in</Link>
              </small>
            )}
          </div>

          {variant === "preview" && <DashboardPreview />}
        </div>
      </section>

      {/* ---------- Feature strip ---------- */}
      <section className="landing-strip-wrap">
        <div className="landing-strip">
          {STRIP.map(({ icon: Icon, title, text }) => (
            <div key={title} className="landing-strip-item">
              <Icon />
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Features teaser ---------- */}
      <section className="landing-section">
        <div className="landing-section-head">
          <span className="landing-kicker">Features</span>
          <h2>Everything your association needs, in one system</h2>
          <p>From the first registration to the monthly report, KERA keeps every record organised and accountable.</p>
        </div>
        <div className="landing-feature-grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="landing-feature">
              <span className="landing-feature-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="landing-more">
          <Link to="/features" className="landing-btn landing-btn-outline">
            See all features <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="landing-section landing-how">
        <div className="landing-section-head">
          <span className="landing-kicker">How it works</span>
          <h2>Up and running in three steps</h2>
        </div>
        <div className="landing-steps">
          {STEPS.map((s) => (
            <div key={s.n} className="landing-step">
              <span className="landing-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- About teaser ---------- */}
      <section className="landing-section landing-about">
        <div className="landing-about-copy">
          <span className="landing-kicker">About KERA</span>
          <h2>Built for the {ASSOCIATION.name}</h2>
          <p>
            KERA replaces paper registers and scattered phone contacts with one secure
            place for members, vehicles, payments, complaints, meetings and reports.
          </p>
          <ul className="landing-checks">
            <li>Photo records for every rider and every Keke</li>
            <li>QR-coded ID cards for quick rider verification</li>
            <li>One-click PDF, Excel and print reports</li>
          </ul>
          <Link to="/about" className="landing-btn landing-btn-outline">
            Learn more about KERA <FaArrowRight />
          </Link>
        </div>

        <div className="landing-idcard" aria-hidden="true">
          <div className="landing-idcard-head">
            <b>KERA</b><span>Keke Rider ID</span>
          </div>
          <div className="landing-idcard-body">
            <div className="landing-idcard-photo">AA</div>
            <dl>
              <dt>Name</dt><dd>Adeola Adebayo</dd>
              <dt>Membership</dt><dd>KERA-0234</dd>
              <dt>Union</dt><dd>Wuse Union</dd>
              <dt>Keke No</dt><dd>KK-0234</dd>
            </dl>
            <div className="landing-idcard-qr">
              <QRCodeSVG value="KERA-0234" size={68} level="M" />
            </div>
          </div>
          <div className="landing-idcard-foot">Scan to verify membership</div>
        </div>
      </section>

      <CtaBand />

      {/* ---------- Band ---------- */}
      <section className="landing-band">
        <div><FaShieldAlt /> <span>Secure, role-based access</span></div>
        <div className="landing-band-quote">“{ASSOCIATION.slogan}”</div>
        <div><FaHandshake /> <span>KERA — {ASSOCIATION.motto}</span></div>
      </section>
    </PublicLayout>
  );
}