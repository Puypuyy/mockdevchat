import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const TABS = [
  { id: 'chats', label: 'Chats' },
  { id: 'groups', label: 'Groups' },
  { id: 'shops', label: 'Shops' },
];

/**
 * Segmented tab bar for switching between Chats, Groups, and Shops.
 * Matches the Figma pill-style segmented control.
 */
export default function ChatTabBar({ activeTab, onChange }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: '6px',
        bgcolor: '#C8CCD0',
        borderRadius: 2,
        width: '100%',
        gap: 0,
      }}
    >
      {TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <Box
            key={tab.id}
            onClick={() => onChange(tab.id)}
            sx={{
              flex: '1 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              px: 1,
              py: 1,
              borderRadius: '6px',
              bgcolor: isActive ? 'white' : 'transparent',
              cursor: 'pointer',
              transition: 'background-color 0.15s',
              userSelect: 'none',
            }}
          >
            {/* Active indicator dot */}
            {isActive && (
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: '#1D7AFC',
                  flexShrink: 0,
                }}
              />
            )}
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: isActive ? 500 : 400,
                color: '#292C2F',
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
  );
}

ChatTabBar.propTypes = {
  activeTab: PropTypes.oneOf(['chats', 'groups', 'shops']).isRequired,
  onChange: PropTypes.func.isRequired,
};
