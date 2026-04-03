import { useEffect, useState } from "react";
import { getDevices, toggleDeviceStatus, createDevice, updateDeviceName, deleteDevice } from "../services/device.service";

function DashboardPage() {
    const [devices, setDevices] = useState([]);
    const [name, setName] = useState("");
    const [editNames, setEditNames] = useState({});

    useEffect(() => {
        const fetchDevices = async () => {
            const data = await getDevices();

            console.log("API Response:", data);

            if (data) {
                setDevices(data.devices || data);
            }
        };

        fetchDevices();
    }, []);

    // Toggle handler
    const handleToggle = async (id, currentStatus) => {
        const data = await toggleDeviceStatus(id, currentStatus);

        if (data) {
            setDevices((prevDevices) =>
                prevDevices.map((device) =>
                    device._id === id
                        ? { ...device, status: data.device.status }
                        : device
                )
            );
        }
    };

    const handleAddDevice = async () => {
        if (!name) return;

        const data = await createDevice({ name });

        if (data) {
            // add new device to UI
            setDevices((prev) => [...prev, data.device]);

            setName(""); // clear input
        }
    };

    const handleNameChange = (id, value) => {
        setEditNames((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleUpdate = async (id) => {
        const newName = editNames[id];
        if (!newName) return;

        const data = await updateDeviceName(id, newName);

        if (data) {
            setDevices((prevDevices) =>
                prevDevices.map((device) =>
                    device._id === id
                        ? { ...device, name: data.device.name }
                        : device
                )
            );
        }
    };

    const handleDelete = async (id) => {
        const data = await deleteDevice(id);

        if (data) {
            // remove device from UI
            setDevices((prevDevices) =>
                prevDevices.filter((device) => device._id !== id)
            );
        }
    };

    async function handleLogout() {
        try {
            await fetch("http://localhost:3000/api/auth/logout", {
                method: "POST",
                credentials: "include"
            });

            window.location.href = "/";

        } catch (error) {
            console.log("Logout failed");
        }
    }

    return (
        <div>
            <h1>Dashboard</h1>

            <div>
                <input
                    type="text"
                    placeholder="Enter device name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button onClick={handleAddDevice}>Add Device</button>
            </div>

            {devices.length === 0 ? (
                <p>No devices found</p>
            ) : (
                <ul>
                    {devices.map((device) => (
                        <li key={device._id}>
                            {device.name} - {device.status}

                            {/* 🔥 Toggle Button */}
                            <button onClick={() => handleToggle(device._id, device.status)}>
                                Toggle
                            </button>

                            {/* Update Name Input */}
                            <input
                                type="text"
                                placeholder="New name"
                                value={editNames[device._id] || ""}
                                onChange={(e) =>
                                    handleNameChange(device._id, e.target.value)
                                }
                            />

                            {/* Update Button */}
                            <button onClick={() => handleUpdate(device._id)}>
                                Update
                            </button>

                            {/* Delete Button */}
                            <button onClick={() => handleDelete(device._id)}>
                                Delete
                            </button>
                        </li>
                    ))}

                    <button onClick={handleLogout}>Logout</button>
                </ul>
            )}
        </div>
    );
}

export default DashboardPage;