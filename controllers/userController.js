const User = require("../models/user");
const Booking = require("../models/booking");
const wrapAsync = require("../utils/wrapAsync");

// GET /user/register
exports.registerForm = (req, res) => {
  if (req.session.user) return res.redirect("/listings");
  res.render("users/register", { title: "Register" });
};

// POST /user/register
exports.register = wrapAsync(async (req, res) => {
  const { name, email, password, phone } = req.body;

  // Validate fields
  if (!name || !email || !password) {
    req.flash("error", "Name, email and password are required.");
    return res.redirect("/user/register");
  }
  if (password.length < 6) {
    req.flash("error", "Password must be at least 6 characters.");
    return res.redirect("/user/register");
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    req.flash("error", "Email already registered. Please login.");
    return res.redirect("/user/login");
  }

  const user = new User({ name, email, password, phone });
  await user.save();

  // Auto login after register
  req.session.user = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
  };

  req.flash("success", `Welcome to STASMS, ${user.name}! 🎉`);
  res.redirect("/listings");
});

// GET /user/login
exports.loginForm = (req, res) => {
  if (req.session.user) return res.redirect("/listings");
  res.render("users/login", { title: "Login" });
};

// POST /user/login
exports.login = wrapAsync(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    req.flash("error", "Email and password are required.");
    return res.redirect("/user/login");
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    req.flash("error", "No account found with that email.");
    return res.redirect("/user/login");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    req.flash("error", "Incorrect password. Please try again.");
    return res.redirect("/user/login");
  }

  req.session.user = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
  };

  req.flash("success", `Welcome back, ${user.name}! 🙏`);
  res.redirect("/listings");
});

// POST /user/logout
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error("Session destroy error:", err);
    res.clearCookie("connect.sid");
    res.redirect("/listings");
  });
};

// GET /user/profile
exports.profile = wrapAsync(async (req, res) => {
  const user = await User.findById(req.session.user._id);
  if (!user) {
    req.session.destroy();
    return res.redirect("/user/login");
  }
  const bookings = await Booking.find({ user: user._id })
    .populate("listing")
    .sort({ createdAt: -1 });
  res.render("users/profile", { user, bookings, title: "My Profile" });
});

// Admin: All Users
exports.adminUsers = wrapAsync(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.render("admin/users", { users, title: "Admin - Users" });
});
