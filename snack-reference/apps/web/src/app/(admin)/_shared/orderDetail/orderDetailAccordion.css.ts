import { style } from '@vanilla-extract/css';
import { pretendard } from '@/styles/fonts';
import { belowAppDesktop, mobileOnly } from '@/styles/mediaQueries';
import { media, vars } from '@/styles/vars.css';

const tabletUp = media.tablet;

export const sectionBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
});

export const sectionHeaderBtn = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
  padding: 0,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: pretendard,
  textAlign: 'left',
  '@media': {
    [tabletUp]: { cursor: 'default', pointerEvents: 'none' },
  },
});

export const sectionHeaderStatic = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
});

export const sectionTitle = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: '20px',
  color: vars.color.primary950,
  '@media': {
    [media.desktop]: { fontSize: 18, lineHeight: '22px' },
  },
});

export const sectionDate = style({
  fontSize: 14,
  fontWeight: 500,
  lineHeight: '18px',
  color: vars.color.primary500,
  whiteSpace: 'nowrap',
  flexShrink: 0,
});

export const accordionChevron = style({
  width: 20,
  height: 20,
  flexShrink: 0,
  color: vars.color.primary950,
  transition: 'transform 0.2s ease',
  '@media': {
    [tabletUp]: { display: 'none' },
  },
});

export const accordionChevronCollapsed = style({
  transform: 'rotate(180deg)',
});

export const sectionBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
});

export const sectionBodyCollapsed = style({
  '@media': {
    [mobileOnly]: { display: 'none' },
  },
});

/** 섹션 제목 바로 아래 구분선 (요청 정보·요청 결과) */
export const titleBelowDivider = style({
  width: '100%',
  height: 0,
  border: 'none',
  borderBottom: `1px solid ${vars.color.primary100}`,
  margin: 0,
  flexShrink: 0,
});

export const sectionHeaderStaticLeadingDate = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 0,
  width: '100%',
});

export const sectionDateLeading = style({
  fontSize: 14,
  fontWeight: 500,
  lineHeight: '18px',
  color: vars.color.primary500,
  whiteSpace: 'nowrap',
  alignSelf: 'flex-start',
  margin: 0,
});

export const accordionChevronUntilDesktop = style({
  '@media': {
    [media.desktop]: { display: 'none' },
  },
});

export const sectionHeaderBtnUntilDesktop = style({
  '@media': {
    [media.desktop]: { cursor: 'default', pointerEvents: 'none' },
  },
});

export const sectionBodyCollapsedUntilDesktop = style({
  '@media': {
    [belowAppDesktop]: { display: 'none' },
  },
});

export const sectionDateInHeader = style({
  '@media': {
    [mobileOnly]: { display: 'none' },
  },
});

export const sectionDateInHeaderUntilDesktop = style({
  '@media': {
    [belowAppDesktop]: { display: 'none' },
  },
});

export const sectionDateTrailingInBody = style({
  '@media': {
    [tabletUp]: { display: 'none' },
  },
});
