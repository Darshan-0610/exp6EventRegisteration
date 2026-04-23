// src/components/RegistrationForm.jsx
// ─────────────────────────────────────────────────────────────────────────────
//  Controlled form for registering a user for an event.
//  Client-side validation mirrors the backend rules so users get instant
//  feedback before a round-trip is made.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

const INITIAL_STATE = {
  name: "",
  email: "",
  eventName: "",
  phone: "",
};

// Pre-defined events for the dropdown (extend as needed)
const EVENTS = [
  "Tech Symposium 2025",
  "Annual Sports Meet",
  "Cultural Night",
  "Workshop: React & Node",
  "Hackathon 2025",
  "Career Fair",
];

export default function RegistrationForm({ onSubmit, submitting }) {
  const [form, setForm]     = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  // ── Local validation ──────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = "Name must be at least 2 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.eventName)
      e.eventName = "Please select an event";
    if (form.phone && !/^[0-9+\-\s()]{7,15}$/.test(form.phone))
      e.phone = "Enter a valid phone number";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error as user types
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Pass data up; parent hook handles API call
    onSubmit(
      { ...form, phone: form.phone || undefined },
      () => setForm(INITIAL_STATE) // resetForm callback
    );
  };

  return (
    <form onSubmit={handleSubmit} className="reg-form" noValidate>
      <div className="form-header">
        <span className="form-badge">NEW REGISTRATION</span>
        <h2>Register for an Event</h2>
      </div>

      {/* Name */}
      <div className={`field ${errors.name ? "field--error" : ""}`}>
        <label htmlFor="name">Full Name <span className="required">*</span></label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="e.g. Priya Sharma"
          value={form.name}
          onChange={handleChange}
          maxLength={80}
          autoComplete="name"
        />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>

      {/* Email */}
      <div className={`field ${errors.email ? "field--error" : ""}`}>
        <label htmlFor="email">Email Address <span className="required">*</span></label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="e.g. priya@example.com"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
        />
        {errors.email && <span className="field__error">{errors.email}</span>}
      </div>

      {/* Event Name */}
      <div className={`field ${errors.eventName ? "field--error" : ""}`}>
        <label htmlFor="eventName">Event <span className="required">*</span></label>
        <select
          id="eventName"
          name="eventName"
          value={form.eventName}
          onChange={handleChange}
        >
          <option value="">— Select an event —</option>
          {EVENTS.map((ev) => (
            <option key={ev} value={ev}>{ev}</option>
          ))}
        </select>
        {errors.eventName && <span className="field__error">{errors.eventName}</span>}
      </div>

      {/* Phone (optional) */}
      <div className={`field ${errors.phone ? "field--error" : ""}`}>
        <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="e.g. +91 98765 43210"
          value={form.phone}
          onChange={handleChange}
          maxLength={15}
          autoComplete="tel"
        />
        {errors.phone && <span className="field__error">{errors.phone}</span>}
      </div>

      <button type="submit" className="btn-register" disabled={submitting}>
        {submitting ? (
          <span className="spinner" aria-label="Registering…" />
        ) : (
          "Register Now →"
        )}
      </button>
    </form>
  );
}
