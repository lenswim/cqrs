# quote-keyword-filter Specification

## Purpose

Provides case-insensitive free-text filtering for the List Quotes page so users can find conversations by speech text or participant names, while enforcing a minimum search length and preserving other active filters.

## Requirements

### Requirement: Keyword input minimum length
The system SHALL not apply a keyword filter until the user enters at least 3 characters and SHALL show a clear validation message for shorter input.

#### Scenario: One or two characters entered
- **WHEN** the keyword field contains 1 or 2 characters
- **THEN** the system shows validation indicating that at least 3 characters are required
- **AND** the system does not narrow the conversation results using that keyword

#### Scenario: Three or more characters entered
- **WHEN** the keyword field contains at least 3 characters
- **THEN** the system applies the keyword filter to the conversation results
- **AND** it removes the minimum-length validation message

#### Scenario: Keyword field cleared
- **WHEN** the user clears the keyword field
- **THEN** the system removes the keyword filter and validation message
- **AND** any participant and year filters remain active

### Requirement: Case-insensitive keyword matching
The system SHALL match the entered keyword case-insensitively against the text and participant names visible in each conversation.

#### Scenario: Match in speech or context text
- **WHEN** a keyword of at least 3 characters appears in a conversation line's text
- **THEN** the conversation is included regardless of the keyword or text capitalization

#### Scenario: Match in participant name
- **WHEN** a keyword of at least 3 characters appears in a participant name on a conversation line
- **THEN** the conversation is included regardless of the keyword or participant-name capitalization

#### Scenario: No matching conversation content
- **WHEN** a keyword of at least 3 characters does not appear in any relevant line text or participant name
- **THEN** the system shows no matching conversation results

### Requirement: Combined keyword and existing filters
The system SHALL combine the keyword filter with participant and year filters using AND semantics.

#### Scenario: Keyword matches with existing filters
- **WHEN** a valid keyword is entered and one or more participant or year filters are active
- **THEN** the system includes only conversations that satisfy the keyword and every active existing filter

#### Scenario: Keyword or existing filter changes
- **WHEN** the valid keyword or an existing participant/year filter changes
- **THEN** the system resets the List Quotes pagination to its first page
