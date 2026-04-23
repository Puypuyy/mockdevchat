# POFChat — Mode Definitions

## Overview
POFChat has two product modes built on one shared application core.

---

## POFChat Personal

### Purpose
POFChat Personal is for an individual user who wants direct messaging, personal organization, and lightweight communication productivity.

### Core Value
- faster direct communication
- easier chat organization
- better access to important contacts
- light group coordination
- smoother brand interaction inside chat

### Personal MVP Features
1. **Direct 1-on-1 Messaging**
   - 1-on-1 chat
   - fast message sending
   - standard chronological chat list

2. **Pinned Chats**
   - pin important chats
   - keep pinned chats at the top
   - quick access to core contacts

3. **Small Group Coordination**
   - group chats
   - clear group avatars
   - inline media previews
   - mute group chats

4. **B2C Transactions and Brand Interactions**
   - quick-reply buttons inside chat
   - Check Order
   - Talk to Agent

### Personal MVP Boundaries
Included:
- direct messaging
- personal chat list
- pinned chats
- small group chats
- quick brand interaction actions

Not included in current MVP:
- audio calls
- video calls
- separate business chats from personal/family chats
- verified business badge
- advanced automation
- notes/context system
- reminders/follow-up engine
- analytics dashboard
- AI reply generation
- chat-to-task workflow

### Personal User Role
- Personal User

### Personal MVP Screens
- Welcome / onboarding
- Personal dashboard
- Chat list
- Conversation thread
- Group chat
- Pinned chats
- Business interaction chat

---

## POFChat Business

### Purpose
POFChat Business is for teams that need structured communication tied to coordination and support handling.

### Core Value
- better asynchronous collaboration
- more organized task/project discussion
- clearer announcements and broadcasts
- accountable support handling through shared inbox workflows

### Business MVP Features
1. **Asynchronous Team Collaboration / Project Threads**
   - team chat
   - project/task-based chat
   - strict threaded replies
   - reply branching from specific file/task/topic

2. **Mass Broadcasts and Announcements**
   - read-only announcement channels
   - admin-only posting
   - emoji reactions for acknowledgment

3. **B2C / B2B Client Support**
   - shared inbox

### Business MVP Boundaries
Included:
- shared team communication
- threaded work discussions
- broadcast communication
- shared inbox for support handling

Not included in current MVP:
- ticketing queue interface
- chat assignment
- resolve/archive status handling
- full workflow automation
- SLA engine
- internal notes and @mentions
- deal tracking
- booking flow
- payment links
- analytics dashboard
- AI assistant
- advanced task conversion and full task board system

### Business MVP Screens
- Welcome / onboarding
- Business dashboard
- Chat list
- Conversation thread
- Group chat
- Pinned chats
- Business interaction / transaction chat
- Shared inbox
- Announcements
- Project threads

### Business Workspace Rule
One Business workspace belongs to one company only.

---

## Shared Surface Between Personal and Business

### Shared Foundation
The shared core should include:
- authentication/session recognition from the wider POFSIS ecosystem
- shared messaging engine
- shared conversation model
- shared chat list and thread primitives
- shared media/message handling
- shared account identity and user context resolution

### Shared Product Primitives
- direct messaging infrastructure
- chat list and conversation thread model
- message composer
- media preview behavior
- mute/pin style conversation controls
- user identity and authentication
- conversation primitives that can expand later

### Separation Rules
Separated parts should include:
- personal experience and dashboard behavior
- business workspace behavior
- role-based business permissions
- company-owned business communication context

---

## Future Cross-Mode Direction
A future product direction exists where:
- a POFChat Personal user can communicate with a POFChat Business workspace
- example: a customer on Personal contacting a shop or seller using Business
- this is future-ready in design, not an active MVP workflow
