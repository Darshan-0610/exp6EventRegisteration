// models/Registration.js
// ─────────────────────────────────────────────────────────────────────────────
//  Event Registration schema – stores user registrations for events.
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const RegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [80, "Name cannot exceed 80 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    eventName: {
      type: String,
      required: [true, "Event name is required"],
      trim: true,
      maxlength: [100, "Event name cannot exceed 100 characters"],
    },
    phone: {
      type: String,
      trim: true,
      default: null,
      match: [
        /^[0-9+\-\s()]{7,15}$/,
        "Invalid phone number format",
      ],
    },
  },
  {
    timestamps: true, // Adds createdAt & updatedAt
  }
);

// Compound index to prevent duplicate registrations for the same event
RegistrationSchema.index(
  { email: 1, eventName: 1 },
  { unique: true, sparse: true }
);

module.exports = mongoose.model("Registration", RegistrationSchema);
