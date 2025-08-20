import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Appbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return setLoading(false);

        const res = await axios.get("https://paytm-0i3s.onrender.com/api/v1/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="bg-white shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto py-4 px-6">
        <h1 className="text-2xl font-extrabold text-indigo-600 tracking-tight">
          Paytm Clone 🚀
        </h1>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/profile")}
          >
            <p className="text-lg font-medium text-gray-800">
              Hello, {user.firstName || "User"}
            </p>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
              {user.firstName?.[0]?.toUpperCase() || "U"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
