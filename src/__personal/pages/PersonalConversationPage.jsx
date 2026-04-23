import { Typography, Box } from '@mui/material';
import { useParams } from 'react-router-dom';

/** Single conversation thread view for Personal. */
export default function PersonalConversationPage() {
  const { conversationId } = useParams();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Conversation</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Conversation {conversationId} — coming soon.
      </Typography>
    </Box>
  );
}
