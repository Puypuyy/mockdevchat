import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';

/**
 * BusinessShell — root layout for the Business surface.
 * Renders the shared chrome (nav, sidebar) around all Business pages.
 */
export default function BusinessShell() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar / Nav placeholder */}
      <Box
        component="nav"
        sx={{ width: 72, flexShrink: 0, bgcolor: 'secondary.main' }}
        aria-label="Business navigation"
      />

      {/* Main content area */}
      <Box component="main" sx={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
