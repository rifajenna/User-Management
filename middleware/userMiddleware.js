export const isLogged = (req, res, next) => {
  if (req.session.user) {
    return res.redirect("/user/home");
  }
  next();
};

export const noUser = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect("/user/login");
  }
  next();
};
