# Spec Delta

## MODIFIED Requirements

### Requirement: Eligible recent quote selection
The system SHALL select a random conversation only from conversations dated within the most recent 365 days that contain exactly one or two unique individual participants across all of their lines and at least one non-empty line.

#### Scenario: Eligible one-participant conversation
- **WHEN** the page loads and a recent conversation has exactly one unique individual participant across all of its lines
- **THEN** the system hides that participant's identity everywhere in the playable conversation and requires that participant as the answer

#### Scenario: Eligible two-participant conversation
- **WHEN** the page loads and a recent conversation has exactly two unique individual participants across all of its lines
- **THEN** the system randomly hides one participant and requires the hidden participant as the answer

#### Scenario: Conversation with more than two participants
- **WHEN** a recent conversation has three or more unique individual participants across all of its lines
- **THEN** the system excludes that conversation from random selection

#### Scenario: Conversation with no identifiable participants
- **WHEN** a recent conversation has no identifiable individual participant names
- **THEN** the system excludes that conversation from random selection

#### Scenario: No eligible quote available
- **WHEN** no recent conversation contains exactly one or two unique individual participants and at least one non-empty line
- **THEN** the system displays a clear no-game-available state instead of selecting an ineligible or older conversation

#### Scenario: Conversation date uses the inclusive boundary
- **WHEN** a conversation date is exactly 365 days before the current date or later
- **THEN** the system treats it as eligible for participant-count and line checks

### Requirement: Two-participant pre-filled context
The system SHALL randomly omit exactly one participant identity in a two-person conversation and SHALL identify the remaining participant as the visible context for the guess.

#### Scenario: Random pre-filled participant
- **WHEN** an eligible two-participant conversation is selected
- **THEN** the system randomly selects one of the two participant names to omit

#### Scenario: Guess must be the missing participant
- **WHEN** a participant name is submitted for a two-participant conversation
- **THEN** the system accepts only the participant whose identity was omitted

#### Scenario: No Bekend hint
- **WHEN** a two-participant conversation is displayed
- **THEN** the system does not show a pre-filled participant label or the words `Bekend`

## ADDED Requirements

### Requirement: Complete-conversation display
The system SHALL display the complete conversation context instead of only one final quote line.

#### Scenario: Conversation line order
- **WHEN** an eligible conversation is selected
- **THEN** the system renders every non-context line in the conversation in its original order

#### Scenario: Context lines omitted
- **WHEN** a conversation contains a line marked with context line type
- **THEN** the system excludes that line from the playable conversation because it may disclose participant identities

#### Scenario: Participant labels on visible lines
- **WHEN** a displayed line belongs to a participant whose identity is visible
- **THEN** the system shows that participant's name with the line

#### Scenario: Hidden participant identity
- **WHEN** a displayed line belongs to the hidden participant in a one-participant or two-participant conversation
- **THEN** the system does not reveal that participant's name on the line or elsewhere in the playable context

#### Scenario: Single-participant conversation
- **WHEN** an eligible conversation contains only one unique participant
- **THEN** the system hides that participant on every displayed line and requires that participant as the answer
