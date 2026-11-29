# Tasks

## 1. Game Data and Selection

- [x] 1.1 Add a Guess the Quote page route and component, then verify the route renders without application errors.
- [x] 1.2 Implement Supabase conversation loading and normalize string or object line data, then verify the page handles both payload shapes.
- [x] 1.3 Count unique individual participants across every line in each conversation, splitting `en`, `&`, and comma-separated entries and deduplicating names, then verify combined and duplicate entries are normalized correctly.
- [x] 1.4 Implement inclusive rolling-365-day filtering and keep only conversations with exactly one or two unique participants and a final line, then verify zero-participant and 3+-participant conversations are excluded.
- [x] 1.5 Implement uniform random final-line selection from eligible conversations once per page mount, then verify no older or ineligible conversation is used as fallback.
- [x] 1.6 For a selected two-person conversation, randomly pre-fill one participant and derive the other as the missing answer, then verify both participant roles are established without additional eligible names.
- [x] 1.7 Add a no-recent-eligible-quote state, then verify it renders when the eligible candidate list is empty.

## 2. Guessing Experience

- [x] 2.1 Add a participant name typeahead for the missing participant, sourced from existing conversations, then verify filtering and suggestion selection work for unique names.
- [x] 2.2 Implement normalized, case-insensitive matching for the missing participant, then verify one-person answers and the remaining participant in a two-person conversation match correctly.
- [x] 2.3 Verify that the randomly pre-filled participant is never accepted as the submitted answer in a two-person conversation.
- [x] 2.4 Implement a maximum of three submitted guesses and terminal win/loss state, then verify guesses 1-3 cannot continue after the game ends.
- [x] 2.5 Prevent duplicate or empty submissions from being counted as attempts, then verify validation feedback is shown instead.

## 3. Celebration and Failure States

- [x] 3.1 Add a win state with a congratulatory message and confetti overlay, then verify both appear on a correct guess.
- [x] 3.2 Add a loss state with abundant poop emoji decorations and the colleagues-knowledge message, then verify both appear after three incorrect guesses.
- [x] 3.3 Ensure celebration visuals are non-interactive and responsive, then verify the page remains usable on desktop and mobile.

## 4. Navigation and Verification

- [x] 4.1 Add the Guess the Quote navigation item to the desktop and mobile menus, then verify both open the correct route.
- [x] 4.2 Add focused tests for whole-conversation participant counting, rolling-365-day eligibility, random pre-fill behavior, missing-participant matching, attempt limits, and terminal states, then run the frontend test suite successfully.
- [x] 4.3 Run lint and production build, then resolve any errors introduced by the feature.
