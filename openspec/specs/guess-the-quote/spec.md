# guess-the-quote Specification

## Purpose

Provides an interactive Guess the Quote challenge that tests whether users can identify the missing participant in a recent conversation containing one or two unique participants.

## Requirements

### Requirement: Eligible recent quote selection
The system SHALL select a random final line only from non-NSFW conversations dated within the most recent 365 days that contain exactly one or two unique individual participants across all of their lines.

#### Scenario: Eligible one-participant conversation
- **WHEN** the page loads and a recent conversation has exactly one unique individual participant across all of its lines
- **THEN** the system may select that conversation's final line and require that participant as the answer

#### Scenario: Eligible two-participant conversation
- **WHEN** the page loads and a recent conversation has exactly two unique individual participants across all of its lines
- **THEN** the system randomly pre-fills one participant and requires the other participant as the answer

#### Scenario: Conversation with more than two participants
- **WHEN** a recent conversation has three or more unique individual participants across all of its lines
- **THEN** the system excludes that conversation from random selection

#### Scenario: Conversation with no identifiable participants
- **WHEN** a recent conversation has no identifiable individual participant names
- **THEN** the system excludes that conversation from random selection

#### Scenario: No eligible quote available
- **WHEN** no recent conversation contains exactly one or two unique individual participants with a final line
- **THEN** the system displays a clear no-game-available state instead of selecting an ineligible or older quote

#### Scenario: Conversation date uses the inclusive boundary
- **WHEN** a conversation date is exactly 365 days before the current date or later
- **THEN** the system treats it as eligible for participant-count and final-line checks

#### Scenario: Conversation marked NSFW
- **WHEN** a conversation is marked NSFW
- **THEN** the system excludes it from Guess the Quote candidate selection

### Requirement: Whole-conversation participant counting
The system SHALL derive unique individual participant names from every line in a conversation and SHALL split combined entries before counting.

#### Scenario: Combined participant entry
- **WHEN** a line stores names joined by `en`, `&`, or commas
- **THEN** the system adds each individual name to the conversation's unique participant set

#### Scenario: Duplicate participant spelling or spacing
- **WHEN** the same individual name appears with different whitespace or capitalization across lines
- **THEN** the system treats those entries as one participant after trimming and normalization

### Requirement: Two-participant pre-filled context
The system SHALL display one participant of a two-person conversation as pre-filled context and SHALL identify the remaining participant as the guessed answer.

#### Scenario: Random pre-filled participant
- **WHEN** an eligible two-participant conversation is selected
- **THEN** the system randomly selects one of the two participant names as pre-filled context

#### Scenario: Guess must be the missing participant
- **WHEN** a participant name is submitted for a two-participant conversation
- **THEN** the system accepts only the participant who was not pre-filled

### Requirement: Participant typeahead guessing
The system SHALL let the user enter the missing participant name in a text input with suggestions sourced from existing participant names.

#### Scenario: Matching participant names
- **WHEN** the user types in the guess input
- **THEN** the system displays matching participant names that contain the entered text

#### Scenario: Guess submission
- **WHEN** the user selects or enters a participant and submits the guess
- **THEN** the system compares the guess with the selected missing participant name

### Requirement: Three-attempt game limit
The system SHALL limit each game to a maximum of three submitted guesses.

#### Scenario: Correct guess within attempts
- **WHEN** the user submits the missing participant name on the first, second, or third attempt
- **THEN** the system ends the game as a win and prevents further guesses

#### Scenario: Incorrect guess with attempts remaining
- **WHEN** the user submits a non-matching name before the third attempt
- **THEN** the system records that attempt and leaves the game open for another guess

#### Scenario: Third incorrect guess
- **WHEN** the user submits a non-matching name as the third attempt
- **THEN** the system ends the game as a loss and prevents further guesses

### Requirement: Correct-answer celebration
The system SHALL present a prominent congratulatory state and confetti after a correct guess.

#### Scenario: Win state
- **WHEN** the user identifies the missing participant within three attempts
- **THEN** the system displays a success message meaning "Proficiat" and shows confetti over the screen

### Requirement: Incorrect-answer outcome
The system SHALL present a playful failure state after all three guesses are incorrect.

#### Scenario: Loss state
- **WHEN** the user exhausts three incorrect guesses
- **THEN** the system shows abundant poop emoji decorations and a message that the user does not know their colleagues

### Requirement: Guess-the-Quote navigation
The system SHALL expose the Guess the Quote page through the application navigation.

#### Scenario: Desktop navigation
- **WHEN** a desktop user uses the sidebar
- **THEN** the Guess the Quote page can be opened from a clearly labeled navigation item

#### Scenario: Mobile navigation
- **WHEN** a mobile user opens the navigation menu
- **THEN** the Guess the Quote page can be opened from a clearly labeled navigation item
