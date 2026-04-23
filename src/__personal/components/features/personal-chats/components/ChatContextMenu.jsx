import PropTypes from 'prop-types';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import MarkChatUnreadIcon from '@mui/icons-material/MarkChatUnread';
import NotificationsOffIcon from '@mui/icons-material/NotificationsOff';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PushPinIcon from '@mui/icons-material/PushPin';
import AlarmIcon from '@mui/icons-material/Alarm';
import PersonIcon from '@mui/icons-material/Person';
import BlockIcon from '@mui/icons-material/Block';
import DeleteIcon from '@mui/icons-material/Delete';

/**
 * Context menu shown on right-click or 3-dot button press on a chat item.
 */
export default function ChatContextMenu({ anchorEl, chat, onClose, onAction }) {
  const open = Boolean(anchorEl);
  const isRead = chat?.unreadCount === 0;
  const isMuted = chat?.isMuted;
  const isPinned = chat?.isPinned;

  const handle = (action) => () => {
    onAction(action, chat?.id);
    onClose();
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      slotProps={{
        paper: {
          elevation: 3,
          sx: {
            borderRadius: 2,
            minWidth: 220,
            border: '1px solid',
            borderColor: 'divider',
            py: 0.5,
          },
        },
      }}
    >
      <MenuItem onClick={handle(isRead ? 'markUnread' : 'markRead')} dense>
        <ListItemIcon>
          {isRead ? (
            <MarkChatUnreadIcon fontSize="small" />
          ) : (
            <DoneAllIcon fontSize="small" />
          )}
        </ListItemIcon>
        <ListItemText
          primary={isRead ? 'Mark as unread' : 'Mark as read'}
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <MenuItem onClick={handle('toggleMute')} dense>
        <ListItemIcon>
          {isMuted ? (
            <NotificationsIcon fontSize="small" />
          ) : (
            <NotificationsOffIcon fontSize="small" />
          )}
        </ListItemIcon>
        <ListItemText
          primary={isMuted ? 'Unmute notifications' : 'Mute notifications'}
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <MenuItem onClick={handle('togglePin')} dense>
        <ListItemIcon>
          <PushPinIcon fontSize="small" sx={{ transform: isPinned ? 'none' : 'rotate(45deg)' }} />
        </ListItemIcon>
        <ListItemText
          primary={isPinned ? 'Unpin conversation' : 'Pin conversation'}
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <MenuItem onClick={handle('setReminder')} dense>
        <ListItemIcon>
          <AlarmIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText
          primary="Set reminder"
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <Divider sx={{ my: 0.5 }} />

      <MenuItem onClick={handle('viewContact')} dense>
        <ListItemIcon>
          <PersonIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText
          primary="View contact"
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <MenuItem onClick={handle('blockUser')} dense>
        <ListItemIcon>
          <BlockIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText
          primary="Block user"
          primaryTypographyProps={{ variant: 'body2' }}
        />
      </MenuItem>

      <Divider sx={{ my: 0.5 }} />

      <MenuItem onClick={handle('deleteConversation')} dense sx={{ color: 'error.main' }}>
        <ListItemIcon>
          <DeleteIcon fontSize="small" color="error" />
        </ListItemIcon>
        <ListItemText
          primary="Delete conversation"
          primaryTypographyProps={{ variant: 'body2', color: 'error' }}
        />
      </MenuItem>
    </Menu>
  );
}

ChatContextMenu.propTypes = {
  anchorEl: PropTypes.instanceOf(Element),
  chat: PropTypes.shape({
    id: PropTypes.string,
    unreadCount: PropTypes.number,
    isMuted: PropTypes.bool,
    isPinned: PropTypes.bool,
  }),
  onClose: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};
