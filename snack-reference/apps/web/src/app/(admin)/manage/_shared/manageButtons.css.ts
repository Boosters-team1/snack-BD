import { style } from '@vanilla-extract/css';
import { media, vars } from '@/styles/vars.css';

export const btnOutline = style({
  padding: '10px 16px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.white,
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary700,
  cursor: 'pointer',
  '@media': {
    [media.desktop]: {
      fontSize: 15,
      padding: '12px 20px',
      borderRadius: 14,
    },
  },
});

export const btnOrange = style({
  padding: '10px 16px',
  borderRadius: 12,
  border: 'none',
  backgroundColor: vars.color.primaryOrange400,
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 700,
  color: vars.color.white,
  cursor: 'pointer',
  '@media': {
    [media.desktop]: {
      fontSize: 15,
      padding: '12px 20px',
      borderRadius: 14,
    },
  },
});

export const btnGray = style({
  padding: '10px 16px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  backgroundColor: vars.color.primary100,
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  color: vars.color.primary700,
  cursor: 'pointer',
  '@media': {
    [media.desktop]: {
      fontSize: 15,
      padding: '12px 20px',
      borderRadius: 14,
    },
  },
});

const modalFooterHalfStretch = style({
  flex: 1,
  minWidth: 0,
  width: '100%',
  minHeight: 64,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
});

/** 초대·권한 변경: 취소 + 주요 액션 동일 폭 가로 */
export const modalFooterCancelHalf = style([btnGray, modalFooterHalfStretch]);

export const modalFooterEqual = style({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'stretch',
  gap: 12,
  width: '100%',
  flexShrink: 0,
  marginTop: 'auto',
  paddingTop: 20,
});

/** AppButton(primary) 감싸서 동일 폭 슬롯에 맞춤 */
export const modalFooterPrimaryHalf = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  alignItems: 'stretch',
});

/** `modalFooterPrimaryHalf` 안에서 주황 버튼이 슬롯을 꽉 채우도록 */
export const modalFooterPrimaryBtnFill = style({
  flex: 1,
  width: '100%',
  minHeight: 64,
});

export const btnCreamOutline = style({
  flex: 1,
  padding: '14px 12px',
  borderRadius: 14,
  border: `1px solid ${vars.color.primaryOrange300}`,
  backgroundColor: vars.color.background500,
  fontFamily: 'inherit',
  fontSize: 15,
  fontWeight: 700,
  color: vars.color.primaryOrange400,
  cursor: 'pointer',
});

export const btnOrangeBlock = style([
  btnOrange,
  {
    flex: 1,
    padding: '14px 12px',
    borderRadius: 14,
    fontSize: 15,
  },
]);
