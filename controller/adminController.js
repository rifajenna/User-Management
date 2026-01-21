import Admin from "../models/adminModel.js";
import User from "../models/userModel.js";

export const loginPage = (req,res)=>{
    res.render("admin/login");
}