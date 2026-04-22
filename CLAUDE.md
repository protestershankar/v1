# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (hot reload)
npm run build     # Production build
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

No test runner is configured. Linting uses ESLint 9 flat config (`eslint.config.js`).

## Environment Variables

Create a `.env` file in the root with:
```
VITE_CORE_API_URL=http://localhost:8000/api/v1   # FastAPI backend
VITE_CMS_API_URL=http://localhost:8080/api/cms   # Golang CMS backend
```

The Vite dev server also proxies `/api` to `http://localhost:8080`.

## Path Aliases

Configured in `vite.config.js`:
- `@` → `src/`
- `@app` → `src/app/`
- `@features` → `src/features/`
- `@shared` → `src/shared/`
- `@services` → `src/services/`
- `@store` → `src/store/`
- `@assets` → `src/assets/`
- `@styles` → `src/styles/`

## Architecture

### Stack
React 19 + Vite 7 + React Router 7 + Tailwind CSS 4 + Zustand 5 + React Query 5 + Axios

### Root Composition (`src/App.jsx`)
```
HelmetProvider → QueryProvider → BrowserRouter → ToastProvider → ThemeProvider → ErrorBoundary → AppRouter
```

### Feature Modules (`src/features/`)
Each feature is self-contained (components, pages, hooks). Current zones:
`about`, `admin`, `auth`, `blogs`, `career`, `community`, `company`, `contact`, `discover`, `games`, `home`, `profile`, `settings`, `tournaments`

### Routing (`src/app/router/AppRouter.jsx`)
Routes are split into zone files. The routing model is:
- **Public routes** — rendered without `<Layout />` (no navbar)
- **Auth routes** — login/signup/setup flows, no navbar
- **Platform routes** — wrapped in `<Layout />` (persistent navbar), most require auth via `<ProtectedRoute>`

Admin-only routes use `<ProtectedRoute adminOnly>`, which checks `user.role === 'admin' || 'super_admin'`.

### Dual-Backend API Layer (`src/services/api/`)
Two separate Axios clients:
- `core.js` — FastAPI backend (`VITE_CORE_API_URL`): auth, users, profiles, social, community, tournaments, messages
- `cms.js` — Golang CMS backend (`VITE_CMS_API_URL`): games, blogs, media, admin analytics

Both share `interceptors.js` which attaches JWT `Authorization: Bearer` headers on requests and dispatches a `gz-logout` custom event on 401 responses.

**Currently, most features use `src/services/mockApiService.js`** (in-memory mock DB). As real endpoints come online, replace mock calls with React Query hooks from `src/services/mutators/`.

### Architecture & State
- **Core Stacks**: React 19, Vite 7, Tailwind 4, Zustand 5, React Query 5
- **Dual-Backend API**:
  - `CORE` (FastAPI): Auth, Profiles, Social, Community, Tournaments, DMs
  - `CMS` (Go): Games, Blogs, Media, Admin Analytics
- **Services Layer**: 
  - `src/services/api/`: Base clients (`core.js`, `cms.js`) and unified `endpoints.js`
  - `src/services/features/`: Standardized service wrappers for each domain
  - `src/services/mutators/`: React Query custom hooks for reactive data management
- **Routing**: Centralized in `src/app/router/`
  - `AppRouter.jsx`: Main switch with zone-based layout wrappers
  - `PublicRoutes.jsx`: Public landing, games collection, tournament list, public profiles
  - `TournamentRoutes.jsx`: Authenticated tournament platform routes
  - `CommunityRoutes.jsx`: Sub-community and branch navigation

### State Management
- **React Query** — server state (caching, mutations). Config: 5 min stale time, refetch-on-focus disabled.
- **Zustand** — client-only state:
  - `src/store/profile/` — Master profile and sub-profile state management
  - `src/store/community/` — Chat, online users, active branch/channel selection

### Authentication (`src/app/providers/AuthProvider.jsx`)
- Token stored in localStorage under key `gz_token` (see `src/shared/constants/`)
- JWT decoded with `jwt-decode` + expiry checked on load
- Cross-tab logout via `storage` events and custom `gz-logout` event
- Dummy login with persona switching available for development

### Theming (`src/styles/theme.css` + `src/app/providers/ThemeProvider.jsx`)
Hybrid approach: Tailwind utilities + CSS custom properties. Each page sets a theme variant on mount:

```jsx
const { setThemeVariant, resetTheme } = useTheme();
useEffect(() => {
  setThemeVariant('tournament'); // sets class on <html>
  return () => resetTheme();
}, []);
```

Theme variants: `tournament`, `blog`, `profile`, `auth`, `about`, `admin`, `games`, `community`. Use `var(--theme-primary)`, `var(--theme-text)`, etc. in inline styles or CSS files.

### Shared Components (`src/shared/components/`)
- `ProtectedRoute.jsx` — Auth guard; redirects unauthenticated to `/login`
- `Layout.jsx` — Persistent navbar wrapper for platform routes
- `ErrorBoundary.jsx` — App-level error boundary
- `Toast/` — Toast notification system (accessed via `ToastProvider` context)

## Key Documentation in `src/`
- `FILE_ARCHITECTURE.md` — API splicing strategy, JWT auth flow, SSE readiness notes
- `CSS_ARCHITECTURE.md` — Theming system mechanics, Tailwind + CSS variable best practices
- `README.md` — Tech stack summary, project structure, design system overview
