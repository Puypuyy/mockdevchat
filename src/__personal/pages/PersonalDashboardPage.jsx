import { Typography, Box } from '@mui/material';

/** Personal dashboard — entry point after login. */
export default function PersonalDashboardPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Personal Dashboard</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Dashboard — coming soon.
      </Typography>
    </Box>
  );
}
