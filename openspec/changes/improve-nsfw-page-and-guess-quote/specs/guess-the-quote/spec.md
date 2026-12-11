# Spec Delta

## MODIFIED Requirements

### Requirement: Eligible recent quote selection
The system SHALL select a random final line only from non-NSFW conversations dated within the most recent 365 days that contain at least one identifiable individual participant across all of their lines.

#### Scenario: Eligible one-participant conversation
- **WHEN** the page loads and a recent conversation has exactly one unique individual participant across all of its lines
- **THEN** the system may select that conversation's final line and require that participant as the answer

#### Scenario: Eligible two-participant conversation
- **WHEN** the page loads and a recent conversation has exactly two unique individual participants across all of its lines
- **THEN** the system randomly pre-fills one participant and requires the other participant as the answer

#### Scenario: Conversation with more than two participants
- **WHEN** a recent conversation has three or more unique individual participants across all of its lines
- **THEN** the system may select that conversation and randomly hide one participant for the answer while keeping the other participants available as visible context

#### Scenario: Conversation with no identifiable participants
- **WHEN** a recent conversation has no identifiable individual participant names
- **THEN** the system excludes that conversation from random selection

#### Scenario: No eligible quote available
- **WHEN** no recent conversation contains at least one identifiable individual participant with a final line
- **THEN** the system displays a clear no-game-available state instead of selecting an ineligible or older quote

#### Scenario: Conversation date uses the inclusive boundary
- **WHEN** a conversation date is exactly 365 days before the current date or later
- **THEN** the system treats it as eligible for participant-count and final-line checks

#### Scenario: Conversation marked NSFW
- **WHEN** a conversation is marked NSFW
- **THEN** the system excludes it from Guess the Quote candidate selection

### Requirement: Two-participant pre-filled context
The system SHALL randomly hide one participant from an eligible conversation and SHALL present the remaining participants as visible context as appropriate.

#### Scenario: Random pre-filled participant
- **WHEN** an eligible two-participant or larger conversation is selected
- **THEN** the system randomly selects one of the identifiable participant names as the hidden answer

#### Scenario: Random hidden participant
- **WHEN** an eligible conversation is selected
- **THEN** the system randomly selects one of its identifiable participant names as the hidden answer

#### Scenario: Sole participant is hidden
- **WHEN** an eligible conversation has exactly one identifiable participant
- **THEN** the system hides that participant and has no visible-participant pre-fill

#### Scenario: Other participants remain visible
- **WHEN** an eligible conversation has two or more identifiable participants
- **THEN** the system hides one participant and leaves the other participants available as visible context

#### Scenario: Guess must be the missing participant
- **WHEN** a participant name is submitted for a selected conversation
- **THEN** the system accepts only the participant who was hidden
