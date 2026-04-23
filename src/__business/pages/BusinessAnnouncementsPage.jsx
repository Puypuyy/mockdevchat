import { Typography, Box } from '@mui/material';

/**
 * Announcement channels page for Business.
 * Read-only for Associates; Admin-only posting.
 */
export default function BusinessAnnouncementsPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Announcements</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Announcement channels — coming soon.
      </Typography>
    </Box>
  );
}
