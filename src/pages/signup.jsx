import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { BottomWarning } from "../components/BottomWarning";

export const Signup = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("https://paytm-0i3s.onrender.com/api/v1/user/signup", {
        firstName,
        lastName,
        email,
        password,
      });

      if (response.data.success) {
        alert("Signup successful!");
        navigate("/signin");
      } else {
        alert(response.data.message || "Signup failed!");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-2xl shadow-lg w-96">
        <Heading label="Create your account" />
        <SubHeading label="Sign up to get started!" />

        <InputBox
          label="First Name"
          placeholder="Enter your first name"
          onChange={(e) => setFirstName(e.target.value)}
        />
        <InputBox
          label="Last Name"
          placeholder="Enter your last name"
          onChange={(e) => setLastName(e.target.value)}
        />
        <InputBox
          label="Email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputBox
          label="Password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mt-4">
          <Button
            onClick={handleSignup}
            label={loading ? "Signing up..." : "Sign Up"}
          />
        </div>

        <BottomWarning
          label="Already have an account?"
          buttonText="Sign In"
          to="/signin"
        />
      </div>
    </div>
  );
};
