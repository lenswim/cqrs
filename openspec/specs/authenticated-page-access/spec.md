# authenticated-page-access Specification

## Purpose

Biedt een expliciet beschermde paginatoegang op basis van een geldige Supabase-sessie en voorkomt dat niet-ingelogde gebruikers de NSFW-pagina of de bijbehorende navigatie zien.

## Requirements

### Requirement: Authenticated users can access the NSFW page
The system SHALL allow a visitor with an active Supabase-authenticated session to open the `/nsfw` route and view only NSFW conversations.

#### Scenario: Active session opens NSFW page
- **WHEN** an authenticated visitor navigates to `/nsfw`
- **THEN** the system renders the NSFW page with conversations marked NSFW only

#### Scenario: NSFW page has no matching conversations
- **WHEN** an authenticated visitor opens `/nsfw` and no conversation is marked NSFW
- **THEN** the system renders an empty state rather than non-NSFW conversations

### Requirement: Unauthenticated visitors cannot access the NSFW page
The system SHALL prevent a visitor without an active Supabase-authenticated session from viewing `/nsfw`.

#### Scenario: Direct visit without a session
- **WHEN** an unauthenticated visitor directly opens `/nsfw`
- **THEN** the system does not render the NSFW page and redirects the visitor to a public route

#### Scenario: Session expires while viewing
- **WHEN** the active session becomes unavailable while `/nsfw` is open
- **THEN** the system removes protected access and redirects the visitor to a public route

### Requirement: NSFW navigation is hidden for unauthenticated visitors
The system SHALL show a link to the NSFW page only when an active Supabase-authenticated session exists.

#### Scenario: Signed-in visitor sees navigation
- **WHEN** an authenticated visitor views either the desktop or mobile navigation
- **THEN** the navigation contains the NSFW link

#### Scenario: Signed-out visitor does not see navigation
- **WHEN** a visitor without an active session views either the desktop or mobile navigation
- **THEN** the navigation does not contain the NSFW link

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
