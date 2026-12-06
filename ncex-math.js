/* NCERT Class 12 Maths: selected textbook exercise questions (reworded) with worked solutions. */
NCEXADD("math",0,[
["1.1","Check whether R = {(a, b) : a ≤ b²} on the set of real numbers is reflexive, symmetric or transitive.","Not reflexive: a = ½ gives ½ ≤ ¼, false. Not symmetric: (1, 4) ∈ R since 1 ≤ 16, but (4, 1) ∉ R since 4 ≤ 1 is false. Not transitive: (3, 2) ∈ R (3 ≤ 4) and (2, 1.5) ∈ R (2 ≤ 2.25), but (3, 1.5) ∉ R since 3 ≤ 2.25 is false."],
["1.1","Show that R = {(a, b) : |a − b| is even} on A = {1, 2, 3, 4, 5} is an equivalence relation. Show that elements of {1, 3, 5} are related to each other and none of them to an element of {2, 4}.","Reflexive: |a − a| = 0 is even. Symmetric: |a − b| = |b − a|. Transitive: if a − b and b − c are even, a − c = (a − b) + (b − c) is even. Odd minus odd is even, so 1, 3, 5 are related; odd minus even is odd, so none of them is related to 2 or 4."],
["1.1","Let R on the set of integers Z be defined by a R b if a − b is divisible by 5. Show that R is an equivalence relation.","a − a = 0 is divisible by 5 (reflexive). If 5 | (a − b) then 5 | (b − a) (symmetric). If 5 | (a − b) and 5 | (b − c), then 5 | (a − c) (transitive). Hence an equivalence relation."],
["1.2","Show that f : R → R, f(x) = 3 − 4x is one-one and onto.","One-one: 3 − 4x₁ = 3 − 4x₂ ⇒ x₁ = x₂. Onto: for any y, x = (3 − y)/4 is real and f(x) = 3 − (3 − y) = y. So f is bijective."],
["1.2","Is f : N → N, f(x) = x² one-one? Is it onto?","One-one: x₁² = x₂² ⇒ x₁ = x₂ since both are natural numbers. Not onto: 2 ∈ N has no natural square root, so it has no pre-image."],
["1.2","Show that f : R → R, f(x) = x² is neither one-one nor onto.","f(1) = f(−1) = 1, so not one-one. −1 has no pre-image (x² ≥ 0), so not onto."]]);
NCEXADD("math",1,[
["2.1","Find the principal value of sin⁻¹(−1/2).","The principal range is [−π/2, π/2]. sin(−π/6) = −1/2, so sin⁻¹(−1/2) = −π/6."],
["2.1","Find the principal value of cos⁻¹(−1/2).","Range [0, π]. cos(2π/3) = −1/2, so the value is 2π/3."],
["2.1","Find tan⁻¹(1) + cos⁻¹(−1/2) + sin⁻¹(−1/2).","π/4 + 2π/3 − π/6 = (3π + 8π − 2π)/12 = 9π/12 = 3π/4."],
["2.2","Find the value of sin⁻¹(sin 2π/3).","2π/3 is outside [−π/2, π/2]. sin 2π/3 = sin(π − 2π/3) = sin(π/3), so the value is π/3."],
["2.2","Find tan⁻¹(√3) − sec⁻¹(−2).","tan⁻¹√3 = π/3; sec⁻¹(−2) = π − sec⁻¹(2) = π − π/3 = 2π/3. Answer: π/3 − 2π/3 = −π/3."]]);
NCEXADD("math",2,[
["3.2","If A = [[2, 4], [3, 2]] and B = [[1, 3], [−2, 5]], find A + B and A − B.","A + B = [[3, 7], [1, 7]]; A − B = [[1, 1], [5, −3]]."],
["3.2","Find AB if A = [[1, −2, 3], [−4, 2, 5]] and B = [[2, 3], [4, 5], [2, 1]].","Row 1: (2 − 8 + 6, 3 − 10 + 3) = (0, −4). Row 2: (−8 + 8 + 10, −12 + 10 + 5) = (10, 3). AB = [[0, −4], [10, 3]]."],
["3.3","Express A = [[3, 5], [1, −1]] as the sum of a symmetric and a skew-symmetric matrix.","P = ½(A + Aᵀ) = ½[[6, 6], [6, −2]] = [[3, 3], [3, −1]] (symmetric). Q = ½(A − Aᵀ) = ½[[0, 4], [−4, 0]] = [[0, 2], [−2, 0]] (skew). A = P + Q."],
["3.4","Find the inverse of [[2, −1], [−1, 1]] (if it exists), using elementary operations or the formula.","|A| = 2 − 1 = 1. A⁻¹ = (1/|A|)[[1, 1], [1, 2]] = [[1, 1], [1, 2]]."],
["3.2","If A = [[3, −2], [4, −2]], find k so that A² = kA − 2I.","A² = [[1, −2], [4, −4]]. kA − 2I = [[3k − 2, −2k], [4k, −2k − 2]]. Comparing: −2k = −2 ⇒ k = 1. Check: 3(1) − 2 = 1 ✓."]]);
NCEXADD("math",3,[
["4.1","Evaluate the determinant |2 4; −5 −1|.","2(−1) − 4(−5) = −2 + 20 = 18."],
["4.2","Find the area of the triangle with vertices (1, 0), (6, 0), (4, 3).","Area = ½|1(0 − 3) + 6(3 − 0) + 4(0 − 0)| = ½|−3 + 18| = 15/2 square units."],
["4.3","Find the adjoint of [[1, 2], [3, 4]].","Swap the diagonal and change the signs of the others: adj A = [[4, −2], [−3, 1]]."],
["4.4","Solve 2x + 5y = 1, 3x + 2y = 7 using matrices.","A = [[2, 5], [3, 2]], |A| = 4 − 15 = −11, A⁻¹ = (−1/11)[[2, −5], [−3, 2]]. X = A⁻¹B = (−1/11)[[2 − 35], [−3 + 14]] = (−1/11)[[−33], [11]] = [[3], [−1]]. So x = 3, y = −1."],
["4.4","Examine the consistency of x + 2y = 2 and 2x + 3y = 3.","|A| = 3 − 4 = −1 ≠ 0, so A⁻¹ exists and the system has a unique solution: consistent. (x = 0, y = 1.)"]]);
NCEXADD("math",4,[
["5.1","Find k so that f(x) = kx² (x ≤ 2), 3 (x > 2) is continuous at x = 2.","Left limit = f(2) = 4k; right limit = 3. Continuity needs 4k = 3, so k = 3/4."],
["5.2","Differentiate sin(x² + 5) with respect to x.","Chain rule: cos(x² + 5) × 2x = 2x cos(x² + 5)."],
["5.3","Find dy/dx if 2x + 3y = sin y.","2 + 3 dy/dx = cos y dy/dx ⇒ dy/dx (cos y − 3) = 2 ⇒ dy/dx = 2/(cos y − 3)."],
["5.5","Differentiate xˣ with respect to x.","y = xˣ ⇒ log y = x log x ⇒ (1/y) dy/dx = log x + 1 ⇒ dy/dx = xˣ(1 + log x)."],
["5.6","If x = a cos θ, y = a sin θ, find dy/dx.","dx/dθ = −a sin θ, dy/dθ = a cos θ ⇒ dy/dx = −cot θ."],
["5.7","Find the second derivative of y = x³ log x.","y′ = 3x² log x + x²; y″ = 6x log x + 3x + 2x = 6x log x + 5x = x(5 + 6 log x)."]]);
NCEXADD("math",5,[
["6.1","Find the rate of change of the area of a circle with respect to its radius r when r = 5 cm.","A = πr², dA/dr = 2πr = 10π cm²/cm."],
["6.2","Show that f(x) = 3x + 17 is increasing on R.","f′(x) = 3 > 0 for all x, so f is strictly increasing on R."],
["6.2","Find the intervals where f(x) = 2x² − 3x is increasing or decreasing.","f′(x) = 4x − 3. Increasing on (3/4, ∞), decreasing on (−∞, 3/4)."],
["6.3","Find the maximum and minimum values of f(x) = (2x − 1)² + 3.","Minimum 3 at x = ½ (square ≥ 0). No maximum, since f grows without bound."],
["6.3","Find two positive numbers whose sum is 24 and whose product is maximum.","x + y = 24, P = x(24 − x). P′ = 24 − 2x = 0 ⇒ x = 12; P″ = −2 < 0. Numbers: 12 and 12."]]);
NCEXADD("math",6,[
["7.1","Find ∫(ax² + bx + c) dx.","ax³/3 + bx²/2 + cx + C."],
["7.2","Evaluate ∫ 2x/(1 + x²) dx.","Put t = 1 + x², dt = 2x dx: ∫ dt/t = log|t| = log(1 + x²) + C."],
["7.3","Evaluate ∫ sin² x dx.","sin² x = (1 − cos 2x)/2 ⇒ x/2 − (sin 2x)/4 + C."],
["7.6","Evaluate ∫ x sin x dx.","By parts with u = x: −x cos x + ∫cos x dx = −x cos x + sin x + C."],
["7.9","Evaluate ∫₀^{π/2} cos 2x dx.","[sin 2x / 2] from 0 to π/2 = (sin π − sin 0)/2 = 0."],
["7.11","Evaluate ∫₀^{π/2} √(sin x)/(√(sin x) + √(cos x)) dx.","Let I be the integral. Using ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx, I = ∫ √cos x/(√cos x + √sin x) dx. Adding: 2I = ∫₀^{π/2} 1 dx = π/2 ⇒ I = π/4."]]);
NCEXADD("math",7,[
["8.1","Find the area of the region bounded by y² = x, x = 1, x = 4 and the x-axis in the first quadrant.","Area = ∫₁⁴ √x dx = (2/3)[x^{3/2}]₁⁴ = (2/3)(8 − 1) = 14/3 square units."],
["8.1","Find the area enclosed by the ellipse x²/16 + y²/9 = 1.","Area = 4 ∫₀⁴ (3/4)√(16 − x²) dx = 3[x√(16 − x²)/2 + 8 sin⁻¹(x/4)]₀⁴ = 3 × 8 × π/2 = 12π (= πab)."],
["8.1","Find the area of the region bounded by y = x², y = 4 and the y-axis in the first quadrant.","Area = ∫₀⁴ √y dy = (2/3)[y^{3/2}]₀⁴ = (2/3)(8) = 16/3 square units."],
["8.1","Find the area of the circle x² + y² = 4 using integration.","4 ∫₀² √(4 − x²) dx = 4[x√(4 − x²)/2 + 2 sin⁻¹(x/2)]₀² = 4 × π = 4π (= πr²)."]]);
NCEXADD("math",8,[
["9.1","Find the order and degree of (d²y/dx²)² + cos(dy/dx) = 0.","Order 2 (highest derivative). Degree not defined, because the equation is not a polynomial in dy/dx (cos term)."],
["9.4","Solve dy/dx = (1 + x²)(1 + y²).","∫dy/(1 + y²) = ∫(1 + x²) dx ⇒ tan⁻¹ y = x + x³/3 + C."],
["9.4","Solve dy/dx = e^{x + y}.","e^{−y} dy = eˣ dx ⇒ −e^{−y} = eˣ + C, i.e. eˣ + e^{−y} = C."],
["9.5","Solve the homogeneous equation (x² + xy) dy = (x² + y²) dx.","Put y = vx: v + x dv/dx = (1 + v²)/(1 + v) ⇒ x dv/dx = (1 − v)/(1 + v). Separate: ∫(1 + v)/(1 − v) dv = ∫dx/x ⇒ −v − 2 log|1 − v| = log|x| + C. With v = y/x: (x − y)² = Cx e^{−y/x}."],
["9.6","Solve dy/dx + 2y = sin x.","IF = e^{2x}. y e^{2x} = ∫e^{2x} sin x dx = e^{2x}(2 sin x − cos x)/5 + C ⇒ y = (2 sin x − cos x)/5 + C e^{−2x}."]]);
NCEXADD("math",9,[
["10.2","Find the unit vector in the direction of a = î + ĵ + 2k̂.","|a| = √6; â = (î + ĵ + 2k̂)/√6."],
["10.3","Find the angle between a = î − 2ĵ + 3k̂ and b = 3î − 2ĵ + k̂.","a·b = 3 + 4 + 3 = 10; |a| = |b| = √14. cos θ = 10/14 = 5/7, θ = cos⁻¹(5/7)."],
["10.3","Find the projection of a = 2î + 3ĵ + 2k̂ on b = î + 2ĵ + k̂.","a·b = 2 + 6 + 2 = 10; |b| = √6. Projection = 10/√6 = (5/3)√6."],
["10.4","Find |a × b| if a = î − 7ĵ + 7k̂ and b = 3î − 2ĵ + 2k̂.","a × b = î(−14 + 14) − ĵ(2 − 21) + k̂(−2 + 21) = 19ĵ + 19k̂. |a × b| = 19√2."],
["10.4","Find the area of the triangle with vertices A(1, 1, 2), B(2, 3, 5), C(1, 5, 5).","AB = î + 2ĵ + 3k̂, AC = 4ĵ + 3k̂. AB × AC = −6î − 3ĵ + 4k̂, magnitude √61. Area = ½√61."]]);
NCEXADD("math",10,[
["11.1","Find the direction cosines of a line making equal angles with the axes.","l = m = n and l² + m² + n² = 1 ⇒ l = ±1/√3. Direction cosines: ±(1/√3, 1/√3, 1/√3)."],
["11.2","Find the angle between the lines r = 3î + 2ĵ − 4k̂ + λ(î + 2ĵ + 2k̂) and r = 5î − 2ĵ + μ(3î + 2ĵ + 6k̂).","b₁·b₂ = 3 + 4 + 12 = 19; |b₁| = 3, |b₂| = 7. cos θ = 19/21, θ = cos⁻¹(19/21)."],
["11.2","Find the shortest distance between r = (î + 2ĵ + k̂) + λ(î − ĵ + k̂) and r = (2î − ĵ − k̂) + μ(2î + ĵ + 2k̂).","a₂ − a₁ = î − 3ĵ − 2k̂; b₁ × b₂ = −3î + 0ĵ + 3k̂, |b₁ × b₂| = 3√2. (a₂ − a₁)·(b₁ × b₂) = −3 − 6 = −9. Distance = 9/(3√2) = 3/√2."],
["11.2","Show that the line through (1, −1, 2) and (3, 4, −2) is perpendicular to the line through (0, 3, 2) and (3, 5, 6).","Direction ratios: (2, 5, −4) and (3, 2, 4). Dot product: 6 + 10 − 16 = 0, so they are perpendicular."]]);
NCEXADD("math",11,[
["12.1","Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.","Corner points: (0, 0) → 0, (4, 0) → 12, (0, 4) → 16. Maximum Z = 16 at (0, 4)."],
["12.1","Minimise Z = −3x + 4y subject to x + 2y ≤ 8, 3x + 2y ≤ 12, x, y ≥ 0.","Corners: (0, 0) → 0, (4, 0) → −12, (2, 3) → 6, (0, 4) → 16. Minimum Z = −12 at (4, 0)."],
["12.1","Maximise Z = 5x + 3y subject to 3x + 5y ≤ 15, 5x + 2y ≤ 10, x, y ≥ 0.","Corners: (0, 0) → 0, (2, 0) → 10, (0, 3) → 9, (20/19, 45/19) → 235/19. Maximum Z = 235/19 at (20/19, 45/19)."]]);
NCEXADD("math",12,[
["13.1","If P(A) = 0.8, P(B) = 0.5 and P(B|A) = 0.4, find P(A ∩ B) and P(A|B).","P(A ∩ B) = P(A)P(B|A) = 0.32. P(A|B) = 0.32/0.5 = 0.64."],
["13.2","Two cards are drawn one after another without replacement. Find the probability that both are black.","26/52 × 25/51 = 25/102."],
["13.2","A and B are independent with P(A) = 0.3 and P(B) = 0.4. Find P(A ∩ B) and P(A ∪ B).","P(A ∩ B) = 0.12; P(A ∪ B) = 0.3 + 0.4 − 0.12 = 0.58."],
["13.3","Bag I has 3 red and 4 black balls; bag II has 5 red and 6 black balls. One ball, drawn at random from a randomly chosen bag, is red. Find the probability it came from bag II.","P(R|I) = 3/7, P(R|II) = 5/11. Bayes: (½ × 5/11)/(½ × 3/7 + ½ × 5/11) = (5/11)/(3/7 + 5/11) = (35/77)/(68/77) = 35/68."],
["13.4","Find the mean of the number obtained on throwing a fair die.","E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3.5."]]);
