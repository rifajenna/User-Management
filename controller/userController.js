import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const userlogin = (req, res) => {
  res.render("user/login");
};

export const userSignUp = (req, res) => {
  res.render("user/signup");
};

export const userHome = (req, res) => {
  res.render("user/home", {
    user: req.session.user,
  });
};

export const signupSubmit = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name) {
      return res.status(401).json({
        success: false,
        message: "Name is required",
      });
    }

    if (!email) {
      return res.status(401).json({
        success: false,
        message: "Email is required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    const isMatch = await User.findOne({ email });

    if (isMatch) {
      return res.status(400).json({
        success: false,
        message: "User already exist in this email",
      });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(401).json({
        success: false,
        message:
          "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.",
      });
    }
    if (confirmPassword !== password) {
      return res.status(401).json({
        success: false,
        message: "Password donot match",
      });
    }

    await User.create({
      name,
      email,
      password,
    });

    return res.status(200).json({
      success: true,
      message: "signup completed",
      redirect: "/user/login",
    });
  } catch (err) {
    console.error("Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(401).json({
        success: false,
        message: "Email is required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (!password) {
      return res.status(401).json({
        success: false,
        message: "Password is required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No user found with this email",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect Password",
      });
    }

    if (user.is_blocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked",
      });
    }

    req.session.user = {
      email,
      name: user.name,
      id: user._id,
    };

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      redirect: "/user/home",
    });
  } catch (err) {
    console.error("Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
};

export const userLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.redirect("/user/home");
    }

    res.clearCookie("user.sid", { path: "/user" });
    res.redirect("/user/login");
  });
};
