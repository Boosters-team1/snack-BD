import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

/** Suspense fallback — page.tsx 공통 */
export const fallback = style({
  margin: 0,
  padding: 24,
  textAlign: 'center',
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 16,
  lineHeight: '24px',
});
