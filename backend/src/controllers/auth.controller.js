import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"; // Stateless authentication, no need to store sessions on server.

async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body; // we are avoiding req.body.name to be used repeatedly.

        if (!name || !email || !password){ // validation
            return res.status(400).json({
                message: "name, email and password are all required"
            })
        }

        // checking if user already exists, it prevents duplicates.
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ // status 409 - resource conflict
                message: "User already exists",
            })
        }

        // creating user
        const user = await userModel.create({
            name,
            email,
            password
        });

        return res.status(201).json({ // status 201 - resource created
            message: "User registered successfully",
            id: user._id,
            email: user.email,
            name: user.name
        })
    } catch (error) {
        return res.status(500).json({ // status 500 - unexpected errors
            message: "Something went wrong",
            error: error.message
        })
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false, // using success for frontend conveneince
                message: "Email and password are required"
            });
        }

        // Password is hidden by default in schema (select: false), .select("+password") explicitly includes it
        // why hide ? -> Prevent accidental exposure
        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({ // status 401 - unauthorized
                success: false,
                message: "Invalid email or password"
            });
        }

        // comparePassword is a custom method used in Schema, it used bcrypt internally.
        // not comparing directly because of password is hashed.
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

         // generate JWT
        const token = jwt.sign(
            {                    // payload
                userId: user._id,
                role: user.role  // included role for future authorisation
            },
            process.env.JWT_SECRET, // secret
            { expiresIn: "3d" } // options - for security included expiry date.
        );

        res.cookie("token", token, {
            httpOnly: true, // JS cannot access (prevents XSS)
            secure: process.env.NODE_ENV === "production", // HTTPS only in production
            sameSite: "strict", // CSRF protection
            maxAge: 3 * 24 * 60 * 60 * 1000 // expire in 3 days
        });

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

async function getMe(req, res) {
    try {
        res.status(200).json({
            success: true,
            user: req.user // the req.user comes from middleware decodes JWT and attaches user
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Not authenticated"
        });
    }
}

async function logoutUser(req, res) {
    // Removes JWT cookie -> logs user out
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
}

export { registerUser, loginUser, getMe, logoutUser };