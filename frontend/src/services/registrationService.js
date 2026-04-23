// src/services/registrationService.js
// ─────────────────────────────────────────────────────────────────────────────
//  All HTTP calls to the backend in one place.
//  Using axios for automatic JSON parsing and error interception.
// ─────────────────────────────────────────────────────────────────────────────

import axios from "axios";

// Base URL: use env var in prod, fall back to Vite proxy path in dev
const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

const api = axios.create({
  baseURL: `${API_BASE}/registrations`,
  headers: { "Content-Type": "application/json" },
  timeout: 10_000, // fail request if no response within 10 s
});

// ── Response interceptor – normalise error messages ───────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Surface the backend's human-readable message if available
    const message =
      err.response?.data?.message ||
      (err.code === "ECONNABORTED" ? "Request timed out" : "Network error – is the server running?");
    // Attach it to the error object for easy access in components
    err.userMessage = message;
    return Promise.reject(err);
  }
);

// ── API methods ───────────────────────────────────────────────────────────────

/** Register a user for an event */
export const registerUser = (data) => api.post("/", data);

/** Get all registrations, optionally filtered by event name */
export const getRegistrations = (eventFilter = "") =>
  api.get("/", { params: eventFilter ? { event: eventFilter } : {} });

/** Cancel (delete) a registration by ID */
export const cancelRegistration = (id) => api.delete(`/${id}`);
