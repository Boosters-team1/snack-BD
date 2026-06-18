'use client';

import clsx from 'clsx';
import { useState } from 'react';
import * as styles from './quantityStepper.css';

const DEFAULT_MIN = 1;
const DEFAULT_MAX = 99;

export function clampQuantity(value: number, min = DEFAULT_MIN, max = DEFAULT_MAX): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.floor(value)));
}

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  id?: string;
  className?: string;
  variant?: 'detail' | 'cart';
  /** cart 전용: 부모 행 너비를 채울 때 (장바구니 모바일·태블릿 카드) */
  fullWidth?: boolean;
}

export default function QuantityStepper({
  value,
  onChange,
  min = DEFAULT_MIN,
  max = DEFAULT_MAX,
  disabled = false,
  id,
  className,
  variant = 'detail',
  fullWidth = false,
}: QuantityStepperProps) {
  const [draft, setDraft] = useState(String(value));
  const [prevValue, setPrevValue] = useState(value);

  if (prevValue !== value) {
    setPrevValue(value);
    setDraft(String(value));
  }

  const commit = (next: number) => {
    const clamped = clampQuantity(next, min, max);
    setDraft(String(clamped));
    if (clamped !== value) {
      onChange(clamped);
    }
  };

  const handleInputChange = (raw: string) => {
    setDraft(raw);
    if (raw === '') return;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) return;
    if (parsed >= min && parsed <= max) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    if (draft === '') {
      commit(min);
      return;
    }
    const parsed = Number.parseInt(draft, 10);
    commit(Number.isFinite(parsed) ? parsed : value);
  };

  const isCart = variant === 'cart';

  const rootVariantClass = isCart
    ? fullWidth
      ? styles.rootCartFullWidth
      : styles.rootCart
    : styles.rootDetail;

  return (
    <div
      className={clsx(styles.root, rootVariantClass, className)}
      role="group"
      aria-label="수량"
    >
      <div className={clsx(styles.valueZone, isCart && styles.valueZoneCart)}>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          className={clsx(styles.input, isCart && styles.inputCart)}
          style={{ width: `${String(Math.max(draft.length, 1))}ch` }}
          value={draft}
          disabled={disabled}
          aria-label="수량"
          onChange={(e) => {
            handleInputChange(e.target.value.replaceAll(/\D/g, ''));
          }}
          onBlur={handleBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.currentTarget.blur();
            }
          }}
        />
        <span className={clsx(styles.unit, isCart && styles.unitCart)} aria-hidden>
          개
        </span>
      </div>
      <div className={clsx(styles.arrowColumn, isCart && styles.arrowColumnCart)}>
        <button
          type="button"
          className={styles.arrowBtn}
          disabled={disabled || value >= max}
          aria-label="수량 증가"
          onClick={() => {
            commit(value + 1);
          }}
        >
          <span className={styles.arrowUp} />
        </button>
        <button
          type="button"
          className={styles.arrowBtn}
          disabled={disabled || value <= min}
          aria-label="수량 감소"
          onClick={() => {
            commit(value - 1);
          }}
        >
          <span className={styles.arrowDown} />
        </button>
      </div>
    </div>
  );
}
