import Admin from "../models/adminModel.js";
import bcrypt from "bcrypt";
import User from "../models/userModel.js";

export const loginPage = (req, res) => {
  res.render("admin/login");
};

export const loginVerification = async (req, res) => {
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

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "No admin found with this email",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect Password",
      });
    }

    req.session.admin = {
      email,
      name: admin.name,
    };

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      redirect: "/admin/dashboard",
    });
  } catch (err) {
    console.error("Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
};

export const dashboardPage = async (req, res) => {
  try {
    const adminDetails = req.session.admin;

    const users = await User.find().sort({ createdAt: -1 }).lean();

    res.render("admin/dashboard", {
      adminDetails,
      users,
    });
  } catch (err) {
    console.error("Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
};

export const adminLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.redirect("/admin/dashboard");
    }

    res.clearCookie("admin.sid", { path: "/admin" });
    res.redirect("/admin/login");
  });
};

export const submitAction = async (req, res) => {
  try {
    const action = req.params.action;
    const id = req.params.id;

    if (!action || !id) {
      return res.status(400).json({
        success: false,
        message: "Invalid request",
      });
    }

    const user = await User.findById(id);

    if (action === "block") {
      user.is_blocked = true;
      user.save();
      return res.status(200).json({
        success: true,
        message: "User blocked successfully",
        action,
      });
    }

    if (action === "unblock") {
      user.is_blocked = false;
      user.save();
      return res.status(200).json({
        success: true,
        message: "User unblocked successfully",
        action,
      });
    }

    if (action === "remove") {
      await User.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: "User removed successfully",
        action,
      });
    }
  } catch (err) {
    console.error("Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
};
