require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const methodOverride = require("method-override");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/stasms";

// ─── Database Connection ──────────────────────────────────────────────────────
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 });
    console.log("✅ MongoDB Connected:", MONGO_URL);
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    console.error("👉 Start MongoDB: sudo systemctl start mongod  (or: mongod)");
    process.exit(1);
  }
}
connectDB();

mongoose.connection.on("disconnected", () => console.warn("⚠️  MongoDB disconnected"));
mongoose.connection.on("error", (err) => console.error("❌ MongoDB error:", err.message));

// ─── View Engine ──────────────────────────────────────────────────────────────
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ─── Core Middleware ──────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// ─── Session ──────────────────────────────────────────────────────────────────
app.use(session({
  secret: process.env.SESSION_SECRET || "stasms_secret_india_2024",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
}));

// ─── Flash ────────────────────────────────────────────────────────────────────
app.use(flash());

// ─── Global Locals ────────────────────────────────────────────────────────────
app.use((req, res, next) => {
  res.locals.currUser = req.session.user || null;
  res.locals.success  = req.flash("success");
  res.locals.error    = req.flash("error");
  res.locals.title    = "STASMS";
  next();
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get("/", (req, res) => res.redirect("/listings"));

// User auth routes: /user/login, /user/register, /user/logout, /user/profile
app.use("/user", require("./routes/user"));

// Booking routes: /bookings/history, /bookings/:id/cancel, /bookings/admin
app.use("/bookings", require("./routes/booking"));

// Review routes: /listings/:id/reviews
app.use("/listings", require("./routes/review"));

// Listing routes: /listings, /listings/new, /listings/:id etc
// MUST come after review routes so /listings/:id/reviews isn't swallowed
app.use("/", require("./routes/listing"));

// ─── 404 ─────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render("error", { message: "Page Not Found", status: 404, title: "404" });
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack || err.message);
  const status  = err.status  || 500;
  const message = err.message || "Something went wrong!";
  res.status(status).render("error", { message, status, title: "Error" });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 STASMS → http://localhost:${PORT}`);
});
