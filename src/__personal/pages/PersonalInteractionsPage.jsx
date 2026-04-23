import { Typography, Box } from '@mui/material';

/** Business interaction / brand chat surface for Personal users. */
export default function PersonalInteractionsPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Interactions</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Business interaction chat with quick-reply actions — coming soon.
      </Typography>
    </Box>
  );
}
