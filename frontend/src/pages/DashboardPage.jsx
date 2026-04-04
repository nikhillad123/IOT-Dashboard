import "./DashboardPage.css";
import { useEffect, useState } from "react";
import {
  getDevices,
  toggleDeviceStatus,
  createDevice,
  updateDeviceName,
  deleteDevice,
} from "../services/device.service";
import { useAuth } from "../context/AuthContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

function DashboardPage() {
  const [devices, setDevices] = useState([]);
  const [name, setName] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [editNames, setEditNames] = useState({});
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [chartData, setChartData] = useState([]);

  const totalDevices = devices.length;

  const activeDevices = devices.filter(
    d => d.status === "on" || d.status === true
  ).length;

  const inactiveDevices = devices.filter(
    d => d.status === "off" || d.status === false
  ).length;

  const { user } = useAuth();
  const role = user?.role;

  //  PERMISSIONS
  const permissions = {
    canAdd: role === "admin" || role === "operator",
    canDelete: role === "admin",
    canUpdate: role === "admin" || role === "operator",
    canToggle: role !== "viewer",
  };

  // ✅ FETCH FUNCTION (moved outside for reuse)
  const fetchDevices = async () => {
    try {
      setLoading(true);
      setFetchError("");
      const data = await getDevices();
      if (data) {
        setDevices(data.devices || data);
      } else {
        setFetchError("Failed to load devices.");
      }
    } catch (err) {
      setFetchError("Error fetching devices.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ INITIAL LOAD
  useEffect(() => {
    fetchDevices();
  }, []);

  // 🔥 REAL-TIME SIMULATION (MAIN PART)
  useEffect(() => {
    const interval = setInterval(async () => {
      await fetch("http://localhost:3000/api/devices/simulate", {
        credentials: "include",
      });

      const data = await getDevices();
      const devicesList = data.devices || data;
      setDevices(devicesList);

      // 👇 ADD THIS
      if (devicesList.length > 0) {
        const avgTemp =
          devicesList.reduce((sum, d) => sum + d.temperature, 0) /
          devicesList.length;

        const avgHumi =
          devicesList.reduce((sum, d) => sum + d.humidity, 0) /
          devicesList.length;

        setChartData(prev => [
          ...prev.slice(-9), // keep last 10 points
          {
            time: new Date().toLocaleTimeString(),
            temperature: avgTemp,
            humidity: avgHumi,
          },
        ]);
      }

    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // VALIDATION
  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = "Device name is required.";
    if (
      temperature === "" ||
      Number(temperature) < 0 ||
      Number(temperature) > 100
    )
      errors.temperature = "Temperature must be between 0–100°C.";
    if (
      humidity === "" ||
      Number(humidity) < 0 ||
      Number(humidity) > 100
    )
      errors.humidity = "Humidity must be between 0–100%.";
    return errors;
  };

  // TOGGLE (UNCHANGED)
  const handleToggle = async (id, currentStatus) => {
    const data = await toggleDeviceStatus(id, currentStatus);
    if (data) {
      setDevices((prev) =>
        prev.map((device) =>
          device._id === id
            ? { ...device, status: data.device.status }
            : device
        )
      );
    }
  };

  // ADD DEVICE
  const handleAddDevice = async () => {
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const data = await createDevice({
      name,
      temperature: Number(temperature),
      humidity: Number(humidity),
    });

    if (data) {
      setDevices((prev) => [...prev, data.device]);
      setName("");
      setTemperature("");
      setHumidity("");
    }
  };

  // EDIT INPUT
  const handleNameChange = (id, value) => {
    setEditNames((prev) => ({ ...prev, [id]: value }));
  };

  // UPDATE
  const handleUpdate = async (id) => {
    const newName = editNames[id];
    if (!newName) return;

    const data = await updateDeviceName(id, newName);
    if (data) {
      setDevices((prev) =>
        prev.map((device) =>
          device._id === id
            ? { ...device, name: data.device.name }
            : device
        )
      );
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    const data = await deleteDevice(id);
    if (data) {
      setDevices((prev) =>
        prev.filter((device) => device._id !== id)
      );
    }
  };

  // LOGOUT
  async function handleLogout() {
    try {
      await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      window.location.href = "/";
    } catch (error) {
      console.log("Logout failed");
    }
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>

      {/* ADD DEVICE — ADMIN ONLY */}
      {permissions.canAdd && (
        <div className="card">
          <h3>Add Device</h3>

          <div className="add-device-form">
            <div style={{ flex: 1, minWidth: "140px" }}>
              <input
                type="text"
                placeholder="Device name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={formErrors.name ? "input-error" : ""}
              />
              {formErrors.name && (
                <p className="input-error-msg">
                  {formErrors.name}
                </p>
              )}
            </div>

            <div style={{ flex: 1, minWidth: "140px" }}>
              <input
                type="number"
                placeholder="Temperature (0–100°C)"
                value={temperature}
                onChange={(e) =>
                  setTemperature(e.target.value)
                }
                className={
                  formErrors.temperature ? "input-error" : ""
                }
              />
              {formErrors.temperature && (
                <p className="input-error-msg">
                  {formErrors.temperature}
                </p>
              )}
            </div>

            <div style={{ flex: 1, minWidth: "140px" }}>
              <input
                type="number"
                placeholder="Humidity (0–100%)"
                value={humidity}
                onChange={(e) =>
                  setHumidity(e.target.value)
                }
                className={
                  formErrors.humidity ? "input-error" : ""
                }
              />
              {formErrors.humidity && (
                <p className="input-error-msg">
                  {formErrors.humidity}
                </p>
              )}
            </div>

            <button
              className="btn-add"
              onClick={handleAddDevice}
            >
              Add Device
            </button>
          </div>
        </div>
      )}

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Devices</h3>
          <p>{totalDevices}</p>
        </div>

        <div className="stat-card">
          <h3>Active</h3>
          <p>{activeDevices}</p>
        </div>

        <div className="stat-card">
          <h3>Inactive</h3>
          <p>{inactiveDevices}</p>
        </div>
      </div>

      {/* 📊 CHARTS */}
      <div className="card">
        <h3>Sensor Data (Live)</h3>

        {chartData.length === 0 && (
          <p>Waiting for data...</p>
        )}

        {chartData.length > 0 && (
          <LineChart width={700} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#ff7300"
              name="Temperature (°C)"
            />
            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#387908"
              name="Humidity (%)"
            />
          </LineChart>
        )}
      </div>

      {/* DEVICE LIST */}
      <div className="card">
        <h3>Devices</h3>

        {loading && (
          <p className="state-msg">Loading devices...</p>
        )}
        {fetchError && (
          <p className="state-error">{fetchError}</p>
        )}

        {!loading &&
          !fetchError &&
          devices.length === 0 && (
            <p className="state-msg">
              No devices found.
            </p>
          )}

        {!loading &&
          !fetchError &&
          devices.map((device) => {
            const isOn =
              device.status === "on" ||
              device.status === true;

            return (
              <div
                key={device._id}
                className="device-item"
              >
                {/* DEVICE INFO */}
                <div className="device-info">
                  <span className="device-name">
                    {device.name}
                  </span>
                  <div className="device-meta">
                    <span>
                      🌡 {device.temperature}°C
                    </span>
                    <span>
                      💧 {device.humidity}%
                    </span>
                  </div>
                  <span className={`device-status ${isOn ? "on" : "off"}`}>
                    {isOn ? "Online" : "Offline"}
                  </span>
                </div>

                {/* TOGGLE (ADMIN + OPERATOR) */}
                {permissions.canToggle && (
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={isOn}
                      onChange={() =>
                        handleToggle(
                          device._id,
                          device.status
                        )
                      }
                    />
                    <div className="toggle-track">
                      <span className="label-on">
                        ON
                      </span>
                      <span className="label-off">
                        OFF
                      </span>
                    </div>
                    <div className="toggle-thumb" />
                  </label>
                )}

                {/* ACTIONS */}
                {permissions.canUpdate && (
                  <div className="device-actions">
                    <input
                      type="text"
                      placeholder="New name"
                      value={
                        editNames[device._id] || ""
                      }
                      onChange={(e) =>
                        handleNameChange(
                          device._id,
                          e.target.value
                        )
                      }
                    />

                    <button
                      className="btn-update"
                      onClick={() =>
                        handleUpdate(device._id)
                      }
                    >
                      Update
                    </button>

                    {/* DELETE ONLY ADMIN */}
                    {permissions.canDelete && (
                      <button
                        className="btn-delete"
                        onClick={() =>
                          handleDelete(device._id)
                        }
                      >
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
      </div>

      <button
        className="btn-logout"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default DashboardPage;