# Design

## Context

Zie `proposal.md` voor motivatie. De frontend gebruikt React Router, Chakra UI en een gedeelde Supabase-client in `cqrs-frontend/src/util/supabase.ts`, maar heeft momenteel geen auth-statecontext, protected-route wrapper of login/logout UI. Desktop- en mobiele navigatie worden apart samengesteld, waardoor beide expliciet uit dezelfde auth-state moeten worden gestuurd.

## Goals / Non-Goals

**Goals:**
- Maak de actieve Supabase-sessie beschikbaar aan de volledige React-app.
- Bescherm `/nsfw` bij zowel directe navigatie als tijdens sessie-expiratie.
- Verberg de NSFW-navigatie in desktop- en mobiele navigatie zonder een geldige sessie.
- Bied een eenvoudige e-mail/wachtwoord-login en logout via Supabase Auth.

**Non-Goals:**
- Geen adminrollen, accountaanmelding, wachtwoordreset, magic links of invitatiebeheer.
- Geen specifieke inhoudscomponent voor NSFW buiten een eerste lege/placeholderpagina.
- Geen beveiliging of datafiltering in bestaande Supabase-tabellen, tenzij afzonderlijk geëvalueerd.

## Decisions

- **Gebruik één React AuthContext boven de router.**
  De context levert de laadstatus, de huidige Supabase-user/sessie en login/logout-acties. Dit voorkomt dat sidebar, mobiel menu en route guard elk hun eigen sessiestatus verwerven.

- **Initialiseer en luister aan Supabase via `getSession()` en `onAuthStateChange()`.**
  Bij appstart wordt de bestaande sessie opgehaald. Daarna verwerkt de listener login, logout en tokenwijzigingen. Dit houdt alle UI-componenten synchroon met Supabase zonder aparte tokenopslag.

- **Implementeer een generieke protected-route component.**
  De wrapper toont niets of een neutrale laadweergave zolang de sessie wordt bepaald, rendert de child-route alleen bij een sessie en redirect niet-ingelogde bezoekers naar `/`. De check vindt in de frontend plaats voor UX; gevoelige data moet via Supabase RLS/servercontrole worden afgeschermd.

- **Gebruik een compacte loginzone in de layout.**
  Niet-ingelogde bezoekers krijgen een duidelijk loginformulier met e-mail en wachtwoord. Dit kan als aparte authpagina of headercontrole worden toegepast, zonder een nieuwe route te forceren. De NSFW-route zelf blijft protected en redirect naar `/` wanneer geen sessie bestaat.

- **De `NSFW`-link wordt door beide navigaties gefilterd.**
  Alleen wanneer authcontext bevestigt dat er een actieve sessie is, wordt het item aan desktop- en mobiele menu toegevoegd.

- **Alternatieven overwogen:**
  - Alleen een route-guard: voldoet aan directe routebescherming maar niet aan centrale sessiestatus en zichtbaarheidsvereisten.
  - Directe `supabase.auth`-calls per component: sneller te implementeren, maar veroorzaakt duplicatie en kan UI- en sessiestatus uit elkaar laten lopen.

## Risks / Trade-offs

- **Frontend-routebescherming is geen autorisatiegrens.** → Alle NSFW-data moet apart via Supabase RLS of een beveiligde edge function worden beschermd.
- **Supabase kan sessiestatus tijdelijk niet beschikbaar hebben.** → Tijdens `getSession()` wordt geen NSFW-link getoond en wordt een neutrale laadstatus gebruikt om een geflitste beschermde pagina te voorkomen.
- **Loginfouten kunnen te veel detail blootgeven.** → Toon een algemene bruikbare foutmelding en behoud technische details voor console/logging.
- **De pagina zelf heeft nog geen NSFW-inhoudspec.** → De change levert een beschermde route en placeholdercontent; specifieke pagina-inhoud vereist een aparte change.

## Migration Plan

1. Voeg auth-statecontext en Supabase Auth-listener toe.
2. Voeg login-/logoutcomponenten toe aan de bestaande layout.
3. Voeg een protected-route wrapper en `/nsfw`-route toe.
4. Filter NSFW in desktop- en mobiele navigatie op auth-state.
5. Valideer directe navigatie, login, logout en verloopt gedrag met tests.

**Rollback:** Verwijder de `/nsfw`-route en het navigatie-item en laat de authcontext uit; bestaande publieke routes blijven onveranderd. De bestaande Supabase-gebruikers en `util/supabase.ts`-configuratie hoeven niet te worden gemigreerd.
