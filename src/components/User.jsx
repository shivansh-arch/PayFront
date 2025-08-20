// components/User.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "./Button";

/**
 * Component for listing and searching users.
 */
export const Users = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "https://paytm-0i3s.onrender.com/api/v1/user/user?filter=" + filter,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      setUsers(response.data.users || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
    const interval = setInterval(fetchUsers, 5000);
    return () => clearInterval(interval);
  }, [filter]);

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:black-gray-100 mb-4">Users</h2>
      <div className="relative mb-4">
        <input
          onChange={(e) => setFilter(e.target.value)}
          type="text"
          placeholder="🔍 Search user..."
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600"
        />
      </div>
      <div className="space-y-3">
        {users.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center">No users found 😕</p>
        ) : (
          users.map((user) => (
            <User key={user._id} user={user} navigate={navigate} />
          ))
        )}
      </div>
    </div>
  );
};

/**
 * A single user card with an avatar and a "Send Money" button.
 * @param {object} user - The user object.
 * @param {function} navigate - The navigate function from react-router-dom.
 */
function User({ user, navigate }) {
  return (
    <div className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow-md rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center space-x-4">
        <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white text-lg font-semibold shadow-md">
          {user.firstName[0].toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-gray-800 dark:text-gray-100 text-lg">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
        </div>
      </div>
  <div className="flex justify-center w-full"> {/* or a specific width, e.g., w-1/2 */}
    <Button
      onClick={() =>
        navigate(`/send?id=${user._id}&name=${user.firstName}`)
      }
      label={" Send Money"}
      className="bg-gradient-to-r from-blue-400 to-blue-600 text-black text-sm font-medium px-2 py-1 rounded-md shadow-sm hover:scale-105 hover:shadow-md transition-transform"
    />
  </div>  </div>
  );
}
