import PropTypes from 'prop-types';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '../theme/theme';

/**
 * Wraps the app with all global providers.
 * Add future providers (auth context, query client, etc.) here.
 */
AppProviders.propTypes = {
  children: PropTypes.node.isRequired,
};

export default function AppProviders({ children }) {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </BrowserRouter>
  );
}
