const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/bookingController");
const { isLoggedIn, isAdmin } = require("../middleware");

router.post("/", isLoggedIn, ctrl.create);
router.get("/history", isLoggedIn, ctrl.history);
router.post("/:id/cancel", isLoggedIn, ctrl.cancel);
router.get("/admin", isLoggedIn, isAdmin, ctrl.adminBookings);

module.exports = router;
