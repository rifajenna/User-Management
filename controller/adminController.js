import Admin from "../models/adminModel.js";

export const loginPage = (req,res)=>{
    res.render("admin/login");
} 

export const dashboardPage = (req,res) => {
    res.render("admin/dashboard");
} 
