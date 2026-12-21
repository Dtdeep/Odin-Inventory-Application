export const isAuth = async (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.render("unauthorized", {
      error: "You are not authorized to view this route, you need to login",
    });
  }
};

