import React, { useEffect, useState } from 'react';
import { getComplaints, updateComplaint } from '../../services/complaintApi';
import { useAuth } from '../../context/AppContext';

const statuses = ['Pending', 'Under Review', 'Resolved', 'Rejected'];

export default function AdminComplaints() {
  const { addToast } = useAuth();
  const [list, setList] = useState([]);
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setList(await getComplaints());
      } catch {
        setError('Could not reach the complaint server.');
      }
      setLoading(false);
    }
    load();
  }, []);

  async function save(event) {
    event.preventDefault();
    try {
      const saved = await updateComplaint(open.id, { ...open, updatedAt: new Date().toISOString() });
      setList(list.map((item) => (item.id === saved.id ? saved : item)));
      setOpen(null);
      setError('');
      addToast('Complaint updated', 'success');
    } catch {
      setError('Could not save. Please try again.');
    }
  }

  const shown = list.filter((item) => {
    const categoryOk = category === 'All' || item.category === category;
    const statusOk = status === 'All' || item.status === status;
    return categoryOk && statusOk;
  });

  return (
    <section className="feature-page">
      <h1>Manage Complaints</h1>
      <div className="row">
        <select className="form-select" aria-label="Filter category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {['All', 'Complaint', 'Feedback', 'Technical Issue'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="form-select" aria-label="Filter status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['All', ...statuses].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {error && <p role="alert">{error}</p>}
      {loading && <p role="status">Loading...</p>}
      {!loading && shown.length === 0 && <p>No complaints found.</p>}

      {shown.map((item) => (
        <article className="box" key={item.id}>
          <h3>{item.subject}</h3>
          <p>{item.complaintId} | {item.name} | {item.category} | <strong>{item.status}</strong></p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpen(item)}>Open</button>
          {open && open.id === item.id && (
            <form className="box" onSubmit={save}>
              <p>{item.description}</p>
              <select className="form-select" aria-label="Status" value={open.status} onChange={(e) => setOpen({ ...open, status: e.target.value })}>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </select>
              <textarea className="form-textarea" placeholder="Admin response" aria-label="Admin response" value={open.response} onChange={(e) => setOpen({ ...open, response: e.target.value })} />
              <button className="btn btn-primary" type="submit">Save</button>
            </form>
          )}
        </article>
      ))}
    </section>
  );
}
