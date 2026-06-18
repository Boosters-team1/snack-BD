import { keyframes, style } from '@vanilla-extract/css';

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const page = style({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '28px',
  padding: '24px',
});

export const title = style({
  fontSize: '22px',
  fontWeight: 700,
  textAlign: 'center',
  '@media': {
    '(min-width: 640px)': { fontSize: '30px' },
  },
});

export const errorText = style({
  fontSize: '14px',
  color: '#e74c3c',
  textAlign: 'center',
  maxWidth: '420px',
});

export const errorHint = style({
  fontSize: '13px',
  color: '#666',
  textAlign: 'center',
  maxWidth: '420px',
  lineHeight: 1.5,
});

export const button = style({
  width: '100%',
  maxWidth: '360px',
  height: '56px',
  borderRadius: '12px',
  border: 'none',
  backgroundColor: '#3182F6',
  color: '#fff',
  fontSize: '18px',
  fontWeight: 700,
  cursor: 'pointer',
});

export const spinner = style({
  width: '20px',
  height: '20px',
  border: '3px solid #e8e8e8',
  borderTopColor: '#3182F6',
  borderRadius: '50%',
  animation: `${spin} 0.8s linear infinite`,
});
