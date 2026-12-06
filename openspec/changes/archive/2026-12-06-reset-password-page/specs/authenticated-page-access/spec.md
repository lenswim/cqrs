# Spec Delta

## MODIFIED Requirements

### Requirement: Users can sign in and sign out
The system SHALL allow a visitor to authenticate with a Supabase account and SHALL allow an authenticated visitor to end the session.

#### Scenario: Successful sign-in
- **WHEN** a visitor submits valid account credentials
- **THEN** the system creates a Supabase session and makes the NSFW route and navigation available

#### Scenario: Invalid sign-in
- **WHEN** a visitor submits invalid account credentials
- **THEN** the system keeps the visitor signed out and shows a clear authentication error

#### Scenario: Successful sign-out
- **WHEN** an authenticated visitor chooses to sign out
- **THEN** the system ends the Supabase session and removes the NSFW route and navigation access

#### Scenario: Successful password setup
- **WHEN** an invited visitor completes the password-reset flow and Supabase establishes or preserves an authenticated session
- **THEN** the system allows immediate navigation to `/nsfw`
