// components/BottomWarning.jsx
import React from "react";
import { Link } from "react-router-dom";

/**
 * A small component for displaying a label and a linked button,
 * typically used for navigation between sign-in and sign-up pages.
 * @param {string} label - The text label to display.
 * @param {string} buttonText - The text for the linked button.
 * @param {string} to - The path to navigate to.
 */
export const BottomWarning = ({ label, buttonText, to }) => {
  return (
    <div className="py-4 text-sm flex justify-center text-gray-600">
      <div>{label}</div>
      <Link
        className="pointer underline pl-1 text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
        to={to}
      >
        {buttonText}
      </Link>
    </div>
  );
};