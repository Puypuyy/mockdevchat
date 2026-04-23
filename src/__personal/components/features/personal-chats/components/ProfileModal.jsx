import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LockIcon from '@mui/icons-material/Lock';
import HelpIcon from '@mui/icons-material/Help';
import LogoutIcon from '@mui/icons-material/Logout';
import CircleIcon from '@mui/icons-material/Circle';
import { CURRENT_USER } from '../data/mockChats';

const STATUS_OPTIONS = [
  { id: 'online', label: 'Online', color: '#5DB55D' },
  { id: 'away', label: 'Away', color: '#E2B203' },
  { id: 'busy', label: 'Busy', color: '#B6174B' },
  { id: 'offline', label: 'Appear offline', color: '#8F969D' },
];

const SETTINGS_ITEMS = [
  { icon: EditIcon, label: 'Edit profile' },
  { icon: NotificationsIcon, label: 'Notifications' },
  { icon: LockIcon, label: 'Privacy & security' },
  { icon: HelpIcon, label: 'Help & support' },
];

/**
 * Profile modal opened when the gear icon in the sidebar header is clicked.
 * Shows avatar, name, status picker, and settings shortcuts.
 */
export default function ProfileModal({ open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: { borderRadius: 3, overflow: 'hidden' },
        },
      }}
    >
      {/* Header band */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          pt: 4,
          pb: 6,
          px: 3,
          position: 'relative',
        }}
      >
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: 'white',
            bgcolor: 'rgba(255,255,255,0.15)',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 0, px: 3, pb: 3 }}>
        {/* Avatar — overlapping the header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            mt: -5,
          }}
        >
          <Avatar
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.name}
            sx={{
              width: 80,
              height: 80,
              border: '3px solid white',
              fontSize: 28,
              bgcolor: 'primary.main',
            }}
          >
            {CURRENT_USER.initials}
          </Avatar>

          <Typography
            sx={{ mt: 1.5, fontSize: 18, fontWeight: 600, color: 'text.primary' }}
          >
            {CURRENT_USER.name}
          </Typography>
          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
            {CURRENT_USER.email}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Status picker */}
        <Typography
          sx={{ fontSize: 11, fontWeight: 600, color: 'text.secondary', mb: 1, textTransform: 'uppercase', letterSpacing: '0.04em' }}
        >
          Status
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
          {STATUS_OPTIONS.map((s) => (
            <Box
              key={s.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1.5,
                py: 0.75,
                borderRadius: 10,
                border: '1px solid',
                borderColor: 'divider',
                cursor: 'pointer',
                fontSize: 12,
                color: 'text.primary',
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <CircleIcon sx={{ fontSize: 8, color: s.color }} />
              {s.label}
            </Box>
          ))}
        </Box>

        <Divider sx={{ mb: 1 }} />

        {/* Settings list */}
        <List disablePadding>
          {SETTINGS_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <ListItem key={item.label} disablePadding>
                <ListItemButton sx={{ borderRadius: 2, py: 1 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Icon fontSize="small" sx={{ color: 'text.secondary' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}

          <Divider sx={{ my: 1 }} />

          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 2, py: 1, color: 'error.main' }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <LogoutIcon fontSize="small" color="error" />
              </ListItemIcon>
              <ListItemText
                primary="Sign out"
                primaryTypographyProps={{ variant: 'body2', color: 'error' }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </DialogContent>
    </Dialog>
  );
}

ProfileModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
