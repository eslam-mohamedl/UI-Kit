// components/Button.jsx
import React from "react";

const Button = ({ children, variant = "primary", disabled = false, className = "", ...props }) => {
  const baseClasses = "font-medium py-2 px-4 rounded-lg transition duration-200";

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
    disabled: "bg-gray-300 text-gray-500 cursor-not-allowed",
  };

  const classes = `${baseClasses} ${disabled ? variants.disabled : variants[variant]} ${className}`;

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

export default Button;
