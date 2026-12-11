# Spec Delta

## MODIFIED Requirements

### Requirement: NSFW conversations are hidden from general surfaces
The system SHALL exclude conversations with `isNsfw: true` from general conversation surfaces unless that surface is the authenticated NSFW page or the Social Web relationship calculation.

#### Scenario: Conversation list filters NSFW records
- **WHEN** a user opens the conversation list
- **THEN** NSFW conversations are not shown or counted in list results

#### Scenario: Guess the Quote excludes NSFW records
- **WHEN** the system builds candidates for Guess the Quote
- **THEN** conversations marked NSFW are not eligible

#### Scenario: Social Web includes NSFW relationships
- **WHEN** the system calculates participant relationships for the Social Web
- **THEN** it includes participant nodes and relationships derived from NSFW conversations

#### Scenario: Other general conversation collections exclude NSFW records
- **WHEN** rotating punchlines, statistics, or other general collections read conversations
- **THEN** those collections exclude conversations marked NSFW

### Requirement: NSFW page shows only NSFW conversations
The authenticated NSFW page SHALL show only conversations marked NSFW and SHALL provide sorting, filtering, and liking interactions comparable to Browse Quotes.

#### Scenario: Authenticated user sees NSFW conversations
- **WHEN** an authenticated visitor opens `/nsfw` and NSFW conversations exist
- **THEN** the page renders those conversations and no conversations marked non-NSFW

#### Scenario: No NSFW conversations exist
- **WHEN** an authenticated visitor opens `/nsfw` and no conversation is marked NSFW
- **THEN** the page shows an appropriate empty state

#### Scenario: NSFW collection is filtered or sorted
- **WHEN** an authenticated visitor applies filters or sorting on `/nsfw`
- **THEN** the page applies them only within the NSFW conversation collection

#### Scenario: NSFW conversation is liked
- **WHEN** an authenticated visitor likes or unlikes a displayed NSFW conversation
- **THEN** the interaction updates that conversation's liked state and like count
