const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    image: {
      type: String,
      default: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    },
    amenities: [{ type: String }],
    category: {
      type: String,
      enum: ["Hotel", "Resort", "Villa", "Homestay", "Hostel", "Heritage"],
      default: "Hotel",
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalRatings: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
    maxGuests: { type: Number, default: 2 },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Review" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Listing", listingSchema);
