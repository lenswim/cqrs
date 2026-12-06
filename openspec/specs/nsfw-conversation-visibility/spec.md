# nsfw-conversation-visibility Specification

## Purpose

Biedt het aanduiden en veilig weergeven van gesprekken als NSFW, zodat gevoelige gesprekken alleen achter de beschermde NSFW-pagina beschikbaar zijn.

## Requirements

### Requirement: New conversations can be marked NSFW
The system SHALL let the user mark a newly added conversation as NSFW before saving it.

#### Scenario: User marks a conversation
- **WHEN** the visitor enables the NSFW option in the new-conversation form and saves
- **THEN** the conversation is stored with `isNsfw` set to true

#### Scenario: User leaves conversation unmarked
- **WHEN** the visitor saves a new conversation without enabling the NSFW option
- **THEN** the conversation is stored with `isNsfw` set to false

#### Scenario: Backend round trip preserves classification
- **WHEN** a new conversation is marked NSFW in the form and accepted by the backend
- **THEN** the stored conversation contains `isNsfw: true` and later reads expose that true value to filtering surfaces

#### Scenario: Non-NSFW backend payload remains false
- **WHEN** a new conversation is not marked NSFW or omits the flag
- **THEN** the backend stores `isNsfw: false` and later reads treat it as a normal conversation

### Requirement: Existing conversations default to non-NSFW
The system SHALL treat an existing conversation with no `isNsfw` property as non-NSFW.

#### Scenario: Existing record is missing the flag
- **WHEN** the system reads an existing conversation that does not contain `isNsfw`
- **THEN** it treats that conversation as non-NSFW

### Requirement: NSFW conversations are hidden from general surfaces
The system SHALL exclude conversations with `isNsfw: true` from general conversation surfaces unless that surface is the authenticated NSFW page.

#### Scenario: Conversation list filters NSFW records
- **WHEN** a user opens the conversation list
- **THEN** NSFW conversations are not shown or counted in list results

#### Scenario: Guess the Quote excludes NSFW records
- **WHEN** the system builds candidates for Guess the Quote
- **THEN** conversations marked NSFW are not eligible

#### Scenario: Other general conversation collections exclude NSFW records
- **WHEN** rotating punchlines, statistics, social graphs, or other general collections read conversations
- **THEN** those collections exclude conversations marked NSFW

### Requirement: NSFW page shows only NSFW conversations
The authenticated NSFW page SHALL show only conversations marked NSFW.

#### Scenario: Authenticated user sees NSFW conversations
- **WHEN** an authenticated visitor opens `/nsfw` and NSFW conversations exist
- **THEN** the page renders those conversations and no conversations marked non-NSFW

#### Scenario: No NSFW conversations exist
- **WHEN** an authenticated visitor opens `/nsfw` and no conversation is marked NSFW
- **THEN** the page shows an appropriate empty state
