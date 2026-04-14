import deviceModel from "../models/device.model.js";

async function createDevice(req, res) {
    try {
        const { name, status, temperature, humidity } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "name is required"
            });
        }

        const allowedStatus = ["on", "off"];

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const device = await deviceModel.create({
            name,
            status,
            temperature,
            humidity,
            createdBy: req.user.userId // createdBy links device to user (relationship). we store createdBy because of Ownership + filtering + access control
        })

        return res.status(201).json({
            message: "Device created successfully",
            device
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function getDevices(req, res) {
    try {
        const devices = await deviceModel.find()
        .populate("createdBy", "name email role") // Replaces createdBy ObjectId with actual user data, we use populate to join related data.
        .lean(); // Returns plain JS objects instead of Mongoose docs.

        return res.status(200).json({
            message: "Devices fetched successfully",
            count: devices.length,
            devices: devices
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function updateDevice(req, res) {
    try {
        const deviceId = req.params.id;

        const { name } = req.body;

        if (name === undefined) {
            return res.status(400).json({
                message: "Please provide name to update"
            });
        }

        const updateData = {};
        if (name !== undefined) updateData.name = name;

        const updatedDevice = await deviceModel.findByIdAndUpdate(
            deviceId,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedDevice) {
            return res.status(404).json({
                message: "Device not found"
            });
        }

        return res.status(200).json({
            message: "Device updated successfully",
            device: updatedDevice
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function deleteDevice(req, res) {
    try {
        const deviceId = req.params.id;

        const deletedDevice = await deviceModel.findByIdAndDelete(deviceId);

        if (!deletedDevice) {
            return res.status(404).json({
                message: "Device does not exists"
            });
        }

        return res.status(200).json({
            message: "Device deleted successfully",
            deviceId: deviceId
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function updateDeviceStatus(req, res) {
    try {
        const deviceId = req.params.id;

        const { status } = req.body;

        if (status !== undefined && status !== "on" && status !== "off") {
            return res.status(400).json({
                message: "Status must be 'on' or 'off'"
            });
        }

        const device = await deviceModel.findById(deviceId);

        if (!device) {
            return res.status(404).json({
                message: "Device not found"
            });
        }

        // we are not using findByIdAndUpdate because we want middleware/hooks to run, modify multiple fields, More control.
        device.status = status;
        await device.save();

        return res.status(200).json({
            message: `Device turned ${status}`,
            device: device
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function simulateDevice(req, res) {
  try {
    const devices = await deviceModel.find();

    for (let device of devices) {
      device.temperature = Math.floor(Math.random() * 10) + 20; // 20–30
      device.humidity = Math.floor(Math.random() * 20) + 40;   // 40–60
      device.updatedAt = new Date();

      await device.save();
    }

    res.json({ message: "Simulated data updated" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Simulation failed" });
  }
};

export { createDevice, getDevices, updateDevice, deleteDevice, updateDeviceStatus, simulateDevice };