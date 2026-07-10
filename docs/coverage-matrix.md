# Coverage Matrix

This matrix maps the tested behavior to risk, test files, tags, and evidence. It is meant to make review easier during an interview or code walkthrough.

## Current Test Count

| Area | Tests | File |
| --- | ---: | --- |
| Authentication | 8 | `tests/auth.spec.ts` |
| Product listing | 7 | `tests/products.spec.ts` |
| Cart behavior | 7 | `tests/cart.spec.ts` |
| Checkout | 8 | `tests/checkout.spec.ts` |
| Navigation and session behavior | 4 | `tests/navigation-session.spec.ts` |
| Smoke coverage | 3 | `tests/smoke.spec.ts` |
| Total | 37 | `tests/*.spec.ts` |

## Risk-Based Coverage

| Risk | Why It Matters | Coverage | Evidence |
| --- | --- | --- | --- |
| User cannot log in | Blocks every purchase path | Valid login, invalid password, locked user, missing username, missing password | `auth.spec.ts`, `smoke.spec.ts` |
| Error state is sticky | Users can get stuck after a recoverable mistake | Login error recovery test | `auth.spec.ts` |
| Product page does not render correctly | Users cannot evaluate inventory | Product names, prices, and images | `products.spec.ts` |
| Sorting changes product order incorrectly | Can mislead shoppers and hide inventory | A-Z, Z-A, low-high, high-low checks | `products.spec.ts` |
| Cart state is unreliable | Users may buy the wrong item or lose selections | Add, remove, badge count, cart page persistence | `cart.spec.ts`, `smoke.spec.ts` |
| Checkout accepts incomplete data | Bad order data reaches downstream systems | Missing first name, last name, postal code | `checkout.spec.ts` |
| Checkout summary is wrong | Users may confirm the wrong purchase | Overview item validation and finish confirmation | `checkout.spec.ts`, `smoke.spec.ts` |
| Session boundaries are weak | Unauthorized users can reach protected pages | Direct inventory access blocked, logout clears session | `navigation-session.spec.ts` |

## Tags

| Tag | Purpose | Current Use |
| --- | --- | --- |
| `@smoke` | Fast release signal for login, cart, checkout | 3 tests |
| `@regression` | Broader stable workflow checks | 26 tests |
| `@negative` | Validation, access, and rejected-state checks | 8 tests |
| `@auth` | Authentication-specific filtering | Login and logout tests |
| `@cart` | Cart-specific filtering | Add/remove/persistence tests |
| `@checkout` | Checkout-specific filtering | Validation and completion tests |

## Not Covered Yet

| Gap | Reason | Next Step |
| --- | --- | --- |
| API tests | SauceDemo does not expose a public API for this workflow | Put API automation in a separate repo with a real API target |
| SQL/data validation | SauceDemo has no database access | Put SQL validation in a separate data validation repo |
| Accessibility checks | Current slice focused on UI workflow regression first | Add axe checks for login, products, cart, and checkout |
| Cross-browser runs | Chromium is the first stable baseline | Add Firefox and WebKit after CI is consistently green |
| Performance checks | This suite is functional, not load/performance focused | Add lightweight timing assertions or separate Lighthouse-style checks later |
