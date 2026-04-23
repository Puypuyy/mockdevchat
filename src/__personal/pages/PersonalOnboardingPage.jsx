import { Typography, Box } from '@mui/material';

/** Onboarding screen for new Personal users. */
export default function PersonalOnboardingPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Welcome to POFChat Personal</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Onboarding flow — coming soon.
      </Typography>
    </Box>
  );
}
