# Design

## Context

The social page renders person nodes and currently handles node clicks only by moving the 3D camera. The list page already filters conversations by exact participant selections and owns the selected participant state in `useConversationList`. No route currently supplies an initial filter.

See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**
- Make person nodes navigate to the list page.
- Initialize the list page participant filter from the navigation URL.
- Support participant entries that contain multiple people joined by existing delimiters.
- Preserve normal manual participant filtering and clearing.

**Non-Goals:**
- Changing the social graph layout or relationship-link calculation.
- Adding a new API or database field.
- Providing a separate detail page for each person.
- Automatically clearing other filters; the incoming person filter is additive to the existing filter state.

## Decisions

1. Use a `participant` query parameter on `/listQuotes`.
   - Example: `/listQuotes?participant=Jane%20Doe`.
   - The social page will use React Router navigation and `URLSearchParams`/router APIs to encode the name safely.
   - Alternative: pass navigation state. Rejected because it does not survive refresh or direct/shared URLs.

2. Initialize `useConversationList` from the route query parameter.
   - Add an optional initial participant or read the query parameter in `ListQuotes` and pass it to the hook.
   - Keep the selected participant state compatible with existing checkbox toggles and clearing.

3. Match individual node names against combined participant strings.
   - Reuse the social web's existing split behavior for `en`, `&`, and commas, or share a participant-name utility.
   - Exact matching remains the primary behavior for normal participant names; split matching prevents combined entries from hiding individual nodes.

4. Replace the existing camera-only `onNodeClick` behavior with navigation.
   - The graph still allows orbit and selection gestures; a person node click has a single navigation outcome.

## Risks / Trade-offs

- [Names with URL characters or Unicode] → Use framework query parameter encoding and decoding rather than string concatenation.
- [Historical participant values contain combined names] → Apply a shared split-name matcher while preserving the original stored name.
- [A linked participant has no exact match in the list's `allParticipants`] → Report the incoming name in the filter state and retain the no-conversations-found state instead of silently discarding it.
- [Combined name filtering changes existing behavior] → Limit the additional split matching to graph-sourced navigation; retain exact matching for ordinary sidebar filters.

## Migration Plan

No data migration or API deployment is required. A frontend deployment enables node navigation. Rollback restores the social page node-click camera behavior and removes the initial participant query parameter handling.
