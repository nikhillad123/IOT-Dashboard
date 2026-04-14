import mongoose from "mongoose"; // To validate MongoDB ObjectId before querying (avoids crashes)
import userModel from "../models/user.model.js";

async function getCurrentUser(req, res) {
    try {
        const userId = req.user.userId; // comes from JWT middleware, we can use params but user should only be able to access its own data.

        const user = await userModel.findById(userId).select("-password"); // .select("-password") -> exclude sensitive data, security best practise

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function updateCurrentUser(req, res) {
    try {
        const userId = req.user.userId;

        const { name, email } = req.body;

        if (!name && !email) {
            return res.status(400).json({
                message: "name and email both are required"
            });
        }

        // we have not pass req.body because it prevent unwanted fields update (security)
        const updatedData = {};

        if (name) updatedData.name = name;
        if (email) updatedData.email = email;

        const updatedUser = await userModel.findByIdAndUpdate(
            userId, 
            updatedData, 
            { returnDocument: "after" } // Returns updated doc
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await userModel.find().select("-password");

        return res.status(200).json({
            message: "All users information",
            count: users.length,
            users: users
        })

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function deleteUser(req, res) {
    try {
        const userId = req.params.id;
        const adminId = req.user.userId;

        // prevents invalid queries, server crashes
        // if not validated then mongoose may throw CastError
        const isValid = mongoose.Types.ObjectId.isValid(userId);

        if (!isValid) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        // Prevent admin locking themselves out
        if (adminId.toString() === userId) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        const deletedUser = await userModel.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User does not exists"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully",
            userId: userId // Only returning ID (clean response)
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function updateUserRole(req, res) {
    try {
        const userId = req.params.id;
        const adminId = req.user.userId;

        const { role } = req.body;

        if (!role) {
            return res.status(400).json({
                message: "Role is required"
            });
        }

        const isValid = mongoose.Types.ObjectId.isValid(userId);

        if (!isValid) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const allowedRoles = ["admin", "operator", "viewer"];

        // Prevents invalid roles
        // we have not allowed any strings because of Security + data consistency
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        if (adminId.toString() === userId) {
            return res.status(400).json({
                message: "You cannot change your own role"
            });
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            { role },
            { returnDocument: "after", runValidators: true } // "runValidators: true" Ensures schema validation runs
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

export { getCurrentUser, updateCurrentUser, getAllUsers, deleteUser, updateUserRole };