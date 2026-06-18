import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

export const loadingText = style({
  margin: 0,
  padding: 24,
  textAlign: 'center',
  color: vars.color.primary700,
  fontFamily: pretendard,
  fontSize: 16,
  lineHeight: '24px',
});

export const pageWrap = style({
  width: '100%',
  minHeight: 'calc(100dvh - 54px)',
  paddingTop: 24,
  paddingBottom: 48,
  display: 'flex',
  justifyContent: 'center',
  /** 크림은 `GeneralLayout` innerProducts에서만 */
  backgroundColor: 'transparent',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      minHeight: 'calc(100dvh - 64px)',
      paddingTop: 28,
    },
    [media.desktop]: {
      minHeight: 'calc(100dvh - 88px)',
      paddingTop: 32,
    },
  },
});

export const main = style({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
});

/** 폼 폭: 디자인 기준 모바일 375 / 태블릿 744 / 데스크톱 1920 뷰포트에 맞춤 */
export const form = style({
  width: '100%',
  maxWidth: 343,
  margin: '0 auto',
  paddingLeft: 16,
  paddingRight: 16,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      maxWidth: 696,
      paddingLeft: 24,
      paddingRight: 24,
    },
    [media.desktop]: {
      maxWidth: 560,
      paddingLeft: 0,
      paddingRight: 0,
    },
  },
});

export const formTitle = style({
  margin: 0,
  marginBottom: 36,
  width: '100%',
  textAlign: 'center',
  fontFamily: pretendard,
  fontSize: 22,
  lineHeight: '30px',
  fontWeight: 700,
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: {
      fontSize: 24,
      lineHeight: '32px',
      marginBottom: 40,
    },
  },
});

export const fieldStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 22,
  width: '100%',
  '@media': {
    [media.tablet]: {
      gap: 24,
    },
  },
});

/** 라벨: 입력 박스 바깥·위쪽, 왼쪽 정렬 */
export const fieldLabel = style({
  display: 'block',
  marginBottom: 8,
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: '20px',
  fontWeight: 700,
  color: vars.color.primary950,
  textAlign: 'left',
  width: '100%',
});

/** 흰 박스 — 비밀번호 등 편집 가능 필드 */
export const fieldBox = style({
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 52,
  padding: '12px 14px',
  borderRadius: 8,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
});

/** 읽기 전용(기업명·이름·이메일): 시안 토큰 Line-200 / Background-400 */
export const fieldBoxReadonly = style({
  borderRadius: 16,
  border: '1px solid #E6E6E6',
  backgroundColor: vars.color.background400,
});

export const fieldBoxError = style({
  borderColor: vars.color.error500,
});

export const fieldInput = style({
  flex: 1,
  minWidth: 0,
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  fontFamily: pretendard,
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary950,
  selectors: {
    '&::placeholder': {
      color: vars.color.primary400,
    },
    '&:read-only': {
      cursor: 'default',
      color: vars.color.primary700,
      WebkitTextFillColor: vars.color.primary700,
    },
    '&:disabled': {
      color: vars.color.primary500,
      cursor: 'not-allowed',
    },
  },
});

export const fieldInputPasswordMasked = style({
  letterSpacing: '0.2em',
});

export const passwordToggle = style({
  flexShrink: 0,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 4,
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  color: vars.color.primary400,
  ':hover': {
    color: vars.color.primary600,
  },
});

export const fieldFieldset = style({
  border: 'none',
  margin: 0,
  padding: 0,
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
});

export const fieldFieldError = style({
  margin: 0,
  marginTop: 6,
  fontFamily: pretendard,
  fontSize: 12,
  lineHeight: '16px',
  color: vars.color.error500,
});

export const srOnly = style({
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  border: 0,
});

export const submitButton = style({
  width: '100%',
  marginTop: 8,
  minHeight: 56,
  borderRadius: 8,
  border: 'none',
  fontFamily: pretendard,
  fontSize: 16,
  lineHeight: '24px',
  fontWeight: 700,
  cursor: 'pointer',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  selectors: {
    '&:disabled': {
      backgroundColor: vars.color.primary200,
      color: vars.color.white,
      cursor: 'default',
    },
  },
});
