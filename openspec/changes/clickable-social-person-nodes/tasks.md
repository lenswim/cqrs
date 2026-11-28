# Tasks

## 1. Social node navigation

- [x] 1.1 Replace the 3D social node camera-only click behavior with React Router navigation to `/listQuotes` and an encoded `participant` query parameter; verify that reserved characters and spaces remain intact.
- [x] 1.2 Ensure only person nodes produce navigation and links continue to render without click behavior; verify graph rendering remains intact.

## 2. Conversation list filter initialization

- [x] 2.1 Read the `participant` query parameter in `ListQuotes` and initialize the existing participant filter state; verify that direct, refreshed, and shared URLs activate the same filter.
- [x] 2.2 Preserve exact sidebar toggling and clear-filter behavior; verify manually selected and graph-selected filters can be toggled and cleared normally.

## 3. Combined participant matching

- [x] 3.1 Reuse or add a participant-name splitting utility for existing separators such as `en`, `&`, and commas; verify individual graph node names match conversations containing combined participant entries.
- [x] 3.2 Update conversation filtering so graph-selected individual names match exact or split participant names; verify normal exact participant filtering is unchanged.

## 4. Verification

- [x] 4.1 Add focused tests for URL encoding, initial participant filtering, split-name matching, and no-match behavior; verify the relevant test suite passes.
- [x] 4.2 Run frontend lint for changed files and run the production build; verify both complete without feature-related errors.
