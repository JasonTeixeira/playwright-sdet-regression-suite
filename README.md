# Playwright SDET Regression Suite

[![Playwright Regression Suite](https://github.com/JasonTeixeira/playwright-sdet-regression-suite/actions/workflows/playwright.yml/badge.svg)](https://github.com/JasonTeixeira/playwright-sdet-regression-suite/actions/workflows/playwright.yml)

This is a Playwright TypeScript regression suite for SauceDemo, a demo ecommerce app.

I built it as a QA Automation / SDET portfolio project around the flows I would treat as release-critical in a small ecommerce release: login, product browsing, cart state, checkout validation, and checkout completion.

The point of this repo is not to pretend SauceDemo is a production system. The point is to show how I structure automation, think about risk, capture evidence, and explain what the tests do and do not prove.

## What This Tests

- Login and logout
- Invalid and locked-out user behavior
- Product list visibility
- Product sorting
- Cart add/remove behavior
- Checkout form validation
- Checkout overview and confirmation
- Basic session/navigation behavior

## Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Playwright HTML reports, screenshots, and traces

## How To Run

Install dependencies:

```bash
npm install
npx playwright install
```

Run the full suite:

```bash
npm test
```

Run smoke coverage:

```bash
npm run test:smoke
```

Run regression coverage:

```bash
npm run test:regression
```

Open the HTML report:

```bash
npm run report
```

## Test Strategy

I started with the flows that would give the fastest release signal:

- Can a standard user log in?
- Can the user add an item to the cart?
- Can the user complete checkout?

After that, I added negative cases for login and checkout validation because those are common places for user-facing defects to show up. The suite uses Page Objects where actions repeat across tests, but it avoids a large framework layer because this project is still small.

## Project Structure

```text
tests/      Playwright specs grouped by workflow
pages/      Page Objects and shared header component
fixtures/   user, product, and checkout data
docs/       case study, strategy, visual maps, coverage, failure analysis, release summary
evidence/   screenshots, traces, reports, terminal output
```

## Review Docs

- `docs/visual-map.md` shows the automation architecture, user journey, test selection model, and CI flow.
- `docs/coverage-matrix.md` maps workflows to risk, test files, tags, and known gaps.
- `docs/evidence-index.md` explains what evidence is saved and how to recreate it.
- `docs/test-strategy.md` explains why the suite is scoped this way.
- `docs/failure-analysis.md` documents investigation notes and timing risks instead of hiding them.
- `docs/interview-walkthrough.md` gives a short spoken walkthrough for interviews.

## Evidence

Evidence is captured under `evidence/` as the suite runs and is reviewed:

- `evidence/screenshots/checkout-complete.png`
- `evidence/terminal-output/full-test-run.txt`
- `evidence/terminal-output/smoke-test-run.txt`
- `evidence/traces/checkout-complete-trace.zip`
- `evidence/reports/playwright-results.json`
- `evidence/reports/playwright-results.xml`
- Playwright HTML report in `playwright-report/`
- test artifacts in `test-results/`

Current local run:

- Full suite: 37 passed / 37 total
- Smoke suite: 3 passed / 3 total
- Browser project: Chromium

## Failure Modes Covered

- invalid password
- locked-out user
- missing username
- missing password
- unauthenticated inventory access
- missing checkout first name
- missing checkout last name
- missing checkout postal code
- cart state after add/remove actions

## CI/CD

The GitHub Actions workflow installs dependencies, installs Playwright browsers, runs the suite, and uploads the Playwright report plus test results as artifacts.

## What I Would Improve Next

- Add cross-browser runs after the Chromium suite is stable.
- Add accessibility checks for key pages.
- Move API and database validation into a separate repo because SauceDemo is frontend-only.
- Add a small dashboard that summarizes pass/fail status across runs.
- Add a CI screenshot after this repo is pushed to GitHub.

## Interview Walkthrough

Short version:

I built a Playwright TypeScript regression suite for a demo ecommerce workflow. I focused on the release-critical paths: login, products, cart, and checkout. I used Page Objects and fixtures to keep the tests readable, added smoke/regression tags, and captured reports/screenshots so the repo shows release evidence instead of just browser scripting.
