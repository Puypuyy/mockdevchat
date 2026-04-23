import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AppsIcon from '@mui/icons-material/Apps';
import { POFCHAT_LOGO } from '../data/mockChats';

/**
 * Mobile top header with logo, title, Free badge, and icon buttons.
 * Matches the Figma mobile header design.
 */
export default function MobileHeader({ plan, onSwitchTab, activeMode }) {
  return (
    <Box sx={{ flexShrink: 0, bgcolor: 'white' }}>
      {/* Main header row */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 1.5,
          py: 1.5,
        }}
      >
        {/* Left: logo + title + plan badge */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            component="img"
            src={POFCHAT_LOGO}
            alt="POFChat"
            sx={{ width: 32, height: 32, objectFit: 'cover', mixBlendMode: 'luminosity' }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 600,
                color: '#292C2F',
                letterSpacing: '-0.16px',
                lineHeight: 1.32,
                whiteSpace: 'nowrap',
              }}
            >
              POFChat Personal
            </Typography>
            <Box
              sx={{
                border: '1px solid #579DFF',
                borderRadius: '16px',
                px: 1,
                py: 0.75,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <Typography sx={{ fontSize: 12, color: '#292C2F', lineHeight: 1.42 }}>
                {plan === 'paid' ? 'Pro' : 'Free'}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Right: icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton size="small" sx={{ p: 0.5, color: '#292C2F' }}>
            <NotificationsIcon sx={{ fontSize: 24 }} />
          </IconButton>
          <IconButton size="small" sx={{ p: 0.5, color: '#292C2F' }}>
            <AppsIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Personal / Business mode switcher */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 1.5,
          pb: 1,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flex: 1,
            gap: '4px',
            bgcolor: '#F7F8F8',
            borderRadius: 2,
            p: '4px',
          }}
        >
          {['Personal', 'Business'].map((mode) => {
            const isActive = activeMode === mode.toLowerCase();
            return (
              <Box
                key={mode}
                onClick={() => onSwitchTab(mode.toLowerCase())}
                sx={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  px: 2.5,
                  py: 0.5,
                  borderRadius: '6px',
                  bgcolor: isActive ? 'white' : 'transparent',
                  boxShadow: isActive
                    ? '0px 0px 6px 0px rgba(0,0,0,0.02), 0px 2px 4px 0px rgba(0,0,0,0.08)'
                    : 'none',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    color: isActive ? '#0073CF' : '#292C2F',
                    lineHeight: '19.416px',
                    textAlign: 'center',
                  }}
                >
                  {mode}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}

MobileHeader.propTypes = {
  plan: PropTypes.oneOf(['free', 'paid']).isRequired,
  onSwitchTab: PropTypes.func.isRequired,
  activeMode: PropTypes.string.isRequired,
};
