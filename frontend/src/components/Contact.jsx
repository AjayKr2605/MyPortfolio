import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setStatus("");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      const data = await res.json();
      setStatus(data.message || "Something went wrong.");
      if (res.ok) setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("Could not connect to the server. You can email me directly.");
    } finally { setBusy(false); }
  }

  return <section className="section contact-section" id="contact">
    <div className="section-kicker">04 / LET'S CONNECT</div>
    <div className="contact-grid">
      <div>
        <h2>Have a project<br /><span className="gradient-text">in mind?</span></h2>
        <p className="section-copy">I'm open to discussing junior developer opportunities, collaborations, and interesting ideas.</p>
        <a className="contact-link" href="mailto:patilajaykumar2606@gmail.com"><Mail size={18} /> patilajaykumar2606@gmail.com <ArrowUpRight size={16} /></a>
        <div className="contact-link muted"><MapPin size={18} /> Alwar, Rajasthan, India</div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row">
          <label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Name" maxLength="80" /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label>
        </div>
        <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What's this about?" /></label>
        <label>Message<textarea name="message" value={form.message} onChange={update} required rows="4" placeholder="Tell me a little about it..." maxLength="3000" /></label>
        <button className="button button-primary submit-button" disabled={busy}>{busy ? "Sending..." : "Send message"} <ArrowUpRight size={17} /></button>
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </div>
  </section>;
}
