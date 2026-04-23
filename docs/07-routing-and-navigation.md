# 07 Routing and Navigation

## External Entry Direction
POFChat does not own login and registration directly.

Current direction:
- external login handled by POFSIS main
- redirect into POFChat using SSO-style URL information
- route context includes intended platform/view

## Route Direction
- `/personal/*` for Personal
- `/business/*` for Business

## Landing Behavior
- if platform/view is Personal, user lands in POFChat Personal
- if platform/view is Business, user lands in POFChat Business

## Personal Navigation Direction
Suggested Personal MVP navigation:
- `/personal/onboarding`
- `/personal/dashboard`
- `/personal/chats`
- `/personal/chats/:conversationId`
- `/personal/groups`
- `/personal/pinned`
- `/personal/interactions`

## Business Navigation Direction
Suggested Business MVP navigation:
- `/business/onboarding`
- `/business/dashboard`
- `/business/chats`
- `/business/chats/:conversationId`
- `/business/groups`
- `/business/pinned`
- `/business/inbox`
- `/business/announcements`
- `/business/threads`
- `/business/interactions`

## Dedicated Business Modules
Business should have dedicated screens/modules for:
- shared inbox
- announcements
- project threads

## Core Workflow Routing Direction

### Personal Flow
1. external auth entry
2. redirect to Personal
3. onboarding or dashboard
4. chat list
5. conversation thread
6. group chat / pinned / business interaction routes as needed

### Business Flow
1. external auth entry
2. redirect to Business
3. onboarding or dashboard
4. shared inbox or chat list
5. conversation thread
6. announcements / project threads / group chat as needed

## Navigation Notes
- Personal and Business must remain visually and structurally distinct
- route separation should reinforce the mode boundary
- no active cross-mode switcher is required for MVP
- future cross-mode interaction does not change the current routing structure
