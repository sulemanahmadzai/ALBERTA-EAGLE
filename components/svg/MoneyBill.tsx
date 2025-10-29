export default function MoneyBill(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 60"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <rect
        x="2"
        y="2"
        width="116"
        height="56"
        rx="8"
        fill="currentColor"
        opacity="0.9"
      />
      <rect
        x="10"
        y="10"
        width="100"
        height="40"
        rx="6"
        fill="none"
        stroke="black"
        strokeOpacity="0.15"
      />
      <circle
        cx="60"
        cy="30"
        r="12"
        fill="none"
        stroke="black"
        strokeOpacity="0.2"
      />
      <path d="M52 30h16" stroke="black" strokeOpacity="0.25" strokeWidth="3" />
    </svg>
  );
}
