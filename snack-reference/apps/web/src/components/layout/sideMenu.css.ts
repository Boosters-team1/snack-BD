import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: vars.zIndex.sideMenu,
});

export const backdrop = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.2)',
});

export const panel = style({
  position: 'absolute',
  right: 0,
  top: 0,
  width: '255px',
  height: '100%',
  backgroundColor: 'rgba(255,255,255,0.9)',
  backdropFilter: 'blur(12px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: 20,
  paddingTop: 16,
  paddingLeft: 24,
  paddingRight: 24,
});

export const closeBtn = style({
  cursor: 'pointer',
});

export const list = style({
  alignSelf: 'stretch',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 13,
});

export const item = style({
  width: 176,
  height: 48,
  padding: 8,
  display: 'inline-flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 8,
  cursor: 'pointer',
});

export const itemLabel = style({
  fontSize: 16,
  transition: 'font-weight 0.2s, color 0.2s',
});

export const itemLabelActive = style({
  color: vars.color.primary900,
  fontWeight: 800,
});

export const itemLabelNormal = style({
  color: vars.color.primary700,
  fontWeight: 400,
});
