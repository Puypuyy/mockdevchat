import PropTypes from 'prop-types';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getAppTheme } from '../theme';
import { isBusinessPath, resolveMode } from './modeResolver';

/**
 * Derives the active app mode from the current URL.
 * Checks the pathname first (post-redirect), then falls back to the query param
 * injected by POFSIS during SSO redirect.
 *
 * @returns {'personal' | 'business'}
 */
function deriveMode() {
  const { pathname } = window.location;
  if (isBusinessPath(pathname)) return 'business';
  return resolveMode();
}

AppProviders.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Wraps the app with all global providers.
 * Selects the correct MUI theme (personal or business) based on the entry URL.
 * Add future providers (auth context, query client, etc.) here.
 */
export default function AppProviders({ children }) {
  const theme = getAppTheme(deriveMode());

  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </BrowserRouter>
  );
}
