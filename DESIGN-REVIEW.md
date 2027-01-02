# JEE Tracker Design Lab — 10 review rounds

Branch: `design-lab/10-round-interface`

This is a structured two-role review performed in this session. Builder and Critic are simulated roles, not two independent background agents. Scores are heuristic design scores, not user-test results.

| Round | Builder change / focus | Critic finding | Score |
|---:|---|---|---:|
| 1 | Establish dark navy and emerald visual system | Strong identity; contrast and hierarchy need polish | 68 |
| 2 | Improve dashboard card hierarchy | Good scan path; sample values must be clearly labelled | 72 |
| 3 | Clarify desktop/mobile navigation | Mobile bottom bar is clear; calendar is absent from it | 76 |
| 4 | Refine syllabus cards and subject controls | Subject switch works in concept; search/filter need better behaviour | 79 |
| 5 | Separate statistics into focused tabs | Good information architecture; avoid fake live-looking data | 82 |
| 6 | Give streaks a distinct achievement treatment | Milestones are visible without overwhelming the dashboard | 84 |
| 7 | Simplify focus view | Timer has visual focus; controls remain illustrative only | 86 |
| 8 | Group settings into clear cards | Easier to scan; controls are not wired to app settings | 87 |
| 9 | Review responsiveness, focus states and consistency | Small-screen spacing and keyboard focus improved | 89 |
| 10 | Final polish and interaction pass | Cleaner surfaces, deterministic heatmap, month navigation and syllabus search | 91 |

## Final heuristic score: 91/100

- Visual appeal: 19/20
- Navigation: 18/20
- Mobile responsiveness: 18/20
- Readability and hierarchy: 18/20
- Consistency: 18/20

## Implemented in this pass

- Refined card surfaces, spacing, focus and hover states.
- Improved narrow-phone layout.
- Made the activity heatmap deterministic instead of random on each reload.
- Added working previous/next month navigation and correct weekday alignment.
- Added syllabus chapter text search.
- Added accessible pressed-state attributes to subject and statistics tabs.

## Still intentionally prototype-only

- Study values and progress are illustrative.
- Timer controls, reminder settings, backup controls and actual study data are not connected.
- Calendar date selection only highlights a day; it does not show actual sessions.
- The syllabus uses sample chapters, not the full saved syllabus.

Do not merge this branch into the production branch until the prototype has been reviewed on a phone and the real app data/behaviour integration is planned.
