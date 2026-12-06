# Proposal

## Why

Uitgenodigde Supabase-gebruikers kunnen nu geen wachtwoord instellen via een duidelijke, toepassingspecifieke flow. Een dedicated reset-pagina maakt invite-links veilig en bruikbaar en brengt nieuwe gebruikers rechtstreeks naar de beschermde toepassing.

## What Changes

- Voeg een publieke `/reset-password`-pagina toe voor het instellen of wijzigen van een nieuw wachtwoord.
- Verwerk geldige Supabase invite/recovery-sessies, valideer het nieuwe wachtwoord en verwerk bevestigings- en fouttoestanden.
- Roep `supabase.auth.updateUser({ password })` aan na succesvolle validatie en stuur succesvolle bezoekers door naar `/nsfw`.
- Configureer lokale en hosting Redirect URLs voor `/reset-password`, inclusief Supabase `site_url` en `additional_redirect_urls`.
- Voeg de nieuwe pagina niet toe aan beschermde of publieke navigatie-elementen buiten de auth-flow.

## Capabilities

### New Capabilities

- `password-reset`: Biedt de invite-/reset-wachtwoordflow voor Supabase-gebruikers, inclusief validatie, succes en foutgedrag.

### Modified Capabilities

- `authenticated-page-access`: Bevestigt dat een visitor na succesvolle password update een actieve Supabase-sessie heeft en daarmee `/nsfw` kan openen.

## Impact

- `cqrs-frontend/src/App.tsx`: Registreert de publieke `/reset-password`-route.
- `cqrs-frontend/src/pages/`: Voegt de reset-password-pagina toe.
- `cqrs-frontend/src/util/` of auth-context: Kan reset-validatie en Supabase-update ondersteunen.
- `cqrs-frontend/src/*.test.ts`: Deckt URL/auth-validatie en succes-/foutscenario's.
- `supabase/config.toml`: Voegt Redirect URLs voor lokale en productieomgevingen toe.
- Supabase Dashboard: Vereist dezelfde productiedomeinen als exact toegestane Redirect URLs.
