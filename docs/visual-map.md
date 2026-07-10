# Visual Map

This page shows how the suite is organized and how the main release paths move through the app.

## Automation Architecture

```mermaid
flowchart LR
  Dev[Developer or CI run] --> Runner[Playwright test runner]
  Runner --> Specs[Workflow specs]
  Specs --> Pages[Page Objects]
  Specs --> Fixtures[Test data fixtures]
  Pages --> App[SauceDemo UI]
  Fixtures --> App
  Runner --> Reports[HTML, JSON, JUnit reports]
  Runner --> Evidence[Screenshots and traces]

  subgraph Specs[Workflow specs]
    Auth[auth.spec.ts]
    Products[products.spec.ts]
    Cart[cart.spec.ts]
    Checkout[checkout.spec.ts]
    Nav[navigation-session.spec.ts]
    Smoke[smoke.spec.ts]
  end

  subgraph Pages[Page Objects]
    Login[LoginPage]
    ProductPage[ProductsPage]
    CartPage[CartPage]
    CheckoutPage[CheckoutPage]
    Header[HeaderComponent]
  end
```

## Main User Journey

```mermaid
flowchart TD
  Start[Open SauceDemo] --> Login[Log in as standard user]
  Login --> Products[Review product listing]
  Products --> Sort[Sort and inspect products]
  Products --> Add[Add item to cart]
  Add --> Cart[Review cart]
  Cart --> Checkout[Enter checkout information]
  Checkout --> Overview[Review checkout overview]
  Overview --> Complete[Finish checkout]
  Complete --> Home[Return to products]

  Login --> LoginErrors[Invalid, locked, missing credential cases]
  Checkout --> CheckoutErrors[Missing first name, last name, postal code cases]
```

## Test Selection Model

```mermaid
flowchart LR
  Full[npm test: 37 tests] --> Smoke[npm run test:smoke: 3 tests]
  Full --> Regression[npm run test:regression: 26 tests]
  Full --> Negative[Negative paths: 8 tests]

  Smoke --> ReleaseSignal[Fast release signal]
  Regression --> WorkflowCoverage[Workflow regression coverage]
  Negative --> Guardrails[Validation and access guardrails]
```

## CI Evidence Flow

```mermaid
sequenceDiagram
  participant Push as Push / Pull Request
  participant GH as GitHub Actions
  participant Node as Node 20
  participant PW as Playwright
  participant Artifacts as Artifacts

  Push->>GH: Trigger workflow
  GH->>Node: Install dependencies with npm ci
  Node->>PW: Install browsers with dependencies
  PW->>PW: Run full Chromium suite
  PW->>Artifacts: Upload HTML report
  PW->>Artifacts: Upload test-results
```

## Why The Suite Is Kept Small

The repo is intentionally narrow. It covers a realistic UI regression slice instead of pretending to test a full ecommerce platform. SauceDemo does not expose a real backend, database, logs, or payment service, so the scope stays honest: UI behavior, workflow state, negative validation, and release evidence.
