const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/listingController");
const { isLoggedIn, isAdmin } = require("../middleware");

// Home redirect
router.get("/", (req, res) => res.redirect("/listings"));

// Listings
router.get("/listings", ctrl.index);
router.get("/listings/new", isLoggedIn, isAdmin, ctrl.newForm);
router.post("/listings", isLoggedIn, isAdmin, ctrl.create);
router.get("/listings/:id", ctrl.show);
router.get("/listings/:id/edit", isLoggedIn, isAdmin, ctrl.editForm);
router.put("/listings/:id", isLoggedIn, isAdmin, ctrl.update);
router.delete("/listings/:id", isLoggedIn, isAdmin, ctrl.delete);

// Admin
router.get("/admin/listings", isLoggedIn, isAdmin, ctrl.adminListings);

module.exports = router;
