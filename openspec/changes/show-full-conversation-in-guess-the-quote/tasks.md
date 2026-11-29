# Tasks

## 1. Candidate model

- [x] 1.1 Replace `prefilledParticipant`/final-line-only candidate state with hidden and visible participant fields while retaining all conversation lines; for one participant set that participant as hidden and as the answer, and verify unit tests assert random two-participant omission plus one-participant hiding.
- [x] 1.2 Update candidate eligibility to require at least one non-empty line without selecting or preferring the final line; verify recent, ineligible, and boundary tests pass.
- [x] 1.3 Add participant-line matching helpers for normalized and combined participant names, including the sole participant, and verify visible and hidden name matching tests pass.

## 2. Conversation rendering

- [x] 2.1 Replace the final-line card with the complete non-empty speech conversation in original order, excluding `CONTEXT` lines; verify context lines never appear and the remaining lines stay ordered.
- [x] 2.2 Render names for the visible participant and an anonymous label for lines belonging to a hidden participant, including every line in a one-participant conversation; verify no participant name appears in playable content.
- [x] 2.3 Remove the `Bekend:` label and the submission rule that rejects the previously known participant; verify two-person games no longer display or enforce that hint.

## 3. Tests and validation

- [x] 3.1 Update Guess the Quote unit tests for hidden identities, complete speech-line rendering, excluded context lines, one-participant hiding, and existing three-attempt behavior; verify `npm test -- --run` passes for the frontend package.
- [x] 3.2 Run frontend lint/build checks and inspect the page at desktop and mobile widths, including context-line filtering and a one-participant conversation; verify no participant name leaks or compile errors remain.
- [x] 3.3 Run OpenSpec validation for the revised change and resolve spec or artifact errors; verify `openspec validate show-full-conversation-in-guess-the-quote --strict` passes.
