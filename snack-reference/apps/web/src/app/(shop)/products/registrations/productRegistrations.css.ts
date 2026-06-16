import { style } from '@vanilla-extract/css';

import { vars } from '@/styles/vars.css';



export * from './styles/productRegistrationsTable.css';
export * from './styles/productRegistrationsMobile.css';

export const empty = style({
  textAlign: 'center',
  padding: '64px 24px',
  color: vars.color.primary600,
  fontSize: 15,
});

export const emptyLink = style({
  display: 'inline-block',
  marginTop: 16,
  fontWeight: 700,
  color: vars.color.primaryOrange400,
  textDecoration: 'underline',
});

export const errorText = style({
  color: vars.color.error500,
  padding: '16px 0',
});

export {listPage as page, listPageTitle as pageTitle, listSortSelect as sortSelect, listToolbar as toolbar} from '@/styles/listPage.css';