import { useState } from 'react';
import { profile } from '../data/portfolio';

const empty = { name: '', email: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setForm(empty);
      setStatus({ type: 'ok', text: 'Message sent. I’ll get back to you soon.' });
    } catch (err) {
      const reason = err.message && !/JSON|fetch/i.test(err.message) ? err.message : 'Message not sent.';
      setStatus({ type: 'error', text: `${reason} You can also email ${profile.email}.` });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card contact-form" onSubmit={submit}>
      <div className="field-row">
        <label>Name<input name="name" value={form.name} onChange={set} required minLength={2} maxLength={80} placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={set} required maxLength={120} placeholder="you@example.com" /></label>
      </div>
      <label className="grow">Message<textarea name="message" value={form.message} onChange={set} required minLength={10} maxLength={2000} rows={6} placeholder="Tell me about the role or project." /></label>
      <input className="hp" name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      <p className={`status ${status.type}`} role="status">{status.text}</p>
    </form>
  );
}
