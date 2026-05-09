# Architecture

This repository is intentionally simple. It combines a public standard, repo evidence artifacts, a deterministic scorer, and CI automation.

```mermaid
flowchart LR
    FMS["FMS v2.0 Standard"] --> Evidence["Evidence Artifacts"]
    Evidence --> Fundscore["Fundscore CLI"]
    Fundscore --> CI["GitHub Actions"]
    CI --> Reports["Optional Reports"]

    Evidence --> Roadmap["ROADMAP.md"]
    Evidence --> Risks["RISKS.md"]
    Evidence --> Market["MARKET.md"]
    Evidence --> Governance["GOVERNANCE.md"]
    Evidence --> Security["SECURITY.md"]
    Evidence --> Checklist["FMS-EVIDENCE.md"]

    Reports --> PR["PR Comment"]
    Reports --> Artifact["JSON Artifact"]
```

## Components

- FMS source: `FMS-2.0.md`, `FMS-2.0.tex`, and `FMS-2.0.pdf`.
- Evidence packet: roadmap, risks, market context, governance, security, and FMS evidence checklist.
- Fundscore CLI: vendored under `fundscore/` for local and CI scoring.
- CI workflow: `.github/workflows/fundscore.yml`.

## Data Flow

1. A maintainer changes source documents or repo evidence artifacts.
2. GitHub Actions installs and tests Fundscore.
3. Fundscore scores the repository from local files only.
4. Pull requests receive a Markdown report comment.
5. Push report artifacts are uploaded only when enabled by repository variable or manual workflow input.

## Report Visibility

The workflow always runs the check on pushes to `main`, but does not upload push artifacts unless `FUNDSCORE_UPLOAD_ON_PUSH=true` is set in repository variables.

Manual workflow runs can choose whether to upload the JSON report.

