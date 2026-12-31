import type { ButtonHTMLAttributes } from "react";

export default function Button({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#edae55] px-6 text-base font-bold text-[#263a34] transition hover:bg-[#e6a544] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span>{children}</span>
      <span aria-hidden="true" className="text-xl leading-none">
        →
      </span>
    </button>
  );
}
