import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaUserLock,
  FaArrowRight,
} from "react-icons/fa";
import PublicLayout, { PageBanner } from "./PublicLayout";
import { CONTACT } from "./siteInfo";
import "./landing.css";

const SUBJECTS = ["General enquiry", "Request a demo", "Support", "Partnership"];

const BLANK = { name: "", email: "", subject: SUBJECTS[0], message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(BLANK);
  const [status, setStatus] = useState(null); // { type: "ok" | "bad" | "info", text }
  const [sending, setSending] = useState(false);

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "bad", text: "Please fill in your name, email and message." });
      return;
    }

    // 1) A form endpoint (Formspree or your own back end) receives the message.
    if (CONTACT.formEndpoint) {
      setSending(true);
      try {
        const res = await fetch(CONTACT.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus({ type: "ok", text: "Thank you. Your message has been sent." });
        setForm(BLANK);
      } catch {
        setStatus({ type: "bad", text: "Sorry, your message could not be sent. Please try again." });
      } finally {
        setSending(false);
      }
      return;
    }

    // 2) Otherwise, open the visitor's email app with the message ready.
    if (CONTACT.email) {
      const body = `${form.message}\n\n— ${form.name} (${form.email})`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus({ type: "info", text: "Your email app should open with the message ready to send." });
      return;
    }

    // 3) Nothing is connected yet: say so instead of pretending to send.
    setStatus({
      type: "info",
      text: "This form is not connected to a mailbox yet, so your message was not sent. Please use the contact details on this page.",
    });
  };

  return (
    <PublicLayout>
      <PageBanner
        crumb="Contact"
        kicker="Contact"
        title="Get in touch"
        text="Questions about KERA, a demonstration, or support? Send us a message."
      />

      <section className="landing-section landing-contact-grid">
        {/* ---------- Details ---------- */}
        <div className="landing-contact-side">
          <div className="landing-contact-cards">
            {CONTACT.address && (
              <article>
                <span><FaMapMarkerAlt /></span>
                <div>
                  <h3>Visit</h3>
                  <p>{CONTACT.address}</p>
                </div>
              </article>
            )}
            {CONTACT.phone && (
              <article>
                <span><FaPhoneAlt /></span>
                <div>
                  <h3>Call</h3>
                  <p><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></p>
                </div>
              </article>
            )}
            {CONTACT.email && (
              <article>
                <span><FaEnvelope /></span>
                <div>
                  <h3>Email</h3>
                  <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
                </div>
              </article>
            )}
            <article>
              <span><FaUserLock /></span>
              <div>
                <h3>Already a member?</h3>
                <p>Sign in to message your administrators directly.</p>
                <Link to="/login" className="landing-textlink">
                  Sign in <FaArrowRight />
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* ---------- Form ---------- */}
        <div className="landing-form-card">
          <h2>Send us a message</h2>
          <p>We will use your details only to reply to your message.</p>

          <form className="landing-form" onSubmit={handleSubmit} noValidate>
            <div className="landing-field-row">
              <label>
                Your name
                <input type="text" value={form.name} onChange={set("name")} placeholder="Jane Doe" />
              </label>
              <label>
                Email address
                <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
              </label>
            </div>

            <label>
              Subject
              <select value={form.subject} onChange={set("subject")}>
                {SUBJECTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>

            <label>
              Message
              <textarea rows={6} value={form.message} onChange={set("message")} placeholder="How can we help?" />
            </label>

            {status && <div className={`landing-note ${status.type}`}>{status.text}</div>}

            <button type="submit" className="landing-btn landing-btn-gold" disabled={sending}>
              <FaPaperPlane /> {sending ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </PublicLayout>
  );
}