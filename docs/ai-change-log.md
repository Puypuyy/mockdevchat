# AI Change Log

All AI-assisted prompts, decisions, and code changes are recorded here.
Newest entries appear at the top.

---

## [2026-04-23] — Project initialization and scaffolding

**App Version:** pre-release
**Prompted By:** User ran `/init` to orient, then asked to initialize the project.
**Mode Scope:** Global
**Actions Taken:**
- Created `package.json` with pnpm project config and all npm scripts
- Created `index.html` (Vite entry point)
- Created `vite.config.js` with `@vitejs/plugin-react` and Vitest test config
- Created `eslint.config.js` (flat config format for ESLint 9)
- Created `.prettierrc` with project formatting rules
- Created `playwright.config.js` for e2e test setup
- Created full `src/` folder structure per `docs/04-folder-structure.md`
- Created `src/main.jsx` — app bootstrap
- Created `src/app/App.jsx` — root component
- Created `src/app/AppProviders.jsx` — global provider wrapper (BrowserRouter, ThemeProvider, CssBaseline)
- Created `src/app/router.jsx` — all Personal and Business route shells wired up
- Created `src/app/modeResolver.js` — resolves app mode from SSO redirect URL
- Created `src/theme/theme.js` — base MUI theme
- Created `src/services/auth/authService.js` — auth service placeholder
- Created `src/shared/constants/index.js` — mode, role, and path constants
- Created `src/test/setup.js` — Vitest setup with jest-dom matchers
- Created `src/__personal/layouts/PersonalShell.jsx` and 7 Personal page shells
- Created `src/__business/layouts/BusinessShell.jsx` and 10 Business page shells
- Installed all production and dev dependencies via pnpm
- Resolved ESLint 10 / plugin incompatibility by pinning to ESLint 9
- Resolved Vite 8 / rolldown JSX issue by using `.jsx` extension for JSX-containing files
- Confirmed `pnpm build` passes and `pnpm lint` is clean (zero errors, zero warnings)
**Files Changed:**
- `package.json` — new
- `index.html` — new
- `vite.config.js` — new
- `eslint.config.js` — new
- `.prettierrc` — new
- `playwright.config.js` — new
- `src/main.jsx` — new
- `src/app/App.jsx` — new
- `src/app/AppProviders.jsx` — new
- `src/app/router.jsx` — new
- `src/app/modeResolver.js` — new
- `src/theme/theme.js` — new
- `src/services/auth/authService.js` — new
- `src/shared/constants/index.js` — new
- `src/test/setup.js` — new
- `src/__personal/layouts/PersonalShell.jsx` — new
- `src/__personal/pages/Personal*Page.jsx` — 7 new page shells
- `src/__business/layouts/BusinessShell.jsx` — new
- `src/__business/pages/Business*Page.jsx` — 10 new page shells
**Docs Updated:**
- `docs/ai-change-log.md` — this entry
**Assumptions Made:**
- `.jsx` extension used for all JSX-containing files due to Vite 8 / rolldown requiring explicit JSX extension; pure `.js` kept for non-JSX files
- ESLint pinned to v9 because `eslint-plugin-react` v7.37.5 does not support ESLint 10 API yet
- MUI v9, React 19, react-router-dom v7 installed as latest — shell files use stable APIs that work across these versions
- Default route redirects to `/personal/dashboard`; mode resolver reads `?mode=business` from SSO redirect URL for Business entry
**Risks / Follow-ups:**
- MUI v9 may have breaking API changes vs v5/v6; review MUI v9 migration guide before building real components
- React 19 has changed some patterns (e.g. `use` hook, Actions); review before feature implementation
- Auth service is a stub — needs Amplify integration when backend work begins
- Playwright browser install (`pnpm exec playwright install`) required before running e2e tests
**Status:** Completed

---

## [2026-04-23] — Rename typescript.mdc to javascript.mdc

**App Version:** pre-release
**Prompted By:** User noticed that the rule file was named `typescript.mdc` but its content, globs, and title were all scoped to JavaScript only.
**Mode Scope:** Global
**Actions Taken:**
- Created `.cursor/rules/javascript.mdc` with identical content
- Deleted `.cursor/rules/typescript.mdc`
**Files Changed:**
- `.cursor/rules/javascript.mdc` — new file (renamed from typescript.mdc)
- `.cursor/rules/typescript.mdc` — deleted
**Docs Updated:**
- `docs/ai-change-log.md` — this entry
**Assumptions Made:**
- No references to `typescript.mdc` exist elsewhere in the codebase
- The project remains JavaScript-only; a real `typescript.mdc` can be added later if the stack changes
**Risks / Follow-ups:**
- If any doc or rule references `typescript.mdc` by name, update it to `javascript.mdc`
**Status:** Completed

---

## [2026-04-23] — Strengthen AI change log compliance

**App Version:** pre-release
**Prompted By:** User asked why the agent was not writing to the change log, then asked to apply fixes to enforce it.
**Mode Scope:** Global
**Actions Taken:**
- Added a mandatory closing reminder block to `ai-change-log.mdc` making the log step explicit and non-skippable
- Added step 5 to the "Before finishing" checklist in `AGENTS.md` requiring a log entry before every task closes
**Files Changed:**
- `.cursor/rules/ai-change-log.mdc` — added hard final-step reminder at the bottom of the rule
- `AGENTS.md` — added change log step to the "Before finishing" workflow checklist
**Docs Updated:**
- `docs/ai-change-log.md` — this entry
**Assumptions Made:**
- The root cause was the agent completing its turn without re-reading the rule checklist, not a configuration issue
**Risks / Follow-ups:**
- If compliance still slips, consider creating a post-turn hook via the `create-hook` skill
**Status:** Completed

---

## [2026-04-23] — Nest features/ inside components/ folder

**App Version:** pre-release
**Prompted By:** User pointed out that `features/` and `components/` were sibling folders with overlapping meaning and asked to put features inside components.
**Mode Scope:** Global
**Actions Taken:**
- Moved `features/` to live under `components/features/` in both the tree diagram and the rules section
- Updated `shared/` to also show `components/features/` for cross-mode shared features
- Updated components rule to reference the new path
**Files Changed:**
- `docs/04-folder-structure.md` — restructured tree and Feature Folder Rules section
- `.cursor/rules/components.mdc` — updated feature path in folderization rule
**Docs Updated:**
- `docs/04-folder-structure.md` — updated
**Assumptions Made:**
- Features are a category of components, so nesting under `components/` is semantically correct
**Risks / Follow-ups:**
- Any existing feature folders will need to be moved when scaffolding begins
**Status:** Completed

---

## [2026-04-23] — Feature folder structure and Index naming rule

**App Version:** pre-release
**Prompted By:** User asked to standardize folder structure per module/feature with all supporting files inside, and to name the main entry component `[ModuleName]Index.js`.
**Mode Scope:** Global
**Actions Taken:**
- Added feature folder pattern to `docs/04-folder-structure.md` with annotated tree and naming table
- Added Feature / Module Folderization and Main Entry Naming sections to `components.mdc`
**Files Changed:**
- `docs/04-folder-structure.md` — added feature folder layout and naming convention
- `.cursor/rules/components.mdc` — added folderization and entry naming rules
**Docs Updated:**
- `docs/04-folder-structure.md` — updated
**Assumptions Made:**
- Entry file uses PascalCase matching the folder name followed by `Index` (e.g. `SingleChatIndex.js`)
- Sub-components inside the feature folder use plain descriptive names without `Index`
**Risks / Follow-ups:**
- None
**Status:** Completed

---

## [2026-04-23] — Add ignore files for lean AI-assisted repo

**App Version:** pre-release
**Prompted By:** User requested standard ignore files to keep the repo lean for AI-assisted development and prevent unnecessary context and index bloat in Cursor/Claude.
**Mode Scope:** Global
**Actions Taken:**
- Created `.gitignore` with standard React/Vite/pnpm patterns
- Created `.cursorignore` to exclude generated/cached files from Cursor's context window
- Created `.cursorindexingignore` to exclude generated/cached files from Cursor's AI index
**Files Changed:**
- `.gitignore` — new file, covers node_modules, dist, build, cache, logs, coverage, Playwright artifacts, env files, AWS Amplify generated files, OS noise
- `.cursorignore` — new file, same scope as .gitignore but tuned for Cursor context exclusion
- `.cursorindexingignore` — new file, same scope plus lock files (pnpm-lock.yaml, etc.) which are large and low AI-reasoning value
**Docs Updated:**
- `docs/ai-change-log.md` — new entry added
**Assumptions Made:**
- pnpm-lock.yaml is excluded from indexing only (not from git), as it is needed for reproducible installs but adds noise to AI index
- AWS Amplify generated files are excluded since they are auto-generated and should not be manually edited
- Source files (src/, docs/, tests/, .cursor/rules/) are explicitly kept accessible and not ignored anywhere
**Risks / Follow-ups:**
- When Amplify backend is initialized, review whether `amplify/backend/` should be partially re-included for context
- Env files are excluded from git — ensure team uses a `.env.example` pattern when onboarding
**Status:** Completed

---

## [2026-04-23] — Add rule change guard for protected standards

**App Version:** pre-release
**Prompted By:** User requested a rule that forces the agent to stop and ask for confirmation before changing any documented rule, standard, or architecture decision — even when a prompt implies the change without explicitly saying so.
**Mode Scope:** Global
**Actions Taken:**
- Created `.cursor/rules/rule-change-guard.mdc` with confirmation flow and protected standard definitions
**Files Changed:**
- `.cursor/rules/rule-change-guard.mdc` — new rule enforcing confirmation before any standard is changed
**Docs Updated:**
- `docs/ai-change-log.md` — new entry added
**Assumptions Made:**
- Implicit instructions (e.g. "now users can switch modes") should trigger the guard, not bypass it
- The guard applies to architecture decisions, cursor rules, MVP scope, routing, and auth rules
- After confirmation, the agent must update the relevant doc and log the change
**Risks / Follow-ups:**
- Rule depends on the agent recognizing implicit conflicts — test with a real scenario to validate behavior
- Consider adding a checklist to `docs/17-initialization-checklist.md` to verify guard is active at project start
**Status:** Completed

---

## [2026-04-23] — Add AI change log rule and log file

**App Version:** pre-release
**Prompted By:** User requested a rule that logs every AI prompt and change with a structured template including version, actions taken, files changed, and a summary.
**Mode Scope:** Global
**Actions Taken:**
- Created `.cursor/rules/ai-change-log.mdc` with the log rule and entry template
- Created `docs/ai-change-log.md` to serve as the persistent log file
**Files Changed:**
- `.cursor/rules/ai-change-log.mdc` — new rule file enforcing log entries after every agent task
- `docs/ai-change-log.md` — new log file initialized with header and first entry
**Docs Updated:**
- `docs/ai-change-log.md` — initialized
**Assumptions Made:**
- Log entries should be appended in newest-first order
- Ask-mode responses that influenced a decision should also be logged
- App version should fall back to "pre-release" until package.json is initialized
**Risks / Follow-ups:**
- Rule depends on the agent following `alwaysApply: true` — verify Cursor picks it up in the next session
- Consider adding a script later to parse this log for reporting or auditing
**Status:** Completed
