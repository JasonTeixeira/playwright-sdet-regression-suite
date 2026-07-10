# Case Study: Playwright SDET Regression Suite

## Problem

SauceDemo has a small ecommerce workflow where the main user path depends on login, product browsing, cart state, and checkout completion. If any of those pieces fail, the user cannot complete the basic purchase flow.

I treated the app like a small release candidate and built regression coverage around that risk.

## Business Or User Risk

The highest-risk behavior is not a single button. It is the chain:

login -> choose product -> cart -> checkout -> confirmation

If login fails, the user cannot start. If cart state fails, the order is wrong. If checkout validation fails, the user gets stuck or bad data gets accepted.

## Scope

In scope:

- authentication
- negative login behavior
- product listing
- sorting
- cart add/remove state
- checkout validation
- checkout completion
- simple session/navigation behavior

Out of scope:

- real payments
- real user accounts
- backend API validation
- database validation
- email notifications
- production monitoring

Those are intentionally out of scope because SauceDemo is a frontend demo app. API and data validation belong in the next portfolio repo.

## What I Automated

I built Playwright tests with TypeScript, grouped by workflow:

- `auth.spec.ts`
- `products.spec.ts`
- `cart.spec.ts`
- `checkout.spec.ts`
- `navigation-session.spec.ts`
- `smoke.spec.ts`

I used Page Objects for repeated actions and fixtures for users, checkout data, and product expectations.

## Evidence Produced

The suite produces:

- terminal test output
- Playwright HTML report
- screenshot evidence from checkout completion
- trace and failure artifacts when a retry or failure occurs
- release-style summary in `docs/release-summary.md`

First local result:

- 37 tests passed
- 3 smoke tests passed
- checkout completion screenshot captured
- checkout trace captured separately for review

## Tradeoffs

I kept the framework small. For a repo this size, too much abstraction would make the tests harder to review. Page Objects are used where they reduce repetition, but assertions stay close to the tests so the intent is visible.

## What I Would Improve Next

- Add cross-browser coverage.
- Add accessibility checks.
- Add a small report parser.
- Connect this suite to API/data validation in the next repo.
- Push to GitHub and capture the first CI artifact once the repo is published.
