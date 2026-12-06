# Tasks

## 1. Password reset page

- [x] 1.1 Add a public `/reset-password` route in the frontend router and a dedicated page component that waits for Supabase callback/session initialization; verify valid-session rendering and invalid-link rendering with unit or component tests.
- [x] 1.2 Add password and confirmation fields with 6-character minimum, exact-match validation, submission loading state, and inline Dutch errors; verify validation unit tests cover missing, short, mismatched, and valid values.
- [x] 1.3 Implement `supabase.auth.updateUser({ password })` and success navigation to `/nsfw` with `replace`; verify success tests assert the Supabase call and `/nsfw` redirect, and failure tests keep the reset page visible.
- [ ] 1.4 Add or update auth utility tests for reset callback/session decision behavior; verify `npm test -- --run` passes in `cqrs-frontend`.

## 2. Supabase redirect configuration

- [ ] 2.1 Add exact local `/reset-password` redirect URLs to `supabase/config.toml` and set an appropriate local `site_url`; verify the local Supabase config accepts and starts the auth configuration.
- [ ] 2.2 Identify the verified deployed frontend origin and add the exact `<origin>/reset-password` URL to the local auth configuration and Supabase hosted Redirect URL allowlist; verify a hosted invite callback reaches `/reset-password` without redirect rejection.

## 3. Integration verification

- [x] 3.1 Run frontend lint and build checks; verify `npm run lint` and `npm run build` pass with no reset-page or routing errors.
- [ ] 3.2 Exercise a Supabase invite end-to-end for desktop and mobile widths; verify the callback shows the reset form, successful password setup redirects to `/nsfw`, invalid links show an error, and failed updates remain on the reset page.
- [x] 3.3 Run OpenSpec validation for the change and resolve spec or artifact errors; verify `openspec validate reset-password-page --strict` passes.
