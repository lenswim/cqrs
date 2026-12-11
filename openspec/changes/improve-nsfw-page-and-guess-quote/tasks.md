# Tasks

## 1. Shared NSFW Quote Collection Behavior

- [x] 1.1 Refactor the conversation-list hook or add a focused shared utility so both Browse Quotes and `/nsfw` can use the same participant, year, keyword, pagination-reset, and liked-state behavior; verify existing Browse Quotes tests remain green and NSFW collection tests pass.
- [x] 1.2 Update `Nsfw.tsx` to render the authenticated NSFW-only collection with the shared filter controls and `ConversationCard` like interactions; verify it hides general conversations and supports liking without affecting NSFW visibility.
- [x] 1.3 Add or update focused frontend tests for NSFW participant/year/keyword filtering and like/unlike success and rollback behavior; verify the relevant Vitest suite passes.

## 2. Shared Quote Sorting

- [x] 2.1 Extract the Browse Quotes sorting contract into shared sorting utilities or hook state and apply it to filtered general and NSFW conversation collections; verify newest, oldest, and most-liked ordering semantics in unit tests.
- [x] 2.2 Update Browse Quotes and `/nsfw` controls so the same sorting options are displayed and sorting resets pagination to page one; verify both pages use the same selected sort behavior.

## 3. Social Web NSFW Relationships

- [x] 3.1 Change the Social Web data source so graph construction receives normalized general and NSFW conversations while Browse Quotes remains general-only; verify no NSFW conversation text or records appear in Browse Quotes.
- [x] 3.2 Update Social Web tests to cover NSFW-only participant nodes, relationships shared across NSFW and general quotes, participant splitting, and relationship counts; verify graph nodes and links pass their assertions.

## 4. Multi-Participant Guess the Quote

- [x] 4.1 Replace the exactly-one-or-two candidate guard with an at-least-one identifiable-participant guard and randomly hide one participant for each eligible conversation; verify unit tests accept three-plus-participant and sole-participant candidates while excluding zero-participant candidates.
- [x] 4.2 Update Guess the Quote answer/context rendering and tests so one hidden participant is used for all eligible conversation sizes and remaining participants remain visible context; verify NSFW candidates remain excluded and existing win/loss behavior remains intact.

## 5. Integration Verification

- [x] 5.1 Run the frontend lint/build/test commands for the affected application and verify sorting, filtering, liking, Social Web, and Guess the Quote behavior have no regressions.
