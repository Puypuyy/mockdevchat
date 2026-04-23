import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import PushPinIcon from '@mui/icons-material/PushPin';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ChatContextMenu from './ChatContextMenu';

const STATUS_COLORS = {
  online: '#5DB55D',
  away: '#E2B203',
  busy: '#B6174B',
  offline: '#8F969D',
};

/**
 * A single chat item row in the sidebar list.
 * Shows all states: unread, read, active, pinned, muted, new-connection, hover.
 */
export default function ChatListItem({ chat, isActive, onSelect, onAction }) {
  const [hovered, setHovered] = useState(false);
  const [contextAnchor, setContextAnchor] = useState(null);
  const moreButtonRef = useRef(null);

  const isUnread = chat.unreadCount > 0;
  const isPinned = chat.isPinned;
  const isMuted = chat.isMuted;
  const isNew = chat.isNew;

  const bgColor = (() => {
    if (isActive) return '#E7E8EA';
    if (isUnread || isPinned || isNew) return 'rgba(204,224,255,0.7)';
    return 'white';
  })();

  const nameColor = isUnread || isPinned || isNew || isActive ? '#292C2F' : '#5B6167';
  const nameFontWeight = isUnread || isPinned || isNew || isActive ? 600 : 400;

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextAnchor(e.currentTarget);
  };

  const handleMoreClick = (e) => {
    e.stopPropagation();
    setContextAnchor(moreButtonRef.current);
  };

  const handleMenuClose = () => setContextAnchor(null);

  const handleMenuAction = (action, id) => {
    onAction(action, id);
  };

  return (
    <>
      <Box
        onClick={() => onSelect(chat.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onContextMenu={handleContextMenu}
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          px: 1.5,
          py: 0,
          height: 56,
          borderRadius: 2,
          bgcolor: bgColor,
          cursor: 'pointer',
          flexShrink: 0,
          overflow: 'hidden',
          transition: 'background-color 0.15s',
          '&:hover': {
            bgcolor: isActive ? '#E7E8EA' : 'rgba(231,232,234,0.7)',
          },
        }}
      >
        {/* New badge */}
        {isNew && (
          <Box
            sx={{
              position: 'absolute',
              top: -5.5,
              left: 12,
              bgcolor: '#09326C',
              borderRadius: '4px',
              px: '4px',
              py: '2px',
            }}
          >
            <Typography sx={{ fontSize: 10, color: 'white', lineHeight: 1.42 }}>
              New
            </Typography>
          </Box>
        )}

        {/* Avatar */}
        <Box sx={{ position: 'relative', flexShrink: 0 }}>
          <Avatar
            src={chat.avatar}
            alt={chat.name}
            sx={{
              width: 32,
              height: 32,
              fontSize: 13,
              fontWeight: 400,
              bgcolor: chat.avatarColor || '#1D7AFC',
              borderRadius: '50%',
            }}
          >
            {chat.initials}
          </Avatar>
          {/* Online status dot */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 1,
              right: 0,
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: STATUS_COLORS[chat.status] || STATUS_COLORS.offline,
              border: '1.5px solid white',
            }}
          />
        </Box>

        {/* Name + message row */}
        <Box
          sx={{
            flex: '1 0 0',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            minWidth: 0,
            justifyContent: 'center',
          }}
        >
          {/* Name row */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Typography
              noWrap
              sx={{
                fontSize: 14,
                fontWeight: nameFontWeight,
                color: nameColor,
                lineHeight: 1.42,
                flex: 1,
                minWidth: 0,
              }}
            >
              {chat.name}
            </Typography>
            {isPinned && (
              <PushPinIcon sx={{ fontSize: 14, color: '#5B6167', flexShrink: 0 }} />
            )}
            {isMuted && (
              <VolumeOffIcon sx={{ fontSize: 14, color: '#5B6167', flexShrink: 0 }} />
            )}
          </Box>

          {/* Preview + time row */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <Typography
              noWrap
              sx={{
                fontSize: 12,
                color: isMuted ? '#5B6167' : '#42474B',
                lineHeight: 1.42,
                flex: 1,
                minWidth: 0,
              }}
            >
              {chat.lastMessage}
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: '#42474B',
                lineHeight: 1.42,
                flexShrink: 0,
                whiteSpace: 'nowrap',
              }}
            >
              {chat.time}
            </Typography>
          </Box>
        </Box>

        {/* Right side: unread badge or 3-dot button */}
        <Box
          sx={{
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            height: 32,
            justifyContent: 'flex-start',
          }}
        >
          {hovered ? (
            <IconButton
              ref={moreButtonRef}
              size="small"
              onClick={handleMoreClick}
              sx={{
                width: 20,
                height: 20,
                p: 0,
                color: '#5B6167',
                '&:hover': { bgcolor: 'transparent', color: '#292C2F' },
              }}
            >
              <MoreHorizIcon sx={{ fontSize: 18 }} />
            </IconButton>
          ) : isUnread ? (
            <Chip
              label={chat.unreadCount > 9 ? '9+' : chat.unreadCount}
              size="small"
              sx={{
                height: 20,
                minWidth: 20,
                fontSize: 12,
                fontWeight: 400,
                bgcolor: 'white',
                color: '#292C2F',
                borderRadius: '32px',
                px: 0.5,
                '& .MuiChip-label': { px: 0.5 },
              }}
            />
          ) : null}
        </Box>
      </Box>

      <ChatContextMenu
        anchorEl={contextAnchor}
        chat={chat}
        onClose={handleMenuClose}
        onAction={handleMenuAction}
      />
    </>
  );
}

ChatListItem.propTypes = {
  chat: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    lastMessage: PropTypes.string.isRequired,
    time: PropTypes.string.isRequired,
    unreadCount: PropTypes.number,
    isPinned: PropTypes.bool,
    isMuted: PropTypes.bool,
    isNew: PropTypes.bool,
    avatar: PropTypes.string,
    initials: PropTypes.string,
    avatarColor: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  isActive: PropTypes.bool,
  onSelect: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};
