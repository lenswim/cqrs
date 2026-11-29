# Design

## Context

The frontend is a React 19 and Chakra UI application backed by Supabase. Conversation data includes `conversationDate` and `lines`, and existing utilities can normalize and split participant names. Eligibility must be calculated from every line in a conversation, not only from the final line that will be displayed.

## Goals / Non-Goals

**Goals:**

- Add one new page with a three-attempt guessing game.
- Consider unique individual participants across the complete conversation.
- Include only conversations with exactly one or two unique participants.
- Pre-fill one randomly selected participant for a two-person conversation and ask for the other.
- Reuse existing participant-name normalization and combined-name splitting behavior.
- Keep the game self-contained in the frontend and avoid database writes.
- Support desktop and mobile navigation consistently.

**Non-Goals:**

- Including conversations with no identifiable participants or more than two unique participants.
- Letting either participant be an independent correct answer in a two-person conversation.
- Persisting scores or guessing history.
- A server-side or scheduled daily quote.
- Modifying conversation data or adding backend APIs.
- Introducing accounts, leaderboards, or sharing features.

## Decisions

- **Load conversations through the existing Supabase-backed frontend pattern.** The page will fetch normalized conversation rows or reuse a conversation hook if it is compatible without coupling the game to list-filter state.
- **Use `conversationDate` for recent-date eligibility.** The page will calculate an inclusive lower bound by subtracting 365 calendar days from the current date. It will exclude conversations without an eligible final line.
- **Count unique individual participants across every line.** For each conversation, every `participant.name` value will be split by the existing separators (`en`, `&`, and commas), trimmed, normalized, and deduplicated. Combined entries therefore contribute one or more individual names to the conversation participant set.
- **Require exactly one or two unique participants.** A conversation is eligible only when its complete participant set has size one or two. A conversation with no participants or three or more is excluded.
- **Select a quote as the conversation's final line.** Eligible conversations are flattened to candidate final lines, then one candidate is selected uniformly at random once per page mount.
- **Choose the answer and pre-filled participant separately.** One-person conversations have one answer and no separate known participant. Two-person conversations choose one participant randomly as pre-filled and treat the other participant as the only correct guess.
- **Match names case-insensitively after trimming.** Existing `normalizeParticipantName`, `participantNameMatches`, and `splitParticipantNames` utilities provide consistent behavior.
- **Build a local typeahead list from all known participants.** The input filters unique normalized names and renders selectable suggestions. Free-form submission remains allowed and consumes an attempt when it does not match.
- **Track attempts in page state.** The UI will allow submission only while active and fewer than three guesses have been recorded. A correct or third-incorrect guess immediately ends the game.
- **Render celebrations with frontend CSS and DOM elements.** Confetti and poop emoji visuals will be generated locally without a new animation dependency.

## Risks / Trade-offs

- [Combined participant entries] → Split all participant names across all lines and deduplicate case-insensitively before eligibility checks.
- [Timezone differences around the 365-day boundary] → Parse and compare conversation dates consistently in the browser as calendar dates.
- [No eligible recent conversations] → Show an explicit unavailable state and do not fall back to older or multi-participant conversations.
- [Repeated page visits create different quotes] → This is intentional; the design does not define a deterministic daily quote.
- [The pre-filled participant could make the game too easy or arbitrary] → It is selected randomly from the two participants and is clearly presented as the known participant.

## Migration Plan

No migration is required. Deployment consists of adding the frontend route, navigation entries, page component, and local game state. Rollback requires no data cleanup.
