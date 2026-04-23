import { useState } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CheckIcon from '@mui/icons-material/Check';
import DiamondIcon from '@mui/icons-material/Diamond';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';

const PLAN_OPTIONS = [
  { id: 'free', label: 'Free', description: 'Basic features included', icon: null },
  { id: 'paid', label: 'Pro', description: 'Unlock all features', icon: DiamondIcon },
];

/**
 * Free / Pro plan switcher dropdown in the left sidebar.
 * Matches the Figma design: label + caret-down icon.
 */
export default function PlanDropdown({ plan, onChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const currentOption = PLAN_OPTIONS.find((o) => o.id === plan) ?? PLAN_OPTIONS[0];

  return (
    <>
      <Box
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
          '&:hover': { opacity: 0.8 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {plan === 'paid' && (
            <WorkspacePremiumIcon sx={{ fontSize: 16, color: '#E2B203' }} />
          )}
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 400,
              color: '#292C2F',
              lineHeight: 1.42,
              whiteSpace: 'nowrap',
            }}
          >
            {currentOption.label}
          </Typography>
        </Box>
        <KeyboardArrowDownIcon
          sx={{
            fontSize: 20,
            color: '#292C2F',
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        />
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            elevation: 3,
            sx: {
              borderRadius: 2,
              minWidth: 200,
              border: '1px solid',
              borderColor: 'divider',
              mt: 0.5,
            },
          },
        }}
      >
        {PLAN_OPTIONS.map((option) => {
          const IconComp = option.icon;
          const isSelected = plan === option.id;
          return (
            <MenuItem
              key={option.id}
              onClick={() => {
                onChange(option.id);
                setAnchorEl(null);
              }}
              dense
              sx={{ py: 1.5 }}
            >
              {IconComp && (
                <ListItemIcon>
                  <IconComp fontSize="small" sx={{ color: '#E2B203' }} />
                </ListItemIcon>
              )}
              <ListItemText
                primary={option.label}
                secondary={option.description}
                primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                secondaryTypographyProps={{ variant: 'caption' }}
                inset={!IconComp}
              />
              {isSelected && (
                <CheckIcon sx={{ fontSize: 16, color: 'primary.main', ml: 1 }} />
              )}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}

PlanDropdown.propTypes = {
  plan: PropTypes.oneOf(['free', 'paid']).isRequired,
  onChange: PropTypes.func.isRequired,
};
