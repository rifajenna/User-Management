import express from "express";
import * as userController from "../controller/userController.js";

const router = express.Router();

router.get("/login",userController.userlogin);

export default router;
