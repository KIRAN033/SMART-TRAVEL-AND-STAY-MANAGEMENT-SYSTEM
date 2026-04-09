module.exports.isLoggedIn = (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "You must be logged in to continue.");
    return res.redirect("/user/login");
  }
  next();
};

module.exports.isAdmin = (req, res, next) => {
  if (!req.session.user || !req.session.user.isAdmin) {
    req.flash("error", "Access denied. Admin only.");
    return res.redirect("/listings");
  }
  next();
};

module.exports.isOwner = (Model) => async (req, res, next) => {
  const doc = await Model.findById(req.params.id);
  if (!doc) {
    req.flash("error", "Resource not found.");
    return res.redirect("/listings");
  }
  if (
    !req.session.user ||
    (doc.owner && doc.owner.toString() !== req.session.user._id.toString() &&
      !req.session.user.isAdmin)
  ) {
    req.flash("error", "You do not have permission.");
    return res.redirect("/listings");
  }
  next();
};
