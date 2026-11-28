# Proposal

## Why

Participants are entered as free-text names when creating conversation lines, which makes it easy to create spelling variants or repeated entries for the same person. Reusing established names will make new quotes more consistent and easier to filter and analyze.

## What Changes

- Add type-ahead suggestions to participant name fields using unique participant names from all existing conversations.
- Filter suggestions as the user types and let the user select an existing name.
- Keep manual entry available for participant names that do not yet exist, but mark a newly entered name for review with a warning.
- Prevent the same participant name from being added twice to the same speech line, using case-insensitive matching.
- Normalize suggestions and duplicate checks so whitespace and capitalization do not create avoidable variants.

## Capabilities

### New Capabilities

- `participant-entry`: Covers consistent participant discovery, type-ahead selection, and duplicate prevention while entering speech-line participants.

### Modified Capabilities

- None.

## Impact

- Frontend participant form components and conversation form state.
- Existing conversation data loaded for participant suggestions.
- Conversation validation so duplicate names cannot be submitted within one speech line.
- No database schema or API contract change is required.
