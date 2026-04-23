import { createTheme } from '@mui/material/styles';

const fontWeights = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const letterSpacings = {
  tighter: '-0.045em',
  tight: '-0.02em',
  normal: '0em',
  wide: '0.01em',
};

const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

const spacingScale = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
};

const shadows = [
  'none',
  '0 0 6px rgba(0,0,0,.02), 0 2px 4px rgba(0,0,0,0.08)',
  '0 2px 8px rgba(0,0,0,0.08)',
  '0 4px 12px rgba(0,0,0,0.10)',
  '0 8px 24px rgba(0,0,0,0.12)',
  '0 12px 32px rgba(0,0,0,0.14)',
  ...Array(19).fill('0 12px 32px rgba(0,0,0,0.14)'),
];

const sharedTypography = {
  fontFamily: `'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  h1: {
    fontSize: '2.625rem',
    lineHeight: 1.28,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacings.tighter,
  },
  h2: {
    fontSize: '2.25rem',
    lineHeight: 1.32,
    fontWeight: fontWeights.bold,
    letterSpacing: '-0.035em',
  },
  h3: {
    fontSize: '1.75rem',
    lineHeight: 1.32,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacings.tight,
  },
  h4: {
    fontSize: '1.5rem',
    lineHeight: 1.34,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacings.tight,
  },
  h5: {
    fontSize: '1.25rem',
    lineHeight: 1.36,
    fontWeight: fontWeights.semibold,
    letterSpacing: '-0.01em',
  },
  h6: {
    fontSize: '1rem',
    lineHeight: 1.2,
    fontWeight: fontWeights.semibold,
    letterSpacing: '-0.0075em',
  },
  subtitle1: {
    fontSize: '1rem',
    lineHeight: 1.42,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.normal,
  },
  subtitle2: {
    fontSize: '0.875rem',
    lineHeight: 1.42,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacings.normal,
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.47,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacings.normal,
  },
  body2: {
    fontSize: '0.875rem',
    lineHeight: 1.47,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacings.normal,
  },
  button: {
    fontSize: '0.875rem',
    lineHeight: 1.2,
    fontWeight: fontWeights.semibold,
    letterSpacing: '0.01em',
    textTransform: 'none',
  },
  caption: {
    fontSize: '0.75rem',
    lineHeight: 1.42,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacings.normal,
  },
  overline: {
    fontSize: '0.6875rem',
    lineHeight: 1.2,
    fontWeight: fontWeights.semibold,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
};

/**
 * Creates the shared MUI theme foundation from a brand-specific config.
 * All typography, spacing, shadows, shape, and component overrides live here.
 * Personal and Business themes each pass their own palette, surfaces, borders, and status tokens.
 *
 * @param {{ palette: object, surfaces: object, borders: object, status: object }} brandConfig
 * @returns {import('@mui/material').Theme}
 */
export function createFoundationTheme(brandConfig) {
  return createTheme({
    spacing: 4,
    shape: {
      borderRadius: radius.md,
    },
    shadows,
    palette: brandConfig.palette,
    typography: {
      ...sharedTypography,
    },

    custom: {
      spacingScale,
      radius,
      fontWeights,
      letterSpacings,
      paragraphSpacing: {
        xs: 8,
        sm: 12,
        md: 16,
        lg: 20,
      },
      borderWidths: {
        thin: 1,
        medium: 1.5,
        thick: 2,
      },
      contentWidth: {
        xs: 480,
        sm: 720,
        md: 960,
        lg: 1200,
        xl: 1440,
      },
      surfaces: brandConfig.surfaces,
      borders: brandConfig.borders,
      status: brandConfig.status,
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          html: {
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          body: {
            margin: 0,
            padding: 0,
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
          },
          p: {
            marginTop: 0,
            marginBottom: `${theme.custom.paragraphSpacing.md}px`,
          },
        }),
      },

      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.custom.radius.md,
            paddingInline: theme.spacing(4),
            paddingBlock: theme.spacing(2),
            fontWeight: theme.custom.fontWeights.semibold,
          }),
          containedPrimary: ({ theme }) => ({
            backgroundColor: theme.palette.primary.main,
            '&:hover': {
              backgroundColor: theme.palette.primary.dark,
            },
          }),
        },
      },

      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.custom.radius.lg,
            boxShadow: theme.shadows[1],
            border: `1px solid ${theme.custom.borders.subtle}`,
            backgroundImage: 'none',
          }),
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: () => ({
            backgroundImage: 'none',
          }),
          rounded: ({ theme }) => ({
            borderRadius: theme.custom.radius.lg,
          }),
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.custom.radius.md,
            backgroundColor: theme.palette.background.paper,
          }),
          notchedOutline: ({ theme }) => ({
            borderColor: theme.custom.borders.subtle,
          }),
        },
      },

      MuiChip: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.custom.radius.pill,
            fontWeight: theme.custom.fontWeights.medium,
          }),
        },
      },

      MuiDialog: {
        styleOverrides: {
          paper: ({ theme }) => ({
            borderRadius: theme.custom.radius.xl,
          }),
        },
      },

      MuiTypography: {
        styleOverrides: {
          root: ({ ownerState, theme }) => ({
            ...(ownerState.variant === 'body1' && {
              marginBottom: theme.custom.paragraphSpacing.sm,
            }),
            ...(ownerState.variant === 'body2' && {
              marginBottom: theme.custom.paragraphSpacing.xs,
            }),
          }),
        },
      },

      MuiDivider: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderColor: theme.custom.borders.subtle,
          }),
        },
      },
    },
  });
}
