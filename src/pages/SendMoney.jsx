import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

export const SendMoney = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const name = searchParams.get("name");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleTransfer = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(
        "https://paytm-0i3s.onrender.com/api/v1/account/transfer",
        { to: id, amount },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      setSuccess("✅ Money sent successfully!");
      setAmount("");
    } catch (err) {
      setError("❌ Transfer failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white shadow-2xl rounded-2xl w-[400px] p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          💸 Send Money
        </h2>

        {/* User Info */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl font-bold">
              {name ? name[0].toUpperCase() : "U"}
            </span>
          </div>
          <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
        </div>

        {/* Amount Input */}
        <label className="block text-gray-600 font-medium mb-2">
          Amount (in ₹)
        </label>
        <input
          onChange={(e) => setAmount(e.target.value)}
          value={amount}
          type="number"
          placeholder="Enter amount"
          className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-500 focus:outline-none mb-4"
        />

        {/* Transfer Button */}
        <button
          onClick={handleTransfer}
          disabled={loading}
          className={`w-full py-3 text-white rounded-lg shadow-md transition-all duration-300 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-300 hover:bg-blue-600 hover:shadow-lg"
          }`}
        >
          {loading ? "Processing..." : "🚀 Initiate Transfer"}
        </button>

        {/* Success/Error Messages */}
        {success && <p className="text-green-600 mt-4 text-center">{success}</p>}
        {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
      </div>
    </div>
  );
};
