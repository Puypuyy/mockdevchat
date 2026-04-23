/**
 * Mock data for the Personal Chats feature.
 * Replace with real API data when backend integration is ready.
 */

export const CURRENT_USER = {
  id: 'me',
  name: 'Josefin Del Monte',
  avatar: 'https://www.figma.com/api/mcp/asset/303e7edc-a23d-4f98-bad7-00ff758be9b6',
  status: 'online',
  initials: 'JD',
  email: 'josefin@example.com',
};

/** @type {Array<import('../types').ChatItem>} */
export const MOCK_CHATS = [
  {
    id: '1',
    name: 'Patricia Lynn Davis',
    lastMessage: 'Lorem ipsum solor sit amet consetetur',
    time: '30 mins ago',
    unreadCount: 9,
    isPinned: true,
    initials: 'PD',
    avatarColor: '#1D7AFC',
    status: 'online',
  },
  {
    id: '2',
    name: 'Mary Elizabeth Johnson',
    lastMessage: 'Lorem ipsum solor sit a...',
    time: 'Just now',
    unreadCount: 9,
    avatar: 'https://www.figma.com/api/mcp/asset/ffa3b716-af48-4277-bc0f-794bf56b6d50',
    initials: 'ME',
    status: 'online',
  },
  {
    id: '3',
    name: 'Clark Kent',
    lastMessage: 'Consectetur adipiscing elit sed do eiusmod tempor',
    time: 'Wednesday 6:07 pm',
    unreadCount: 0,
    avatar: 'https://www.figma.com/api/mcp/asset/d3e4a1c3-2e6f-4776-8a0f-e52fa280ae6c',
    initials: 'CK',
    status: 'online',
  },
  {
    id: '4',
    name: 'Daniel Joseph Williams',
    lastMessage: 'Lorem ipsum solor...',
    time: 'Yesterday 3:14 pm',
    unreadCount: 0,
    avatar: 'https://www.figma.com/api/mcp/asset/ffa3b716-af48-4277-bc0f-794bf56b6d50',
    initials: 'DJ',
    status: 'away',
  },
  {
    id: '5',
    name: 'Michael John Johnson',
    lastMessage: 'Lorem ipsum solor sit am...',
    time: '1 min ago',
    unreadCount: 2,
    isNew: true,
    avatar: 'https://www.figma.com/api/mcp/asset/c5856435-4c29-4bae-aa9c-5fec10ec8d71',
    initials: 'MJ',
    status: 'online',
  },
  {
    id: '6',
    name: 'David Christopher Brown',
    lastMessage: 'Lorem ipsum solor sit...',
    time: 'Today 1:42 pm',
    unreadCount: 0,
    isMuted: true,
    initials: 'DB',
    avatarColor: '#1D7AFC',
    status: 'offline',
  },
  {
    id: '7',
    name: 'Kara Danvers',
    lastMessage: 'Lorem ipsum solor sit...',
    time: 'Monday 7:11 pm',
    unreadCount: 0,
    avatar: 'https://www.figma.com/api/mcp/asset/af4ea864-f86b-4cf8-b6d5-3d79273e0762',
    initials: 'KD',
    status: 'online',
  },
];

export const MOCK_GROUPS = [];
export const MOCK_SHOPS = [];

/** Figma asset — mailbox empty state illustration */
export const EMPTY_STATE_IMG =
  'https://www.figma.com/api/mcp/asset/71d39159-c646-4c95-a928-647e41d00584';

/** Figma asset — POFChat logo */
export const POFCHAT_LOGO =
  'https://www.figma.com/api/mcp/asset/c3fb0252-a187-4fbb-b727-885546894e63';
