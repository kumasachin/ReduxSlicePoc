import React from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import {
  addUser,
  removeRole,
  removeUser,
  clearAllUsers,
} from "../store/userSlice";
import { useForm } from "react-hook-form";

export default function UserPage() {
  const users = useAppSelector((state) => state.user.users);
  const dispatch = useAppDispatch();
  const predefinedRoles = [
    "Admin",
    "User",
    "Manager",
    "Developer",
    "Designer",
    "Analyst",
  ];

  const {
    register: registerUser,
    handleSubmit: handleUserSubmit,
    formState: { errors: userErrors },
    reset: resetUser,
  } = useForm<{ name: string; role: string }>();

  const onSubmit = (data: { name: string; role: string }) => {
    if (data.name && data.role) {
      dispatch(addUser({ name: data.name, role: data.role }));
      resetUser();
    }
  };

  return (
    <div className="form-container">
      <h2>User Management</h2>
      <form onSubmit={handleUserSubmit(onSubmit)}>
        <div className="form-group">
          <label className="form-label">Name:</label>
          <input
            {...registerUser("name", { required: "Name is required" })}
            className="form-input"
          />
          {userErrors.name && (
            <div className="error-message">{userErrors.name.message}</div>
          )}
        </div>
        <div className="form-group">
          <label className="form-label">Role:</label>
          <select
            {...registerUser("role", { required: "Role is required" })}
            className="form-input"
          >
            <option value="">Select a role...</option>
            {predefinedRoles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {userErrors.role && (
            <div className="error-message">{userErrors.role.message}</div>
          )}
        </div>
        <button type="submit" className="form-button">
          Add User with Role
        </button>
      </form>

      <button
        onClick={() => dispatch(clearAllUsers())}
        className="form-button danger"
      >
        Clear All Users
      </button>

      {users.length > 0 && (
        <div className="user-table">
          <h3>Users and Their Roles</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Roles</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(
                (user: { id: string; name: string; roles: string[] }) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>
                      {user.roles.map((role: string, roleIndex: number) => (
                        <span key={roleIndex} className="role-badge">
                          {role}
                          <button
                            onClick={() =>
                              dispatch(removeRole({ userId: user.id, role }))
                            }
                            className="remove-role-btn"
                            title="Remove role"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </td>
                    <td>
                      <button
                        onClick={() => dispatch(removeUser(user.id))}
                        className="form-button danger"
                        style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                      >
                        Remove User
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
