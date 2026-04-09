const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/reviewController");
const { isLoggedIn } = require("../middleware");

router.post("/:id/reviews", isLoggedIn, ctrl.create);
router.delete("/:id/reviews/:reviewId", isLoggedIn, ctrl.delete);

module.exports = router;
