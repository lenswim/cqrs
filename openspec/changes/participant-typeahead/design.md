# Design

## Context

The existing participant editor is a free-text `Input` for each participant in a speech line. The form has no participant registry; names are embedded in conversation line data. Existing conversations are already loaded elsewhere with Supabase, and `useConversationList` derives a deduplicated, sorted participant name list. The add-quote flow has no access to that list today.

See `proposal.md` for the problem and scope.

## Goals / Non-Goals

**Goals:**
- Show existing participant names as user-editable type-ahead suggestions.
- Prevent case-insensitive, whitespace-trimmed duplicates within one speech-line participant list.
- Preserve manual entry for names not already in the data.
- Keep all existing participant data client-side and avoid a database migration.

**Non-Goals:**
- A separate participant database entity or identity system.
- Blocking a participant name merely because it is new.
- Preventing the same participant from appearing on multiple lines in the same conversation.
- Automatically merging historical spelling variants.

## Decisions

1. Derive existing names in the frontend from conversation JSON rather than introducing a new API.
   - Add a dedicated data hook or reusable participant-name utility that loads the conversation rows and extracts unique names.
   - Alternative: pass `allParticipants` from `useConversationList` into `NewQuote`. Rejected because that hook owns filtering, likes, realtime subscriptions, and list-page state that are not needed by the add form.

2. Implement participant names as a single-source normalized suggestion list.
   - Store display names after trimming leading/trailing whitespace.
   - Deduplicate suggestions case-insensitively.
   - Preserve one stable display spelling, preferring the first existing name encountered.

3. Use a type-ahead control inside `ParticipantEditor`, keeping the rest of the form structure unchanged.
   - Filter suggestions by a case-insensitive contains match as the user types.
   - Selection writes the chosen existing name into the corresponding participant entry.
   - Manual text remains allowed and can be submitted even when it is absent from suggestions.

4. Enforce duplicate prevention at both interaction and submission boundaries.
   - Interaction should prevent or clearly reject a duplicate entry before it is added or accepted.
   - Zod validation should independently reject duplicate normalized names in a speech-line participant array, so direct state changes or future callers cannot bypass UI behavior.

5. Identify a manually entered name as new and warn visually.
   - The warning is advisory, not a blocker, matching the chosen behavior to permit newly observed names.

## Risks / Trade-offs

- [Participant names can be misspelled in historical data] → Use existing names as suggestions but do not automatically rewrite or merge manually entered names.
- [Conversation loading can fail or be slow] → Keep manual entry usable and show suggestions only when the existing-name set has loaded successfully.
- [Contains matching can produce more results than prefix matching] → Limit and sort the list, and keep the filtering behavior consistent with the visible control.
- [Name normalization can change submitted text] → Trim names for storage and display, but do not silently remove internal punctuation or characters.

## Migration Plan

No persistence migration is required. Deploy the frontend change; existing conversation records remain unchanged. If form suggestions are unavailable, manual participant entry continues to work. Rollback is limited to removing the frontend type-ahead and duplicate-validation changes.
