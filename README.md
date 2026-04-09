# 🏨 STASMS — Smart Travel & Stay Management System

A full-stack hotel & stay booking platform built with **Node.js, Express, MongoDB, EJS**
— styled like Airbnb, with Indian hotels & ₹ pricing.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd STASMS
npm install
```

### 2. Configure Environment
Edit `.env`:
```env
MONGO_URL=mongodb://127.0.0.1:27017/stasms
SESSION_SECRET=your_super_secret_key
PORT=3000
```

### 3. Seed the Database (Indian Hotels + Demo Users)
```bash
node seed.js
```

### 4. Start the Server
```bash
node app.js
# or with hot-reload:
npm run dev
```

Open → **http://localhost:3000**

---

## 🔑 Demo Login Credentials

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@stasms.in     | admin123  |
| User  | user@stasms.in      | user123   |

---

## 🎯 Features

### 👤 User
- Register & Login (session-based)
- Search hotels by location, city, state
- Filter by price range, rating, category
- Sort (price asc/desc, top rated)
- View full hotel details + amenities
- Book hotel (check-in, check-out, guests)
- Auto price calculator
- Cancel bookings
- View booking history with stats
- Add star ratings + written reviews
- Delete own reviews

### 🛠️ Admin
- Add / Edit / Delete listings
- Manage all bookings (admin panel)
- View all users
- Toggle availability on/off

---

## 📁 Project Structure

```
STASMS/
├── models/          # Mongoose schemas
│   ├── user.js
│   ├── listing.js
│   ├── booking.js
│   └── review.js
├── controllers/     # Business logic
│   ├── listingController.js
│   ├── userController.js
│   ├── bookingController.js
│   └── reviewController.js
├── routes/          # Express routers
├── views/           # EJS templates
│   ├── layouts/
│   ├── partials/    # Navbar, Footer
│   ├── listings/    # index, show, new, edit
│   ├── users/       # login, register, profile
│   ├── bookings/    # history
│   └── admin/       # listings, bookings, users
├── middleware/      # Auth middleware
├── public/
│   ├── css/style.css
│   └── js/main.js
├── utils/wrapAsync.js
├── app.js
├── seed.js
└── .env
```

---

## 🏨 Seeded Indian Properties

| Property                      | City          | State           | Price/Night |
|-------------------------------|---------------|-----------------|-------------|
| The Leela Palace Jaipur       | Jaipur        | Rajasthan       | ₹18,500     |
| Taj Mahal Palace Mumbai       | Mumbai        | Maharashtra     | ₹25,000     |
| Kumarakom Lake Resort         | Kottayam      | Kerala          | ₹12,000     |
| Wildflower Hall Shimla        | Shimla        | Himachal Pradesh| ₹22,000     |
| Treehouse Hideaway Bandhavgarh| Umaria        | Madhya Pradesh  | ₹8,500      |
| Fort Barwara Rajasthan        | Sawai Madhopur| Rajasthan       | ₹35,000     |
| Zostel Goa North              | Panaji        | Goa             | ₹999        |
| Ananda in the Himalayas       | Rishikesh     | Uttarakhand     | ₹45,000     |
| Sasan Gir Forest Lodge        | Junagadh      | Gujarat         | ₹5,500      |
| Rambagh Palace Jaipur         | Jaipur        | Rajasthan       | ₹42,000     |
| Beach House Varkala           | Thiruvananthapuram | Kerala    | ₹3,200      |
| Snow Valley Resorts Manali    | Manali        | Himachal Pradesh| ₹6,800      |

---

## 🛠️ Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | Node.js + Express       |
| Database | MongoDB + Mongoose      |
| Views    | EJS                     |
| Auth     | express-session + bcrypt|
| Styling  | Custom CSS (Airbnb-like)|
| Icons    | Font Awesome 6          |
| Fonts    | Playfair Display + DM Sans |

---

## 🔐 Security
- Passwords hashed with **bcryptjs** (12 salt rounds)
- Session-based auth with **express-session**
- Admin-only routes protected by middleware
- Method override for PUT/DELETE from HTML forms
- wrapAsync for clean error propagation

---

Made with ❤️ in India | All prices in ₹ INR
"# SMART-TRAVEL-AND-STAY-MANAGEMENT-SYSTEM" 
