import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken";

async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password){
            return res.status(400).json({
                message: "name, email and password are all required"
            })
        }

        // checking if user already exists
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists",
            })
        }

        // creating user
        const user = await userModel.create({
            name,
            email,
            password
        });

        return res.status(201).json({
            message: "User registered successfully",
            id: user._id,
            email: user.email,
            name: user.name
        })
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        })
    }
}

async function loginUser(req, res) {
    try {
        // 1. Extract input
        const { email, password } = req.body;

        // 2. Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false, // using success for frontend conveneince
                message: "Email and password are required"
            });
        }

        // 3. Find user (include password explicitly)
        const user = await userModel.findOne({ email }).select("+password");

        // 4. Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 5. Compare password (handled in model)
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 6. Generate JWT (include role for RBAC 🔥)
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "3d" }
        );

        // 7. Set cookie (secure config)
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // only HTTPS in prod
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000 // 3 days
        });

        // 8. Send response (NO token in body ❌)
        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

export { registerUser, loginUser };