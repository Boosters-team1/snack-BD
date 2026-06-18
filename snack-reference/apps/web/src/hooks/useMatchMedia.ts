'use client';

import { useEffect, useState } from 'react';

/** `matchMedia(query).matches` — SSR에서는 `defaultMatches` 사용 */
export function useMatchMedia(query: string, defaultMatches = false): boolean {
  const [matches, setMatches] = useState(defaultMatches);

  useEffect(() => {
    const mq = globalThis.matchMedia(query);
    const onChange = () => {
      setMatches(mq.matches);
    };
    onChange();
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
    };
  }, [query]);

  return matches;
}
