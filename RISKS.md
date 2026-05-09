# Risks and Limitations

FMS and Fundscore are useful because they make claims more inspectable. They should not be treated as substitutes for judgment.

## Overclaiming

The largest risk is claiming that Fundscore proves a moat. It does not.

Fundscore checks whether repo evidence exists. FMS evaluates strategic defensibility. The connection is useful, but the two layers must remain distinct.

Mitigation:

- Use "evidence readiness" language.
- Avoid claiming that a high score proves fundability or durable defensibility.
- Treat FMS tier claims as falsifiable assertions, not badges.

## False Confidence

A repository can look complete while the underlying project remains weak.

Mitigation:

- Keep scoring transparent and deterministic.
- Show missing and weak artifacts instead of only a single score.
- Encourage human review of roadmap, risks, governance, and market context.

## False Negatives

Some serious projects may score poorly because their evidence lives outside the repository.

Mitigation:

- Make configuration explicit.
- Allow projects to link to external proof.
- Keep Fundscore reports advisory rather than authoritative.

## Strategic Ambiguity

FMS terms can be misused if a project asserts a high tier without showing the operating constraints that support the claim.

Mitigation:

- Require a declared basis for any FMS tier claim.
- Distinguish "claim present" from "claim substantiated."
- Prefer conservative language when evidence is incomplete.

## Tooling Drift

Fundscore is currently vendored into this repository. If the source version changes, this copy may drift.

Mitigation:

- Track Fundscore changes with clear commits.
- Split Fundscore into a standalone repository when the interface stabilizes.
- Keep CI behavior simple and visible.

