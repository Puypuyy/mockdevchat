import { createFoundationTheme } from './foundation';

export const businessTheme = createFoundationTheme({
  palette: {
    mode: 'light',
    primary: {
      light: '#295F47',
      main: '#003022',
      dark: '#002016',
      contrastText: '#FFFFFF',
    },
    secondary: {
      light: '#DAE8DA',
      main: '#003F2E',
      dark: '#001711',
      contrastText: '#FFFFFF',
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
      light: '#ACC6B1',
      main: '#295F47',
      dark: '#003022',
      contrastText: '#FFFFFF',
    },
    divider: '#D6D9DB',
  },

  surfaces: {
    canvas: '#FBFCFB',
    surface: '#FFFFFF',
    surfaceAlt: '#DAE8DA',
    surfaceSoft: '#FBFCFB',
    brandSoft: '#DAE8DA',
    successSoft: '#F2FFF2',
    dangerSoft: '#FFECF2',
  },

  borders: {
    subtle: '#D6D9DB',
    strong: '#292C2F',
    brand: '#003F2E',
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
