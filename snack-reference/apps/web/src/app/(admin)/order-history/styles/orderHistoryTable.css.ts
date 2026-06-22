import { style } from '@vanilla-extract/css';
import {
  LIST_TABLE_DESKTOP_FONT_SIZE,
  LIST_TABLE_DESKTOP_LINE_HEIGHT,
} from '@/styles/listPage.constants';
import {
  
  
  
  
  
  
  
  
  
  listTdCompact,
  
  listThCompact,
  listThRightCompact,
} from '@/styles/listPage.css';
import { tabletOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';



export const colApproval = style({
  width: '14%',
  '@media': { [tabletOnly]: { width: '15%' } },
});
export const colProduct = style({
  width: '25%',
  '@media': { [tabletOnly]: { width: '26%' } },
});
export const colAmount = style({
  width: '15%',
});
export const colRequester = style({
  width: '16%',
  '@media': { [tabletOnly]: { width: '17%' } },
});
export const colManager = style({
  width: '14%',
});
export const colRequest = style({
  width: '16%',
  '@media': { [tabletOnly]: { width: '15%' } },
});



export const thRequester = style([
  listThCompact,
  {
    '@media': {
      [media.desktop]: {
        paddingLeft: 50,
      },
    },
  },
]);



/** 데스크톱 주문 금액: 우측 정렬 + 40px 왼쪽으로 시각 이동 */
export const thAmount = style([
  listThRightCompact,
  {
    '@media': {
      [media.desktop]: {
        paddingRight: 60,
      },
    },
  },
]);


export const td = listTdCompact;

export const tdDate = style([td, { whiteSpace: 'nowrap' }]);
export const tdAmount = style([
  td,
  {
    textAlign: 'right',
    '@media': {
      [media.desktop]: {
        paddingRight: 60,
      },
    },
  },
]);
export const tdCenter = style([td, { textAlign: 'center' }]);

/** 데스크톱 테이블: 요청인·담당자 좌측 정렬 */
export const tdPerson = style([td, { textAlign: 'left' }]);

/** 데스크톱 요청인 열: 좌측 정렬 + 약간 오른쪽 여백 */
export const tdRequester = style([
  tdPerson,
  {
    '@media': {
      [media.desktop]: {
        paddingLeft: 50,
      },
    },
  },
]);

export const productTitle = style({
  margin: 0,
  fontWeight: 400,
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: {
      fontSize: LIST_TABLE_DESKTOP_FONT_SIZE,
      lineHeight: LIST_TABLE_DESKTOP_LINE_HEIGHT,
    },
  },
});

export const productTitleLink = style([
  productTitle,
  {
    display: 'inline-block',
    textDecoration: 'none',
    cursor: 'pointer',
    selectors: {
      '&:hover': {
        color: vars.color.primaryOrange400,
        textDecoration: 'underline',
      },
    },
  },
]);

export const productSub = style({
  margin: '4px 0 0',
  fontSize: 12,
  lineHeight: '16px',
  color: vars.color.primary500,
  '@media': {
    [media.desktop]: { fontSize: 16, lineHeight: '22px' },
  },
});

export const requesterCell = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: 8,
  flexWrap: 'wrap',
});

export const instantBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px 10px',
  borderRadius: 999,
  backgroundColor: vars.color.background500,
  color: vars.color.primaryOrange400,
  fontSize: 11,
  fontWeight: 700,
  lineHeight: '14px',
  whiteSpace: 'nowrap',
  '@media': {
    [media.desktop]: { fontSize: 12, lineHeight: '16px' },
  },
});

export const desktopTable = style({
  display: 'none',
  '@media': {
    [media.desktop]: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
    },
  },
});

export const mobileList = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [media.desktop]: { display: 'none' },
  },
});

export const cardItem = style({
  padding: '18px 0',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
});

export const cardItemDivider = style({
  borderBottom: `1px solid ${vars.color.primary200}`,
});

export const cardTopRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 12,
});

export const cardDateMuted = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
});

export const cardMainRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
});

export const thumb = style({
  position: 'relative',
  flexShrink: 0,
  width: 56,
  height: 56,
  borderRadius: 10,
  overflow: 'hidden',
  backgroundColor: vars.color.primary100,
  '@media': {
    [media.tablet]: { width: 64, height: 64 },
  },
});

export const cardProductBlock = style({
  flex: 1,
  minWidth: 0,
});

export const cardProductTitle = style({
  margin: 0,
  fontSize: 15,
  fontWeight: 700,
  lineHeight: '22px',
  color: vars.color.primary950,
  '@media': {
    [media.tablet]: { fontSize: 16, lineHeight: '24px' },
  },
});

export const cardProductTitleLink = style([
  cardProductTitle,
  {
    display: 'block',
    textDecoration: 'none',
    cursor: 'pointer',
    selectors: {
      '&:hover': {
        color: vars.color.primaryOrange400,
        textDecoration: 'underline',
      },
    },
  },
]);

export const cardProductSub = style({
  margin: '4px 0 0',
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
});

export const cardMetaRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
});

export const cardMetaLabel = style({
  fontSize: 13,
  lineHeight: '18px',
  color: vars.color.primary500,
  flexShrink: 0,
});

export const cardMetaValue = style({
  fontSize: 14,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  textAlign: 'right',
});

export const cardMetaValueMuted = style({
  fontSize: 14,
  lineHeight: '20px',
  color: vars.color.primary950,
  textAlign: 'right',
});

export const cardRequesterRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 8,
  flexWrap: 'wrap',
});

export const emptyWrap = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 16px 64px',
  textAlign: 'center',
});

export const emptyTitle = style({
  margin: '20px 0 8px',
  fontSize: 18,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const emptySub = style({
  margin: 0,
  fontSize: 14,
  lineHeight: '22px',
  color: vars.color.primary500,
});

export const emptyCta = style({
  marginTop: 16,
  display: 'inline-block',
  maxWidth: 280,
  width: '100%',
});

export const loadingText = style({
  margin: '32px 0',
  textAlign: 'center',
  color: vars.color.primary500,
  fontSize: 14,
});

export const errorText = style({
  margin: '32px 0',
  textAlign: 'center',
  color: vars.color.error500,
  fontSize: 14,
});

export {listBodyRow as bodyRow, listBodyRowDivider as bodyRowDivider, listBodyRowPlaceholder as bodyRowPlaceholder, listBodyTable as bodyTable, listLabelBarDesktop as labelBar, listLabelTable as labelTable, listMain, listTable as table, listTableCard as tableCard, listThCenterCompact as thCenter, listThCompact as th, listThRightCompact as thRight} from '@/styles/listPage.css';