# Tasks

## 1. Conversation model and creation

- [x] 1.1 Add optional `isNsfw` data typing and validation defaults for existing conversations; verify frontend and backend schemas accept missing flags and treat missing as non-NSFW.
- [x] 1.2 Add an unchecked NSFW checkbox to the new-conversation form and persist `isNsfw` in submitted payloads; verify valid checked and unchecked submissions in form tests.
- [x] 1.3 Update the create-conversation Edge Function to validate and persist `isNsfw` from the submitted form value, defaulting omitted input to false, and verify a backend round trip preserves true/false values.

## 2. Visibility filtering

- [x] 2.1 Add shared conversation visibility helpers that return normal and NSFW collections and default missing flags to false; verify unit tests cover true, false, missing, and mixed collections.
- [x] 2.2 Update conversation list and all general conversation-derived consumers to expose only non-NSFW conversations; verify list, punchline, statistics, and social collection tests exclude NSFW records.
- [x] 2.3 Update Guess the Quote candidate collection to exclude NSFW conversations; verify eligible-candidate unit tests exclude true and include missing/false records.
- [x] 2.4 Update the protected NSFW page to fetch and render only NSFW conversations with an empty state; verify protected rendering tests show NSFW records only and no general records.

## 3. Verification

- [x] 3.1 Add or update integration tests for backend persistence, creation, filtering, protected NSFW rendering, and backward-compatible existing records; verify a backend-saved true/false classification produces the correct general and NSFW collections and `npm test -- --run` passes for the frontend package.
- [x] 3.2 Run frontend lint and build checks and inspect list, Guess the Quote, and NSFW pages at desktop and mobile widths; verify no NSFW record appears outside `/nsfw` and no compile errors remain.
- [x] 3.3 Run OpenSpec strict validation for the change and resolve spec or artifact errors; verify `openspec validate nsfw-conversation-classification --strict` passes.
