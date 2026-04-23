import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';

/**
 * Search bar that expands into a live input on focus.
 * Shows placeholder when idle, becomes an active input when clicked.
 */
export default function PersonalSearchBar({ value, onChange }) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const handleClick = () => {
    setFocused(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleBlur = () => {
    if (!value) setFocused(false);
  };

  return (
    <Box
      onClick={!focused ? handleClick : undefined}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        px: 1.5,
        py: 1.5,
        bgcolor: 'rgba(231,232,234,0.8)',
        borderRadius: 2,
        cursor: focused ? 'text' : 'pointer',
        width: '100%',
        transition: 'box-shadow 0.15s',
        '&:focus-within': {
          boxShadow: '0 0 0 2px rgba(29,122,252,0.25)',
        },
      }}
    >
      <SearchIcon sx={{ fontSize: 20, color: '#747C84', flexShrink: 0 }} />

      {focused ? (
        <InputBase
          inputRef={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={handleBlur}
          placeholder="Search chats, contacts..."
          sx={{
            flex: 1,
            fontSize: 12,
            color: '#292C2F',
            '& input::placeholder': { color: '#747C84' },
          }}
        />
      ) : (
        <Typography
          sx={{
            fontSize: 12,
            color: '#747C84',
            lineHeight: 1.42,
            flex: 1,
            userSelect: 'none',
          }}
        >
          Search chats, contacts...
        </Typography>
      )}

      {value && (
        <IconButton
          size="small"
          onClick={handleClear}
          sx={{ p: 0, color: '#747C84' }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      )}
    </Box>
  );
}

PersonalSearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
