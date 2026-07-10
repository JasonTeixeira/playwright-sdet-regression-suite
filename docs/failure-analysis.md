# Failure Analysis

## Current Investigation Log

This file is where I document failures instead of hiding them. A QA repo looks more real when it shows how failures are investigated and not just the happy path.

## Investigation 1: Locator Scope Risk

Symptom:
A checkout assertion can become brittle if it checks text without scoping to the checkout overview or completion state.

Evidence:
The suite uses `data-test` selectors for form fields, buttons, and page titles. User-visible text is used for final confirmation assertions.

Investigation:
I reviewed where the same product names and labels appear across product, cart, and checkout pages. The same product name can appear in multiple places during the workflow, so assertions should be tied to the current page state.

Decision:
Keep actions on `data-test` selectors and use page URL/title checks before asserting product text.

Prevention:
Page Objects include `expectLoaded` or step-specific methods before workflow assertions.

## Investigation 2: First Live Run

Symptom:
No failing tests in the first full local run, but one cart test took noticeably longer than the others.

Evidence:
`evidence/terminal-output/full-test-run.txt` shows 37 passed tests in 15.3 seconds. Most individual tests finished under 6 seconds, with a few checkout and auth paths running closer to that upper range.

Investigation:
The test still passed, so I did not treat it as a defect. I flagged it as a timing signal to watch because unusually slow tests can become flaky in CI. The current suite runs fully parallel locally, while CI is configured to use fewer workers for stability.

Decision:
Keep watching duration in local and CI runs. If a specific test becomes slow repeatedly, I would isolate it with repeat runs, check whether SauceDemo response time is the cause, and tighten the test to only the assertions needed for that behavior.

Prevention:
Track test duration during future runs and avoid adding broad waits. Prefer Playwright locators and focused assertions over arbitrary timeouts.

## Investigation 3: Trace Capture For Review

Symptom:
The normal passing run did not produce a trace because traces are configured for retry/failure by default.

Evidence:
I ran the checkout smoke path separately with tracing enabled and saved `evidence/traces/checkout-complete-trace.zip`.

Decision:
Keep default trace behavior lean for normal runs, but capture a targeted trace when I need to show or debug a specific flow.
