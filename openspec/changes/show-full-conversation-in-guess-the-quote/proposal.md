# Proposal

## Why

Guess the Quote currently asks players to identify a participant from a single final line and exposes a second participant as the "Bekend" hint. Showing the complete conversation gives players the context needed to make an informed guess and removes the misleading one-line-only and pre-filled hint model.

## What Changes

- Replace the single-line quote prompt with the complete conversation, rendered in its original line order.
- Exclude lines marked as context (`lineType: CONTEXT`) because they can identify or reveal participants.
- For a two-participant conversation, randomly hide or omit the identity of exactly one participant while displaying the other participant's identity in context.
- For a one-participant conversation, hide that participant's identity on every displayed line and use that participant as the answer.
- Remove the `Bekend:` label and the pre-filled-name submission restriction.
- Keep the three-attempt, typeahead, and win/loss behavior unchanged.
- Preserve eligibility for recent conversations with one or two unique participants.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `guess-the-quote`: The playable context changes from one final line plus a pre-filled known participant to all conversation lines, with one identity omitted for two-participant conversations.

## Impact

- `cqrs-frontend/src/pages/GuessTheQuote.tsx`: Replace final-line rendering and the known-participant label with complete conversation rendering.
- `cqrs-frontend/src/util/guessTheQuote.ts`: Represent a hidden participant instead of a pre-filled participant and select candidates from the complete conversation.
- `cqrs-frontend/src/guessTheQuote.test.ts`: Update candidate and participant-behavior tests to cover hidden identities and complete context.
