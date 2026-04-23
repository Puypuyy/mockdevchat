import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';

/**
 * PersonalShell — root layout for the Personal surface.
 * Renders the shared chrome (nav, header) around all Personal pages.
 * Navigation and sidebar will be added here as the design system grows.
 */
export default function PersonalShell() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar / Nav placeholder */}
      <Box
        component="nav"
        sx={{ width: 72, flexShrink: 0, bgcolor: 'primary.main' }}
        aria-label="Personal navigation"
      />

      {/* Main content area */}
      <Box component="main" sx={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
