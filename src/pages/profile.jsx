import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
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

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
      {/* Avatar + Name */}
      <div className="flex items-center space-x-6 mb-6">
        <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
          {user.firstName?.[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </div>

      {/* Profile Information Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 divide-y divide-gray-200">
          <tbody className="divide-y divide-gray-200">
            <tr className="bg-gray-50">
              <td className="px-6 py-3 font-semibold text-gray-700">First Name</td>
              <td className="px-6 py-3 text-gray-800">{user.firstName}</td>
            </tr>
            <tr className="bg-white">
              <td className="px-6 py-3 font-semibold text-gray-700">Last Name</td>
              <td className="px-6 py-3 text-gray-800">{user.lastName}</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-6 py-3 font-semibold text-gray-700">Email</td>
              <td className="px-6 py-3 text-gray-800">{user.email}</td>
            </tr>
            <tr className="bg-white">
              <td className="px-6 py-3 font-semibold text-gray-700">User ID</td>
              <td className="px-6 py-3 text-gray-800">{user._id}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Profile;
