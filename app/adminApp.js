import "dotenv/config"
import express from "express";
import session from "express-session";
import nocache from "nocache";

import adminRoutes from "../routes/adminRoutes.js";

const adminApp = express();

adminApp.use(nocache());
adminApp.use(express.json());
adminApp.use(express.urlencoded({ extended: true }));

adminApp.use(
  session({
    name: "admin.sid",
    secret: process.env.ADMIN_SESSION_SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 2,
      httpOnly: true,
      path: "/admin",
    },
  }),
);

adminApp.use("/", adminRoutes);

export default adminApp;
