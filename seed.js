require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Listing = require("./models/listing");

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/stasms";

const listings = [
  {
    title: "The Leela Palace Jaipur",
    description: "A magnificent palace hotel set amidst 8 acres of Mughal gardens in the Pink City. Experience royal Rajasthani hospitality with luxurious rooms, world-class dining and an award-winning spa. Each suite is adorned with intricate frescoes and traditional mirror work.",
    price: 18500,
    location: "Amber Fort Road, Civil Lines",
    city: "Jaipur",
    state: "Rajasthan",
    category: "Heritage",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    amenities: ["Swimming Pool", "Spa", "Free WiFi", "Restaurant", "Bar", "Concierge", "Room Service", "Valet Parking"],
    rating: 4.9,
    totalRatings: 312,
    isAvailable: true,
  },
  {
    title: "Taj Mahal Palace Mumbai",
    description: "An iconic landmark of India since 1903, the Taj Mahal Palace stands as a symbol of India's rich heritage and welcoming culture. Located at the Gateway of India, this legendary hotel offers breathtaking views of the Arabian Sea and unmatched luxury.",
    price: 25000,
    location: "Apollo Bunder, Colaba",
    city: "Mumbai",
    state: "Maharashtra",
    category: "Hotel",
    maxGuests: 3,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    amenities: ["Sea View", "Pool", "Spa", "Multiple Restaurants", "Bar", "Butler Service", "WiFi", "Fitness Centre"],
    rating: 4.8,
    totalRatings: 879,
    isAvailable: true,
  },
  {
    title: "Kumarakom Lake Resort",
    description: "Nestled on the banks of the enchanting Vembanad Lake in God's Own Country, this luxury resort offers traditional Kerala architecture with modern amenities. Experience ayurvedic treatments, backwater cruises, and authentic Kerala cuisine.",
    price: 12000,
    location: "Kumarakom North P.O.",
    city: "Kottayam",
    state: "Kerala",
    category: "Resort",
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    amenities: ["Lake View", "Infinity Pool", "Ayurveda Spa", "Houseboat Ride", "WiFi", "Restaurant", "Yoga", "Cycling"],
    rating: 4.7,
    totalRatings: 456,
    isAvailable: true,
  },
  {
    title: "Wildflower Hall Shimla",
    description: "Set amidst cedar forest in the Himalayan foothills at an altitude of 8,250 feet, this former residence of Lord Kitchener is now one of Oberoi's finest properties. Crystal clear mountain streams, breathtaking Himalayan vistas and a world-class spa await.",
    price: 22000,
    location: "Chharabra, Mashobra",
    city: "Shimla",
    state: "Himachal Pradesh",
    category: "Resort",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    amenities: ["Mountain View", "Heated Pool", "Spa", "Trekking", "WiFi", "Restaurant", "Fireplace Suites", "Tennis"],
    rating: 4.8,
    totalRatings: 234,
    isAvailable: true,
  },
  {
    title: "Treehouse Hideaway Bandhavgarh",
    description: "Experience the magic of India's forests from luxury treehouses overlooking Bandhavgarh National Park. Fall asleep to jungle sounds, wake up to birdsong, and embark on thrilling tiger safaris. A perfect blend of adventure and comfort in the heart of nature.",
    price: 8500,
    location: "Village Tala, Bandhavgarh",
    city: "Umaria",
    state: "Madhya Pradesh",
    category: "Villa",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?w=800&q=80",
    amenities: ["Jungle View", "Safari", "Bonfire", "Organic Meals", "WiFi", "Nature Walks", "Bird Watching"],
    rating: 4.6,
    totalRatings: 189,
    isAvailable: true,
  },
  {
    title: "Fort Barwara Rajasthan",
    description: "A 700-year-old medieval fort that has been lovingly restored into a luxury hotel. This magnificent structure in the Hadoti region of Rajasthan offers an authentic royal living experience with majestic courtyards, temples within the premises and regal architecture.",
    price: 35000,
    location: "Barwara Village, Sawai Madhopur Road",
    city: "Sawai Madhopur",
    state: "Rajasthan",
    category: "Heritage",
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1624435258568-5a28498c25f1?w=800&q=80",
    amenities: ["Fort Architecture", "Pool", "Spa", "Jungle Safari", "Cultural Programs", "WiFi", "Fine Dining", "Yoga"],
    rating: 4.9,
    totalRatings: 127,
    isAvailable: true,
  },
  {
    title: "Zostel Goa North",
    description: "India's most-loved hostel chain brings you a vibrant, social stay experience in North Goa. Perfectly located for beach hopping, the hostel features beautiful dorms, private rooms, a happening common area, and regular events to help you meet fellow travellers.",
    price: 999,
    location: "Anjuna Beach Road",
    city: "Panaji",
    state: "Goa",
    category: "Hostel",
    maxGuests: 1,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    amenities: ["Beach Access", "WiFi", "Common Kitchen", "Locker", "Events", "Travel Desk", "Cafe"],
    rating: 4.3,
    totalRatings: 2341,
    isAvailable: true,
  },
  {
    title: "Ananda in the Himalayas",
    description: "The world's finest destination spa, set in a 100-acre Maharaja's Palace Estate in Narendra Nagar above the sacred towns of Rishikesh and Haridwar. Experience transformative Ayurveda, Yoga and Vedanta programmes with breathtaking Himalayan and Ganges views.",
    price: 45000,
    location: "The Palace Estate, Narendra Nagar",
    city: "Rishikesh",
    state: "Uttarakhand",
    category: "Resort",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    amenities: ["Himalayan View", "Spa", "Yoga", "Meditation", "Pool", "Organic Restaurant", "Ayurveda", "Gym"],
    rating: 4.9,
    totalRatings: 567,
    isAvailable: true,
  },
  {
    title: "Sasan Gir Forest Lodge",
    description: "The only natural habitat of the Asiatic Lion, Gir National Park is one of India's most extraordinary wildlife sanctuaries. Stay in comfortable cottages amidst nature and enjoy guided jeep safaris through the forest. Spot lions, leopards, hyenas and 300+ bird species.",
    price: 5500,
    location: "Sasan Village, Gir Forest",
    city: "Junagadh",
    state: "Gujarat",
    category: "Homestay",
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    amenities: ["Wildlife Safari", "Bonfire", "Local Meals", "Bird Watching", "Nature Walks", "Guided Tours"],
    rating: 4.5,
    totalRatings: 345,
    isAvailable: true,
  },
  {
    title: "Rambagh Palace Jaipur",
    description: "Once the home of the Maharaja of Jaipur, the Rambagh Palace is a jewel of Rajasthan set amid 47 acres of manicured gardens. Today it's one of the world's great palace hotels, offering an unparalleled experience of royal Indian hospitality.",
    price: 42000,
    location: "Bhawani Singh Road",
    city: "Jaipur",
    state: "Rajasthan",
    category: "Heritage",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    amenities: ["Palace Architecture", "Pool", "Spa", "Tennis", "Polo", "Fine Dining", "Elephant Safari", "WiFi"],
    rating: 4.9,
    totalRatings: 683,
    isAvailable: true,
  },
  {
    title: "Beach House Varkala",
    description: "A charming clifftop homestay overlooking the stunning Varkala Beach in Kerala. Enjoy the sound of waves, spectacular sunsets, fresh seafood and the warm hospitality of the owners. Ideal for solo travellers, couples and those seeking a peaceful coastal retreat.",
    price: 3200,
    location: "North Cliff, Varkala",
    city: "Thiruvananthapuram",
    state: "Kerala",
    category: "Homestay",
    maxGuests: 3,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    amenities: ["Sea View", "Free Breakfast", "WiFi", "Beach Access", "Yoga Terrace", "Sunset View"],
    rating: 4.4,
    totalRatings: 512,
    isAvailable: true,
  },
  {
    title: "Snow Valley Resorts Manali",
    description: "Perched amid apple orchards and pine forests at 6,500 ft in the Kullu Valley, Snow Valley offers cozy wooden chalets with magnificent views of the Beas River and snow-capped Himalayan peaks. Perfect for adventure sports enthusiasts and nature lovers.",
    price: 6800,
    location: "Old Manali, Manu Temple Road",
    city: "Manali",
    state: "Himachal Pradesh",
    category: "Resort",
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    amenities: ["Mountain View", "Bonfire", "Skiing Nearby", "River View", "Restaurant", "WiFi", "Adventure Sports"],
    rating: 4.5,
    totalRatings: 891,
    isAvailable: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Listing.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Create admin user
    const admin = new User({
      name: "Admin Sharma",
      email: "admin@stasms.in",
      password: "admin123",
      phone: "+91 98765 43210",
      isAdmin: true,
    });
    await admin.save();

    // Create regular user
    const user = new User({
      name: "Arjun Mehta",
      email: "user@stasms.in",
      password: "user123",
      phone: "+91 87654 32109",
      isAdmin: false,
    });
    await user.save();

    console.log("👤 Users created:");
    console.log("   Admin → admin@stasms.in / admin123");
    console.log("   User  → user@stasms.in  / user123");

    // Create listings
    const listingDocs = listings.map(l => ({ ...l, owner: admin._id }));
    await Listing.insertMany(listingDocs);
    console.log(`🏨 ${listings.length} Indian hotel listings created`);

    console.log("\n🎉 Database seeded successfully!");
    console.log("🚀 Run: node app.js");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
