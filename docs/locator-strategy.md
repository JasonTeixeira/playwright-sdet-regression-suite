# Locator Strategy

## Preferred Locators

For SauceDemo, I prefer `data-test` selectors because they are stable and intentionally exposed for testing.

Examples:

- `[data-test="username"]`
- `[data-test="password"]`
- `[data-test="login-button"]`
- `[data-test="shopping-cart-link"]`

## Why This Matters

Stable locators reduce false failures. A brittle selector can make a test fail even when the user-facing behavior still works.

## When Text Locators Are Acceptable

Text checks are useful for assertions because the user sees text. For example, checking that the checkout confirmation says `Thank you for your order!` is a user-facing assertion, not an implementation detail.

## Locator Mistake To Avoid

Avoid targeting a broad class or a piece of text that appears in several places. If the same text appears twice, scope the locator to the section being tested or use a test-specific attribute.

## Current Choice

This suite uses `data-test` selectors for actions and user-visible text for final assertions.
