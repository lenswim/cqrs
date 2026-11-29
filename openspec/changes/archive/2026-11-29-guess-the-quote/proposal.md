# Proposal

## Why

The app contains a growing archive of conversations, but readers have no lightweight game that turns recent quotes into an interactive team memory challenge. Restricting the game to conversations with one or two unique participants keeps guesses unambiguous and makes the challenge approachable.

## What Changes

- Add a new Guess the Quote page and route.
- Select a random final line from a conversation in the rolling 365-day period.
- Include only conversations containing exactly one or two unique individual participants across all of their lines.
- For a one-participant conversation, require that participant as the answer.
- For a two-participant conversation, pre-fill one participant in the quote and require the other participant as the answer.
- Exclude conversations with zero or more than two unique individual participants.
- Provide participant name typeahead suggestions and allow up to three guesses.
- Show confetti and a congratulatory state for a correct answer.
- Show poop emoji decorations and identify the player as not knowing their colleagues after three incorrect guesses.
- Add the page to desktop and mobile navigation.

## Capabilities

### New Capabilities

- `guess-the-quote`: Covers eligible-recent-conversation selection, participant guessing, three-attempt enforcement, and success/failure celebration states.

### Modified Capabilities

- None.

## Impact

- Frontend routing and both navigation components.
- Frontend state for loading conversations, identifying unique participants across each conversation, selecting a random eligible final line, and choosing the pre-filled participant for a duo.
- Existing participant-name normalization and splitting utilities.
- Supabase conversation data; no database schema or API contract changes are expected.
