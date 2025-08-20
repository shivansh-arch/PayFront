// components/Button.jsx
import React from "react";

/**
 * A reusable button component with modern gradient and hover effects.
 * @param {string} label - The text to display on the button.
 * @param {function} onClick - The click event handler.
 * @param {string} className - Additional CSS classes.
 */
export const Button = ({ label, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`w-fit py-1 px-2 rounded-lg text-white font-medium text-xs
           bg-gradient-to-r from-blue-500 to-fuchsia-600
           hover:from-fuchsia-600 hover:to-blue-500
           transition-all duration-300 transform hover:scale-105
           shadow-md hover:shadow-lg ${className}
`}
    >
      {label}
    </button>
  );
};
