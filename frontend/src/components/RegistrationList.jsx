// src/components/RegistrationList.jsx
// ─────────────────────────────────────────────────────────────────────────────
//  Displays all registrations in a card grid with filter + cancel support.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

// Friendly relative time helper (no library needed)
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  if (mins < 1)  return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function RegistrationList({
  registrations,
  loading,
  onCancel,
  eventFilter,
  onFilterChange,
}) {
  // Track which card is confirming deletion to prevent accidental cancels
  const [confirmId, setConfirmId] = useState(null);

  const handleCancelClick = (id, eventName) => {
    if (confirmId === id) {
      // Second click → confirm
      onCancel(id, eventName);
      setConfirmId(null);
    } else {
      setConfirmId(id);
    }
  };

  return (
    <section className="list-section">
      {/* ── Header + filter ─────────────────────────────────────────────── */}
      <div className="list-header">
        <div className="list-title">
          <h2>Registrations</h2>
          <span className="count-badge">{registrations.length}</span>
        </div>

        <div className="filter-box">
          <svg viewBox="0 0 20 20" fill="currentColor" className="search-icon">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="Filter by event…"
            value={eventFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="filter-input"
          />
          {eventFilter && (
            <button className="filter-clear" onClick={() => onFilterChange("")}>
              ×
            </button>
          )}
        </div>
      </div>

      {/* ── States ──────────────────────────────────────────────────────── */}
      {loading && (
        <div className="state-container">
          <div className="loader-dots">
            <span /><span /><span />
          </div>
          <p>Loading registrations…</p>
        </div>
      )}

      {!loading && registrations.length === 0 && (
        <div className="state-container empty">
          <div className="empty-icon">📋</div>
          <p>No registrations found{eventFilter ? ` for "${eventFilter}"` : ""}.</p>
        </div>
      )}

      {/* ── Cards grid ──────────────────────────────────────────────────── */}
      {!loading && registrations.length > 0 && (
        <ul className="cards-grid" role="list">
          {registrations.map((reg, i) => (
            <li
              key={reg._id}
              className="reg-card"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Avatar initials */}
              <div className="card-avatar">
                {reg.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              </div>

              <div className="card-body">
                <span className="card-event">{reg.eventName}</span>
                <h3 className="card-name">{reg.name}</h3>
                <a href={`mailto:${reg.email}`} className="card-email">
                  {reg.email}
                </a>
                {reg.phone && <p className="card-phone">📞 {reg.phone}</p>}
                <time className="card-time" dateTime={reg.createdAt}>
                  Registered {timeAgo(reg.createdAt)}
                </time>
              </div>

              <button
                className={`btn-cancel ${confirmId === reg._id ? "btn-cancel--confirm" : ""}`}
                onClick={() => handleCancelClick(reg._id, reg.eventName)}
                onBlur={() => setConfirmId(null)} // reset if user clicks away
                title="Cancel registration"
              >
                {confirmId === reg._id ? "Confirm?" : "Cancel"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
