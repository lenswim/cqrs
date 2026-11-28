# Proposal

## Why

The social web currently supports camera movement when a node is clicked, but it does not connect a person node to the conversations containing that person. Users therefore cannot move directly from a visual relationship to the filtered quote list.

## What Changes

- Make person nodes in the 3D social web clickable for navigation.
- When a person node is selected, navigate to `/listQuotes` with that person's name as the active participant filter.
- Preserve the existing participant filter behavior and clear-filter controls on the list page.
- Replace the node's current camera-only click behavior with navigation to the filtered conversation list.
- Match the node name to conversations without requiring a new database or API endpoint.

## Capabilities

### New Capabilities

- `social-node-navigation`: Covers navigating from a person node in the social web to the conversation list with that person selected as a filter.

### Modified Capabilities

- None.

## Impact

- Social graph page and `useSocialWeb` node identifiers.
- React Router navigation from the social page.
- `useConversationList` and the list page filter initialization for a participant supplied by navigation.
- No database schema or API contract change.
