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

export { getCurrentUser, updateCurrentUser };