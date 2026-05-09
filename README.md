# Floating Moat Standard

The Floating Moat Standard (FMS) is a proposed framework for classifying competitive defensibility by the point at which a moat's expiration clock begins.

This repository contains version 2.0 of the standard in both Markdown and LaTeX source form, plus a rendered PDF.

## Files

- `FMS-2.0.md` - canonical Markdown source
- `FMS-2.0.tex` - LaTeX source for PDF rendering
- `FMS-2.0.pdf` - rendered PDF artifact
- `Makefile` - convenience commands for rebuilding the PDF

## Build

To rebuild the PDF from LaTeX:

```sh
make pdf
```

This requires a LaTeX distribution with `latexmk` and the packages used by `FMS-2.0.tex`.

To remove LaTeX build artifacts:

```sh
make clean
```

## Fundscore

This repository includes `fundscore`, a deterministic repo-readiness scorer, under `fundscore/`.

Run it locally:

```sh
cd fundscore
npm install
node bin/fundscore.js .. --md
```

GitHub Actions runs Fundscore on pushes to `main` and on pull requests. Pull requests receive a Markdown report comment, and pushes upload the JSON report as an artifact.

## Status

- Status: Proposed Standard
- Category: Strategic Defensibility / Systems Governance
- Version: 2.0
- Date: March 2, 2026
- Author: Deric J. McHenry, Ello Cello LLC

## License

This work is licensed under the Creative Commons Attribution 4.0 International License.

See `LICENSE` for the license summary and the full legal code at <https://creativecommons.org/licenses/by/4.0/legalcode>.
