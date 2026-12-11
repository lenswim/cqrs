# Proposal

## Why

The NSFW page is currently isolated from the Browse Quotes experience: it does not reuse the established sorting, filtering, and liking behavior, and NSFW conversations are omitted from the Social Web. At the same time, Guess the Quote unnecessarily rejects otherwise eligible conversations with more than two participants.

## What Changes

- Make the authenticated NSFW quote page support the same sorting, participant/year/keyword filtering, and liking interactions as Browse Quotes.
- Include NSFW conversations when constructing the Social Web, while preserving NSFW visibility restrictions on general quote surfaces and Guess the Quote.
- Remove the exactly-one-or-two-participant limit from Guess the Quote candidate eligibility, keeping the recent-date, final-line, identifiable-participant, and NSFW exclusion requirements.
- Adapt participant hiding and guessing so conversations with any number of identifiable participants can play consistently; the game may hide one randomly selected participant and treat the remaining participants as visible context.

## Capabilities

### New Capabilities

- `quote-list-sorting`: Shared sorting behavior for quote collections, including the option set exposed on Browse Quotes and the same behavior on the NSFW page.
- `nsfw-quote-interactions`: NSFW-page filtering and liking interactions reused from the Browse Quotes implementation.

### Modified Capabilities

- `nsfw-conversation-visibility`: Extend the NSFW page behavior and clarify that NSFW conversations remain excluded from general surfaces and Guess the Quote but are included in Social Web construction.
- `guess-the-quote`: Change eligible-candidate counting so zero-participant conversations remain excluded, while conversations with three or more identifiable participants become eligible when all other requirements pass.
- `social-node-navigation`: Clarify that nodes reached in the Social Web may originate from either general or NSFW conversations and still navigate to the participant-filtered Browse Quotes view.

## Impact

- Frontend pages: `Nsfw.tsx`, `ListQuotes.tsx`, `GuessTheQuote.tsx`, and `Social.tsx`.
- Frontend hooks/utilities: the shared conversation-list behavior, social graph construction, visibility partitioning, and Guess the Quote candidate selection.
- Existing quote filtering, liking, and participant-name utilities should be reused rather than duplicated.
- Tests should cover NSFW sorting/filtering/likes, NSFW-inclusive Social Web relationships, and multi-participant Guess the Quote candidates.
