import { Typography, Box } from '@mui/material';

/** Pinned chats view for Business workspace. */
export default function BusinessPinnedPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Pinned Chats</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Pinned chats — coming soon.
      </Typography>
    </Box>
  );
}
