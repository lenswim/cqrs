# Tasks

## 1. Candidate model

- [x] 1.1 Replace `prefilledParticipant`/final-line-only candidate state with hidden and visible participant fields while retaining all conversation lines; verify unit tests assert random omission and answer selection.
- [x] 1.2 Update candidate eligibility to require at least one non-empty line without selecting or preferring the final line; verify recent, ineligible, and boundary tests pass.
- [x] 1.3 Add participant-line matching helpers for normalized and combined participant names; verify visible and hidden name matching tests pass.

## 2. Conversation rendering

- [x] 2.1 Replace the final-line card with the complete non-empty conversation in original order; verify the page test or manual check shows every line and no truncation.
- [x] 2.2 Render names for the visible participant and an anonymous label for lines belonging to the hidden participant; verify hidden names do not appear in playable conversation content.
- [x] 2.3 Remove the `Bekend:` label and the submission rule that rejects the previously known participant; verify two-person games no longer display or enforce that hint.

## 3. Tests and validation

- [x] 3.1 Update Guess the Quote unit tests for hidden identities, complete line rendering inputs, and existing three-attempt behavior; verify `npm test -- --run` passes for the frontend package.
- [x] 3.2 Run frontend lint/build checks and inspect the page at desktop and mobile widths; verify no rendering or compile errors remain.
- [x] 3.3 Run OpenSpec validation for the change and resolve spec or artifact errors; verify `openspec validate show-full-conversation-in-guess-the-quote --strict` passes.
