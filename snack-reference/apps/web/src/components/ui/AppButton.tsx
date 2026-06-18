import type { MouseEventHandler } from 'react';
import * as styles from './appButton.css';

interface Props {
  label: string;
  disabled?: boolean;
  nativeType?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  /** 기본 검정 CTA; primary는 SNACK 브랜드 오렌지(로그인 등) */
  variant?: 'black' | 'primary';
  /** `primary`일 때 검색창과 맞춘 인라인 CTA */
  compact?: boolean;
}

export default function AppButton({
  label,
  disabled,
  nativeType = 'button',
  onClick,
  className = '',
  variant = 'black',
  compact = false,
}: Props) {
  const styleClass =
    variant === 'primary'
      ? disabled
        ? compact
          ? styles.primaryCompactDisabled
          : styles.primaryDisabled
        : compact
          ? styles.primaryCompact
          : styles.primary
      : disabled
        ? styles.blackDisabled
        : styles.black;
  return (
    <button type={nativeType} disabled={disabled} onClick={onClick} className={`${styleClass} ${className}`}>
      {label}
    </button>
  );
}
