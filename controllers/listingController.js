const Listing = require("../models/listing");
const Booking = require("../models/booking");
const Review = require("../models/review");
const wrapAsync = require("../utils/wrapAsync");

// GET /listings
exports.index = wrapAsync(async (req, res) => {
  const { location, minPrice, maxPrice, minRating, category, sort } = req.query;
  let filter = {};

  if (location && location.trim()) {
    filter.$or = [
      { city: { $regex: location.trim(), $options: "i" } },
      { state: { $regex: location.trim(), $options: "i" } },
      { location: { $regex: location.trim(), $options: "i" } },
    ];
  }
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (minRating) filter.rating = { $gte: Number(minRating) };
  if (category) filter.category = category;

  let sortObj = {};
  if (sort === "price_asc") sortObj.price = 1;
  else if (sort === "price_desc") sortObj.price = -1;
  else if (sort === "rating") sortObj.rating = -1;
  else sortObj.createdAt = -1;

  const listings = await Listing.find(filter).sort(sortObj);
  res.render("listings/index", { listings, query: req.query, title: "All Stays" });
});

// GET /listings/new
exports.newForm = (req, res) => {
  res.render("listings/new", { title: "Add New Stay" });
};

// POST /listings
exports.create = wrapAsync(async (req, res) => {
  const { title, description, price, location, city, state, image, amenities, category, maxGuests } = req.body;

  if (!title || !description || !price || !location || !city || !state) {
    req.flash("error", "All required fields must be filled.");
    return res.redirect("/listings/new");
  }

  const amenitiesArr = amenities ? amenities.split(",").map(a => a.trim()).filter(Boolean) : [];

  const listing = new Listing({
    title, description, price: Number(price), location, city, state,
    image: image || undefined,
    category: category || "Hotel",
    maxGuests: Number(maxGuests) || 2,
    amenities: amenitiesArr,
    owner: req.session.user._id,
  });

  await listing.save();
  req.flash("success", "New stay listed successfully! 🎉");
  res.redirect(`/listings/${listing._id}`);
});

// GET /listings/:id
exports.show = wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id)
    .populate({ path: "reviews", populate: { path: "user", select: "name" } })
    .populate("owner", "name email");

  if (!listing) {
    req.flash("error", "Stay not found.");
    return res.redirect("/listings");
  }
  res.render("listings/show", { listing, title: listing.title });
});

// GET /listings/:id/edit
exports.editForm = wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    req.flash("error", "Stay not found.");
    return res.redirect("/listings");
  }
  res.render("listings/edit", { listing, title: "Edit Stay" });
});

// PUT /listings/:id
exports.update = wrapAsync(async (req, res) => {
  const { title, description, price, location, city, state, image, amenities, category, maxGuests, isAvailable } = req.body;
  const amenitiesArr = amenities ? amenities.split(",").map(a => a.trim()).filter(Boolean) : [];

  await Listing.findByIdAndUpdate(req.params.id, {
    title, description, price: Number(price), location, city, state,
    image, category, maxGuests: Number(maxGuests),
    amenities: amenitiesArr,
    isAvailable: isAvailable === "on" || isAvailable === true,
  }, { new: true });

  req.flash("success", "Stay updated successfully!");
  res.redirect(`/listings/${req.params.id}`);
});

// DELETE /listings/:id
exports.delete = wrapAsync(async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
  await Booking.deleteMany({ listing: req.params.id });
  await Review.deleteMany({ listing: req.params.id });
  req.flash("success", "Stay deleted successfully.");
  res.redirect("/listings");
});

// Admin: All Listings
exports.adminListings = wrapAsync(async (req, res) => {
  const listings = await Listing.find().populate("owner", "name").sort({ createdAt: -1 });
  res.render("admin/listings", { listings, title: "Admin - Manage Stays" });
});
