# social-node-navigation Specification

## Purpose

Connects person nodes in the social web to the conversation list so users can navigate directly to conversations involving the selected person.

## Requirements

### Requirement: Person node navigation
The system SHALL navigate to the conversation list when a person node in the social web is clicked.

#### Scenario: Click a person node
- **WHEN** a user clicks a person node
- **THEN** the system opens `/listQuotes`
- **AND** the selected person's name is applied as the participant filter

#### Scenario: Person name contains URL-reserved characters
- **WHEN** the clicked person's name contains URL-reserved characters
- **THEN** the system preserves the complete name as the participant filter
- **AND** the navigation does not corrupt or truncate the name

### Requirement: Filtered conversation results
The system SHALL display conversations associated with the clicked person's node name after navigation.

#### Scenario: Matching participant name
- **WHEN** the list page receives a person name from social-node navigation
- **THEN** the participant filter is selected
- **AND** conversations containing that person are shown

#### Scenario: Combined participant entry
- **WHEN** a conversation stores a combined participant entry such as names joined by `en`, `&`, or commas
- **AND** it contains the clicked individual person name
- **THEN** that conversation is included in the filtered results

#### Scenario: No matching conversations
- **WHEN** no conversation contains the received person name
- **THEN** the list page shows the existing no-conversations-found state
- **AND** the received participant filter remains visible and can be cleared
