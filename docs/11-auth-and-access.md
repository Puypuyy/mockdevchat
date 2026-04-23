# 11 Auth and Access

## Entry Model
- login and registration are handled outside POFChat by POFSIS main
- POFChat receives redirected authenticated entry using SSO-style URL context
- entry context determines whether the user lands in Personal or Business

## Current Access Model
- one user operates in one platform/user type at a time for current MVP behavior
- no active live mode-switching is required in MVP

## Personal Access
- Personal mode has one main role: `Personal User`
- Personal users can access personal chats, group chats, pinned chats, and interaction chat surfaces available to Personal

## Business Access
Business role families currently locked for MVP:
- `Super Admin`
- `Admin`
- `Associate`
- `Customer / Client` as external non-workspace participant

## Business Access Rules
- one Business workspace belongs to one company only
- announcement visibility is open to all Business users
- only Admin can post in announcement channels
- shared inbox exists in MVP as open conversations
- manual assignment is handled by admin/team lead
- archive is allowed only after resolve
- chat assignment and resolve/archive remain Business-only operational controls

## Documentation Rule
When auth/access logic changes, record:
- role names
- route access rules
- visibility rules
- business constraints
- external entry assumptions
