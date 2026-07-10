# Interview Walkthrough

## 90-Second Version

I built a Playwright TypeScript regression suite for SauceDemo to show how I approach QA automation. I focused on the release-critical paths: login, products, cart, and checkout. I used Page Objects for repeated actions, fixture files for users and checkout data, and tags for smoke and regression runs. I also documented the test strategy, failure analysis, and release summary so the repo shows how I think about risk, evidence, and maintainability.

## 3-Minute Version

I started with the core user risk. If a user cannot log in, add an item, keep the cart state, or complete checkout, the basic ecommerce flow is broken. I created smoke tests for quick release signal, then added regression and negative tests for login errors, checkout validation, sorting, cart state, and session behavior.

Implementation-wise, I used Playwright with TypeScript. I created Page Objects for login, products, cart, checkout, and the shared header. I used fixtures for credentials, checkout data, and product expectations. I tagged tests so a team could run smoke checks separately from broader regression.

The repo also includes evidence and documentation: a test strategy, failure-analysis notes, a release summary, screenshots, traces, and Playwright reports. The first local run passed 37 out of 37 tests. I kept the framework intentionally small because I wanted the tests to stay readable in review.

## Deep Technical Walkthrough

1. Start in `tests/smoke.spec.ts` to show the fastest release signal.
2. Open `pages/LoginPage.ts` and explain locator strategy.
3. Open `fixtures/users.ts` and explain test data.
4. Open `tests/checkout.spec.ts` and show negative validation coverage.
5. Open `docs/release-summary.md` and explain what the suite proves and does not prove.

## Likely Interview Questions

Q: Why use Page Objects here?
A: I used them where actions repeated across tests. Login, cart, and checkout actions show up in several specs. Page Objects reduce duplication, but I kept assertions close to tests so the intent is still easy to read.

Q: What makes this more than a tutorial?
A: The repo includes test strategy, negative coverage, release-style summary, evidence, and failure-analysis notes. It is built around risk and reviewable proof, not just clicking through a happy path.

Q: What would you improve next?
A: I would add cross-browser coverage, accessibility checks, and a report parser. I would not force API/database checks into this repo because SauceDemo does not expose those surfaces.
