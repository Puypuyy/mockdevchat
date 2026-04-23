import { Typography, Box } from '@mui/material';

/** Onboarding screen for new Business workspace users. */
export default function BusinessOnboardingPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Welcome to POFChat Business</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Onboarding flow — coming soon.
      </Typography>
    </Box>
  );
}
