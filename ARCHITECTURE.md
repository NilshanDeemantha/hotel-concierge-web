# Web Architecture Guide

This document defines the frontend architecture, layering rules, and module conventions for `hotel-concierge-web` (Next.js App Router static export + React 19 + TypeScript + Tailwind CSS v4 + Firebase).

---

## 1. Layered Dependency Model

Dependencies flow strictly downward. Lower layers must never import from higher layers, preventing circular dependencies and keeping business logic testable and framework-independent.

```
Layer 6  src/app/             Next.js App Router layouts, metadata, and thin page shells
Layer 5  src/components/      Feature modules (layout, home, auth, chat, admin)
Layer 4  src/components/ui/   Design-system primitives & src/components/shared/ cross-feature widgets
Layer 3  src/providers/       Global React context providers (AuthProvider) & src/hooks/
Layer 2  src/services/        External I/O boundaries (HTTP API, Firebase Auth/Chat/Storage/Users) & src/models/
Layer 1  src/utils/           Pure functions (cn, format, calendar, validation, errors, storage, chat-media)
         src/content/         Pure UI copy & domain-scoped text dictionaries (zero SDK or model imports)
         src/styles/          Styled component helper (tw.tsx), shared elements (elements.tsx), and recipes (primitives.ts)
Layer 0  src/config/          Environment & Firebase config
         src/constants/       Routes, domain limits/enums, centralized SVG icon registry
         src/types/           Shared domain & UI TypeScript contracts
```

---

## 2. Directory Structure

| Directory | Responsibility |
| --- | --- |
| `src/app/` | Static-export App Router pages, route groups `(site)` and `(admin)`, root metadata, and design tokens in `globals.css`. |
| `src/config/` | Environment variables (`env.ts`) and Firebase client configuration (`firebase.ts`). |
| `src/constants/` | Split into `routes.ts`, `domain.ts` (limits, enums, validation regexes, storage keys), and `icons.ts` (centralized SVG path registry). |
| `src/types/` | Pure TypeScript types for `auth`, `chat`, `room`, and `admin` domains. |
| `src/utils/` | Side-effect-free helpers: `cn.ts`, `format.ts`, `calendar.ts`, `validation.ts`, `errors.ts`, `chat-media.ts`, and `storage.ts`. |
| `src/content/` | Localized copy split by domain (`site.ts`, `home.ts`, `auth.ts`, `chat.ts`, `payment.ts`, and `admin/*`). |
| `src/styles/` | Zero-dependency styled-component factory (`tw.tsx`), shared styled HTML elements (`elements.tsx`), and design-system class recipes (`primitives.ts`). |
| `src/lib/` | Low-level Firebase SDK initialization (`firebase.ts`). |
| `src/services/` | External I/O facades: `http.service.ts`, `auth.service.ts`, `chat.service.ts`, `storage.service.ts`, `users.service.ts`, `admin.service.ts`. |
| `src/models/` | Immutable Firestore-backed domain models (`Model`, `Room`, `Availability`, `Booking`, `Conversation`, `DiningRequest`, `Message`). |
| `src/providers/` | Root-level providers (`AuthProvider` maintains a single Firebase Auth subscription and admin-claim check across the app). |
| `src/hooks/` | Reusable headless hooks (`useAuthUser`, `useIsAdmin`, `useEscapeKey`, `useIsExpired`) and admin query hooks (`hooks/admin/*`). |
| `src/components/ui/` | Reusable, Server-Component-compatible design-system primitives (`Button`, `Badge`, `Card`, `Icon`, `TextField`, `SelectField`, `TextareaField`, `CheckboxField`, `PasswordField`, `FilterPills`, `StatusNotice`, `PageStatusCard`, `MediaCard`, `Photo`, `Logo`, `SectionHeader`, `Toaster`). |
| `src/components/shared/` | Domain widgets shared across multiple features (`FileCard`, `PayButton`, `MessagePhotoGrid`, `MessageAttachments`). |
| `src/components/<feature>/` | Feature-scoped modules (`layout`, `home`, `auth`, `chat`, `admin`). |

---

## 3. Component Module Anatomy

Each component folder follows a predictable structure so presentation, styling, state, types, and pure helpers stay separated:

```
ComponentName/
├── index.ts                  # Single-component public entry (avoid mega-barrels across unrelated modules)
├── ComponentName.tsx         # Declarative presentation / orchestration (class-free JSX)
├── ComponentName.styles.tsx  # Styled HTML/React components built with tw() and Tailwind classes
├── ComponentName.types.ts    # Props & component-local TypeScript types
├── useComponentName.ts       # Stateful hooks & side-effects (when interactive)
├── componentName.utils.ts    # Pure domain/view formatting helpers (when needed)
└── SubComponent.tsx          # Focused sub-views for complex modules
```

---

## 4. Engineering Standards

- **Static export first**: `next.config.ts` uses `output: "export"` for Firebase Hosting. Keep UI primitives Server-Component-safe by default and add `"use client"` only where React state, effects, or browser APIs are required.
- **Styled components over raw class strings**: Author visual elements inside `ComponentName.styles.tsx` using `tw(Tag, classes)` (with `$`-prefixed transient props for conditional variants) so component `.tsx` files stay readable, class-free, and Server-Component-safe with zero CSS-in-JS runtime overhead.
- **Semantic design tokens**: Define palette colors in `src/app/globals.css` (`@theme`) and consume semantic Tailwind classes (`bg-brand-deep`, `text-danger-ink`, `border-danger-border`) instead of hardcoded hex codes.
- **Single Auth subscription**: Consume session and role state via `useAuth()`, `useAuthUser()`, or `useIsAdmin()` rather than calling `onAuthStateChanged` directly inside components.
- **No direct Firebase/fetch calls in UI components**: Route API calls and Firebase Auth/Storage/Firestore writes through `src/services/` or `src/models/`.
- **Stable list keys and pure helpers**: Always use entity IDs (never array indices) for dynamic lists, and place formatting, validation, and date math in `src/utils/`.

---

## 5. Scaling Playbook

- **Adding a reusable UI primitive**: Create `src/components/ui/<Primitive>/` with `.tsx`, `.types.ts`, `.styles.tsx` (using `tw()`), and `index.ts`. Reuse recipes from `src/styles/primitives.ts` and shared styled primitives from `src/styles/elements.tsx`.
- **Adding a new admin section**:
  1. Register the route in `src/constants/routes.ts` (`ADMIN_PATHS`) and section title in `src/content/admin/common.ts`.
  2. Add copy in `src/content/admin/<section>.ts` and types in `src/types/admin.ts`.
  3. Add the model in `src/models/` and live query hook in `src/hooks/admin/useAdminData.ts`.
  4. Build the feature folder under `src/components/admin/<Section>Tab/` and wire a thin page in `src/app/(admin)/a/<section>/page.tsx`.
