# Spec Delta

## ADDED Requirements

### Requirement: Social nodes include NSFW participant relationships
The system SHALL allow an NSFW conversation's participant nodes and relationships to contribute to the Social Web without adding NSFW conversations to general quote surfaces.

#### Scenario: Participant appears in NSFW and general conversations
- **WHEN** the system builds the Social Web and a participant appears in both NSFW and general conversations
- **THEN** the node is included once and relationship counts include contributions from both kinds of conversations

#### Scenario: Participant appears only in NSFW conversations
- **WHEN** the system builds the Social Web and a participant has relationships only through NSFW conversations
- **THEN** the participant and those relationships are included in the graph

#### Scenario: Social node navigation remains unchanged
- **WHEN** a user clicks a node originating from an NSFW relationship
- **THEN** the system navigates to Browse Quotes with that participant name as the filter
- **AND** general Browse Quotes visibility rules determine which conversations are returned
