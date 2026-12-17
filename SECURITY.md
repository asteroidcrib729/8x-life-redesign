# Security Policy

This security policy applies to the `asteroidcrib729/8x-life-redesign` repository, its application source code, GitHub Actions workflows, and the live deployment at `https://8x-life-faraz.vercel.app`.

## Supported Versions

This repository follows a single continuous release line rather than versioned software packages:

| Branch / Target                                           | Status      | Scope                                                                        |
| :-------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------- |
| `main` (`https://8x-life-faraz.vercel.app`)               | Supported   | Active production deployment receiving security fixes and dependency updates |
| Historical commits, archived branches, and external forks | Unsupported | Not actively maintained                                                      |

## Reporting a Vulnerability

Please do not open public GitHub issues, pull requests, or discussions for suspected security vulnerabilities.

### Preferred Channel: GitHub Private Vulnerability Reporting

Submit a private report directly through GitHub:

- Open a private advisory at `https://github.com/asteroidcrib729/8x-life-redesign/security/advisories/new` (under the **Security** tab -> **Advisories** -> **Report a vulnerability**).

### Alternative Channel: Direct Email

If you cannot use GitHub Private Vulnerability Reporting, email `farazhussain5000@gmail.com` with the subject `Security vulnerability report (8x-life-redesign)`.

### What to Include

To help reproduce and assess the issue quickly, please include:

- The affected route, component, dependency, or workflow file.
- Step-by-step reproduction steps or a minimal proof of concept.
- The expected security impact without including third-party personal data or real credentials.

## Scope and Exclusions

### In Scope

- Application and API routes under `src/` (including `/api/health`, `/api/signals`, and `src/lib/prisma.ts`).
- Database validation, Prisma schema/query logic (`prisma/schema.prisma`), and input validation boundaries.
- Dependency vulnerabilities or exposed secrets in source files, `.env.example`, or `.github/workflows/`.

### Out of Scope

- Publicly intended interactive submissions on `/api/signals` when behaving within defined validation and read limits.
- Access controls on team-scoped Vercel preview URLs (`https://8x-life-faraz.vercel.app` is the intended anonymous public production URL).
- Volumetric denial-of-service testing, automated scanner noise without a reproducible exploit, or non-security UI/content feedback.

## Response and Disclosure Expectations

- This project is maintained individually and does not offer a paid bug bounty program.
- Reports are reviewed on a best-effort basis, acknowledged as soon as practical, and verified against all repository quality and security gates before deploying to `main`.
- Please act in good faith: prefer testing locally with `.env.example` and a disposable local database rather than running destructive tests against production, and allow reasonable time for remediation before public disclosure.

## Automated Repository Security Controls

This repository maintains defense-in-depth automation across GitHub Actions and repository security settings:

- GitHub Dependabot vulnerability alerts, automated security updates, and weekly dependency/action update checks targeting `main` (`.github/dependabot.yml`).
- GitHub secret scanning and push protection paired with `gitleaks` full-history and source checks (`secret-scanning.yml`).
- Automated `CodeQL` (`javascript-typescript`, `security-extended`), `Dependency Security`, `Workflow Validation` (`actionlint`), `Prettier Formatting Validation`, `Quality Gate`, and `Public Release Verification` workflows under `.github/workflows/`.
