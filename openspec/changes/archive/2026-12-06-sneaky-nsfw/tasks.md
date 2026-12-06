# Tasks

## 1. Authentication State

- [x] 1.1 Add an auth context/provider that initializes from Supabase and subscribes to auth state changes; verify unit or integration tests cover loading, signed-in, signed-out, and session expiry states.
- [x] 1.2 Wrap the application in the auth provider and export reusable auth state/actions; verify the frontend build succeeds and context consumers compile.

## 2. Login and Logout UI

- [x] 2.1 Add a Chakra UI login form using Supabase e-mail/password authentication with validation and generic error feedback; verify invalid credentials keep the user signed out and show an error.
- [x] 2.2 Add a logout action for authenticated users and update UI state immediately after sign-out; verify a signed-in test user can sign out and loses protected access.
- [x] 2.3 Add unit/component tests for login and logout behavior; verify the relevant Vitest test command passes.

## 3. Protected NSFW Route

- [x] 3.1 Create a protected-route component that waits during session initialization, renders authenticated children, and redirects unauthenticated visitors to `/`; verify direct-route tests cover both states.
- [x] 3.2 Create the `/nsfw` page and register it in `App.tsx` behind the protected-route component; verify an authenticated visitor sees the route and an unauthenticated visitor is redirected.
- [x] 3.3 Ensure auth-state changes remove access while the page is open; verify an auth-state expiry test redirects away from `/nsfw`.

## 4. Conditional Navigation

- [x] 4.1 Update the desktop sidebar nav items to include `NSFW` only for authenticated sessions; verify a component test or rendered markup check hides it while signed out and shows it while signed in.
- [x] 4.2 Update the mobile menu with the same auth-conditional `NSFW` item; verify the mobile menu behavior for signed-in and signed-out states.

## 5. Integration Validation

- [x] 5.1 Run the frontend test suite and resolve auth or route regressions; verify `npm test` passes.
- [x] 5.2 Run lint and build validation; verify `npm run lint` and `npm run build` pass.
- [ ] 5.3 Manually verify desktop/mobile login, logout, direct `/nsfw` navigation, and session expiry against the Supabase project; verify no protected navigation or page content is exposed to signed-out users.
