import { style } from '@vanilla-extract/css';

export const skipLink = style({
  position: 'fixed',
  top: '8px',
  left: '8px',
  zIndex: 9999,
  padding: '12px 16px',
  borderRadius: '8px',
  background: '#ffffff',
  color: '#1d559d',
  fontFamily: 'inherit',
  fontWeight: 600,
  textDecoration: 'underline',
  transform: 'translateY(-200%)',
  transition: 'transform 160ms ease',
  selectors: {
    '&:focus': {
      transform: 'translateY(0)',
      outline: '3px solid #1d559d',
      outlineOffset: '2px',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});
