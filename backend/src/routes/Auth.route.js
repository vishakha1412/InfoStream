import { register } from "../controllers/Auth.controller.js";
import { login } from "../controllers/Auth.controller.js";
import express from "express";

const router=express.Router();

router.post("/register",register);
router.post("/login",login);

export default router;