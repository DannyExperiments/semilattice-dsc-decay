# Q4528 companion | A stretched-exponential bound for semilattice DSC coefficients

For a finite meet semilattice S of size n, let χ(S)=|Cong(S)|/|Diag(S)|. Here Diag consists of the relations containing the diagonal and closed under coordinatewise meet. Uniformly over S, for sufficiently large n,
```
χ(S) ≤ 4 · 2^(− n^(1/4)/(2√(log₂ n))).
```
This strengthens the O(log n/√n) upper bound in Danny’s #141/Q4528. The optimal decay and the list of attainable DSC values remain open here. [Barber–Ruškuc v2, §4, p. 15](https://arxiv.org/pdf/2602.17286v2#page=15)

## Many congruences and many compatible partial orders on every quotient

For a finite meet semilattice P, the bottom 0 is the meet of every element. For a∈P, the map fₐ(x)=1 if a≤x and 0 otherwise is a meet homomorphism to the two-element chain: a≤x∧y exactly when a≤x and a≤y. Given a list D of such thresholds and U⊆D, let θᵁ be the congruence defined by agreement on fₐ for all a∈U. Define Rᵁ=≤∩θᵁ. It is a compatible partial order, since ≤ is preserved by meet and θᵁ is a compatible equivalence.

Let h and w be the height and width of P, counting elements. There is a chain 0=c₀<c₁<⋯<c_(h−1) of size h, since a longest chain contains the bottom. Set D={c₁,…,c_(h−1)}. Among these thresholds, precisely cᵢ distinguishes c_(i−1) from cᵢ. Hence both θᵁ and Rᵁ recover U through those pairs. If w≥2, take D to be an antichain of size w. Its elements are nonzero. For a∈D, among the thresholds in D only a distinguishes 0 from a, which again recovers U for both constructions.

Assigning to each element the length of the longest chain ending there divides P into h antichains, so |P|≤hw. The larger of h−1 and w, with the chain construction alone when w=1, is at least √|P|−1. Thus P has at least 2^(√|P|−1) congruences and at least that many compatible partial orders. If π maps S onto S/θ, the inverse images of those partial orders are in Diag(S). The symmetric part of each inverse image is exactly θ. Surjectivity preserves distinctness for a fixed θ, and the symmetric part separates the families for different θ.

## Congruences with few classes

Each class of θ has a least element, since it is a nonempty finite meet subsemilattice. The least element m of the class of x is the greatest of all class minima below x. Indeed, if a is any class minimum below x then a=a∧x is θ-equivalent to a∧m. Minimality of a in its class gives a∧m=a. Therefore the set of class minima determines the congruence. There are at most Σ_(j=0)^r binom(n,j)≤2n^r congruences with at most r classes, using n≥2 and a geometric sum.

For large n take r=floor(√n/(2 log₂ n)). The preceding construction on S gives |Cong(S)|≥2^(√n−1). The fraction with at most r classes is at most 2^(2−√n/2), which is below 1/2 for large n. Each of the remaining congruences contributes at least 2^(√r−1) distinct compatible relations. Consequently χ(S)≤4·2^(−√r). For sufficiently large n, r≥√n/(4 log₂ n), which gives the stated bound.

## Scope of checks

The accompanying replay enumerates all naturally labeled meet semilattices through six elements. It checks the meet-order closure, recovery of the thresholds, class-minimum identification, and the construction on every quotient. The proof supplies the general rate. Focused searches located the source question and prior compatible-relation literature. Independent analytic review checked the threshold witnesses, disjointness of pullbacks, the few-class count and both estimates. The replay is a small-instance diagnostic, not a substitute for the proof or a priority check. The chain formula describes a family of attained values; its priority is not certified.

## Q4527 companion | Exact attainable values on chains

On the n-element chain with meet min, the diagonal subsemigroups number (n!)². For lower endpoint i, the allowed pairs (i,j) with j≥i and pairs (j,i) with j≥i each form an initial segment in j, since taking the meet with the diagonal pair (k,k) shortens either interval. Conversely choose such a segment independently for each lower endpoint and direction. For two allowed pairs, their coordinatewise minimum is one of them when one pair is coordinatewise below the other. Otherwise write them as (x,y) and (u,v) with x≤u and v≤y. Their meet is (x,v). If x≤v it lies in the chosen interval of (x,y). If v≤x it lies in the interval of (u,v). Thus every collection of segments gives a diagonal subsemigroup. There are (n−i) choices in each direction when i=0,…,n−1, giving the product (n!)².

A congruence on the chain has interval classes, since x≤y≤z and x equivalent to z give x equivalent to y by meeting with y. Conversely each interval partition is the kernel of the monotone map onto its chain of blocks, which preserves min. The n−1 gaps may be cut independently, so χ(Cₙ)=2^(n−1)/(n!)². This realizes an explicit infinite sequence for Q4527 and gives a lower bound for the maximum at each order.
