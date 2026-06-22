import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const base = style({
  appearance: 'none',
  border: 'none',
  borderRadius: vars.radius.sm,
  cursor: 'pointer',
  display: 'inline-flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: 16,
  lineHeight: 1.25,
  fontWeight: 700,
  minHeight: 64,
  width: '100%',
  selectors: {
    '&:disabled': {
      cursor: 'default',
    },
  },
});

export const black = style([
  base,
  {
    backgroundColor: vars.color.primary950,
    color: vars.color.white,
  },
]);

export const blackDisabled = style([
  base,
  {
    backgroundColor: vars.color.primary100,
    color: vars.color.primary300,
    cursor: 'default',
  },
]);

export const primary = style([
  base,
  {
    backgroundColor: vars.color.primaryOrange400,
    color: vars.color.white,
    borderRadius: vars.radius.full,
  },
]);

export const primaryDisabled = style([
  base,
  {
    /** 비활성·대기: 주황이 아닌 회색 톤 (로그인 등 폼 미충족 시) */
    backgroundColor: vars.color.primary100,
    color: vars.color.primary400,
    opacity: 1,
    cursor: 'default',
    borderRadius: vars.radius.full,
  },
]);

/** 툴바 등: 검색 필드와 높이 맞춘 인라인 폭 CTA */
export const primaryCompact = style([
  primary,
  {
    width: 'auto',
    minWidth: 132,
    minHeight: 52,
    paddingLeft: 20,
    paddingRight: 20,
    borderRadius: 14,
    '@media': {
      [media.tablet]: {
        minHeight: 54,
        minWidth: 148,
        borderRadius: 16,
        paddingLeft: 24,
        paddingRight: 24,
      },
    },
  },
]);

export const primaryCompactDisabled = style([
  primaryDisabled,
  {
    width: 'auto',
    minWidth: 132,
    minHeight: 52,
    paddingLeft: 20,
    paddingRight: 20,
    borderRadius: 14,
  },
]);
