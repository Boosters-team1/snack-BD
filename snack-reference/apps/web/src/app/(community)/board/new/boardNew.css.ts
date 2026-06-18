import { style } from '@vanilla-extract/css';
import { communityPage, communityPageBody } from '../../_shared/communityPage.css';
import { vars } from '@/styles/vars.css';

export const page = style([communityPage, communityPageBody]);

export const back = style({
  display: 'inline-block',
  marginBottom: 20,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primaryOrange400,
  textDecoration: 'none',
});

export const title = style({
  margin: '0 0 8px',
  fontSize: 24,
  fontWeight: 700,
  color: vars.color.primary950,
});

export const lead = style({
  margin: '0 0 24px',
  fontSize: 15,
  lineHeight: '22px',
  color: vars.color.primary600,
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  padding: '24px 20px',
  borderRadius: 16,
  backgroundColor: vars.color.white,
  boxShadow: vars.shadow.card,
});

export const label = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.primary700,
});

export const select = style({
  padding: '12px 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  fontSize: 15,
  fontFamily: 'inherit',
  color: vars.color.primary950,
  backgroundColor: vars.color.white,
});

export const input = style({
  padding: '12px 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  fontSize: 15,
  fontFamily: 'inherit',
  color: vars.color.primary950,
});

export const textarea = style({
  padding: '12px 14px',
  borderRadius: 12,
  border: `1px solid ${vars.color.primary200}`,
  fontSize: 15,
  lineHeight: '22px',
  fontFamily: 'inherit',
  color: vars.color.primary950,
  resize: 'vertical',
  minHeight: 200,
});

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 16,
  marginTop: 8,
});

export const cancelLink = style({
  fontSize: 15,
  fontWeight: 600,
  color: vars.color.primary600,
  textDecoration: 'underline',
});

export const errorText = style({
  margin: 0,
  fontSize: 14,
  color: vars.color.error500,
});
