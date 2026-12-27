import { useEffect, useState } from 'react';

// Private inbox for contact form messages. Protected on the server by ADMIN_KEY.
export default function Admin() {
  const [key, setKey] = useState('');
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { document.title = 'Inbox'; }, []);

  async function api(path = '', method = 'GET') {
    const res = await fetch(`/api/admin/messages${path}`, { method, headers: { Authorization: `Bearer ${key}` } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Request failed.');
    return data;
  }

  async function load(e) {
    e?.preventDefault();
    setError('');
    try { setMessages((await api()).messages); } catch (err) { setError(err.message); }
  }

  async function remove(id) {
    if (!confirm('Delete this message?')) return;
    try { await api(`/${id}`, 'DELETE'); await load(); } catch (err) { setError(err.message); }
  }

  return (
    <div className="container page admin">
      <h1>Inbox</h1>
      <form onSubmit={load}>
        <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Admin key" aria-label="Admin key" required />
        <button className="btn btn-primary">{messages ? 'Refresh' : 'Open inbox'}</button>
      </form>
      {error && <p className="status error">{error}</p>}
      {messages && !messages.length && <p className="muted">No messages yet. They appear here when someone uses the contact form.</p>}
      {messages?.map((m) => (
        <article className="card" key={m._id}>
          <h3>{m.name}</h3>
          <p><a className="text-link" href={`mailto:${m.email}`}>{m.email}</a> · {new Date(m.createdAt).toLocaleString()}</p>
          <p className="body">{m.message}</p>
          <button className="btn btn-ghost btn-small" onClick={() => remove(m._id)}>Delete message</button>
        </article>
      ))}
    </div>
  );
}
