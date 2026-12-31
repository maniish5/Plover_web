import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function UserIcon(props: IconProps) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20c.7-4 3-6 6.5-6s5.8 2 6.5 6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M7.2 3.5h3l1.2 4-2 1.7c1.2 2.5 3 4.3 5.4 5.4l1.7-2 4 1.2v3c0 1.8-1.5 3.2-3.3 3.2C10.2 19.3 4.7 13.8 4 7.8c-.1-1.8 1.3-3.3 3.2-4.3Z" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function KeyIcon(props: IconProps) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="8" cy="14" r="4" />
      <path d="m11 11 8-8m-3 3 3 3m-6 0 3 3" />
    </svg>
  );
}

export function EyeIcon({ open = true, ...props }: IconProps & { open?: boolean }) {
  return (
    <svg {...iconProps} {...props}>
      {open ? (
        <>
          <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      ) : (
        <>
          <path d="m3 3 18 18" />
          <path d="M10.2 7.2A11 11 0 0 1 12 7c6 0 9.5 5 9.5 5a14 14 0 0 1-2.1 2.4M6.2 8.2A14 14 0 0 0 2.5 12s3.5 5 9.5 5c1 0 2-.1 2.8-.4" />
        </>
      )}
    </svg>
  );
}
