# Design

## Context

Conversations are stored as JSON objects in the `conversations` table and consumed by several frontend hooks and pages. The existing N/SFW page is protected by `ProtectedRoute`, but it does not currently fetch or filter conversations. Conversation creation uses a Zod-validated frontend payload and a Supabase Edge Function as the backend persistence boundary.

## Goals / Non-Goals

**Goals:**
- Add a durable `isNsfw` boolean to new conversation payloads.
- Treat missing `isNsfw` as `false` for backward compatibility.
- Filter NSFW records out of general conversation collections and candidate pools.
- Render only NSFW records on the authenticated NSFW page.

**Non-Goals:**
- Edit or reclassify existing conversations after this change.
- Add a separate database table or migration for classification.
- Change authentication or session handling.
- Add NSFW age verification or moderation workflows beyond authenticated page access.

## Decisions

- **Store `isNsfw` inside the conversation JSON.** It is already the application-level data model and avoids a schema migration for a boolean classification. Both Zod validators will accept a boolean and default missing or invalid legacy input to `false` at the application boundary.

- **Centralize visibility helpers.** A small utility will normalize `isNsfw` and partition conversations into normal and NSFW collections. This prevents individual pages from interpreting missing flags inconsistently.

- **Filter at application collection boundaries.** `useConversationList` will expose normal conversations for general surfaces and a separate NSFW collection for `/nsfw`. Guess the Quote will independently filter candidates so NSFW records cannot enter the candidate pool even if another consumer regresses.

- **Render NSFW cards on `/nsfw`.** Reuse `ConversationCard` for a consistent display, while loading only conversations marked NSFW and preserving the existing protected-route guard.

- **Keep creation opt-in.** The new-conversation form displays an unchecked NSFW checkbox. The frontend payload and Edge Function both carry and validate `isNsfw`, preventing a missing flag from accidentally classifying a newly created conversation as NSFW.

- **Use the Edge Function as the persistence authority.** The submitted `isNsfw` value is validated by the create-conversation function and written into the stored conversation JSON. A missing value is stored as `false`; a true value must remain true after storage so subsequent frontend filtering is correct.

- **Filter all general conversation-derived views.** Consumers of `useConversationList`, including list, statistics, social graph, and punchline displays, receive normal conversations only. Any direct Supabase fetch used for a general or game surface must apply the same helper or database filter.

## Risks / Trade-offs

- [Backend data remains in JSON and may contain inconsistent values] → Normalize only strict `true` as NSFW; treat missing and false values as non-NSFW.
- [A direct Supabase query could bypass the frontend helper] → Add an explicit guard/helper at each candidate or collection boundary and test direct filtering helpers.
- [NSFW conversations may leak through derived lists before rendering] → Unit-test filtering before counts, punchlines, participant lists, and candidate selection.
- [Existing records have no flag] → Do not run a data migration; missing flags default to false and remain visible in general surfaces.

## Migration Plan

1. Update conversation types and both Zod validation boundaries.
2. Add the NSFW checkbox and form state.
3. Add shared visibility utilities and filtering tests.
4. Update general and NSFW consumers.
5. Deploy frontend and Edge Function together; existing records remain non-NSFW.

Rollback disables the NSFW filtering UI and leaves `isNsfw` on newly saved records ignored. Existing conversations without the flag remain unchanged.
