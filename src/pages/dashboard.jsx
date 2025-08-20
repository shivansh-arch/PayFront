import React from "react";
import { Appbar } from "../components/Appbar";
import { Balance } from "../components/Balance";
import { Users } from "../components/User";

export const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Top Navigation */}
      <Appbar />

      {/* Main Dashboard Content */}
      <div className="m-8 space-y-8">
        {/* Balance Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
          <h2 className="text-2xl font-bold text-gray-800">💰 Available Balance</h2>
          <Balance />
        </div>

        {/* Users List */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
          <Users />
        </div>
      </div>
    </div>
  );
};
