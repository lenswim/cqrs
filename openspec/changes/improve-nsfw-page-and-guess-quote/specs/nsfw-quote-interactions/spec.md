# Spec Delta

## Purpose

Makes the authenticated NSFW quote collection support the same filtering and liking interactions as Browse Quotes while continuing to show only NSFW conversations.

## ADDED Requirements

### Requirement: NSFW quotes support shared filters
The system SHALL provide participant, year, and keyword filtering on the NSFW page using the same matching and validation behavior as Browse Quotes.

#### Scenario: Participant or year filter is applied
- **WHEN** an authenticated user selects an NSFW participant or year filter
- **THEN** the page includes only matching NSFW conversations and preserves the existing filter-state behavior

#### Scenario: Keyword filter is applied
- **WHEN** the NSFW keyword field contains at least three characters
- **THEN** the page narrows the NSFW collection using case-insensitive conversation text and participant-name matching

#### Scenario: Filters are combined
- **WHEN** two or more NSFW filters are active
- **THEN** a conversation is shown only if it satisfies every active filter

### Requirement: NSFW quotes support liking
The system SHALL let an authenticated user like or unlike an NSFW conversation and SHALL persist the updated like count using the same interaction semantics as Browse Quotes.

#### Scenario: User likes an NSFW quote
- **WHEN** the user toggles like on an NSFW conversation
- **THEN** the page immediately reflects the liked state and updated count

#### Scenario: User unlikes an NSFW quote
- **WHEN** the user toggles an already-liked NSFW conversation
- **THEN** the page immediately removes the liked state and decrements the count without going below zero

#### Scenario: Like persistence fails
- **WHEN** persistence of an NSFW like or unlike fails
- **THEN** the UI restores the previous liked state and count
