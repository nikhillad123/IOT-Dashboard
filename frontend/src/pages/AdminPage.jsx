import "./AdminPage.css";
import { useEffect, useState } from "react";

function AdminPage() {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("viewer");

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const res = await fetch("http://localhost:3000/api/users", {
        credentials: "include",
      });

      const data = await res.json();
      setUsers(data.users || data);
    } catch (error) {
      console.log("Failed to fetch users");
    }
  }

  // ✅ CREATE USER (FIXED)
  async function handleCreateUser() {
    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create user");
      }

      // ✅ IMPORTANT: refetch instead of pushing undefined
      await fetchUsers();

      // clear form
      setName("");
      setEmail("");
      setPassword("");
      setRole("viewer");

    } catch (error) {
      alert(error.message);
    }
  }

  // UPDATE ROLE
  async function handleRoleChange(userId, newRole) {
    try {
      const res = await fetch(
        `http://localhost:3000/api/users/${userId}/role`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ role: newRole }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update role");
      }

      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, role: newRole } : user
        )
      );
    } catch (error) {
      alert(error.message);
    }
  }

  // DELETE USER
  async function handleDelete(userId) {
    try {
      const res = await fetch(
        `http://localhost:3000/api/users/${userId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete user");
      }

      setUsers((prev) =>
        prev.filter((user) => user._id !== userId)
      );
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin Panel</h1>

      {/* CREATE USER */}
      <div className="admin-card">
        <h3>Create User</h3>

        <div className="form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="operator">Operator</option>
            <option value="admin">Admin</option>
          </select> */}

          <button className="btn-create" onClick={handleCreateUser}>
            Create
          </button>
        </div>
      </div>

      {/* USERS LIST */}
      <div className="admin-card">
        <h3>All Users</h3>

        {users.length === 0 ? (
          <p className="empty-msg">No users found.</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Current Role</th>
                <th>Change Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <span className="user-name">{user.name}</span>
                    <span className="user-email">{user.email}</span>
                  </td>

                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>

                  <td>
                    <select
                      className="role-select"
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user._id, e.target.value)
                      }
                    >
                      <option value="viewer">Viewer</option>
                      <option value="operator">Operator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminPage;