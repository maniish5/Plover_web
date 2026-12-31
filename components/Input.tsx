"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { EyeIcon } from "./Icons";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: ReactNode;
  error?: string;
  passwordToggle?: "text" | "icon";
};

export default function Input({
  label,
  icon,
  error,
  passwordToggle,
  type,
  id,
  ...props
}: InputProps) {
  const [visible, setVisible] = useState(false);
  const inputId = id ?? props.name;
  const inputType = passwordToggle ? (visible ? "text" : "password") : type;

  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-semibold text-[#263a34]">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9aaaa4]">
          {icon}
        </span>
        <input
          {...props}
          id={inputId}
          type={inputType}
          className="h-14 w-full rounded-full border border-[#dce7e3] bg-white px-12 text-[#263a34] outline-none transition placeholder:text-[#a3b0ac] focus:border-[#e8ad48] focus:ring-2 focus:ring-[#f6dca9]"
        />
        {passwordToggle === "text" && (
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#263a34]"
          >
            {visible ? "Hide" : "Show"}
          </button>
        )}
        {passwordToggle === "icon" && (
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-[#7d918a]"
          >
            <EyeIcon open={!visible} />
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 pl-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
