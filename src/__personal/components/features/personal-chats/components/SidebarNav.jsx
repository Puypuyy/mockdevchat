import Box from '@mui/material/Box';
import ChatIcon from '@mui/icons-material/Chat';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import DownloadIcon from '@mui/icons-material/Download';
import { POFCHAT_LOGO } from '../data/mockChats';

/**
 * Narrow 64px icon-only navigation rail on the far left (desktop only).
 * Matches the Figma SupportNavLeft component.
 */
export default function SidebarNav() {
  return (
    <Box
      sx={{
        width: 64,
        flexShrink: 0,
        height: '100%',
        bgcolor: 'white',
        borderRight: '1px solid rgba(113,113,113,0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <Box sx={{ p: 2, width: '100%' }}>
        <Box
          component="img"
          src={POFCHAT_LOGO}
          alt="POFChat"
          sx={{ width: 32, height: 32, objectFit: 'cover', mixBlendMode: 'luminosity' }}
        />
      </Box>

      {/* Middle icon buttons */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          alignItems: 'center',
          width: '100%',
          py: 1.25,
          bgcolor: 'white',
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            bgcolor: '#D6D9DB',
            cursor: 'pointer',
            '&:hover': { bgcolor: '#C8CCD0' },
          }}
        >
          <HeadsetMicIcon sx={{ fontSize: 18, color: '#5B6167' }} />
        </Box>
        <Box
          sx={{
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            bgcolor: '#D6D9DB',
            cursor: 'pointer',
            '&:hover': { bgcolor: '#C8CCD0' },
          }}
        >
          <DownloadIcon sx={{ fontSize: 18, color: '#5B6167' }} />
        </Box>
      </Box>

      {/* Bottom active chat button */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          py: 1.25,
          bgcolor: 'white',
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            bgcolor: 'primary.main',
            cursor: 'pointer',
          }}
        >
          <ChatIcon sx={{ fontSize: 18, color: 'white' }} />
        </Box>
      </Box>
    </Box>
  );
}
