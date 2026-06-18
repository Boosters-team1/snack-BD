import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

/** 백드롭 + flex 중앙 정렬 — 모든 미디어에서 뷰포트 정중앙 */
export const faqModalOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 260,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 12,
  boxSizing: 'border-box',
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
});

/** 모바일·태블릿: 375×500. 데스크톱: modalCenter(400px)의 1.5배 */
export const faqModalViewport = style({
  position: 'relative',
  boxSizing: 'border-box',
  width: 'min(375px, 100%)',
  height: 'min(500px, calc(100dvh - 24px))',
  maxHeight: 'calc(100dvh - 24px)',
  overflow: 'hidden',
  flexShrink: 0,
  '@media': {
    [media.desktop]: {
      width: 'min(600px, calc(100vw - 32px))',
      height: 'min(90dvh, 960px)',
      maxHeight: 'min(90dvh, 960px)',
    },
  },
});

export const faqModalCard = style({
  height: '100%',
  maxHeight: '100%',
  '@media': {
    [media.desktop]: {
      padding: '32px 36px 28px',
      borderRadius: 24,
    },
  },
});

export const faqModalTitle = style({
  flexShrink: 0,
});

export const faqModalBody = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'hidden',
});

export const faqQuestionField = style({
  flexShrink: 0,
  marginTop: 0,
});

export const faqAnswerField = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  marginTop: 0,
});

export const faqAnswerTextarea = style({
  flex: 1,
  minHeight: 120,
  width: '100%',
  height: '100%',
  padding: '10px 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 15,
  lineHeight: '22px',
  fontFamily: 'inherit',
  color: vars.color.primary950,
  resize: 'none',
  boxSizing: 'border-box',
  outline: 'none',
  selectors: {
    '&:focus': {
      borderColor: vars.color.primaryOrange400,
    },
    '&::placeholder': {
      color: vars.color.primary500,
    },
  },
});

export const faqModalFooter = style({
  flexShrink: 0,
  marginTop: 16,
});
