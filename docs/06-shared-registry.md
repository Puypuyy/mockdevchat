# 06 Shared Registry

This file is the **agent memory map** for reusable project assets.

## Purpose

Before creating a new shared component, hook, utility, context, or service helper, check this file first.

After creating one, register it here immediately.

## Registry Sections

### Shared Components

| Name | Type | Location | Inputs/Props | Output | Purpose | Consumers | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| _example_ `AppShellHeader` | component | `src/shared/components/composite/AppShellHeader.tsx` | title, subtitle, actions | JSX | standardized page header | personal, business | planned | reusable shell header |

### Shared Hooks

| Name | Type | Location | Inputs | Returns | Purpose | Consumers | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| _example_ `useDebounce` | hook | `src/shared/hooks/useDebounce.ts` | value, delay | debouncedValue | debounced value handling | shared | planned | utility hook |

### Shared Utilities

| Name | Type | Location | Inputs | Returns | Purpose | Consumers | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| _example_ `formatDateLabel` | util | `src/lib/date.ts` | date | string | human-readable date label | shared | planned | keep pure |

### Shared Contexts

| Name | Type | Location | Inputs | Returns | Purpose | Consumers | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| _example_ `ModeContext` | context | `src/shared/contexts/ModeContext.tsx` | provider props | context value | active app mode resolution | shared | planned | top-level provider |

### Shared Services / Service Helpers

| Name | Type | Location | Inputs | Returns | Purpose | Consumers | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| _example_ `getCurrentUserProfile` | service | `src/services/auth/auth-service.ts` | none | user profile | auth wrapper | shared | planned | service layer only |

## Registration Rules

Add an entry when:
- a shared component is created
- a reusable hook is created
- a pure utility is added
- a shared provider/context is added
- a service helper or wrapper becomes reusable
- a constant or schema becomes a repeated dependency

## Anti-Duplication Rule

Before making a new reusable item, check:
1. does something similar already exist in this file?
2. can the existing one be safely extended?
3. is the new item truly shared, or does it belong in a mode-specific folder?

## Required Update Format

When you add a new shared asset:
1. create the code
2. add a row in the correct table
3. update `docs/03-feature-inventory.md` if it supports a feature
4. update `docs/05-architecture-decisions.md` if it introduces a new pattern
