# 04 Folder Structure

## Target Structure

```text
src/
  __personal/
    components/
      features/
        single-chat/
          SingleChatIndex.js        <- main entry component for this feature
          components/               <- sub-components used only by this feature
          hooks/                    <- hooks scoped to this feature
          types/                    <- types scoped to this feature
          services/                 <- service calls scoped to this feature
    contexts/
    hooks/
    layouts/
    pages/
    services/
    types/
  __business/
    components/
      features/
        chat-room/
          ChatRoomIndex.js
          components/
          hooks/
          types/
          services/
    contexts/
    hooks/
    layouts/
    pages/
    services/
    types/
  shared/
    components/
      features/                     <- cross-mode shared features
      ui/                           <- primitive / atomic UI components
      composite/                    <- composed reusable components
    contexts/
    hooks/
    layouts/
    constants/
  services/
    amplify/
    appsync/
    auth/
    storage/
  types/
  hooks/
  lib/
  theme/
  app/
```

## Feature Folder Rules

Features live inside `components/features/` — not as a sibling of `components/`. This keeps the meaning clear: features are a category of components, not a separate concern.

### Main Entry File Naming

The primary component for a feature is always named:

```
[PascalCasedFeatureName]Index.js
```

Examples:

| Feature folder   | Entry file             |
|------------------|------------------------|
| `single-chat/`   | `SingleChatIndex.js`   |
| `chat-room/`     | `ChatRoomIndex.js`     |
| `user-profile/`  | `UserProfileIndex.js`  |
| `contact-list/`  | `ContactListIndex.js`  |

### Feature Folder Layout

```text
components/
  features/
    single-chat/
      SingleChatIndex.js   <- entry; imported by pages/router
      components/          <- sub-components used only here
      hooks/               <- hooks scoped to this feature
      types/               <- types scoped to this feature
      services/            <- API / service calls scoped to this feature
```

- Sub-components do **not** need their own `Index` suffix; use a plain descriptive name (e.g. `ChatBubble.js`).
- If a sub-component grows complex enough to warrant its own sub-folder, apply the same pattern recursively.
- If a component or hook is used by **more than one feature**, move it to `shared/components/`.

## Folder Rules

### `src/__personal/`
Personal-only code.

### `src/__business/`
Business-only code.

### `src/shared/`
Mode-agnostic reusable code.

### `src/services/`
Backend integration and service abstraction.

### `src/lib/`
Pure helpers with zero React dependency.

### `src/types/`
Global cross-mode types.

### `src/hooks/`
Only truly global hooks.

### `src/theme/`
Theme tokens, overrides, typography, palette.

### `src/app/`
Bootstrap, providers, router, mode resolution.

## Import Boundaries

| From | Allowed Imports |
|---|---|
| `__personal` | `shared`, `services`, `types`, `hooks`, `lib`, its own folder |
| `__business` | `shared`, `services`, `types`, `hooks`, `lib`, its own folder |
| `shared` | `services`, `types`, `hooks`, `lib`, `shared` |
| `services` | `types`, `lib`, `services` |

## Forbidden Imports

- `__personal` -> `__business`
- `__business` -> `__personal`
