import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const modalBackdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 250,
  backgroundColor: 'rgba(0,0,0,0.45)',
});

export const modalCenter = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 260,
  width: 'min(400px, calc(100vw - 32px))',
  maxHeight: 'min(90vh, 640px)',
  overflow: 'auto',
  padding: 8,
  boxSizing: 'border-box',
});

/** 회원 초대·권한 변경 공통: 모바일·태블릿 375×500, 데스크톱 688×664 */
export const inviteModalViewport = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 260,
  boxSizing: 'border-box',
  width: 'min(375px, calc(100vw - 24px))',
  height: 'min(500px, calc(100vh - 24px))',
  maxWidth: 'calc(100vw - 24px)',
  maxHeight: 'calc(100vh - 24px)',
  overflow: 'hidden',
  padding: 0,
  '@media': {
    [media.desktop]: {
      width: 'min(688px, calc(100vw - 32px))',
      height: 'min(664px, calc(100vh - 32px))',
      maxWidth: 'calc(100vw - 32px)',
      maxHeight: 'calc(100vh - 32px)',
    },
  },
});

export const inviteModalCard = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  maxHeight: '100%',
  backgroundColor: vars.color.background400,
  borderRadius: 20,
  boxShadow: vars.shadow.cardStrong,
  boxSizing: 'border-box',
  overflow: 'hidden',
  padding: '22px 18px 18px',
  '@media': {
    [media.tablet]: {
      padding: '26px 22px 22px',
      borderRadius: 22,
    },
    [media.desktop]: {
      padding: '28px 26px 24px',
    },
  },
});

export const inviteModalScroll = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  overflowX: 'hidden',
  WebkitOverflowScrolling: 'touch',
});

/** 계정 탈퇴: 모바일·태블릿 374×484, 데스크톱 704×528 */
export const deleteModalViewport = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 260,
  boxSizing: 'border-box',
  width: 'min(374px, calc(100vw - 24px))',
  height: 'min(484px, calc(100vh - 24px))',
  maxWidth: 'calc(100vw - 24px)',
  maxHeight: 'calc(100vh - 24px)',
  overflow: 'hidden',
  padding: 0,
  '@media': {
    [media.desktop]: {
      width: 'min(704px, calc(100vw - 32px))',
      height: 'min(528px, calc(100vh - 32px))',
      maxWidth: 'calc(100vw - 32px)',
      maxHeight: 'calc(100vh - 32px)',
    },
  },
});

export const deleteModalCard = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  maxHeight: '100%',
  backgroundColor: vars.color.background400,
  borderRadius: 20,
  boxShadow: vars.shadow.cardStrong,
  boxSizing: 'border-box',
  overflow: 'hidden',
  padding: '22px 18px 18px',
  '@media': {
    [media.tablet]: {
      padding: '26px 22px 22px',
      borderRadius: 22,
    },
    [media.desktop]: {
      padding: '28px 26px 24px',
    },
  },
});

export const deleteModalBody = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  overflowX: 'hidden',
  WebkitOverflowScrolling: 'touch',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
});

export const deleteModalIconsRow = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
  marginTop: 4,
  flexShrink: 0,
});

/** 경고 아이콘 (`/ic_warning.svg`) */
export const deleteModalIconExclamation = style({
  width: 66.24,
  height: 71.802,
  objectFit: 'contain',
  flexShrink: 0,
});

/** 삭제 일러스트 (`/ic_delete_product.svg`) */
export const deleteModalIconProduct = style({
  width: 220.8,
  height: 112.753,
  objectFit: 'contain',
  flexShrink: 0,
});

export const modalCard = style({
  backgroundColor: vars.color.background400,
  borderRadius: 20,
  padding: '28px 22px 24px',
  boxShadow: vars.shadow.cardStrong,
  boxSizing: 'border-box',
  '@media': {
    [media.tablet]: {
      padding: '36px 32px 32px',
      width: 440,
    },
  },
});

export const modalTitle = style({
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const modalTitleCenter = style({
  margin: 0,
  marginTop: 12,
  fontSize: 20,
  fontWeight: 700,
  color: vars.color.primary950,
  textAlign: 'center',
});

export const deleteModalTitle = style({
  margin: 0,
  marginTop: 20,
  fontSize: 20,
  fontWeight: 700,
  color: vars.color.primary950,
  textAlign: 'center',
});

export const modalField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  marginTop: 18,
});

export const modalLabel = style({
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary700,
});

export const modalInput = style({
  width: '100%',
  minHeight: 48,
  padding: '0 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 15,
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
});

export const modalFooter = style({
  display: 'flex',
  gap: 10,
  marginTop: 28,
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  width: '100%',
});

export const modalFooterSplit = style({
  display: 'flex',
  gap: 12,
  marginTop: 28,
  justifyContent: 'stretch',
});

export const deleteModalFooter = style([
  modalFooterSplit,
  {
    marginTop: 'auto',
    flexShrink: 0,
    paddingTop: 16,
    width: '100%',
  },
]);

export const deleteMsg = style({
  margin: 0,
  marginTop: 20,
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary700,
  textAlign: 'center',
  maxWidth: '100%',
  padding: '0 8px',
});

export const selectWrap = style({
  position: 'relative',
});

export const selectBtn = style({
  width: '100%',
  minHeight: 48,
  padding: '0 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxSizing: 'border-box',
});

export const selectMenu = style({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 'calc(100% + 4px)',
  zIndex: 2,
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.card,
  overflow: 'hidden',
});

export const selectOption = style({
  width: '100%',
  padding: '12px 14px',
  border: 'none',
  background: vars.color.white,
  textAlign: 'left',
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.background500,
    },
  },
});
