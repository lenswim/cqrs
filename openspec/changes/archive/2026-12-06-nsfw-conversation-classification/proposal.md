# Proposal

## Why

Some conversations contain content that should only be visible behind the existing authenticated NSFW page. Today the conversation model and creation form have no NSFW classification, and every conversation is available to shared surfaces such as the conversation list and Guess the Quote.

## What Changes

- Add an NSFW checkbox to the new-conversation form; conversations remain non-NSFW by default.
- Persist an `isNsfw` boolean with each conversation. Existing conversations without this property are treated as non-NSFW.
- Exclude NSFW conversations from the public conversation list, Guess the Quote candidate pool, rotating punchlines, social graph, and other general conversation surfaces.
- Show only NSFW conversations on the authenticated NSFW page.
- Keep existing authentication behavior: unauthenticated visitors cannot open or retrieve NSFW conversations.

## Capabilities

### New Capabilities

- `nsfw-conversation-visibility`: Defines conversation classification and visibility across normal and authenticated NSFW surfaces.

### Modified Capabilities

- `guess-the-quote`: NSFW conversations are excluded from eligible game candidates.
- `authenticated-page-access`: The protected NSFW page displays only conversations marked NSFW and remains inaccessible without an active session.

## Impact

- `cqrs-frontend/src/types/types.ts`: Add optional NSFW classification to conversation data.
- `cqrs-frontend/src/schemas/conversationSchema.ts`: Validate the NSFW flag and default existing payload assumptions.
- `cqrs-frontend/src/hooks/useConversationForm.ts` and `NewQuote.tsx`: Add checkbox state and include the flag in created conversations.
- `cqrs-frontend/src/hooks/useConversationList.ts` and general consumers: Filter non-NSFW conversations and preserve NSFW-only collection behavior.
- `cqrs-frontend/src/pages/Nsfw.tsx`: Render conversations marked NSFW.
- `cqrs-frontend/src/pages/GuessTheQuote.tsx`: Exclude NSFW conversations from candidate selection.
- `supabase/functions/create-conversation/index.ts`: Validate and persist the NSFW flag.
