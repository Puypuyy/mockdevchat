# AGENTS.md

## Project Identity

You are working inside **POFChat**, a dual-mode platform with two product surfaces:

- **POFChat Personal** = individual-first communication workspace
- **POFChat Business** = company-scoped communication workspace for one business organization

This repo follows:
- **Stage 1** as the product source of truth
- **Stage 2** as the engineering foundation and AI operating standard

## Stage Priority Rule

When Stage 1 and older placeholder Stage 2 examples conflict:
- **Stage 1 wins for product scope and feature ownership**
- **Stage 2 wins for repo structure, coding standards, documentation rules, and AI workflow**

## Approved MVP Direction

### Personal MVP
- direct messaging
- chronological chat list
- pinned chats
- group chats
- inline media previews
- mute chats
- quick reply buttons in business interaction chat

### Business MVP
- team collaboration chat
- project threads
- strict threaded replies
- announcement channels
- admin-only posting
- emoji acknowledgment
- shared inbox

### Not in current MVP
- notes
- reminders
- self-tasks
- personal AI assistant
- approvals
- departments
- booking
- payments
- analytics dashboards
- workflow automation
- SLA engine
- ticket queue
- verified business badge
- audio/video calls
- chat assignment
- resolve/archive controls

Do not pull these into implementation unless the task explicitly says the scope changed and the docs are updated in the same task.

## Tech Direction

Default project foundation:
- React
- Vite
- JavaScript (ES modules)
- pnpm
- MUI
- AWS Amplify / AppSync
- Vitest
- Playwright
- ESLint + Prettier

## Non-Negotiable Architecture Rules

1. `src/__personal/` must never import from `src/__business/`
2. `src/__business/` must never import from `src/__personal/`
3. shared reusable code belongs in `src/shared/`
4. backend integration belongs in `src/services/`
5. pure non-React helpers belong in `src/lib/`
6. global cross-mode constants and schemas belong in `src/types/`

## Documentation Update Rule

Whenever you add or change any of the following, update the related markdown file in the same task:

| Change | Required Update |
|---|---|
| New feature/module | `docs/03-feature-inventory.md` |
| New reusable shared component/hook/util/service | `docs/06-shared-registry.md` |
| Architecture or structural decision | `docs/05-architecture-decisions.md` |
| New route or route change | `docs/07-routing-and-navigation.md` |
| Data model change | `docs/08-data-models.md` |
| API/AppSync change | `docs/09-api-and-appsync.md` |
| Auth/access rule change | `docs/11-auth-and-access.md` |
| Environment variable change | `docs/13-environment-rules.md` |
| Role/permission change | `docs/18-roles-and-permissions.md` |

## Reusable Code Tracking Rule

If you create any reusable item, you must register it in `docs/06-shared-registry.md`.

Reusable items include:
- shared components
- shared layouts
- hooks
- utilities
- validators
- formatters
- service helpers
- constants
- context providers
- mode-agnostic patterns that future features will likely reuse

Each entry must include:
- name
- type
- location
- inputs/props
- return/output
- purpose
- consumers
- usage notes
- status

## Workflow Rules

Before coding:
1. inspect related files
2. identify shared reusable code first
3. determine whether the work belongs to personal, business, or shared
4. check whether the feature is actually in current MVP scope
5. list assumptions if the design or logic is incomplete

During coding:
1. implement the smallest useful slice first
2. keep architecture boundaries intact
3. avoid hardcoding data that should be props or config values
4. document assumptions only when needed

Before finishing:
1. update required docs
2. run lint
3. run relevant tests
4. summarize files changed, assumptions, and risks
5. **append a log entry to `docs/ai-change-log.md`** — this is mandatory for every task, no exceptions

## Figma + Cursor Rule

Figma is the design source of truth.
Do not invent unsupported sections, states, or interactions.
For large screens, analyze first, then implement in smaller sections.
When a design pattern repeats, review whether it should become a shared component.
