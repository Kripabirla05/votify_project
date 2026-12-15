import React, { useEffect, useState } from 'react';
import { useAuth, useVoting } from '../context/AppContext';
import { getComplaints } from '../services/complaintApi';
import { hasEnded } from '../utils/date';

export function NotificationDropdown() {
  const { user, role } = useAuth();
  const { announcements, candidates, categories } = useVoting();
  const [isOpen, setIsOpen] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const storageKey = 'votify_read_' + user?.email;
  const [readIds, setReadIds] = useState(() => JSON.parse(localStorage.getItem(storageKey)) || []);

  async function loadComplaints() {
    try {
      const all = await getComplaints();
      setComplaints(all.filter((c) => c.email === user?.email));
    } catch {
      setComplaints([]);
    }
  }

  useEffect(() => { loadComplaints(); }, []);

  const items = [];
  for (const a of announcements) {
    items.push({ id: a.id, title: a.title, text: a.content, date: a.date });
  }
  for (const c of candidates) {
    if (role === 'candidate' && c.email === user?.email && c.status !== 'Pending') {
      items.push({ id: c.id + c.status, title: 'Candidacy ' + c.status, text: c.category, date: c.decidedAt || c.appliedDate });
    }
  }
  for (const c of complaints) {
    if (c.status !== 'Pending') {
      items.push({ id: c.id + c.status, title: 'Complaint ' + c.status, text: c.subject, date: c.updatedAt });
    }
  }
  for (const e of categories) {
    if (e.status === 'Active' && !hasEnded(e.endDate)) {
      items.push({ id: 'remind' + e.id, title: 'Election reminder', text: e.name + ' is open for voting', date: e.endDate });
    }
  }

  const unread = items.filter((item) => !readIds.includes(item.id)).length;

  function markRead(ids) {
    const next = [...readIds, ...ids];
    setReadIds(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  }

  function toggle() {
    if (!isOpen) loadComplaints();
    setIsOpen(!isOpen);
  }

  return (
    <div className="dropdown-menu-wrapper">
      <button type="button" className="topbar-action-btn" aria-label="Notifications" onClick={toggle}>
        🔔{unread > 0 && <span className="unread-count">{unread}</span>}
      </button>
      {isOpen && (
        <div className="notification-dropdown">
          <div className="dropdown-header">
            <h4>Notifications</h4>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => markRead(items.map((i) => i.id))}>Mark all read</button>
          </div>
          <div className="notification-list">
            {items.length === 0 && <p className="notification-item">No notifications.</p>}
            {items.map((item) => {
              const isRead = readIds.includes(item.id);
              return (
                <div key={item.id} className={isRead ? 'notification-item' : 'notification-item unread'} onClick={() => !isRead && markRead([item.id])}>
                  <div className="notification-item-title">{item.title}</div>
                  <div className="notification-item-text">{item.text}</div>
                  <div className="notification-item-time">{item.date && new Date(item.date).toLocaleString()}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
