import mongoose from "mongoose";
import userModel from "../models/user.model.js";

async function getCurrentUser(req, res) {
    try {
        const userId = req.user.userId;

        const user = await userModel.findById(userId).select("-password");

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

        const updatedData = {};

        if (name) updatedData.name = name;
        if (email) updatedData.email = email;

        const updatedUser = await userModel.findByIdAndUpdate(userId, updatedData, { returnDocument: "after" }).select("-password");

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

        const isValid = mongoose.Types.ObjectId.isValid(userId);

        if (!isValid) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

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
            userId: userId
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
            { returnDocument: "after", runValidators: true }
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