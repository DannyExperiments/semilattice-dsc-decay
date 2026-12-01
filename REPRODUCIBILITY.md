# Reproduce the checks

- Build the manuscript with latexmk and BibTeX from paper.
- Run `lean -DwarningAsError=true Supporting.lean` in formalization with the pinned Lean toolchain.
- Rebuild the figure with `python3 -B make_guide.py` in figures using Pillow.
- Verify the repository files with `sha256sum -c SHA256SUMS.txt`.

- From verification, run `python3 -IB check-141.py` and compare [the receipt](receipts/diagnostic-141.txt).
- From verification, run `node companion-141.js` and compare [the receipt](receipts/diagnostic-companion-141.txt).
