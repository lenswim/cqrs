# Spec Delta

## MODIFIED Requirements

### Requirement: Authenticated users can access the NSFW page
The system SHALL allow a visitor with an active Supabase-authenticated session to open the `/nsfw` route and view only NSFW conversations.

#### Scenario: Active session opens NSFW page
- **WHEN** an authenticated visitor navigates to `/nsfw`
- **THEN** the system renders the NSFW page with conversations marked NSFW only

#### Scenario: NSFW page has no matching conversations
- **WHEN** an authenticated visitor opens `/nsfw` and no conversation is marked NSFW
- **THEN** the system renders an empty state rather than non-NSFW conversations
