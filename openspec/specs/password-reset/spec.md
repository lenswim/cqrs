# password-reset Specification

## Purpose

Biedt een veilige, gebruiksvriendelijke flow waarmee uitgenodigde Supabase-gebruikers een nieuw wachtwoord instellen na het volgen van hun invite-link.

## Requirements

### Requirement: Reset password page handles Supabase invite callbacks
The system SHALL present the password-reset page only through the `/reset-password` route and SHALL process an invite or recovery callback as an authenticated password setup session.

#### Scenario: Visitor opens a valid invite link
- **WHEN** an invited visitor follows a Supabase invite link that redirects to `/reset-password`
- **THEN** the system establishes the callback session and shows fields for a new password and confirmation

#### Scenario: Visitor opens the page without a valid callback
- **WHEN** a visitor opens `/reset-password` without a usable Supabase invite or recovery session
- **THEN** the system shows a clear error and does not attempt to update a password

### Requirement: Reset form validates password input
The system SHALL require a password of at least 6 characters and SHALL require the confirmation to exactly match the password before updating the Supabase account.

#### Scenario: Password fields are valid
- **WHEN** the visitor enters matching passwords of at least 6 characters
- **THEN** the system enables or accepts password submission and calls Supabase once

#### Scenario: Password fields are invalid
- **WHEN** the password is shorter than 6 characters or differs from the confirmation
- **THEN** the system shows an inline validation message and does not call Supabase

### Requirement: Successful password update redirects to NSFW
The system SHALL update the authenticated user's password with `supabase.auth.updateUser({ password })` and SHALL navigate to `/nsfw` after Supabase confirms success.

#### Scenario: Password update succeeds
- **WHEN** Supabase returns no error from `updateUser({ password })`
- **THEN** the system replaces the reset route and redirects the visitor to `/nsfw`

#### Scenario: Password update fails
- **WHEN** Supabase returns an error from `updateUser({ password })`
- **THEN** the system keeps the visitor on `/reset-password` and shows a clear account-update error

### Requirement: Supabase redirect configuration permits reset callbacks
The system SHALL configure both local development and deployed application origins as exact Supabase redirect URLs that resolve to `/reset-password`.

#### Scenario: Local invite callback
- **WHEN** a Supabase invite is generated for local development
- **THEN** the callback is allowed to redirect to the local `/reset-password` URL

#### Scenario: Hosted invite callback
- **WHEN** a Supabase invite is generated for the deployed frontend
- **THEN** the callback is allowed to redirect to the hosted `/reset-password` URL
