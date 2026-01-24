import express from "express";
import * as adminController from "../controller/adminController.js";

const router = express.Router();

router.get('/login',adminController.loginPage);

router.get("/dashboard",adminController.dashboardPage);

export default router;
