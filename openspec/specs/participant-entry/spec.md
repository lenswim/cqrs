# participant-entry Specification

## Purpose

Ensures participants entered in conversation speech lines can be discovered from existing data and added consistently without avoidable duplicate names.

## Requirements

### Requirement: Existing participant type-ahead
The system SHALL provide matching participant names from existing conversations while a user enters a speech-line participant name.

#### Scenario: Matching existing participant
- **WHEN** the user types a non-empty participant-name prefix
- **THEN** the system shows unique existing participant names that contain that text
- **AND** selecting a suggestion replaces the current name field with that participant name

#### Scenario: No matching participant
- **WHEN** no existing participant name matches the entered text
- **THEN** the system shows no suggestion for that text
- **AND** the entered text remains available for manual entry

### Requirement: Manual new participant warning
The system SHALL allow manual entry of a participant name that does not exist in existing conversations while making the new name visible to the user.

#### Scenario: Entering an unknown participant
- **WHEN** the participant name does not match any existing participant name
- **THEN** the system allows the name to be retained
- **AND** the system displays a warning that the name is new

### Requirement: Duplicate participant prevention
The system SHALL prevent a speech line from containing duplicate participant names within its participant list.

#### Scenario: Selecting an already added participant
- **WHEN** the user selects or enters a name that matches another participant in the same speech line after trimming whitespace and ignoring capitalization
- **THEN** the system rejects the duplicate input
- **AND** the system displays a clear validation message

#### Scenario: Submitting a duplicate participant list
- **WHEN** the user submits a speech line containing duplicate participant names
- **THEN** the system does not save the conversation
- **AND** the system identifies the duplicate participant name as the validation error
