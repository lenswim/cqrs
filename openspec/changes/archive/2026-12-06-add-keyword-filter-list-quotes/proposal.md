# Proposal

## Why

Users browsing quotes cannot freely search the visible conversation content or participants. Adding a keyword filter makes the List Quotes page easier to narrow down than the existing participant and year selections alone.

## What Changes

- Add a keyword search field to the List Quotes filter sidebar.
- Apply the keyword only when it contains at least 3 characters.
- Display clear validation text below the field while the value is 1–2 characters.
- Match keywords case-insensitively against conversation line text and participant names.
- Combine keyword filtering with participant and year filters using AND semantics.
- Remove the keyword constraint immediately when the field is cleared, without clearing other filters.
- Reset pagination when the keyword filter changes.

## Capabilities

### New Capabilities
- `quote-keyword-filter`: Free-text filtering of displayed conversations on the List Quotes page with minimum-length validation and combination with existing filters.

### Modified Capabilities
- None.

## Impact

- Frontend: `cqrs-frontend/src/pages/ListQuotes.tsx` for the search UI and validation.
- Frontend: `cqrs-frontend/src/hooks/useConversationList.ts` for keyword state and combined filtering.
- Tests: Add focused coverage for threshold, case-insensitive matching, filter combination, clearing, and pagination reset behavior.
- No API or database schema changes; filtering remains client-side over the conversations already loaded by the existing hook.
