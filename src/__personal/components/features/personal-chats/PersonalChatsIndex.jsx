import { useState } from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AppsIcon from '@mui/icons-material/Apps';
import IconButton from '@mui/material/IconButton';
import { useTheme, useMediaQuery } from '@mui/material';

import { usePersonalChats } from './hooks/usePersonalChats';
import SidebarNav from './components/SidebarNav';
import ChatSidebar from './components/ChatSidebar';
import EmptyState from './components/EmptyState';
import ProfileModal from './components/ProfileModal';
import MobileHeader from './components/MobileHeader';
import MobileBottomNav from './components/MobileBottomNav';
import PersonalSearchBar from './components/PersonalSearchBar';
import ChatListItem from './components/ChatListItem';
import { CURRENT_USER } from './data/mockChats';

/** Desktop top navigation bar */
function DesktopTopNav({ activeMode, onSwitchMode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 3,
        py: 1.5,
        bgcolor: 'white',
        borderBottom: '1px solid rgba(0,0,0,0.2)',
        flexShrink: 0,
      }}
    >
      {/* Personal / Business switcher */}
      <Box
        sx={{
          display: 'flex',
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
              onClick={() => onSwitchMode(mode.toLowerCase())}
              sx={{
                px: 2.5,
                py: 0.5,
                borderRadius: '6px',
                bgcolor: isActive ? 'white' : 'transparent',
                boxShadow: isActive
                  ? '0px 0px 6px rgba(0,0,0,0.02), 0px 2px 4px rgba(0,0,0,0.08)'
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

      {/* Right icons */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton size="small" sx={{ p: 0.5, color: '#292C2F' }}>
          <NotificationsIcon sx={{ fontSize: 24 }} />
        </IconButton>
        <IconButton size="small" sx={{ p: 0.5, color: '#292C2F' }}>
          <AppsIcon sx={{ fontSize: 24 }} />
        </IconButton>
        <Avatar
          src={CURRENT_USER.avatar}
          alt={CURRENT_USER.name}
          sx={{ width: 24, height: 24, fontSize: 10, cursor: 'pointer' }}
        >
          {CURRENT_USER.initials}
        </Avatar>
      </Box>
    </Box>
  );
}

DesktopTopNav.propTypes = {
  activeMode: PropTypes.string.isRequired,
  onSwitchMode: PropTypes.func.isRequired,
};

/** Mobile chat list view */
function MobileChatListView({
  searchQuery,
  setSearchQuery,
  filteredList,
  selectedChatId,
  onSelectChat,
  onChatAction,
  mobileTab,
  setMobileTab,
  plan,
  activeMode,
  onSwitchMode,
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: 'white',
        position: 'relative',
      }}
    >
      <MobileHeader plan={plan} onSwitchTab={onSwitchMode} activeMode={activeMode} />

      {/* Search bar */}
      <Box sx={{ px: 1, pb: 1, flexShrink: 0 }}>
        <PersonalSearchBar value={searchQuery} onChange={setSearchQuery} />
      </Box>

      {/* Chat list */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 1,
          pb: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        {filteredList.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={chat.id === selectedChatId}
            onSelect={onSelectChat}
            onAction={onChatAction}
          />
        ))}
      </Box>

      <MobileBottomNav activeTab={mobileTab} onChange={setMobileTab} />
    </Box>
  );
}

MobileChatListView.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
  filteredList: PropTypes.array.isRequired,
  selectedChatId: PropTypes.string,
  onSelectChat: PropTypes.func.isRequired,
  onChatAction: PropTypes.func.isRequired,
  mobileTab: PropTypes.string.isRequired,
  setMobileTab: PropTypes.func.isRequired,
  plan: PropTypes.string.isRequired,
  activeMode: PropTypes.string.isRequired,
  onSwitchMode: PropTypes.func.isRequired,
};

/**
 * PersonalChatsIndex — root entry component for the Personal Chats feature.
 * Renders a full-height responsive layout:
 *   - Desktop: icon nav + chat sidebar + empty/conversation area
 *   - Mobile: chat list with bottom nav
 */
export default function PersonalChatsIndex() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [activeMode, setActiveMode] = useState('personal');
  const [mobileTab, setMobileTab] = useState('chats');

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedChatId,
    handleSelectChat,
    plan,
    setPlan,
    profileModalOpen,
    setProfileModalOpen,
    filteredList,
    handleMarkAsRead,
    handleMarkAsUnread,
    handleToggleMute,
    handleTogglePin,
    handleDeleteChat,
  } = usePersonalChats();

  const handleChatAction = (action, id) => {
    switch (action) {
      case 'markRead':
        handleMarkAsRead(id);
        break;
      case 'markUnread':
        handleMarkAsUnread(id);
        break;
      case 'toggleMute':
        handleToggleMute(id);
        break;
      case 'togglePin':
        handleTogglePin(id);
        break;
      case 'deleteConversation':
        handleDeleteChat(id);
        break;
      default:
        break;
    }
  };

  if (isMobile) {
    return (
      <>
        <MobileChatListView
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredList={filteredList}
          selectedChatId={selectedChatId}
          onSelectChat={handleSelectChat}
          onChatAction={handleChatAction}
          mobileTab={mobileTab}
          setMobileTab={setMobileTab}
          plan={plan}
          activeMode={activeMode}
          onSwitchMode={setActiveMode}
        />
        <ProfileModal
          open={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
        />
      </>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'white' }}>
      {/* Desktop layout row */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Far-left icon nav */}
        <SidebarNav />

        {/* Chat sidebar */}
        <ChatSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredList={filteredList}
          selectedChatId={selectedChatId}
          onSelectChat={handleSelectChat}
          onChatAction={handleChatAction}
          plan={plan}
          setPlan={setPlan}
          onOpenProfile={() => setProfileModalOpen(true)}
        />

        {/* Right panel: top nav + content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <DesktopTopNav activeMode={activeMode} onSwitchMode={setActiveMode} />
          <EmptyState />
        </Box>
      </Box>

      <ProfileModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </Box>
  );
}
