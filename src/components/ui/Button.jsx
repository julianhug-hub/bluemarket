import React from "react";

export default function Button({ variant = "primary", className = "", children, ...rest }) {
  const map = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
  };
  return (
    <button {...rest} className={`${map[variant] ?? map.primary} ${className}`}>
      {children}
    </button>
  );
}
