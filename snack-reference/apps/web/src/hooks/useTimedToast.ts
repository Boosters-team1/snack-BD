'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type ToastVariant = 'success' | 'error';

export interface TimedToast {
  text: string;
  variant: ToastVariant;
}

const DEFAULT_DURATION_MS = 2600;

export function useTimedToast(durationMs = DEFAULT_DURATION_MS) {
  const [toast, setToast] = useState<TimedToast | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = useCallback(
    (text: string, variant: ToastVariant = 'success') => {
      setToast({ text, variant });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = globalThis.setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs],
  );

  const clearToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setToast(null);
  }, []);

  return {
    toast,
    showToast,
    clearToast,
    toastOpen: toast !== null,
    toastText: toast?.text ?? '',
    toastVariant: toast?.variant ?? 'success',
  };
}
