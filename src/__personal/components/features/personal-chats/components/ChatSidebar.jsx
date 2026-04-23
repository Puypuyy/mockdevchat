import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import SettingsIcon from '@mui/icons-material/Settings';
import ChatListItem from './ChatListItem';
import ChatTabBar from './ChatTabBar';
import PersonalSearchBar from './PersonalSearchBar';
import PlanDropdown from './PlanDropdown';
import { CURRENT_USER } from '../data/mockChats';

const STATUS_COLORS = {
  online: '#5DB55D',
  away: '#E2B203',
  busy: '#B6174B',
  offline: '#8F969D',
};

function EmptyTabState({ tab }) {
  const messages = {
    groups: { title: 'No groups yet', sub: 'Create or join a group to get started.' },
    shops: { title: 'No shops yet', sub: 'Shop interactions will appear here.' },
    chats: { title: 'No chats yet', sub: 'Start a new conversation.' },
  };
  const m = messages[tab] ?? messages.chats;
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 4, gap: 1 }}>
      <Typography sx={{ fontSize: 14, fontWeight: 600, color: 'text.primary' }}>{m.title}</Typography>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', textAlign: 'center' }}>{m.sub}</Typography>
    </Box>
  );
}

EmptyTabState.propTypes = {
  tab: PropTypes.string.isRequired,
};

function SearchEmptyState({ query }) {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 4, gap: 1 }}>
      <Typography sx={{ fontSize: 14, fontWeight: 600, color: 'text.primary' }}>No results</Typography>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', textAlign: 'center' }}>
        No chats match &quot;{query}&quot;
      </Typography>
    </Box>
  );
}

SearchEmptyState.propTypes = {
  query: PropTypes.string.isRequired,
};

/**
 * The 300px left sidebar panel containing profile header, plan dropdown,
 * search bar, tab bar, and the chat list.
 */
export default function ChatSidebar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  filteredList,
  selectedChatId,
  onSelectChat,
  onChatAction,
  plan,
  setPlan,
  onOpenProfile,
}) {
  return (
    <Box
      sx={{
        width: 300,
        flexShrink: 0,
        height: '100%',
        bgcolor: 'white',
        borderRight: '1px solid rgba(113,113,113,0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Profile header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          flexShrink: 0,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
          <Box sx={{ position: 'relative', flexShrink: 0 }}>
            <Avatar
              src={CURRENT_USER.avatar}
              alt={CURRENT_USER.name}
              sx={{ width: 32, height: 32, fontSize: 13 }}
            >
              {CURRENT_USER.initials}
            </Avatar>
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: STATUS_COLORS[CURRENT_USER.status],
                border: '1.5px solid white',
              }}
            />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography noWrap sx={{ fontSize: 14, fontWeight: 400, color: '#292C2F', lineHeight: 1.42 }}>
              {CURRENT_USER.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography noWrap sx={{ fontSize: 12, color: '#42474B', lineHeight: 1.42 }}>
                Online
              </Typography>
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: STATUS_COLORS.online,
                  flexShrink: 0,
                }}
              />
            </Box>
          </Box>
        </Box>
        <IconButton
          size="small"
          onClick={onOpenProfile}
          sx={{ color: '#5B6167', p: 0.5, '&:hover': { color: 'primary.main', bgcolor: 'transparent' } }}
        >
          <SettingsIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Box>

      {/* Plan dropdown row */}
      <Box
        sx={{
          px: 2,
          py: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          flexShrink: 0,
        }}
      >
        <PlanDropdown plan={plan} onChange={setPlan} />
      </Box>

      {/* Search bar */}
      <Box
        sx={{
          px: 1,
          py: 1,
          borderBottom: '1px solid rgba(113,113,113,0.2)',
          flexShrink: 0,
        }}
      >
        <PersonalSearchBar value={searchQuery} onChange={setSearchQuery} />
      </Box>

      {/* Tab bar */}
      <Box sx={{ px: 1, pt: 1, flexShrink: 0 }}>
        <ChatTabBar activeTab={activeTab} onChange={setActiveTab} />
      </Box>

      {/* Chat list */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 1,
          py: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          '&::-webkit-scrollbar': { width: 4 },
          '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: 2 },
        }}
      >
        {searchQuery && filteredList.length === 0 ? (
          <SearchEmptyState query={searchQuery} />
        ) : filteredList.length === 0 ? (
          <EmptyTabState tab={activeTab} />
        ) : (
          filteredList.map((chat) => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === selectedChatId}
              onSelect={onSelectChat}
              onAction={onChatAction}
            />
          ))
        )}
      </Box>
    </Box>
  );
}

ChatSidebar.propTypes = {
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
  filteredList: PropTypes.array.isRequired,
  selectedChatId: PropTypes.string,
  onSelectChat: PropTypes.func.isRequired,
  onChatAction: PropTypes.func.isRequired,
  plan: PropTypes.string.isRequired,
  setPlan: PropTypes.func.isRequired,
  onOpenProfile: PropTypes.func.isRequired,
};
