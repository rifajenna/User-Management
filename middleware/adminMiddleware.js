export const isLogged = (req, res, next) => {
//   if (req.session.admin) {
//     return res.redirect("/admin/dashboard");
//   }
  next();
};

export const noAdmin = (req, res, next) => {
//   if (!req.session.admin) {
//     return res.redirect("/admin/login");
//   }
  next();
};
