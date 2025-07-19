import React from "react";

export default function InputField({ label, type, onChange, value }) {
  return (
    <label className="floating-label">
      <input
        type={type}
        placeholder={label}
        className="input input-md focus:outline-0 focus:border-2 w-full bg-gray-50"
        onChange={onChange}
        value={value}
      />
      <span>{label}</span>
    </label>
  );
}
