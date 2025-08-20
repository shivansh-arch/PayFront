// components/Balance.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

/**
 * Fetches and displays the user's current account balance.
 */
export const Balance = () => {
  const [balance, setBalance] = useState(0);

  const fetchBalance = async () => {
    try {
      const response = await axios.get(
        "https://paytm-0i3s.onrender.com/api/v1/account/balance",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      setBalance(response.data.balance);
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  return (
    <div className="text-3xl font-bold text-green-600 mt-3">
      ₹ {balance.toLocaleString()}
    </div>
  );
};
