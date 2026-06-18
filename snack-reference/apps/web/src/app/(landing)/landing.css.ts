import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/vars.css';
import {
  desktopBubbleOverlayTopPx,
  desktopLandingMainHeight,
  headlineType,
  landingGnbHeightDesktopPx,
  layoutMobile,
  layoutTablet,
  layoutWide,
  mobileAuthButtonsGapPx,
  mobileAuthMaxWidthPx,
  mobileAuthToBubblesGapPx,
  mobileBubbleGridGapPx,
  mobileHeroHeightPx,
  mobileLandingPaddingTopPx,
  mobileLogoToAuthGapPx,
  narrowLandingMainHeight,
  pretendard,
  tabletBubbleOverlayTopPx,
} from './landingConstants';

// ==========================================
// 1. 메인 컨테이너 및 상단 스택 (원래 수치 100% 반영)
// ==========================================
export const main = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  width: 'min(312px, 100%)',
  maxWidth: 312,
  marginLeft: 'auto',
  marginRight: 'auto',
  boxSizing: 'border-box',
  minHeight: narrowLandingMainHeight,
  height: narrowLandingMainHeight,
  maxHeight: narrowLandingMainHeight,
  flexShrink: 0,
  padding: `${String(mobileLandingPaddingTopPx)}px 0 0`,
  position: 'relative',
  zIndex: 0,
  backgroundColor: 'transparent',
  overflowX: 'clip',
  overflowY: 'visible',
  '@media': {
    [layoutTablet]: {
      width: 744,
      maxWidth: 744,
      padding: '28px 0 0',
      overflow: 'visible',
    },
    [layoutWide]: {
      width: '100%',
      maxWidth: 1920,
      minHeight: `min(${desktopLandingMainHeight}, calc(100svh - ${String(landingGnbHeightDesktopPx)}px))`,
      height: `min(${desktopLandingMainHeight}, calc(100svh - ${String(landingGnbHeightDesktopPx)}px))`,
      maxHeight: desktopLandingMainHeight,
      padding: 0,
      overflow: 'visible',
    },
  },
});

export const topStack = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  width: '100%',
  margin: '0 auto',
  padding: '0 12px',
  boxSizing: 'border-box',
  flexShrink: 0,
  '@media': {
    [layoutMobile]: { gap: mobileLogoToAuthGapPx, padding: '0 16px' },
    [layoutTablet]: { gap: 20, padding: '0 20px', position: 'relative', zIndex: 2 },
    [layoutWide]: { gap: 0, padding: '0 16px' },
  },
});

export const logoRow = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  '@media': {
    [layoutTablet]: { marginTop: 89 },
    [layoutWide]: { marginTop: 72, width: 504, height: 128 },
  },
});

export const logoImg = style({
  width: 'min(200px, 88vw)',
  height: 'auto',
  maxWidth: 240,
  objectFit: 'contain',
  display: 'block',
  '@media': {
    [layoutMobile]: { width: 'min(220px, 72vw)', maxWidth: 220, height: 'auto' },
    [layoutTablet]: { width: 280, maxWidth: 280, height: 'auto' },
    [layoutWide]: { width: 504, maxWidth: 504, height: 'auto' },
  },
});

export const mobileAuth = style({
  display: 'none',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: mobileAuthButtonsGapPx,
  width: '100%',
  maxWidth: 280,
  '@media': { [layoutMobile]: { display: 'flex', maxWidth: mobileAuthMaxWidthPx } },
});

export const mobileAuthBtn = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  boxSizing: 'border-box',
  width: '100%',
  padding: '12px 16px',
  borderRadius: vars.radius.full,
  border: `2px solid ${vars.color.primaryOrange400}`,
  backgroundColor: vars.color.white,
  color: vars.color.primaryOrange400,
  fontFamily: pretendard,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: '18px',
  textDecoration: 'none',
});

export const pillOutline = style({
  ...headlineType,
  display: 'flex',
  alignSelf: 'stretch',
  boxSizing: 'border-box',
  padding: '12px 14px',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: vars.radius.full,
  border: `3px solid ${vars.color.primaryOrange300}`,
  backgroundColor: vars.color.white,
  color: vars.color.primaryOrange400,
  fontSize: 13,
  lineHeight: '18px',
  '@media': {
    [layoutMobile]: { display: 'none' },
    [layoutTablet]: { alignSelf: 'center', width: 'max-content', padding: '10px 16px', fontSize: 15, lineHeight: '22px' },
    [layoutWide]: { marginTop: 48, alignSelf: 'center', width: 'max-content', padding: '20px 32px', fontSize: 26, lineHeight: '32px', whiteSpace: 'nowrap', border: `4px solid ${vars.color.primaryOrange300}` },
  },
});

// ==========================================
// 2. 일러스트 백그라운드 무대 (기존 구조 원복)
// ==========================================
export const stage = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  width: '100%',
});

const heroSlotBottomPinned = {
  order: 0,
  position: 'absolute' as const,
  left: 0,
  right: 0,
  bottom: 0,
  top: 'auto' as const,
  height: mobileHeroHeightPx,
  marginTop: 0,
  minHeight: 0,
  flex: 'none' as const,
  display: 'flex',
  flexDirection: 'column' as const,
  justifyContent: 'flex-end',
  zIndex: 1,
};

export const heroSlot = style({
  order: 2,
  width: '100%',
  marginTop: 16,
  flex: 1,
  minHeight: 160,
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [layoutMobile]: heroSlotBottomPinned,
    [layoutTablet]: heroSlotBottomPinned,
    [layoutWide]: { order: 0, position: 'absolute', top: 131, left: 0, right: 0, bottom: 0, zIndex: 1 },
  },
});

export const heroBreakout = style({
  width: '100%',
  height: '100%',
  minHeight: 160,
  boxSizing: 'border-box',
  paddingLeft: 8,
  paddingRight: 8,
  '@media': {
    [layoutMobile]: { paddingLeft: 0, paddingRight: 0, minHeight: 0, height: '100%', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' },
    [layoutTablet]: { paddingLeft: 37, paddingRight: 37, minHeight: 0, height: '100%', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' },
    [layoutWide]: { position: 'relative', paddingLeft: 123, paddingRight: 123, minHeight: 0, flex: 1, display: 'flex', flexDirection: 'column' },
  },
});

export const heroScene = style({
  position: 'relative',
  width: '100%',
  flex: 1,
  minHeight: 0,
  margin: '0 auto',
  '@media': {
    [layoutMobile]: { width: 670, maxWidth: 670, marginLeft: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' },
    [layoutTablet]: { width: '100%', maxWidth: 670, margin: '0 auto', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' },
    [layoutWide]: { position: 'relative', width: '100%', maxWidth: 'none', display: 'flex', flexDirection: 'column' },
  },
});

export const heroImageWrap = style({
  position: 'relative',
  width: '100%',
  height: '100%',
  minHeight: 160,
  '@media': {
    [layoutMobile]: { flex: 'none', width: 670, height: mobileHeroHeightPx, minHeight: mobileHeroHeightPx, maxWidth: 670, alignSelf: 'center' },
    [layoutTablet]: { flex: 'none', width: 670, height: mobileHeroHeightPx, minHeight: mobileHeroHeightPx, maxWidth: 670, alignSelf: 'center' },
    [layoutWide]: { position: 'relative', flex: 1, minHeight: 320, width: '100%', height: '100%' },
  },
});

export const heroImg = style({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  objectPosition: 'bottom',
});

// ==========================================
// 3. 말풍선 오버레이 영역 (시안 치수 정밀 복구)
// ==========================================
export const bubbleOverlay = style({
  order: 1,
  position: 'relative',
  width: '100%',
  marginTop: 12,
  padding: '0 8px',
  pointerEvents: 'none',
  '@media': {
    [layoutMobile]: { order: 2, position: 'absolute', top: mobileAuthToBubblesGapPx, left: 0, right: 0, marginTop: 0, padding: '0 12px', zIndex: 3 },
    [layoutTablet]: { order: 2, position: 'absolute', top: tabletBubbleOverlayTopPx, left: 0, right: 0, marginTop: 0, padding: 0, zIndex: 3 },
    [layoutWide]: { order: 1, position: 'absolute', left: 0, right: 0, marginTop: 0, top: desktopBubbleOverlayTopPx, padding: 0, zIndex: 2 },
  },
});

// 모바일/태블릿용 타겟 레이아웃
export const bubbleGridNarrow = style({
  display: 'grid',
  width: '100%',
  boxSizing: 'border-box',
  gap: 8,
  gridTemplateColumns: '1fr',
  gridTemplateAreas: `"want" "admin" "variety" "fast"`,
  '@media': {
    [layoutMobile]: { gap: mobileBubbleGridGapPx },
    [layoutTablet]: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' },
    [layoutWide]: { display: 'none' },
  },
});

// 태블릿 전용 고유 마진 픽셀 완벽 원복
export const gWant = style({
  gridArea: 'want', justifySelf: 'end',
  '@media': { [layoutTablet]: { position: 'relative', gridArea: 'unset', justifySelf: 'unset', margin: 0, marginLeft: 400 } },
});
export const gAdmin = style({
  gridArea: 'admin', justifySelf: 'start',
  '@media': { [layoutTablet]: { position: 'relative', gridArea: 'unset', justifySelf: 'unset', margin: 0, marginLeft: 110, marginTop: 5 } },
});
export const gVariety = style({
  gridArea: 'variety', justifySelf: 'end',
  '@media': { [layoutTablet]: { position: 'relative', gridArea: 'unset', justifySelf: 'unset', margin: 0, marginLeft: 542, marginTop: 12 } },
});
export const gFast = style({
  gridArea: 'fast', justifySelf: 'start',
  '@media': { [layoutTablet]: { position: 'relative', gridArea: 'unset', justifySelf: 'unset', margin: 0, marginLeft: 21, marginTop: 23 } },
});

// 데스크톱 (Wide) 전용 레이아웃
export const bubbleDesktopRows = style({
  display: 'none',
  '@media': {
    [layoutWide]: { display: 'flex', flexDirection: 'column', width: '100%', gap: 70, pointerEvents: 'none' },
  },
});

export const bubbleRow1 = style({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  width: '100%',
  boxSizing: 'border-box',
  gap: 24,
  paddingLeft: 220,
  paddingRight: 220,
});

export const bubbleRow2 = style({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  width: '100%',
  boxSizing: 'border-box',
  gap: 24,
  paddingLeft: 58,
  paddingRight: 58,
});

// ==========================================
// 4. 말풍선 엘리먼트 디자인 (공통)
// ==========================================
export const bubbleWrap = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.primaryOrange400,
  padding: '8px 10px',
  width: '100%',
  maxWidth: '100%',
  pointerEvents: 'auto',
  overflow: 'visible',
  minWidth: 0,
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '50%',
      bottom: -9,
      transform: 'translateX(-50%)',
      width: 0,
      height: 0,
      borderStyle: 'solid',
      borderWidth: '10px 8px 0 8px',
      borderColor: `${vars.color.primaryOrange400} transparent transparent transparent`,
    },
  },
  '@media': {
    [layoutMobile]: { width: 'auto', maxWidth: 'min(268px, 92%)' },
    [layoutTablet]: {
      padding: '10px 12px', width: 'auto', maxWidth: 'min(340px, 94%)',
      selectors: { '&::after': { bottom: -11, borderWidth: '11px 9px 0 9px' } },
    },
    [layoutWide]: {
      padding: '22px 34px', width: 'auto', maxWidth: 480, flexShrink: 1,
      selectors: { '&::after': { bottom: -13, borderWidth: '14px 12px 0 12px' } },
    },
  },
});

export const bubbleLabelClass = style({
  ...headlineType,
  margin: 0,
  color: vars.color.white,
  fontSize: 12,
  lineHeight: '16px',
  textAlign: 'center',
  '@media': {
    [layoutTablet]: { fontSize: 14, lineHeight: '18px' },
    [layoutWide]: { fontSize: 26, lineHeight: '32px', fontWeight: 700 },
  },
});
