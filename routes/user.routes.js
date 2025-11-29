import express from "express";
import { login, register } from "../controllers/user.controller.js";

const router = express.Router();

/*
 @route POST /register
 @desc Register a new user
 @access Public
*/
router.post("/register", register);

/*
 @route POST /login
 @desc Login user and return JWT token
 @access Public
*/
router.post("/login", login);

export default router;