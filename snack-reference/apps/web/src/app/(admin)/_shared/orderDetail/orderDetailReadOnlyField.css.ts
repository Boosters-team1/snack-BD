import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { media, vars } from '@/styles/vars.css';

export const fieldLabel = style({
  margin: 0,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '18px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 16, lineHeight: '20px' },
  },
});

export const readOnlyInput = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px 16px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.background400,
  fontFamily: pretendard,
  fontSize: 15,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 16, padding: '16px 20px' },
  },
});

export const readOnlyTextarea = style([
  readOnlyInput,
  {
    minHeight: 120,
    padding: '16px 20px',
    lineHeight: '24px',
    resize: 'none',
    '@media': {
      [media.desktop]: { minHeight: 140, fontSize: 16 },
    },
  },
]);
