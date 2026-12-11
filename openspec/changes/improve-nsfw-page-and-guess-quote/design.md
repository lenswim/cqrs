# Design

## Context

See `proposal.md` for the requested scope. The frontend currently partitions conversations into general and NSFW collections. Browse Quotes owns filtering and liking behavior in `useConversationList`, while `Nsfw` fetches and renders NSFW conversations separately. Social currently receives the general-only result of `useConversationList`, and Guess the Quote rejects any candidate outside one or two participants.

## Goals / Non-Goals

**Goals:**
- Reuse one conversation fetching/filtering/liking/sorting path for NSFW and general collections where practical.
- Include NSFW relationships in Social Web graph construction.
- Allow at least-one-participant recent quotes into Guess the Quote, while preserving NSFW exclusion.
- Keep changes limited to the four requested areas.

**Non-Goals:**
- No changes to authentication or NSFW storage classification.
- No migration or changes to stored conversation data.
- No changes to general Browse visibility rules or Social node navigation destinations beyond NSFW-origin graph inclusion.
- No unrelated refactoring outside shared behavior needed for these improvements.

## Decisions

- **Extend the existing conversation-list hook as the shared behavior layer.** It will support selecting a collection partition and retaining filter, keyword, like, and sort state. The NSFW page may configure it for NSFW records, while Browse Quotes continues to configure it for general records. This avoids duplicating participant/year/keyword matching and like persistence.

- **Define sorting in shared, named sort options.** The shared contract should cover the Browse Quotes ordering semantics and be used identically by `/nsfw`. Based on the currently available data, the initial option set should include newest first, oldest first, and most-liked first, with descending/ascending date behavior grounded in `conversationDate` or `createdOn` as established by Browse Quotes. Alternative: duplicate sorting on `Nsfw`; rejected because it would drift from Browse behavior.

- **Keep NSFW collection derivation explicit.** Fetch both collection partitions once and pass the NSFW subset to the shared list behavior. The existing `partitionConversations` utility remains the normalization boundary; general surfaces continue using `general`, Social and NSFW surfaces consume appropriately expanded collections.

- **Build Social Web from combined relationships.** Social should obtain all normalized conversations rather than `useConversationList`'s general-only output, while reusing `useSocialWeb` to split participant entries, deduplicate nodes, and pair relationships. Duplicate nodes remain one node and repeated pairs accumulate counts. Alternative: merge NSFW into the general hook result; rejected because that would leak NSFW quotes into Browse Quotes.

- **Randomly hide one identifiable participant for every eligible game candidate.** Replace the one/two participant count guard with an at-least-one guard. The utility should choose a random participant index for conversations of all sizes. One-participant conversations keep `visibleParticipant: null`; multi-participant conversations retain all non-hidden names as context. Alternative: require one person from the final line only; rejected because existing behavior counts every SPEECH line across the whole conversation.

- **Preserve existing eligibility checks.** Continue excluding NSFW records, context-only/no-speech records, dates outside the inclusive 365-day window, and conversations with no identifiable participants. No date or line-format behavior is to change beyond participant-count eligibility.

## Risks / Trade-offs

- **Shared hook complexity** → Keep collection selection and filtering in small configurable parameters rather than broadening its public behavior with unrelated features.
- **Sorting semantics are unclear in the current Browse implementation** → Add a shared sort contract and tests that establish parity, and avoid silently inventing per-page differences.
- **Social graph may include sensitive participant names** → This is already a protected/public Social page; the change only includes NSFW-derived relationships, which the user requested. It does not expose NSFW conversation text or NSFW records in filtered Browse results.
- **Multi-participant UI assumptions** → Ensure Guess the Quote uses the hidden participant and visible-line participant helpers rather than two-person-only fields. Tests should cover lines with three or more names.

## Migration Plan

No data migration is required. Deployment can ship frontend-only changes. Rollback consists of restoring the prior shared collection configuration and participant-count guard; no persisted schema changes are introduced.
