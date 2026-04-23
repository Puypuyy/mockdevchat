# 05 Architecture Decisions

Use this file as the aligned ADR log for both product direction and repo foundation.

---

## ADR-001: Product shape

### Status
Accepted

### Decision
POFChat is one core application with a shared foundation and two separated experiences:
- `Personal`
- `Business`

### Rationale
This keeps product identity unified while still allowing strict mode boundaries.

### Consequences
- strong separation rules are required between Personal and Business
- shared services and shared UI primitives must be intentionally managed

---

## ADR-002: Stage precedence

### Status
Accepted

### Decision
When product scope and older Stage 2 placeholder examples conflict:
- Stage 1 governs product scope, ownership, and MVP boundaries
- Stage 2 governs repo structure, engineering standards, and AI workflow

### Rationale
This prevents placeholder engineering examples from silently expanding MVP scope.

### Consequences
- docs and agent rules must follow Stage 1 product decisions
- feature additions outside MVP require doc updates first

---

## ADR-003: External authentication entry

### Status
Accepted

### Decision
Login and registration are handled by a separate POFSIS main application, then users are redirected into POFChat.

### Direction
- external auth handled by POFSIS main
- redirect into POFChat with SSO-style URL information
- platform/view context determines Personal or Business entry

### Consequences
- POFChat must resolve user/platform context from external auth entry
- route guards and mode resolution must follow redirect context

---

## ADR-004: Mode entry model

### Status
Accepted

### Decision
For now, one user operates in one platform/user type at a time.

### Direction
- Personal platform users land in Personal
- Business platform users land in Business
- live dual-access switching is not part of current MVP behavior

### Consequences
- no active mode switcher is required for MVP
- route structure can remain clean and direct

---

## ADR-005: Repo structure boundary

### Status
Accepted

### Decision
The codebase separates product surfaces into:
- `src/__personal/`
- `src/__business/`
- `src/shared/`

### Rationale
This keeps personal and business logic isolated while still allowing deliberate reuse.

### Consequences
- fewer accidental cross-mode imports
- clearer ownership of features
- stronger support for AI-assisted coding boundaries

---

## ADR-006: Documentation-backed AI workflow

### Status
Accepted

### Decision
The repo uses markdown context files and Cursor rule files as a permanent operating layer for AI agents.

### Rationale
The agent needs durable project memory inside the repo, not only inside chat prompts.

### Consequences
- major changes require doc updates
- reusable shared code must be registered
- onboarding becomes faster and more consistent

---

## ADR-007: Shared registry required for reusable code

### Status
Accepted

### Decision
Any reusable global/shared item must be registered in `docs/06-shared-registry.md`.

### Rationale
This gives both developers and AI agents a discoverable map of what already exists before creating new code.

### Consequences
- reduces duplicate components/hooks/helpers
- improves consistency
- increases documentation discipline

---

## ADR-008: Business workspace scope

### Status
Accepted

### Decision
One Business workspace belongs to one company only.

### Consequences
- business context is company-scoped
- permissions and visibility rules should be company-based

---

## ADR-009: Announcement governance

### Status
Accepted

### Decision
Announcement channels are visible to all Business users, but only Admin can post.

### Consequences
- broadcast visibility is broad
- posting control is restricted
- this supports top-down communication in MVP

---

## ADR-010: Shared inbox handling

### Status
Accepted

### Decision
Shared inbox exists in MVP, but business operational controls remain limited.

### Locked direction
- shared inbox exists
- shared inbox is treated as open conversations for now
- assignment is manual by admin/team lead
- archive is allowed only after resolve
- chat assignment and resolve/archive are Business-only operational controls

### Consequences
- inbox can launch without full queue complexity
- operational control remains business-focused

---

## ADR-011: Future upgrade path

### Status
Accepted

### Decision
Personal-to-Business upgrade is future-ready in design only.

### Direction
- no active trigger needs to be implemented in MVP
- data remains separate for now

### Consequences
- upgrade path can exist in long-term strategy without expanding MVP scope
