import { createFoundationTheme } from './foundation';

export const personalTheme = createFoundationTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#85B8FF',
      main: '#1D7AFC',
      dark: '#0C66E4',
      contrastText: '#FFFFFF',
    },
    secondary: {
      light: '#E9F2FF',
      main: '#388BFF',
      dark: '#0055CC',
      contrastText: '#1C2B41',
    },
    background: {
      default: '#FBFCFB',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#292C2F',
      secondary: '#5B6167',
      disabled: '#8F969D',
    },
    success: {
      light: '#84DD84',
      main: '#5DB55D',
      dark: '#429A42',
      contrastText: '#FFFFFF',
    },
    error: {
      light: '#F75C84',
      main: '#B6174B',
      dark: '#98143F',
      contrastText: '#FFFFFF',
    },
    warning: {
      light: '#FDD84A',
      main: '#E2B203',
      dark: '#AD8700',
      contrastText: '#292C2F',
    },
    info: {
      light: '#85B8FF',
      main: '#1D7AFC',
      dark: '#0C66E4',
      contrastText: '#FFFFFF',
    },
    divider: '#D6D9DB',
  },

  surfaces: {
    canvas: '#FBFCFB',
    surface: '#FFFFFF',
    surfaceAlt: '#E9F2FF',
    surfaceSoft: '#FBFCFB',
    brandSoft: '#E9F2FF',
    successSoft: '#F2FFF2',
    dangerSoft: '#FFECF2',
  },

  borders: {
    subtle: '#D6D9DB',
    strong: '#292C2F',
    brand: '#388BFF',
    success: '#5DB55D',
    danger: '#B6174B',
  },

  status: {
    online: '#5DB55D',
    away: '#E2B203',
    busy: '#B6174B',
    offline: '#8F969D',
  },
});
