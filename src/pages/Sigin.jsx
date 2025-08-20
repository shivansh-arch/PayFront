import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BottomWarning } from "../components/BottomWarning";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";

export const Signin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // This function will handle the credential response from Google
  const handleCredentialResponse = async (response) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.post("https://paytm-0i3s.onrender.com/api/v1/user/google-signin", {
        token: response.credential,
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        setError("Google Sign-In successful but token missing. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Google Sign-In failed!");
    } finally {
      setLoading(false);
    }
  };

  // This useEffect hook initializes the Google button
  useEffect(() => {
    // Check if the google script is loaded before trying to render
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: "859893592180-g7qof3gocmhgc0a4sbuj6224fht7bc80.apps.googleusercontent.com",
        callback: handleCredentialResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("google-signin-button"),
        { theme: "outline", size: "large", type: "standard" }  // customization options
      );
      // Optional: hide the "one-tap" prompt
      window.google.accounts.id.prompt();
    }
  }, []); // Empty dependency array ensures this runs only once

  const handleSignin = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post("http://localhost:3000/api/v1/user/signin", {
        email,
        password,
      });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      } else {
        setError("Signin successful but token missing. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Invalid credentials. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-300 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-4 h-max shadow-lg">
          <Heading label="Sign in" />
          <SubHeading label="Enter your credentials to access your account" />

          {error && <div className="text-red-500 text-sm mt-2">{error}</div>}

          <InputBox
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="harkirat@gmail.com"
            label="Email"
          />

          <InputBox
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
            label="Password"
          />

          <div className="pt-4">
            <Button
              onClick={handleSignin}
              label={loading ? "Signing in..." : "Sign in"}
            />
          </div>

          <div className="mt-4">
             {/* This is where the Google button will be rendered */}
            <div id="google-signin-button"></div>
          </div>
          
          <BottomWarning
            label="Don't have an account?"
            buttonText="Sign up"
            to="/signup"
          />
        </div>
      </div>
    </div>
  );
};