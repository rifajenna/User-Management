import express from "express";
import * as userController from "../controller/userController.js";
import * as userMiddleware from "../middleware/userMiddleware.js";

const router = express.Router();  

router.use(userMiddleware.checkBlockedUser);

router.get("/login",userMiddleware.isLogged,userController.userlogin);

router.post("/login",userMiddleware.isLogged,userController.loginUser);

router.get("/signup",userMiddleware.isLogged,userController.userSignUp);

router.post("/signup",userMiddleware.isLogged,userController.signupSubmit);

router.get("/home",userMiddleware.noUser,userController.userHome);

router.post("/logout",userMiddleware.noUser,userController.userLogout);


export default router;
