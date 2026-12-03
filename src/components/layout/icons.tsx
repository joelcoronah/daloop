type IconProps = { className?: string };

function stroke(className?: string) {
  return {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
}

export function ExploreIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.1 5-5 2.1 2.1-5 5-2.1Z" />
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function ChatIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M6 16.5 4 20l4.2-1.4A8 8 0 1 0 6 16.5Z" />
    </svg>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

export function MarkIcon({ className }: IconProps) {
  return (
    <svg {...stroke(className)}>
      <path d="M7 7h10v8l-5 3-5-3V7Z" />
      <path d="M9 7V5h6v2" />
    </svg>
  );
}
