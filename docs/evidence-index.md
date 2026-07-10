# Evidence Index

This repo keeps a small amount of evidence in version control so a reviewer can inspect the project without running it first. Generated folders such as `playwright-report/` and `test-results/` stay ignored because they can be recreated.

## Local Evidence

| Artifact | Purpose |
| --- | --- |
| `evidence/terminal-output/full-test-run.txt` | Full local suite output |
| `evidence/terminal-output/smoke-test-run.txt` | Smoke command output |
| `evidence/terminal-output/checkout-trace-run.txt` | Targeted trace capture command output |
| `evidence/screenshots/checkout-complete.png` | Visual proof of completed checkout path |
| `evidence/traces/checkout-complete-trace.zip` | Playwright trace for the completed checkout smoke path |
| `evidence/reports/playwright-results.json` | Machine-readable Playwright report |
| `evidence/reports/playwright-results.xml` | JUnit-style report for CI tools |

## Current Local Result

```text
37 passed (15.3s)
```

Source: `evidence/terminal-output/full-test-run.txt`

## How To Recreate Evidence

```bash
npm ci
npx playwright install
npm test
npm run test:smoke
npx playwright test tests/smoke.spec.ts --grep "@checkout" --trace on
```

After a run, open the HTML report locally:

```bash
npm run report
```

## CI Evidence After Publishing

Once this repository is on GitHub, the Actions tab should show:

- the full Playwright suite running on push and pull request
- uploaded `playwright-report` artifact
- uploaded `test-results` artifact

The CI run is the public proof point. The local evidence is useful for review, but the GitHub Actions run is what I would point an interviewer to first.
