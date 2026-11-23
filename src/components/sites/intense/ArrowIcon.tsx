// The one arrow on every CTA: up-right, thin, minimal (23 Nov 2026).
export function ArrowIcon({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}
