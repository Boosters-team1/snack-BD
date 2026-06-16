import { style } from '@vanilla-extract/css';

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
});

export const message = style({
  fontSize: '14px',
  color: '#666',
  textAlign: 'center',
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
