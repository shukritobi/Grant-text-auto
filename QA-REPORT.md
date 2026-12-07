# Grand Text Auto 2.0 — Decision and QA report

## Coverage
- 200 individually authored encounters, eight categories, 25 in each.
- 2,824 encounter branch executions: every available choice sequence, with forced favorable and unfavorable random outcomes. Includes three-stage Bigfoot and loyalty confrontation routes.
- 120 mission choice executions: all 60 choices, tested under favorable and unfavorable random draws.
- 1,500 complete campaign playthroughs with nine different policies and seeded random choices; 30,000 decisions.
- 90,000 ending-classifier checks over diverse generated final states. All 14 ending families reached by the classifier.
- 18 investment maturity checks: nine assets under successful and unsuccessful outcomes.
- Persistent mission result pop-up restored after reload: PASS.
- Detected errors: 0.

## Outcome distribution from full campaigns
These frequencies reflect test policies, not actual player probabilities.

| Ending | Completed runs |
|---|---:|
| Crown of Ash | 357 |
| Two Against the World | 305 |
| The Witness | 264 |
| The Vanishing File | 172 |
| Separate Roads | 109 |
| Borrowed Freedom | 88 |
| County Monarchs | 86 |
| Daylight | 53 |
| Last Headlines | 29 |
| The Puppet Crown | 14 |
| A Quiet Fortune | 13 |
| The Lonely Throne | 8 |
| The Double Agent | 2 |

## Ending rule coverage
These counts reflect generated final states, not full campaign reachability.

| Ending | State matrix hits | Main condition |
|---|---:|---|
| Separate Roads | 6750 | Leave: bond below 35 |
| The Witness | 14405 | Truth: at least 9 evidence |
| The Puppet Crown | 2570 | Power: syndicate, betrayal, rep below 55 |
| The Double Agent | 5422 | Truth: 14 evidence and a deal |
| Crown of Ash | 24459 | Power: insufficient leverage |
| Borrowed Freedom | 6517 | Leave: otherwise |
| The Vanishing File | 9159 | Truth: insufficient evidence |
| Last Headlines | 3112 | Leave: high heat and violence |
| The Lonely Throne | 1017 | Power: $320k, rep 45, equipment, low bond |
| A Quiet Fortune | 2093 | Leave: $260k, strong bond, low heat |
| Two Against the World | 6869 | Leave: bond at least 65 |
| Daylight | 1014 | Truth: 20 evidence, ally, bond 55, no deal |
| The Second Betrayal | 4659 | Leave: rumor and bond below 45 |
| County Monarchs | 1954 | Power: $320k, rep 45, equipment, bond 35 |

## Balance changes
- Heist chance capped at 87%; late-game pressure, heat and injury reduce odds. Specialist skills matter with diminishing returns.
- Failed scores recover only 8–24% of potential payout, add heat, may injure the player, and can undermine trust/evidence.
- Daily upkeep, police checkpoints, reduced repeat-job rewards and reduced repetitive relationship gains limit easy grinding.
- Nine investments with lock-up periods, uncertain returns, and four intentionally suspicious high-loss offers. Due diligence awards skill only once per offer.
- Encounter choices affect cash, XP, skill, health, heat, trust, evidence and flags. Some flags produce callbacks in later missions and alter ending eligibility.

## Limits
The tests executed the shipped JavaScript with a lightweight mocked DOM and storage. Browser audio volume, visual rendering, actual browser interaction and public GitHub Pages deployment were not verified by these checks. All individual branch paths were covered as above, but all combinations of 20 missions, 200 encounters, stochastic results, free roam and investments cannot be exhaustively enumerated. The classifier state matrix is not proof that every ending has been reached in a full natural campaign.

## Targeted rare-ending run
An additional full campaign, starting from a normal new game with seed 510, encountered Number on a Napkin through travel, selected the betrayal route, then completed the 20 main missions and chose to leave. It reached **The Second Betrayal**. Combined with the 13 endings reached in the 1,500 mixed-policy full campaigns, all 14 ending families have now been reached in actual game logic. Total complete campaigns: 1,501; total main mission decisions: 30,020. Minor final polish: the initial investment enquiry no longer checks available cash before a stake is requested, and the betrayal aftermath clarifies that future trust is not predetermined.
