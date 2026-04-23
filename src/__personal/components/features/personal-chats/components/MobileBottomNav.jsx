import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import ChatIcon from '@mui/icons-material/Chat';
import GroupIcon from '@mui/icons-material/Group';
import AppsIcon from '@mui/icons-material/Apps';
import { CURRENT_USER } from '../data/mockChats';

const TABS = [
  { id: 'chats', label: 'Chats', Icon: ChatIcon },
  { id: 'groups', label: 'Groups', Icon: GroupIcon },
  { id: 'apps', label: 'Apps', Icon: AppsIcon },
  { id: 'you', label: 'You', Icon: null },
];

/**
 * Floating bottom tab bar for mobile navigation.
 * Matches the Figma floating_tab component.
 */
export default function MobileBottomNav({ activeTab, onChange }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        p: 1.5,
        pointerEvents: 'none',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          bgcolor: '#FBFCFB',
          border: '1px solid #C8CCD0',
          borderRadius: '32px',
          p: '6px',
          pointerEvents: 'all',
        }}
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const Icon = tab.Icon;
          return (
            <Box
              key={tab.id}
              onClick={() => onChange(tab.id)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                px: 2,
                py: 1,
                borderRadius: '24px',
                bgcolor: isActive ? '#E9F2FF' : 'transparent',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              {tab.id === 'you' ? (
                <Avatar
                  src={CURRENT_USER.avatar}
                  alt={CURRENT_USER.name}
                  sx={{ width: 20, height: 20, fontSize: 10 }}
                >
                  {CURRENT_USER.initials}
                </Avatar>
              ) : (
                <Icon
                  sx={{
                    fontSize: 20,
                    color: isActive ? '#1D7AFC' : '#292C2F',
                  }}
                />
              )}
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#1D7AFC' : '#292C2F',
                  lineHeight: 1.42,
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

MobileBottomNav.propTypes = {
  activeTab: PropTypes.oneOf(['chats', 'groups', 'apps', 'you']).isRequired,
  onChange: PropTypes.func.isRequired,
};
