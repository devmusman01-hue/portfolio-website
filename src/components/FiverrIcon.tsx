// Simple Fiverr mark (lucide-react has no Fiverr icon).
function FiverrIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fontSize="15"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="currentColor"
      >
        fi
      </text>
    </svg>
  );
}

export default FiverrIcon;
