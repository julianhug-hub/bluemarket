import React from "react";

export default function Input({ label, error, className = "", ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-white/80">{label}</span>}
      <input {...props} className={`input ${className}`} />
      {error && <span className="mt-1 block text-sm text-red-400">{error}</span>}
    </label>
  );
}
