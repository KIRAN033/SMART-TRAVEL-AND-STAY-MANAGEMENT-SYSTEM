const Booking = require("../models/booking");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");

// POST /bookings
exports.create = wrapAsync(async (req, res) => {
  const { listingId, checkIn, checkOut, guests, specialRequests } = req.body;

  if (!listingId || !checkIn || !checkOut || !guests) {
    req.flash("error", "All booking fields are required.");
    return res.redirect("back");
  }

  const listing = await Listing.findById(listingId);
  if (!listing) {
    req.flash("error", "Stay not found.");
    return res.redirect("/listings");
  }

  if (!listing.isAvailable) {
    req.flash("error", "This stay is currently not available.");
    return res.redirect(`/listings/${listingId}`);
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (isNaN(checkInDate) || isNaN(checkOutDate)) {
    req.flash("error", "Invalid dates provided.");
    return res.redirect(`/listings/${listingId}`);
  }

  if (checkInDate >= checkOutDate) {
    req.flash("error", "Check-out date must be after check-in date.");
    return res.redirect(`/listings/${listingId}`);
  }

  if (checkInDate < new Date().setHours(0,0,0,0)) {
    req.flash("error", "Check-in date cannot be in the past.");
    return res.redirect(`/listings/${listingId}`);
  }

  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  const totalPrice = listing.price * nights;

  const booking = new Booking({
    user: req.session.user._id,
    listing: listingId,
    checkIn: checkInDate,
    checkOut: checkOutDate,
    guests: Number(guests),
    totalPrice,
    specialRequests: specialRequests || "",
    status: "Confirmed",
  });

  await booking.save();
  req.flash("success", `Booking confirmed! ₹${totalPrice.toLocaleString("en-IN")} for ${nights} night${nights > 1 ? "s" : ""} 🎊`);
  res.redirect("/bookings/history");
});

// GET /bookings/history
exports.history = wrapAsync(async (req, res) => {
  const bookings = await Booking.find({ user: req.session.user._id })
    .populate("listing")
    .sort({ createdAt: -1 });
  res.render("bookings/history", { bookings, title: "My Bookings" });
});

// POST /bookings/:id/cancel
exports.cancel = wrapAsync(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    req.flash("error", "Booking not found.");
    return res.redirect("/bookings/history");
  }

  // Allow user or admin to cancel
  if (
    booking.user.toString() !== req.session.user._id.toString() &&
    !req.session.user.isAdmin
  ) {
    req.flash("error", "You are not authorized to cancel this booking.");
    return res.redirect("/bookings/history");
  }

  if (booking.status === "Cancelled") {
    req.flash("error", "Booking is already cancelled.");
    return res.redirect("/bookings/history");
  }

  booking.status = "Cancelled";
  await booking.save();
  req.flash("success", "Booking cancelled successfully.");
  res.redirect("/bookings/history");
});

// Admin: All Bookings
exports.adminBookings = wrapAsync(async (req, res) => {
  const bookings = await Booking.find()
    .populate("user", "name email")
    .populate("listing", "title city")
    .sort({ createdAt: -1 });
  res.render("admin/bookings", { bookings, title: "Admin - All Bookings" });
});
