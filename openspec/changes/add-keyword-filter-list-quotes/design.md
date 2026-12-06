# Design

## Context

`ListQuotes` already delegates participant and year filtering to `useConversationList`, which receives fully loaded `Conversation` records from Supabase. The hook also owns filter state and exposes toggles and clear behavior. The page is responsible for filter controls, result count, empty state, and pagination. See `proposal.md` for motivation and `specs/quote-keyword-filter/spec.md` for the behavior contract.

Relevant quote fields are:
- `line.text`: speech and context text visible to users.
- `line.participants[].name`: participant names displayed alongside speech lines.
- `conversation.conversationDate`: already used by the year filter, but not as free-text keyword content.
- `line.punchLine`, `line.lineType`, IDs, likes, and NSFW state: metadata, not natural search content.

## Goals / Non-Goals

**Goals:**
- Add keyword state to the existing list-filtering hook.
- Apply keyword filtering after existing visibility and before pagination.
- Keep participant and year filters independent but composable.
- Provide immediate, accessible validation feedback in the existing sidebar UI.
- Reset pagination whenever any active list filter changes.

**Non-Goals:**
- Server-side search or database full-text indexing.
- Search by date, likes, NSFW status, IDs, or punchline metadata.
- Fuzzy search, spelling correction, stemming, or multi-word syntax.
- Debouncing or delayed network requests, because filtering is entirely client-side.

## Decisions

### Store keyword state in `useConversationList`
The keyword state and filtering belong in `useConversationList` alongside `selectedParticipants` and `selectedYears`. This keeps all three filter dimensions in one pure, composable result calculation and lets the existing page consume `conversations` uniformly. The hook will expose a setter or dedicated change handler and include keyword clearing in `clearFilters`.

Alternative: keep keyword state in `ListQuotes` and derive filtered results locally. Rejected because it duplicates filter ownership and makes `clearFilters` and hook consumers less coherent.

### Normalize keyword at use and validation boundaries
The raw input remains the controlled field value so the UI can show it and validate it. For filtering, implementation should trim whitespace and lowercase with `toLocaleLowerCase()` or an equivalent stable normalization. A keyword is applied only when the trimmed value length is at least 3 characters. An empty or whitespace-only value disables the keyword filter.

Alternative: count spaces or apply at exactly 3 raw characters. Rejected because whitespace does not provide meaningful search content and would cause surprising validation.

### Search line text and participant names
A conversation matches when the normalized keyword occurs in at least one `line.text` or in at least one participant name for any line. Matching uses substring inclusion, consistent with existing participant type-ahead behavior. Participant matching will tolerate stored combined or separated name entries by checking the participant name content already present; no date or metadata matching is added.

Alternative: search only punchlines or only the complete line text. Rejected because the requirement is to find any relevant quote content and participant names, and context lines are visible conversation text too.

### Combine with AND semantics
The final filter expression will require the participant match, year match, and keyword match where applicable. This means adding a keyword never replaces participant or year selections.

Alternative: OR semantics across filters. Rejected because it would broaden results and conflicts with the established combination model of existing filters.

### Add a sidebar search control with validation
Place a labeled or clearly placeholdered keyword input near the top of the filter sidebar, using Chakra's existing theme colors and `Input` patterns. Show text such as “Enter at least 3 characters to search.” below the input only while raw content is non-empty and below 3 trimmed characters. The active-filter indicator should treat a valid keyword as a filter and include keyword state in the existing Clear Filters action.

### Reset pagination on every filter change
Add keyword state to the existing `useEffect` dependency in `ListQuotes` so `currentPage` returns to page 1 for keyword entry, clearing, and valid-threshold transitions, as well as participant and year changes.

## Risks / Trade-offs

- [Repeated full-scan filtering] → Acceptable for the already client-loaded conversation list; no network or database change is required.
- [Unicode capitalization differences] → Use the existing JavaScript normalization approach consistently; no locale-specific search requirement is implied.
- [Whitespace-only input] → Treat as cleared and remove validation/filter state.
- [Combining multiple active filters can yield no results] → Reuse the existing no-results UI and wording.

## Migration Plan

No migration is required. Deploy the frontend change normally. Rollback consists of removing the keyword control and hook filtering; existing participant and year behavior remains unchanged.

## Open Questions

None.
