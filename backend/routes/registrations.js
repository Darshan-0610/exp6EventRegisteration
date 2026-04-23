// routes/registrations.js
// ─────────────────────────────────────────────────────────────────────────────
//  CRUD routes for Event Registrations.
//
//  POST   /registrations          → Register a user
//  GET    /registrations          → View all registrations (filter by event)
//  GET    /registrations/:id      → Get single registration
//  DELETE /registrations/:id      → Cancel a registration
// ─────────────────────────────────────────────────────────────────────────────

const express = require("express");
const { body, param, query, validationResult } = require("express-validator");
const mongoose = require("mongoose");
const Registration = require("../models/Registration");

const router = express.Router();

// ── Validation helper ─────────────────────────────────────────────────────────
const validate = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const err = new Error("Request validation failed");
    err.isValidationError = true;
    err.array = result.array.bind(result);
    return next(err);
  }
  next();
};

// ── Validation rule sets ──────────────────────────────────────────────────────
const registrationRules = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 80 }).withMessage("Name must be 2–80 characters"),

  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Must be a valid email address")
    .normalizeEmail(),

  body("eventName")
    .trim()
    .notEmpty().withMessage("Event name is required")
    .isLength({ max: 100 }).withMessage("Event name cannot exceed 100 characters"),

  body("phone")
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^[0-9+\-\s()]{7,15}$/).withMessage("Invalid phone number format"),
];

const idParamRule = [
  param("id")
    .custom((v) => mongoose.Types.ObjectId.isValid(v))
    .withMessage("Invalid registration ID"),
];

// ── POST /registrations ───────────────────────────────────────────────────────
//  Register a user for an event.
//  Returns 409 if the same email is already registered for the same event.
router.post("/", registrationRules, validate, async (req, res, next) => {
  try {
    const { name, email, eventName, phone } = req.body;

    const registration = await Registration.create({
      name,
      email: email.toLowerCase(), // normalise just in case middleware missed it
      eventName,
      phone: phone || null,
    });

    res.status(201).json({
      success: true,
      message: `Successfully registered for "${eventName}"`,
      data: registration,
    });
  } catch (err) {
    next(err); // passes to errorHandler (handles duplicate-key 11000)
  }
});

// ── GET /registrations ────────────────────────────────────────────────────────
//  Get all registrations.
//  Optional query filter:  ?event=<eventName>
router.get(
  "/",
  [
    query("event")
      .optional()
      .trim()
      .isLength({ max: 100 }).withMessage("Event filter too long"),
  ],
  validate,
  async (req, res, next) => {
    try {
      const filter = {};
      // Case-insensitive partial match on eventName so "tech" matches "Tech Fest"
      if (req.query.event) {
        filter.eventName = { $regex: req.query.event, $options: "i" };
      }

      // .lean() → plain JS objects, faster reads when we don't need Mongoose methods
      const registrations = await Registration.find(filter)
        .sort({ createdAt: -1 }) // newest first
        .lean();

      res.json({
        success: true,
        count: registrations.length,
        data: registrations,
      });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /registrations/:id ────────────────────────────────────────────────────
router.get("/:id", idParamRule, validate, async (req, res, next) => {
  try {
    const registration = await Registration.findById(req.params.id).lean();

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: `Registration not found: ${req.params.id}`,
      });
    }

    res.json({ success: true, data: registration });
  } catch (err) {
    next(err);
  }
});

// ── DELETE /registrations/:id ─────────────────────────────────────────────────
//  Cancel a registration
router.delete("/:id", idParamRule, validate, async (req, res, next) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: `Registration not found: ${req.params.id}`,
      });
    }

    res.json({
      success: true,
      message: `Registration for "${registration.eventName}" cancelled`,
      data: { id: req.params.id },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
