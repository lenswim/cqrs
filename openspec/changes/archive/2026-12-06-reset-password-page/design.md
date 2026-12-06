# Design

## Context

The frontend already initializes a Supabase browser client and exposes an `AuthProvider` that tracks sessions. Routing uses React Router, and `/nsfw` is protected by `ProtectedRoute`. Invite callbacks need to reach `/reset-password` before the active Supabase session is available to the protected route.

## Goals / Non-Goals

**Goals:**
- Add a public route that recognizes a valid Supabase invite/recovery callback.
- Provide accessible password and confirmation fields with client-side validation.
- Update the authenticated account with `supabase.auth.updateUser({ password })` and redirect to `/nsfw`.
- Define exact local and hosted Supabase redirect configuration.

**Non-Goals:**
- Add email recovery request functionality.
- Add password-strength rules beyond the documented minimum and confirmation match.
- Change existing login or logout behavior.
- Migrate existing Supabase accounts or sessions.

## Decisions

- **Use a public React Router route at `/reset-password`.** The route must be outside `ProtectedRoute` because Supabase supplies the callback session while the page initializes. This also avoids the existing protected-route redirect that would send unauthenticated callback visitors away from the form.

- **Use the existing shared Supabase browser client and AuthProvider session.** The page will rely on `supabase.auth` callback/session detection and the provider's auth state. If no usable session exists after initialization, it will show an invalid-link state instead of calling `updateUser`.

- **Keep password policy limited to 6 characters plus confirmation match.** This aligns with the project assumption and avoids inventing stronger policy that is not configured in Supabase. Supabase remains authoritative and may reject a password for server-side policy changes.

- **Redirect with `replace` navigation after success.** React Router will remove `/reset-password` from browser history, while `/nsfw` remains the protected destination.

- **Configure exact callback origins in Supabase.** Add the Vite development origin `http://127.0.0.1:5173/reset-password` and, if used locally, `http://127.0.0.1:3000/reset-password`; add `https://<deployed-host>/reset-password` for the real frontend host. `site_url` and additional URLs must match the actual environment rather than wildcard or unrelated origins.

- **Use existing Chakra UI and theme patterns.** The page will use the same theme context, page container styles, inputs, buttons, and inline error presentation as existing authentication UI.

## Risks / Trade-offs

- [Production frontend origin is not present in repository config] → Document the required hosted origin in the implementation task and add it only to the verified deployment configuration.
- [Invite callback token handling differs under implicit versus PKCE flows] → Use Supabase JS session detection rather than manually parsing URL fragments or query parameters.
- [A valid callback could expire before submission] → Re-check the active session when submitting and show an expired/invalid-link error without attempting an update.
- [Password policy changes in Supabase] → Keep server errors visible and do not promise that client validation is the complete policy.

## Migration Plan

1. Add `/reset-password` to the frontend router.
2. Add password form validation and update-user handling.
3. Update local `supabase/config.toml` redirect URLs.
4. Configure the verified production origin in the Supabase Dashboard or deployment-specific auth configuration.
5. Invite a test user and confirm the callback reaches `/reset-password`, password update succeeds, and `/nsfw` is accessible.

Rollback removes the route and redirect configuration; existing authenticated users and sessions remain unchanged.
