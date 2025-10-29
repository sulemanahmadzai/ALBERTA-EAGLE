export default function CarBadge(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 256 128"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <path
          d="M16 78c8-22 22-30 46-36 40-10 76-10 112 0 16 4 26 10 34 24l6 12c2 4-2 8-6 8H24c-6 0-10-4-8-8l0-0z"
          fill="url(#g)"
        />
        <circle cx="64" cy="92" r="14" fill="currentColor" />
        <circle cx="188" cy="92" r="14" fill="currentColor" />
        <path d="M48 60h160M40 72h176" opacity=".4" />
      </g>
      <g stroke="currentColor" opacity=".35">
        <path d="M10 48 h40" />
        <path d="M6 58 h50" />
        <path d="M220 56 h30" />
      </g>
    </svg>
  );
}
