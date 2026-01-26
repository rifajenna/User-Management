import express from "express";
import * as adminController from "../controller/adminController.js";
import * as adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get('/login',adminMiddleware.isLogged,adminController.loginPage);

router.post('/login',adminMiddleware.isLogged,adminController.loginVerification);

router.get("/dashboard",adminMiddleware.noAdmin,adminController.dashboardPage);

router.patch("/user/:action/:id",adminMiddleware.noAdmin,adminController.submitAction);

router.post("/logout",adminMiddleware.noAdmin,adminController.adminLogout);




export default router;
