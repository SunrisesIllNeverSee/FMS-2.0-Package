# FMS + Fundscore Ecosystem

The Floating Moat Standard and Fundscore are separate projects with a shared purpose: making defensibility claims easier to state, inspect, and improve in public.

## Relationship

FMS is the standard. It defines a framework for reasoning about competitive defensibility by asking when a moat's expiration clock begins.

Fundscore is the instrument. It checks whether a repository exposes enough public evidence for reviewers, investors, collaborators, and maintainers to evaluate the project with discipline.

Together, they form a repo-native diligence loop:

1. State the defensibility claim.
2. Publish the evidence needed to evaluate it.
3. Score the repository for missing proof artifacts.
4. Improve the public record.
5. Re-run the score as the project matures.

## What Fundscore Does Not Claim

Fundscore does not prove that a project has a durable moat.

It measures whether the repository provides the evidence needed for credible evaluation: roadmap, risks, governance, license posture, tests or CI, security posture, market context, public proof links, and related artifacts.

In FMS terms, Fundscore helps answer:

> Is there enough visible evidence to evaluate this moat claim?

It does not automatically determine:

> Which FMS tier is the system?

That distinction matters. Defensibility is a strategic and operational claim; Fundscore is an evidence-readiness tool.

## Current Integration

This repository vendors Fundscore under `fundscore/` and runs it through GitHub Actions on pushes and pull requests.

The current integration checks the FMS repo for repo-readiness signals and publishes a JSON report artifact from CI.

## Near-Term Direction

The next useful step is an FMS evidence lens inside Fundscore. That lens should remain conservative and artifact-based:

- Defensibility claim present
- FMS tier claim declared
- Governance proof present
- Risk disclosure present
- Roadmap or development path present
- Market or comparable systems context present
- Security posture present
- Public proof links present

This would make Fundscore a stronger companion to FMS without pretending to automate strategic judgment.

## Long-Term Direction

The two projects may eventually converge into a broader Signal Ecosystem toolchain:

- FMS: the public standard for defensibility classification
- Fundscore: the repo-native evidence scorer
- Future tooling: dashboards, diligence packets, PR comments, and score history

The goal is not to replace judgment. The goal is to make claims inspectable, falsifiable, and easier to improve.

