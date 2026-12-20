import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowDown(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function IconSpark(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="M12 3c.7 4.6 3 7 8 8-5 1-7.3 3.4-8 8-.7-4.6-3-7-8-8 5-1 7.3-3.4 8-8Z" />
    </svg>
  );
}

export function IconBook(props: IconProps) {
  return (
    <svg {...base} width="14" height="14" {...props}>
      <path d="M12 6.5C10.5 5.2 8.6 4.6 6 4.6H3.5v13.2H6c2.6 0 4.5.6 6 1.8 1.5-1.2 3.4-1.8 6-1.8h2.5V4.6H18c-2.6 0-4.5.6-6 1.9ZM12 6.5v13.1" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.2} width="16" height="16" {...props}>
      <path d="m5 12.5 4.2 4L19 7" />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg {...base} width="15" height="15" {...props}>
      <rect x="8" y="8" width="11" height="11" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </svg>
  );
}

export function IconReset(props: IconProps) {
  return (
    <svg {...base} width="15" height="15" {...props}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4L4.5 8.8" />
      <path d="M4.5 4.8v4h4" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base} width="12" height="12" {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconWarning(props: IconProps) {
  return (
    <svg {...base} width="24" height="24" {...props}>
      <path d="M12 8v5M12 16.5v.1" />
      <path d="M10.3 4.2 2.9 17a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
    </svg>
  );
}

export function IconInfo(props: IconProps) {
  return (
    <svg {...base} width="15" height="15" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.1" />
    </svg>
  );
}
