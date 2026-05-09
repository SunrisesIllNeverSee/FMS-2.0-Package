# Security Policy

This repository contains a public standard, documentation, and a vendored copy of the Fundscore CLI.

## Supported Scope

Security review applies to:

- Fundscore CLI code under `fundscore/`.
- GitHub Actions workflow behavior.
- Repository configuration that affects CI execution.

The FMS document itself is not executable code.

## Reporting

Please report security issues privately by contacting:

`burnmydays@proton.me`

Include:

- A short description of the issue.
- Steps to reproduce, if applicable.
- The affected file or workflow.
- Any suggested remediation.

## Expected Behavior

Fundscore is intended to run without external APIs, paid services, or secret credentials.

The GitHub workflow uses the default `GITHUB_TOKEN` for PR comments and artifact upload only. It should not require additional repository secrets.

## Dependency Posture

Fundscore currently uses a small Node.js dependency surface. Dependency updates should be reviewed before adoption and verified with:

```sh
cd fundscore
npm ci
npm run lint
npm test
node bin/fundscore.js .. --md
```

