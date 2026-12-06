# Proposal

## Why

De CQRS-app heeft Supabase al als backend en bevat Supabase-gebruikers, maar nog geen frontend-sessiemanagement of toegangscontrole op pagina's. Een aparte `NSFW`-pagina moet daarom een eerste, expliciet beschermde pagina worden die alleen beschikbaar is voor geauthenticeerde gebruikers.

## What Changes

- Voeg een nieuwe route `/nsfw` toe voor de pagina `NSFW`.
- Voeg Supabase-authenticatie aan de frontend toe, inclusief herkenning van een actieve sessie en verwerking van login en logout.
- Bescherm `/nsfw` aan de route zelf: onbevoegde bezoekers mogen de pagina niet zien en worden naar een neutrale locatie geleid.
- Toon de navigatie naar `NSFW` uitsluitend wanneer er een geldige ingelogde Supabase-sessie bestaat, zowel in desktop- als mobiele navigatie.
- Voeg een eenvoudige login- en logoutinterface toe met e-mail en wachtwoord, gebaseerd op het bestaande Supabase-project.

## Capabilities

### New Capabilities
- `authenticated-page-access`: Beschermde paginaweergave, Supabase-sessieherkenning en voorwaardelijke navigatie voor ingelogde gebruikers.

### Modified Capabilities

Geen bestaande spec wijzigt; deze change introduceert een nieuwe grens voor toegangscontrole.

## Impact

- Frontend routing in `cqrs-frontend/src/App.tsx`.
- Nieuwe auth-context/hook voor Supabase-sessiebeheer.
- Navigatiecomponenten in `cqrs-frontend/src/components/layout/Sidebar.tsx` en `MobileMenu.tsx`.
- Nieuwe pagina voor `/nsfw`.
- Bestaande Supabase-client in `cqrs-frontend/src/util/supabase.ts`.
- Omgevingsconfiguratie voor de Supabase-URL en publishable key blijft ongewijzigd.
- Geen Supabase-backendwijzigingen of wijziging van bestaande gebruikers worden voorzien.
