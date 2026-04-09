const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const { isLoggedIn, isAdmin } = require("../middleware");

router.get("/register", ctrl.registerForm);
router.post("/register", ctrl.register);
router.get("/login", ctrl.loginForm);
router.post("/login", ctrl.login);
router.post("/logout", ctrl.logout);
router.get("/profile", isLoggedIn, ctrl.profile);
router.get("/admin/users", isLoggedIn, isAdmin, ctrl.adminUsers);

module.exports = router;
