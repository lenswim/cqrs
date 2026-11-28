# Tasks

## 1. Existing participant discovery

- [x] 1.1 Add a reusable frontend utility or hook that loads all existing conversation participant names and produces a unique, trimmed, case-insensitive deduplicated list; verify the utility/hook with representative names and loading behavior.
- [x] 1.2 Integrate the existing-name list with `NewQuote` and `ParticipantEditor`; verify that an existing name entered in the add-quote form receives matching suggestions.

## 2. Type-ahead interaction

- [x] 2.1 Replace or extend the participant name input with a filtered type-ahead control that matches names case-insensitively and is usable on keyboard and pointer; verify filtering and selection behavior manually or through component tests.
- [x] 2.2 Show an advisory warning when the current name is not found in existing participant names; verify that manual unknown names remain accepted and warnings disappear after selecting or typing an existing name.

## 3. Duplicate prevention

- [x] 3.1 Add normalized duplicate detection to the participant editor for names in the same speech line, treating surrounding whitespace and capitalization as equivalent; verify that duplicate selections or edits are rejected with a visible message.
- [x] 3.2 Extend conversation Zod validation to reject duplicate normalized participant names within a speech line; verify submit is blocked and the error identifies the duplicate name.

## 4. Verification

- [x] 4.1 Add or update frontend tests for suggestion filtering, new-name warnings, duplicate detection, and submit validation; verify the relevant test suite passes.
- [ ] 4.2 Run the frontend lint and build; verify both commands complete without errors.

## Workflow follow-up

- Apply this change only after explicit user approval of the implementation phase.
- Archive the change after implementation tasks are complete and the project review is satisfied.
