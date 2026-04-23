import { Typography, Box } from '@mui/material';

/** Business dashboard — entry point after login. */
export default function BusinessDashboardPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Business Dashboard</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Dashboard — coming soon.
      </Typography>
    </Box>
  );
}
