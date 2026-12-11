# Spec Delta

## Purpose

Provides consistent quote ordering across Browse Quotes and the NSFW page so users can apply the same sort choices and receive the same ordering semantics on both collections.

## ADDED Requirements

### Requirement: NSFW page exposes Browse Quotes sorting
The system SHALL expose the same sorting options on the NSFW page as it does on Browse Quotes and SHALL apply the selected ordering to the filtered NSFW collection.

#### Scenario: User sorts NSFW quotes
- **WHEN** an authenticated user selects a Browse Quotes sorting option on `/nsfw`
- **THEN** the NSFW quotes are reordered using that option's established semantics

#### Scenario: Sorting combines with active filters
- **WHEN** active participant, year, or keyword filters remain on the NSFW page
- **THEN** the system filters first and applies the selected sort to the filtered result set

#### Scenario: Sorting changes reset pagination
- **WHEN** the sort option changes
- **THEN** the NSFW results reset to the first page
