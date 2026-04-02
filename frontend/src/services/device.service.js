async function getDevices() {
    try {
        const res = await fetch("http://localhost:3000/api/devices", {
            method: "GET",
            credentials: "include", // VERY IMPORTANT for cookies
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to fetch devices");
        }

        return data;
    } catch (error) {
        console.log("Error fetching devices:", error.message);
        return null;
    }
};

async function toggleDeviceStatus(id, currentStatus) {
    try {
        const newStatus = currentStatus === "on" ? "off" : "on";

        const res = await fetch(`http://localhost:3000/api/devices/${id}/status`, {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ status: newStatus }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to toggle status");
        }

        return data;
    } catch (error) {
        console.log("Error toggling device:", error.message);
        return null;
    }
};

async function createDevice(deviceData) {
    try {
        const res = await fetch("http://localhost:3000/api/devices", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(deviceData),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to create device");
        }

        return data;
    } catch (error) {
        console.log("Error creating device:", error.message);
        return null;
    }
};

async function updateDeviceName(id, name) {
    try {
        const res = await fetch(`http://localhost:3000/api/devices/${id}`, {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to update device");
        }

        return data;
    } catch (error) {
        console.log("Error updating device:", error.message);
        return null;
    }
};

async function deleteDevice(id) {
    try {
        const res = await fetch(`http://localhost:3000/api/devices/${id}`, {
            method: "DELETE",
            credentials: "include",
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to delete device");
        }

        return data;
    } catch (error) {
        console.log("Error deleting device:", error.message);
        return null;
    }
};

export { getDevices, toggleDeviceStatus, createDevice, updateDeviceName, deleteDevice };