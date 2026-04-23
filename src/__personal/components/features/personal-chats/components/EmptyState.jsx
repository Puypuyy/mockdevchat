import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { EMPTY_STATE_IMG } from '../data/mockChats';

/**
 * Empty content area shown when no conversation is selected.
 * Matches the Figma mailbox illustration + copy.
 */
export default function EmptyState() {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        p: 4,
      }}
    >
      <Box
        component="img"
        src={EMPTY_STATE_IMG}
        alt="No chats"
        sx={{ width: 194, height: 191, objectFit: 'contain' }}
      />
      <Box sx={{ textAlign: 'center', maxWidth: 478 }}>
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 700,
            color: '#292C2F',
            letterSpacing: '-0.18px',
            lineHeight: 1.36,
            mb: 1.5,
          }}
        >
          No chats…yet 👀
        </Typography>
        <Typography
          sx={{
            fontSize: 14,
            color: '#5B6167',
            lineHeight: 1.47,
          }}
        >
          Pick a chat to get started or click search bar to start a new conversation
        </Typography>
      </Box>
    </Box>
  );
}
