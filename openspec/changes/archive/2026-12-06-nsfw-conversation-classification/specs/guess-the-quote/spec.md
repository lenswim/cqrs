# Spec Delta

## MODIFIED Requirements

### Requirement: Eligible recent quote selection
The system SHALL select a random final line only from non-NSFW conversations dated within the most recent 365 days that contain exactly one or two unique individual participants across all of their lines.

#### Scenario: Eligible one-participant conversation
- **WHEN** the page loads and a recent, non-NSFW conversation has exactly one unique individual participant across all of its lines
- **THEN** the system may select that conversation's final line and require that participant as the answer

#### Scenario: Eligible two-participant conversation
- **WHEN** the page loads and a recent, non-NSFW conversation has exactly two unique individual participants across all of its lines
- **THEN** the system randomly pre-fills one participant and requires the other participant as the answer

#### Scenario: Conversation with more than two participants
- **WHEN** a recent conversation has three or more unique individual participants across all of its lines
- **THEN** the system excludes that conversation from random selection

#### Scenario: Conversation marked NSFW
- **WHEN** a conversation is marked NSFW
- **THEN** the system excludes it from Guess the Quote candidate selection

#### Scenario: Conversation with no identifiable participants
- **WHEN** a recent conversation has no identifiable individual participant names
- **THEN** the system excludes that conversation from random selection

#### Scenario: No eligible quote available
- **WHEN** no eligible recent conversation contains exactly one or two unique individual participants with a final line
- **THEN** the system displays a clear no-game-available state instead of selecting an ineligible or older quote

#### Scenario: Conversation date uses the inclusive boundary
- **WHEN** a conversation date is exactly 365 days before the current date or later
- **THEN** the system treats it as eligible for participant-count and final-line checks
