interface Props {
  className?: string;
}

/** 접기/펼치기용 위쪽 chevron — `currentColor`, 회전은 className으로 */
export function ChevronUpIcon({ className = '' }: Props) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 12.5L10 7.5L15 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
