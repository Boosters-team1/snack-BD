import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

export const page = style({
  padding: 48,
  maxWidth: 520,
  margin: '0 auto',
  fontFamily: pretendard,
});

export const title = style({
  margin: '0 0 12px',
  fontSize: 22,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const body = style({
  margin: '0 0 24px',
  fontSize: 15,
  lineHeight: 1.6,
  color: vars.color.primary700,
});

export const link = style({
  color: vars.color.accent,
  fontWeight: 600,
});
