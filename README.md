# Playwright SDET Regression Suite

**Release-critical e-commerce flows under regression, with the evidence a release manager would actually ask for — reports, traces, screenshots, and a written risk model.**

[![Playwright Regression Suite](https://github.com/JasonTeixeira/playwright-sdet-regression-suite/actions/workflows/playwright.yml/badge.svg)](https://github.com/JasonTeixeira/playwright-sdet-regression-suite/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-1.61-2EAD33?logo=playwright&logoColor=white)
![Tests](https://img.shields.io/badge/tests-37%20passing-brightgreen)

## Why this exists

Most automation portfolios show browser scripts. This one shows the SDET job: deciding what deserves automation, structuring it so it survives change, and producing artifacts that let someone who wasn't in the room trust the result. The target is SauceDemo — deliberately. The point is not to pretend a demo app is production; the point is that the risk model, suite architecture, and evidence discipline are exactly what I would bring to a real release.

## Architecture

```mermaid
flowchart LR
    F[fixtures/<br/>users · products · checkout data] --> S
    S[tests/<br/>37 specs tagged @smoke / @regression] --> P[pages/<br/>Page Objects + HeaderComponent]
    P --> R[Playwright runner<br/>Chromium project]
    R --> T[SauceDemo<br/>target app]
    R --> REP[Reporters<br/>list · HTML · JSON · JUnit]
    REP --> E[evidence/<br/>screenshots · traces · reports · terminal output]
    CI[GitHub Actions<br/>playwright.yml] --> R
    CI --> A[Uploaded artifacts<br/>HTML report + machine-readable results]
```

## What it does

- **37 specs across 6 workflow files** — auth, products, cart, checkout, navigation/session, and a 3-test smoke gate — all passing on the current run.
- **Risk-first scoping**: smoke covers the three questions that gate a release (can a user log in, add to cart, complete checkout); regression adds the negative paths where user-facing defects actually appear.
- **9 failure modes under test**: invalid password, locked-out user, missing username/password, unauthenticated inventory access, missing checkout first name / last name / postal code, and cart state after add/remove.
- **Page Object Model** (`pages/`) with a shared header component, backed by typed fixtures (`fixtures/`) — enough structure to keep specs readable, no speculative framework layer.
- **Four reporters on every run** (list, HTML, JSON, JUnit) plus trace-on-retry, full-page screenshots on failure, and video retention on failure — configured in `playwright.config.ts`.
- **CI on every push/PR**: GitHub Actions installs browsers, runs the suite, and uploads the HTML report, machine-readable results, and test artifacts with 30-day retention.
- **Written engineering docs** (`docs/`): test strategy, coverage matrix, locator strategy, failure analysis, release summary, and an interview walkthrough.

## Quickstart

```bash
npm install
npx playwright install

npm test                # full suite (37 tests)
npm run test:smoke      # 3-test release gate (@smoke)
npm run test:regression # regression coverage (@regression)
npm run test:headed     # watch it run
npm run report          # open the HTML report
npm run typecheck       # tsc --noEmit
```

## Proof / evidence

Every claim above links to an artifact in this repo:

| Artifact | Path |
|---|---|
| Full-suite terminal output (37/37) | [`evidence/terminal-output/full-test-run.txt`](evidence/terminal-output/full-test-run.txt) |
| Smoke-suite terminal output (3/3) | [`evidence/terminal-output/smoke-test-run.txt`](evidence/terminal-output/smoke-test-run.txt) |
| Machine-readable results | [`evidence/reports/playwright-results.json`](evidence/reports/playwright-results.json) · [`playwright-results.xml`](evidence/reports/playwright-results.xml) |
| Checkout-complete screenshot | [`evidence/screenshots/checkout-complete.png`](evidence/screenshots/checkout-complete.png) |
| Full Playwright trace of checkout | [`evidence/traces/checkout-complete-trace.zip`](evidence/traces/checkout-complete-trace.zip) |
| Coverage-to-risk mapping | [`docs/coverage-matrix.md`](docs/coverage-matrix.md) |
| Why the suite is scoped this way | [`docs/test-strategy.md`](docs/test-strategy.md) |
| Investigation notes + timing risks (not hidden) | [`docs/failure-analysis.md`](docs/failure-analysis.md) |
| Architecture and CI flow diagrams | [`docs/visual-map.md`](docs/visual-map.md) |
| How to regenerate every artifact | [`docs/evidence-index.md`](docs/evidence-index.md) |

## Honest limits and next steps

- Single browser project (Chromium) — cross-browser comes after the suite is stable, not before.
- SauceDemo is frontend-only, so API/database validation belongs in a separate repo.
- Planned: accessibility checks on key pages and a cross-run pass/fail summary.

Known gaps are documented in [`docs/coverage-matrix.md`](docs/coverage-matrix.md) and [`docs/failure-analysis.md`](docs/failure-analysis.md) rather than omitted.

---

Built by Jason Teixeira — [agency.sageideas.dev](https://agency.sageideas.dev) · Part of a proof-driven portfolio: every claim links to an artifact.
