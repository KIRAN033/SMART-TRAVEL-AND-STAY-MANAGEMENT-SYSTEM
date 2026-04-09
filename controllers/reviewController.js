const Review = require("../models/review");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");

// POST /listings/:id/reviews
exports.create = wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    req.flash("error", "Stay not found.");
    return res.redirect("/listings");
  }

  const { rating, comment } = req.body;

  if (!rating || !comment) {
    req.flash("error", "Rating and comment are required.");
    return res.redirect(`/listings/${req.params.id}`);
  }

  const ratingNum = Number(rating);
  if (ratingNum < 1 || ratingNum > 5) {
    req.flash("error", "Rating must be between 1 and 5.");
    return res.redirect(`/listings/${req.params.id}`);
  }

  // Prevent duplicate reviews from same user
  const existing = await Review.findOne({
    user: req.session.user._id,
    listing: listing._id,
  });
  if (existing) {
    req.flash("error", "You have already reviewed this property.");
    return res.redirect(`/listings/${req.params.id}`);
  }

  const review = new Review({
    user: req.session.user._id,
    listing: listing._id,
    rating: ratingNum,
    comment: comment.trim(),
  });

  await review.save();
  listing.reviews.push(review._id);

  // Recalculate average rating
  const allReviews = await Review.find({ listing: listing._id });
  const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
  listing.rating = Math.round(avg * 10) / 10;
  listing.totalRatings = allReviews.length;
  await listing.save();

  req.flash("success", "Review added! Thank you 🙏");
  res.redirect(`/listings/${listing._id}`);
});

// DELETE /listings/:id/reviews/:reviewId
exports.delete = wrapAsync(async (req, res) => {
  const { id, reviewId } = req.params;

  const review = await Review.findById(reviewId);
  if (!review) {
    req.flash("error", "Review not found.");
    return res.redirect(`/listings/${id}`);
  }

  // Only the reviewer or admin can delete
  if (
    review.user.toString() !== req.session.user._id.toString() &&
    !req.session.user.isAdmin
  ) {
    req.flash("error", "You are not authorized to delete this review.");
    return res.redirect(`/listings/${id}`);
  }

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  // Recalculate rating after deletion
  const listing = await Listing.findById(id);
  if (listing) {
    const allReviews = await Review.find({ listing: id });
    listing.totalRatings = allReviews.length;
    listing.rating = allReviews.length > 0
      ? Math.round((allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length) * 10) / 10
      : 0;
    await listing.save();
  }

  req.flash("success", "Review deleted.");
  res.redirect(`/listings/${id}`);
});
