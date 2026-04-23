# 03 Feature Inventory

This file aligns the approved **Stage 1 MVP scope** with the **Stage 2 repo structure**.

## Status Legend
- planned
- in-progress
- ready
- shipped
- deferred

## Shared / Core MVP Features

| Feature | Ownership | Status | Proposed Owner Folder | Notes |
|---|---|---|---|---|
| direct messaging | Shared | planned | `src/shared/features/chat-core/` | shared conversation/message primitives |
| chronological chat list | Shared | planned | `src/shared/features/conversation-list/` | list rendering and sorting |
| pinned chats | Shared | planned | `src/shared/features/pinned-conversations/` | reusable pin behavior |
| group chats | Shared | planned | `src/shared/features/group-chat/` | available in both modes |
| group avatars | Shared | planned | `src/shared/components/composite/` | shared UI pattern |
| inline media previews | Shared | planned | `src/shared/features/media-preview/` | preview behavior and attachments UI |
| mute chats | Shared | planned | `src/shared/features/conversation-controls/` | mute behavior only |
| quick reply buttons | Shared | planned | `src/shared/features/interactions/` | used in business interaction chat |
| project threads | Shared | planned | `src/shared/features/threads/` | shared thread primitive |
| strict threaded replies | Shared | planned | `src/shared/features/threads/` | reply branching model |
| emoji acknowledgment | Shared | planned | `src/shared/features/reactions/` | reaction/acknowledgment primitive |
| shared inbox | Shared | planned | `src/shared/features/inbox/` | shared inbox UI/model, business controls handled separately |

## Business-Only MVP Features

| Feature | Ownership | Status | Proposed Owner Folder | Notes |
|---|---|---|---|---|
| team collaboration chat | Business only | planned | `src/__business/features/team-collaboration/` | business collaboration surface |
| announcement channels | Business only | planned | `src/__business/features/announcements/` | read-only for most users |
| admin-only posting | Business only | planned | `src/__business/features/announcements/` | admin control |

## Priority B — Next After MVP

| Feature | Ownership | Status | Proposed Owner Folder | Notes |
|---|---|---|---|---|
| audio calls | Shared | deferred | `src/shared/features/calls/` | post-MVP |
| video calls | Shared | deferred | `src/shared/features/calls/` | post-MVP |
| separate business chats from personal/family chats | Personal only | deferred | `src/__personal/features/business-interactions/` | post-MVP refinement |
| verified business badge | Business only | deferred | `src/__business/features/verification/` | post-MVP trust marker |
| ticketing queue | Business only | deferred | `src/__business/features/ticket-queue/` | post-MVP operations |
| chat assignment | Business only | deferred | `src/__business/features/assignment/` | business control |
| resolve/archive chat status | Business only | deferred | `src/__business/features/conversation-status/` | business control |
| templates / FAQ | Business only | deferred | `src/__business/features/templates/` | from broader roadmap |
| internal notes / mentions | Business only | deferred | `src/__business/features/internal-collaboration/` | from broader roadmap |
| SLA tracking | Business only | deferred | `src/__business/features/sla/` | from broader roadmap |
| chat-to-task conversion | Business only | deferred | `src/__business/features/chat-to-task/` | from broader roadmap |
| automation triggers | Business only | deferred | `src/__business/features/automation/` | from broader roadmap |

## Priority C — Growth / Scale Layer

| Feature | Ownership | Status | Proposed Owner Folder | Notes |
|---|---|---|---|---|
| deal tracking | Business only | deferred | `src/__business/features/deals/` | growth layer |
| booking | Business only | deferred | `src/__business/features/booking/` | growth layer |
| payments | Business only | deferred | `src/__business/features/payments/` | growth layer |
| AI assistant / suggestions | Shared | deferred | `src/shared/features/ai/` | later-phase |
| analytics / dashboard / performance | Business only | deferred | `src/__business/features/analytics/` | later-phase |
| personal-to-business upgrade tooling | Shared | deferred | `src/shared/features/upgrade-path/` | future-ready only |

## Explicit Non-MVP Placeholder Areas From Older Stage 2 Drafts

These may exist as future possibilities, but they are **not approved MVP scope right now**:
- personal notes
- personal reminders
- self-tasks
- personal AI assistant
- approvals
- departments
- admin-heavy back office modules beyond current announcement governance

Only add them back if Stage 1 scope is updated first.
