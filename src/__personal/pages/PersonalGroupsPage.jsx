import { Typography, Box } from '@mui/material';

/** Group chats list for Personal users. */
export default function PersonalGroupsPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Groups</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Group chats — coming soon.
      </Typography>
    </Box>
  );
}
