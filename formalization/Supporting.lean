import Std

namespace Semilattice

theorem classMinimumGreatest {S : Type} (below : S → S → Prop)
    (meet : S → S → S) (congruent : S → S → Prop)
    (eqMeet : ∀ {a b}, below a b → meet a b = a)
    (meetLower : ∀ a b, below (meet a b) a)
    (meetCharacterizes : ∀ {a b}, meet a b = a → below a b)
    (congruentMeet : ∀ a {b m}, congruent b m → congruent (meet a b) (meet a m))
    (antisymmetric : ∀ {a b}, below a b → below b a → a = b)
    {a y m : S} (ha : ∀ z, congruent a z → below a z)
    (ay : below a y) (ym : congruent y m) :
    below a m := by
  have h : congruent (meet a y) (meet a m) := congruentMeet a ym
  rw [eqMeet ay] at h
  exact meetCharacterizes (antisymmetric (meetLower a m) (ha _ h))

#print axioms classMinimumGreatest

end Semilattice
