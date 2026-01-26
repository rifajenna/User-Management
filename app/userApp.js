import "dotenv/config"
import express from "express";
import session from "express-session";
import nocache from "nocache";

import userRoutes from "../routes/userRoutes.js";

const userApp = express();

userApp.use(nocache());
// userApp.use(express.json());
// userApp.use(express.urlencoded({ extended: true }));

userApp.use(
  session({
    name: "user.sid",
    secret: process.env.USER_SESSION_SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 2,
      httpOnly: true,
      path: "/user",
    },
  }),
);

userApp.use("/", userRoutes);

export default userApp;