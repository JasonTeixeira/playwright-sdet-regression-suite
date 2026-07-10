# Test Strategy

## Goal

Use Playwright to create release-style evidence for a demo ecommerce workflow.

The suite is designed around risk, not page count. The highest-value checks are the ones that prove a user can move through the core workflow and that obvious negative paths are handled.

## Smoke Scope

Smoke tests answer:

- Can a valid user log in?
- Can a user add an item to the cart?
- Can a user complete checkout?

These tests are meant to run first because they give quick signal about whether the app is usable.

## Regression Scope

Regression tests cover:

- authentication
- product list behavior
- sorting
- cart add/remove state
- checkout form validation
- checkout confirmation
- session/navigation behavior

## Negative Coverage

Negative tests include:

- invalid password
- locked-out user
- missing username
- missing password
- unauthenticated inventory access
- missing checkout first name
- missing checkout last name
- missing checkout postal code

## What This Suite Does Not Prove

This suite does not prove backend data integrity, payment behavior, API reliability, or production performance. SauceDemo does not expose those surfaces. I would cover API and SQL validation in a separate repo.

## Why The Structure Is Simple

I used Page Objects for repeated page behavior, fixtures for stable test data, and tags for smoke/regression grouping. I did not add a heavy custom framework because the repo should stay readable in an interview.
