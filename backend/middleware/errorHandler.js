// middleware/errorHandler.js
// ─────────────────────────────────────────────────────────────────────────────
//  Centralised Express error-handling middleware.
//  All errors thrown/forwarded via next(err) land here.
//
//  Consistent response shape:
//    { success: false, message: "…", errors?: [{ field, message }] }
// ─────────────────────────────────────────────────────────────────────────────

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message    = err.message || "Internal Server Error";
  let errors     = null;

  // ── Mongoose schema ValidationError ──────────────────────────────────────
  if (err.name === "ValidationError") {
    statusCode = 400;
    message    = "Validation failed";
    errors     = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  // ── Mongoose CastError (bad ObjectId) ────────────────────────────────────
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 400;
    message    = `Invalid ID format: "${err.value}"`;
  }

  // ── MongoDB duplicate key (compound unique index violation) ───────────────
  if (err.code === 11000) {
    statusCode = 409;
    const fields = Object.keys(err.keyValue || {}).join(" + ");
    message = `Already registered: duplicate value for [${fields}]`;
  }

  // ── express-validator errors ──────────────────────────────────────────────
  if (err.isValidationError) {
    statusCode = 422;
    message    = "Request validation failed";
    errors     = err.array().map((e) => ({ field: e.path, message: e.msg }));
  }

  // ── Log unexpected 500s in dev ────────────────────────────────────────────
  if (statusCode === 500 && process.env.NODE_ENV !== "production") {
    console.error("🔥 Unhandled Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};

module.exports = errorHandler;
