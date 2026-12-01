# Uniform decay of the diagonal-subsemigroup coefficient

[![Exact diagnostic](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/semilattice-dsc-decay/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24722010-blue)](https://doi.org/10.5281/zenodo.24722010)

For finite meet semilattices $S$ of size $n$, the uniform bound is $\chi(S)=O(\log n/\sqrt n)$, where $\chi$ is the ratio of congruences to reflexive compatible relations. The companion gives $\chi(S)\le4\cdot2^{-n^{1/4}/(2\sqrt{\log_2 n})}$ for sufficiently large $n$.

[Full manuscript](paper/main.pdf) · [Q4528 proof](proof/Q4528.md) · [A stronger upper bound and the chain calculation](proof/STRETCHED-EXPONENTIAL.md) · [Original source](https://arxiv.org/abs/2602.17286) · [Literature for Q4528](audits/LITERATURE.md)

The companion gives a stronger rate. The optimal rate and the full set of attainable semilattice ratios remain open in these proofs.

## Explore the worked example

![One quotient gives several relations](figures/guide.gif)

In the diamond, the highlighted principal ideal below one upper atom gives a relation different from the choice of top. Recover the truncation by looking at the partners of the bottom element.

[Open the offline interactive guide](figures/guide.html)

## Verification

The Lean scope is the recovery of a congruence from its class minima. [Replay instructions](REPRODUCIBILITY.md) · [Internal mathematical review](audits/REFEREE.md) · [AI assistance](AI_DISCLOSURE.md)
