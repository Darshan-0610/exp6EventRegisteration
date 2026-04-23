// server.js
// ─────────────────────────────────────────────────────────────────────────────
//  Entry point – Event Registration backend server.
// ─────────────────────────────────────────────────────────────────────────────

require("dotenv").config(); // load .env FIRST

const express  = require("express");
const cors     = require("cors");
const morgan   = require("morgan");

const connectDB            = require("./config/db");
const registrationRoutes   = require("./routes/registrations");
const errorHandler         = require("./middleware/errorHandler");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Connect DB ────────────────────────────────────────────────────────────────
connectDB();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  methods: ["GET", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

// ── Routes ────────────────────────────────────────────────────────────────────
app.get("/health", (req, res) =>
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date() })
);

app.use("/api/registrations", registrationRoutes);

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` })
);

// ── Error handler (must be last) ──────────────────────────────────────────────
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────────────────
const server = app.listen(PORT, () =>
  console.log(`🚀  Server running on port ${PORT}`)
);

// ── Graceful shutdown ─────────────────────────────────────────────────────────
const shutdown = (sig) => {
  console.log(`\n🛑  ${sig} received – shutting down…`);
  server.close(() => { console.log("✅  Closed."); process.exit(0); });
  setTimeout(() => process.exit(1), 10_000);
};
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT",  () => shutdown("SIGINT"));
process.on("unhandledRejection", (r) => { console.error("❗", r); server.close(() => process.exit(1)); });
