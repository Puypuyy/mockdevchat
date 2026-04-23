import { Typography, Box } from '@mui/material';

/** Project threads view for Business workspace. */
export default function BusinessThreadsPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Project Threads</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Threaded project discussions — coming soon.
      </Typography>
    </Box>
  );
}
