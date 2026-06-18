import { keyframes, style } from '@vanilla-extract/css';

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const page = style({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px',
});

export const box = style({
  width: '100%',
  maxWidth: '480px',
});

export const pageTitle = style({
  margin: '0 0 24px',
  fontSize: '20px',
  fontWeight: 700,
  color: '#1f1f1f',
  textAlign: 'center',
});

export const payButton = style({
  marginTop: '24px',
  width: '100%',
  height: '56px',
  borderRadius: '12px',
  border: 'none',
  backgroundColor: '#3182F6',
  color: '#fff',
  fontSize: '16px',
  fontWeight: 600,
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const centerMessage = style({
  textAlign: 'center',
  fontSize: '16px',
  color: '#1f1f1f',
});

export const spinnerWrap = style({
  display: 'flex',
  justifyContent: 'center',
  marginTop: 24,
});

export const spinner = style({
  width: '20px',
  height: '20px',
  border: '3px solid #e8e8e8',
  borderTopColor: '#3182F6',
  borderRadius: '50%',
  animation: `${spin} 0.8s linear infinite`,
});
