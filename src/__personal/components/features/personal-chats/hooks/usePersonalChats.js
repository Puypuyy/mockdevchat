import { useState, useCallback, useMemo } from 'react';
import { MOCK_CHATS, MOCK_GROUPS, MOCK_SHOPS } from '../data/mockChats';

/**
 * Central state hook for the Personal Chats feature.
 * Manages tabs, search, selection, plan, and chat item mutations.
 */
export function usePersonalChats() {
  const [activeTab, setActiveTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [plan, setPlan] = useState('free');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [chats, setChats] = useState(MOCK_CHATS);

  /** Returns the raw list for the active tab before search filtering */
  const tabList = useMemo(() => {
    if (activeTab === 'chats') return chats;
    if (activeTab === 'groups') return MOCK_GROUPS;
    if (activeTab === 'shops') return MOCK_SHOPS;
    return chats;
  }, [activeTab, chats]);

  /** Filtered list after applying the search query */
  const filteredList = useMemo(() => {
    if (!searchQuery.trim()) return tabList;
    const q = searchQuery.toLowerCase();
    return tabList.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q)
    );
  }, [tabList, searchQuery]);

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId) ?? null,
    [chats, selectedChatId]
  );

  const handleSelectChat = useCallback((id) => setSelectedChatId(id), []);

  const handleMarkAsRead = useCallback((id) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0, isNew: false } : c))
    );
  }, []);

  const handleMarkAsUnread = useCallback((id) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 1 } : c))
    );
  }, []);

  const handleToggleMute = useCallback((id) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isMuted: !c.isMuted } : c))
    );
  }, []);

  const handleTogglePin = useCallback((id) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isPinned: !c.isPinned } : c))
    );
  }, []);

  const handleDeleteChat = useCallback((id) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    setSelectedChatId((prev) => (prev === id ? null : prev));
  }, []);

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedChatId,
    selectedChat,
    handleSelectChat,
    plan,
    setPlan,
    profileModalOpen,
    setProfileModalOpen,
    filteredList,
    tabList,
    handleMarkAsRead,
    handleMarkAsUnread,
    handleToggleMute,
    handleTogglePin,
    handleDeleteChat,
  };
}
