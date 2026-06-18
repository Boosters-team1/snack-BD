interface IconProps { className?: string; onClick?: () => void; stroke?: string }

export function XIcon({ className = '', onClick, stroke = 'black' }: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      onClick={onClick}
      aria-hidden
    >
      <path d="M17 7L7 17" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 7L17 17" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
