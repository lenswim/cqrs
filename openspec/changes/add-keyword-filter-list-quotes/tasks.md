# Tasks

## 1. Keyword filter logic

- [x] 1.1 Add keyword state and a keyword setter to `useConversationList`, with clear behavior that preserves existing participant and year filters; verify keyword state updates and clearing through focused hook or utility tests.
- [x] 1.2 Implement trimmed, case-insensitive matching against `line.text` and `line.participants[].name` only after a keyword reaches 3 trimmed characters; verify unit tests cover threshold, capitalization, text matches, participant matches, and no-match behavior.
- [x] 1.3 Combine the keyword constraint with participant and year constraints using AND semantics; verify tests cover combined filtering and clearing one filter while retaining others.

## 2. List Quotes UI

- [x] 2.1 Add a clearly labeled keyword input to the List Quotes filter sidebar using existing Chakra theme and spacing patterns; verify the control renders and accepts input through a focused test or a successful frontend build.
- [x] 2.2 Show the minimum-length validation message for 1–2 trimmed characters and remove it for 3+ characters or cleared input; verify the UI behavior in focused tests or browser validation.
- [x] 2.3 Include valid keyword state in active-filter detection and the existing Clear Filters action; verify clearing removes the keyword while leaving the participant/year controls and results in a consistent state.
- [x] 2.4 Reset pagination to page 1 whenever keyword, participant, or year filter state changes; verify the effect is covered by tests or observable browser behavior.

## 3. Verification

- [x] 3.1 Run the frontend test suite and confirm it passes, including new keyword-filter coverage.
- [x] 3.2 Run the frontend build and lint checks and confirm no TypeScript, ESLint, or bundle errors are introduced.
