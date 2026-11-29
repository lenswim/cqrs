# Design

## Context

See `proposal.md`. The current implementation builds `QuoteCandidate` from an eligible conversation and stores `finalLine` plus `prefilledParticipant`. The page renders the final line in a single card and a `Bekend:` label for two-person games. Conversation and line types already contain the full ordered line list and participant metadata.

## Goals / Non-Goals

**Goals:**
- Render all non-empty conversation lines in source order.
- Hide exactly one participant identity in eligible one-person and two-person conversations and use that identity as the answer.
- Remove the pre-filled `Bekend` hint and its submission exception.
- Preserve existing one-person, three-attempt, typeahead, and outcome behavior.

**Non-Goals:**
- Redesign navigation or the overall visual theme.
- Change participant counting or name normalization rules.
- Change the 365-day eligibility window.
- Select a new participant guess mechanism outside the existing text/typeahead input.

## Decisions

### Replace final-line and prefilled candidate fields
Use `hiddenParticipant` and `visibleParticipant` in the quote candidate where applicable, while retaining `participants` for eligibility and answer matching. For one-person conversations, set `hiddenParticipant` to the sole participant, set `visibleParticipant` to null, and use the same participant as `answerParticipant`. For two-person conversations, randomly choose one participant as hidden and the other as visible.

Alternative considered: keep `prefilledParticipant` internally and reverse it as the answer. This would preserve confusing terminology and make the UI and tests continue to encode the removed behavior, so it is rejected.

### Match participant names at line level
Before rendering, split and normalize each line's participant names using the existing participant utilities. A line's identity is visible only when all individual names on the line do not match the hidden participant; for omitted identity, render an anonymous label instead of leaking the name. This rule applies in one-person conversations too, so the sole participant is never shown. Combined participant entries must be split consistently with participant counting.

Alternative considered: hide only one exact line or the final line. That would expose or omit context inconsistently and is rejected.

### Preserve original line order
Filter only empty text lines and map the remaining `conversation.lines` directly in order. Do not sort or reconstruct lines by participant.

Alternative considered: group lines by participant. This would remove conversational chronology and is rejected.

## Risks / Trade-offs

- **Hidden participant name may remain elsewhere in the page** → Only render matching visible names and omit the hidden name from the conversation card and known-hint area; candidate answer text appears only in the existing loss state after the game ends.
- **Combined participant names may not match line participants** → Reuse existing splitting and normalized-name helpers for every display decision.
- **Long conversations may make the game tall** → Render a scroll-safe card and preserve readable line spacing rather than truncating required context.

## Migration Plan

No data migration is required. Deploy frontend and unit-test changes together. Rollback consists of restoring the candidate and rendering implementation; conversation data is unchanged.
