import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

/*
 @desc   Register new user
 @route  POST /register
 @access Public
*/
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        // Basic validations
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        if (name.trim().length < 3) {
            return res.status(400).json({ message: "Name must be at least 3 characters" });
        }

        if (!email.includes("@")) {
            return res.status(400).json({ message: "Invalid email" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        // Check if email already exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email is already registered" });
        }

        //Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Save user
        const newUser = new userModel({
            name: name,
            email: email,
            password: hashedPassword
        })

        const registeredUser = await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            registeredUser
        });

    }
    catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}

/*
 @desc   Login user
 @route  POST /login
 @access Public
*/
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        //Create JWT
        const accessToken = jwt.sign({
            userId: user._id,
            email: user.email
        }, "SECRETKEY", { expiresIn: "1h" });

        res.status(200).json({
            message: "Login successful",
            accessToken
        })
    }
    catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}