import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AppContext';
import { getComplaints, addComplaint, deleteComplaint } from '../../services/complaintApi';

const emptyForm = { subject: '', category: 'Complaint', description: '' };

export default function Complaints() {
  const { user, addToast } = useAuth();
  const [list, setList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const all = await getComplaints();
      setList(all.filter((item) => item.email === user.email));
    } catch {
      setError('Could not reach the complaint server.');
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.subject.trim() || !form.description.trim()) {
      setError('Subject and description are required.');
      return;
    }
    try {
      const saved = await addComplaint({
        ...form,
        complaintId: 'CMP-' + Date.now(),
        email: user.email,
        name: user.name,
        status: 'Pending',
        response: '',
        updatedAt: new Date().toISOString(),
      });
      setList([saved, ...list]);
      setForm(emptyForm);
      setError('');
      addToast('Submitted. ID: ' + saved.complaintId, 'success');
    } catch {
      setError('Could not submit. Please try again.');
    }
  }

  async function remove(id) {
    try {
      await deleteComplaint(id);
      setList(list.filter((item) => item.id !== id));
    } catch {
      setError('Could not delete. Please try again.');
    }
  }

  return (
    <section className="feature-page">
      <h1>Complaints and Feedback</h1>
      <form className="box" onSubmit={submit}>
        <input className="form-input" name="subject" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={change} />
        <select className="form-select" name="category" aria-label="Category" value={form.category} onChange={change}>
          <option>Complaint</option>
          <option>Feedback</option>
          <option>Technical Issue</option>
        </select>
        <textarea className="form-textarea" name="description" placeholder="Description" aria-label="Description" value={form.description} onChange={change} />
        <button className="btn btn-primary" type="submit">Submit</button>
      </form>

      {error && <p role="alert">{error} <button type="button" className="btn btn-secondary btn-sm" onClick={load}>Retry</button></p>}
      {loading && <p role="status">Loading...</p>}
      {!loading && !error && list.length === 0 && <p>No complaints yet.</p>}

      {list.map((item) => (
        <article className="box" key={item.id}>
          <h3>{item.subject}</h3>
          <p>{item.complaintId} | {item.category} | <strong>{item.status}</strong></p>
          <p>{item.description}</p>
          {item.response && <p>Admin reply: {item.response}</p>}
          {item.status === 'Pending' && <button type="button" className="btn btn-secondary btn-sm" onClick={() => remove(item.id)}>Withdraw</button>}
        </article>
      ))}
    </section>
  );
}
