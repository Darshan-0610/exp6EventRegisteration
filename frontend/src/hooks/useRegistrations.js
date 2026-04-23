// src/hooks/useRegistrations.js
// ─────────────────────────────────────────────────────────────────────────────
//  Custom hook that encapsulates all registration state & side-effects.
//  Components stay thin – they only call hook methods and render.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import {
  registerUser,
  getRegistrations,
  cancelRegistration,
} from "../services/registrationService";

export function useRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading]             = useState(false);
  const [submitting, setSubmitting]       = useState(false);
  const [eventFilter, setEventFilter]     = useState("");

  // ── Fetch registrations ─────────────────────────────────────────────────
  const fetchRegistrations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getRegistrations(eventFilter);
      setRegistrations(res.data.data);
    } catch (err) {
      toast.error(err.userMessage || "Failed to load registrations");
    } finally {
      setLoading(false);
    }
  }, [eventFilter]);

  // Re-fetch whenever the filter changes
  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  // ── Register new user ────────────────────────────────────────────────────
  const handleRegister = async (formData, resetForm) => {
    setSubmitting(true);
    try {
      const res = await registerUser(formData);
      toast.success(res.data.message);
      resetForm();
      // Optimistically prepend so the new entry appears instantly
      setRegistrations((prev) => [res.data.data, ...prev]);
    } catch (err) {
      // 409 = already registered – show a specific message
      if (err.response?.status === 409) {
        toast.error("This email is already registered for that event.");
      } else if (err.response?.status === 422) {
        // Validation errors – show each one
        err.response.data.errors?.forEach((e) =>
          toast.error(`${e.field}: ${e.message}`)
        );
      } else {
        toast.error(err.userMessage || "Registration failed");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ── Cancel a registration ────────────────────────────────────────────────
  const handleCancel = async (id, eventName) => {
    // Optimistic UI update – remove immediately, restore on failure
    setRegistrations((prev) => prev.filter((r) => r._id !== id));
    try {
      const res = await cancelRegistration(id);
      toast.success(res.data.message);
    } catch (err) {
      toast.error(err.userMessage || "Could not cancel registration");
      // Restore the list on failure
      fetchRegistrations();
    }
  };

  return {
    registrations,
    loading,
    submitting,
    eventFilter,
    setEventFilter,
    handleRegister,
    handleCancel,
    fetchRegistrations,
  };
}
