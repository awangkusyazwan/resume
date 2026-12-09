import { globalStyle } from '@vanilla-extract/css';

// Keep focused content clear of the sticky navigation bar.
globalStyle('html', {
  scrollPaddingTop: '8rem',
});
