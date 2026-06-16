import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

const pretendard = `'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif`;

const fieldRadius = '8px';
const borderOrange = `1px solid ${vars.color.primaryOrange300}`;

export const backdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: '199',
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
  boxSizing: 'border-box',
});

/** 중앙 정렬만 담당 — 전체 화면을 덮지 않아 우하단 FAB와 겹침 레이어 분리 */
export const dialogShell = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: '210',
  width: 'max-content',
  maxWidth: 'calc(100vw - 16px)',
  padding: 8,
  boxSizing: 'border-box',
  pointerEvents: 'none',
  '@media': {
    [media.desktop]: {
      padding: 24,
    },
  },
});

/** 모바일·태블릿: 375×770 고정(작은 뷰포트는 축소), 데스크톱: 688×1048 고정 */
export const dialog = style({
  position: 'relative',
  pointerEvents: 'auto',
  boxSizing: 'border-box',
  width: '375px',
  maxWidth: 'min(375px, calc(100vw - 32px))',
  height: '770px',
  maxHeight: 'min(770px, calc(100vh - 32px))',
  overflowY: 'auto',
  overflowX: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: 20,
  padding: '24px 22px 22px',
  borderRadius: 16,
  backgroundColor: vars.color.background400,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
  '@media': {
    [media.desktop]: {
      width: '688px',
      maxWidth: '688px',
      height: '1048px',
      maxHeight: 'min(1048px, calc(100vh - 48px))',
    },
  },
});

/** Compact confirm dialog — 모바일: 좁은 카드 / 태블릿+: 704×560 */
export const confirmDialog = style({
  position: 'relative',
  pointerEvents: 'auto',
  boxSizing: 'border-box',
  width: 'min(340px, calc(100vw - 32px))',
  maxWidth: 'min(340px, calc(100vw - 32px))',
  padding: '22px 20px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.background400,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  gap: 18,
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
      width: 0,
      height: 0,
      backgroundColor: 'transparent',
    },
  },
  '@media': {
    [media.tablet]: {
      width: '704px',
      maxWidth: 'min(704px, calc(100vw - 32px))',
      height: '560px',
      maxHeight: 'min(560px, calc(100vh - 32px))',
      padding: '40px 56px 36px',
      gap: 28,
      justifyContent: 'center',
      overflowY: 'auto',
      overflowX: 'hidden',
    },
    [media.desktop]: {
      padding: '44px 60px 40px',
    },
  },
});

export const confirmIllustrations = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  width: '100%',
  '@media': {
    [media.tablet]: {
      gap: 20,
    },
  },
});

export const confirmImgMark = style({
  display: 'block',
  width: 56,
  height: 'auto',
  '@media': {
    [media.tablet]: {
      width: 72,
    },
  },
});

export const confirmImgDelete = style({
  display: 'block',
  width: '100%',
  maxWidth: 210,
  height: 'auto',
  '@media': {
    [media.tablet]: {
      maxWidth: 360,
    },
  },
});

export const confirmTitle = style({
  fontFamily: pretendard,
  fontSize: 18,
  fontWeight: 700,
  lineHeight: '24px',
  color: vars.color.primary950,
  margin: 0,
  width: '100%',
  textAlign: 'center',
  '@media': {
    [media.tablet]: {
      fontSize: 22,
      lineHeight: '30px',
    },
  },
});

export const confirmBodyLines = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  width: '100%',
  alignItems: 'center',
  '@media': {
    [media.tablet]: {
      gap: 12,
    },
  },
});

export const confirmBodyLine = style({
  fontFamily: pretendard,
  fontSize: 14,
  lineHeight: '22px',
  color: vars.color.primary700,
  margin: 0,
  maxWidth: '100%',
  '@media': {
    [media.tablet]: {
      fontSize: 16,
      lineHeight: '26px',
    },
  },
});

export const confirmActions = style({
  display: 'flex',
  flexDirection: 'row',
  gap: 12,
  width: '100%',
  marginTop: 4,
  '@media': {
    [media.tablet]: {
      gap: 16,
      marginTop: 12,
      maxWidth: 520,
    },
  },
});

export const header = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 12,
  width: '100%',
  paddingBottom: 4,
});

export const title = style({
  fontFamily: pretendard,
  fontSize: 20,
  fontWeight: 700,
  lineHeight: '26px',
  textAlign: 'left',
  color: vars.color.primary950,
  width: '100%',
});

export const headerRule = style({
  width: '100%',
  height: 1,
  backgroundColor: vars.color.primaryOrange300,
  opacity: 0.45,
});

export const fieldGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  width: '100%',
});

export const imageBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 8,
  width: '100%',
});

export const imageDrop = style({
  boxSizing: 'border-box',
  width: 140,
  height: 140,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  border: borderOrange,
  borderRadius: fieldRadius,
  color: vars.color.primaryOrange400,
  cursor: 'pointer',
  backgroundColor: vars.color.white,
  ':hover': {
    backgroundColor: vars.color.secondaryIllustration02,
  },
});

export const imagePreviewWrap = style({
  position: 'relative',
  width: 140,
  height: 140,
  border: borderOrange,
  borderRadius: fieldRadius,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: vars.color.white,
});

export const removeImageBtn = style({
  position: 'absolute',
  top: -8,
  right: -8,
  width: 28,
  height: 28,
  borderRadius: '50%',
  border: `1px solid ${vars.color.primaryOrange300}`,
  backgroundColor: vars.color.white,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 14,
  lineHeight: 1,
  color: vars.color.primaryOrange400,
});

export const fieldError = style({
  fontSize: 13,
  color: vars.color.error500,
});

export const formFields = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 18,
  width: '100%',
});

export const rowTwo = style({
  display: 'flex',
  flexDirection: 'row',
  gap: 12,
  width: '100%',
});

export const flex1 = style({
  flex: 1,
  minWidth: 0,
});

export const label = style({
  display: 'block',
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  marginBottom: 2,
});

export const input = style({
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 48,
  padding: '12px 14px',
  borderRadius: fieldRadius,
  border: borderOrange,
  outline: 'none',
  fontFamily: pretendard,
  fontSize: 14,
  color: vars.color.primary950,
  backgroundColor: vars.color.white,
  '::placeholder': {
    color: vars.color.primary400,
  },
});

export const select = style({
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 48,
  padding: '12px 14px',
  borderRadius: fieldRadius,
  border: borderOrange,
  outline: 'none',
  fontFamily: pretendard,
  fontSize: 14,
  color: vars.color.primary950,
  backgroundColor: vars.color.white,
  cursor: 'pointer',
});

export const actions = style({
  display: 'flex',
  flexDirection: 'row',
  gap: 12,
  width: '100%',
  marginTop: 4,
});

export const cancelBtn = style({
  flex: 1,
  minHeight: 52,
  borderRadius: fieldRadius,
  border: `1px solid ${vars.color.primaryOrange300}`,
  backgroundColor: vars.color.secondaryIllustration02,
  color: vars.color.primaryOrange400,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const submitBtn = style({
  flex: 1,
  minHeight: 52,
  borderRadius: fieldRadius,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  color: vars.color.white,
  fontFamily: pretendard,
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  ':disabled': {
    opacity: 0.45,
    cursor: 'not-allowed',
  },
});

export const hiddenFile = style({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
});
