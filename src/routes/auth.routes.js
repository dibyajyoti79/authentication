import express from "express";
import * as authController from "../controllers/auth.controller.js";
const authRouter = express.Router();

authRouter.post("/signup", authController.signup);
authRouter.get("/me", authController.getMe);
authRouter.get("/refresh-token", authController.refreshToken);

export default authRouter;
