import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FaArrowRight,
  FaBars,
  FaTimes,
  FaUserPlus,
  FaTachometerAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import keraLogo from "../../assets/logos/kera-logo.png";
import { ASSOCIATION, CONTACT } from "./siteInfo";
import "./landing.css";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/features", label: "Features" },
  { to: "/contact", label: "Contact" },
];

/**
 * Wraps every public page (Home, About, Features, Contact) with the
 * same navigation bar and footer.
 */
export default function PublicLayout({ children }) {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // New page: start at the top and close the mobile menu.
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  const year = new Date().getFullYear();

  return (
    <div className="landing">
      {/* ---------- Navigation ---------- */}
      <header className="landing-nav-wrap">
        <nav className="landing-nav">
          <Link to="/" className="landing-brand">
            <img src={keraLogo} alt="KERA logo" />
            <span>
              <strong>KERA</strong>
              <small>Keke &amp; Motorcycle Riders Association</small>
            </span>
          </Link>

          <ul className={`landing-links${menuOpen ? " open" : ""}`}>
            {NAV.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink to={to} end={end}>
                  {label}
                </NavLink>
              </li>
            ))}
            {!isAuthenticated && (
              <li className="landing-links-mobile-only">
                <Link to="/login">Sign In</Link>
              </li>
            )}
          </ul>

          <div className="landing-nav-actions">
            {isAuthenticated ? (
              <Link to="/" className="landing-cta">
                <FaTachometerAlt /> <span className="full">Open Dashboard</span>
                <span className="short">Dashboard</span> <FaArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/login" className="landing-signin">Sign In</Link>
                <Link to="/register" className="landing-cta">
                  <FaUserPlus /> <span className="full">Sign Up / Get Started</span>
                  <span className="short">Sign Up</span> <FaArrowRight />
                </Link>
              </>
            )}
            <button
              type="button"
              className="landing-burger"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>
      </header>

      <main>{children}</main>

      {/* ---------- Footer ---------- */}
      <footer className="landing-footer">
        <div className="landing-footer-grid">
          <div className="landing-footer-brand">
            <img src={keraLogo} alt="" />
            <p>
              {ASSOCIATION.name}, {ASSOCIATION.branch}. A single, secure place for
              members, vehicles, payments, complaints and reports.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.map(({ to, label }) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create an account</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="landing-footer-contact">
              {CONTACT.address && <li><FaMapMarkerAlt /> {CONTACT.address}</li>}
              {CONTACT.phone && <li><FaPhoneAlt /> {CONTACT.phone}</li>}
              {CONTACT.email && <li><FaEnvelope /> {CONTACT.email}</li>}
              <li><Link to="/contact">Send us a message</Link></li>
            </ul>
          </div>
        </div>

        <div className="landing-footer-bar">
          <span>© {year} KERA — {ASSOCIATION.name}, {ASSOCIATION.branch}</span>
          <span>{ASSOCIATION.motto} · {ASSOCIATION.slogan}</span>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------
   Banner at the top of About / Features / Contact
   ------------------------------------------------------------------ */
export function PageBanner({ kicker, title, text, crumb }) {
  return (
    <section className="landing-banner">
      <div className="landing-banner-inner">
        <nav className="landing-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <b>{crumb}</b>
        </nav>
        <span className="landing-kicker on-dark">{kicker}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   "Ready to start?" band used at the bottom of several pages
   ------------------------------------------------------------------ */
export function CtaBand({
  title = "Ready to bring your association online?",
  text = "Create an account and start registering riders and Kekes today.",
  secondary = { to: "/contact", label: "Talk to us" },
}) {
  const { isAuthenticated } = useAuth();

  return (
    <section className="landing-cta-band">
      <div className="landing-cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="landing-cta-band-actions">
          {isAuthenticated ? (
            <Link to="/" className="landing-btn landing-btn-gold">
              <FaTachometerAlt /> Open Dashboard <FaArrowRight />
            </Link>
          ) : (
            <Link to="/register" className="landing-btn landing-btn-gold">
              <FaUserPlus /> Sign Up / Get Started <FaArrowRight />
            </Link>
          )}
          {secondary && (
            <Link to={secondary.to} className="landing-btn landing-btn-ghost">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}