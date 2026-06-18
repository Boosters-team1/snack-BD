import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 로그인·기업 담당자 가입 공통: 폭은 시안(372 / 1096 / 1920), 높이는 콘텐츠·뷰포트에 맞춤(불필요한 스크롤 방지) */
export const page = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  flex: 1,
  minHeight: 0,
});

export const loginFrame = style({
  width: 'min(372px, 100%)',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  flex: '1 1 auto',
  minHeight: 0,
  '@media': {
    [media.tablet]: {
      width: 'min(1096px, 100%)',
    },
    [media.desktop]: {
      width: 'min(1920px, 100%)',
    },
  },
});

/** 상단 GNB(레이아웃) 하단으로부터 208px 아래에 타이틀 */
export const titleBlock = style({
  width: '100%',
  paddingTop: 208,
  paddingLeft: 16,
  paddingRight: 16,
  textAlign: 'center',
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      paddingLeft: 24,
      paddingRight: 24,
    },
    [media.desktop]: {
      paddingLeft: 120,
      paddingRight: 120,
    },
  },
});

/** 타이틀·안내를 폼 카드( max 520 )와 같은 가로 폭으로 묶어 가운데 정렬 */
export const titleStack = style({
  width: '100%',
  maxWidth: 520,
  marginLeft: 'auto',
  marginRight: 'auto',
  boxSizing: 'border-box',
  textAlign: 'center',
});

export const title = style({
  margin: 0,
  fontWeight: 700,
  fontSize: 22,
  lineHeight: '28px',
  letterSpacing: '-0.02em',
  color: vars.color.primary500,
  transition: 'color 0.25s ease',
  '@media': {
    [media.tablet]: {
      fontSize: 24,
      lineHeight: '30px',
    },
  },
});

/** 필드에 값이 있을 때 타이틀 색(기존 시안의 진한 텍스트) */
export const titleActive = style({
  color: vars.color.primary950,
});

/** 기업 담당자 회원가입 상단 안내(일반 로그인과 동일 톤) */
export const signupNote = style({
  margin: '12px 0 0',
  padding: 0,
  width: '100%',
  textAlign: 'center',
  fontSize: 13,
  lineHeight: '18px',
  letterSpacing: '-0.02em',
  fontWeight: 500,
  color: vars.color.primary600,
  '@media': {
    [media.tablet]: {
      fontSize: 14,
      lineHeight: '20px',
    },
  },
});

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  alignSelf: 'center',
  width: '100%',
  maxWidth: 520,
  marginTop: 24,
  padding: '28px 20px 32px',
  /** 로그인 레이아웃 `outerLogin`과 동일 크림 */
  backgroundColor: vars.color.background400,
  borderRadius: 20,
  boxShadow: vars.shadow.header,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      marginTop: 28,
      padding: '40px 48px 44px',
      borderRadius: 24,
    },
  },
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  gap: 28,
  '@media': {
    [media.tablet]: {
      gap: 32,
    },
  },
});

export const fieldStack = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  gap: 20,
});

export const fieldCol = style({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: 8,
});

export const fieldLabel = style({
  margin: 0,
  fontWeight: 600,
  fontSize: 14,
  lineHeight: '18px',
  letterSpacing: '-0.02em',
  color: vars.color.primary700,
  '@media': {
    [media.tablet]: {
      fontSize: 15,
      lineHeight: '20px',
    },
  },
});

export const inputRow = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  boxSizing: 'border-box',
  minHeight: 52,
  padding: '12px 16px',
  borderRadius: 12,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: vars.color.primary200,
  /** 크림 카드 위 가로 입력 띠 */
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.header,
  selectors: {
    '&:focus-within': {
      borderColor: vars.color.primaryOrange400,
      boxShadow: `0 0 0 1px ${vars.color.primaryOrange400}`,
    },
  },
  '@media': {
    [media.tablet]: {
      minHeight: 54,
      padding: '13px 18px',
      borderRadius: 14,
    },
  },
});

export const inputRowError = style({
  borderColor: vars.color.error500,
  boxShadow: `0 0 0 1px ${vars.color.error500}`,
  selectors: {
    '&:focus-within': {
      borderColor: vars.color.error500,
      boxShadow: `0 0 0 1px ${vars.color.error500}`,
    },
  },
});

export const textInput = style({
  zIndex: 1,
  width: '100%',
  border: 'none',
  outline: 'none',
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primary950,
  backgroundColor: 'transparent',
  selectors: {
    '&::placeholder': {
      color: vars.color.primary500,
    },
  },
});

export const textInputMasked = style({
  letterSpacing: '0.25em',
});

export const passwordRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxSizing: 'border-box',
  gap: 8,
  minHeight: 52,
  padding: '12px 12px 12px 16px',
  borderRadius: 12,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: vars.color.primary200,
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.header,
  selectors: {
    '&:focus-within': {
      borderColor: vars.color.primaryOrange400,
      boxShadow: `0 0 0 1px ${vars.color.primaryOrange400}`,
    },
  },
  '@media': {
    [media.tablet]: {
      minHeight: 54,
      padding: '13px 14px 13px 18px',
      borderRadius: 14,
    },
  },
});

export const passwordRowError = style({
  borderColor: vars.color.error500,
  boxShadow: `0 0 0 1px ${vars.color.error500}`,
  selectors: {
    '&:focus-within': {
      borderColor: vars.color.error500,
      boxShadow: `0 0 0 1px ${vars.color.error500}`,
    },
  },
});

export const passwordCol = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  minWidth: 0,
});

export const eyeBtn = style({
  flexShrink: 0,
  alignSelf: 'center',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  background: 'none',
  padding: '4px',
  margin: 0,
  cursor: 'pointer',
  color: vars.color.primary700,
  opacity: 0,
  transition: 'opacity 0.3s',
});

export const eyeBtnOn = style({
  opacity: 1,
});

export const bottomNav = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 4,
  marginTop: 8,
  '@media': {
    [media.tablet]: {
      marginTop: 12,
    },
  },
});

export const muted = style({
  margin: 0,
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primary500,
});

export const signupLink = style({
  margin: 0,
  fontWeight: 700,
  fontSize: 16,
  lineHeight: '20px',
  letterSpacing: '-0.02em',
  color: vars.color.primaryOrange400,
  textDecoration: 'underline',
  textDecorationColor: vars.color.primaryOrange400,
  textUnderlineOffset: 3,
  selectors: {
    '&:visited': {
      color: vars.color.primaryOrange400,
    },
  },
});
