/* Short notes + NCERT-style questions: MATHS */
NC("math",0,null,`
## Relations
- A relation R from A to B is any subset of A × B. On a set with n elements there are 2^(n²) relations.
- Empty relation (R = ∅), universal relation (R = A × A).
- Reflexive: (a, a) ∈ R for every a. Symmetric: (a, b) ∈ R ⇒ (b, a) ∈ R. Transitive: (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R.
- Equivalence relation = reflexive + symmetric + transitive. It splits the set into disjoint equivalence classes.
## Functions
- One-one (injective): different inputs give different outputs; f(x₁) = f(x₂) ⇒ x₁ = x₂.
- Onto (surjective): every element of the codomain is an output (range = codomain).
- Bijective: both one-one and onto.
- Test one-one: assume f(x₁) = f(x₂) and show x₁ = x₂. Test onto: for any y, solve y = f(x) and check x lies in the domain.
- Counting (|A| = m, |B| = n): functions nᵐ; one-one functions ⁿPₘ (m ≤ n); bijections from A to itself n!.
## Old book only
- Composition of functions (g∘f)(x) = g(f(x)); invertible functions and f⁻¹; binary operations.
`,[
["Show that the relation R on ℤ given by R = {(a, b) : a − b is divisible by 5} is an equivalence relation.","Reflexive: a − a = 0 is divisible by 5, so (a, a) ∈ R. Symmetric: if 5 divides a − b, then 5 divides −(a − b) = b − a, so (b, a) ∈ R. Transitive: if 5 divides a − b and b − c, then 5 divides their sum (a − b) + (b − c) = a − c, so (a, c) ∈ R. Hence R is an equivalence relation. Its classes are the five sets of integers leaving remainders 0, 1, 2, 3, 4 on division by 5."],
["Check whether R = {(a, b) : a ≤ b²} on ℝ is reflexive, symmetric or transitive.","Not reflexive: a = 1/2 gives 1/2 ≤ 1/4, false. Not symmetric: (1, 4) ∈ R since 1 ≤ 16, but (4, 1) ∉ R since 4 ≤ 1 is false. Not transitive: (3, 2) ∈ R (3 ≤ 4) and (2, 1.5) ∈ R (2 ≤ 2.25), but (3, 1.5) ∉ R since 3 ≤ 2.25 is false."],
["Show that f : ℝ → ℝ, f(x) = 3 − 4x is one-one and onto.","One-one: if 3 − 4x₁ = 3 − 4x₂ then x₁ = x₂. Onto: for any real y, take x = (3 − y)/4, which is real; f(x) = 3 − (3 − y) = y. So f is a bijection."],
["Show that f : ℕ → ℕ, f(x) = x² is one-one but not onto.","One-one: for natural numbers, x₁² = x₂² ⇒ x₁ = x₂ (both positive). Not onto: 2 is in the codomain ℕ, but there's no natural number x with x² = 2. So not every element has a pre-image."],
["Show that the modulus function f : ℝ → ℝ, f(x) = |x| is neither one-one nor onto.","Not one-one: f(−1) = f(1) = 1. Not onto: −1 is in the codomain but |x| is never negative, so −1 has no pre-image."],
["Let A = {1, 2, 3}. Give a relation on A that is reflexive and symmetric but not transitive.","R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)}. It contains all (a, a), and every pair appears with its reverse. But (1, 2) and (2, 3) are in R while (1, 3) is not, so it is not transitive."],
["How many equivalence relations on {1, 2, 3} contain (1, 2) and (2, 1)?","Two. The smallest one: {(1,1), (2,2), (3,3), (1,2), (2,1)}, which splits the set into {1, 2} and {3}. The largest: the universal relation A × A, with one class {1, 2, 3}. Adding any other single pair would force all pairs by transitivity."],
["Let f : ℝ → ℝ be f(x) = x³. Is f a bijection?","Yes. One-one: if x₁³ = x₂³ then x₁ = x₂ (cube is strictly increasing). Onto: for any real y, x = ∛y is real and x³ = y. So f is bijective."],
]);

NC("math",1,null,`
## Principal value branches
- sin⁻¹x: domain [−1, 1], range [−π/2, π/2].
- cos⁻¹x: domain [−1, 1], range [0, π].
- tan⁻¹x: domain ℝ, range (−π/2, π/2).
- cot⁻¹x: ℝ, (0, π). sec⁻¹x: |x| ≥ 1, [0, π] − {π/2}. cosec⁻¹x: |x| ≥ 1, [−π/2, π/2] − {0}.
## Key properties
- sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
- sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2.
- sin⁻¹(1/x) = cosec⁻¹x, and similarly for the others.
## Working tips
- Always give the answer inside the principal range. sin⁻¹(sin x) = x only if x ∈ [−π/2, π/2].
- Example: sin⁻¹(sin 2π/3) = π/3, not 2π/3.
`,[
["Find the principal value of sin⁻¹(−1/2).","We need θ in [−π/2, π/2] with sin θ = −1/2. That is θ = −π/6."],
["Find the principal value of cos⁻¹(−1/2).","We need θ in [0, π] with cos θ = −1/2. cos(π/3) = 1/2, so θ = π − π/3 = 2π/3."],
["Evaluate tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2).","tan⁻¹(1) = π/4; cos⁻¹(−1/2) = 2π/3; sin⁻¹(−1/2) = −π/6. Sum = π/4 + 2π/3 − π/6 = (3π + 8π − 2π)/12 = 9π/12 = 3π/4."],
["Find the value of sin⁻¹(sin 3π/5).","3π/5 is outside [−π/2, π/2]. sin(3π/5) = sin(π − 3π/5) = sin(2π/5), and 2π/5 lies in the principal range. So the answer is 2π/5."],
["Find the value of cos⁻¹(cos 7π/6).","7π/6 is outside [0, π]. cos(7π/6) = cos(2π − 7π/6) = cos(5π/6), and 5π/6 is in [0, π]. Answer: 5π/6."],
["Find the domain of sin⁻¹(2x).","sin⁻¹ needs its input in [−1, 1]: −1 ≤ 2x ≤ 1 ⇒ −1/2 ≤ x ≤ 1/2. Domain is [−1/2, 1/2]."],
["Find the value of tan(sin⁻¹(3/5)).","Let θ = sin⁻¹(3/5), so sin θ = 3/5 with θ in the first quadrant. Then cos θ = 4/5 and tan θ = 3/4."],
["Evaluate sin(π/3 − sin⁻¹(−1/2)).","sin⁻¹(−1/2) = −π/6. So sin(π/3 + π/6) = sin(π/2) = 1."],
]);

NC("math",2,null,`
## Basics
- Matrix order m × n (rows × columns). Types: row, column, square, diagonal, scalar, identity I, zero O.
- Equal matrices: same order and same entries.
## Operations
- Add/subtract only same order. Scalar multiplication multiplies every entry.
- AB defined when columns of A = rows of B. In general AB ≠ BA. AB = O does not mean A = O or B = O.
- Matrix multiplication is associative and distributive.
## Transpose
- (A′)′ = A; (A + B)′ = A′ + B′; (kA)′ = kA′; (AB)′ = B′A′.
- Symmetric: A′ = A. Skew-symmetric: A′ = −A (diagonal entries 0).
- Every square matrix = symmetric part ½(A + A′) + skew part ½(A − A′).
## Inverse
- AB = BA = I ⇒ B = A⁻¹. Inverse is unique. (AB)⁻¹ = B⁻¹A⁻¹.
## Old book only
- Inverse by elementary row/column operations.
`,[
["If A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]], find AB and BA. Are they equal?","AB = [[1·0 + 2·1, 1·1 + 2·0], [3·0 + 4·1, 3·1 + 4·0]] = [[2, 1], [4, 3]]. BA = [[0·1 + 1·3, 0·2 + 1·4], [1·1 + 0·3, 1·2 + 0·4]] = [[3, 4], [1, 2]]. AB ≠ BA: matrix multiplication is not commutative."],
["Construct a 2 × 3 matrix with aᵢⱼ = (i + 2j)²/2.","a₁₁ = 9/2, a₁₂ = 25/2, a₁₃ = 49/2; a₂₁ = 16/2 = 8, a₂₂ = 36/2 = 18, a₂₃ = 64/2 = 32. So A = [[9/2, 25/2, 49/2], [8, 18, 32]]."],
["Express A = [[3, 5], [1, −1]] as the sum of a symmetric and a skew-symmetric matrix.","A′ = [[3, 1], [5, −1]]. P = ½(A + A′) = ½[[6, 6], [6, −2]] = [[3, 3], [3, −1]] (symmetric). Q = ½(A − A′) = ½[[0, 4], [−4, 0]] = [[0, 2], [−2, 0]] (skew-symmetric). A = P + Q."],
["If A = [[2, 3], [1, 2]], show that A² − 4A + I = O.","A² = [[4 + 3, 6 + 6], [2 + 2, 3 + 4]] = [[7, 12], [4, 7]]. 4A = [[8, 12], [4, 8]]. A² − 4A + I = [[7 − 8 + 1, 0], [0, 7 − 8 + 1]] = O."],
["Prove that (AB)′ = B′A′ for A = [[1], [−4], [3]] and B = [−1, 2, 1].","AB is 3 × 3: rows are (−1, 2, 1), (4, −8, −4), (−3, 6, 3). Its transpose has columns those rows. B′A′ = [[−1], [2], [1]] × [1, −4, 3] gives rows (−1, 4, −3), (2, −8, 6), (1, −4, 3), which is exactly (AB)′."],
["If A is symmetric, show that B′AB is symmetric.","(B′AB)′ = B′A′(B′)′ = B′A′B = B′AB (since A′ = A). A matrix equal to its own transpose is symmetric."],
["Show that the diagonal entries of a skew-symmetric matrix are zero.","For a skew-symmetric matrix aᵢⱼ = −aⱼᵢ. Putting j = i gives aᵢᵢ = −aᵢᵢ, so 2aᵢᵢ = 0 and aᵢᵢ = 0."],
["Find x and y if 2[[1, 3], [0, x]] + [[y, 0], [1, 2]] = [[5, 6], [1, 8]].","Left side = [[2 + y, 6], [1, 2x + 2]]. Comparing: 2 + y = 5 ⇒ y = 3; 2x + 2 = 8 ⇒ x = 3."],
]);

NC("math",3,null,`
## Determinants
- 2 × 2: |a b; c d| = ad − bc. 3 × 3: expand along any row or column using cofactors.
- |A′| = |A|; |kA| = kⁿ|A| for an n × n matrix; |AB| = |A||B|.
- Swapping two rows changes the sign; two equal rows give 0.
## Area of triangle
- Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|, or as a determinant with rows (xᵢ, yᵢ, 1). Area 0 ⇒ collinear points.
## Minors and cofactors
- Mᵢⱼ: determinant left after deleting row i, column j. Cofactor Aᵢⱼ = (−1)^(i+j)Mᵢⱼ.
## Adjoint and inverse
- adj A = transpose of the cofactor matrix. A(adj A) = |A|I.
- A⁻¹ = (1/|A|) adj A, exists only if |A| ≠ 0 (non-singular).
- |adj A| = |A|^(n−1).
## Solving equations
- AX = B ⇒ X = A⁻¹B if |A| ≠ 0 (unique solution; consistent).
- If |A| = 0: (adj A)B ≠ O ⇒ no solution; (adj A)B = O ⇒ infinitely many or none.
`,[
["Evaluate the determinant of [[3, −1, −2], [0, 0, −1], [3, −5, 0]].","Expand along row 2 (two zeros): only the entry −1 at position (2, 3) counts. Cofactor A₂₃ = (−1)^(5) × |3 −1; 3 −5| = −(−15 + 3) = 12. Determinant = (−1)(12) = −12."],
["Find the area of the triangle with vertices (1, 0), (6, 0), (4, 3).","Area = ½|1(0 − 3) + 6(3 − 0) + 4(0 − 0)| = ½|−3 + 18| = 15/2 square units."],
["Find k if the area of the triangle with vertices (k, 0), (4, 0), (0, 2) is 4 square units.","½|k(0 − 2) + 4(2 − 0) + 0| = 4 ⇒ |−2k + 8| = 8 ⇒ −2k + 8 = ±8 ⇒ k = 0 or k = 8."],
["Find the inverse of A = [[2, −2], [4, 3]].","|A| = 6 + 8 = 14. adj A = [[3, 2], [−4, 2]] (swap the diagonal, change sign of the others). A⁻¹ = (1/14)[[3, 2], [−4, 2]]."],
["Solve by the matrix method: 2x + 5y = 1, 3x + 2y = 7.","A = [[2, 5], [3, 2]], |A| = 4 − 15 = −11. A⁻¹ = (−1/11)[[2, −5], [−3, 2]]. X = A⁻¹B = (−1/11)[[2·1 − 5·7], [−3·1 + 2·7]] = (−1/11)[[−33], [11]] = [[3], [−1]]. So x = 3, y = −1."],
["If A is a 3 × 3 matrix with |A| = 4, find |2A| and |adj A|.","|2A| = 2³|A| = 8 × 4 = 32. |adj A| = |A|² = 16."],
["Check whether the system x + 2y = 2, 2x + 3y = 3 is consistent.","|A| = 3 − 4 = −1 ≠ 0, so A⁻¹ exists and there is a unique solution: the system is consistent. (Solving: x = 0, y = 1.)"],
["Show that the points A(a, b + c), B(b, c + a), C(c, a + b) are collinear.","Area determinant with rows (a, b+c, 1), (b, c+a, 1), (c, a+b, 1). Add column 1 to column 2: every entry in column 2 becomes a + b + c, so column 2 is a multiple of column 3 (all ones). The determinant is 0, so the area is 0 and the points are collinear."],
]);

NC("math",4,null,`
## Continuity
- f is continuous at a if lim(x→a) f(x) = f(a): left limit = right limit = value.
- Sums, products, quotients (denominator ≠ 0) and compositions of continuous functions are continuous. Polynomials, sin, cos, eˣ, log x (x > 0) are continuous on their domains.
## Differentiability
- Differentiable ⇒ continuous. Not the other way: |x| is continuous at 0 but not differentiable there (sharp corner).
## Rules
- Chain rule: d/dx f(g(x)) = f′(g(x))·g′(x).
- Inverse trig: d(sin⁻¹x) = 1/√(1 − x²); d(cos⁻¹x) = −1/√(1 − x²); d(tan⁻¹x) = 1/(1 + x²).
- eˣ → eˣ; log x → 1/x; aˣ → aˣ log a.
- Implicit differentiation: differentiate both sides, collect dy/dx.
- Logarithmic differentiation: for xˣ, (sin x)^(cos x), products/quotients of many factors.
- Parametric: dy/dx = (dy/dt)/(dx/dt).
- Second derivative d²y/dx².
## Old book only
- Rolle's theorem and Mean Value Theorem.
`,[
["Find k so that f(x) = kx² (x ≤ 2), 3 (x > 2) is continuous at x = 2.","Left limit = f(2) = 4k. Right limit = 3. For continuity 4k = 3 ⇒ k = 3/4."],
["Is f(x) = |x| continuous at 0? Is it differentiable there?","Continuous: left and right limits at 0 are both 0 = f(0). Not differentiable: the left derivative is lim (|h| − 0)/h as h → 0⁻ = −1, the right derivative is +1. They differ, so there is a corner at 0."],
["Differentiate sin(x² + 5).","By the chain rule: cos(x² + 5) × 2x = 2x cos(x² + 5)."],
["Find dy/dx if x² + xy + y² = 100.","Differentiate: 2x + (y + x dy/dx) + 2y dy/dx = 0 ⇒ dy/dx (x + 2y) = −(2x + y) ⇒ dy/dx = −(2x + y)/(x + 2y)."],
["Differentiate xˣ (x > 0).","y = xˣ ⇒ log y = x log x. Differentiate: (1/y)dy/dx = log x + 1. So dy/dx = xˣ(1 + log x)."],
["Find dy/dx if x = a cos θ, y = a sin θ.","dx/dθ = −a sin θ, dy/dθ = a cos θ. dy/dx = (a cos θ)/(−a sin θ) = −cot θ."],
["If y = 3 cos(log x) + 4 sin(log x), show that x²y″ + xy′ + y = 0.","y′ = (−3 sin(log x) + 4 cos(log x))/x, so xy′ = −3 sin(log x) + 4 cos(log x). Differentiate again: xy″ + y′ = (−3 cos(log x) − 4 sin(log x))/x = −y/x. Multiply by x: x²y″ + xy′ = −y, i.e. x²y″ + xy′ + y = 0."],
["Differentiate sin⁻¹(2x√(1 − x²)), −1/√2 < x < 1/√2.","Put x = sin θ: 2 sin θ cos θ = sin 2θ, and 2θ lies in (−π/2, π/2) here. So y = 2θ = 2 sin⁻¹x, and dy/dx = 2/√(1 − x²)."],
]);

NC("math",5,null,`
## Rate of change
- dy/dx = rate of change of y with x. Related rates: use the chain rule with time.
## Increasing and decreasing
- f′(x) > 0 on an interval ⇒ increasing; f′(x) < 0 ⇒ decreasing. Find points where f′ = 0 and test intervals.
## Maxima and minima
- Critical points: f′(c) = 0 (or f′ does not exist).
- First derivative test: f′ changes + to − ⇒ local max; − to + ⇒ local min.
- Second derivative test: f′(c) = 0 and f″(c) < 0 ⇒ max; f″(c) > 0 ⇒ min; = 0 ⇒ test fails.
- Absolute max/min on [a, b]: compare f at critical points and endpoints.
## Word problems (a common board question)
- Write the quantity in one variable, differentiate, set to zero, check with f″.
- Classic results: rectangle of given perimeter with max area is a square; open box from a sheet; cylinder in a sphere; cone volume.
## Old book only
- Tangents and normals, approximations using differentials.
`,[
["The radius of a circle increases at 0.7 cm/s. How fast is its circumference increasing?","C = 2πr ⇒ dC/dt = 2π dr/dt = 2π × 0.7 = 1.4π cm/s (about 4.4 cm/s)."],
["Find the intervals in which f(x) = 2x³ − 3x² − 36x + 7 is increasing or decreasing.","f′(x) = 6x² − 6x − 36 = 6(x − 3)(x + 2). Zero at x = −2 and 3. For x < −2, f′ > 0 (increasing); −2 < x < 3, f′ < 0 (decreasing); x > 3, f′ > 0 (increasing). So increasing on (−∞, −2) and (3, ∞), decreasing on (−2, 3)."],
["Find the local maximum and minimum values of f(x) = x³ − 6x² + 9x + 15.","f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3). f″(x) = 6x − 12. At x = 1: f″ = −6 < 0, local max f(1) = 1 − 6 + 9 + 15 = 19. At x = 3: f″ = 6 > 0, local min f(3) = 27 − 54 + 27 + 15 = 15."],
["Find two positive numbers whose sum is 15 and the sum of whose squares is least.","Let the numbers be x and 15 − x. S = x² + (15 − x)². S′ = 2x − 2(15 − x) = 4x − 30 = 0 ⇒ x = 7.5. S″ = 4 > 0, so it's a minimum. Both numbers are 7.5."],
["Show that of all rectangles with a given perimeter, the square has the maximum area.","Perimeter 2(x + y) = P ⇒ y = P/2 − x. Area A = x(P/2 − x). A′ = P/2 − 2x = 0 ⇒ x = P/4, then y = P/4. A″ = −2 < 0, a maximum. Since x = y, the rectangle is a square."],
["An open box is made from an 18 cm square sheet by cutting equal squares from the corners. Find the side of the square cut for maximum volume.","Cut side x: V = x(18 − 2x)². V′ = (18 − 2x)² − 4x(18 − 2x) = (18 − 2x)(18 − 6x). V′ = 0 ⇒ x = 3 (x = 9 gives zero volume). V″ at x = 3 is negative, so x = 3 cm gives maximum volume, V = 3 × 12² = 432 cm³."],
["Find the absolute maximum and minimum of f(x) = 2x³ − 15x² + 36x + 1 on [1, 5].","f′(x) = 6(x² − 5x + 6) = 6(x − 2)(x − 3). Critical points 2 and 3. f(1) = 24, f(2) = 29, f(3) = 28, f(5) = 56. Absolute max 56 at x = 5; absolute min 24 at x = 1."],
["Find the equation of the tangent to y = x² at (2, 4).","dy/dx = 2x = 4 at x = 2. Tangent: y − 4 = 4(x − 2) ⇒ y = 4x − 4.","old"],
]);

NC("math",6,null,`
## Indefinite integrals
- Reverse of differentiation; add constant C. Standard forms: ∫xⁿ dx = xⁿ⁺¹/(n+1); ∫1/x dx = log|x|; ∫eˣ = eˣ; ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x.
## Methods
- Substitution: put the inner function = t.
- Using identities: sin²x = (1 − cos 2x)/2, etc.
- Partial fractions for rational functions (proper fractions; split by factor type).
- By parts: ∫u v dx = u∫v dx − ∫(u′∫v dx)dx. Choose u by ILATE.
- Special: ∫eˣ(f(x) + f′(x))dx = eˣf(x) + C.
## Special integrals
- ∫dx/(x² + a²) = (1/a)tan⁻¹(x/a); ∫dx/(x² − a²) = (1/2a)log|(x − a)/(x + a)|; ∫dx/√(a² − x²) = sin⁻¹(x/a); ∫dx/√(x² ± a²) = log|x + √(x² ± a²)|.
- Also ∫√(a² − x²) dx, ∫√(x² ± a²) dx.
## Definite integrals
- Fundamental theorem: ∫ₐᵇ f(x)dx = F(b) − F(a).
- Properties: ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx; ∫₋ₐᵃ f = 2∫₀ᵃ f (even), 0 (odd); ∫₀²ᵃ f = 2∫₀ᵃ f if f(2a − x) = f(x).
## Old book only
- Definite integral as the limit of a sum.
`,[
["Find ∫(2x² + eˣ) dx.","= 2x³/3 + eˣ + C."],
["Find ∫sin³x cos x dx.","Put t = sin x, dt = cos x dx. ∫t³ dt = t⁴/4 + C = sin⁴x/4 + C."],
["Find ∫x eˣ dx.","By parts with u = x, v = eˣ: x eˣ − ∫1 · eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C."],
["Find ∫dx/((x + 1)(x + 2)).","1/((x + 1)(x + 2)) = 1/(x + 1) − 1/(x + 2). Integral = log|x + 1| − log|x + 2| + C = log|(x + 1)/(x + 2)| + C."],
["Evaluate ∫₀^(π/2) sin²x dx.","sin²x = (1 − cos 2x)/2. ∫₀^(π/2) = [x/2 − sin 2x/4]₀^(π/2) = π/4 − 0 = π/4."],
["Evaluate ∫₀^(π/2) √(sin x)/(√(sin x) + √(cos x)) dx.","Call it I. Using ∫₀ᵃ f(x) = ∫₀ᵃ f(a − x), replace x by π/2 − x: I = ∫₀^(π/2) √(cos x)/(√(cos x) + √(sin x)) dx. Adding the two forms: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4."],
["Evaluate the integral of sin⁷x from −π/2 to π/2.","sin⁷x is an odd function (sin⁷(−x) = −sin⁷x). The integral of an odd function over [−a, a] is 0."],
["Find ∫eˣ(1/x − 1/x²) dx.","Here f(x) = 1/x and f′(x) = −1/x². So ∫eˣ(f + f′)dx = eˣ f(x) + C = eˣ/x + C."],
]);

NC("math",7,null,`
## Area under a curve
- Area between y = f(x), the x-axis and x = a to x = b: ∫ₐᵇ |y| dx.
- Area with the y-axis: ∫ x dy between y = c and y = d.
- If the curve dips below the axis, take the absolute value of each part separately.
## Standard areas
- Circle x² + y² = a²: πa². Ellipse x²/a² + y²/b² = 1: πab.
- Parabola y² = 4ax and line x = c: (8/3)√a · c^(3/2).
## Method
- Sketch the region, find intersection points, set up the integral with the right limits, use symmetry where possible.
## Old book only
- Area between two curves (removed from the current syllabus).
`,[
["Find the area enclosed by the ellipse x²/16 + y²/9 = 1.","By symmetry, area = 4 × area in the first quadrant = 4∫₀⁴ (3/4)√(16 − x²) dx. ∫₀⁴√(16 − x²)dx = quarter circle of radius 4 = 4π. So area = 4 × (3/4) × 4π = 12π square units (= πab with a = 4, b = 3)."],
["Find the area of the region bounded by y² = x and the lines x = 1, x = 4 and the x-axis (first quadrant).","y = √x. Area = ∫₁⁴ √x dx = [(2/3)x^(3/2)]₁⁴ = (2/3)(8 − 1) = 14/3 square units."],
["Find the area bounded by x² = 4y, y = 2, y = 4 and the y-axis (first quadrant).","x = 2√y. Area = ∫₂⁴ 2√y dy = [(4/3)y^(3/2)]₂⁴ = (4/3)(8 − 2√2) = (32 − 8√2)/3 square units."],
["Find the area of the circle x² + y² = 4 that lies in the first quadrant.","∫₀² √(4 − x²) dx = [x√(4 − x²)/2 + 2 sin⁻¹(x/2)]₀² = 0 + 2 × π/2 = π square units (a quarter of π × 2²)."],
["Find the area between y = x³, the x-axis and the lines x = −2, x = 1.","The curve is below the axis for x < 0. Area = |∫₋₂⁰ x³ dx| + ∫₀¹ x³ dx = |−4| + 1/4 = 17/4 square units."],
["Find the area under y = sin x from x = 0 to x = 2π.","sin x is negative from π to 2π. Area = ∫₀^π sin x dx + |∫_π^2π sin x dx| = 2 + 2 = 4 square units. (The plain integral from 0 to 2π would wrongly give 0.)"],
["Find the area enclosed between the parabola y = x² and the line y = x.","They meet at x = 0 and 1. Between them the line is above. Area = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 square units.","old"],
]);

NC("math",8,null,`
## Basics
- Order: highest derivative present. Degree: power of the highest derivative when the equation is a polynomial in derivatives (otherwise not defined).
- General solution has as many arbitrary constants as the order. Particular solution: constants fixed by given conditions.
## Variable separable
- dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx + C.
## Homogeneous equations
- dy/dx = F(y/x). Put y = vx, dy/dx = v + x dv/dx, then separate.
## Linear equations
- dy/dx + Py = Q (P, Q functions of x). Integrating factor IF = e^(∫P dx).
- Solution: y × IF = ∫Q × IF dx + C.
- Similarly dx/dy + P₁x = Q₁ (functions of y).
## Old book only
- Forming a differential equation from a given general solution.
`,[
["Find the order and degree of (d²y/dx²)³ + (dy/dx)² + sin(dy/dx) + 1 = 0.","Highest derivative: d²y/dx², so order 2. The equation has sin(dy/dx), so it is not a polynomial in the derivatives: degree is not defined."],
["Solve dy/dx = (1 + y²)/(1 + x²).","Separate: dy/(1 + y²) = dx/(1 + x²). Integrate: tan⁻¹y = tan⁻¹x + C."],
["Solve dy/dx = eˣ⁺ʸ.","eˣ⁺ʸ = eˣ·eʸ, so e⁻ʸ dy = eˣ dx. Integrate: −e⁻ʸ = eˣ + C, or eˣ + e⁻ʸ = C."],
["Solve the homogeneous equation (x² + xy)dy = (x² + y²)dx.","dy/dx = (x² + y²)/(x² + xy). Put y = vx: v + x dv/dx = (1 + v²)/(1 + v) ⇒ x dv/dx = (1 − v)/(1 + v). Separate: (1 + v)/(1 − v) dv = dx/x. Write (1 + v)/(1 − v) = −1 + 2/(1 − v): −v − 2 log|1 − v| = log|x| + C. Put v = y/x: −y/x − 2 log|(x − y)/x| = log|x| + C, which simplifies to (x − y)² = Cx e^(−y/x)."],
["Solve dy/dx + 2y = sin x.","P = 2, IF = e^(2x). y e^(2x) = ∫e^(2x) sin x dx = e^(2x)(2 sin x − cos x)/5 + C. So y = (2 sin x − cos x)/5 + C e^(−2x)."],
["Solve x dy/dx + 2y = x² (x ≠ 0).","Divide by x: dy/dx + (2/x)y = x. IF = e^(2 log x) = x². yx² = ∫x³ dx = x⁴/4 + C. So y = x²/4 + C/x²."],
["Find the particular solution of dy/dx = y tan x, given y = 1 when x = 0.","dy/y = tan x dx ⇒ log|y| = log|sec x| + C ⇒ y = A sec x. At x = 0, y = 1 ⇒ A = 1. So y = sec x."],
["How many arbitrary constants are in the general solution of a 3rd-order equation? In a particular solution?","General solution: 3 (equal to the order). Particular solution: none; all constants are fixed by the given conditions."],
]);

NC("math",9,null,`
## Basics
- Vector: magnitude + direction. Position vector of P(x, y, z) = xî + yĵ + zk̂; |r| = √(x² + y² + z²).
- Unit vector â = a/|a|. Direction cosines l, m, n with l² + m² + n² = 1.
- Vector joining P to Q = (position of Q) − (position of P).
- Section formula: point dividing AB in m : n internally = (mb + na)/(m + n).
## Dot product
- a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃. Perpendicular ⇔ a·b = 0.
- Projection of a on b = a·b/|b|.
## Cross product
- a × b = |a||b| sin θ n̂ (determinant form). Parallel ⇔ a × b = 0.
- |a × b| = area of parallelogram with sides a, b; half of it = triangle area.
- a × b = −(b × a).
## Old book only
- Scalar triple product [a b c] and coplanarity.
`,[
["Find the unit vector in the direction of a = 2î + 3ĵ + k̂.","|a| = √(4 + 9 + 1) = √14. â = (2î + 3ĵ + k̂)/√14."],
["Find the angle between a = î + ĵ − k̂ and b = î − ĵ + k̂.","a·b = 1 − 1 − 1 = −1. |a| = |b| = √3. cos θ = −1/3, so θ = cos⁻¹(−1/3)."],
["Find the projection of a = 2î + 3ĵ + 2k̂ on b = î + 2ĵ + k̂.","a·b = 2 + 6 + 2 = 10, |b| = √6. Projection = 10/√6 = 5√6/3."],
["Find λ if a = 2î + λĵ + k̂ and b = î − 2ĵ + 3k̂ are perpendicular.","a·b = 2 − 2λ + 3 = 0 ⇒ λ = 5/2."],
["Find the area of the triangle with vertices A(1, 1, 2), B(2, 3, 5), C(1, 5, 5).","AB = î + 2ĵ + 3k̂, AC = 4ĵ + 3k̂. AB × AC = î(6 − 12) − ĵ(3 − 0) + k̂(4 − 0) = −6î − 3ĵ + 4k̂. |AB × AC| = √(36 + 9 + 16) = √61. Area = √61/2 square units."],
["Find a unit vector perpendicular to both a = î + ĵ + k̂ and b = î + 2ĵ + 3k̂.","a × b = î(3 − 2) − ĵ(3 − 1) + k̂(2 − 1) = î − 2ĵ + k̂, with magnitude √6. Unit vectors: ±(î − 2ĵ + k̂)/√6."],
["Show that the points A(−2î + 3ĵ + 5k̂), B(î + 2ĵ + 3k̂), C(7î − k̂) are collinear.","AB = 3î − ĵ − 2k̂; BC = 6î − 2ĵ − 4k̂ = 2 AB. AB and BC are parallel and share point B, so A, B, C are collinear."],
["If |a| = 3, |b| = 4 and a·b = 6, find |a − b|.","|a − b|² = |a|² + |b|² − 2a·b = 9 + 16 − 12 = 13. |a − b| = √13."],
]);

NC("math",10,null,`
## Direction cosines and ratios
- Direction cosines l = cos α, m = cos β, n = cos γ; l² + m² + n² = 1.
- Direction ratios a, b, c are proportional to l, m, n. Line through P and Q: ratios (x₂ − x₁, y₂ − y₁, z₂ − z₁).
## Equation of a line
- Vector: r = a + λb. Cartesian: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
## Angle between lines
- cos θ = |b₁·b₂|/(|b₁||b₂|). Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0. Parallel: ratios proportional.
## Shortest distance
- Skew lines (not parallel, don't meet): d = |(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|.
- Parallel lines: d = |b × (a₂ − a₁)|/|b|.
- d = 0 ⇒ lines intersect.
## Old book only
- Equation of a plane, angle between planes, distance of a point from a plane, coplanar lines.
`,[
["Find the direction cosines of the line joining (−2, 4, −5) and (1, 2, 3).","Direction ratios: 3, −2, 8. Magnitude √(9 + 4 + 64) = √77. Direction cosines: 3/√77, −2/√77, 8/√77."],
["Show that the points (2, 3, 4), (−1, −2, 1), (5, 8, 7) are collinear.","Ratios from the first to second point: −3, −5, −3. From the second to the third: 6, 10, 6 = −2 × (−3, −5, −3). Proportional ratios with a common point mean the points are collinear."],
["Find the equation of the line through (1, 2, 3) parallel to 3î + 2ĵ − 2k̂.","Vector form: r = (î + 2ĵ + 3k̂) + λ(3î + 2ĵ − 2k̂). Cartesian: (x − 1)/3 = (y − 2)/2 = (z − 3)/(−2)."],
["Find the angle between the lines (x − 2)/2 = (y − 1)/5 = (z + 3)/(−3) and (x + 2)/(−1) = (y − 4)/8 = (z − 5)/4.","b₁ = (2, 5, −3), b₂ = (−1, 8, 4). b₁·b₂ = −2 + 40 − 12 = 26. |b₁| = √38, |b₂| = 9. cos θ = 26/(9√38)."],
["Find k so that the lines (x − 1)/(−3) = (y − 2)/(2k) = (z − 3)/2 and (x − 1)/(3k) = (y − 1)/1 = (z − 6)/(−5) are perpendicular.","−3(3k) + 2k(1) + 2(−5) = 0 ⇒ −9k + 2k − 10 = 0 ⇒ k = −10/7."],
["Find the shortest distance between r = (î + 2ĵ + k̂) + λ(î − ĵ + k̂) and r = (2î − ĵ − k̂) + μ(2î + ĵ + 2k̂).","a₂ − a₁ = î − 3ĵ − 2k̂. b₁ × b₂ = î(−2 − 1) − ĵ(2 − 2) + k̂(1 + 2) = −3î + 3k̂, magnitude 3√2. (b₁ × b₂)·(a₂ − a₁) = −3 + 0 − 6 = −9. d = 9/(3√2) = 3/√2 units."],
["Find the distance between the parallel lines r = î + 2ĵ − 4k̂ + λ(2î + 3ĵ + 6k̂) and r = 3î + 3ĵ − 5k̂ + μ(2î + 3ĵ + 6k̂).","a₂ − a₁ = 2î + ĵ − k̂. b × (a₂ − a₁) = î(−3 − 6) − ĵ(−2 − 12) + k̂(2 − 6) = −9î + 14ĵ − 4k̂, magnitude √(81 + 196 + 16) = √293. |b| = 7. d = √293/7 units."],
]);

NC("math",11,null,`
## Linear programming problem (LPP)
- Maximise or minimise a linear objective Z = ax + by subject to linear inequalities (constraints) and x, y ≥ 0.
## Graphical method
- Draw each constraint line; shade the region satisfying all constraints: the feasible region.
- Corner point method: the optimal value occurs at a corner of the feasible region. Evaluate Z at each corner.
- Bounded region: max and min both exist. Unbounded region: check by drawing ax + by > M (for max) or < m (for min); if that half-plane has no common point with the region, the value found is the answer.
- If two corners give the same optimal value, every point on the segment joining them is optimal.
## Old book only
- Diet, manufacturing and transportation problem types as separate topics.
`,[
["Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.","Corners: (0, 0), (4, 0), (0, 4). Z = 0, 12, 16. Maximum Z = 16 at (0, 4)."],
["Minimise Z = −3x + 4y subject to x + 2y ≤ 8, 3x + 2y ≤ 12, x, y ≥ 0.","Corners: (0, 0), (4, 0), (2, 3), (0, 4). Z = 0, −12, 6, 16. Minimum Z = −12 at (4, 0)."],
["Maximise Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x, y ≥ 0.","Intersection: solve 3x + 5y = 15 and 5x + 2y = 10 ⇒ x = 20/19, y = 45/19. Corners: (0, 0), (2, 0), (20/19, 45/19), (0, 3). Z = 0, 10, 235/19 ≈ 12.37, 9. Maximum 235/19 at (20/19, 45/19)."],
["Minimise Z = 3x + 5y subject to x + 3y ≥ 3, x + y ≥ 2, x, y ≥ 0.","Feasible region is unbounded. Corners: (3, 0), (3/2, 1/2), (0, 2). Z = 9, 7, 10. Smallest is 7. Check: does 3x + 5y < 7 meet the region? No, so the minimum is 7 at (3/2, 1/2)."],
["What is a feasible region? What is an optimal solution?","The feasible region is the common region of all constraints, including x, y ≥ 0. Every point in it is a feasible solution. A feasible point that gives the best (max or min) value of the objective function is the optimal solution."],
["Why does the optimum occur at a corner point?","The objective Z = ax + by is linear, so its level lines are parallel straight lines. Sliding such a line across a convex feasible region, the last point it touches (for max or min) is always a corner (or an edge joining two corners)."],
]);

NC("math",12,null,`
## Conditional probability
- P(E|F) = P(E ∩ F)/P(F), P(F) ≠ 0.
- Multiplication rule: P(E ∩ F) = P(F)P(E|F).
## Independent events
- E and F independent ⇔ P(E ∩ F) = P(E)P(F). Then their complements are independent too.
- Independent ≠ mutually exclusive (exclusive events with positive probability are never independent).
## Total probability and Bayes' theorem
- If E₁, …, Eₙ partition the sample space: P(A) = Σ P(Eᵢ)P(A|Eᵢ).
- Bayes: P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σ P(Eⱼ)P(A|Eⱼ). Used to "reverse" conditions (which bag/machine was it?).
## Random variables
- Probability distribution: values xᵢ with pᵢ ≥ 0, Σpᵢ = 1.
- Mean (expectation) E(X) = Σxᵢpᵢ.
## Old book only
- Variance of a random variable; Bernoulli trials and binomial distribution.
`,[
["Given P(E) = 0.6, P(F) = 0.3, P(E ∩ F) = 0.2, find P(E|F) and P(F|E).","P(E|F) = 0.2/0.3 = 2/3. P(F|E) = 0.2/0.6 = 1/3."],
["A die is thrown twice and the sum is 6. What is the probability that a 4 appeared at least once?","Sum 6: (1,5), (2,4), (3,3), (4,2), (5,1): 5 outcomes. Those with a 4: (2,4), (4,2). Probability = 2/5."],
["A and B are independent with P(A) = 0.3, P(B) = 0.4. Find P(A ∩ B), P(A ∪ B), P(A|B).","P(A ∩ B) = 0.12. P(A ∪ B) = 0.3 + 0.4 − 0.12 = 0.58. P(A|B) = P(A) = 0.3 (independent)."],
["Bag I has 3 red and 4 black balls, bag II has 5 red and 6 black. A bag is chosen at random and a ball drawn is red. Find the probability it came from bag II.","P(I) = P(II) = 1/2. P(R|I) = 3/7, P(R|II) = 5/11. P(II|R) = (1/2)(5/11)/[(1/2)(3/7) + (1/2)(5/11)] = (5/11)/(3/7 + 5/11) = (35/77)/(68/77) = 35/68."],
["A factory has machines A, B, C making 50%, 30%, 20% of bolts, with 2%, 3%, 4% defective. A bolt is defective. Find the probability it came from A.","P(D) = 0.5 × 0.02 + 0.3 × 0.03 + 0.2 × 0.04 = 0.010 + 0.009 + 0.008 = 0.027. P(A|D) = 0.010/0.027 = 10/27."],
["Find the mean number of heads in three tosses of a fair coin.","X = 0, 1, 2, 3 with probabilities 1/8, 3/8, 3/8, 1/8. E(X) = 0 + 3/8 + 6/8 + 3/8 = 12/8 = 1.5."],
["Can two events be both mutually exclusive and independent?","Only if one of them has probability 0. Mutually exclusive means P(A ∩ B) = 0; independent needs P(A ∩ B) = P(A)P(B). Both together force P(A)P(B) = 0."],
["Find the probability distribution of the number of doublets in three throws of a pair of dice.","P(doublet) = 6/36 = 1/6. Using independent trials: P(0) = (5/6)³ = 125/216; P(1) = 3(1/6)(5/6)² = 75/216; P(2) = 3(1/6)²(5/6) = 15/216; P(3) = 1/216."],
]);
