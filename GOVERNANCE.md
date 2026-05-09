# Governance

FMS is currently maintained by Deric J. McHenry / Ello Cello LLC as a proposed standard.

## Project Roles

- Maintainer: owns the published standard, repository structure, and release process.
- Contributors: may propose clarifications, examples, corrections, or companion tooling.
- Reviewers: may use issues or pull requests to challenge definitions, examples, and claims.

## Change Principles

Changes should preserve the core properties of the standard:

- Falsifiability.
- Clear threshold triggers.
- Conservative claims.
- Distinction between evidence and proof.
- Distinction between FMS tier evaluation and Fundscore evidence readiness.

## Versioning

FMS versions should be tagged when the document changes materially.

Suggested convention:

- `v2.0` for the current published standard.
- Patch tags for corrections that do not alter meaning.
- Minor or major tags for conceptual changes.

## Fundscore Relationship

Fundscore is companion tooling. It may evolve faster than FMS.

Changes to Fundscore should not silently redefine FMS. If Fundscore adds an FMS evidence lens, that lens should report artifact readiness and avoid automatic strategic conclusions by default.

