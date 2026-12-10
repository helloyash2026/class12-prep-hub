/* Class 10 Mathematics (CBSE 2026-27, NCERT rationalised book). Original notes and questions. */
XS("m10",{cls:"10",name:"Maths",total:"80 theory + 20 internal",color:"#c2410c",dark:"#fb923c",board:[80,180],
pattern:[["A","MCQ and Assertion–Reason","mcq",20,1],["B","Very short answer","sa2",5,2],["C","Short answer","sa3",6,3],["D","Long answer","la",4,5],["E","Case study","case",3,4]],
cols:["Theory","Practised","Revised"],
units:[["Number Systems",6,["Real Numbers"]],
["Algebra",20,["Polynomials","Pair of Linear Equations in Two Variables","Quadratic Equations","Arithmetic Progressions"]],
["Coordinate Geometry",6,["Coordinate Geometry"]],
["Geometry",15,["Triangles","Circles"]],
["Trigonometry",12,["Introduction to Trigonometry","Some Applications of Trigonometry"]],
["Mensuration",10,["Areas Related to Circles","Surface Areas and Volumes"]],
["Statistics and Probability",11,["Statistics","Probability"]]],
facts:[["HCF × LCM","= product of the two numbers (only for two numbers)"],["Zeroes of ax² + bx + c","α + β = −b/a · αβ = c/a"],["Quadratic formula","x = [−b ± √(b² − 4ac)] / 2a · D = b² − 4ac"],["Nature of roots","D > 0 two distinct · D = 0 equal · D < 0 no real roots"],["Lines a₁x+b₁y+c₁=0, a₂x+b₂y+c₂=0","a₁/a₂ ≠ b₁/b₂ unique · a₁/a₂ = b₁/b₂ = c₁/c₂ infinite · a₁/a₂ = b₁/b₂ ≠ c₁/c₂ none"],["AP nth term","aₙ = a + (n − 1)d"],["AP sum","Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)"],["Distance formula","√[(x₂ − x₁)² + (y₂ − y₁)²]"],["Section formula (m:n)","((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n))"],["Trig identities","sin²A + cos²A = 1 · 1 + tan²A = sec²A · 1 + cot²A = cosec²A"],["Tangent length","√(d² − r²)"],["Sector","Area = (θ/360)πr² · Arc = (θ/360)2πr"],["Cone","l = √(r² + h²) · CSA = πrl · V = ⅓πr²h"],["Sphere / hemisphere","4πr², 4/3πr³ · CSA 2πr², TSA 3πr², V 2/3πr³"],["Mode (grouped)","l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h"],["Median (grouped)","l + [(n/2 − cf)/f] × h"],["Empirical relation","3 Median = Mode + 2 Mean"],["Probability","P(E) = favourable/total · P(E) + P(not E) = 1"]],
tips:["Write the formula first, then substitute: CBSE gives step marks.","Draw a neat, labelled figure for every geometry, trigonometry and mensuration question.","In word problems, say what x stands for and check the answer makes sense (no negative lengths or ages).","Basic and Standard Maths have the same chapters; Standard has harder questions. Practise the level your school chose.","Calculators are not allowed: practise arithmetic with fractions and √3 ≈ 1.732 by hand."],
notes:[
`## Fundamental Theorem of Arithmetic
- Every composite number can be written as a product of primes in exactly one way (only the order can change).
- HCF: multiply the smallest power of each common prime factor. LCM: multiply the greatest power of every prime factor present.
- For two numbers a and b: HCF × LCM = a × b. This does not hold for three numbers.
- Example: 96 = 2⁵ × 3 and 404 = 2² × 101, so HCF = 2² = 4 and LCM = 2⁵ × 3 × 101 = 9696.
## Irrational numbers
- Key fact: if a prime p divides a², then p divides a.
- Proof that √2 is irrational: assume √2 = a/b with a, b co-prime. Then 2b² = a², so 2 divides a; write a = 2c, then b² = 2c², so 2 divides b too. Both share 2: contradiction.
- The same method proves √3, √5 and √p (p prime) irrational.
- A non-zero rational plus, minus, times or divided by an irrational gives an irrational: 5 − √3, 2√5, 7/√2.`,
`## Zeroes of a polynomial
- A zero of p(x) is a number k with p(k) = 0. On the graph of y = p(x) it is where the curve meets the x-axis.
- A polynomial of degree n has at most n zeroes: linear 1, quadratic at most 2 (graph is a parabola), cubic at most 3.
- Count zeroes from a graph by counting the points where it cuts or touches the x-axis.
## Zeroes and coefficients
- For ax² + bx + c with zeroes α and β: α + β = −b/a and αβ = c/a.
- A quadratic with sum S and product P of zeroes: k(x² − Sx + P), where k is any non-zero constant.
- Useful: α² + β² = (α + β)² − 2αβ; 1/α + 1/β = (α + β)/αβ.`,
`## Graphs and consistency
- Pair: a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.
- a₁/a₂ ≠ b₁/b₂: lines intersect, exactly one solution (consistent).
- a₁/a₂ = b₁/b₂ = c₁/c₂: lines coincide, infinitely many solutions (dependent, consistent).
- a₁/a₂ = b₁/b₂ ≠ c₁/c₂: lines are parallel, no solution (inconsistent).
## Algebraic methods
- Substitution: get one variable from one equation and put it in the other.
- Elimination: multiply to make the coefficients of one variable equal, then add or subtract.
- Word problems: ages, fractions, two-digit numbers (10x + y), boats (downstream u + v, upstream u − v), fixed charge plus rate.
- Always check the answer in both original equations.`,
`## Solving quadratic equations
- Standard form ax² + bx + c = 0 with a ≠ 0.
- Factorisation: split the middle term into two numbers whose sum is b and product is ac.
- Quadratic formula: x = [−b ± √(b² − 4ac)] / 2a.
## Nature of roots
- Discriminant D = b² − 4ac.
- D > 0: two distinct real roots. D = 0: two equal real roots, each −b/2a. D < 0: no real roots.
- "Equal roots" questions: set D = 0 and solve for k.
- Word problems: rectangle area, speed and time, consecutive integers; reject a root that does not fit the situation.`,
`## nth term
- An AP: a, a + d, a + 2d, … where d = a₂ − a₁ is the common difference (can be negative or zero).
- nth term aₙ = a + (n − 1)d. nth term from the end = l − (n − 1)d, where l is the last term.
- To check if a number is a term: solve a + (n − 1)d = number; n must be a positive whole number.
## Sum of n terms
- Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).
- aₙ = Sₙ − Sₙ₋₁.
- Sum of the first n natural numbers = n(n + 1)/2.
- Three numbers in AP are best taken as a − d, a, a + d.`,
`## Distance formula
- Distance between (x₁, y₁) and (x₂, y₂) = √[(x₂ − x₁)² + (y₂ − y₁)²]. From the origin: √(x² + y²).
- Uses: show three points are collinear (AB + BC = AC), or a figure is a square, rhombus, rectangle or isosceles triangle by comparing sides and diagonals.
## Section formula
- Point dividing the join of A(x₁, y₁) and B(x₂, y₂) internally in m : n = ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
- Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2). Points of trisection: ratios 1 : 2 and 2 : 1.
- To find the ratio in which the x-axis divides AB, take ratio k : 1 and put the y-coordinate = 0 (y-axis: x = 0).
- Diagonals of a parallelogram bisect each other: use equal midpoints to find a missing vertex.`,
`## Similar triangles
- Similar figures have the same shape: corresponding angles are equal and corresponding sides are in the same ratio. All congruent figures are similar, not the other way round.
- Basic Proportionality Theorem (Thales): a line drawn parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio. Its converse is also true.
## Criteria for similarity
- AAA (or AA): two pairs of equal angles.
- SSS: all three pairs of sides in the same ratio.
- SAS: one pair of equal angles and the sides including them in the same ratio.
- Write similar triangles in matching vertex order (△ABC ~ △PQR means A ↔ P, B ↔ Q, C ↔ R).`,
`## Tangent to a circle
- A tangent meets the circle at exactly one point (point of contact). A secant cuts it at two points. A circle has infinitely many tangents.
- Theorem 1: the tangent at any point is perpendicular to the radius through the point of contact.
- Theorem 2: the two tangents drawn from an external point are equal in length.
## Results to use
- Tangent length from a point at distance d from the centre: √(d² − r²).
- The angle between two tangents from an external point and the angle they subtend at the centre add up to 180°.
- A quadrilateral circumscribing a circle: AB + CD = AD + BC.`,
`## Trigonometric ratios
- In right △ABC (right angle at B), for angle A: sin A = BC/AC, cos A = AB/AC, tan A = BC/AB.
- cosec A = 1/sin A, sec A = 1/cos A, cot A = 1/tan A. Also tan A = sin A/cos A.
- Given one ratio, draw the triangle, find the third side with Pythagoras, then write the others.
## Standard values
- sin 0°, 30°, 45°, 60°, 90° = 0, 1/2, 1/√2, √3/2, 1. cos is the same list reversed.
- tan 0°, 30°, 45°, 60° = 0, 1/√3, 1, √3; tan 90° is not defined.
## Identities
- sin²A + cos²A = 1; 1 + tan²A = sec²A; 1 + cot²A = cosec²A.
- To prove an identity, start from the harder side and convert everything to sin and cos.`,
`## Heights and distances
- Line of sight: from the eye to the object. Angle of elevation: object above eye level. Angle of depression: object below.
- Angle of depression from A to B equals the angle of elevation from B to A (alternate angles).
- Method: draw the figure, mark the right angle, choose tan when height and distance are involved.
- Values: tan 30° = 1/√3, tan 45° = 1, tan 60° = √3, and √3 ≈ 1.732.
- Two-angle problems: make two equations in the same unknown height, then eliminate.`,
`## Circle, sector and segment
- Circumference = 2πr; area = πr².
- Sector of angle θ: area = (θ/360) × πr²; arc length = (θ/360) × 2πr.
- Minor segment = area of sector − area of triangle OAB. For θ = 60°, triangle area = (√3/4)r²; for θ = 90°, it is r²/2.
- Major sector/segment = area of circle − minor sector/segment.
- Use π = 22/7 when r is a multiple of 7, otherwise 3.14, unless the question says.`,
`## Formulas
- Cuboid: TSA = 2(lb + bh + hl), V = lbh. Cube: TSA = 6a², V = a³.
- Cylinder: CSA = 2πrh, TSA = 2πr(r + h), V = πr²h.
- Cone: slant height l = √(r² + h²), CSA = πrl, TSA = πr(l + r), V = ⅓πr²h.
- Sphere: SA = 4πr², V = 4/3 πr³. Hemisphere: CSA = 2πr², TSA = 3πr², V = 2/3 πr³.
## Combined solids
- Surface area: add only the surfaces you can see; the joined circles are hidden.
- Volume: add the volumes; subtract any part that is scooped out.
- Toy (cone on hemisphere), capsule (cylinder + 2 hemispheres), tent (cylinder + cone) are the common shapes.`,
`## Mean of grouped data
- Class mark x = (lower + upper limit)/2.
- Direct: mean = Σfx/Σf. Assumed mean: a + Σfd/Σf (d = x − a). Step deviation: a + (Σfu/Σf) × h (u = d/h).
## Mode and median
- Modal class has the highest frequency. Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
- Median class: first class whose cumulative frequency reaches n/2. Median = l + [(n/2 − cf)/f] × h.
- cf is the cumulative frequency of the class before the median class.
- Empirical relation: 3 Median = Mode + 2 Mean.`,
`## Theoretical probability
- P(E) = number of outcomes favourable to E / total number of equally likely outcomes.
- 0 ≤ P(E) ≤ 1. Sure event: 1. Impossible event: 0. P(E) + P(not E) = 1.
- Elementary events (single outcomes) of an experiment add up to 1.
## Common experiments
- One coin: 2 outcomes; two coins: 4 (HH, HT, TH, TT).
- One die: 6 outcomes; two dice: 36 outcome pairs (sum 7 comes 6 times).
- Pack of 52 cards: 4 suits of 13; 26 red and 26 black; 12 face cards (J, Q, K); 4 aces.
- Read carefully: "at least one", "not more than", "a prime number" (2, 3, 5 on a die).`],
bank:[
[0,"mcq",1,"The HCF of 96 and 404 is:",["2","4","8","12"],1,"96 = 2⁵ × 3, 404 = 2² × 101. Common prime 2 with smallest power 2² = 4."],
[0,"mcq",1,"If HCF(26, 91) = 13, then LCM(26, 91) is:",["182","91","2366","338"],0,"LCM = (26 × 91)/13 = 182."],
[0,"ar",2,"Assertion (A): 5 + √3 is an irrational number.<br>Reason (R): The sum of a rational and an irrational number is irrational.",0,0,"5 is rational and √3 irrational, so their sum is irrational. R is true and explains A."],
[0,"sa3",2,"Prove that √5 is irrational.","Assume √5 = a/b with a, b co-prime integers, b ≠ 0. Then 5b² = a², so 5 divides a², hence 5 divides a. Let a = 5c. Then 5b² = 25c², so b² = 5c² and 5 divides b. So 5 divides both a and b, contradicting that they are co-prime. Hence √5 is irrational."],
[0,"sa2",1,"Find the LCM and HCF of 6 and 20 by prime factorisation.","6 = 2 × 3, 20 = 2² × 5. HCF = 2, LCM = 2² × 3 × 5 = 60. Check: 2 × 60 = 120 = 6 × 20."],
[1,"mcq",1,"The sum and product of the zeroes of x² − 3x − 10 are:",["3 and −10","−3 and 10","3 and 10","−3 and −10"],0,"Sum = −b/a = 3, product = c/a = −10 (zeroes 5 and −2)."],
[1,"mcq",2,"A quadratic polynomial whose zeroes are 2 and −3 is:",["x² + x − 6","x² − x − 6","x² + x + 6","x² − 5x + 6"],0,"Sum = −1, product = −6, so x² − (−1)x + (−6) = x² + x − 6."],
[1,"mcq",1,"The graph of y = p(x) cuts the x-axis at 3 points. The number of zeroes of p(x) is:",["1","2","3","0"],2,"Each meeting point with the x-axis is a zero."],
[1,"sa3",2,"If α and β are the zeroes of x² − 5x + 6, find α² + β².","α + β = 5, αβ = 6. α² + β² = (α + β)² − 2αβ = 25 − 12 = 13."],
[2,"mcq",1,"The pair 2x + 3y = 7 and 4x + 6y = 14 has:",["a unique solution","no solution","infinitely many solutions","exactly two solutions"],2,"2/4 = 3/6 = 7/14, so the lines coincide."],
[2,"mcq",2,"For which value of k do kx + 2y = 5 and 3x + y = 1 have a unique solution?",["k = 6 only","any k ≠ 6","k = 3 only","no value of k"],1,"Unique solution needs k/3 ≠ 2/1, i.e. k ≠ 6."],
[2,"sa3",2,"Solve by elimination: 3x + 4y = 10 and 2x − 2y = 2.","Multiply the second by 2: 4x − 4y = 4. Add to the first: 7x = 14, so x = 2. Then 2(2) − 2y = 2 gives y = 1. Solution: x = 2, y = 1."],
[2,"la",3,"A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours it goes 40 km upstream and 55 km downstream. Find the speed of the stream and of the boat in still water.","Let upstream speed = u and downstream speed = v (km/h). 30/u + 44/v = 10 and 40/u + 55/v = 13. Put p = 1/u, q = 1/v: 30p + 44q = 10, 40p + 55q = 13. Solving: p = 1/5, q = 1/11, so u = 5, v = 11. Boat speed = (u + v)/2 = 8 km/h, stream speed = (v − u)/2 = 3 km/h."],
[3,"mcq",1,"The discriminant of 2x² − 4x + 3 = 0 is:",["−8","8","4","−4"],0,"D = b² − 4ac = 16 − 24 = −8, so there are no real roots."],
[3,"mcq",2,"For equal roots of x² + kx + 9 = 0, k must be:",["±3","±6","±9","0"],1,"D = k² − 36 = 0, so k = ±6."],
[3,"ar",2,"Assertion (A): x² + 4x + 5 = 0 has no real roots.<br>Reason (R): A quadratic has no real roots when its discriminant is negative.",0,0,"D = 16 − 20 = −4 < 0. R is true and explains A."],
[3,"sa3",2,"Solve 2x² − 7x + 3 = 0 by factorisation.","Product ac = 6, sum b = −7: split −7x = −6x − x. 2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3). So x = 1/2 or x = 3."],
[3,"la",3,"The length of a rectangular field is 3 m more than its breadth and its area is 180 m². Find its dimensions.","Let breadth = x m, length = x + 3 m. x(x + 3) = 180 ⇒ x² + 3x − 180 = 0 ⇒ (x + 15)(x − 12) = 0. x = 12 (x = −15 rejected). Breadth 12 m, length 15 m."],
[4,"mcq",1,"The 10th term of the AP 2, 7, 12, … is:",["47","45","52","50"],0,"a₁₀ = 2 + 9 × 5 = 47."],
[4,"mcq",2,"The sum of the first 20 odd natural numbers is:",["400","200","420","380"],0,"Sum of first n odd numbers = n² = 400."],
[4,"sa3",2,"Which term of the AP 3, 8, 13, … is 78?","aₙ = 3 + (n − 1)5 = 78 ⇒ (n − 1)5 = 75 ⇒ n = 16. 78 is the 16th term."],
[4,"case",2,"Case study: Riya saves ₹50 in the first week of the year and increases her saving by ₹10 every week. (i) How much does she save in the 10th week? (ii) In which week does she save ₹200? (iii) How much has she saved in total after 20 weeks?","It is an AP with a = 50, d = 10. (i) a₁₀ = 50 + 9 × 10 = ₹140. (ii) 50 + (n − 1)10 = 200 ⇒ n = 16, the 16th week. (iii) S₂₀ = 20/2 [100 + 19 × 10] = 10 × 290 = ₹2,900."],
[5,"mcq",1,"The distance between (2, 3) and (5, 7) is:",["5","7","25","√7"],0,"√[(5−2)² + (7−3)²] = √(9 + 16) = 5."],
[5,"mcq",2,"The point dividing the join of (−1, 7) and (4, −3) in the ratio 2 : 3 is:",["(1, 3)","(2, 3)","(1, 2)","(3, 1)"],0,"x = (2×4 + 3×(−1))/5 = 1, y = (2×(−3) + 3×7)/5 = 3."],
[5,"sa3",2,"Find the ratio in which the x-axis divides the line segment joining (1, −5) and (−4, 5).","Take ratio k : 1. y-coordinate = (5k − 5)/(k + 1) = 0 ⇒ k = 1. Ratio 1 : 1 (the x-axis bisects it); the point is (−3/2, 0)."],
[6,"mcq",1,"In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 2 cm, DB = 3 cm, AE = 4 cm, then EC =",["6 cm","5 cm","4 cm","8 cm"],0,"By BPT, AD/DB = AE/EC ⇒ 2/3 = 4/EC ⇒ EC = 6 cm."],
[6,"mcq",1,"Which is NOT a similarity criterion for triangles?",["AA","SSS","SAS","SSA"],3,"AA (AAA), SSS and SAS are the criteria; SSA is not."],
[6,"la",3,"State and prove the Basic Proportionality Theorem.","Statement: if a line is drawn parallel to one side of a triangle to meet the other two sides at distinct points, it divides those sides in the same ratio. Proof: In △ABC let DE ∥ BC. Join BE and CD; draw EN ⊥ AB and DM ⊥ AC. ar(ADE)/ar(BDE) = AD/DB (same height EN) and ar(ADE)/ar(CDE) = AE/EC (same height DM). △BDE and △CDE are on the same base DE between the same parallels, so their areas are equal. Hence AD/DB = AE/EC."],
[7,"mcq",1,"A tangent PQ at P meets a line through the centre O at Q. If OP = 5 cm and OQ = 13 cm, then PQ is:",["12 cm","8 cm","√194 cm","18 cm"],0,"OP ⊥ PQ, so PQ = √(13² − 5²) = 12 cm."],
[7,"mcq",2,"Two tangents from an external point make an angle of 70° with each other. The angle they subtend at the centre is:",["110°","70°","140°","35°"],0,"The angle between the tangents and the angle at the centre are supplementary: 180° − 70° = 110°."],
[7,"sa3",2,"Prove that the lengths of tangents drawn from an external point to a circle are equal.","Let P be outside a circle with centre O; PA and PB are tangents. In △OAP and △OBP: OA = OB (radii), OP is common, ∠OAP = ∠OBP = 90° (radius ⊥ tangent). By RHS, △OAP ≅ △OBP, so PA = PB."],
[8,"mcq",1,"If sin A = 3/5, then cos A (A acute) is:",["4/5","3/4","5/4","4/3"],0,"cos A = √(1 − 9/25) = 4/5."],
[8,"mcq",1,"The value of sin 30° + cos 60° is:",["1","1/2","√3","0"],0,"1/2 + 1/2 = 1."],
[8,"ar",2,"Assertion (A): sec²A − tan²A = 1 for every acute angle A.<br>Reason (R): 1 + tan²A = sec²A.",0,0,"Rearranging R gives A directly, so R explains A."],
[8,"sa3",2,"Prove that (1 + tan²A)/(1 + cot²A) = tan²A.","(1 + tan²A)/(1 + cot²A) = sec²A/cosec²A = (1/cos²A)/(1/sin²A) = sin²A/cos²A = tan²A."],
[9,"mcq",1,"A ladder makes 60° with the ground and its foot is 2 m from the wall. The ladder's length is:",["4 m","2√3 m","2 m","4√3 m"],0,"cos 60° = 2/l ⇒ l = 4 m."],
[9,"sa3",2,"From a point 30 m away from the foot of a tower, the angle of elevation of the top is 30°. Find the height of the tower.","tan 30° = h/30 ⇒ h = 30/√3 = 10√3 m ≈ 17.32 m."],
[9,"la",3,"From the top of a 75 m lighthouse, the angles of depression of two ships on the same side, one behind the other, are 30° and 45°. Find the distance between the ships.","Nearer ship (45°): distance = 75/tan 45° = 75 m. Farther ship (30°): distance = 75/tan 30° = 75√3 m. Distance between them = 75√3 − 75 = 75(√3 − 1) ≈ 54.9 m."],
[10,"mcq",1,"The area of a sector of angle 90° of a circle of radius 14 cm is (π = 22/7):",["154 cm²","616 cm²","77 cm²","308 cm²"],0,"(90/360) × (22/7) × 14 × 14 = 154 cm²."],
[10,"mcq",2,"The length of an arc of angle 60° in a circle of radius 21 cm is:",["22 cm","44 cm","66 cm","11 cm"],0,"(60/360) × 2 × (22/7) × 21 = 22 cm."],
[10,"sa3",3,"A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the minor segment (π = 3.14).","Sector = (90/360) × 3.14 × 100 = 78.5 cm². Triangle = ½ × 10 × 10 = 50 cm². Segment = 28.5 cm²."],
[11,"mcq",1,"The total surface area of a hemisphere of radius r is:",["2πr²","3πr²","4πr²","πr²"],1,"Curved 2πr² plus flat circle πr² = 3πr²."],
[11,"mcq",2,"A cone and a cylinder have the same base and height. The ratio of their volumes is:",["1 : 3","3 : 1","1 : 2","2 : 3"],0,"Cone ⅓πr²h : cylinder πr²h = 1 : 3."],
[11,"la",3,"A toy is a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find its total surface area (π = 22/7).","Cone height = 15.5 − 3.5 = 12 cm, slant l = √(12² + 3.5²) = 12.5 cm. CSA of cone = πrl = (22/7)(3.5)(12.5) = 137.5 cm². CSA of hemisphere = 2πr² = 2(22/7)(12.25) = 77 cm². Total = 214.5 cm²."],
[12,"mcq",1,"If mean = 24 and median = 26, the mode by the empirical relation is:",["30","22","28","32"],0,"Mode = 3 Median − 2 Mean = 78 − 48 = 30."],
[12,"mcq",1,"The class mark of the class 10–25 is:",["17.5","15","12.5","35"],0,"(10 + 25)/2 = 17.5."],
[12,"la",2,"Find the mean of: class 0–10 (f 5), 10–20 (8), 20–30 (15), 30–40 (16), 40–50 (6).","Class marks 5, 15, 25, 35, 45. Σf = 50. Σfx = 25 + 120 + 375 + 560 + 270 = 1350. Mean = 1350/50 = 27."],
[13,"mcq",1,"A die is thrown once. The probability of getting a prime number is:",["1/2","1/3","2/3","1/6"],0,"Primes 2, 3, 5: 3 out of 6 = 1/2."],
[13,"mcq",2,"One card is drawn from a well-shuffled pack of 52. The probability that it is a red face card is:",["3/26","3/13","1/26","6/13"],0,"Red face cards = 6. 6/52 = 3/26."],
[13,"ar",1,"Assertion (A): The probability of an event can be 1.2.<br>Reason (R): For any event E, 0 ≤ P(E) ≤ 1.",0,3,"A is false because probability cannot exceed 1; R is true."],
[13,"case",2,"Case study: Two dice are thrown together at a fair. (i) How many outcomes are possible? (ii) Find P(sum = 8). (iii) Find P(doublet).","(i) 6 × 6 = 36. (ii) Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 outcomes, P = 5/36. (iii) Doublets (1,1) … (6,6) = 6, P = 6/36 = 1/6."]
]});

/* ---------- Class 10 Maths: fresh numerical questions ---------- */
(function(){if(!window.C11)return;const {R,pick,shuf,N,F,I,gcd,Q}=C11,S="m10";
const W3=(a,c)=>{const A=String(a),o=[];const add=v=>{v=String(v);if(v!==A&&!o.includes(v)&&o.length<3)o.push(v)};c.forEach(add);if(o.length<3){const m=A.match(/^([−-]?\d+(?:\.\d+)?)(.*)$/);if(m){const n=parseFloat(m[1].replace("−","-")),u=m[2],f=x=>{x=+x.toFixed(2);return (x<0?"−"+(-x):String(x))+u};[n+1,n-1,n+2,n*2,n+10,n-2].forEach(x=>add(f(x)))}}let k=2;while(o.length<3)o.push(A+" ("+(k++)+")");return o};
const P2=[2,3,5,7];
Q(S,0,d=>{const p=shuf(P2).slice(0,2),a=Math.pow(p[0],R(1,3))*Math.pow(p[1],R(0,2)),b=Math.pow(p[0],R(1,2))*Math.pow(p[1],R(1,2))*pick([1,1,11,13]);const h=gcd(a,b),l=a*b/h;return {q:`Find the HCF of ${a} and ${b}.`,ans:String(h),w:W3(h,[l,a,b,h*2,Math.max(1,h/2)]),sol:`Prime factorise both numbers and take the smallest power of each common prime: HCF = ${h}. (LCM = ${a}×${b}/${h} = ${l}.)`}});
Q(S,0,d=>{const h=pick([2,3,4,5,6,7,8,9,12]),x=pick([2,3,4,5,6,8,9]),y=R(2,9);if(gcd(x,y)!==1)return {q:`Two numbers have HCF ${h} and LCM ${h*x*7}. One number is ${h*x}. Find the other.`,ans:String(h*7),w:W3(h*7,[h*x,h*7*x,7,h+7]),sol:`Other = HCF × LCM ÷ first = ${h}×${h*x*7}/${h*x} = ${h*7}.`};const a=h*x,b=h*y,l=h*x*y;return {q:`The HCF of two numbers is ${h} and their LCM is ${l}. If one number is ${a}, find the other.`,ans:String(b),w:W3(b,[l/h,a,h*y*2,l-a]),sol:`HCF × LCM = product of the numbers ⇒ other = ${h} × ${l} ÷ ${a} = ${b}.`}});
Q(S,1,d=>{let r1=R(-6,6),r2=R(-6,6);if(r1===0)r1=3;const a=d>2?pick([1,2,3]):1,b=-a*(r1+r2),c=a*r1*r2;const poly=`${a===1?"":a}x² ${b<0?"−":"+"} ${Math.abs(b)}x ${c<0?"−":"+"} ${Math.abs(c)}`;const sum=F(-b,a),prod=F(c,a);return pick([{q:`Find the sum of the zeroes of ${poly}.`,ans:sum,w:W3(sum,[F(b,a),prod,F(c,a*2),I(r1)]),sol:`Sum = −b/a = ${sum}. (Zeroes are ${I(r1)} and ${I(r2)}.)`},{q:`Find the product of the zeroes of ${poly}.`,ans:prod,w:W3(prod,[F(-c,a),sum,F(b,a),I(r1*r2+1)]),sol:`Product = c/a = ${prod}. (Zeroes are ${I(r1)} and ${I(r2)}.)`}])});
Q(S,2,d=>{const x=R(-5,8),y=R(-5,8);let a1=R(1,5),b1=R(1,5),a2=R(1,5),b2=-R(1,5);if(a1*b2===a2*b1)a2++;const c1=a1*x+b1*y,c2=a2*x+b2*y,eq=(a,b,c)=>`${a}x ${b<0?"−":"+"} ${Math.abs(b)}y = ${I(c)}`;return {q:`Solve ${eq(a1,b1,c1)} and ${eq(a2,b2,c2)}. Find the value of x + y.`,ans:I(x+y),w:W3(I(x+y),[I(x-y),I(x),I(y),I(x+y+1)]),sol:`Eliminate one variable: x = ${I(x)}, y = ${I(y)}, so x + y = ${I(x+y)}.`}});
Q(S,3,d=>{const p=R(-7,7),q=R(-7,7),b=-(p+q),c=p*q,D=b*b-4*c,eq=`x² ${b<0?"−":"+"} ${Math.abs(b)}x ${c<0?"−":"+"} ${Math.abs(c)} = 0`;return pick([{q:`Find the discriminant of ${eq}.`,ans:String(D),w:W3(D,[b*b+4*c,D+4,-D||8,b*b]),sol:`D = b² − 4ac = ${b*b} − ${4*c} = ${D}.`},{q:`Find the larger root of ${eq}.`,ans:I(Math.max(p,q)),w:W3(I(Math.max(p,q)),[I(Math.min(p,q)),I(-Math.max(p,q)),I(p+q),I(Math.max(p,q)+1)]),sol:`Factorise: (x ${p<0?"+":"−"} ${Math.abs(p)})(x ${q<0?"+":"−"} ${Math.abs(q)}) = 0, roots ${I(p)} and ${I(q)}. Larger root ${I(Math.max(p,q))}.`}])});
Q(S,3,d=>{const k=R(1,9)*2;return {q:`For what positive value of k does x² − ${k}x + c = 0 have equal roots? Find c.`,ans:String(k*k/4),w:W3(k*k/4,[k*k,k*2,k/2,k*k/2]),sol:`Equal roots: D = ${k*k} − 4c = 0 ⇒ c = ${k*k/4}.`}});
Q(S,4,d=>{const a=R(-10,20),dd=R(-6,9)||3,n=R(8,30),an=a+(n-1)*dd;return {q:`Find the ${n}th term of the AP ${I(a)}, ${I(a+dd)}, ${I(a+2*dd)}, …`,ans:I(an),w:W3(I(an),[I(a+n*dd),I(a+(n-2)*dd),I(an+a),I(n*dd)]),sol:`aₙ = a + (n − 1)d = ${I(a)} + ${n-1}×${I(dd)} = ${I(an)}.`}});
Q(S,4,d=>{const a=R(1,15),dd=R(1,7),n=R(10,25),Sn=n*(2*a+(n-1)*dd)/2;return {q:`Find the sum of the first ${n} terms of the AP ${a}, ${a+dd}, ${a+2*dd}, …`,ans:String(Sn),w:W3(Sn,[n*(a+(n-1)*dd),Sn+n,n*(2*a+n*dd)/2,Sn-dd]),sol:`Sₙ = n/2[2a + (n − 1)d] = ${n}/2 × [${2*a} + ${(n-1)*dd}] = ${Sn}.`}});
Q(S,5,d=>{const t=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),x1=R(-5,5),y1=R(-5,5),sx=pick([1,-1]),sy=pick([1,-1]),x2=x1+sx*t[0],y2=y1+sy*t[1];return {q:`Find the distance between (${I(x1)}, ${I(y1)}) and (${I(x2)}, ${I(y2)}).`,ans:`${t[2]} units`,w:W3(`${t[2]} units`,[`${t[0]+t[1]} units`,`${t[2]*t[2]} units`,`${t[2]+1} units`,`${Math.abs(t[0]-t[1])} units`]),sol:`√[(${t[0]})² + (${t[1]})²] = √${t[2]*t[2]} = ${t[2]}.`}});
Q(S,5,d=>{const m=R(1,4);let n=R(1,4);if(n===m)n=m%4+1;const x1=R(-6,6),y1=R(-6,6),px=R(-6,6),py=R(-6,6);const x2=x1+(px-x1)*(m+n)/m,y2=y1+(py-y1)*(m+n)/m;if(!Number.isInteger(x2)||!Number.isInteger(y2))return {q:`Find the midpoint of the segment joining (${I(x1)}, ${I(y1)}) and (${I(x1+2*m)}, ${I(y1+2*n)}).`,ans:`(${I(x1+m)}, ${I(y1+n)})`,w:W3(`(${I(x1+m)}, ${I(y1+n)})`,[`(${I(m)}, ${I(n)})`,`(${I(x1+2*m)}, ${I(y1)})`,`(${I(x1-m)}, ${I(y1-n)})`]),sol:`Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) = (${I(x1+m)}, ${I(y1+n)}).`};return {q:`Find the point that divides the join of A(${I(x1)}, ${I(y1)}) and B(${I(x2)}, ${I(y2)}) in the ratio ${m} : ${n}.`,ans:`(${I(px)}, ${I(py)})`,w:W3(`(${I(px)}, ${I(py)})`,[`(${I((x1+x2)/2)}, ${I((y1+y2)/2)})`,`(${I(py)}, ${I(px)})`,`(${I(px+1)}, ${I(py-1)})`,`(${I(px-1)}, ${I(py+2)})`,`(${I(-px)}, ${I(py)})`]),sol:`x = (${m}×${I(x2)} + ${n}×${I(x1)})/${m+n} = ${I(px)}, y = (${m}×${I(y2)} + ${n}×${I(y1)})/${m+n} = ${I(py)}.`}});
Q(S,8,d=>{const T={0:["0","1","0"],30:["1/2","√3/2","1/√3"],45:["1/√2","1/√2","1"],60:["√3/2","1/2","√3"]},a=pick([30,45,60]),f=pick([0,1,2]),nm=["sin","cos","tan"][f],ans=T[a][f];return {q:`Write the value of ${nm} ${a}°.`,ans,w:W3(ans,["1/2","√3/2","1/√2","√3","1/√3","1"]),sol:`Standard value: ${nm} ${a}° = ${ans}.`}});
Q(S,8,d=>{const t=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]);return {q:`If sin A = ${t[0]}/${t[2]} (A acute), find tan A.`,ans:`${t[0]}/${t[1]}`,w:W3(`${t[0]}/${t[1]}`,[`${t[1]}/${t[0]}`,`${t[1]}/${t[2]}`,`${t[2]}/${t[1]}`,`${t[0]}/${t[2]}`]),sol:`Opposite ${t[0]}, hypotenuse ${t[2]}, so adjacent = √(${t[2]}² − ${t[0]}²) = ${t[1]}. tan A = ${t[0]}/${t[1]}.`}});
Q(S,9,d=>{const dd=R(2,12)*5,a=pick([30,45,60]),ans=a===45?`${dd} m`:a===60?`${dd}√3 m`:`${dd}/√3 m (≈ ${(dd/1.732).toFixed(2)} m)`;return {q:`The angle of elevation of the top of a tower from a point ${dd} m away from its foot is ${a}°. Find the height of the tower.`,ans,w:W3(ans,[`${dd} m`,`${dd}√3 m`,`${dd}/√3 m (≈ ${(dd/1.732).toFixed(2)} m)`,`${dd*2} m`]),sol:`tan ${a}° = h/${dd} ⇒ h = ${dd} × tan ${a}° = ${ans}.`}});
Q(S,10,d=>{const r=7*R(1,4),t=pick([30,45,60,90,120,180]),A=Math.round(t/360*22/7*r*r*100)/100;return {q:`Find the area of a sector of angle ${t}° in a circle of radius ${r} cm. (π = 22/7)`,ans:`${A} cm²`,w:W3(`${A} cm²`,[`${Math.round(t/360*2*22/7*r*100)/100} cm²`,`${Math.round(22/7*r*r)} cm²`,`${A*2} cm²`,`${Math.round(A/2*100)/100} cm²`]),sol:`Area = (θ/360)πr² = (${t}/360) × (22/7) × ${r}² = ${A} cm².`}});
Q(S,11,d=>{const r=7*R(1,3),h=R(2,10)*3,sh=pick(["cylinder","cone","hemisphere","sphere"]);let V,f;if(sh==="cylinder"){V=22/7*r*r*h;f=`πr²h`}else if(sh==="cone"){V=22/7*r*r*h/3;f=`⅓πr²h`}else if(sh==="sphere"){V=4/3*22/7*r*r*r;f=`4/3 πr³`}else{V=2/3*22/7*r*r*r;f=`2/3 πr³`}V=Math.round(V*100)/100;const dim=sh==="cylinder"||sh==="cone"?` and height ${h} cm`:"";return {q:`Find the volume of a ${sh} of radius ${r} cm${dim}. (π = 22/7)`,ans:`${V} cm³`,w:W3(`${V} cm³`,[`${Math.round(V*3*100)/100} cm³`,`${Math.round(V/2*100)/100} cm³`,`${Math.round(V*1.5*100)/100} cm³`]),sol:`V = ${f} = ${V} cm³.`}});
Q(S,12,d=>{const mean=R(20,60),med=mean+R(-6,6);const mo=3*med-2*mean;return {q:`For a distribution, mean = ${mean} and median = ${med}. Use the empirical relation to find the mode.`,ans:String(mo),w:W3(mo,[3*mean-2*med,2*med-mean,(mean+med)/2,mo+2]),sol:`Mode = 3 Median − 2 Mean = ${3*med} − ${2*mean} = ${mo}.`}});
Q(S,12,d=>{const f=[R(2,9),R(3,12),R(5,15),R(2,10)],h=pick([10,20]),x=[0,1,2,3].map(i=>h/2+i*h),sf=f.reduce((a,b)=>a+b,0),sx=f.reduce((a,b,i)=>a+b*x[i],0),m=Math.round(sx/sf*100)/100;return {q:`Find the mean: classes 0–${h}, ${h}–${2*h}, ${2*h}–${3*h}, ${3*h}–${4*h} with frequencies ${f.join(", ")}.`,ans:String(m),w:W3(m,[Math.round(sx/4*100)/100,Math.round((m+h/2)*100)/100,Math.round((m-h/2)*100)/100,2*h]),sol:`Class marks ${x.join(", ")}. Σf = ${sf}, Σfx = ${sx}. Mean = ${sx}/${sf} = ${m}.`}});
Q(S,13,d=>{const r=R(2,9),g=R(2,9),b=R(1,8),t=r+g+b,c=pick([["red",r],["green",g],["blue",b]]);return {q:`A bag has ${r} red, ${g} green and ${b} blue balls. One ball is drawn at random. Find P(${c[0]}).`,ans:F(c[1],t),w:W3(F(c[1],t),[F(t-c[1],t),F(c[1],t-c[1]),F(1,3),F(c[1]+1,t)]),sol:`Favourable ${c[1]}, total ${t}: P = ${F(c[1],t)}.`}});
Q(S,13,d=>{const s=R(2,12),n=[0,0,1,2,3,4,5,6,5,4,3,2,1][s];return {q:`Two dice are thrown together. Find the probability that the sum is ${s}.`,ans:F(n,36),w:W3(F(n,36),[F(n,6),F(s,36),F(n+1,36),F(1,6)]),sol:`Pairs giving ${s}: ${n} out of 36 equally likely pairs, so P = ${F(n,36)}.`}});
})();
/* Class 10 Science (CBSE 2026-27, NCERT rationalised book). Original notes and questions. */
XS("sc10",{cls:"10",name:"Science",total:"80 theory + 20 internal",color:"#0f766e",dark:"#2dd4bf",board:[80,180],
pattern:[["A","MCQ and Assertion–Reason","mcq",20,1],["B","Very short answer","sa2",6,2],["C","Short answer","sa3",7,3],["D","Long answer","la",3,5],["E","Case-based","case",3,4]],
cols:["Read","Practised","Revised"],
units:[["Chemical Substances: Nature and Behaviour",25,["Chemical Reactions and Equations","Acids, Bases and Salts","Metals and Non-metals","Carbon and its Compounds"]],
["World of Living",25,["Life Processes","Control and Coordination","How do Organisms Reproduce?","Heredity"]],
["Natural Phenomena",12,["Light – Reflection and Refraction","The Human Eye and the Colourful World"]],
["Effects of Current",13,["Electricity","Magnetic Effects of Electric Current"]],
["Natural Resources",5,["Our Environment"]]],
facts:[["Mirror formula","1/v + 1/u = 1/f · m = −v/u · f = R/2"],["Lens formula","1/v − 1/u = 1/f · m = v/u"],["Power of a lens","P = 1/f (f in metres), unit dioptre (D)"],["Refractive index","n = c/v = sin i/sin r"],["Ohm's law","V = IR"],["Resistance","R = ρl/A"],["Series / parallel","Rs = R₁ + R₂ + … · 1/Rp = 1/R₁ + 1/R₂ + …"],["Electric power","P = VI = I²R = V²/R"],["Heating (Joule's law)","H = I²Rt"],["Commercial energy","1 kWh = 3.6 × 10⁶ J"],["pH","Below 7 acidic · 7 neutral · above 7 basic"],["Acid + base","→ salt + water (neutralisation)"],["Reactivity series (top)","K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au"],["Alkanes / alkenes / alkynes","CₙH₂ₙ₊₂ · CₙH₂ₙ · CₙH₂ₙ₋₂"],["Photosynthesis","6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O (light, chlorophyll)"],["Mendel's F2 ratios","Monohybrid 3 : 1 · dihybrid 9 : 3 : 3 : 1"],["10% law","Only about 10% of energy passes to the next trophic level"]],
tips:["Balance every chemical equation and write state symbols when asked.","Ray diagrams: use a ruler, put arrows on rays and follow the sign convention.","Biology answers score with labelled diagrams: heart, nephron, neuron, flower, human eye.","Numericals: write formula, substitute with units, then the answer with units.","Case-based questions: read the passage twice; the answers are usually inside it."],
notes:[
`## Chemical equations
- A chemical reaction changes substances into new ones: signs are change of state, colour, gas given off, temperature change or a precipitate.
- A balanced equation has equal atoms of each element on both sides (law of conservation of mass).
- State symbols: (s), (l), (g), (aq). Conditions such as heat or a catalyst go above the arrow.
## Types of reactions
- Combination: A + B → AB (CaO + H₂O → Ca(OH)₂, exothermic).
- Decomposition: AB → A + B by heat (CaCO₃ → CaO + CO₂), light (2AgCl → 2Ag + Cl₂) or electricity (electrolysis of water).
- Displacement: a more reactive metal pushes out a less reactive one (Fe + CuSO₄ → FeSO₄ + Cu).
- Double displacement: ions swap, often forming a precipitate (Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl).
- Redox: oxidation is gain of oxygen or loss of hydrogen; reduction is the opposite. CuO + H₂ → Cu + H₂O.
## Effects of oxidation
- Corrosion: metals are slowly eaten away (rust on iron, green coat on copper). Prevent by painting, oiling, galvanising.
- Rancidity: fats and oils get oxidised and smell bad. Prevent with antioxidants, airtight packing or nitrogen-filled packets.`,
`## Acids and bases
- Acids taste sour, turn blue litmus red and give H⁺ ions in water. Bases taste bitter, feel soapy, turn red litmus blue and give OH⁻ ions.
- Indicators: litmus, phenolphthalein (pink in base), methyl orange; olfactory indicators such as onion and clove oil.
- Acid + metal → salt + H₂ (pop test). Acid + metal carbonate → salt + CO₂ + water (lime water turns milky).
- Acid + base → salt + water (neutralisation). Dilute acids by adding acid to water, never water to acid.
## pH
- pH scale 0–14: below 7 acidic, 7 neutral, above 7 basic. Stronger acid, lower pH.
- Uses: stomach acid and antacids, tooth decay below pH 5.5, soil pH for crops, bee sting (acid) treated with baking soda.
## Important salts
- Bleaching powder CaOCl₂ (disinfecting water, bleaching).
- Baking soda NaHCO₃ (antacid, baking: releases CO₂ on heating).
- Washing soda Na₂CO₃·10H₂O (removes hardness of water, cleaning).
- Plaster of Paris CaSO₄·½H₂O; with water it sets into gypsum CaSO₄·2H₂O (plasters for fractures, toys).
- Common salt NaCl: raw material for NaOH, Cl₂ and H₂ by the chlor-alkali process.`,
`## Properties
- Metals: lustrous, malleable, ductile, good conductors, sonorous, mostly solid (mercury is a liquid). Non-metals are the opposite (graphite conducts; iodine is lustrous).
- Metal + oxygen → basic oxide; some oxides (Al₂O₃, ZnO) are amphoteric. Non-metal oxides are acidic or neutral.
- Very reactive metals (Na, K) react with cold water and are kept under kerosene.
- Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au.
## Ionic compounds
- Formed by transfer of electrons (Na → Na⁺, Cl → Cl⁻). High melting points, conduct when molten or in water, soluble in water.
## Extraction of metals
- Low reactivity (Hg, Cu): heating the ore alone. Middle (Zn, Fe, Pb): roasting (sulphide ores) or calcination (carbonate ores), then reduction with carbon. High (Na, Mg, Al): electrolysis of the molten compound.
- Refining by electrolysis: impure metal is the anode, pure metal collects on the cathode.
- Corrosion is prevented by painting, galvanising (zinc coat), alloying (stainless steel).`,
`## Carbon and bonding
- Carbon has 4 valence electrons and forms covalent bonds by sharing. Catenation (chains) and tetravalency give millions of compounds.
- Saturated compounds have single bonds (alkanes); unsaturated have double or triple bonds (alkenes, alkynes).
- Homologous series: same functional group, successive members differ by CH₂; physical properties change gradually.
- Functional groups: alcohol −OH, aldehyde −CHO, ketone >C=O, carboxylic acid −COOH, halo −Cl/−Br.
## Reactions
- Combustion: burns to CO₂ and water with heat and light. Unsaturated compounds give a sooty flame.
- Oxidation: ethanol → ethanoic acid (alkaline KMnO₄ or acidified K₂Cr₂O₇).
- Addition: hydrogenation of vegetable oils with nickel catalyst. Substitution: methane + chlorine in sunlight.
- Ethanol + sodium gives hydrogen; ethanoic acid + ethanol (acid catalyst) gives an ester with a sweet smell (esterification).
## Soaps and detergents
- Soap molecules have an ionic head (water-loving) and a long hydrocarbon tail (oil-loving); they form micelles around dirt.
- Soap gives scum with hard water; detergents work even in hard water.`,
`## Nutrition
- Autotrophs make food by photosynthesis: light absorbed by chlorophyll, water split, CO₂ reduced to carbohydrate. Stomata let gases in and out.
- Human digestion: mouth (salivary amylase, starch → sugar), stomach (HCl, pepsin), small intestine (bile emulsifies fat; pancreatic and intestinal enzymes finish digestion; villi absorb).
## Respiration
- Glucose → pyruvate in the cytoplasm. With oxygen (mitochondria): CO₂ + water + a lot of energy (ATP). Without oxygen: ethanol + CO₂ (yeast) or lactic acid (muscles, cramps).
- Human lungs: alveoli give a large surface for gas exchange; haemoglobin carries oxygen.
## Transportation
- Heart has four chambers; double circulation keeps oxygenated and deoxygenated blood separate.
- Arteries carry blood away from the heart (thick walls), veins bring it back (valves), capillaries exchange materials.
- Plants: xylem carries water and minerals (pulled by transpiration); phloem carries food (translocation).
## Excretion
- Kidneys filter blood in nephrons: filtration in Bowman's capsule, then reabsorption of useful substances; urine goes to the bladder.
- Dialysis (artificial kidney) is used when kidneys fail. Plants remove waste through leaves, resins and gums.`,
`## Animals
- Nervous system: receptor → sensory neuron → spinal cord or brain → motor neuron → effector.
- Reflex action is quick and automatic; the path is the reflex arc, controlled by the spinal cord.
- Brain: forebrain (thinking, senses), midbrain, hindbrain (cerebellum: balance and posture; medulla: involuntary actions like breathing and heartbeat).
- Hormones: adrenaline (emergency), thyroxin (needs iodine; goitre), insulin (blood sugar; diabetes), growth hormone, testosterone and oestrogen (puberty).
- Feedback mechanism controls the amount of hormone released.
## Plants
- No nervous system; they respond to stimuli by growth (tropisms) or quick movement (touch-me-not).
- Phototropism (towards light), geotropism (roots down), hydrotropism, chemotropism (pollen tube).
- Plant hormones: auxin (growth towards light), gibberellin (stem growth), cytokinin (cell division), abscisic acid (inhibits growth, wilting).`,
`## Asexual reproduction
- One parent; offspring are nearly identical copies.
- Fission (Amoeba binary, Plasmodium multiple), fragmentation (Spirogyra), regeneration (Planaria), budding (Hydra, yeast), spore formation (Rhizopus), vegetative propagation (potato, Bryophyllum, rose cuttings).
- DNA copying always has small variations, which help species survive changes.
## Sexual reproduction in flowering plants
- Stamen (anther, filament) is male; pistil (stigma, style, ovary) is female.
- Pollination carries pollen to the stigma; fertilisation inside the ovule forms the zygote. Ovule becomes seed, ovary becomes fruit.
## Human reproduction
- Puberty brings changes caused by hormones.
- Male: testes make sperm and testosterone. Female: ovaries release an egg each month; fertilisation in the oviduct; the embryo grows in the uterus and is nourished through the placenta.
- Reproductive health: contraception (barrier, hormonal, surgical), protection from STIs, and the law against sex selection.`,
`## Heredity
- Variation arises in sexual reproduction; useful variations help survival.
- Mendel's pea experiments: dominant trait shows in F1 (tall); recessive reappears in F2. Monohybrid F2 ratio 3 : 1 (genotypes 1 : 2 : 1). Dihybrid F2 ratio 9 : 3 : 3 : 1.
- Genes are sections of DNA on chromosomes; each trait is controlled by a pair of genes (one from each parent).
## Sex determination in humans
- Women have XX, men have XY. Every egg carries X; a sperm carries X or Y.
- So the father's sperm decides the sex of the child: X sperm → girl, Y sperm → boy.`,
`## Reflection
- Laws: angle of incidence = angle of reflection; incident ray, reflected ray and normal lie in one plane.
- Concave mirror forms real or virtual images (torch reflectors, shaving mirrors); convex mirror always gives a virtual, erect, smaller image (rear-view mirrors).
- Sign convention: distances measured from the pole; along the incident light are positive.
- Mirror formula 1/v + 1/u = 1/f, f = R/2, magnification m = −v/u (negative m: real and inverted).
## Refraction
- Light bends when it changes medium: towards the normal entering a denser medium.
- Refractive index n = c/v = sin i/sin r (Snell's law). Glass ≈ 1.5, water ≈ 1.33.
- Glass slab: emergent ray is parallel to the incident ray but shifted sideways (lateral displacement).
- Convex lens converges, concave lens diverges. Lens formula 1/v − 1/u = 1/f, m = v/u.
- Power P = 1/f (f in metres), unit dioptre; convex positive, concave negative.`,
`## The human eye
- Cornea and lens form a real, inverted image on the retina; the iris and pupil control the light; ciliary muscles change the focal length (accommodation).
- Near point about 25 cm; far point infinity for a normal eye.
- Myopia (near-sightedness): image forms in front of the retina; corrected by a concave lens.
- Hypermetropia (far-sightedness): image behind the retina; corrected by a convex lens.
- Presbyopia: old age, weak ciliary muscles; bifocal lenses.
## Light in nature
- A prism splits white light into VIBGYOR (dispersion); violet bends most, red least.
- Rainbow: dispersion, refraction and internal reflection in raindrops; seen with the Sun behind you.
- Atmospheric refraction: stars twinkle, the Sun is seen about 2 minutes before sunrise and after sunset.
- Scattering: the sky is blue (fine particles scatter blue most); the Sun looks red at sunrise and sunset (light travels a longer path, blue is scattered away).`,
`## Current and potential difference
- Current I = Q/t (ampere). Potential difference V = W/Q (volt).
- Ohm's law: V = IR at constant temperature. The V–I graph is a straight line through the origin.
- Resistance R = ρl/A: grows with length, falls with area; ρ depends on the material (alloys have high ρ, used in heaters).
## Combining resistors
- Series: Rs = R₁ + R₂ + R₃; same current flows through each.
- Parallel: 1/Rp = 1/R₁ + 1/R₂ + 1/R₃; same voltage across each; household wiring is parallel.
## Heating and power
- Joule's law: H = I²Rt. Used in heaters, irons, fuses (low melting point wire).
- Power P = VI = I²R = V²/R (watt). Energy in kWh = power (kW) × time (h); 1 kWh = 3.6 × 10⁶ J.`,
`## Magnetic field
- Field lines go from N to S outside a magnet; they never cross; closer lines mean a stronger field.
- A straight current-carrying wire makes circular field lines (right-hand thumb rule).
- A solenoid makes a field like a bar magnet; with a soft iron core it is an electromagnet.
## Force and motors
- A current-carrying conductor in a magnetic field feels a force; direction by Fleming's left-hand rule (forefinger field, middle finger current, thumb force).
- Used in electric motors, loudspeakers and fans.
## Domestic circuits
- Live wire (red/brown), neutral (black/blue), earth (green) — the earth wire protects from shocks in metal appliances.
- Fuse and MCB protect against overloading and short circuits. Separate circuits for high-power appliances.`,
`## Ecosystem
- Biotic (living) and abiotic (non-living) parts interact. Producers (green plants), consumers (herbivores, carnivores) and decomposers (bacteria, fungi).
- Food chain: grass → deer → tiger. Many chains linked form a food web.
- Trophic levels: only about 10% of energy passes to the next level (10% law), so food chains are short.
- Biological magnification: non-biodegradable pesticides collect in higher amounts at higher trophic levels.
## Environmental problems
- Ozone layer (O₃) in the upper atmosphere absorbs harmful UV rays; CFCs damage it (Montreal Protocol, 1987).
- Waste: biodegradable (broken down by microbes) and non-biodegradable (plastics, glass). Segregate waste; reduce, reuse, recycle.`],
bank:[
[0,"mcq",1,"Which is a decomposition reaction?",["CaCO₃ → CaO + CO₂","Fe + CuSO₄ → FeSO₄ + Cu","CaO + H₂O → Ca(OH)₂","NaOH + HCl → NaCl + H₂O"],0,"One substance breaks into two simpler ones on heating."],
[0,"mcq",1,"When iron nails are dipped in copper sulphate solution, the solution turns:",["Green","Blue","Colourless","Red"],0,"Iron displaces copper, forming green FeSO₄; brown copper coats the nails."],
[0,"ar",2,"Assertion (A): Chips packets are filled with nitrogen.<br>Reason (R): Nitrogen prevents the oxidation of oils and fats in the chips.",0,0,"N₂ is unreactive and keeps oxygen away, preventing rancidity. R explains A."],
[0,"sa3",2,"Balance the equation and name the type of reaction: Fe + H₂O → Fe₃O₄ + H₂.","3Fe + 4H₂O → Fe₃O₄ + 4H₂. Iron is oxidised and water is reduced: a redox (displacement) reaction, done with steam."],
[0,"sa2",1,"What is rancidity? Give two ways to prevent it.","Oxidation of fats and oils in food, which changes smell and taste. Prevent by adding antioxidants, packing in airtight containers or filling packets with nitrogen; refrigeration also helps."],
[1,"mcq",1,"A solution turns red litmus blue. Its pH is likely to be:",["10","1","4","5"],0,"Turning red litmus blue means it is basic, so pH > 7."],
[1,"mcq",1,"The chemical formula of baking soda is:",["NaHCO₃","Na₂CO₃","CaOCl₂","NaCl"],0,"Sodium hydrogencarbonate."],
[1,"mcq",2,"Plaster of Paris is obtained by heating:",["Gypsum at 373 K","Limestone","Washing soda","Bleaching powder"],0,"CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O at 373 K."],
[1,"ar",2,"Assertion (A): Tooth decay starts when the pH in the mouth falls below 5.5.<br>Reason (R): Tooth enamel is made of calcium phosphate, the hardest substance in the body.",0,1,"Both are true, but the reason decay starts is that acid below pH 5.5 corrodes enamel; R alone does not explain it."],
[1,"sa3",2,"Why should water never be added to concentrated acid? What is the safe method?","Mixing acid and water is highly exothermic. Adding water to acid can boil the mixture locally and splash acid out or crack the container. Safe method: add the acid slowly to water while stirring."],
[2,"mcq",1,"Which metal is a liquid at room temperature?",["Mercury","Sodium","Gallium","Aluminium"],0,"Mercury is the liquid metal."],
[2,"mcq",2,"Al₂O₃ reacts with both acids and bases. It is called:",["An amphoteric oxide","An acidic oxide","A basic oxide","A neutral oxide"],0,"Oxides that show both acidic and basic behaviour are amphoteric."],
[2,"sa3",2,"Show the formation of NaCl by the transfer of electrons.","Na (2, 8, 1) loses 1 electron → Na⁺ (2, 8). Cl (2, 8, 7) gains 1 electron → Cl⁻ (2, 8, 8). The oppositely charged ions attract to form the ionic compound Na⁺Cl⁻."],
[2,"la",3,"Explain how a metal of medium reactivity is extracted from its sulphide ore, using zinc as an example.","1. Concentration of the ore (remove gangue). 2. Roasting: heat ZnS strongly in air: 2ZnS + 3O₂ → 2ZnO + 2SO₂. 3. Reduction with carbon: ZnO + C → Zn + CO. 4. Refining by electrolysis: impure zinc as anode, pure zinc deposits on the cathode from a zinc salt solution."],
[3,"mcq",1,"The functional group in ethanoic acid is:",["−COOH","−OH","−CHO",">C=O"],0,"Carboxylic acids have −COOH."],
[3,"mcq",2,"Which of these is an unsaturated hydrocarbon?",["C₂H₄","C₂H₆","CH₄","C₃H₈"],0,"C₂H₄ (ethene) has a double bond; formula CₙH₂ₙ."],
[3,"sa3",2,"What is a homologous series? Give two characteristics.","A family of compounds with the same functional group and similar chemical properties. Successive members differ by CH₂ (14 u); physical properties such as boiling point change gradually."],
[3,"case",2,"Case study: Raju heats ethanol with concentrated sulphuric acid at 443 K and gets a gas that decolourises bromine water. (i) Name the gas. (ii) What role does sulphuric acid play? (iii) Why is bromine water decolourised?","(i) Ethene, C₂H₄. (ii) It is a dehydrating agent: it removes water from ethanol. (iii) Ethene is unsaturated; bromine adds across the double bond, so the orange colour disappears."],
[4,"mcq",1,"The site of photosynthesis in a cell is:",["Chloroplast","Mitochondria","Nucleus","Ribosome"],0,"Chlorophyll in chloroplasts absorbs light."],
[4,"mcq",1,"Which blood vessels carry blood away from the heart?",["Arteries","Veins","Capillaries","Lymph vessels"],0,"Arteries carry blood from the heart to organs."],
[4,"mcq",2,"The filtration unit of the kidney is the:",["Nephron","Neuron","Alveolus","Villus"],0,"Each kidney has about a million nephrons."],
[4,"sa3",2,"Why is double circulation important in humans?","Oxygenated and deoxygenated blood do not mix, so the body gets a highly efficient supply of oxygen. Warm-blooded animals need this much energy to keep a constant body temperature."],
[4,"la",3,"Describe how food is digested in the human alimentary canal.","Mouth: teeth chew food; salivary amylase turns starch into sugar. Stomach: HCl makes the medium acidic and kills germs; pepsin starts protein digestion; mucus protects the lining. Small intestine: bile from the liver emulsifies fats; pancreatic juice (trypsin, lipase, amylase) and intestinal juice complete digestion into glucose, amino acids, fatty acids and glycerol; villi absorb them into blood. Large intestine absorbs water; waste leaves through the anus."],
[5,"mcq",1,"Which part of the brain maintains posture and balance?",["Cerebellum","Cerebrum","Medulla","Hypothalamus"],0,"The cerebellum in the hindbrain."],
[5,"mcq",1,"Iodine is needed to make:",["Thyroxin","Insulin","Adrenaline","Growth hormone"],0,"Lack of iodine causes goitre."],
[5,"sa3",2,"What is a reflex arc? Draw a flow chart for it.","The pathway of a reflex action. Receptor (skin) → sensory neuron → spinal cord (relay neuron) → motor neuron → effector (muscle). It allows a quick automatic response without waiting for the brain."],
[5,"sa2",1,"Name the plant hormone that (a) promotes cell division (b) inhibits growth.","(a) Cytokinin. (b) Abscisic acid."],
[6,"mcq",1,"Budding is seen in:",["Hydra","Amoeba","Planaria","Spirogyra"],0,"Hydra grows a bud that separates as a new individual."],
[6,"mcq",2,"After fertilisation, the ovary develops into the:",["Fruit","Seed","Embryo","Endosperm"],0,"Ovary → fruit; ovule → seed."],
[6,"sa3",2,"Why is variation useful for a species but not always for an individual?","Variation means some individuals may survive a change in the environment (heat, disease), so the species survives. A single individual cannot choose its variations, and a variation may be harmful to it."],
[7,"mcq",1,"In Mendel's monohybrid cross, the F2 phenotypic ratio is:",["3 : 1","1 : 2 : 1","9 : 3 : 3 : 1","1 : 1"],0,"Three dominant-looking to one recessive."],
[7,"mcq",2,"A child gets an X chromosome from the father. The child is a:",["Girl","Boy","Could be either","Twin"],0,"Every egg has X, so X + X = girl."],
[7,"sa3",2,"How do Mendel's experiments show that traits may be dominant or recessive?","He crossed pure tall and pure dwarf pea plants. All F1 plants were tall, so tallness is dominant. Selfing F1 gave tall and dwarf in 3 : 1, showing the dwarf trait was present but hidden in F1: it is recessive."],
[8,"mcq",1,"The image formed by a convex mirror is always:",["Virtual, erect and smaller","Real and inverted","Virtual and larger","Real and same size"],0,"That is why it is used as a rear-view mirror."],
[8,"mcq",2,"An object is at 2F in front of a convex lens. The image is formed:",["At 2F on the other side, same size","At F","At infinity","Between F and 2F, larger"],0,"Object at 2F gives a real, inverted, same-size image at 2F."],
[8,"ar",2,"Assertion (A): A ray passing through the optical centre of a lens goes undeviated.<br>Reason (R): Near the optical centre, the lens behaves like a thin glass slab.",0,0,"The two faces are nearly parallel there, so the ray passes straight through. R explains A."],
[8,"sa3",2,"An object 4 cm tall is placed 25 cm in front of a concave mirror of focal length 15 cm. Find the position and size of the image.","u = −25, f = −15. 1/v = 1/f − 1/u = −1/15 + 1/25 = −2/75 ⇒ v = −37.5 cm (real, in front). m = −v/u = −1.5, so image height = −6 cm (inverted, 6 cm tall)."],
[9,"mcq",1,"Myopia is corrected by a:",["Concave lens","Convex lens","Bifocal lens","Cylindrical lens"],0,"A diverging lens moves the image back onto the retina."],
[9,"mcq",2,"The sky looks blue because:",["Fine particles scatter blue light more than red","Blue light is absorbed","Sea water reflects blue","Red light bends more"],0,"Shorter wavelengths are scattered most."],
[9,"sa3",2,"Why do stars twinkle but planets do not?","Starlight passes through layers of air with changing refractive index; since a star is a point source, its apparent position and brightness keep changing. A planet is much closer and acts as many point sources, so the changes average out."],
[10,"mcq",1,"The SI unit of resistance is:",["Ohm","Volt","Ampere","Watt"],0,"Ω (ohm)."],
[10,"mcq",2,"Three 6 Ω resistors are connected in parallel. The total resistance is:",["2 Ω","18 Ω","6 Ω","3 Ω"],0,"1/R = 3/6 ⇒ R = 2 Ω."],
[10,"sa3",2,"Why are alloys used in electric heaters instead of pure metals?","Alloys such as nichrome have high resistivity, so they produce more heat for the same current, and they do not oxidise (burn) easily at high temperature."],
[10,"la",3,"A bulb rated 100 W, 220 V is used for 5 hours a day for 30 days. Find its resistance, the current it draws and the energy cost at ₹6 per kWh.","R = V²/P = 48400/100 = 484 Ω. I = P/V = 100/220 ≈ 0.45 A. Energy = 0.1 kW × 5 h × 30 = 15 kWh. Cost = 15 × 6 = ₹90."],
[11,"mcq",1,"The direction of force on a current-carrying conductor in a magnetic field is given by:",["Fleming's left-hand rule","Right-hand thumb rule","Fleming's right-hand rule","Snell's law"],0,"Left-hand rule: forefinger field, middle finger current, thumb force."],
[11,"mcq",2,"The earth wire in household circuits:",["Protects users from electric shock","Carries the current","Is a backup live wire","Reduces the bill"],0,"It sends leakage current to the ground."],
[11,"sa3",2,"List two properties of magnetic field lines.","(1) They go from the north pole to the south pole outside a magnet and form closed loops. (2) No two lines cross, since the field has only one direction at a point. (3) Where lines are closer, the field is stronger."],
[12,"mcq",1,"Which of these is biodegradable?",["Paper","Plastic","Glass","Aluminium foil"],0,"Microbes can break down paper."],
[12,"mcq",2,"If a plant captures 10,000 J of energy, how much reaches a secondary consumer?",["100 J","1000 J","10 J","1 J"],0,"10% to the herbivore (1000 J), then 10% of that (100 J)."],
[12,"case",2,"Case study: DDT sprayed on crops was later found in large amounts in fish-eating birds. (i) What is this called? (ii) Why is the amount highest in birds? (iii) Suggest one way to reduce it.","(i) Biological magnification. (ii) DDT is non-biodegradable; it builds up at each trophic level and birds are at the top. (iii) Use biodegradable pesticides, integrated pest management or organic farming."]
]});

/* ---------- Class 10 Science: fresh numerical questions ---------- */
(function(){if(!window.C11)return;const {R,pick,N,F,Q}=C11,S="sc10";
const W3=(a,c)=>{const A=String(a),o=[];const add=v=>{v=String(v);if(v!==A&&!o.includes(v)&&o.length<3)o.push(v)};c.forEach(add);if(o.length<3){const m=A.match(/^([−-]?\d+(?:\.\d+)?)(.*)$/);if(m){const n=parseFloat(m[1].replace("−","-")),u=m[2],f=x=>{x=+x.toFixed(2);return (x<0?"−"+(-x):String(x))+u};[n+1,n-1,n+2,n*2,n+10,n-2].forEach(x=>add(f(x)))}}let k=2;while(o.length<3)o.push(A+" ("+(k++)+")");return o};
const r2=x=>Math.round(x*100)/100;
Q(S,8,d=>{const f=pick([10,12,15,20,30]),u=pick([15,20,25,30,40,60]).valueOf();if(u===f)return {q:`A concave mirror has focal length ${f} cm. Its radius of curvature is:`,ans:`${2*f} cm`,w:W3(`${2*f} cm`,[`${f/2} cm`,`${f} cm`,`${3*f} cm`]),sol:`R = 2f = ${2*f} cm.`};const v=1/(1/(-f)-1/(-u)),m=-v/(-u);return {q:`An object is ${u} cm in front of a concave mirror of focal length ${f} cm. Find the image distance (with sign).`,ans:`${r2(v)} cm`,w:W3(`${r2(v)} cm`,[`${r2(-v)} cm`,`${r2(v/2)} cm`,`${r2(v*1.5)} cm`]),sol:`u = −${u}, f = −${f}. 1/v = 1/f − 1/u ⇒ v = ${r2(v)} cm. ${v<0?"Real image, in front of the mirror":"Virtual image, behind the mirror"} (m = ${r2(m)}).`}});
Q(S,8,d=>{const f=pick([10,15,20,25,50]),u=pick([15,20,30,40,60,75]);if(u===f)return {q:`Find the power of a convex lens of focal length ${f} cm.`,ans:`+${r2(100/f)} D`,w:W3(`+${r2(100/f)} D`,[`−${r2(100/f)} D`,`+${f} D`,`+${r2(1/f)} D`]),sol:`P = 1/f(m) = 100/${f} = +${r2(100/f)} D.`};const v=1/(1/f+1/(-u));return {q:`An object is placed ${u} cm from a convex lens of focal length ${f} cm. Find the image distance (with sign).`,ans:`${r2(v)} cm`,w:W3(`${r2(v)} cm`,[`${r2(-v)} cm`,`${r2(v*2)} cm`,`${r2(f+u)} cm`]),sol:`u = −${u}, f = +${f}. 1/v = 1/f + 1/u = 1/${f} − 1/${u} ⇒ v = ${r2(v)} cm.`}});
Q(S,8,d=>{const n=pick([[1.5,"glass"],[1.33,"water"],[2.42,"diamond"],[1.65,"flint glass"]]),v=r2(3e8/n[0]/1e8);return {q:`The refractive index of ${n[1]} is ${n[0]}. Find the speed of light in it (c = 3 × 10⁸ m/s).`,ans:`${v} × 10⁸ m/s`,w:W3(`${v} × 10⁸ m/s`,[`${r2(3*n[0])} × 10⁸ m/s`,`3 × 10⁸ m/s`,`${r2(v/2)} × 10⁸ m/s`]),sol:`v = c/n = 3 × 10⁸/${n[0]} = ${v} × 10⁸ m/s.`}});
Q(S,10,d=>{const I=pick([0.5,1,1.5,2,2.5,3,4,5]),R0=pick([2,4,5,6,8,10,12,20]),V=r2(I*R0);return pick([{q:`A current of ${I} A flows through a ${R0} Ω resistor. Find the potential difference across it.`,ans:`${V} V`,w:W3(`${V} V`,[`${r2(I/R0)} V`,`${r2(R0/I)} V`,`${r2(V*2)} V`]),sol:`V = IR = ${I} × ${R0} = ${V} V.`},{q:`A ${V} V battery drives current through a ${R0} Ω resistor. Find the current.`,ans:`${I} A`,w:W3(`${I} A`,[`${r2(V*R0)} A`,`${r2(R0/V)} A`,`${r2(I*2)} A`]),sol:`I = V/R = ${V}/${R0} = ${I} A.`}])});
Q(S,10,d=>{const a=pick([2,3,4,6,8,12]),b=pick([3,4,6,12,24]),s=a+b,p=r2(a*b/(a+b));return pick([{q:`Resistors of ${a} Ω and ${b} Ω are connected in series. Find the total resistance.`,ans:`${s} Ω`,w:W3(`${s} Ω`,[`${p} Ω`,`${a*b} Ω`,`${Math.abs(a-b)||1} Ω`]),sol:`Rs = ${a} + ${b} = ${s} Ω.`},{q:`Resistors of ${a} Ω and ${b} Ω are connected in parallel. Find the total resistance.`,ans:`${p} Ω`,w:W3(`${p} Ω`,[`${s} Ω`,`${a*b} Ω`,`${r2(s/2)} Ω`]),sol:`1/Rp = 1/${a} + 1/${b} ⇒ Rp = ${a}×${b}/(${a}+${b}) = ${p} Ω.`}])});
Q(S,10,d=>{const P=pick([40,60,100,200,500,1000,1500,2000]),h=pick([2,3,4,5,6,8]),days=pick([10,15,30]),rate=pick([5,6,7,8]),E=r2(P/1000*h*days),cost=r2(E*rate);return {q:`An appliance of ${P} W runs ${h} hours a day for ${days} days. Electricity costs ₹${rate} per kWh. Find the cost.`,ans:`₹${cost}`,w:W3(`₹${cost}`,[`₹${r2(cost*10)}`,`₹${r2(E)}`,`₹${r2(P*h*days*rate)}`]),sol:`Energy = ${P/1000} kW × ${h} h × ${days} = ${E} kWh. Cost = ${E} × ${rate} = ₹${cost}.`}});
Q(S,10,d=>{const I=pick([1,2,3,4,5]),R0=pick([5,10,20,25,50]),t=pick([10,30,60,120]),H=I*I*R0*t;return {q:`A current of ${I} A flows through a ${R0} Ω wire for ${t} s. Find the heat produced.`,ans:`${H} J`,w:W3(`${H} J`,[`${I*R0*t} J`,`${H*2} J`,`${I*I*R0} J`]),sol:`H = I²Rt = ${I}² × ${R0} × ${t} = ${H} J.`}});
Q(S,10,d=>{const V=pick([220,230,12,6]),P=pick([60,100,500,1000,1100,2200]),I=r2(P/V),R0=r2(V*V/P);return pick([{q:`An appliance is rated ${P} W, ${V} V. Find the current it draws.`,ans:`${I} A`,w:W3(`${I} A`,[`${r2(V/P)} A`,`${r2(P*V)} A`,`${R0} A`]),sol:`I = P/V = ${P}/${V} = ${I} A.`},{q:`Find the resistance of an appliance rated ${P} W, ${V} V.`,ans:`${R0} Ω`,w:W3(`${R0} Ω`,[`${I} Ω`,`${r2(P/V/V)} Ω`,`${r2(R0*2)} Ω`]),sol:`R = V²/P = ${V*V}/${P} = ${R0} Ω.`}])});
Q(S,12,d=>{const E=pick([1000,5000,10000,20000,50000]),lv=pick([2,3,4]),got=E/Math.pow(10,lv-1),nm=["","producers","primary consumers (herbivores)","secondary consumers","tertiary consumers"][lv];return {q:`Producers trap ${E} J of energy. Using the 10% law, how much reaches the ${nm}?`,ans:`${got} J`,w:W3(`${got} J`,[`${got*10} J`,`${got/10} J`,`${E/2} J`]),sol:`Each step passes on about 10%: ${E} J × (1/10)^${lv-1} = ${got} J.`}});
})();
/* Class 10 Social Science (CBSE 2026-27, NCERT rationalised books). Original notes and questions. */
XS("ss10",{cls:"10",name:"Social Science",total:"80 theory + 20 internal",color:"#9333ea",dark:"#c084fc",board:[80,180],
pattern:[["A","MCQ and Assertion–Reason","mcq",20,1],["B","Very short answer","sa2",4,2],["C","Short answer","sa3",5,3],["D","Long answer","la",4,5],["E","Case-based","case",3,4]],
cols:["Read","Notes","Revised"],
units:[["History: India and the Contemporary World II",20,["The Rise of Nationalism in Europe","Nationalism in India","The Making of a Global World","The Age of Industrialisation","Print Culture and the Modern World"]],
["Geography: Contemporary India II",20,["Resources and Development","Forest and Wildlife Resources","Water Resources","Agriculture","Minerals and Energy Resources","Manufacturing Industries","Lifelines of National Economy"]],
["Political Science: Democratic Politics II",20,["Power Sharing","Federalism","Gender, Religion and Caste","Political Parties","Outcomes of Democracy"]],
["Economics: Understanding Economic Development",20,["Development","Sectors of the Indian Economy","Money and Credit","Globalisation and the Indian Economy","Consumer Rights (project)"]]],
facts:[["1789","French Revolution: ideas of liberty, equality, fraternity"],["1815","Vienna Congress: Europe redrawn after Napoleon"],["1848","Revolution of the liberals; Frankfurt Parliament"],["1871","Unification of Germany (Bismarck, Kaiser William I)"],["1861","Victor Emmanuel II king of united Italy"],["1919","Rowlatt Act; Jallianwala Bagh (13 April)"],["1920–22","Non-Cooperation Movement; ended after Chauri Chaura (Feb 1922)"],["1930","Dandi March (12 March–6 April); Civil Disobedience begins"],["1931","Gandhi-Irwin Pact; Second Round Table Conference"],["1932","Poona Pact (Gandhi and Ambedkar)"],["Belgium","Community government for Dutch, French and German speakers"],["Sri Lanka","1956 Act made Sinhala the only official language"],["73rd & 74th amendments (1992)","Local self-government; one-third seats for women"],["HDI","Life expectancy, education and per capita income (UNDP)"],["GDP","Value of final goods and services produced in a year"],["RBI","Supervises formal sources of credit; issues currency"],["WTO","Aims to liberalise international trade"]],
tips:["History: learn dates as a timeline, and practise 'explain with examples' answers.","Geography: practise the map items in the CBSE list on an outline map every week (Section F, 5 marks).","Political Science: use examples (Belgium, Sri Lanka, India) in every answer on power sharing and federalism.","Economics: define the term first, then give an Indian example with numbers where you can.","Write long answers in points with a short heading for each point."],
notes:[
`## Liberal nationalism in Europe
- The French Revolution (1789) gave the idea of la patrie (fatherland) and le citoyen (citizen); one flag, one language and a national assembly.
- Napoleonic Code (1804): equality before the law, right to property, ended feudal privileges; but higher taxes and censorship made him unpopular.
- Liberals wanted freedom for the individual, equality before the law, government by consent and a constitution. In economics: a free market and no customs barriers (Zollverein, 1834).
## Conservatism and revolutions
- Vienna Congress 1815 (hosted by Metternich) restored monarchies and kept France in check.
- 1830 revolution in France; Greek war of independence (Treaty of Constantinople 1832).
- 1848: revolution of the liberals; the Frankfurt Parliament offered the crown to the King of Prussia, who refused.
## Unification
- Germany (1871): Prussia under Bismarck through three wars; William I proclaimed Kaiser at Versailles.
- Italy (1861): Mazzini (Young Italy), Cavour (diplomacy), Garibaldi (Red Shirts); Victor Emmanuel II king; Rome added 1870.
- Britain: Act of Union 1707 (England and Scotland), Ireland joined 1801.
## Symbols and the Balkans
- Nations were shown as women (allegories): Marianne for France, Germania for Germany.
- Balkans became a 'powder keg' of rival nationalisms and big-power rivalry, which helped cause the First World War.`,
`## First World War and the Khilafat issue
- The war brought higher taxes, forced recruitment and price rise. Gandhiji returned from South Africa in 1915 with the idea of satyagraha.
- Early satyagrahas: Champaran (1917, indigo farmers), Kheda (1917, peasants), Ahmedabad (1918, mill workers).
- Rowlatt Act (1919) allowed detention without trial; Jallianwala Bagh massacre on 13 April 1919 at Amritsar (General Dyer).
## Non-Cooperation Movement (1920–22)
- Linked to Khilafat; boycott of foreign goods, schools, courts and councils; surrender of titles.
- In towns: foreign cloth burnt, liquor shops picketed. Countryside: Awadh peasants (Baba Ramchandra), tribals of Gudem hills (Alluri Sitarama Raju). Plantation workers in Assam left the gardens.
- Called off after the violence at Chauri Chaura (February 1922).
## Civil Disobedience Movement
- Simon Commission (1928) had no Indian member: 'Go back, Simon'. Lahore Congress (1929) demanded Purna Swaraj; 26 January 1930 celebrated as Independence Day.
- Salt March: Sabarmati to Dandi, 12 March to 6 April 1930.
- Gandhi-Irwin Pact (1931); Gandhi attended the Second Round Table Conference in London.
- Limits: dalits (Ambedkar, Poona Pact 1932) and many Muslims stayed away.
## Sense of collective belonging
- Bharat Mata image (Abanindranath Tagore), folklore, the tricolour flag, and history writing that took pride in India's past.`,
`## The pre-modern world
- Trade, people, ideas, crops (potato, chillies came from the Americas) and germs travelled across the world. Silk routes linked Asia, Europe and Africa.
- Conquest of the Americas: Europeans brought smallpox, which killed many.
## The nineteenth century (1815–1914)
- Flows: trade, labour migration and capital investment.
- Corn Laws abolished in Britain; food came from far away; railways and ships expanded.
- Rinderpest (1890s) killed 90% of cattle in Africa and pushed Africans into wage labour.
- Indentured labour from India went to the Caribbean, Mauritius and Fiji.
## Inter-war economy and after
- Great Depression (1929): prices and incomes crashed; in India peasants' incomes fell while the colonial government still took full taxes.
- Bretton Woods (1944): IMF and World Bank; fixed exchange rates.
- Decolonisation; later the G-77 asked for a New International Economic Order.`,
`## Before factories
- Proto-industrialisation: merchants gave money to rural producers to make goods for international markets.
- Factories grew slowly in England; cotton and metals led the change. Hand labour stayed important because it was cheap and flexible.
## Industrialisation in the colonies
- Indian textiles were famous until the East India Company controlled weavers through gomasthas; machine-made Manchester cloth flooded India.
- Indian industrialists: Dwarkanath Tagore, Jamsetjee Jejeebhoy, Dinshaw Petit, J. N. Tata, Seth Hukumchand.
- The First World War cut imports from Britain, so Indian mills grew.
## Market for goods
- Advertisements, calendars and labels with gods and national symbols were used to sell goods; Swadeshi ads appealed to national pride.`,
`## The first printed books
- China (wood-block printing), Japan (Diamond Sutra, 868 CE), then Europe.
- Gutenberg developed the printing press (1430s); the first book printed was the Bible. Print reduced the cost of books.
## Print revolution
- New readers and new ideas; debates and dissent spread (Martin Luther's Ninety-Five Theses, 1517).
- Print helped spread Enlightenment ideas before the French Revolution.
## Print in India
- Portuguese missionaries brought the press to Goa in the 16th century.
- Newspapers and journals spread reform ideas and debates (Raja Rammohun Roy's Sambad Kaumudi).
- Women and the poor became readers and writers. Vernacular Press Act (1878) gave the government power to censor Indian papers.`,
`## Resources
- Resources are classified by origin (biotic, abiotic), exhaustibility (renewable, non-renewable), ownership (individual, community, national, international) and status of development (potential, developed, stock, reserves).
- Rio Earth Summit (1992) and Agenda 21 promote sustainable development.
## Land and soil
- Land use: forests, barren land, fallow land, net sown area. Overgrazing, mining and deforestation cause land degradation.
- Soils: alluvial (most common, fertile, northern plains), black (regur, cotton, Deccan; holds moisture), red and yellow, laterite (heavy rain, leaching), arid and forest soils.
- Soil erosion by water (gullies, sheet erosion) and wind; prevent with contour ploughing, terrace farming, strip cropping, shelter belts.`,
`## Biodiversity
- India is a mega-biodiversity country. IUCN categories: normal, endangered, vulnerable, rare, endemic, extinct.
- Causes of loss: habitat destruction, poaching, pollution, large projects, overgrazing.
## Conservation
- Indian Wildlife (Protection) Act 1972; Project Tiger 1973.
- Forests: reserved (more than half, most valuable), protected (about one-third), unclassed.
- Community efforts: Chipko movement (Himalayas), Beej Bachao Andolan, Bishnoi community, sacred groves; Joint Forest Management started in Odisha (1988).`,
`## Water scarcity
- Caused by overuse, a growing population, irrigation needs, industry and pollution, not only by low rainfall.
## Dams and conservation
- Multi-purpose projects (Bhakra Nangal, Hirakud) give irrigation, power and flood control; but they displace people, affect rivers and cause disputes (Narmada Bachao Andolan).
- Rainwater harvesting: guls and kuls (western Himalayas), rooftop harvesting (Shillong, Meghalaya), tankas (Rajasthan), bamboo drip irrigation (Meghalaya).`,
`## Types of farming
- Primitive subsistence (slash and burn — jhumming), intensive subsistence, commercial (plantation: tea, coffee, rubber).
- Cropping seasons: rabi (sown winter, harvested summer: wheat, barley, peas, gram), kharif (sown with monsoon: rice, maize, cotton, jute), zaid (short summer: watermelon, cucumber).
## Major crops
- Rice (kharif, high rainfall), wheat (rabi, north-west), millets (jowar, bajra, ragi), pulses, sugarcane, oilseeds, tea (Assam, hills), coffee (Karnataka), cotton (black soil), jute (golden fibre, West Bengal).
- Reforms: land reforms, Green Revolution, White Revolution (Operation Flood), Kisan Credit Card, crop insurance.`,
`## Minerals
- Ores occur in veins and lodes, beds or layers, and placer deposits.
- Iron ore: haematite and magnetite; belts in Odisha–Jharkhand, Durg–Bastar–Chandrapur, Ballari–Chitradurga, Maharashtra–Goa.
- Manganese, copper, bauxite (aluminium), mica (electrical industry), limestone (cement).
## Energy
- Conventional: coal (Damodar valley; lignite at Neyveli), petroleum (Mumbai High, Gujarat, Assam), natural gas, electricity (thermal and hydel).
- Non-conventional: nuclear, solar, wind (Tamil Nadu, Gujarat), biogas, tidal, geothermal (Parvati valley, Puga valley).
- Conservation: use public transport, switch off appliances, use energy-efficient devices.`,
`## Importance of manufacturing
- Modernises agriculture, creates jobs, earns foreign exchange and reduces regional imbalances.
- Location depends on raw material, labour, capital, power, market and government policy.
## Types of industries
- By raw material: agro-based (cotton, jute, sugar) and mineral-based (iron and steel, cement).
- By ownership: public, private, joint and cooperative sectors.
- Iron and steel is a basic industry; cotton textiles were among the first modern industries in India (Mumbai 1854).
- Information technology (Bengaluru) is a knowledge-based industry.
## Pollution
- Air, water, thermal and noise pollution; reduce with treatment plants, smoke stacks with filters, rainwater harvesting and quieter machines.`,
`## Transport and communication
- Roads: Golden Quadrilateral (Delhi–Kolkata–Chennai–Mumbai), North-South and East-West corridors, national and state highways.
- Railways are the main carrier of goods and people; difficult in hilly and desert areas.
- Pipelines carry crude oil, gas and water (Salaya–Jalandhar, HVJ gas pipeline).
- Waterways: National Waterway 1 (Ganga), 2 (Brahmaputra), 3 (Kerala). Major sea ports: Mumbai, JNPT, Kandla, Kolkata, Chennai, Visakhapatnam.
- Airways: fastest; Pawan Hans helicopters serve hilly areas.
## Trade
- Trade between countries is international trade; a favourable balance of trade means exports are more than imports. Tourism is a major earner.`,
`## Belgium and Sri Lanka
- Belgium: Dutch speakers 59%, French 40%, German 1%. The constitution was changed four times: equal ministers, state governments, special government for Brussels, community government.
- Sri Lanka: majoritarian measures (1956 Act made Sinhala the only official language; preference to Sinhalese in jobs) led to Tamil distrust and civil war.
## Why and how power is shared
- Prudential reason: reduces conflict. Moral reason: it is the spirit of democracy.
- Forms: horizontal (legislature, executive, judiciary: checks and balances), vertical (union, state, local), among social groups (reserved seats), and among parties, pressure groups and movements.`,
`## What is federalism?
- Two or more levels of government with their own powers, guaranteed by the constitution; courts settle disputes.
- Coming together (USA, Switzerland) and holding together (India, Spain, Belgium).
## Federalism in India
- Union List (defence, banking, foreign affairs), State List (police, agriculture, trade within the state), Concurrent List (education, forests, marriage); residuary subjects go to the Union.
- Linguistic states (from 1956), language policy (no national language; 22 scheduled languages), centre-state relations improved after coalition governments.
## Decentralisation
- 1992 amendment: regular elections to panchayats and municipalities, reserved seats for SC, ST and OBC, one-third seats for women, State Election Commission.
- Gram Sabha, Gram Panchayat (sarpanch), Panchayat Samiti, Zila Parishad.`,
`## Gender
- Sexual division of labour keeps women's work at home unpaid. Feminist movements fought for equal rights.
- Women's representation in Lok Sabha is still low; one-third seats in local bodies are reserved for women. The 2023 law (Nari Shakti Vandan Adhiniyam) provides one-third reservation in Lok Sabha and assemblies once it is implemented.
## Religion
- Communalism: treating religion as the basis of political community; it can lead to violence.
- India is a secular state: no official religion, freedom to practise any faith, the state can intervene to ensure equality.
## Caste
- Caste inequality continues although untouchability is banned. Caste can influence voting, but no constituency has a single caste majority, so parties must win support across groups.`,
`## Parties
- A party is a group that seeks to win elections and hold power. Three parts: leaders, active members, followers.
- Functions: contest elections, put forward policies, make laws, form and run governments, act as opposition, shape opinion.
- Party systems: one-party (China), two-party (USA, UK), multi-party (India). Coalitions form when no party gets a majority.
## National and state parties in India
- Recognised by the Election Commission based on vote share and seats won.
## Challenges and reforms
- Lack of internal democracy, dynastic succession, money and muscle power, lack of meaningful choice.
- Reforms: anti-defection law, affidavits on assets and criminal cases, Supreme Court orders, demands for state funding of elections.`,
`## Is democracy better?
- It produces an accountable, responsive and legitimate government; decisions may be slow but are more acceptable.
- Economic growth is not always faster in democracies, and inequality and poverty remain.
- Democracy accommodates social diversity, protects the dignity of women and dalits, and lets citizens correct mistakes.
- Judge democracy by how well it lets people take part and how it treats minorities.`,
`## Development
- Different people have different goals (income, security, equality, freedom). Development often needs non-material goods too.
- Per capita income = national income ÷ population; the World Bank uses it to classify countries.
- Human Development Index (UNDP): life expectancy, education (mean and expected years of schooling) and per capita income.
- Kerala has low infant mortality because of good health and education facilities.
- Sustainability: groundwater and crude oil can run out; development must protect resources for future generations.`,
`## Three sectors
- Primary (agriculture, mining), secondary (manufacturing), tertiary (services: transport, banking, IT).
- GDP: value of final goods and services produced within the country in a year. Count only final goods to avoid double counting.
- In India the tertiary sector has the largest share of GDP, but the primary sector still employs the most people: many are underemployed (disguised unemployment).
## Organised and unorganised; public and private
- Organised sector: registered, regular jobs, benefits. Unorganised: low pay, no job security.
- MGNREGA (2005) guarantees 100 days of work a year to rural households.
- Public sector (government owns most assets: railways) vs private sector (profit motive).`,
`## Money
- Money is a medium of exchange; it removes the need for a double coincidence of wants (barter).
- Modern money: currency (authorised by the government, issued by the RBI) and demand deposits (cheques).
## Credit
- Banks keep a small part of deposits as cash and lend the rest; interest on loans is their income.
- Terms of credit: interest rate, collateral, documents, repayment mode.
- Formal sources (banks, cooperatives, supervised by RBI) are cheaper and safer; informal sources (moneylenders, traders) charge high interest and can trap borrowers in debt.
- Self-Help Groups (15–20 members, mostly women) save and lend to members; Grameen Bank of Bangladesh (Muhammad Yunus) is a famous example.`,
`## Globalisation
- Rapid integration of countries through trade, investment (MNCs), technology and movement of people.
- MNCs set up production across countries for cheap labour and markets; they buy or partner with local companies.
- Liberalisation (1991): India removed many trade barriers. WTO aims to liberalise trade, though rich countries keep some barriers.
- Effects: better choice for consumers, new jobs and Indian MNCs (Tata Motors, Infosys), but small producers face competition and many jobs became less secure.
- Fair globalisation: benefits should reach all; governments can protect workers and small producers.`,
`## Consumer rights (project work)
- Consumers face unfair practices: adulteration, under-weighing, high prices, false advertisements.
- Rights: safety, information, choice, to be heard (seek redressal), consumer education.
- COPRA (Consumer Protection Act) 1986, updated in 2019: three-level consumer courts (district, state, national).
- Look for ISI, Agmark and Hallmark logos; RTI (2005) gives citizens the right to information about government work.
- 24 December is National Consumers' Day. This chapter is assessed through project work in CBSE.`],
bank:[
[0,"mcq",1,"Who hosted the Congress of Vienna in 1815?",["Metternich","Bismarck","Mazzini","Napoleon"],0,"The Austrian Chancellor Duke Metternich."],
[0,"mcq",2,"Germania was the allegory of:",["The German nation","France","Italy","Britain"],0,"Marianne for France, Germania for Germany."],
[0,"sa3",2,"Explain the role of Bismarck in the unification of Germany.","Otto von Bismarck, the chief minister of Prussia, used the army and bureaucracy. Three wars in seven years (with Denmark, Austria and France) ended in Prussian victory. In January 1871 the Prussian king William I was proclaimed German Emperor at Versailles."],
[0,"la",3,"How did the French Revolution create a sense of collective identity among the French people?","Ideas of la patrie and le citoyen stressed a united community with equal rights. A new tricolour flag replaced the royal standard. The Estates General became the National Assembly. New hymns and oaths were composed and martyrs commemorated. A centralised administration made uniform laws; internal customs duties were abolished; weights and measures were standardised. French, as spoken in Paris, became the common language."],
[1,"mcq",1,"The Jallianwala Bagh massacre took place on:",["13 April 1919","6 April 1930","5 February 1922","26 January 1930"],0,"At Amritsar, ordered by General Dyer."],
[1,"mcq",2,"The Non-Cooperation Movement was withdrawn because of:",["The violence at Chauri Chaura","The Gandhi-Irwin Pact","The Simon Commission","The Poona Pact"],0,"A clash at Chauri Chaura in February 1922 turned violent."],
[1,"ar",2,"Assertion (A): Gandhiji chose salt as the symbol for the Civil Disobedience Movement.<br>Reason (R): Salt was used by both rich and poor, and the tax on it hurt everyone.",0,0,"Salt united all Indians against an unfair tax. R explains A."],
[1,"la",3,"Describe the main features of the Salt March and the Civil Disobedience Movement.","On 31 January 1930 Gandhi sent Lord Irwin eleven demands, including the abolition of the salt tax. On 12 March he began the march from Sabarmati with 78 volunteers, walking about 240 miles to Dandi, and broke the salt law on 6 April. People broke colonial laws: made salt, boycotted foreign cloth, picketed liquor shops, refused taxes, broke forest laws. The government arrested leaders; Gandhi later signed the Gandhi-Irwin Pact (1931) and attended the Round Table Conference."],
[2,"mcq",1,"Rinderpest was a disease of:",["Cattle","Wheat","Human beings","Silkworms"],0,"It killed most of the cattle in Africa in the 1890s."],
[2,"sa3",2,"What was the Bretton Woods system?","Set up at a 1944 conference to keep economic stability after the war. It created the IMF (to handle balance of payments problems) and the World Bank (for post-war reconstruction), and fixed exchange rates with the US dollar linked to gold."],
[3,"mcq",2,"Who were gomasthas?",["Paid servants of the Company who supervised weavers","Indian mill owners","British merchants","Jute workers"],0,"They controlled weavers and collected cloth for the East India Company."],
[3,"sa3",2,"Why did industrial production in India increase during the First World War?","British mills were busy with war needs, so imports to India fell. Indian mills supplied the home market and war needs (uniforms, jute bags, tents, boots). New factories came up and old ones ran multiple shifts."],
[4,"mcq",1,"The first book printed by Gutenberg was the:",["Bible","Ninety-Five Theses","Diamond Sutra","Encyclopaedia"],0,"About 180 copies were printed."],
[4,"sa3",2,"How did print culture help the growth of nationalism in India?","Newspapers spread news of the national movement and criticised colonial misrule. Reformers and leaders published their ideas in many languages. Print connected people in different parts of India. The Vernacular Press Act (1878) shows how worried the government was by this power."],
[5,"mcq",1,"Black soil is best suited for growing:",["Cotton","Tea","Rice","Coffee"],0,"Black (regur) soil holds moisture and is ideal for cotton."],
[5,"mcq",2,"Which method is used to reduce soil erosion on hill slopes?",["Terrace farming","Shifting cultivation","Overgrazing","Deforestation"],0,"Terraces slow down the flow of water."],
[5,"sa3",2,"Classify resources on the basis of exhaustibility with examples.","Renewable resources can be renewed by physical, chemical or mechanical processes: solar and wind energy, water, forests. Non-renewable resources take millions of years to form and can be exhausted: fossil fuels, minerals (metals can be recycled; fossil fuels cannot)."],
[6,"mcq",1,"The Chipko movement was started to:",["Save trees","Build dams","Save tigers","Promote industries"],0,"People hugged trees to stop felling in the Himalayas."],
[6,"sa3",2,"How have local communities helped conserve forests and wildlife? Give three examples.","Chipko movement in the Himalayas resisted deforestation; Bishnois of Rajasthan protect blackbuck and chinkara; Joint Forest Management (Odisha, 1988) involves villages in protecting degraded forests; sacred groves are left untouched."],
[7,"mcq",2,"Rooftop rainwater harvesting is common in:",["Shillong","Jaisalmer only","Shimla","Chennai only"],0,"Shillong, despite heavy rain nearby, faces water shortage and uses rooftop harvesting."],
[7,"sa3",2,"Why are multi-purpose river projects criticised?","They displace local people, submerge land and forests, change river flow and sediment, harm aquatic life, can cause floods and earthquakes, and lead to disputes between states."],
[8,"mcq",1,"Which is a rabi crop?",["Wheat","Rice","Cotton","Jute"],0,"Wheat is sown in winter and harvested in summer."],
[8,"mcq",2,"Jhumming is a form of:",["Slash and burn farming","Plantation farming","Commercial farming","Mixed farming"],0,"Primitive subsistence farming in the north-east."],
[8,"case",2,"Case study: Rahul's grandfather grows rice in the monsoon and wheat in the winter in Punjab. (i) Name the cropping seasons. (ii) Why does Punjab grow rice despite low rainfall? (iii) Name one problem caused by this pattern.","(i) Rice: kharif; wheat: rabi. (ii) Canal and tube-well irrigation make it possible. (iii) Falling groundwater levels (also soil degradation from heavy use of chemicals)."],
[9,"mcq",1,"Mumbai High is famous for:",["Petroleum","Coal","Iron ore","Bauxite"],0,"It is an offshore oil field."],
[9,"sa3",2,"Why do we need to conserve mineral resources?","Minerals form over millions of years and are being used much faster than they form, so they are finite and non-renewable. Mining also harms the environment. Use them carefully, recycle metals and use substitutes."],
[10,"mcq",2,"Which of these is a mineral-based industry?",["Cement","Sugar","Jute","Cotton textile"],0,"Cement uses limestone."],
[10,"sa3",2,"How does manufacturing help economic development?","It modernises agriculture, reduces dependence on farm income by giving jobs, reduces poverty and regional imbalance, and earns foreign exchange through exports of finished goods."],
[11,"mcq",1,"The Golden Quadrilateral connects Delhi, Kolkata, Chennai and:",["Mumbai","Bengaluru","Hyderabad","Ahmedabad"],0,"It joins the four metro cities."],
[11,"sa2",1,"What is a favourable balance of trade?","When the value of exports is more than the value of imports."],
[12,"mcq",1,"In Belgium, the largest language group is:",["Dutch speakers","French speakers","German speakers","English speakers"],0,"About 59% speak Dutch."],
[12,"mcq",2,"Sharing power among the legislature, executive and judiciary is called:",["Horizontal distribution","Vertical distribution","Community government","Federal division"],0,"They are at the same level and check each other."],
[12,"la",3,"Compare the ways Belgium and Sri Lanka dealt with their ethnic diversity.","Belgium accommodated: equal Dutch- and French-speaking ministers in the central government, more powers to state governments, equal representation in Brussels, and a community government for cultural and language matters. This kept the country united. Sri Lanka chose majoritarianism: Sinhala as the only official language (1956), preference to Sinhalese in jobs and university places, state support for Buddhism. Tamils felt alienated; distrust turned into a long civil war. Lesson: accommodation strengthens unity."],
[13,"mcq",1,"Education is in which list?",["Concurrent","Union","State","Residuary"],0,"Both the union and states can make laws on it."],
[13,"mcq",2,"How many seats in local bodies are reserved for women?",["At least one-third","One-half","One-fourth","None"],0,"Under the 1992 amendment."],
[13,"sa3",2,"Distinguish between 'coming together' and 'holding together' federations.","Coming together: independent states join to form a bigger unit, keeping their identity and usually equal powers (USA, Switzerland). Holding together: a large country divides power between the centre and states; the centre is often stronger and states may have unequal powers (India, Spain, Belgium)."],
[14,"mcq",2,"A secular state is one that:",["Has no official religion","Follows the majority religion","Bans religion","Has two official religions"],0,"Like India."],
[14,"sa3",2,"Explain any three forms communalism can take in politics.","(1) Everyday beliefs and stereotypes about other religions. (2) Political mobilisation on religious lines, using sacred symbols and appeals to fear. (3) Attempts to form a separate state or dominate others; at worst, communal violence and riots."],
[15,"mcq",1,"India has a:",["Multi-party system","Two-party system","One-party system","No-party system"],0,"Many parties compete; coalitions are common."],
[15,"sa3",2,"Name three challenges faced by political parties in India.","Lack of internal democracy; dynastic succession; growing role of money and muscle power; parties offer little meaningful choice to voters."],
[16,"mcq",2,"Democracy is better than other forms of government because it:",["Promotes the dignity of citizens","Always gives fast economic growth","Ends all inequality","Needs no elections"],0,"Its strength is accountable government and dignity, not guaranteed growth."],
[16,"sa3",2,"'Democracy is accountable, responsive and legitimate.' Explain.","Citizens elect the government and can change it, so it is accountable. Decisions follow procedures and people can find out how they were made (transparency, RTI). It is people's own government, so it is legitimate even when it is slow."],
[17,"mcq",1,"HDI is published by:",["UNDP","World Bank","RBI","WTO"],0,"The Human Development Report."],
[17,"mcq",2,"Per capita income is:",["Total income divided by population","Income of the richest person","Income of government employees","Income from exports"],0,"Also called average income."],
[17,"sa3",2,"Why is per capita income not a complete measure of development?","It is an average: it hides inequality. It ignores health, education, life expectancy and public facilities. Kerala has lower per capita income than some states but better health and literacy."],
[18,"mcq",1,"Banking is an activity of the:",["Tertiary sector","Primary sector","Secondary sector","Quaternary sector only"],0,"It is a service."],
[18,"mcq",2,"MGNREGA guarantees how many days of work a year?",["100","50","200","365"],0,"To every rural household that asks."],
[18,"case",2,"Case study: Laxmi's family of five works on a small farm that needs only three people. (i) What is this kind of unemployment called? (ii) Which sector is it common in? (iii) Suggest one way to create jobs for them.","(i) Disguised unemployment (underemployment). (ii) The primary (agricultural) sector. (iii) Cheap credit for small units, cold storage and food processing, rural roads and tourism; MGNREGA work."],
[19,"mcq",1,"Who supervises the functioning of formal sources of loans in India?",["RBI","SBI","WTO","NABARD only"],0,"The Reserve Bank of India."],
[19,"sa3",2,"Why do many poor households depend on informal sources of credit?","Banks are not present everywhere; banks need collateral and documents; moneylenders know borrowers personally and lend quickly without collateral, even though at high interest."],
[20,"mcq",2,"An MNC is a company that:",["Owns or controls production in more than one country","Sells only in India","Is owned by the government","Has only one factory"],0,"Multinational corporation."],
[20,"sa3",2,"How has globalisation affected consumers and producers in India?","Consumers, especially well-off ones, have more choice, better quality and lower prices. Some Indian companies grew into MNCs and new jobs came in services. But small producers (toys, batteries, dairy) faced tough competition and many workers lost secure jobs."],
[21,"mcq",1,"National Consumers' Day is observed on:",["24 December","15 March","5 June","2 October"],0,"COPRA was enacted on 24 December 1986."],
[21,"sa2",1,"Name any four consumer rights.","Right to safety, right to be informed, right to choose and right to seek redressal (also right to consumer education)."]
]});
/* Class 10 English Language and Literature (code 184), CBSE 2026-27. Summaries and questions are original. */
XS("en10",{cls:"10",name:"English",total:"80 theory + 20 internal",color:"#4f46e5",dark:"#a5b4fc",board:[80,180],
pattern:[["A","Grammar and literature MCQs","mcq",10,1],["B","Extract and case-based","case",4,4],["C","Short answer (40–50 words)","sa3",6,3],["D","Long answer (100–120 words)","la",2,6]],
cols:["Read","Answers","Revised"],
units:[["Reading Skills",20,["Unseen passages"]],
["Writing Skills and Grammar",20,["Formal letter","Analytical paragraph","Grammar"]],
["First Flight: Prose",null,["A Letter to God","Nelson Mandela: Long Walk to Freedom","Two Stories about Flying","From the Diary of Anne Frank","Glimpses of India","Mijbil the Otter","Madam Rides the Bus","The Sermon at Benares","The Proposal"]],
["First Flight: Poetry",null,["Dust of Snow","Fire and Ice","A Tiger in the Zoo","How to Tell Wild Animals","The Ball Poem","Amanda!","The Trees","Fog","The Tale of Custard the Dragon","For Anne Gregory"]],
["Footprints without Feet",null,["A Triumph of Surgery","The Thief's Story","The Midnight Visitor","A Question of Trust","Footprints without Feet","The Making of a Scientist","The Necklace","Bholi","The Book That Saved the Earth"]]],
facts:[["Paper","Reading 20 · Writing & Grammar 20 · Literature 40 = 80"],["Formal letter","Sender's address · date · receiver · subject · salutation · body · closing"],["Analytical paragraph","100–120 words describing a chart, graph or table with comparisons"],["Simile","Comparison using like or as"],["Metaphor","Direct comparison without like or as"],["Personification","Human qualities given to non-human things"],["Alliteration","Same consonant sound at the start of nearby words"],["Rhyme scheme","Pattern of end rhymes, written as aabb, abab …"],["Reported speech","Change tense one step back; change pronouns and time words"],["Subject–verb agreement","Singular subject → singular verb; 'each/every' → singular"]],
tips:["Learn the theme, message and character traits of every chapter, not just the story.","Answer in the word limit: 40–50 words for short answers, 100–120 for long answers.","For extracts, answer from the lines given and quote a word or two to support you.","Practise one formal letter and one analytical paragraph every week.","Grammar MCQs are easy marks: revise tenses, modals, reported speech and subject–verb agreement."],
notes:[
`## How to solve unseen passages
- Read the questions first, then the passage, underlining key words.
- Factual questions: find the line and answer in your own words.
- Inference questions: use clues from the text; give a reason.
- Vocabulary: replace the word in the sentence to check the meaning fits.
- Case-based factual passages may have a table or chart: read the numbers carefully.`,
`## Format of a formal letter
- Sender's address, date, receiver's designation and address, subject (short), salutation (Sir/Madam), body, complimentary close (Yours faithfully), name and designation.
- Letter of complaint: state the problem, give details (date, order number), explain the trouble caused, ask for action by a date.
- Letter of order or enquiry: list items clearly with quantity and specifications; ask about price, delivery and payment.
- Keep the tone polite and to the point; 100–120 words.`,
`## Analytical paragraph
- Describe a chart, graph, table or cue in 100–120 words.
- Start with an introduction: what the data shows, for whom and for which period.
- Body: describe the main trends, highest and lowest values, and comparisons with exact figures.
- Conclusion: one sentence summing up the overall pattern.
- Use linking words: whereas, however, on the other hand, a sharp rise, a steady fall.`,
`## Tenses and modals
- Simple present for habits and facts; present continuous for actions happening now; present perfect for past actions with a present result.
- Modals: can/could (ability), may/might (possibility), must (necessity), should (advice), will/would.
## Reported speech
- Shift tense one step back (is → was, will → would) when the reporting verb is in the past.
- Change pronouns and time words: today → that day, tomorrow → the next day, here → there.
- Questions become statements: He asked if/whether…; commands use told/ordered + to.
## Subject–verb agreement
- Singular subjects take singular verbs; 'each', 'every', 'either', 'neither' take singular verbs.
- With 'neither…nor' and 'either…or', the verb agrees with the nearer subject.`,
`## Summary
- Lencho, a farmer, hopes for rain to save his corn crop, but a hailstorm destroys it completely.
- With deep faith in God, he writes a letter asking for a hundred pesos and posts it.
- The postmaster is moved by his faith, collects money from his staff and sends him seventy pesos, signing it 'God'.
- Lencho counts the money, is angry that thirty pesos are 'missing', and writes again to God saying the post office employees are crooks.
## Theme
- Strong, innocent faith; irony (he suspects the very people who helped him); kindness of strangers.
- Characters: Lencho (hardworking, faithful, ungrateful without knowing it); the postmaster (kind, generous).`,
`## Summary
- The chapter is from Nelson Mandela's autobiography and describes his inauguration as South Africa's first Black President on 10 May 1994 in Pretoria.
- Leaders from many countries attended; jet fighters flew past and two national anthems were sung.
- Mandela recalls apartheid, the sacrifices of freedom fighters and the 'twin obligations' every person has: to family and to the people and country.
- He says courage is not the absence of fear but the triumph over it, and that the oppressor too must be freed of hatred.
## Theme
- Freedom, sacrifice, equality and forgiveness. Mandela's values: humility, courage, love for his people.`,
`## His First Flight (Liam O'Flaherty)
- A young seagull is afraid to fly while his brothers and sister have already flown.
- Hungry and alone, he is finally tempted when his mother brings a piece of fish close to him but does not give it.
- He dives for it, spreads his wings and flies. Hunger overcomes fear.
## The Black Aeroplane (Frederick Forsyth)
- A pilot flying his old Dakota from Paris to England runs into black storm clouds and loses his instruments and radio.
- A mysterious black aeroplane appears and guides him to safety; when he asks the control tower, they say there was no other plane in the sky.
## Themes
- Overcoming fear; self-confidence; a mystery left for the reader to judge.`,
`## Summary
- Anne Frank, a Jewish girl in hiding during the Second World War, writes a diary she names Kitty because she feels she has no true friend.
- She recalls her family history and school life; her teacher Mr Keesing punishes her for talking in class by asking for essays.
- Her witty essays ('Chatterbox', and a poem about a mother duck) make him laugh, and he stops punishing her.
## Theme
- Loneliness, the need to share feelings, humour and intelligence. Anne: frank, witty, mature beyond her age.`,
`## A Baker from Goa (Lucio Rodrigues)
- Bakers (pader) were part of Goan village life; the baker's jingling bamboo announced his arrival.
- Bread was needed for marriages, feasts and Christmas; the baker wore a kabai and was prosperous.
## Coorg (Lokesh Abrol)
- Coorg (Kodagu) in Karnataka: coffee estates, rainforests, brave Kodavu people with Greek or Arab ancestry stories.
- Activities: river rafting, rock climbing; Brahmagiri hills, Nisargadhama, Bylakuppe Tibetan settlement.
## Tea from Assam (Arup Kumar Datta)
- Pranjol and Rajvir travel to Assam; Rajvir shares legends of tea's discovery (Chinese emperor Shen Nung; Bodhidharma).
- Assam has the largest concentration of tea plantations in the world.`,
`## Summary
- Gavin Maxwell gets an otter from Iraq and names him Mijbil (Mij).
- Mij loves water, plays with balls and marbles, and becomes attached to Maxwell.
- Flying to London, Mij escapes from his box in the plane and causes chaos; an air hostess helps.
- In London, people guess wildly what animal he is.
## Theme
- Love between human and animal; humour; curiosity.`,
`## Summary
- Valli, an eight-year-old girl in a village, dreams of riding the bus to the town.
- She saves coins secretly, plans the trip and goes alone during her mother's afternoon nap.
- She enjoys the sights, refuses to be treated like a child and pays her own fare.
- On the way back she sees a dead cow on the road and feels sad, realising death is part of life.
## Theme
- Curiosity, independence, growing up; first experience of death. Valli: confident, determined, self-respecting.`,
`## Summary
- Siddhartha Gautama left his comfortable life after seeing sickness, old age and death, and became the Buddha after enlightenment under a peepal tree.
- In his first sermon at Benares he tells the story of Kisa Gotami, whose only son died.
- She begs for medicine; he asks her to bring mustard seeds from a house where no one has died. She finds no such house and understands that death comes to all.
## Theme
- Death is universal; grief must give way to acceptance. Wisdom through experience.`,
`## Summary
- In this one-act farce by Anton Chekhov, Lomov comes to propose to Natalya, daughter of his neighbour Chubukov.
- Instead they quarrel about who owns the Oxen Meadows and later about whose dog is better.
- Lomov, a nervous hypochondriac, nearly faints; finally they are engaged, but go on quarrelling.
## Theme
- Satire on marriages arranged for property; humour from petty quarrels. Characters are greedy, quarrelsome and comic.`,
`## Summary (Robert Frost)
- A crow shakes snow dust from a hemlock tree onto the poet.
- This small moment changes his sad mood, and part of a day he had felt was wasted is saved.
## Theme and devices
- Small events can lift our mood; nature heals. Crow and hemlock are usually seen as gloomy, yet they bring joy here.`,
`## Summary (Robert Frost)
- The poet says some think the world will end in fire and some in ice.
- Fire stands for desire and greed; ice stands for hatred and coldness. Either is enough to destroy the world.
## Theme
- Human emotions such as greed and hatred are destructive. Symbolism and contrast.`,
`## Summary (Leslie Norris)
- A tiger in a zoo walks in a small concrete cage.
- The poet imagines him in the jungle, hiding near a water hole and terrorising villages.
- At night he hears patrolling cars and stares at the stars with angry, helpless eyes.
## Theme
- Animals belong in the wild; captivity is cruel. Contrast between cage and jungle.`,
`## Summary (Carolyn Wells)
- A humorous poem giving 'tips' to identify wild animals: the Asian lion, the Bengal tiger, the leopard, the bear, the hyena, the crocodile and the chameleon.
- Each tip is dangerous: you recognise the animal only when it attacks you.
## Devices
- Humour, irony, deliberate misspelling for rhyme, alliteration.`,
`## Summary (John Berryman)
- A boy loses his ball in the water and stands grieving.
- The poet does not comfort him with money: the boy must learn about loss and responsibility.
## Theme
- Loss is part of life; growing up means accepting it. Material things cannot always be replaced.`,
`## Summary (Robin Klein)
- Amanda's mother keeps scolding her: sit straight, don't eat chocolate, finish homework.
- Amanda escapes into daydreams of being a mermaid, an orphan and Rapunzel, where she is free.
## Theme
- A child's need for freedom; nagging by parents can push children away. The poem alternates between instructions and Amanda's thoughts (in brackets).`,
`## Summary (Adrienne Rich)
- Trees kept inside a house move out into the forest at night.
- Their roots and branches struggle free; by morning the forest is full again.
## Theme
- Freedom of nature, sometimes read as women seeking freedom from confinement. Personification and imagery.`,
`## Summary (Carl Sandburg)
- Fog comes in silently like a cat, sits looking over the harbour and city, then moves on.
## Device
- Extended metaphor: fog is a cat. Free verse with no rhyme.`,
`## Summary (Ogden Nash)
- Belinda lives with a kitten, a mouse, a little dog and a pet dragon called Custard, who is mocked as a coward.
- When a pirate attacks, the 'brave' pets hide and Custard kills the pirate. Everyone still boasts and Custard still cries for a nice safe cage.
## Theme
- Bravery is shown in action, not boasting. Humour, ballad form, repetition.`,
`## Summary (W. B. Yeats)
- A young man tells Anne Gregory that no one will love her for herself but only for her yellow hair.
- She says she could dye her hair; he replies, citing an old religious man, that only God can love a person for themselves alone.
## Theme
- Inner beauty versus outward beauty; dialogue form.`,
`## Summary (James Herriot)
- Tricki, a pampered dog, falls ill because Mrs Pumphrey overfeeds him.
- Herriot, a vet, takes him to his surgery, gives him no medicine — only water, a proper diet and exercise — and Tricki recovers.
- Mrs Pumphrey calls it 'a triumph of surgery'.
## Theme
- Too much love can harm; discipline and balance are good. Humour.`,
`## Summary (Ruskin Bond)
- Hari Singh, a fifteen-year-old thief, wins the trust of Anil, a young writer, who teaches him to read and write.
- He steals Anil's money and runs to the station but returns, realising that education and trust are worth more.
- Anil knows but says nothing and gives him money the next day.
## Theme
- Trust, kindness and the power of education to change a person.`,
`## Summary (Geoffrey Household)
- Ausable, a fat secret agent, is followed to his room by Fowler, a writer.
- Max, a rival spy, is waiting with a pistol for a secret report.
- Ausable invents a story about a balcony below the window and police knocking; Max jumps out and falls — there was no balcony.
## Theme
- Presence of mind and wit beat force.`,
`## Summary (Victor Canning)
- Horace Danby, a respectable locksmith, robs one safe a year.
- At Shotover Grange, a young woman pretending to be the lady of the house tricks him into opening the safe and takes the jewels.
- Horace is arrested because his fingerprints are found; no one believes his story.
## Theme
- Even criminals trust others; irony — the thief is cheated.`,
`## Summary (H. G. Wells)
- Griffin, a brilliant scientist, discovers how to make himself invisible.
- Homeless and hungry, he steals, frightens people, robs a shop and an inn; he becomes violent and is chased.
## Theme
- Misuse of science; a brilliant mind without ethics becomes dangerous.`,
`## Summary (Robert W. Peterson)
- Richard Ebright collected butterflies as a child, encouraged by his mother.
- A book about butterflies led him to science projects and fairs; his research on the monarch butterfly led to the discovery of how cells read DNA.
## Theme
- Curiosity, hard work and a supportive parent make a scientist.`,
`## Summary (Guy de Maupassant)
- Matilda Loisel, unhappy with her modest life, borrows a diamond necklace from her rich friend Mme Forestier for a party.
- She loses it; the couple borrow heavily to buy a replacement and spend ten years in poverty repaying it.
- Finally she learns the original necklace was fake.
## Theme
- Pride and false vanity lead to ruin; honesty would have saved them. Irony.`,
`## Summary (K. A. Abbas)
- Bholi (Sulekha) is slow and stammers after a childhood fall and smallpox scars; she is neglected at home.
- A kind teacher in the village school gives her confidence and education.
- At her wedding, the greedy groom Bishamber demands dowry; Bholi refuses to marry him and chooses to serve her parents and teach.
## Theme
- Education empowers girls; protest against dowry.`,
`## Summary (Claire Boiko)
- A play set in the 25th century about a failed Martian invasion of Earth in the 21st century.
- Martians find a book of Mother Goose nursery rhymes and misread them, panic and cancel the invasion.
## Theme
- Humour and satire; the value of books; the danger of misunderstanding.`],
bank:[
[0,"mcq",1,"While solving an unseen passage, what should you do first?",["Read the questions","Write the answers","Count the paragraphs","Look up every word"],0,"Reading the questions first tells you what to look for."],
[1,"mcq",1,"Which closing is used in a formal letter?",["Yours faithfully","Your loving friend","Lots of love","Bye"],0,"Formal letters end with 'Yours faithfully' or 'Yours sincerely'."],
[1,"la",2,"Write a letter to the editor of a newspaper about the problem of stray animals on roads in your area (100–120 words).","Format: your address, date, the Editor's address, subject, Sir/Madam, body, Yours faithfully, name. Body: introduce yourself and the problem; describe it (accidents, traffic jams, injured animals, children afraid); suggest solutions (shelters by the municipal body, sterilisation drives, fines on owners who abandon cattle); close requesting publication to draw the attention of authorities."],
[2,"mcq",2,"Which phrase best describes a steady increase in a line graph?",["A gradual rise","A sharp fall","Remained constant","Fluctuated wildly"],0,"Gradual rise = steady increase."],
[3,"mcq",1,"Choose the correct option: Neither the teacher nor the students ___ present.",["were","was","is","has"],0,"With 'neither…nor', the verb agrees with the nearer subject (students → were)."],
[3,"mcq",1,"She said, \"I am tired.\" In reported speech:",["She said that she was tired.","She said that I am tired.","She said that she is tired.","She told that she will be tired."],0,"Present becomes past; I becomes she."],
[3,"mcq",2,"You ___ wear a helmet while riding; it is the law.",["must","might","could","may"],0,"'Must' shows necessity or obligation."],
[3,"mcq",1,"Each of the boys ___ given a prize.",["was","were","are","have"],0,"'Each' takes a singular verb."],
[4,"mcq",1,"Lencho compared the raindrops to:",["New coins","Pearls","Diamonds","Tears"],0,"Big drops were 'new coins' of ten and five cents."],
[4,"sa3",2,"Why did Lencho think the post office employees were 'a bunch of crooks'?","He received only seventy pesos instead of the hundred he asked for. His faith in God was so strong that he could not believe God would send less, so he assumed the post office staff stole the rest — ironically, they were the ones who gave the money."],
[5,"mcq",1,"Nelson Mandela was sworn in as President on:",["10 May 1994","26 January 1950","15 August 1947","2 October 1994"],0,"At the Union Buildings in Pretoria."],
[5,"la",3,"What 'twin obligations' does Mandela mention, and why could he not fulfil them?","Every person has an obligation to family (parents, wife, children) and to the people and country. Under apartheid, a Black man who tried to fulfil his duty to his people was punished and separated from his family. Mandela spent 27 years in prison fighting for his people, so he could not fulfil his duties to his family."],
[6,"mcq",1,"The young seagull finally flew because:",["He was hungry","He was pushed","He saw his brothers","It was raining"],0,"Hunger made him dive for the fish."],
[6,"sa3",2,"Why is the black aeroplane a mystery?","It guided the lost pilot through the storm and then disappeared. It had no lights, and the control tower said no other aircraft was flying in the storm. No one knows who the pilot was."],
[7,"mcq",2,"Anne Frank called her diary:",["Kitty","Peter","Margot","Keesing"],0,"She wanted a true friend to confide in."],
[7,"sa3",2,"How did Anne convince Mr Keesing that talking is a student's trait?","In her essay 'Chatterbox' she argued that talking is a trait of students and that she inherited it from her mother, who also talked a lot. She also wrote a funny poem, which made him laugh and stop punishing her."],
[8,"mcq",1,"The baker in Goa is called:",["Pader","Kabai","Gomastha","Mali"],0,"Pader is the traditional baker."],
[9,"mcq",1,"Mijbil was a:",["Otter","Seal","Beaver","Mole"],0,"A rare species of otter."],
[10,"mcq",1,"Valli's journey was to the:",["Town","Temple","Fair","School"],0,"She rode the bus to the town and back."],
[10,"sa3",2,"Why did Valli not want to see the town again on her return journey?","On the way back she saw the dead cow that had run before the bus earlier. Its death shocked her, and the fear of death made her unwilling to look out of the window."],
[11,"mcq",1,"Kisa Gotami was asked to bring:",["Mustard seed from a house where no one had died","Medicine from a doctor","Water from the Ganga","Flowers from a temple"],0,"She learnt that death is universal."],
[12,"mcq",2,"Lomov and Natalya first quarrel about:",["Oxen Meadows","Dogs","Dowry","Money"],0,"Then about their dogs, Guess and Squeezer."],
[12,"la",3,"'The Proposal' is a satire on marriage among the rich. Explain.","Chubukov and Lomov think of marriage as a match of property: Lomov wants a good housekeeper and land; Chubukov wants to marry off his daughter to a wealthy neighbour. Instead of talking of love, the couple quarrels over the Oxen Meadows and dogs. Chekhov uses comic exaggeration to mock materialism and pride."],
[13,"mcq",1,"In 'Dust of Snow', the poet's mood changes because of:",["A crow shaking snow on him","Sunshine","A friend's call","Music"],0,"A small act of nature lifted his mood."],
[14,"mcq",1,"In 'Fire and Ice', fire stands for:",["Desire","Hatred","Peace","Cold"],0,"Ice stands for hatred."],
[15,"mcq",1,"At night, the caged tiger stares at the:",["Brilliant stars","Moon only","Visitors","Trees"],0,"He longs for freedom."],
[15,"sa3",2,"How does the poet contrast the tiger in the zoo with the tiger in the wild?","In the zoo he walks a few steps in a concrete cell, ignoring visitors, and listens to patrolling cars. In the wild he would hide in long grass near a water hole, hunt deer and terrify villagers. The contrast shows the cruelty of captivity."],
[16,"mcq",2,"'How to Tell Wild Animals' is mainly:",["Humorous","Tragic","Patriotic","Religious"],0,"It mocks the idea of identifying animals through their attacks."],
[17,"mcq",1,"The poet in 'The Ball Poem' does not offer the boy money because:",["The boy must learn about loss","He is poor","The ball is in the sea","The boy refused"],0,"Learning to bear loss is part of growing up."],
[18,"mcq",1,"Amanda imagines herself as a:",["Mermaid","Pilot","Teacher","Princess of India"],0,"Also an orphan and Rapunzel."],
[19,"mcq",2,"In 'The Trees', the trees move from the house to the:",["Forest","River","Sky","Garden"],0,"Nature reclaims its freedom."],
[20,"mcq",1,"In 'Fog', the fog is compared to a:",["Cat","Dog","Lion","Bird"],0,"It moves silently on 'little cat feet'."],
[21,"mcq",1,"Custard the dragon was mocked for being:",["Cowardly","Lazy","Greedy","Rude"],0,"Yet he alone fought the pirate."],
[22,"mcq",2,"The young man tells Anne Gregory she will be loved for her:",["Yellow hair","Wealth","Voice","Kindness"],0,"He means outward beauty."],
[23,"mcq",1,"Tricki fell ill because of:",["Overfeeding and no exercise","A dog fight","Poison","Cold weather"],0,"Mrs Pumphrey pampered him."],
[23,"sa3",2,"Why did Mrs Pumphrey call Tricki's recovery 'a triumph of surgery'?","She thought Herriot had performed some great surgery, when in fact he only stopped the overfeeding, gave water and exercise. Her words show her ignorance and create humour."],
[24,"mcq",1,"Hari Singh returned the money because he:",["Valued education and trust","Was caught","Missed his train","Was afraid of the police"],0,"He realised he would lose the chance to become educated."],
[25,"mcq",2,"Max jumped out of the window because:",["He believed there was a balcony","He was pushed","He heard a shot","He wanted to escape a fire"],0,"Ausable invented the balcony."],
[26,"mcq",1,"Horace Danby stole in order to buy:",["Rare books","Jewellery","A car","Land"],0,"He loved rare, expensive books."],
[27,"mcq",1,"Griffin became invisible by:",["Taking a rare drug","Wearing a magic cloak","Using a machine","Prayer"],0,"He swallowed rare drugs."],
[27,"la",3,"Griffin was a brilliant scientist but a lawless person. Discuss.","He discovered how to become invisible — a great scientific achievement. But he used it to steal, set fire to his landlord's house, rob a shop and an inn, and attack people. He showed no remorse. The story shows that science without ethics is dangerous."],
[28,"mcq",2,"Ebright's interest in science began with:",["Collecting butterflies","Building radios","Reading comics","Astronomy"],0,"His mother encouraged him."],
[29,"mcq",1,"Matilda borrowed a necklace from:",["Mme Forestier","Her sister","A jeweller","Her husband's boss"],0,"Her rich friend."],
[29,"la",3,"What lesson does 'The Necklace' teach?","Matilda's vanity made her borrow a necklace to look rich; when she lost it, pride stopped her from telling the truth. The couple spent ten years in poverty paying for a replacement, only to learn the original was fake. The story teaches that false pride and pretence lead to ruin, while honesty could have saved years of hardship."],
[30,"mcq",1,"Bholi refused to marry Bishamber because he:",["Demanded dowry","Was poor","Was too young","Lived far away"],0,"His greed and insult gave her the courage to refuse."],
[31,"mcq",2,"The Martians misread a book of:",["Nursery rhymes","Science","Maps","History"],0,"Mother Goose rhymes made them panic."]
]});
/* Class 10 Hindi Course A (002) and Course B (085), CBSE 2026-27. Original summaries and questions in Hindi. */
XS("hiA10",{cls:"10",name:"Hindi A",total:"80 theory + 20 internal",color:"#be123c",dark:"#fb7185",board:[80,180],
pattern:[["A","बहुविकल्पी प्रश्न (व्याकरण और साहित्य)","mcq",16,1],["B","लघु उत्तरीय प्रश्न","sa2",8,2],["C","लघु उत्तरीय प्रश्न","sa3",4,3],["D","दीर्घ उत्तरीय प्रश्न","la",2,5]],
cols:["पढ़ा","अभ्यास","दोहराया"],
units:[["क्षितिज भाग 2: काव्य खंड",null,["पद — सूरदास","राम-लक्ष्मण-परशुराम संवाद — तुलसीदास","आत्मकथ्य — जयशंकर प्रसाद","उत्साह और अट नहीं रही है — निराला","यह दंतुरित मुसकान और फसल — नागार्जुन","संगतकार — मंगलेश डबराल"]],
["क्षितिज भाग 2: गद्य खंड",null,["नेताजी का चश्मा — स्वयं प्रकाश","बालगोबिन भगत — रामवृक्ष बेनीपुरी","लखनवी अंदाज़ — यशपाल","एक कहानी यह भी — मन्नू भंडारी","नौबतखाने में इबादत — यतींद्र मिश्र","संस्कृति — भदंत आनंद कौसल्यायन"]],
["कृतिका भाग 2",null,["माता का अँचल — शिवपूजन सहाय","साना-साना हाथ जोड़ि — मधु कांकरिया","मैं क्यों लिखता हूँ? — अज्ञेय"]],
["व्याकरण और रचनात्मक लेखन",36,["व्याकरण: वाक्य भेद, वाच्य, पद परिचय, अलंकार","रचनात्मक लेखन: पत्र, विज्ञापन, सूचना, लघुकथा, ई-मेल"]]],
facts:[["प्रश्न-पत्र","अपठित बोध 14 · व्याकरण 16 · पाठ्यपुस्तक 30 · रचनात्मक लेखन 20 = 80"],["रचना के आधार पर वाक्य","सरल · संयुक्त (और, या, किंतु) · मिश्र (कि, जो, जब, यदि)"],["वाच्य","कर्तृवाच्य · कर्मवाच्य · भाववाच्य"],["पद परिचय","शब्द का भेद, लिंग, वचन, कारक और संबंध बताना"],["उत्प्रेक्षा अलंकार","मानो, जानो, मनु, जनु से संभावना"],["मानवीकरण","निर्जीव या प्रकृति पर मानवीय भाव का आरोप"],["अतिशयोक्ति","बात को बढ़ा-चढ़ाकर कहना"],["श्लेष","एक शब्द के एक से अधिक अर्थ"]],
tips:["हर पाठ का केंद्रीय भाव, संदेश और पात्रों की विशेषताएँ याद करें।","काव्यांश के प्रश्नों में दी गई पंक्तियों से उत्तर लिखें और भाव स्पष्ट करें।","व्याकरण के अंक आसान हैं: हर दिन 10 प्रश्न हल करें।","पत्र और ई-मेल का प्रारूप (फ़ॉर्मैट) सही रखें, शब्द-सीमा का ध्यान रखें।","CBSE हर वर्ष कुछ पाठों को परीक्षा से बाहर रखता है; अपने स्कूल की सूची से मिलान कर लें।"],
notes:[
`## सार
- सूरदास के पदों में गोपियाँ उद्धव से बात करती हैं, जो कृष्ण का योग-संदेश लेकर आए हैं।
- गोपियाँ व्यंग्य करती हैं कि उद्धव प्रेम से अछूते रहे, जैसे कमल का पत्ता पानी में रहकर भी भीगता नहीं।
- वे कहती हैं कि उनका मन कृष्ण में ही लगा है, योग उनके लिए कड़वी ककड़ी जैसा है।
- अंत में वे कहती हैं कि राजा का धर्म प्रजा को सताना नहीं है।
## विशेषताएँ
- ब्रजभाषा, वियोग शृंगार, उपालंभ (उलाहना), व्यंग्य और उपमा-रूपक अलंकार।`,
`## सार
- सीता स्वयंवर में शिव-धनुष टूटने पर परशुराम क्रोध में आते हैं।
- लक्ष्मण व्यंग्य से कहते हैं कि बचपन में ऐसे कई धनुष तोड़े; परशुराम अपने फरसे और क्षत्रिय-संहार की बातें करते हैं।
- राम शांत और विनम्र रहकर क्रोध को शांत करने का प्रयास करते हैं।
## विशेषताएँ
- अवधी भाषा, दोहा-चौपाई छंद, वीर और हास्य-व्यंग्य का प्रयोग। लक्ष्मण: तेजस्वी, निडर; राम: धैर्यवान; परशुराम: क्रोधी।`,
`## सार
- मित्रों ने प्रसाद से आत्मकथा लिखने को कहा; कवि मना करते हैं।
- वे कहते हैं कि उनका जीवन साधारण है, उसमें दुख और कमियाँ हैं; दूसरों की कमज़ोरियाँ दिखाना या अपनी मधुर स्मृतियाँ बाँटना उन्हें ठीक नहीं लगता।
## विशेषताएँ
- छायावादी शैली, विनम्रता, प्रतीक और बिंब; मधुर संस्कृतनिष्ठ खड़ी बोली।`,
`## उत्साह
- कवि बादल को क्रांति और नई ऊर्जा का प्रतीक मानता है; वह तपती धरती को ठंडक और लोगों को आशा देता है।
## अट नहीं रही है
- फागुन की सुंदरता हर ओर फैली है; पेड़ों पर नई पत्तियाँ और फूल, मन प्रसन्न।
## विशेषताएँ
- प्रकृति-चित्रण, मानवीकरण, आह्वान गीत।`,
`## यह दंतुरित मुसकान
- छोटे बच्चे की दाँत निकलती मुसकान से कवि का कठोर मन पिघल जाता है; वह माँ का आभार मानता है।
## फसल
- फसल अनेक नदियों के पानी, मिट्टी के गुण, सूरज की किरणों, हवा और किसानों की मेहनत का मिला-जुला परिणाम है।
## विशेषताएँ
- सरल भाषा, वात्सल्य भाव, प्रकृति और श्रम का सम्मान।`,
`## सार
- संगतकार मुख्य गायक के साथ गाता है और उसके स्वर को सहारा देता है।
- वह जानबूझकर अपनी आवाज़ मुख्य गायक से ऊँची नहीं उठाता; यह उसकी कमजोरी नहीं, मनुष्यता है।
## संदेश
- हर सफलता के पीछे कई सहयोगियों का योगदान होता है जिन्हें श्रेय नहीं मिलता।`,
`## सार
- हालदार साहब कस्बे से गुजरते हुए नेताजी सुभाषचंद्र बोस की मूर्ति देखते हैं, जिस पर संगमरमर का चश्मा नहीं, असली चश्मा लगा होता है।
- कैप्टन नाम का एक गरीब चश्मेवाला बार-बार मूर्ति का चश्मा बदलता रहता है।
- कैप्टन की मृत्यु के बाद एक बच्चा सरकंडे का चश्मा लगा देता है; हालदार साहब भावुक हो जाते हैं।
## संदेश
- देशभक्ति का भाव साधारण लोगों में भी जीवित है; शहीदों का सम्मान करें।`,
`## सार
- बालगोबिन भगत गृहस्थ होकर भी संत थे: कबीर के पद गाते, खेती करते, किसी से झगड़ा नहीं करते।
- बेटे की मृत्यु पर वे शोक नहीं, उत्सव मनाते हैं और बहू को दूसरी शादी के लिए भेज देते हैं।
- बूढ़े होकर भी गंगा-स्नान की नियम-यात्रा करते हैं और अंत तक नियम निभाते हैं।
## विशेषताएँ
- सामाजिक रूढ़ियों का विरोध, सादगी और सच्ची भक्ति।`,
`## सार
- रेल के डिब्बे में एक नवाब साहब खीरे काटकर, नमक-मिर्च लगाकर, सूँघकर खिड़की से बाहर फेंक देते हैं।
- वे दिखाते हैं कि नवाब खीरा खाते नहीं, केवल सूँघकर पेट भर लेते हैं।
## संदेश
- दिखावे और झूठी शान पर व्यंग्य; लेखक का मत कि बिना घटना और पात्र के कहानी नहीं बनती।`,
`## सार
- मन्नू भंडारी अपने पिता और अजमेर के कॉलेज के दिनों को याद करती हैं।
- पिता के गुस्से और शक्की स्वभाव के साथ उनका देश-प्रेम भी था; हिंदी प्राध्यापिका शीला अग्रवाल ने लेखिका में आत्मविश्वास भरा।
- 1946-47 के स्वतंत्रता आंदोलन में लेखिका भाषण देती और हड़तालें करवाती थीं।
## विशेषताएँ
- आत्मकथ्य शैली, स्त्री-स्वाभिमान और स्वाधीनता की भावना।`,
`## सार
- शहनाई वादक बिस्मिल्ला खाँ का जीवन: काशी के बालाजी मंदिर के नौबतखाने में रियाज़, गंगा और काशी से प्रेम।
- वे मुहर्रम में शोक में डूबते थे और होली-दिवाली भी उसी अपनापन से मनाते थे।
- भारत रत्न पाकर भी सादगी नहीं छोड़ी; सुर को ख़ुदा की देन मानते रहे।
## संदेश
- संगीत, सांप्रदायिक सद्भाव और विनम्रता।`,
`## सार
- लेखक सभ्यता और संस्कृति का अंतर समझाते हैं: नई खोज करने की योग्यता और प्रेरणा संस्कृति है, उसका परिणाम सभ्यता।
- आग और सुई-धागे की खोज के उदाहरण; मानव कल्याण की भावना ही सच्ची संस्कृति है।
- जो चीज़ मानव का अहित करे, वह असंस्कृति है।`,
`## सार
- लेखक अपने बचपन को याद करते हैं: पिता के साथ पूजा, खेल-खिलौने, बारात और खेती के खेल।
- पिता से अधिक लगाव होने पर भी साँप से डरकर भागते समय बच्चा माँ के आँचल में ही छिपता है।
## संदेश
- माँ की ममता की शक्ति; ग्रामीण बचपन का सुंदर चित्रण।`,
`## सार
- लेखिका सिक्किम (गंगटोक, यूमथांग, कटाओ) की यात्रा करती हैं।
- हिमालय की सुंदरता, बर्फ़, झरने, प्रार्थना-ध्वज और पहाड़ी लोगों का कठिन जीवन देखती हैं; सड़क बनाने वाली स्त्रियाँ काम करती दिखती हैं।
- पर्यावरण प्रदूषण से पहाड़ों पर बर्फ़ कम होने की चिंता।
## विशेषताएँ
- यात्रा-वृत्तांत, प्रकृति-प्रेम और श्रमिकों के प्रति संवेदना।`,
`## सार
- अज्ञेय बताते हैं कि वे भीतरी विवशता को पहचानने और उससे मुक्त होने के लिए लिखते हैं।
- अनुभव और अनुभूति में अंतर: अनुभूति गहरी संवेदना है।
- हिरोशिमा पर गिरे बम के प्रभाव (पत्थर पर पड़ी मानव छाया) को देखकर उन्होंने कविता लिखी।`,
`## रचना के आधार पर वाक्य भेद
- सरल वाक्य: एक मुख्य क्रिया। संयुक्त वाक्य: दो स्वतंत्र वाक्य और, किंतु, या से जुड़े। मिश्र वाक्य: एक प्रधान और एक आश्रित उपवाक्य (कि, जो, जब, यदि)।
## वाच्य
- कर्तृवाच्य: कर्ता प्रधान (राम पत्र लिखता है)। कर्मवाच्य: कर्म प्रधान (राम द्वारा पत्र लिखा जाता है)। भाववाच्य: भाव प्रधान, प्रायः असमर्थता (मुझसे चला नहीं जाता)।
## पद परिचय
- वाक्य के पद का भेद, उपभेद, लिंग, वचन, कारक और अन्य पदों से संबंध बताना।
## अलंकार
- उत्प्रेक्षा (मानो, जनु), अतिशयोक्ति, मानवीकरण, श्लेष — परिभाषा और उदाहरण पहचानें।`,
`## पत्र लेखन
- औपचारिक पत्र: प्रेषक का पता, दिनांक, प्राप्तकर्ता, विषय, संबोधन, मुख्य भाग, समापन, नाम।
## अन्य लेखन
- विज्ञापन: आकर्षक शीर्षक, मुख्य जानकारी, संपर्क; 25–50 शब्द।
- सूचना: शीर्षक 'सूचना', संस्था का नाम, दिनांक, विषय, विवरण और जारीकर्ता।
- लघुकथा: लगभग 100 शब्द, एक घटना, एक संदेश।
- ई-मेल: प्रति, विषय, संबोधन, संक्षिप्त मुख्य भाग।`],
bank:[
[0,"mcq",1,"गोपियाँ उद्धव की तुलना किससे करती हैं?",["कमल के पत्ते से","चंदन से","मोती से","बादल से"],0,"जैसे कमल का पत्ता पानी में रहकर भी नहीं भीगता, वैसे उद्धव प्रेम से अछूते रहे।"],
[0,"sa3",2,"गोपियों को योग का संदेश कैसा लगता है और क्यों?","उन्हें योग कड़वी ककड़ी जैसा लगता है। उनका मन कृष्ण के प्रेम में डूबा है; मन तो एक ही है जो कृष्ण के साथ चला गया, इसलिए योग उनके किसी काम का नहीं।"],
[1,"mcq",1,"शिव-धनुष टूटने पर कौन क्रोधित होकर आए?",["परशुराम","विश्वामित्र","जनक","रावण"],0,"परशुराम शिव के भक्त थे।"],
[1,"sa3",2,"लक्ष्मण के स्वभाव की दो विशेषताएँ बताइए।","लक्ष्मण निडर और वाक्पटु हैं; वे परशुराम के क्रोध से नहीं डरते और व्यंग्य से उत्तर देते हैं। वे बड़ों के प्रति आदर तो रखते हैं, पर अनुचित बात सहन नहीं करते।"],
[2,"mcq",2,"प्रसाद आत्मकथा क्यों नहीं लिखना चाहते?",["अपने जीवन को साधारण मानते हैं","समय नहीं था","लिखना नहीं आता","प्रकाशक नहीं मिला"],0,"विनम्रता और निजी स्मृतियों की रक्षा।"],
[3,"mcq",1,"'उत्साह' कविता में बादल किसका प्रतीक है?",["क्रांति और नई ऊर्जा","दुख","आलस्य","अंधकार"],0,"कवि बादल से गरजने का आह्वान करता है।"],
[4,"mcq",1,"'फसल' कविता के अनुसार फसल किसका परिणाम है?",["पानी, मिट्टी, धूप, हवा और श्रम का","केवल बारिश का","केवल बीज का","केवल खाद का"],0,"प्रकृति और मनुष्य दोनों के सहयोग से।"],
[5,"sa3",2,"संगतकार अपनी आवाज़ ऊँची क्यों नहीं करता?","वह मुख्य गायक को आगे रखना चाहता है। उसकी हिचक में मनुष्यता है, कमज़ोरी नहीं; वह सहयोगी की भूमिका ईमानदारी से निभाता है।"],
[6,"mcq",1,"मूर्ति पर चश्मा कौन बदलता था?",["कैप्टन चश्मेवाला","हालदार साहब","मूर्तिकार","पानवाला"],0,"गरीब कैप्टन देशभक्ति से ऐसा करता था।"],
[6,"la",3,"'नेताजी का चश्मा' कहानी का संदेश स्पष्ट कीजिए।","कहानी बताती है कि देशभक्ति केवल बड़े लोगों में नहीं, साधारण लोगों में भी होती है। गरीब कैप्टन अपने सीमित साधनों से नेताजी की मूर्ति का सम्मान करता है, और उसकी मृत्यु के बाद एक बच्चा सरकंडे का चश्मा लगाता है। यह दिखाता है कि नई पीढ़ी में भी देश-प्रेम जीवित है, और हमें शहीदों का सम्मान करना चाहिए।"],
[7,"mcq",1,"बालगोबिन भगत किसके पद गाते थे?",["कबीर","सूर","तुलसी","मीरा"],0,"वे कबीर को 'साहब' मानते थे।"],
[7,"sa3",2,"बेटे की मृत्यु पर भगत का व्यवहार कैसा था?","उन्होंने शोक नहीं किया; आत्मा के परमात्मा से मिलने का उत्सव मानकर गीत गाए। बहू को रोने के बजाय उत्सव मनाने को कहा और बाद में उसे पुनर्विवाह के लिए भेज दिया।"],
[8,"mcq",2,"नवाब साहब ने खीरे के साथ क्या किया?",["सूँघकर बाहर फेंक दिया","खा लिया","लेखक को दिया","बेच दिया"],0,"नवाबी दिखावे पर व्यंग्य।"],
[9,"mcq",1,"लेखिका की प्रेरणा देने वाली प्राध्यापिका कौन थीं?",["शीला अग्रवाल","सुशीला","महादेवी","सुभद्रा"],0,"उन्होंने साहित्य और राजनीति में रुचि जगाई।"],
[10,"mcq",1,"बिस्मिल्ला खाँ कौन-सा वाद्य बजाते थे?",["शहनाई","सितार","तबला","बाँसुरी"],0,"वे भारत रत्न से सम्मानित थे।"],
[11,"sa3",2,"लेखक के अनुसार सभ्यता और संस्कृति में क्या अंतर है?","नई खोज करने की योग्यता, प्रवृत्ति और प्रेरणा संस्कृति है; उस खोज से जो परिणाम (साधन, रहन-सहन) मिलते हैं, वह सभ्यता है। मानव कल्याण की भावना संस्कृति का मूल है।"],
[12,"mcq",2,"साँप से डरकर बच्चा किसकी शरण में गया?",["माँ के आँचल में","पिता की गोद में","दादी के पास","मित्रों के पास"],0,"संकट में माँ की ममता सबसे बड़ा सहारा है।"],
[13,"mcq",1,"'साना-साना हाथ जोड़ि' किस राज्य की यात्रा का वर्णन है?",["सिक्किम","असम","हिमाचल","उत्तराखंड"],0,"गंगटोक, यूमथांग की यात्रा।"],
[14,"mcq",2,"अज्ञेय ने किस घटना से प्रेरित होकर कविता लिखी?",["हिरोशिमा पर बम","भारत-विभाजन","भूकंप","बाढ़"],0,"पत्थर पर पड़ी मानव छाया ने उन्हें झकझोरा।"],
[15,"mcq",1,"'मुझसे चला नहीं जाता' किस वाच्य का उदाहरण है?",["भाववाच्य","कर्तृवाच्य","कर्मवाच्य","कोई नहीं"],0,"भाव प्रधान, असमर्थता दिखाता है।"],
[15,"mcq",1,"'जो मेहनत करता है, वह सफल होता है' — वाक्य का भेद:",["मिश्र वाक्य","सरल वाक्य","संयुक्त वाक्य","प्रश्नवाचक"],0,"'जो' से आश्रित उपवाक्य जुड़ा है।"],
[15,"mcq",2,"'मानो' शब्द से कौन-सा अलंकार पहचाना जाता है?",["उत्प्रेक्षा","श्लेष","अतिशयोक्ति","यमक"],0,"संभावना प्रकट होती है।"],
[15,"mcq",1,"'वह आया और बैठ गया' किस प्रकार का वाक्य है?",["संयुक्त","सरल","मिश्र","आज्ञावाचक"],0,"दो स्वतंत्र वाक्य 'और' से जुड़े हैं।"],
[16,"mcq",1,"औपचारिक पत्र के अंत में प्रायः क्या लिखा जाता है?",["भवदीय","तुम्हारा प्यारा","शुभाशीष","प्रिय मित्र"],0,"औपचारिक पत्रों में 'भवदीय/भवदीया'।"],
[16,"la",2,"अपने क्षेत्र में पानी की कमी की शिकायत करते हुए नगर निगम अधिकारी को पत्र लिखिए।","प्रारूप: प्रेषक का पता, दिनांक, सेवा में (अधिकारी का पद और पता), विषय, महोदय/महोदया। मुख्य भाग: समस्या का परिचय, कितने दिनों से पानी नहीं आ रहा, लोगों को होने वाली परेशानी, शीघ्र समाधान का अनुरोध। समापन: धन्यवाद, भवदीय, नाम।"]
]});

XS("hiB10",{cls:"10",name:"Hindi B",total:"80 theory + 20 internal",color:"#e11d48",dark:"#fda4af",board:[80,180],
pattern:[["A","बहुविकल्पी प्रश्न (व्याकरण और साहित्य)","mcq",16,1],["B","लघु उत्तरीय प्रश्न","sa2",8,2],["C","लघु उत्तरीय प्रश्न","sa3",4,3],["D","दीर्घ उत्तरीय प्रश्न","la",2,5]],
cols:["पढ़ा","अभ्यास","दोहराया"],
units:[["स्पर्श भाग 2: काव्य खंड",null,["साखी — कबीर","पद — मीरा","मनुष्यता — मैथिलीशरण गुप्त","पर्वत प्रदेश में पावस — सुमित्रानंदन पंत","तोप — वीरेन डंगवाल","कर चले हम फ़िदा — कैफ़ी आज़मी","आत्मत्राण — रवींद्रनाथ ठाकुर"]],
["स्पर्श भाग 2: गद्य खंड",null,["बड़े भाई साहब — प्रेमचंद","डायरी का एक पन्ना — सीताराम सेकसरिया","तताँरा-वामीरो कथा — लीलाधर मंडलोई","तीसरी कसम के शिल्पकार शैलेंद्र — प्रहलाद अग्रवाल","अब कहाँ दूसरे के दुख से दुखी होने वाले — निदा फ़ाज़ली","पतझर में टूटी पत्तियाँ — रवींद्र केलेकर","कारतूस — हबीब तनवीर"]],
["संचयन भाग 2",null,["हरिहर काका — मिथिलेश्वर","सपनों के-से दिन — गुरदयाल सिंह","टोपी शुक्ला — राही मासूम रज़ा"]],
["व्याकरण और रचनात्मक लेखन",36,["व्याकरण: पदबंध, वाक्य रूपांतरण, समास, मुहावरे","रचनात्मक लेखन: पत्र, विज्ञापन, सूचना, लघुकथा, ई-मेल"]]],
facts:[["प्रश्न-पत्र","अपठित 14 · व्याकरण 16 · पाठ्यपुस्तक 30 · लेखन 20 = 80"],["पदबंध","कई पद मिलकर एक पद का काम करें: संज्ञा, सर्वनाम, विशेषण, क्रिया, क्रियाविशेषण पदबंध"],["समास","अव्ययीभाव · तत्पुरुष · कर्मधारय · द्विगु · द्वंद्व · बहुव्रीहि"],["द्विगु","पहला पद संख्यावाचक: त्रिलोक, चौराहा"],["द्वंद्व","दोनों पद प्रधान: माता-पिता"],["बहुव्रीहि","अन्य अर्थ प्रधान: दशानन (रावण)"],["वाक्य रूपांतरण","सरल ↔ संयुक्त ↔ मिश्र, अर्थ न बदले"]],
tips:["हर पाठ का सार, पात्र और संदेश याद करें।","व्याकरण में समास-विग्रह और पदबंध पहचान का रोज़ अभ्यास करें।","मुहावरों का अर्थ और वाक्य-प्रयोग दोनों लिखें।","CBSE हर वर्ष कुछ पाठ परीक्षा से बाहर रखता है; अपने स्कूल की सूची से मिलान करें।"],
notes:[
`## सार
- कबीर की साखियाँ: मीठी वाणी बोलो, ईश्वर हमारे भीतर है, अहंकार छोड़ो, निंदक को पास रखो क्योंकि वह स्वभाव निर्मल करता है।
- ज्ञान का एक अक्षर (प्रेम) पढ़ने वाला ही सच्चा पंडित है।
## विशेषताएँ
- सधुक्कड़ी भाषा, दोहा छंद, सरल उपदेश।`,
`## सार
- मीरा श्रीकृष्ण से अपनी पीड़ा हरने की विनती करती हैं, जैसे उन्होंने द्रौपदी और प्रह्लाद की रक्षा की।
- वे कृष्ण की चाकर (सेविका) बनकर उनके दर्शन पाना चाहती हैं।
## विशेषताएँ
- राजस्थानी-ब्रज मिश्रित भाषा, दास्य भक्ति, गेयता।`,
`## सार
- सच्चा मनुष्य वही है जो दूसरों के लिए जिए और मरे।
- दधीचि, कर्ण, रंतिदेव जैसे दानियों के उदाहरण; धन का घमंड न करो, सब एक पिता की संतान हैं।
## संदेश
- परोपकार, एकता और उदारता।`,
`## सार
- वर्षा ऋतु में पर्वतीय प्रदेश का दृश्य पल-पल बदलता है: पहाड़ अपना रूप तालाब रूपी दर्पण में देखते हैं, झरने गिरते हैं, बादल छा जाते हैं।
## विशेषताएँ
- मानवीकरण, चित्रात्मक भाषा, प्रकृति-प्रेम।`,
`## सार
- कंपनी बाग में रखी पुरानी तोप 1857 की याद दिलाती है; कभी इसने अनेक वीरों को मारा था।
- अब बच्चे उस पर बैठते हैं, चिड़ियाँ गपशप करती हैं; कोई तोप कितनी भी बड़ी हो, एक दिन उसका मुँह बंद हो ही जाता है।
## संदेश
- अत्याचार का अंत निश्चित है; विरासत को याद रखें।`,
`## सार
- एक सैनिक शहीद होने से पहले देशवासियों से कहता है कि अब देश की रक्षा उनके हाथ में है।
- गीत 1962 के युद्ध की पृष्ठभूमि पर लिखा गया।
## संदेश
- बलिदान, देशभक्ति और कर्तव्य।`,
`## सार
- कवि ईश्वर से यह नहीं माँगता कि दुख न आए; वह दुख सहने की शक्ति और आत्मविश्वास माँगता है।
## संदेश
- संघर्ष से भागो नहीं, उसका सामना करो।`,
`## सार
- बड़े भाई साहब पढ़ाई में बहुत मेहनत करते हैं पर बार-बार फेल होते हैं; छोटा भाई खेलता-कूदता है फिर भी पास हो जाता है।
- भाई साहब उसे उपदेश देते हैं; अंत में स्वीकार करते हैं कि बड़ा होने के नाते वे उसका ध्यान रखते हैं।
## संदेश
- रटंत शिक्षा पर व्यंग्य; अनुभव और बड़े भाई के कर्तव्य का महत्व।`,
`## सार
- 26 जनवरी 1931 को कोलकाता में स्वतंत्रता दिवस मनाने के लिए झंडा फहराने और सभाओं का आयोजन हुआ।
- पुलिस के लाठीचार्ज के बावजूद महिलाएँ और पुरुष बड़ी संख्या में शामिल हुए; सुभाषचंद्र बोस भी जुलूस में थे।
## संदेश
- सामूहिक देशभक्ति और साहस।`,
`## सार
- अंदमान-निकोबार की लोककथा: तताँरा और वामीरो अलग गाँवों के थे; गाँव की परंपरा उनके प्रेम के विरुद्ध थी।
- अपमान से दुखी होकर तताँरा तलवार से धरती चीर देता है; दोनों अलग हो जाते हैं। उनके बलिदान के बाद गाँवों के बीच विवाह होने लगे।
## संदेश
- प्रेम और त्याग से रूढ़ियाँ टूटती हैं।`,
`## सार
- गीतकार शैलेंद्र ने 'तीसरी कसम' फ़िल्म बनाई; यह फणीश्वरनाथ रेणु की कहानी पर आधारित थी।
- वे पैसे के लिए नहीं, कला और भावना के लिए फ़िल्म बनाते हैं; फ़िल्म को बाद में सम्मान मिला पर आर्थिक सफलता नहीं।
## संदेश
- कलाकार की ईमानदारी और संवेदनशीलता।`,
`## सार
- पहले लोग पशु-पक्षियों और प्रकृति का दुख भी समझते थे; अब मनुष्य स्वार्थी होकर समुद्र, पेड़ और पक्षियों के घर छीन रहा है।
## संदेश
- प्रकृति और सभी प्राणियों के प्रति संवेदना।`,
`## गिन्नी का सोना
- शुद्ध सोने में ताँबा मिलाकर गहने मज़बूत बनते हैं; आदर्शवादी लोग शुद्ध सोना हैं, व्यवहारवादी लोग मिलावट वाला सोना।
## झेन की देन
- जापान में चा-नो-यू (चाय समारोह) से मन शांत होता है; वर्तमान में जीना सीखो।`,
`## सार
- एकांकी 1799 के समय का: वज़ीर अली अंग्रेज़ों के ख़िलाफ़ लड़ रहा था।
- वह कर्नल के खेमे में अकेले आता है, कारतूस माँगता है और अपना नाम बताकर चला जाता है; उसकी बहादुरी से कर्नल चकित रह जाता है।
## संदेश
- साहस और आज़ादी की भावना।`,
`## सार
- हरिहर काका निःसंतान हैं; उनकी ज़मीन के लिए भाई और ठाकुरबारी के महंत दोनों उन्हें अपने वश में करना चाहते हैं।
- दोनों पक्ष उन्हें डराते और सताते हैं; अंत में काका समझ जाते हैं और ज़मीन किसी को नहीं लिखते।
## संदेश
- धन के लोभ में रिश्ते और धर्म दोनों का दुरुपयोग।`,
`## सार
- लेखक अपने स्कूल के दिनों को याद करते हैं: छुट्टियों का मज़ा, गृहकार्य का डर, पीटी मास्टर का कड़ा अनुशासन और हेडमास्टर का स्नेह।
## संदेश
- बचपन, शिक्षा व्यवस्था और शिक्षक-छात्र संबंध।`,
`## सार
- टोपी (हिंदू) और इफ़्फ़न (मुसलमान) की गहरी दोस्ती, जो धर्म से ऊपर है।
- टोपी को इफ़्फ़न की दादी से अपनापन मिलता है, जो उसे घर में नहीं मिलता।
## संदेश
- प्रेम और मित्रता धर्म और जाति की दीवारों से बड़ी है।`,
`## पदबंध
- कई पद मिलकर एक पद का काम करें: संज्ञा पदबंध (मेरे घर के सामने वाला पेड़), क्रिया पदबंध (पढ़ता रहता है), विशेषण पदबंध।
## वाक्य रूपांतरण
- सरल, संयुक्त और मिश्र वाक्य में बदलना; अर्थ न बदले।
## समास
- विग्रह करके पहचानें: तत्पुरुष (राजपुत्र = राजा का पुत्र), कर्मधारय (नीलकमल), द्विगु (पंचवटी), द्वंद्व (दाल-रोटी), बहुव्रीहि (लंबोदर = गणेश), अव्ययीभाव (प्रतिदिन)।
## मुहावरे
- अर्थ और वाक्य में प्रयोग: आँखें खुलना, नाक में दम करना, हाथ-पाँव फूलना।`,
`## रचनात्मक लेखन
- औपचारिक पत्र: पता, दिनांक, सेवा में, विषय, संबोधन, मुख्य भाग, भवदीय।
- विज्ञापन (25–50 शब्द), सूचना, लघुकथा (लगभग 100 शब्द), ई-मेल (प्रति, विषय, संदेश)।`],
bank:[
[0,"mcq",1,"कबीर के अनुसार सच्चा पंडित कौन है?",["जो प्रेम का एक अक्षर पढ़ ले","जो बहुत ग्रंथ पढ़े","जो पूजा करे","जो धनवान हो"],0,"प्रेम का ज्ञान ही सच्चा ज्ञान है।"],
[0,"sa3",2,"कबीर निंदक को पास रखने की सलाह क्यों देते हैं?","निंदक हमारी कमियाँ बताता है, जिससे हम उन्हें सुधार सकते हैं। वह बिना पानी और साबुन के स्वभाव को निर्मल कर देता है।"],
[1,"mcq",1,"मीरा स्वयं को कृष्ण की क्या बनाना चाहती हैं?",["चाकर (सेविका)","रानी","सखी","शिष्या"],0,"सेवा के बहाने दर्शन और भक्ति।"],
[2,"mcq",2,"'मनुष्यता' कविता के अनुसार सच्चा मनुष्य कौन है?",["जो दूसरों के लिए जिए","जो धनवान हो","जो बलवान हो","जो विद्वान हो"],0,"परोपकार ही मनुष्यता है।"],
[3,"mcq",1,"पहाड़ अपना प्रतिबिंब किसमें देखते हैं?",["तालाब में","आकाश में","बादलों में","झरनों में"],0,"तालाब दर्पण जैसा है।"],
[4,"mcq",1,"तोप किस घटना की याद दिलाती है?",["1857 का संग्राम","1947 की आज़ादी","1962 का युद्ध","1919 का हत्याकांड"],0,"कंपनी बाग की धरोहर।"],
[5,"mcq",2,"'कर चले हम फ़िदा' गीत किस युद्ध की पृष्ठभूमि पर है?",["1962 का भारत-चीन युद्ध","1971 का युद्ध","1857","कारगिल"],0,"फ़िल्म 'हकीकत' के लिए लिखा गया।"],
[6,"mcq",1,"'आत्मत्राण' में कवि ईश्वर से क्या माँगता है?",["दुख सहने की शक्ति","धन","दुखों से छुटकारा","लंबी आयु"],0,"वह संघर्ष का साहस माँगता है।"],
[7,"mcq",1,"बड़े भाई साहब छोटे भाई से कितने वर्ष बड़े थे?",["पाँच","दो","तीन","सात"],0,"वे पाँच साल बड़े और तीन दर्जे आगे थे (फेल होने से फ़ासला घटता गया)।"],
[7,"la",3,"'बड़े भाई साहब' कहानी में शिक्षा-व्यवस्था पर क्या व्यंग्य है?","भाई साहब रटकर पढ़ते हैं, फिर भी फेल होते हैं। कहानी दिखाती है कि शिक्षा रटंत और परीक्षा-केंद्रित है, जिसमें समझ और जीवन के अनुभव का महत्व कम है। अंत में भाई साहब मानते हैं कि अनुभव और बड़ों की ज़िम्मेदारी किताबी ज्ञान से बढ़कर है।"],
[8,"mcq",2,"'डायरी का एक पन्ना' किस दिन की घटना है?",["26 जनवरी 1931","15 अगस्त 1947","26 जनवरी 1950","9 अगस्त 1942"],0,"कोलकाता में स्वतंत्रता दिवस का आयोजन।"],
[9,"mcq",1,"तताँरा-वामीरो कथा किस द्वीप-समूह की लोककथा है?",["अंदमान-निकोबार","लक्षद्वीप","श्रीलंका","मालदीव"],0,"कार-निकोबार क्षेत्र की कथा।"],
[10,"mcq",1,"'तीसरी कसम' फ़िल्म किसकी कहानी पर आधारित थी?",["फणीश्वरनाथ रेणु","प्रेमचंद","यशपाल","शैलेंद्र"],0,"रेणु की कहानी 'मारे गए गुलफ़ाम'।"],
[11,"sa3",2,"निदा फ़ाज़ली प्रकृति के प्रति मनुष्य के व्यवहार पर क्या कहते हैं?","मनुष्य ने स्वार्थ में जंगल काटे, समुद्र को पीछे धकेला और पक्षियों के घर छीन लिए। पहले लोग सब प्राणियों का दुख समझते थे; अब संवेदना कम हो गई है, जिसका दंड प्रकृति देती है।"],
[12,"mcq",2,"'झेन की देन' में चाय समारोह को क्या कहते हैं?",["चा-नो-यू","इकेबाना","ओरिगामी","हाइकु"],0,"जापानी चाय समारोह।"],
[13,"mcq",1,"'कारतूस' एकांकी का नायक कौन है?",["वज़ीर अली","कर्नल","सवार","टीपू सुल्तान"],0,"वह अंग्रेज़ों से लोहा लेता है।"],
[14,"mcq",1,"हरिहर काका के पीछे लोग क्यों पड़े थे?",["उनकी ज़मीन के लिए","उनके ज्ञान के लिए","उनके घर के लिए","उनकी गायों के लिए"],0,"धन के लोभ में।"],
[15,"mcq",2,"'सपनों के-से दिन' में कौन-सा अध्यापक कठोर अनुशासन रखते थे?",["पीटी मास्टर","हेडमास्टर","संगीत मास्टर","हिंदी मास्टर"],0,"पीटी सर प्रीतम चंद।"],
[16,"mcq",1,"टोपी शुक्ला का सबसे अच्छा मित्र कौन था?",["इफ़्फ़न","रामदुलारी","मुन्नी","भैरव"],0,"दोस्ती धर्म से ऊपर।"],
[17,"mcq",1,"'चौराहा' में कौन-सा समास है?",["द्विगु","द्वंद्व","बहुव्रीहि","तत्पुरुष"],0,"पहला पद संख्यावाचक (चार)।"],
[17,"mcq",2,"'दशानन' (रावण) में कौन-सा समास है?",["बहुव्रीहि","द्विगु","कर्मधारय","अव्ययीभाव"],0,"दस मुँह वाला = रावण (अन्य अर्थ)।"],
[17,"mcq",1,"'नाक में दम करना' मुहावरे का अर्थ है:",["बहुत परेशान करना","साँस रोकना","गुस्सा होना","सम्मान करना"],0,"बहुत तंग करना।"],
[18,"mcq",1,"सूचना लेखन में सबसे ऊपर क्या लिखा जाता है?",["संस्था का नाम और 'सूचना'","प्रिय मित्र","भवदीय","विषय नहीं"],0,"फिर दिनांक, विषय और विवरण।"]
]});
