/* Class 11 Physics, Chemistry, Maths, Biology: chapter notes, school-exam patterns and more questions (CBSE 2026-27, NCERT rationalised). Adds to the packs in c11.js. */
(function(){const X=window.XSUB||{};if(!X.phy11)return;
const add=(k,o)=>{const p=X[k];if(!p)return;Object.assign(p,{cls:"11",total:o.total,pattern:o.pattern,notes:o.notes});(o.bank||[]).forEach(r=>p.bank.push(r))};
const PSC=[["A","MCQ and Assertion–Reason","mcq",16,1],["B","Very short answer","sa2",5,2],["C","Short answer","sa3",7,3],["D","Case-based","case",2,4],["E","Long answer","la",3,5]];
add("phy11",{total:"70 theory + 30 practical",pattern:PSC,notes:[
`## Measurement
- SI base units: metre, kilogram, second, ampere, kelvin, mole, candela.
- Significant figures: all non-zero digits count; zeros between them count; trailing zeros after a decimal point count. In multiplication or division keep the least number of significant figures.
- Errors: absolute, relative and percentage error. For Z = AᵖBᑫ, ΔZ/Z = p(ΔA/A) + q(ΔB/B).
## Dimensions
- Every physical quantity has dimensions in [M L T]: force [MLT⁻²], work [ML²T⁻²], power [ML²T⁻³].
- Uses: check equations (dimensional homogeneity) and derive relations; limits: cannot find dimensionless constants or handle sums of terms.`,
`## Motion in one dimension
- Position, displacement, average and instantaneous velocity (v = dx/dt), acceleration (a = dv/dt).
- Equations for uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as, sₙ (nth second) = u + a(2n − 1)/2.
## Graphs
- x–t graph slope = velocity; v–t graph slope = acceleration, area = displacement.
- Free fall: a = g ≈ 9.8 m/s² downward.
- Relative velocity in one dimension: v_AB = v_A − v_B.`,
`## Vectors
- Vectors have magnitude and direction; add by triangle or parallelogram law. Resolve into components: Aₓ = A cos θ, A_y = A sin θ.
- Unit vectors î, ĵ, k̂. |A + B| = √(A² + B² + 2AB cos θ).
## Projectile and circular motion
- Projectile at angle θ: time of flight T = 2u sin θ/g, max height H = u² sin²θ/2g, range R = u² sin 2θ/g (maximum at 45°). Path is a parabola.
- Uniform circular motion: centripetal acceleration a = v²/r = ω²r towards the centre; v = ωr.`,
`## Newton's laws
- First law: inertia. Second law: F = dp/dt = ma. Third law: action and reaction are equal and opposite, acting on different bodies.
- Impulse = FΔt = change in momentum. Conservation of linear momentum when no external force acts (recoil of a gun).
## Friction and circular motion
- Static friction up to μₛN; kinetic friction μₖN (μₖ < μₛ). Rolling friction is much smaller.
- Free-body diagrams: show all forces on one body. Connected bodies: write F = ma for each.
- Banking of roads: v² = rg tan θ (no friction); with friction the maximum safe speed increases.`,
`## Work and energy
- Work W = F·s = Fs cos θ; by a variable force, area under the F–x graph.
- Work–energy theorem: net work = change in kinetic energy. KE = ½mv² = p²/2m.
- Potential energy: gravitational mgh; spring ½kx². Conservative forces: work independent of path.
## Power and collisions
- Power P = W/t = F·v (watt).
- Elastic collision: momentum and KE conserved; inelastic: only momentum conserved (perfectly inelastic: bodies stick).
- 1D elastic collision with equal masses: velocities exchange.`,
`## Centre of mass
- r_cm = Σmᵢrᵢ/M. The centre of mass moves as if all mass were there and all external forces acted on it.
## Rotation
- Torque τ = r × F; angular momentum L = r × p = Iω. τ = dL/dt; L is conserved if net torque is zero (a skater pulling in arms spins faster).
- Moment of inertia: ring MR², disc ½MR², solid sphere ⅖MR², rod about centre ML²/12. Parallel axis: I = I_cm + Md²; perpendicular axis: I_z = I_x + I_y (planar body).
- Rotational KE = ½Iω². Equilibrium of a rigid body: net force zero and net torque zero.`,
`## Gravitation
- Newton's law: F = Gm₁m₂/r², G = 6.67 × 10⁻¹¹ N m²/kg². Kepler's laws: elliptical orbits, equal areas in equal times, T² ∝ r³.
- g = GM/R². With height: g_h ≈ g(1 − 2h/R) for small h; with depth: g_d = g(1 − d/R); zero at the centre.
## Energy and satellites
- Gravitational potential energy U = −GMm/r.
- Escape speed vₑ = √(2GM/R) = √(2gR) ≈ 11.2 km/s for Earth.
- Orbital speed v₀ = √(GM/r); near Earth vₑ = √2 v₀. A geostationary satellite has period 24 h.`,
`## Elasticity
- Stress = force/area; strain = change in dimension/original dimension.
- Hooke's law: stress ∝ strain within the elastic limit.
- Young's modulus Y = (F/A)/(ΔL/L); bulk modulus B = −p/(ΔV/V); shear modulus G = shear stress/shear strain.
- Stress–strain curve: proportional limit, elastic limit, yield point, fracture point. Steel is more elastic than rubber (higher Y).`,
`## Fluids at rest
- Pressure P = F/A; at depth h: P = P₀ + ρgh. Pascal's law: pressure applied to an enclosed fluid is transmitted equally (hydraulic lift).
- Buoyancy (Archimedes): upthrust = weight of fluid displaced.
## Fluids in motion
- Equation of continuity A₁v₁ = A₂v₂. Bernoulli: P + ½ρv² + ρgh = constant (aerofoil lift, atomiser).
- Viscosity; Stokes' law F = 6πηrv; terminal velocity. Reynolds number decides streamline or turbulent flow.
- Surface tension: excess pressure in a drop 2S/r, in a soap bubble 4S/r; capillary rise h = 2S cos θ/ρgr.`,
`## Temperature and expansion
- Scales: K = °C + 273.15; F = 9C/5 + 32.
- Linear expansion ΔL = αLΔT; area and volume expansion; β ≈ 2α, γ ≈ 3α. Water is densest at 4 °C (anomalous expansion).
## Heat transfer
- Specific heat Q = mcΔT; latent heat Q = mL (fusion, vaporisation).
- Conduction (rate = KAΔT/L), convection, radiation.
- Newton's law of cooling: rate of cooling ∝ temperature difference with surroundings (small differences).`,
`## Laws of thermodynamics
- Zeroth law defines temperature (thermal equilibrium).
- First law: ΔQ = ΔU + ΔW (W = PΔV for gas). Internal energy depends only on state.
- Processes: isothermal (ΔU = 0), adiabatic (Q = 0, PVᵞ = constant), isobaric, isochoric (W = 0).
## Engines
- Second law: heat cannot flow by itself from cold to hot; no engine converts all heat to work.
- Heat engine efficiency η = 1 − Q₂/Q₁; Carnot engine η = 1 − T₂/T₁ (maximum possible). Refrigerator coefficient of performance = Q₂/W.`,
`## Kinetic theory of gases
- Ideal gas equation PV = nRT (R = 8.314 J/mol K). Gas molecules are point masses in random motion with elastic collisions.
- Pressure P = ⅓ρv̄², i.e. PV = ⅓Nmv̄².
- Average KE per molecule = (3/2)kT; temperature is a measure of average kinetic energy.
## Speeds and energy
- v_rms = √(3RT/M). Law of equipartition: ½kT per degree of freedom.
- Specific heats: monatomic Cv = 3R/2, γ = 5/3; diatomic Cv = 5R/2, γ = 7/5. Mean free path decreases with density.`,
`## Simple harmonic motion
- Periodic motion where the restoring force F = −kx. Displacement x = A cos(ωt + φ); ω = 2π/T.
- v = ω√(A² − x²); a = −ω²x. Maximum speed Aω at the mean position; maximum acceleration Aω² at the extremes.
- Energy: total ½kA² constant; KE and PE exchange.
## Systems
- Spring: T = 2π√(m/k). Simple pendulum (small angles): T = 2π√(L/g); independent of mass.
- Damped oscillations lose energy; forced oscillations show resonance when the driving frequency equals the natural frequency.`,
`## Wave basics
- Transverse (string) and longitudinal (sound) waves. y = A sin(kx − ωt); k = 2π/λ, v = fλ = ω/k.
- Speed on a string v = √(T/μ); speed of sound v = √(γP/ρ) (Laplace correction to Newton's formula).
## Superposition
- Reflection: fixed end gives a phase change of π. Standing waves have nodes and antinodes.
- String fixed at both ends: fₙ = nv/2L. Closed pipe: odd harmonics only f = (2n − 1)v/4L; open pipe: all harmonics nv/2L.
- Beats: beat frequency = |f₁ − f₂|.`],
bank:[
[0,"sa3",2,"Check by dimensions whether v² = u² + 2as is correct.","[v²] = [L²T⁻²]; [u²] = [L²T⁻²]; [as] = [LT⁻²][L] = [L²T⁻²]. All terms have the same dimensions, so the equation is dimensionally correct (dimensions cannot check the factor 2)."],
[1,"sa3",2,"A ball is thrown up at 20 m/s. Find the maximum height and the time to reach it (g = 10 m/s²).","At the top v = 0. Time t = u/g = 2 s. Height h = u²/2g = 400/20 = 20 m."],
[2,"la",3,"Derive the expressions for the time of flight, maximum height and range of a projectile.","Initial velocity components: uₓ = u cos θ, u_y = u sin θ; a_y = −g, aₓ = 0. Time of flight: y = 0 again when t = 2u sin θ/g. Maximum height when v_y = 0: H = u² sin²θ/2g. Range R = uₓT = u cos θ × 2u sin θ/g = u² sin 2θ/g, maximum at θ = 45°."],
[3,"sa3",2,"Why does a cricketer move his hands back while catching a ball?","Moving the hands back increases the time over which the ball's momentum becomes zero. Since F = Δp/Δt, a longer time means a smaller force on the hands, so they are not hurt."],
[4,"sa3",2,"A body of 2 kg moving at 3 m/s collides elastically with an identical body at rest. Find their velocities after collision.","For an elastic collision between equal masses, velocities are exchanged: the first body stops (0 m/s) and the second moves at 3 m/s. Momentum (6 kg m/s) and KE (9 J) are conserved."],
[5,"sa3",2,"Why does a diver spin faster when he pulls his arms and legs in?","No external torque acts, so angular momentum L = Iω stays constant. Pulling in limbs reduces the moment of inertia I, so ω increases."],
[6,"sa3",2,"Find the escape speed from a planet of mass M and radius R. Does it depend on the mass of the object?","Kinetic energy must equal the work needed to reach infinity: ½mv² = GMm/R ⇒ vₑ = √(2GM/R). It does not depend on the mass m of the object."],
[7,"sa2",1,"State Hooke's law.","Within the elastic limit, stress is directly proportional to strain."],
[8,"sa3",2,"Explain why an aeroplane wing gets lift using Bernoulli's principle.","The wing is shaped so that air flows faster over the top than below. By Bernoulli, faster flow means lower pressure, so pressure below is greater than above; the pressure difference gives an upward lift."],
[9,"sa3",2,"Why is water densest at 4 °C, and why is this important for aquatic life?","Between 0 °C and 4 °C water contracts on heating (anomalous expansion), so it is densest at 4 °C. In winter the 4 °C water sinks while colder water and ice stay on top, so lakes freeze from the top and fish survive in the water below."],
[10,"la",3,"State the first law of thermodynamics. Apply it to isothermal and adiabatic processes of an ideal gas.","First law: heat supplied = change in internal energy + work done by the system: ΔQ = ΔU + ΔW. Isothermal: T constant, so ΔU = 0 and ΔQ = ΔW (all heat becomes work); W = nRT ln(V₂/V₁). Adiabatic: ΔQ = 0, so ΔW = −ΔU: work done by the gas lowers its internal energy and temperature; PVᵞ = constant."],
[11,"sa3",2,"Show that the average kinetic energy of a gas molecule is proportional to absolute temperature.","From kinetic theory PV = ⅓Nm v̄². With PV = NkT, ½m v̄² = (3/2)kT. So average KE per molecule = (3/2)kT ∝ T."],
[12,"sa3",2,"Find the time period of a simple pendulum of length 1 m on Earth (g = π² m/s²).","T = 2π√(L/g) = 2π√(1/π²) = 2 s."],
[13,"sa3",2,"Two tuning forks of 256 Hz and 260 Hz are sounded together. How many beats are heard per second? Explain beats.","Beats = 260 − 256 = 4 per second. When two waves of slightly different frequencies superpose, the loudness rises and falls periodically because they go in and out of phase."]]});

const CSC=[["A","MCQ and Assertion–Reason","mcq",16,1],["B","Very short answer","sa2",5,2],["C","Short answer","sa3",7,3],["D","Case-based","case",2,4],["E","Long answer","la",3,5]];
add("chem11",{total:"70 theory + 30 practical",pattern:CSC,notes:[
`## Basic concepts
- Matter: elements, compounds, mixtures. SI units; significant figures in calculations.
- Laws of chemical combination: conservation of mass, definite proportions, multiple proportions, Gay-Lussac's law of gaseous volumes, Avogadro's law.
## Mole concept
- 1 mole = 6.022 × 10²³ particles; molar mass in g/mol. Moles = mass/molar mass.
- Empirical and molecular formula; percentage composition.
- Stoichiometry and limiting reagent: the reactant used up first decides the product.
- Concentration: mass %, mole fraction, molarity (mol/L), molality (mol/kg solvent).`,
`## Subatomic particles and models
- Electron (Thomson), proton, neutron (Chadwick). Rutherford's nuclear model; drawbacks.
- Bohr's model for hydrogen: quantised orbits, Eₙ = −13.6/n² eV; spectral lines (Lyman, Balmer …).
## Quantum mechanical model
- Dual nature: de Broglie λ = h/mv. Heisenberg uncertainty Δx·Δp ≥ h/4π.
- Quantum numbers n, l, m_l, m_s; orbitals s, p, d, f and their shapes.
- Filling: Aufbau (n + l rule), Pauli exclusion, Hund's rule. Half-filled and fully filled subshells are extra stable (Cr: 3d⁵4s¹, Cu: 3d¹⁰4s¹).`,
`## Modern periodic table
- Modern periodic law: properties are a periodic function of atomic number. 18 groups, 7 periods; s, p, d, f blocks.
- IUPAC names for new elements (e.g., element 120 'unbinilium' style naming).
## Periodic trends
- Atomic radius decreases across a period, increases down a group.
- Ionisation enthalpy increases across a period, decreases down a group (exceptions: N > O, Be > B).
- Electron gain enthalpy becomes more negative across a period (Cl has the most negative).
- Electronegativity increases across, decreases down (F highest). Metallic character decreases across a period.`,
`## Bonds
- Octet rule (Kössel–Lewis); ionic bonds by transfer, covalent by sharing. Formal charge; limits of the octet rule.
- Bond parameters: length, angle, enthalpy, order. Resonance (O₃, CO₃²⁻). Polar bonds and dipole moment.
## Shapes and theories
- VSEPR: electron pairs repel; shapes — linear (BeCl₂), trigonal planar (BF₃), tetrahedral (CH₄), pyramidal (NH₃, 107°), bent (H₂O, 104.5°).
- Hybridisation: sp, sp², sp³, sp³d, sp³d².
- Molecular orbital theory: bond order = (Nb − Na)/2; O₂ is paramagnetic.
- Hydrogen bonding raises boiling points (H₂O, HF).`,
`## Thermodynamic terms
- System and surroundings; open, closed, isolated systems. State functions (U, H, S, G) depend only on the state.
- First law: ΔU = q + w. Enthalpy H = U + PV; ΔH = ΔU + ΔnRT.
## Enthalpy changes
- Standard enthalpies of formation, combustion, atomisation, neutralisation. Hess's law: the total enthalpy change is the same by any route.
- Spontaneity: entropy S measures disorder. Gibbs energy ΔG = ΔH − TΔS; ΔG < 0 means spontaneous.
- ΔG° = −RT ln K links thermodynamics and equilibrium.`,
`## Chemical equilibrium
- Dynamic equilibrium: forward and backward rates are equal. Law of mass action: Kc = [products]/[reactants] (each raised to its coefficient). Kp = Kc(RT)^Δn.
- Le Chatelier's principle: a system shifts to reduce the effect of a change in concentration, pressure or temperature. Catalysts do not shift equilibrium.
## Ionic equilibrium
- Acids and bases: Arrhenius, Brønsted–Lowry (conjugate pairs), Lewis.
- pH = −log[H⁺]; Kw = 10⁻¹⁴ at 25 °C. Weak acids: Ka; buffers resist pH change.
- Solubility product Ksp; common ion effect lowers solubility.`,
`## Oxidation and reduction
- Oxidation: loss of electrons (increase in oxidation number); reduction: gain of electrons. An oxidising agent gets reduced.
- Rules for oxidation numbers: elements 0; O usually −2 (−1 in peroxides); H +1 (−1 in metal hydrides); sum equals the charge.
## Redox reactions
- Types: combination, decomposition, displacement, disproportionation (same element oxidised and reduced).
- Balancing: oxidation-number method or half-reaction (ion–electron) method.
- Redox reactions in cells: electrode processes and the electrochemical series (more in Class 12).`,
`## Organic basics
- Carbon's tetravalency and hybridisation (sp³, sp², sp). Structural formulas: complete, condensed, bond-line.
- IUPAC nomenclature: longest chain, lowest locants, functional-group suffixes, prefixes for substituents.
- Isomerism: structural (chain, position, functional) and stereoisomerism.
## Reaction concepts
- Bond fission: homolytic (free radicals) and heterolytic (carbocations, carbanions). Electrophiles and nucleophiles.
- Electronic effects: inductive, resonance, electromeric, hyperconjugation.
- Purification: crystallisation, distillation, chromatography. Qualitative analysis (Lassaigne's test) and quantitative estimation.`,
`## Alkanes, alkenes, alkynes
- Alkanes: free-radical halogenation; conformations of ethane (staggered more stable than eclipsed).
- Alkenes: addition reactions; Markovnikov's rule (HBr adds H to the carbon with more H); peroxide effect gives anti-Markovnikov. Geometrical (cis–trans) isomerism.
- Alkynes: acidic hydrogen in terminal alkynes; addition reactions.
## Aromatic hydrocarbons
- Benzene: resonance-stabilised, follows Hückel's rule (4n + 2 π electrons).
- Electrophilic substitution: nitration, halogenation, sulphonation, Friedel–Crafts alkylation and acylation. Directive influence of groups (ortho/para vs meta). Some aromatic compounds are carcinogenic.`],
bank:[
[0,"sa3",2,"Calculate the number of moles and molecules in 36 g of water.","Molar mass of H₂O = 18 g/mol. Moles = 36/18 = 2 mol. Molecules = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴."],
[1,"sa3",2,"Write the electronic configurations of Cr (Z = 24) and Cu (Z = 29) and explain why they are exceptional.","Cr: [Ar] 3d⁵ 4s¹; Cu: [Ar] 3d¹⁰ 4s¹. Half-filled and completely filled d subshells have extra stability due to symmetrical distribution and higher exchange energy, so one 4s electron moves to 3d."],
[2,"sa3",2,"Why is the first ionisation enthalpy of nitrogen higher than that of oxygen?","N (2p³) has a half-filled, extra-stable 2p subshell. In O (2p⁴), one 2p orbital has a pair of electrons that repel each other, so removing one is easier. Hence IE₁ of N > O."],
[3,"la",3,"Using VSEPR theory, explain the shapes of CH₄, NH₃ and H₂O and why their bond angles differ.","All three have four electron pairs around the central atom (sp³). CH₄: four bond pairs → tetrahedral, 109.5°. NH₃: three bond pairs + one lone pair → trigonal pyramidal, about 107°. H₂O: two bond pairs + two lone pairs → bent, about 104.5°. Lone pairs repel more strongly than bond pairs (lp–lp > lp–bp > bp–bp), squeezing the bond angle."],
[4,"sa3",2,"State Hess's law and give one use.","The total enthalpy change of a reaction is the same whether it occurs in one step or several. Use: finding enthalpies of reactions that cannot be measured directly, such as the formation of CO from C and O₂."],
[5,"sa3",2,"Using Le Chatelier's principle, predict the effect of increasing pressure on N₂ + 3H₂ ⇌ 2NH₃.","Increasing pressure shifts equilibrium towards fewer gas moles. Left side has 4 moles, right side 2, so equilibrium shifts forward and more NH₃ forms."],
[6,"sa2",1,"Find the oxidation number of Mn in KMnO₄.","+1 + x + 4(−2) = 0 ⇒ x = +7."],
[7,"sa3",2,"Write the IUPAC names of CH₃CH₂CH(CH₃)CH₃ and CH₃COOH.","2-methylbutane; ethanoic acid."],
[8,"sa3",2,"State Markovnikov's rule with an example.","When an unsymmetrical reagent like HBr adds to an unsymmetrical alkene, the negative part (Br) goes to the carbon with fewer hydrogen atoms. Propene + HBr → 2-bromopropane (major)."]]});

const MSC=[["A","MCQ and Assertion–Reason","mcq",20,1],["B","Very short answer","sa2",5,2],["C","Short answer","sa3",6,3],["D","Long answer","la",4,5],["E","Case study","case",3,4]];
add("math11",{total:"80 theory + 20 internal",pattern:MSC,notes:[
`## Sets
- A set is a well-defined collection. Roster and set-builder forms. Empty, finite, infinite, equal sets; subsets; power set has 2ⁿ elements.
- Intervals: open (a, b), closed [a, b].
- Operations: union, intersection, difference, complement. De Morgan: (A ∪ B)′ = A′ ∩ B′, (A ∩ B)′ = A′ ∪ B′.
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Venn diagrams for word problems.`,
`## Relations
- Cartesian product A × B has n(A) × n(B) ordered pairs. A relation is any subset of A × B; domain, codomain, range.
## Functions
- A function gives each element of the domain exactly one image.
- Types: identity, constant, polynomial, rational, modulus, signum, greatest integer.
- Algebra of functions: (f + g)(x), (fg)(x), (f/g)(x) where g(x) ≠ 0.
- Read domain and range from graphs.`,
`## Angles and ratios
- Radian measure: π rad = 180°; arc length l = rθ.
- Signs of trigonometric functions in the four quadrants (ASTC). Domains and ranges; graphs of sin, cos, tan.
## Identities
- sin(x ± y), cos(x ± y), tan(x ± y) formulas; sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x = 1 − 2 sin²x = 2 cos²x − 1; tan 2x.
- sin 3x = 3 sin x − 4 sin³x; cos 3x = 4 cos³x − 3 cos x.
- Sum-to-product formulas, e.g., sin x + sin y = 2 sin((x + y)/2) cos((x − y)/2).`,
`## Complex numbers
- i = √−1; z = a + ib. Algebra of complex numbers; conjugate z̄ = a − ib; |z| = √(a² + b²).
- Argand plane; i² = −1, i³ = −i, i⁴ = 1.
- Multiplicative inverse 1/z = z̄/|z|².
## Quadratic equations
- With real coefficients and D < 0, roots are complex conjugates: x = [−b ± i√(4ac − b²)]/2a.`,
`## Linear inequalities
- Solve like equations, but reverse the sign when multiplying or dividing by a negative number.
- Represent solutions on the number line (open circle for < or >, closed for ≤ or ≥).
- Word problems: marks, costs, ranges of temperature.
- Graphs of inequalities in two variables (half-planes) are often studied for systems.`,
`## Counting
- Fundamental principle: if one event can occur in m ways and another in n ways, together in m × n ways.
- Factorial n! = n(n − 1)…1; 0! = 1.
## Permutations and combinations
- Permutations (order matters): ⁿPᵣ = n!/(n − r)!. With repeated objects: n!/(p! q! …).
- Combinations (selection): ⁿCᵣ = n!/(r!(n − r)!); ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
- Word clues: 'arrange' → permutation; 'choose/select/committee' → combination.`,
`## Binomial theorem
- (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ, r = 0 to n; n + 1 terms.
- General term Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.
- Middle term: if n is even, the (n/2 + 1)th; if odd, two middle terms.
- Pascal's triangle gives the coefficients; sum of coefficients = 2ⁿ.`,
`## Sequences and series
- AP: aₙ = a + (n − 1)d, Sₙ = n/2[2a + (n − 1)d]; arithmetic mean of a and b = (a + b)/2.
- GP: aₙ = arⁿ⁻¹, Sₙ = a(rⁿ − 1)/(r − 1) (r ≠ 1); infinite GP sum a/(1 − r) for |r| < 1.
- Geometric mean of a and b = √(ab); AM ≥ GM.`,
`## Straight lines
- Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁). Parallel lines: m₁ = m₂; perpendicular: m₁m₂ = −1.
- Forms: point-slope y − y₁ = m(x − x₁); slope-intercept y = mx + c; intercept x/a + y/b = 1; normal form; general Ax + By + C = 0.
- Distance of a point from a line = |Ax₁ + By₁ + C|/√(A² + B²); distance between parallel lines = |C₁ − C₂|/√(A² + B²).
- Angle between lines: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.`,
`## Conic sections
- Circle: (x − h)² + (y − k)² = r².
- Parabola y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a.
- Ellipse x²/a² + y²/b² = 1 (a > b): c² = a² − b², e = c/a < 1, latus rectum 2b²/a.
- Hyperbola x²/a² − y²/b² = 1: c² = a² + b², e = c/a > 1.`,
`## Three-dimensional geometry
- Coordinate axes and planes; the eight octants.
- Distance between points: √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²].
- Section formula in 3D works like 2D, with a z-coordinate.`,
`## Limits
- lim f(x) as x → a exists when the left and right limits are equal.
- Standard limits: lim (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹; lim sin x/x = 1; lim (1 − cos x)/x = 0 (x → 0).
## Derivatives
- First principle: f′(x) = lim [f(x + h) − f(x)]/h.
- Rules: (u ± v)′, (uv)′ = u′v + uv′, (u/v)′ = (u′v − uv′)/v².
- d/dx xⁿ = nxⁿ⁻¹; d/dx sin x = cos x; d/dx cos x = −sin x.`,
`## Measures of dispersion
- Range; mean deviation about the mean or median for ungrouped and grouped data.
- Variance σ² = Σ(x − x̄)²/n; standard deviation σ = √variance. For grouped data use the shortcut method with step deviation.
- Coefficient of variation = (σ/x̄) × 100: the series with the lower CV is more consistent.`,
`## Probability
- Random experiment, sample space, events (simple, compound, sure, impossible, mutually exclusive, exhaustive).
- Axiomatic approach: 0 ≤ P(E) ≤ 1, P(S) = 1.
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(not A) = 1 − P(A).
- Equally likely outcomes: P(E) = n(E)/n(S).`],
bank:[
[0,"sa3",2,"In a class of 60, 35 like cricket, 25 like football and 10 like both. How many like neither?","n(C ∪ F) = 35 + 25 − 10 = 50. Neither = 60 − 50 = 10."],
[1,"sa2",1,"If A = {1, 2} and B = {3, 4, 5}, how many relations are possible from A to B?","n(A × B) = 6, so 2⁶ = 64 relations."],
[2,"sa3",2,"Prove that sin 3x = 3 sin x − 4 sin³x.","sin 3x = sin(2x + x) = sin 2x cos x + cos 2x sin x = 2 sin x cos²x + (1 − 2 sin²x) sin x = 2 sin x(1 − sin²x) + sin x − 2 sin³x = 3 sin x − 4 sin³x."],
[3,"sa3",2,"Express (3 + 2i)/(1 − i) in the form a + ib.","Multiply by (1 + i)/(1 + i): (3 + 2i)(1 + i)/2 = (3 + 3i + 2i − 2)/2 = (1 + 5i)/2 = 1/2 + (5/2)i."],
[4,"sa2",1,"Solve −3x + 6 > 0 for real x.","−3x > −6 ⇒ x < 2 (sign reverses on dividing by −3). Solution (−∞, 2)."],
[5,"sa3",2,"In how many ways can a committee of 3 boys and 2 girls be chosen from 5 boys and 4 girls?","⁵C₃ × ⁴C₂ = 10 × 6 = 60."],
[6,"sa3",2,"Find the middle term in the expansion of (x + 2)⁶.","n = 6, so the middle term is T₄ = ⁶C₃ x³ 2³ = 20 × 8 x³ = 160x³."],
[7,"sa3",2,"Find the sum of the infinite GP 1 + 1/2 + 1/4 + …","a = 1, r = 1/2: S = a/(1 − r) = 1/(1/2) = 2."],
[8,"la",3,"Find the equation of the line through (2, 3) perpendicular to 3x − 4y + 5 = 0, and its distance from the origin.","Slope of given line = 3/4, so required slope = −4/3. Equation: y − 3 = −4/3 (x − 2) ⇒ 4x + 3y − 17 = 0. Distance from origin = |−17|/√(16 + 9) = 17/5."],
[9,"sa3",2,"Find the focus, directrix and latus rectum of y² = 12x.","4a = 12 ⇒ a = 3. Focus (3, 0); directrix x = −3; length of latus rectum 12."],
[10,"sa2",1,"Find the distance between (1, 2, 3) and (4, 6, 3).","√(9 + 16 + 0) = 5."],
[11,"sa3",2,"Find the derivative of x² sin x.","(uv)′ = u′v + uv′ = 2x sin x + x² cos x."],
[12,"la",3,"Find the mean and standard deviation of 6, 7, 10, 12, 13, 4, 8, 12.","Mean = 72/8 = 9. Deviations: −3, −2, 1, 3, 4, −5, −1, 3; squares sum = 9 + 4 + 1 + 9 + 16 + 25 + 1 + 9 = 74. Variance = 74/8 = 9.25; SD = √9.25 ≈ 3.04."],
[13,"sa3",2,"A card is drawn from a pack of 52. Find P(king or heart).","P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52. P = (4 + 13 − 1)/52 = 16/52 = 4/13."]]});

const BSC=[["A","MCQ and Assertion–Reason","mcq",16,1],["B","Very short answer","sa2",5,2],["C","Short answer","sa3",7,3],["D","Case-based","case",2,4],["E","Long answer","la",3,5]];
add("bio11",{total:"70 theory + 30 practical",pattern:BSC,notes:[
`## The living world
- Features of life: growth, reproduction, metabolism, cellular organisation, response to surroundings (consciousness is the defining one).
- Taxonomy: identification, nomenclature, classification. Binomial nomenclature (Linnaeus): genus capitalised, species small, italicised.
- Taxonomic categories: kingdom, phylum/division, class, order, family, genus, species.
- Taxonomic aids: herbarium, botanical gardens, museums, zoological parks, keys.`,
`## Five kingdoms (Whittaker)
- Monera: prokaryotes — archaebacteria (extreme habitats), eubacteria (cyanobacteria fix nitrogen; heterotrophic bacteria).
- Protista: single-celled eukaryotes — chrysophytes (diatoms), dinoflagellates, euglenoids, slime moulds, protozoans (Plasmodium, Paramecium).
- Fungi: chitin wall, heterotrophs — Phycomycetes, Ascomycetes, Basidiomycetes, Deuteromycetes.
- Plantae and Animalia.
## Others
- Viruses (nucleoprotein, obligate parasites), viroids (free RNA), lichens (alga + fungus, pollution indicators).`,
`## Plant groups
- Algae: green (Chlamydomonas), brown (Laminaria), red (Polysiphonia).
- Bryophytes ('amphibians of the plant kingdom'): gametophyte is dominant (Funaria, Marchantia).
- Pteridophytes: first vascular plants; sporophyte dominant (ferns, Selaginella shows heterospory).
- Gymnosperms: naked seeds (Cycas, Pinus). Angiosperms: seeds inside fruits; double fertilisation.
## Life cycles
- Haplontic (most algae), diplontic (seed plants), haplo-diplontic (bryophytes and pteridophytes).`,
`## Basis of classification
- Levels of organisation, symmetry (radial, bilateral), germ layers (diploblastic, triploblastic), coelom (acoelomate, pseudocoelomate, coelomate), segmentation, notochord.
## Phyla
- Porifera (canal system), Cnidaria (cnidoblasts), Ctenophora, Platyhelminthes (flatworms), Aschelminthes (roundworms), Annelida (segmented), Arthropoda (largest phylum, jointed legs), Mollusca, Echinodermata (water vascular system), Hemichordata, Chordata.
- Chordates: notochord, dorsal hollow nerve cord, pharyngeal gill slits. Classes: fishes, amphibians, reptiles, birds, mammals.`,
`## Root, stem and leaf
- Root types: tap and fibrous; modifications for storage (carrot), support (prop roots of banyan), respiration (pneumatophores).
- Stem modifications: tendrils, thorns, underground stems (potato, ginger).
- Leaf: venation (reticulate, parallel), phyllotaxy (alternate, opposite, whorled), simple and compound leaves.
## Flower, fruit, seed
- Inflorescence racemose or cymose. Flower parts: calyx, corolla, androecium, gynoecium; aestivation; placentation.
- Floral formula and diagram. Families: Fabaceae, Solanaceae, Liliaceae.
- Seeds: dicot (bean) and monocot (maize) structure.`,
`## Tissues
- Meristematic (apical, intercalary, lateral) and permanent tissues: simple (parenchyma, collenchyma, sclerenchyma) and complex (xylem, phloem).
- Tissue systems: epidermal, ground, vascular.
## Anatomy
- Dicot root: radial bundles, few xylem; monocot root: many xylem bundles.
- Dicot stem: ring of open vascular bundles; monocot stem: scattered closed bundles.
- Secondary growth in dicots: vascular cambium and cork cambium; annual rings; heartwood and sapwood.`,
`## Animal tissues
- Epithelial (squamous, cuboidal, columnar, ciliated; glands), connective (loose, dense, cartilage, bone, blood), muscular (skeletal, smooth, cardiac), neural.
- Cell junctions: tight, adhering and gap junctions.
## Frog (Rana)
- Morphology and anatomy: digestive, respiratory (skin, lungs), circulatory, excretory (ureotelic), nervous and reproductive systems.
- Frogs are cold-blooded and show camouflage and aestivation/hibernation.`,
`## Cell structure
- Cell theory (Schleiden, Schwann; Virchow: cells arise from cells).
- Prokaryotic cells: no nuclear membrane; plasmids, mesosomes, 70S ribosomes.
- Eukaryotic cells: membrane-bound organelles; fluid mosaic model of the plasma membrane.
## Organelles
- Endomembrane system: ER, Golgi, lysosomes, vacuoles. Mitochondria and plastids have their own DNA and 70S ribosomes.
- Ribosomes (80S in eukaryotes), cytoskeleton, cilia and flagella (9 + 2), centrosome.
- Nucleus: nuclear envelope with pores, chromatin, nucleolus. Chromosome types by centromere position.`,
`## Biomolecules
- Analysis of chemical composition: primary and secondary metabolites.
- Proteins (amino acids, peptide bonds; primary to quaternary structure), polysaccharides (cellulose, starch, glycogen), nucleic acids (nucleotides), lipids.
## Enzymes
- Biological catalysts that lower activation energy; active site; most are proteins.
- Factors: temperature, pH, substrate concentration.
- Inhibition: competitive (malonate inhibits succinic dehydrogenase). Cofactors: prosthetic groups, coenzymes, metal ions. Six classes of enzymes.`,
`## Cell cycle
- Interphase: G₁, S (DNA replication), G₂. M phase: karyokinesis and cytokinesis. G₀: quiescent stage.
## Mitosis and meiosis
- Mitosis (equational): prophase, metaphase, anaphase, telophase; gives two identical diploid cells — growth and repair.
- Meiosis (reductional): meiosis I (prophase I: leptotene, zygotene, pachytene — crossing over, diplotene — chiasmata, diakinesis) and meiosis II. Gives four haploid cells; creates variation.`,
`## Photosynthesis
- Site: chloroplast. Pigments: chlorophyll a (main), b, carotenoids, xanthophylls.
- Light reaction (grana): photolysis of water, O₂ release, ATP and NADPH formation; PS I and PS II; Z-scheme; chemiosmotic ATP synthesis.
- Dark reaction (stroma): Calvin cycle (C₃) — carboxylation by RuBisCO, reduction, regeneration.
- C₄ pathway (Hatch–Slack) in maize and sugarcane with Kranz anatomy avoids photorespiration.
- Factors: light, CO₂, temperature, water (Blackman's law of limiting factors).`,
`## Respiration
- Glycolysis (cytoplasm): glucose → 2 pyruvate, net 2 ATP.
- Anaerobic: fermentation to ethanol (yeast) or lactic acid.
- Aerobic: link reaction (pyruvate → acetyl CoA), Krebs cycle (mitochondrial matrix), electron transport system and oxidative phosphorylation (inner membrane).
- Respiratory quotient RQ = CO₂ released/O₂ used: carbohydrates 1, fats less than 1.`,
`## Plant growth
- Growth is irreversible increase in size; phases: meristematic, elongation, maturation. Growth rate: arithmetic and geometric.
- Differentiation, dedifferentiation and redifferentiation.
## Plant growth regulators
- Auxins (apical dominance, rooting), gibberellins (stem elongation, bolting), cytokinins (cell division, delay senescence), ethylene (ripening), abscisic acid (dormancy, stomatal closure — stress hormone).`,
`## Breathing
- Human respiratory system: nasal passage → pharynx → larynx → trachea → bronchi → bronchioles → alveoli.
- Mechanism: inspiration (diaphragm contracts, volume up, pressure down) and expiration.
- Respiratory volumes: tidal volume about 500 mL; vital capacity; residual volume.
## Gas exchange and transport
- Diffusion at alveoli based on partial pressures; most O₂ is carried as oxyhaemoglobin; CO₂ as bicarbonate (carbonic anhydrase).
- Disorders: asthma, emphysema, occupational respiratory disorders.`,
`## Blood and circulation
- Blood: plasma and formed elements (RBC, WBC, platelets). ABO and Rh blood groups; clotting.
- Lymph carries fats and returns fluid.
- Human heart: four chambers; double circulation. Cardiac cycle; heart sounds lub and dub; ECG (P, QRS, T waves).
- Regulation: SA node (pacemaker); nervous and hormonal control.
- Disorders: hypertension, coronary artery disease, angina, heart failure.`,
`## Excretion
- Ammonotelic (fish), ureotelic (mammals), uricotelic (birds, reptiles).
- Human excretory system: kidneys, ureters, bladder, urethra. Nephron: glomerulus, Bowman's capsule, PCT, loop of Henle, DCT, collecting duct.
- Urine formation: filtration, reabsorption, secretion. Counter-current mechanism concentrates urine.
- Regulation: ADH, renin–angiotensin, ANF. Disorders: uraemia, kidney stones; dialysis and transplant.`,
`## Movement and muscles
- Types of movement: amoeboid, ciliary, muscular.
- Skeletal muscle structure: sarcomere, actin and myosin; sliding filament theory; role of Ca²⁺ and ATP.
## Skeleton and joints
- Human skeleton: 206 bones — axial and appendicular.
- Joints: fibrous, cartilaginous, synovial (ball and socket, hinge, pivot, gliding, saddle).
- Disorders: myasthenia gravis, tetany, muscular dystrophy, arthritis, osteoporosis, gout.`,
`## Nervous system
- Neuron: dendrites, cell body, axon. Myelinated and non-myelinated fibres.
- Nerve impulse: resting potential, depolarisation, action potential; transmission across synapses (chemical and electrical).
- Central nervous system: forebrain (cerebrum, thalamus, hypothalamus), midbrain, hindbrain (pons, cerebellum, medulla).
- Reflex action and reflex arc.`,
`## Endocrine glands and hormones
- Hypothalamus controls the pituitary (releasing and inhibiting hormones).
- Pituitary: GH, TSH, ACTH, FSH, LH, prolactin, ADH, oxytocin. Pineal: melatonin. Thyroid: T₃, T₄ (iodine). Parathyroid: PTH (raises blood Ca²⁺). Thymus. Adrenal: adrenaline (fight or flight), cortisol, aldosterone. Pancreas: insulin and glucagon. Gonads: testosterone, oestrogen, progesterone.
- Mechanism of action: hormones bind to receptors on the membrane or inside the cell. Disorders: dwarfism, goitre, diabetes mellitus, Addison's disease.`],
bank:[
[0,"sa2",1,"Write two rules of binomial nomenclature.","The first word (genus) starts with a capital letter and the second (species) with a small letter; the name is printed in italics or underlined separately when handwritten."],
[1,"sa3",2,"What are lichens? Why are they good indicators of pollution?","Lichens are symbiotic associations of an alga (photosynthesis) and a fungus (shelter, absorption). They do not grow in polluted areas, especially with SO₂, so their presence indicates clean air."],
[2,"sa3",2,"Why are bryophytes called 'amphibians of the plant kingdom'?","They live on land but need water for sexual reproduction: the male gametes swim to the egg."],
[3,"sa3",2,"Name three features shared by all chordates.","A notochord, a dorsal hollow nerve cord and paired pharyngeal gill slits (at some stage of life)."],
[5,"sa3",2,"Differentiate between dicot and monocot stems.","Dicot: vascular bundles in a ring, open (with cambium), secondary growth occurs. Monocot: bundles scattered, closed (no cambium), no secondary growth, bundle sheath present."],
[7,"la",3,"Describe the fluid mosaic model of the plasma membrane.","Proposed by Singer and Nicolson (1972). The membrane is a lipid bilayer with proteins embedded (integral) or attached (peripheral). The lipid's quasi-fluid nature lets proteins move sideways, giving flexibility for growth, secretion, endocytosis and cell division. Carbohydrates attached to lipids and proteins act in recognition. The membrane is selectively permeable."],
[9,"sa3",2,"What is crossing over? In which stage does it occur and why is it important?","Exchange of segments between non-sister chromatids of homologous chromosomes at pachytene of prophase I of meiosis, by the enzyme recombinase. It produces new combinations of genes, a source of variation."],
[10,"sa3",2,"Why do C₄ plants show higher productivity in hot, dry conditions?","They fix CO₂ first in mesophyll cells (PEP case, which does not bind O₂) and release it in bundle sheath cells, raising the CO₂ around RuBisCO. This prevents photorespiration and keeps photosynthesis efficient at high temperature and light."],
[11,"sa3",2,"Calculate the RQ of tripalmitin: 2(C₅₁H₉₈O₆) + 145 O₂ → 102 CO₂ + 98 H₂O.","RQ = 102/145 ≈ 0.7. Fats have RQ less than 1."],
[13,"sa3",2,"How is oxygen transported in blood?","About 97% binds to haemoglobin in RBCs as oxyhaemoglobin, which forms where pO₂ is high (lungs) and releases O₂ where pO₂ is low (tissues). About 3% dissolves in plasma."],
[15,"sa3",2,"What is the counter-current mechanism in the kidney?","The opposite flow of filtrate in the two limbs of Henle's loop and of blood in the vasa recta keeps an increasing osmolarity towards the inner medulla (up to about 1200 mOsmol/L), helped by NaCl and urea. This lets water leave the collecting duct, concentrating the urine."],
[16,"sa3",2,"Explain the sliding filament theory.","During contraction, actin (thin) filaments slide over myosin (thick) filaments towards the centre of the sarcomere. Calcium released by the sarcoplasmic reticulum exposes binding sites on actin; myosin heads use ATP to form cross-bridges and pull. The I band and H zone shorten; the A band stays the same."],
[18,"sa3",2,"Why is the hypothalamus called the master of the pituitary?","It releases releasing and inhibiting hormones that control the secretion of anterior pituitary hormones, and its neurons make ADH and oxytocin stored in the posterior pituitary."]]});
})();
/* Class 11 Commerce: Accountancy, Business Studies, Economics (CBSE 2026-27, NCERT rationalised). Original notes and questions. */
XS("acc11",{cls:"11",name:"Accountancy",total:"80 theory + 20 project",color:"#b45309",dark:"#fbbf24",board:[80,180],
pattern:[["A","Objective (MCQ)","mcq",20,1],["B","Short answer I","sa3",4,3],["C","Short answer II","saAny",6,4],["D","Long answer","la",4,6]],
cols:["Theory","Practised","Revised"],
units:[["Part A: Theoretical framework",12,["Introduction to Accounting","Theory Base of Accounting"]],
["Part A: Accounting process",44,["Recording of Transactions – I","Recording of Transactions – II","Bank Reconciliation Statement","Trial Balance and Rectification of Errors","Depreciation, Provisions and Reserves"]],
["Part B: Financial statements",24,["Financial Statements – I","Financial Statements – II"]]],
facts:[["Accounting equation","Assets = Liabilities + Capital"],["Golden rules (modern)","Increase in assets/expenses: debit · increase in liabilities/capital/income: credit"],["Going concern","Business assumed to continue indefinitely"],["Accrual","Record income and expense when earned/incurred, not when cash moves"],["Prudence (conservatism)","Anticipate no profit, provide for all possible losses"],["Straight line depreciation","(Cost − scrap value)/useful life"],["Written down value","Fixed % on the reducing book value"],["Trial balance","Debit total = credit total (arithmetical accuracy)"],["Gross profit","Net sales − cost of goods sold"],["Capital vs revenue","Capital: long-term benefit · revenue: benefit within the year"]],
tips:["Always write narrations under journal entries.","Learn the accounting equation; check every transaction with it.","In depreciation questions, draw up the asset account year by year.","Rectification: first find what was done, then what should have been done; the entry is the difference."],
notes:[
`## Accounting basics
- Accounting identifies, measures, records and communicates financial information to users.
- Users: owners, managers, investors, lenders, government, employees.
- Qualitative characteristics: reliability, relevance, understandability, comparability.
- Basic terms: assets, liabilities, capital, revenue, expense, drawings, debtors, creditors, goods, purchases, sales.
- Book-keeping is recording; accounting also includes summarising, analysing and interpreting.`,
`## Concepts and principles (GAAP)
- Business entity, money measurement, going concern, accounting period, cost, dual aspect, revenue recognition, matching, full disclosure, consistency, conservatism (prudence), materiality, objectivity.
## Standards and bases
- Accounting Standards (AS) and Ind AS (converged with IFRS) bring uniformity.
- Cash basis vs accrual basis: companies must follow accrual.
- GST: input tax credit can be set off against output tax.`,
`## Source documents and journal
- Vouchers prepared from source documents (invoice, receipt, bill).
- Accounting equation approach and rules of debit and credit.
- Journal: date, particulars, L.F., debit amount, credit amount, narration. Compound entries combine several debits or credits.
## Ledger
- Each account summarises entries; posting from the journal; balancing accounts (debit balance or credit balance).`,
`## Special purpose books
- Cash book: simple (cash only), double column (cash and bank). Contra entries (cash deposited into bank) are marked C.
- Petty cash book (imprest system) for small expenses.
- Purchases book (credit purchases of goods), sales book (credit sales of goods), purchases return and sales return books, journal proper (for remaining entries such as opening entries and adjustments).`,
`## Bank reconciliation statement
- Prepared to explain the difference between the cash book's bank balance and the pass book balance on a date.
- Causes: cheques issued but not presented, cheques deposited but not cleared, bank charges, interest credited, direct deposits, errors.
- Start with one balance, add or subtract each difference correctly, end at the other balance; overdraft balances reverse the signs.`,
`## Trial balance
- A list of ledger balances showing debit total = credit total; prepared to check arithmetic accuracy.
- Errors not disclosed by it: errors of omission, commission (compensating), principle, and complete wrong posting to the right side.
## Rectification
- Errors before preparing a trial balance are corrected in the same account.
- After the trial balance, one-sided errors go through a Suspense Account.
- Errors of principle: capital and revenue items mixed up.`,
`## Depreciation
- Fall in the value of fixed assets due to use, time and obsolescence. Causes: wear and tear, expiry of legal rights, obsolescence, depletion.
- Methods: straight line (equal every year) and written down value (fixed % on book value: higher in early years).
- Recording: charge to the asset account directly, or create a provision for depreciation (accumulated depreciation) account. Sale of asset: compute profit or loss on sale.
## Provisions and reserves
- Provision: charge against profit for a known liability or loss (doubtful debts). Reserve: appropriation of profit (general reserve, capital reserve, secret reserve).`,
`## Trading and profit and loss account
- Capital vs revenue expenditure and receipts.
- Trading account: opening stock, purchases, direct expenses vs sales and closing stock → gross profit.
- Profit and loss account: indirect expenses and incomes → net profit.
- Balance sheet: assets and liabilities in order of liquidity or permanence (marshalling).`,
`## Adjustments in final accounts
- Closing stock, outstanding expenses, prepaid expenses, accrued income, income received in advance, depreciation, bad debts, provision for doubtful debts, provision for discount on debtors, manager's commission, interest on capital and drawings.
- Every adjustment is shown in two places (the dual aspect).`],
bank:[
[0,"mcq",1,"The last step of the accounting process is:",["Communicating information","Recording","Classifying","Summarising"],0,"Information is communicated to users."],
[0,"sa3",2,"Give any three users of accounting information and their needs.","Owners: profit and safety of capital. Lenders: ability to repay loans and interest. Government: tax and regulation. Employees: job security and bonus."],
[1,"mcq",2,"According to the going concern concept, a business is assumed to:",["Continue for a long time","Close at year end","Make only profit","Keep no records"],0,"So fixed assets are shown at cost less depreciation."],
[1,"sa3",2,"Explain the dual aspect concept with an example.","Every transaction affects at least two accounts equally, so Assets = Liabilities + Capital always holds. Example: buying furniture for cash ₹5,000 increases furniture and decreases cash by ₹5,000."],
[2,"mcq",1,"Goods withdrawn by the owner for personal use are debited to:",["Drawings A/c","Purchases A/c","Sales A/c","Capital A/c"],0,"Drawings Dr, To Purchases."],
[2,"sa3",2,"Journalise: Started business with cash ₹50,000; bought goods on credit from Ravi ₹10,000.","Cash A/c Dr 50,000 To Capital A/c 50,000 (business started). Purchases A/c Dr 10,000 To Ravi 10,000 (goods bought on credit)."],
[3,"mcq",1,"A contra entry is recorded in a:",["Double column cash book","Sales book","Purchases book","Journal proper only"],0,"Both cash and bank columns are affected."],
[4,"mcq",2,"Cheques deposited but not yet credited by the bank cause the pass book balance to be:",["Less than the cash book balance","More than the cash book balance","Equal","Overdrawn"],0,"The bank has not credited them yet."],
[4,"la",3,"Prepare a BRS: cash book balance ₹8,000; cheques issued but not presented ₹2,000; cheques deposited but not cleared ₹1,500; bank charges ₹100 not in cash book.","Balance as per cash book 8,000. Add cheques issued but not presented 2,000 → 10,000. Less cheques deposited but not cleared 1,500 and bank charges 100 → 8,400. Balance as per pass book ₹8,400."],
[5,"mcq",2,"Which error is NOT revealed by a trial balance?",["Error of principle","Wrong totalling of a ledger","Posting to the wrong side","Omission of one side of an entry"],0,"It affects both sides correctly."],
[5,"sa3",2,"What is a suspense account?","A temporary account used to make the trial balance agree when it does not tally; it is closed when the errors are found and rectified."],
[6,"mcq",1,"Under the written down value method, depreciation:",["Decreases every year","Is the same every year","Increases every year","Is zero"],0,"It is a fixed % of a falling book value."],
[6,"la",3,"A machine costs ₹1,00,000 with a scrap value of ₹10,000 and life of 9 years. Find annual depreciation by the straight line method and the book value after 3 years.","Depreciation = (1,00,000 − 10,000)/9 = ₹10,000 per year. After 3 years book value = 1,00,000 − 30,000 = ₹70,000."],
[7,"mcq",1,"Carriage inwards is shown in the:",["Trading account","Profit and loss account","Balance sheet","Cash book"],0,"It is a direct expense."],
[8,"sa3",2,"How is outstanding salary of ₹2,000 treated in final accounts?","Added to salary on the debit side of the profit and loss account, and shown as a current liability in the balance sheet."]]});

XS("bst11",{cls:"11",name:"Business Studies",total:"80 theory + 20 project",color:"#0369a1",dark:"#38bdf8",board:[80,180],
pattern:[["A","Objective (MCQ)","mcq",20,1],["B","Short answer I","sa3",4,3],["C","Short answer II","saAny",6,4],["D","Long answer","la",4,6]],
cols:["Read","Notes","Revised"],
units:[["Part A: Foundations of business",null,["Business, Trade and Commerce","Forms of Business Organisation","Public, Private and Global Enterprises","Business Services","Emerging Modes of Business","Social Responsibility of Business and Business Ethics"]],
["Part B: Finance and trade",null,["Sources of Business Finance","Small Business and Entrepreneurship","Internal Trade","International Business"]]],
facts:[["Business","Economic activity for profit: industry + commerce"],["Commerce","Trade + auxiliaries to trade (transport, banking, insurance, warehousing, advertising)"],["Sole proprietor","Unlimited liability, full control"],["Partnership","2 to 50 partners (Companies Act rule), governed by the 1932 Act"],["Private company","Minimum 2 members, maximum 200"],["Public company","Minimum 7 members, no maximum"],["Joint Hindu family business","Karta manages; members by birth"],["MSME","Classified by investment and turnover (2020 criteria)"],["GST","Indirect tax on goods and services since 1 July 2017"],["e-business","Business transactions through the internet"]],
tips:["Learn each form of organisation with merits, limitations and suitability.","Use real examples (Tata, Amul, SBI, Indian Railways) in answers.","Distinguish clearly: comparison questions carry full marks only when points are matched."],
notes:[
`## Business and its parts
- Business: regular economic activity of producing or buying and selling goods and services for profit.
- Classification: industry (primary, secondary, tertiary) and commerce (trade + auxiliaries).
- Objectives: profit, market standing, innovation, productivity, social responsibility.
- Business risk: uncertainty of profit or loss; profit is the reward for risk.`,
`## Forms of business organisation
- Sole proprietorship: single owner, unlimited liability, quick decisions, limited capital.
- Joint Hindu family business: run by the karta under Hindu law.
- Partnership: agreement between partners; unlimited liability (LLP limits it); registration optional.
- Cooperative society: voluntary, democratic (one member one vote), service motive.
- Joint stock company: separate legal entity, limited liability, perpetual succession, transferable shares; private and public companies.
- Choice depends on cost, liability, continuity, control, capital needed, nature of business.`,
`## Public, private and global enterprises
- Public sector forms: departmental undertaking (Railways), statutory corporation (LIC), government company (51% or more owned by government).
- Changing role of the public sector after 1991: disinvestment, focus on core sectors.
- Global enterprises (MNCs): huge capital, presence in many countries, advanced technology, central control.
- Joint ventures and public–private partnerships (PPP).`,
`## Business services
- Banking: commercial banks accept deposits and lend; e-banking (NEFT, RTGS, UPI).
- Insurance: principles of utmost good faith, insurable interest, indemnity, subrogation, contribution, mitigation; life, fire, marine insurance.
- Communication: postal and telecom services.
- Transport and warehousing: remove barriers of place and time.`,
`## Emerging modes of business
- e-business: B2B, B2C, C2C, intra-business; benefits: easy formation, speed, global reach, lower cost.
- Security and safety concerns: data and transaction risks, identity theft.
- Outsourcing: contracting out non-core activities (BPO, KPO) to specialists; saves cost and lets firms focus on core work.`,
`## Social responsibility
- Responsibility towards owners, workers, consumers, government and community.
- Arguments for: justification of existence, long-term interest, public image, avoiding regulation.
- Environmental protection: control pollution, follow laws, use clean technology.
## Business ethics
- Moral standards in business: honesty, fairness, no exploitation.
- Elements: top management commitment, code of conduct, compliance mechanisms, employee involvement.
- Companies Act 2013 makes CSR spending mandatory for certain large companies.`,
`## Sources of finance
- Need: fixed capital (long-term assets) and working capital (day-to-day).
- Owners' funds: equity shares, retained earnings. Borrowed funds: debentures, loans from banks and financial institutions, public deposits, trade credit.
- Short-term: trade credit, bank overdraft, commercial paper, factoring.
- International: ADRs, GDRs, external commercial borrowings.
- Choice depends on cost, risk, control, flexibility and tax benefits.`,
`## Small business and entrepreneurship
- MSMEs are classified by investment in plant and machinery and by turnover.
- Role: employment, balanced regional development, exports, use of local resources.
- Problems: finance, raw materials, marketing, technology, competition.
- Government support: MSME schemes, credit guarantee, Startup India, Udyam registration.
- Entrepreneurship: creating a new venture by taking risks; qualities and process.`,
`## Internal trade
- Buying and selling within a country: wholesale and retail.
- Wholesalers serve manufacturers (large orders, warehousing, financing) and retailers (supply, credit, risk-bearing).
- Retailers: itinerant (hawkers, peddlers) and fixed-shop (small shops, departmental stores, chain stores, supermarkets).
- GST simplified internal trade with one tax across states.`,
`## International business
- Trade across borders: exports and imports; also licensing, franchising, contract manufacturing, joint ventures, wholly owned subsidiaries.
- Export procedure: order, licence, letter of credit, pre-shipment finance, customs clearance, shipping bill, bill of lading, realising payment.
- Documents: invoice, certificate of origin, bill of lading, letter of credit.
- Institutions: WTO, IMF, World Bank; export promotion councils and SEZs.`],
bank:[
[0,"mcq",1,"Which is an auxiliary to trade?",["Banking","Mining","Farming","Manufacturing"],0,"Banking helps trade by providing finance."],
[0,"sa3",2,"Explain any three objectives of business.","Profit earning for survival and growth; market standing to compete well; innovation in products and methods; productivity; social responsibility towards society."],
[1,"mcq",2,"Which form of business has perpetual succession?",["Joint stock company","Sole proprietorship","Partnership","Joint Hindu family business"],0,"A company continues irrespective of member changes."],
[1,"la",3,"Distinguish between a private company and a public company.","Members: private min 2 max 200; public min 7, no max. Shares: private restricts transfer, public shares are freely transferable. Invitation to public: private cannot invite the public to subscribe; public can. Directors: private min 2, public min 3. Prospectus: not needed for private."],
[2,"mcq",1,"Indian Railways is an example of a:",["Departmental undertaking","Statutory corporation","Government company","Private company"],0,"Run as a government department."],
[3,"mcq",2,"The principle of insurance not applicable to life insurance is:",["Indemnity","Utmost good faith","Insurable interest","Causa proxima"],0,"Life cannot be valued; a fixed sum is paid."],
[4,"sa3",2,"State three benefits of outsourcing.","Focus on core activities; access to specialised expertise; lower costs; faster work and economies of scale; better quality."],
[5,"sa3",2,"Give three arguments in favour of social responsibility of business.","Business uses society's resources, so it owes society; it improves long-term profits and public image; it avoids stricter government regulation; businesses have the resources to solve social problems."],
[6,"mcq",1,"Retained earnings are a source of:",["Owners' funds","Borrowed funds","Short-term loans","Foreign capital"],0,"Profits kept back in the business."],
[6,"sa3",2,"What is trade credit? Give two merits.","Credit given by one trader to another when buying goods without paying immediately. Merits: easy and continuous source; no formalities or collateral; helps increase sales."],
[7,"sa3",2,"State three problems faced by small businesses.","Lack of finance; difficulty getting raw materials; weak marketing; outdated technology; competition from big firms; lack of skilled managers."],
[8,"mcq",2,"A departmental store is:",["A large retail shop with many departments under one roof","A street hawker","A wholesale market","An online seller only"],0,"Like big malls' anchor stores."],
[9,"mcq",1,"A document showing that goods have been loaded on a ship is the:",["Bill of lading","Letter of credit","Invoice","Shipping order"],0,"Issued by the shipping company."],
[9,"sa3",2,"State three benefits of international business to a country.","Earns foreign exchange; better use of resources (comparative advantage); growth of industries and employment; access to technology and goods not available at home."]]});

XS("eco11",{cls:"11",name:"Economics",total:"80 theory + 20 project",color:"#7c2d12",dark:"#fdba74",board:[80,180],
pattern:[["A","Objective (MCQ)","mcq",20,1],["B","Short answer I","sa3",4,3],["C","Short answer II","saAny",6,4],["D","Long answer","la",4,6]],
cols:["Read","Practised","Revised"],
units:[["Part A: Statistics for Economics",40,["Introduction","Collection of Data","Organisation of Data","Presentation of Data","Measures of Central Tendency","Correlation","Index Numbers","Use of Statistical Tools"]],
["Part B: Indian Economic Development",40,["Indian Economy on the Eve of Independence","Indian Economy 1950–1990","Liberalisation, Privatisation and Globalisation: An Appraisal","Human Capital Formation in India","Rural Development","Employment: Growth, Informalisation and Other Issues","Environment and Sustainable Development","Comparative Development Experiences of India and its Neighbours"]]],
facts:[["Mean","Σx/n; grouped: Σfx/Σf"],["Median","Middle value: l + [(N/2 − cf)/f] × h"],["Mode (grouped)","l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h"],["Karl Pearson's r","Σxy/√(Σx² Σy²) with deviations from means"],["Spearman's rank correlation","1 − 6ΣD²/(n³ − n)"],["Index number (simple aggregative)","ΣP₁/ΣP₀ × 100"],["Planning in India","Five-year plans from 1951; NITI Aayog replaced the Planning Commission in 2015"],["Green Revolution","HYV seeds, fertilisers, irrigation (from the late 1960s)"],["1991 reforms","LPG: liberalisation, privatisation, globalisation"],["Human capital","Education, health, training, migration, information"]],
tips:["Statistics: write formulas, show tables neatly and interpret results in a line.","IED: support answers with policies, years and examples (Green Revolution, 1991 reforms).","Practise numericals on mean, median, mode and correlation every week."],
notes:[
`## Statistics in economics
- Economics studies how people choose to use scarce resources; consumption, production, distribution.
- Statistics: collection, organisation, presentation, analysis and interpretation of numerical data.
- Uses in economics: understanding problems, finding relationships, making policies. Limits: no study of individuals, can be misused.`,
`## Collecting data
- Primary data: collected first-hand (personal interviews, mailed questionnaires, telephone). Secondary data: already collected (Census, NSSO reports).
- Good questionnaire: short, simple, not leading, logical order.
- Census (every unit) vs sample survey (a part). Random sampling gives each unit an equal chance; sampling and non-sampling errors.`,
`## Organising data
- Classification: chronological, spatial, qualitative, quantitative.
- Variables: discrete (whole numbers) and continuous.
- Frequency distribution: class intervals (exclusive and inclusive methods), class mark, tally marks.
- Univariate and bivariate distributions.`,
`## Presenting data
- Textual, tabular (title, stub, caption, body, source) and diagrammatic.
- Diagrams: bar diagrams (simple, multiple, component), pie chart.
- Frequency diagrams: histogram, frequency polygon, frequency curve, ogive (less than and more than).
- Arithmetic line graph (time series).`,
`## Averages
- Arithmetic mean: direct, assumed mean and step deviation methods; weighted mean.
- Median: middle value; locate with cumulative frequency; quartiles divide data into four parts.
- Mode: most frequent value; grouped data formula.
- Relation (moderately skewed): Mode = 3 Median − 2 Mean.`,
`## Correlation
- Measures the direction and degree of relation between two variables (from −1 to +1).
- Scatter diagram shows the pattern.
- Karl Pearson's coefficient r for linear relation; Spearman's rank correlation for ranked or qualitative data.
- Correlation does not prove causation.`,
`## Index numbers
- Measure changes in a group of related variables over time (base year = 100).
- Simple aggregative and weighted methods (Laspeyres uses base-year quantities, Paasche current-year).
- Consumer Price Index (cost of living), Wholesale Price Index, Index of Industrial Production; Sensex as a share-market index.
- Inflation measured from price indices.`,
`## Using statistical tools (project)
- Steps: choose a topic, collect data (survey or secondary), organise, present, analyse with averages and correlation, and interpret.
- Report: introduction, method, tables and diagrams, findings, conclusion and limitations.`,
`## Economy before 1947
- Colonial rule made India a supplier of raw materials and a market for British goods.
- Agriculture: stagnation, zamindari, commercialisation without investment.
- Industry: decline of handicrafts; few modern industries (cotton, jute, TISCO 1907).
- Foreign trade with an export surplus that drained wealth; poor infrastructure; high mortality and illiteracy.
- Positive side effects: railways, ports, posts and telegraphs (built mainly for colonial needs).`,
`## Planning era (1950–1990)
- Goals of five-year plans: growth, modernisation, self-reliance, equity.
- Agriculture: land reforms (abolition of intermediaries, land ceilings), Green Revolution (HYV seeds) and subsidies debate.
- Industry: public sector at the 'commanding heights', Industrial Policy Resolution 1956, licensing, small-scale industry protection.
- Trade: import substitution and protection. Criticism: inefficiency, red tape, slow growth.`,
`## Economic reforms since 1991
- Crisis of 1991: balance-of-payments problem, low foreign exchange, high deficits.
- Liberalisation: de-licensing, financial and tax reforms, foreign exchange reforms, trade reforms.
- Privatisation: disinvestment in public sector enterprises.
- Globalisation: outsourcing, WTO membership, foreign investment.
- Appraisal: faster growth and services boom, but neglect of agriculture, uneven benefits and job concerns.`,
`## Human capital
- The stock of skills and expertise of a nation; built through education, health, on-the-job training, migration and information.
- Human capital raises productivity and innovation; human development is the wider goal of well-being.
- Government spending on education and health; problems of quality and access.`,
`## Rural development
- Key issues: credit, marketing, diversification, sustainable farming.
- Rural credit: NABARD, cooperatives, regional rural banks, self-help groups and microcredit.
- Agricultural marketing: regulated markets, cooperatives, storage, MSP.
- Diversification into animal husbandry, fisheries, horticulture; organic farming.`,
`## Employment
- Workers and the workforce; participation rate. Self-employed, regular salaried and casual workers.
- Shift from the formal to the informal sector (informalisation); jobless growth concerns.
- Unemployment types: open, disguised, seasonal.
- Government programmes for jobs and self-employment.`,
`## Environment and sustainability
- The environment supplies resources, absorbs waste, sustains life and gives aesthetic value; its carrying capacity is limited.
- Problems: land degradation, biodiversity loss, air and water pollution, global warming, ozone depletion.
- Sustainable development meets present needs without harming future generations.
- Strategies: renewable energy, biogas, CNG, mini-hydel plants, traditional knowledge, biocomposting, biopest control.`,
`## India and its neighbours
- India, China and Pakistan started their development at similar times.
- China: Great Leap Forward, commune system, reforms from 1978; fast growth with lower poverty.
- Pakistan: mixed economy, reforms in 1988; growth uneven.
- Comparison of demographic indicators, GDP and sector shares, human development indicators.`],
bank:[
[0,"mcq",1,"Statistics in the plural sense means:",["Numerical data","A method","A science","An opinion"],0,"In the singular sense it is the science of dealing with data."],
[1,"mcq",2,"Data collected by the Census of India and used by a researcher is:",["Secondary data","Primary data","Raw data","Sample data"],0,"Collected by someone else."],
[1,"sa3",2,"Give three qualities of a good questionnaire.","Short and simple questions; logical order from general to specific; no leading or offensive questions; clear and precise wording; easy to answer (prefer closed questions)."],
[2,"mcq",1,"The mid-point of a class is called the:",["Class mark","Class limit","Class width","Frequency"],0,"(Lower + upper)/2."],
[3,"mcq",2,"A cumulative frequency curve is called an:",["Ogive","Histogram","Pie chart","Polygon"],0,"Less-than and more-than ogives."],
[4,"sa3",2,"Find the median of 12, 7, 15, 9, 20, 11.","In order: 7, 9, 11, 12, 15, 20. n = 6 (even): median = (11 + 12)/2 = 11.5."],
[5,"mcq",1,"The value of a correlation coefficient lies between:",["−1 and +1","0 and 1","−∞ and ∞","0 and 100"],0,"−1 ≤ r ≤ 1."],
[6,"mcq",2,"Which index measures changes in the cost of living?",["Consumer Price Index","Wholesale Price Index","Sensex","Index of Industrial Production"],0,"CPI."],
[8,"mcq",1,"TISCO was set up in:",["1907","1857","1947","1956"],0,"At Jamshedpur."],
[8,"sa3",2,"How did British rule affect Indian handicrafts?","Discriminatory tariffs, cheap machine-made British goods and loss of royal patronage destroyed handicrafts; artisans became unemployed and moved to agriculture, adding to pressure on land."],
[9,"mcq",2,"The Green Revolution mainly used:",["HYV seeds","Organic manure only","Shifting cultivation","Hand tools only"],0,"With fertilisers and irrigation."],
[9,"la",3,"State the goals of five-year plans in India.","Growth: increase in GDP. Modernisation: new technology and social change (women's rights). Self-reliance: reduce dependence on imports, especially food. Equity: benefits reach the poor, reduce inequality."],
[10,"sa3",2,"What was the economic crisis of 1991?","India had very low foreign exchange reserves (enough for about two weeks of imports), high fiscal deficits, rising prices and could not repay foreign loans. It took loans from the IMF and World Bank and started reforms."],
[11,"sa3",2,"Why is human capital formation important?","Educated and healthy people are more productive, innovate and adopt new technology; this raises income and growth, and improves the quality of life."],
[12,"mcq",1,"NABARD was set up in:",["1982","1969","1991","1951"],0,"Apex body for rural credit."],
[13,"mcq",2,"When more people work on a farm than needed, it is:",["Disguised unemployment","Open unemployment","Seasonal unemployment","Frictional unemployment"],0,"Their marginal product is zero."],
[14,"sa3",2,"Give three strategies for sustainable development.","Renewable energy (solar, wind); CNG in public transport; biocomposting and biopest control; traditional knowledge in farming and medicine; rainwater harvesting."],
[15,"sa3",2,"Mention two reforms China introduced from 1978.","Agriculture: commune land given to households (responsibility system); opening up to foreign investment with special economic zones; dual pricing."]]});
/* Class 11 History, Political Science, Geography and English (CBSE 2026-27, NCERT rationalised). Original notes and questions. */
XS("hist11",{cls:"11",name:"History",total:"80 theory + 20 project",color:"#9a3412",dark:"#fb923c",board:[80,180],
pattern:[["A","MCQ","mcq",21,1],["B","Short answer","sa3",6,3],["C","Long answer","la",3,8],["D","Source-based","case",3,4]],
cols:["Read","Notes","Revised"],
units:[["Early societies",null,["Writing and City Life"]],["Empires",null,["An Empire Across Three Continents","Nomadic Empires"]],["Changing traditions",null,["The Three Orders","Changing Cultural Traditions"]],["Paths to modernisation",null,["Displacing Indigenous Peoples","Paths to Modernisation"]]],
facts:[["Mesopotamia","Land between the Tigris and Euphrates; cuneiform writing about 3200 BCE"],["Uruk","One of the earliest cities"],["Roman Empire","Spread over Europe, West Asia and North Africa"],["Genghis Khan","United the Mongols (1206)"],["Three orders","Clergy, nobility, peasantry in medieval Europe"],["Renaissance","Revival of classical learning from 14th-century Italy; humanism"],["Meiji Restoration","1868: Japan's rapid modernisation"],["Chinese Revolution","1949: People's Republic under the Communist Party"]],
tips:["Make a timeline for each chapter.","Source-based questions: read the passage carefully and answer from it.","Long answers: give background, main points and impact."],
notes:[
`## Mesopotamia
- Fertile plain between the Tigris and Euphrates (present-day Iraq). Urbanisation began around 3000 BCE in cities such as Uruk, Ur and Mari.
- Cuneiform writing on clay tablets for accounts, trade and literature (Epic of Gilgamesh).
- Temples as centres of economy; kings, merchants and craftsmen; the Mesopotamian calendar and mathematics (base 60) influenced later cultures.
- Babylon became an important city; Mesopotamian legacy includes timekeeping and record keeping.`,
`## The Roman Empire
- Covered much of Europe, West Asia and North Africa; Augustus founded the principate (27 BCE).
- Emperor, senate and army; provinces, cities and taxation; a common Latin culture in the west and Greek in the east.
- Economy: trade across the Mediterranean, olive oil and wine, slavery and free labour.
- Late antiquity: Constantine, spread of Christianity, the division of the empire; the western empire collapsed in the 5th century.`,
`## Mongols
- Genghis Khan united Mongol tribes in 1206 and built a vast empire across Asia and Europe.
- Military organisation (decimal units), discipline and mobility; yasa (code of law).
- Successors expanded rule; trade on the Silk Route grew; communication through a fast courier system.
- The empire split into khanates; it influenced trade and cultural exchange between east and west.`,
`## Medieval Europe
- Society of three orders: clergy (those who prayed), nobility (those who fought), peasants (those who worked).
- Feudalism: lords gave land (fiefs) to vassals for military service; serfs worked the land.
- The Church was powerful; monasteries were centres of learning.
- Changes: new farming technology, growth of towns and trade, the Black Death (14th century) and peasant revolts weakened feudalism.`,
`## Renaissance and after
- Renaissance (14th–17th centuries) began in Italian cities; humanism stressed human potential and classical learning.
- Art (Leonardo da Vinci, Michelangelo), realism and perspective; science (Copernicus, Galileo).
- The printing press spread ideas; the Reformation (Martin Luther, 1517) challenged the Catholic Church.
- New attitudes to the individual and the world.`,
`## Displacing indigenous peoples
- Europeans settled in North America and Australia from the 17th–18th centuries.
- Native Americans and Aboriginal peoples lost land, livelihoods and lives through wars, disease and treaties.
- Gold rushes and railways expanded settlement.
- In the 20th century, indigenous rights and land claims began to be recognised (apologies and new policies).`,
`## Paths to modernisation
- Japan: Meiji Restoration (1868) — modern army, education, industry and constitution; rapid industrial growth; aggressive imperialism; recovery after 1945.
- China: Opium Wars weakened the Qing; the 1911 revolution (Sun Yat-sen); the Communist Party under Mao won in 1949; reforms from 1978.
- Different paths to becoming modern nations.`],
bank:[
[0,"mcq",1,"The earliest writing in Mesopotamia was:",["Cuneiform","Hieroglyphics","Devanagari","Latin"],0,"Wedge-shaped marks on clay tablets."],
[0,"sa3",2,"Why were cities in Mesopotamia important?","They were centres of trade, temples, administration and crafts; division of labour, writing and record keeping developed in cities."],
[1,"mcq",2,"The first Roman emperor was:",["Augustus","Julius Caesar","Constantine","Nero"],0,"He founded the principate in 27 BCE."],
[2,"mcq",1,"Genghis Khan united the Mongols in:",["1206","1066","1526","1857"],0,"He was proclaimed Great Khan."],
[2,"la",3,"How did Genghis Khan organise his army?","He reorganised the army on a decimal basis (units of 10, 100, 1,000 and 10,000), broke up old tribal groups to build loyalty to him, stressed discipline, mobility and cavalry, used fast messengers, and adapted siege technology from conquered peoples."],
[3,"mcq",1,"Which was NOT one of the three orders?",["Merchants","Clergy","Nobility","Peasants"],0,"The three orders were clergy, nobility and peasants."],
[4,"mcq",2,"Humanism stressed:",["Human potential and classical learning","Only religion","Feudal duties","Warfare"],0,"A key idea of the Renaissance."],
[5,"sa3",2,"How were indigenous peoples displaced in North America?","Settlers took land through wars and treaties, diseases killed many, natives were pushed to reservations, and their ways of life (hunting, community land) were destroyed."],
[6,"sa3",2,"State three reforms of the Meiji Restoration.","Modern conscript army; compulsory education; industrialisation with railways and factories; a new constitution (1889); abolition of feudal domains."]]});

XS("pol11",{cls:"11",name:"Political Science",total:"80 theory + 20 project",color:"#1d4ed8",dark:"#93c5fd",board:[80,180],
pattern:[["A","MCQ","mcq",12,1],["B","Short answer I","sa2",6,2],["C","Short answer II","sa3",5,4],["D","Long answer","la",4,6],["E","Passage/cartoon based","case",3,4]],
cols:["Read","Notes","Revised"],
units:[["Part A: Indian Constitution at Work",40,["Constitution: Why and How?","Rights in the Indian Constitution","Election and Representation","Executive","Legislature","Judiciary","Federalism","Local Governments","Constitution as a Living Document","The Philosophy of the Constitution"]],
["Part B: Political Theory",40,["Political Theory: An Introduction","Freedom","Equality","Social Justice","Rights","Citizenship","Nationalism","Secularism"]]],
facts:[["Constituent Assembly","Met first on 9 December 1946; Constitution adopted 26 November 1949"],["Drafting Committee","Chaired by B. R. Ambedkar"],["Fundamental Rights","Part III; Article 32 is the right to constitutional remedies"],["DPSP","Part IV; not enforceable in courts"],["FPTP","First-past-the-post system for Lok Sabha"],["Rajya Sabha","Indirectly elected; a permanent house"],["Judicial review","Courts can strike down laws that violate the Constitution"],["Kesavananda Bharati (1973)","Basic structure doctrine"],["73rd/74th Amendments","Panchayats and municipalities (1992)"],["Secularism (India)","Principled distance between state and religion"]],
tips:["Quote articles and amendments in answers.","Use Indian examples and Supreme Court cases.","Political theory: define the concept, give different views and an example."],
notes:[
`## Why a constitution?
- It provides basic rules for coordination, decides who has power, limits government and expresses the aspirations of society.
- India's Constitution was made by the Constituent Assembly (first met 9 December 1946; adopted 26 November 1949; came into force 26 January 1950).
- Borrowed features: parliamentary system (UK), fundamental rights (USA), DPSP (Ireland), federation with a strong centre (Canada).
- Balanced institutional design; authority from the people.`,
`## Fundamental rights
- Right to equality (Arts 14–18), freedom (19–22), against exploitation (23–24), freedom of religion (25–28), cultural and educational rights (29–30), constitutional remedies (32).
- Writs: habeas corpus, mandamus, prohibition, certiorari, quo warranto.
- Directive Principles guide the state (welfare goals) but are not enforceable in court.
- Fundamental duties (added in 1976).`,
`## Elections
- First-past-the-post (FPTP) for Lok Sabha and assemblies; proportional representation for Rajya Sabha and President.
- Reservation of constituencies for SCs and STs.
- Universal adult franchise (18 years); an independent Election Commission.
- Electoral reforms: EVMs, curbing money and crime, state funding debates.`,
`## Executive
- Parliamentary executive: the President is the nominal head; the Prime Minister and Council of Ministers hold real power and are collectively responsible to the Lok Sabha.
- Discretionary powers of the President are limited (suspensive veto, choosing a PM when no majority).
- Permanent executive: bureaucracy (IAS, IPS) selected by the UPSC; it must be neutral and accountable.`,
`## Parliament
- Lok Sabha (directly elected) and Rajya Sabha (represents states, indirectly elected, permanent).
- Functions: law-making, control of the executive, financial powers (money bills start in Lok Sabha), representation, debate, constitutional amendments, electoral functions.
- Tools of control: question hour, zero hour, debates, no-confidence motion, committees.
- Anti-defection law (1985).`,
`## Judiciary
- Independent judiciary: appointments by collegium system, fixed tenure, removal only by impeachment, salaries not voted on.
- Integrated structure: Supreme Court, High Courts, subordinate courts.
- Jurisdiction: original, appellate, advisory; writ powers.
- Judicial activism and Public Interest Litigation (PIL); judicial review protects the Constitution.`,
`## Federalism in India
- Union, State and Concurrent lists; residuary powers with the Union. A 'holding together' federation with a strong centre.
- Emergency provisions, Governor's role and President's Rule (Art 356) have caused tensions.
- Special provisions for some states (Art 371 series).
- Inter-state disputes over borders and river waters.`,
`## Local governments
- Democracy at the grassroots. 73rd Amendment: Panchayati Raj (gram panchayat, panchayat samiti, zila parishad); 74th Amendment: urban local bodies.
- One-third seats reserved for women; reservation for SCs and STs; State Election Commission; State Finance Commission.
- Problems: limited funds and dependence on state governments.`,
`## A living document
- Amendment procedure (Art 368): simple majority, special majority, special majority plus ratification by half the states.
- More than a hundred amendments made; many were technical or reflect consensus.
- Basic structure doctrine (Kesavananda Bharati, 1973): Parliament cannot change the basic structure.
- Courts and politics keep interpreting the Constitution.`,
`## Philosophy of the Constitution
- Core values: liberty, equality, fraternity, justice, secularism, unity and integrity, respect for diversity and minority rights.
- The Preamble sums up its spirit.
- Criticisms: unwieldy, unrepresentative (limited franchise of the Assembly), alien in parts; but it has worked as a living, democratic framework.`,
`## Political theory
- Studies ideas such as freedom, equality, justice, rights and democracy.
- Asks normative questions (what ought to be) and helps us reason and argue well.
- Relevant to everyday life and public debates.`,
`## Freedom
- Freedom is the absence of external constraints and the ability to develop oneself.
- Negative liberty (area of non-interference) vs positive liberty (enabling conditions).
- Harm principle (J. S. Mill): freedom can be limited only to prevent harm to others.
- Reasonable restrictions on free speech in India.`,
`## Equality
- Equal moral worth; equality of opportunity; removing unjust discrimination.
- Political, social and economic equality.
- Ways to promote equality: formal equality, differential treatment (affirmative action) where needed.`,
`## Social justice
- Giving each person their due; equal treatment for equals, proportionate reward, recognising special needs.
- John Rawls: 'veil of ignorance' — choose rules without knowing your position.
- Free markets vs state intervention debate.`,
`## Rights
- Rights are claims recognised by society and protected by law.
- Natural rights theory; human rights; political, economic and cultural rights.
- Rights carry duties: respect others' rights, limits on rights.`,
`## Citizenship
- Full and equal membership of a political community; rights and obligations.
- Equal rights, residency, migration and refugees; universal citizenship and global citizenship debates.
- Citizenship in India is defined by the Constitution and the Citizenship Act.`,
`## Nationalism
- A shared feeling of belonging to a nation: common history, culture, aspirations.
- Right to self-determination; nation-states.
- Nationalism can unite and inspire, but also exclude; pluralism accommodates diversity.`,
`## Secularism
- Separation of religion and state; freedom of religion; no domination of one religion.
- Western model: strict separation. Indian model: principled distance — the state may intervene for reform and equality (abolishing untouchability) and support minorities.
- Criticisms and debates: minorities, intervention, vote-bank politics.`],
bank:[
[0,"mcq",1,"Who chaired the Drafting Committee of the Constitution?",["B. R. Ambedkar","Rajendra Prasad","Jawaharlal Nehru","Sardar Patel"],0,"Dr Ambedkar."],
[0,"sa3",2,"State three functions of a constitution.","Provides basic rules for coordination; specifies who has power to make decisions; limits the powers of government; expresses the aspirations of society and enables government to fulfil them."],
[1,"mcq",2,"Which writ means 'to have the body'?",["Habeas corpus","Mandamus","Certiorari","Quo warranto"],0,"Produces a detained person before the court."],
[1,"sa3",2,"Why is Article 32 called the 'heart and soul' of the Constitution?","It gives citizens the right to go directly to the Supreme Court to enforce fundamental rights; without remedies, rights would be meaningless. Dr Ambedkar called it the heart and soul."],
[2,"mcq",1,"India uses which system for Lok Sabha elections?",["First-past-the-post","Proportional representation","List system","Two-round system"],0,"The candidate with the most votes wins."],
[3,"mcq",2,"The real executive power in India lies with the:",["Prime Minister and Council of Ministers","President","Governor","Chief Justice"],0,"The President acts on their advice."],
[4,"mcq",1,"A money bill can be introduced only in the:",["Lok Sabha","Rajya Sabha","Either house","Joint sitting"],0,"Rajya Sabha can only delay it by 14 days."],
[4,"la",3,"How does Parliament control the executive?","Through debates and discussions, question hour and zero hour; approval of budget and finances; committees that examine government work; motions such as adjournment and no-confidence; the government stays only while it has the Lok Sabha's confidence."],
[5,"sa3",2,"How is the independence of the judiciary ensured in India?","Judges are appointed with limited political interference (collegium); they have security of tenure and can be removed only by a difficult impeachment process; salaries are charged on the Consolidated Fund; their decisions and actions cannot be criticised for personal motives (contempt powers)."],
[6,"mcq",2,"Residuary powers in India rest with the:",["Union","States","Local bodies","President alone"],0,"Unlike the USA."],
[7,"mcq",1,"The 73rd Amendment deals with:",["Panchayati Raj","Urban local bodies","Fundamental duties","Anti-defection"],0,"1992."],
[8,"sa3",2,"What is the basic structure doctrine?","In the Kesavananda Bharati case (1973), the Supreme Court held that Parliament can amend the Constitution but cannot destroy its basic structure (such as democracy, federalism, judicial review, secularism)."],
[9,"sa3",2,"Name three core values of the Indian Constitution.","Liberty, equality, fraternity (also justice, secularism, respect for diversity, unity and integrity)."],
[11,"mcq",2,"The harm principle was given by:",["J. S. Mill","John Rawls","Karl Marx","Gandhi"],0,"From 'On Liberty'."],
[12,"sa3",2,"Explain affirmative action with an example.","Special measures for groups facing historical disadvantage to achieve real equality, such as reservation in education and jobs for SCs, STs and OBCs."],
[13,"mcq",1,"The 'veil of ignorance' is associated with:",["John Rawls","Plato","Locke","Hobbes"],0,"A theory of justice."],
[14,"sa3",2,"Why do rights come with duties?","Rights require us to respect others' rights; my right cannot harm others; rights also depend on society's support, so we must support conditions that protect rights for all."],
[15,"mcq",2,"Citizenship means:",["Full membership of a political community","Owning land","Paying taxes only","Being born in a city"],0,"With rights and obligations."],
[16,"sa3",2,"How can nationalism be both uniting and dividing?","It unites people with a shared identity and aspiration (freedom movements), but narrow nationalism can exclude minorities or lead to conflicts with other nations."],
[17,"mcq",1,"Indian secularism is based on:",["Principled distance","Total separation","State religion","No religious freedom"],0,"The state can intervene to ensure equality."]]});

XS("geo11",{cls:"11",name:"Geography",total:"70 theory + 30 practical",color:"#047857",dark:"#6ee7b7",board:[70,180],
pattern:[["A","MCQ","mcq",17,1],["B","Short answer","sa3",5,3],["C","Long answer","la",5,5],["D","Map/data based","case",2,4]],
cols:["Read","Maps","Revised"],
units:[["Fundamentals of Physical Geography",48,["Geography as a Discipline","The Origin and Evolution of the Earth","Interior of the Earth","Distribution of Oceans and Continents","Geomorphic Processes","Landforms and their Evolution","Composition and Structure of Atmosphere","Solar Radiation, Heat Balance and Temperature","Atmospheric Circulation and Weather Systems","Water in the Atmosphere","World Climate and Climate Change","Water (Oceans)","Movements of Ocean Water","Biodiversity and Conservation"]],
["India: Physical Environment",22,["India — Location","Structure and Physiography","Drainage System","Climate","Natural Vegetation","Natural Hazards and Disasters"]]],
facts:[["Big Bang","Universe began about 13.7 billion years ago"],["Earth's layers","Crust, mantle, core; Moho and Gutenberg discontinuities"],["Plate tectonics","Seven major plates; divergent, convergent, transform boundaries"],["Troposphere","Average height about 13 km; weather layer"],["Insolation","Incoming solar radiation"],["Coriolis force","Deflects winds right in the north, left in the south"],["Tides","Caused by the Moon's and Sun's gravity"],["India's location","8°4′N–37°6′N, 68°7′E–97°25′E; Standard meridian 82°30′E"],["Himalayan rivers","Perennial (snow-fed)"],["Monsoon","South-west (June–Sept) and north-east (retreating)"]],
tips:["Draw labelled diagrams: interior of the Earth, layers of atmosphere, pressure belts.","Practise the practical file and map work regularly.","Use Indian examples in physical geography answers."],
notes:[
`## Geography as a discipline
- Studies the Earth as the home of humans: spatial patterns and human–nature interactions.
- Branches: physical (geomorphology, climatology, hydrology, biogeography) and human geography.
- Approaches: systematic and regional. Geography is integrating: it uses physics, chemistry, biology, economics and history.`,
`## Origin of the Earth
- Early theories: nebular hypothesis (Kant, Laplace). Modern: Big Bang theory (about 13.7 billion years ago), galaxies and stars formed.
- Planets: inner (terrestrial) and outer (Jovian).
- Evolution of the Earth: layered structure from differentiation; atmosphere from degassing; oceans from condensed water; life began in the oceans.`,
`## Interior of the Earth
- Sources: direct (mining, volcanic material) and indirect (seismic waves, gravity, magnetism, meteors).
- Seismic waves: P-waves (through solids and liquids), S-waves (only solids); shadow zones reveal a liquid outer core.
- Layers: crust (continental and oceanic), mantle (asthenosphere), core (outer liquid, inner solid; iron and nickel).
- Volcanoes: shield, composite, caldera, flood basalt; volcanic landforms (batholiths, sills, dykes).`,
`## Continents and oceans
- Continental drift (Wegener, 1912): Pangaea and Panthalassa; evidence: jigsaw fit, fossils, rocks, tillite, placer deposits.
- Sea-floor spreading (Hess) and plate tectonics: plates move on the asthenosphere.
- Boundaries: divergent (mid-ocean ridges), convergent (subduction, mountains), transform (San Andreas).
- Movement of the Indian plate: collided with Eurasia to form the Himalayas.`,
`## Geomorphic processes
- Endogenic forces: diastrophism (folding, faulting), volcanism.
- Exogenic forces: weathering (physical, chemical, biological), mass movements (landslides, creep), erosion and deposition.
- Soil formation: parent material, topography, climate, biological activity, time.`,
`## Landforms
- Running water: V-shaped valleys, gorges, waterfalls, meanders, ox-bow lakes, floodplains, deltas.
- Groundwater (karst): sinkholes, caves, stalactites and stalagmites.
- Glaciers: cirques, U-shaped valleys, moraines.
- Waves and currents: cliffs, beaches, sea arches, sandbars.
- Winds: mushroom rocks, sand dunes, loess.`,
`## The atmosphere
- Composition: nitrogen ~78%, oxygen ~21%, argon, CO₂, water vapour, dust.
- Layers: troposphere (weather, temperature falls ~6.5 °C per km), stratosphere (ozone), mesosphere, thermosphere (ionosphere), exosphere.
- Elements of weather and climate: temperature, pressure, winds, humidity, clouds, precipitation.`,
`## Heat balance
- Insolation varies with latitude, angle of rays, day length, transparency of air.
- Heating of the atmosphere: conduction, convection, advection, terrestrial radiation.
- Heat budget: incoming and outgoing radiation balance; greenhouse effect keeps the Earth warm.
- Temperature distribution: isotherms, inversion of temperature (cold valleys at night).`,
`## Pressure and winds
- Pressure belts: equatorial low, subtropical highs, subpolar lows, polar highs.
- Winds affected by pressure gradient, friction and Coriolis force.
- General circulation: Hadley, Ferrel and polar cells; trade winds, westerlies, polar easterlies.
- Air masses, fronts, extra-tropical and tropical cyclones; thunderstorms and tornadoes. El Niño affects monsoons.`,
`## Water in the atmosphere
- Humidity (absolute and relative); evaporation and condensation (dew, frost, fog, clouds).
- Cloud types: cirrus, cumulus, stratus, nimbus.
- Precipitation: rain, snow, sleet, hail. Types of rainfall: convectional, orographic (relief), cyclonic (frontal).`,
`## Climate and climate change
- Köppen's classification uses temperature and precipitation (A, B, C, D, E, H climate groups).
- Climate has changed in the past (ice ages).
- Present global warming is linked to greenhouse gases from human activities; effects: melting ice, sea-level rise, extreme weather.
- International efforts: Kyoto Protocol, Paris Agreement.`,
`## Oceans
- Hydrological cycle. Relief of the ocean floor: continental shelf, slope, deep-sea plain, trenches; minor features: mid-oceanic ridges, seamounts, guyots, atolls.
- Temperature of ocean water decreases with depth (thermocline).
- Salinity: average about 35‰; affected by evaporation, rainfall, rivers and currents.`,
`## Movements of ocean water
- Waves: energy moving through water, made by wind.
- Tides: rise and fall of sea level due to the Moon and Sun; spring tides (new and full moon) and neap tides; uses in navigation and tidal energy.
- Ocean currents: warm and cold, driven by winds, temperature and salinity differences; they affect climate and fishing grounds.`,
`## Biodiversity
- Genetic, species and ecosystem diversity. Importance: ecological, economic, scientific.
- Loss of biodiversity: habitat destruction, overexploitation, invasive species, pollution, climate change.
- Conservation: in-situ (national parks, sanctuaries, biosphere reserves) and ex-situ (zoos, seed banks). India is a megadiverse country with hotspots.`,
`## India's location
- India lies in the northern hemisphere, extending from 8°4′N to 37°6′N and 68°7′E to 97°25′E (mainland).
- The Tropic of Cancer passes through the middle. Standard Meridian 82°30′E (IST, 5:30 hours ahead of GMT).
- Area about 3.28 million km²; neighbours and the strategic position in the Indian Ocean.`,
`## Structure and physiography
- Geological divisions: Peninsular block, Himalayas, Indo-Ganga-Brahmaputra plain.
- Physiographic divisions: northern and north-eastern mountains, northern plains, peninsular plateau, Indian desert, coastal plains, islands.
- Himalayas: Greater, Lesser, Shiwaliks; Peninsular plateau: Deccan, Western and Eastern Ghats.`,
`## Drainage
- Himalayan rivers (Indus, Ganga, Brahmaputra systems): perennial, deep valleys, meanders, large deltas.
- Peninsular rivers (Mahanadi, Godavari, Krishna, Kaveri flow east; Narmada and Tapi flow west through rift valleys): seasonal, older.
- River regimes, extent of usability, interlinking debate.`,
`## Climate of India
- Monsoon climate with seasonal reversal of winds. Factors: latitude, Himalayas, distance from the sea, altitude, relief, jet streams, El Niño.
- Seasons: cold weather, hot weather, south-west monsoon, retreating monsoon.
- Rainfall distribution is uneven; breaks in the monsoon; climatic regions.`,
`## Natural vegetation
- Forest types: tropical evergreen, tropical deciduous (most common), tropical thorn, montane, littoral and swamp (mangroves).
- Forest cover and conservation: social forestry, farm forestry.
- Wildlife conservation: Wildlife Protection Act 1972, Project Tiger, Project Elephant, biosphere reserves.`,
`## Natural hazards and disasters
- Hazard vs disaster: a hazard becomes a disaster when it causes heavy loss.
- Earthquakes (seismic zones), tsunamis, tropical cyclones, floods, droughts, landslides.
- Disaster management: mitigation, preparedness, response, recovery; the Disaster Management Act 2005 and NDMA.`],
bank:[
[2,"mcq",1,"S-waves cannot travel through:",["Liquids","Solids","Rocks","The crust"],0,"This shows the outer core is liquid."],
[3,"mcq",2,"Who proposed the continental drift theory?",["Alfred Wegener","Harry Hess","Kant","Laplace"],0,"In 1912."],
[3,"la",3,"Give evidence in support of continental drift.","Jigsaw fit of the coastlines of South America and Africa; matching rocks of the same age across oceans; tillite deposits of glacial origin in India, Africa, Australia; placer gold deposits in Ghana without a source rock (source in Brazil); fossils such as Mesosaurus found in South Africa and Brazil only."],
[4,"mcq",1,"Breaking down of rocks in place is called:",["Weathering","Erosion","Deposition","Mass wasting"],0,"Without movement."],
[5,"mcq",2,"An ox-bow lake is formed by:",["A river","A glacier","Wind","Sea waves"],0,"When a meander is cut off."],
[6,"mcq",1,"The ozone layer lies in the:",["Stratosphere","Troposphere","Mesosphere","Exosphere"],0,"It absorbs UV radiation."],
[7,"sa3",2,"What is temperature inversion?","Normally temperature falls with height. On long, clear winter nights in valleys, air near the ground cools fast and becomes colder than the air above: temperature increases with height. It causes fog and traps pollution."],
[8,"mcq",2,"The Coriolis force deflects winds to the right in the:",["Northern hemisphere","Southern hemisphere","Equator only","Poles only"],0,"To the left in the southern hemisphere."],
[9,"mcq",1,"Rainfall caused by mountains blocking moist winds is:",["Orographic","Convectional","Cyclonic","Frontal"],0,"Also called relief rainfall."],
[11,"mcq",2,"Average ocean salinity is about:",["35‰","3.5‰","350‰","0.35‰"],0,"35 parts per thousand."],
[12,"sa3",2,"Distinguish between spring tides and neap tides.","Spring tides: higher high tides, when the Sun, Moon and Earth are in a line (new and full moon). Neap tides: lower high tides, when the Sun and Moon are at right angles relative to the Earth (first and last quarter)."],
[14,"mcq",1,"The Standard Meridian of India is:",["82°30′E","68°7′E","97°25′E","90°E"],0,"It passes near Mirzapur in Uttar Pradesh."],
[16,"sa3",2,"Compare Himalayan and peninsular rivers.","Himalayan rivers are perennial (snow and rain fed), young, with deep gorges and large deltas; peninsular rivers are seasonal (rain fed), older, with graded profiles and shallow valleys."],
[17,"mcq",2,"The south-west monsoon in India arrives first in:",["Kerala","Gujarat","Assam","Delhi"],0,"Around 1 June."],
[18,"mcq",1,"Mangrove forests are found in:",["Coastal deltas","Deserts","High mountains","Plateaus"],0,"Sundarbans is the largest."],
[19,"sa3",2,"Differentiate between a hazard and a disaster.","A hazard is a natural or human-made event that may cause harm (an earthquake). It becomes a disaster when it causes widespread loss of life and property that the community cannot cope with on its own."]]});

XS("eng11",{cls:"11",name:"English",total:"80 theory + 20 internal",color:"#6d28d9",dark:"#c4b5fd",board:[80,180],
pattern:[["A","Grammar and literature MCQs","mcq",12,1],["B","Extract-based","case",4,4],["C","Short answer","sa3",6,3],["D","Long answer","la",3,6]],
cols:["Read","Answers","Revised"],
units:[["Hornbill: Prose",null,["The Portrait of a Lady","\"We're Not Afraid to Die… if We Can All Be Together\"","Discovering Tut: the Saga Continues","The Adventure","Silk Road"]],
["Hornbill: Poetry",null,["A Photograph","The Laburnum Top","The Voice of the Rain","Childhood","Father to Son"]],
["Snapshots",null,["The Summer of the Beautiful White Horse","The Address","Mother's Day","Birth","The Tale of Melon City"]],
["Writing and Grammar",null,["Writing skills","Grammar"]]],
facts:[["Paper","Reading · Writing and grammar · Literature"],["Notice","50 words, in a box: organisation, NOTICE, date, heading, body, name and designation"],["Poster/advertisement","Catchy heading, details, contact"],["Speech/debate","Greeting, topic, arguments, conclusion"],["Determiners/tenses/clauses","Common grammar items in Class 11"]],
tips:["Learn the theme and character sketches for each chapter.","In extracts, answer briefly and support with a word from the lines.","Practise notices, speeches and debates within word limits."],
notes:[
`## Summary (Khushwant Singh)
- The author's grandmother was old, short and stooped; she always prayed and was deeply religious.
- In the village she took him to school and fed dogs; in the city they drifted apart as he went to an English school and later abroad.
- She found comfort in feeding sparrows. On his return she sang with village women, fell ill and died peacefully while praying; thousands of sparrows sat silently in mourning.
## Theme
- Love across generations, change with time, faith and acceptance of death.`,
`## Summary
- A family's round-the-world sailing voyage in the yacht Wavewalker hits a huge storm in the southern Indian Ocean.
- The ship is badly damaged; the father (narrator), his wife, son Jonathan and daughter Suzanne show courage; Suzanne is injured but brave.
- With careful navigation they find the tiny Île Amsterdam and survive.
## Theme
- Courage, teamwork, optimism and hope in danger.`,
`## Summary
- Tutankhamun, a teenage Egyptian king, died about 3,300 years ago. Howard Carter discovered his tomb in 1922.
- In 2005 a CT scan of the mummy was done to learn how he lived and died.
- The scans gave a detailed picture of his age and body.
## Theme
- Science and archaeology together uncover history.`,
`## Summary (Jayant Narlikar)
- Gangadharpant, a historian, finds himself in an alternate Bombay where the Marathas won the Battle of Panipat (1761) and the British never ruled.
- After returning, he discusses with Rajendra Deshpande, who explains it using catastrophe theory and the lack of a fixed reality at the quantum level.
## Theme
- History could have taken different paths; science fiction meets history.`,
`## Summary (Nick Middleton)
- The author travels across Tibet to Mount Kailash, a sacred mountain, through harsh terrain.
- He meets pilgrims, nomads and drivers, falls ill in the thin, cold air, and passes through Hor and Darchen on the way.
- The journey shows Tibetan culture and the power of faith.
## Theme
- Travel as discovery; endurance; spirituality.`,
`## Summary (Shirley Toulson)
- The poet looks at a photograph of her mother as a child at the beach with cousins.
- The photo brings memories of her mother's laughter; now the mother is dead and the poet grieves.
## Theme
- Passage of time, memory and loss.`,
`## Summary (Ted Hughes)
- A goldfinch comes to a laburnum tree, which is quiet and still in September afternoon light.
- The bird brings life and movement; when it flies away, the tree becomes still again.
## Theme
- Nature as a living unit; imagery of a machine-like bird.`,
`## Summary (Walt Whitman)
- The rain describes itself as the poem of the earth: it rises from land and sea, forms clouds and returns as rain.
- The poet compares this cycle to a song that returns to its origin.
## Theme
- The water cycle as art; nature's endless renewal.`,
`## Summary (Markus Natten)
- The speaker asks when he lost his childhood: when he learnt hell and heaven were not on maps, when he saw adults' hypocrisy, or when his mind became his own.
- Childhood is lost but survives in the face of an infant.
## Theme
- Growing up, loss of innocence, individual thinking.`,
`## Summary (Elizabeth Jennings)
- A father feels distant from his son; they have no common interests and he cannot understand him.
- He hopes they can build a bond and forgive each other.
## Theme
- Generation gap, communication and reconciliation.`,
`## Summary (William Saroyan)
- In a poor but honest Armenian family, Mourad borrows a beautiful white horse from farmer John Byro without telling him, and rides it with his cousin Aram.
- They keep it hidden for weeks; John Byro notices the horse is better trained, and the boys return it.
## Theme
- Honesty, family pride, childhood adventure.`,
`## Summary (Marga Minco)
- After the Second World War, a Jewish girl returns to the address where her mother had left valuables with Mrs Dorling.
- Seeing her mother's things used by strangers, she feels they have lost their meaning and decides to forget the address.
## Theme
- Loss, memory, the effect of war.`,
`## Summary (J. B. Priestley)
- Mrs Pearson's family treats her like a servant. With the help of her neighbour Mrs Fitzgerald, who knows magic, they swap personalities.
- In Mrs Pearson's body, Mrs Fitzgerald firmly teaches the family to respect her; they change and plan a Mother's Day.
## Theme
- A comedy on the dignity of homemakers and family respect.`,
`## Summary (A. J. Cronin)
- Young Dr Andrew Manson delivers a baby who seems stillborn; the mother too is in danger.
- He saves the mother, then revives the baby by alternate hot and cold water and rubbing.
- He feels he has done something real in his career.
## Theme
- Dedication, compassion and the miracle of life.`,
`## Summary (Vikram Seth)
- A just but foolish king orders an arch built; it is too low and hits his crown. A chain of blames follows until the gallows is ready.
- The tallest man is chosen to be hanged; the king himself fits the noose and is hanged. The people choose the next passer-by as king; he says 'melon' and a melon becomes king.
## Theme
- Satire on foolish rulers and public indifference.`,
`## Writing formats
- Notice (50 words), poster, advertisement (classified and display), speech, debate, letters to the editor, job application with CV.
- Keep the format, word limit and formal tone.`,
`## Grammar
- Tenses, modals, determiners, clauses, change of voice and narration; reordering of sentences; error correction.`],
bank:[
[0,"mcq",1,"How did the grandmother spend her last days in 'The Portrait of a Lady'?",["Singing and praying","Travelling","Writing letters","Teaching"],0,"She sang with village women, then prayed and died peacefully."],
[0,"sa3",2,"How did the sparrows react to the grandmother's death?","Thousands of sparrows sat silently around her body; they ignored the bread crumbs thrown to them and flew away quietly after her body was carried off, mourning her."],
[1,"mcq",2,"The family found safety on:",["Île Amsterdam","Madagascar","Sri Lanka","Australia's coast"],0,"A tiny island in the southern Indian Ocean."],
[2,"mcq",1,"Tutankhamun's tomb was discovered by:",["Howard Carter","Napoleon","Zahi Hawass","Lord Carnarvon alone"],0,"In 1922."],
[3,"mcq",2,"In 'The Adventure', which battle had a different result?",["Panipat (1761)","Plassey","Haldighati","Buxar"],0,"The Marathas won in the alternate history."],
[4,"mcq",1,"Nick Middleton's journey was to:",["Mount Kailash","Mount Everest","Lhasa only","Kathmandu"],0,"A sacred mountain in Tibet."],
[5,"mcq",1,"'A Photograph' is about the poet's:",["Mother","Father","Grandmother","Sister"],0,"A childhood photo of her mother at the beach."],
[6,"mcq",2,"The bird in 'The Laburnum Top' is a:",["Goldfinch","Sparrow","Crow","Parrot"],0,"Its arrival brings the tree to life."],
[7,"mcq",1,"'The Voice of the Rain' is written by:",["Walt Whitman","Ted Hughes","Keats","Frost"],0,"Whitman."],
[8,"sa3",2,"What are the possible moments when the poet lost his childhood?","When he realised hell and heaven cannot be found on a map; when he saw that adults preach love but do not practise it; when he found his mind was his own to think with."],
[9,"mcq",2,"'Father to Son' is about:",["The gap between a father and son","A school trip","A war","A festival"],0,"Lack of understanding and hope of reconciliation."],
[10,"mcq",1,"Mourad borrowed the horse from:",["John Byro","Uncle Khosrove","Aram's father","A stranger in town"],0,"An Assyrian farmer."],
[10,"la",3,"How does 'The Summer of the Beautiful White Horse' show the honesty of the Garoghlanian tribe?","The family was famous for honesty; they would not steal even in poverty. Mourad 'borrowed' the horse out of love for horses, not to keep it; the boys hid it but finally returned it when John Byro admired it, keeping the family's honour. Aram is torn between honesty and the temptation of riding."],
[11,"mcq",1,"In 'The Address', the narrator decides to:",["Forget the address","Take back all valuables","Move in with Mrs Dorling","Call the police"],0,"The objects had lost their meaning for her."],
[12,"mcq",2,"Who helps Mrs Pearson change her family's behaviour?",["Mrs Fitzgerald","Doris","Cyril","George"],0,"Her neighbour who can tell fortunes."],
[13,"mcq",1,"Dr Andrew Manson revived the baby using:",["Hot and cold water","Medicines only","An oxygen machine","A blood transfusion"],0,"Alternate dips and rubbing."],
[14,"mcq",2,"Who is hanged in 'The Tale of Melon City'?",["The king","The architect","The workmen","The minister"],0,"He alone fits the gallows."],
[15,"mcq",1,"A notice should be about:",["50 words","200 words","10 words","500 words"],0,"Boxed and concise."],
[16,"mcq",1,"Choose the correct option: If I ___ you, I would apologise.",["were","was","am","be"],0,"Subjunctive mood."]]});

/* fill chapters that had no question yet */
(function(){const X=window.XSUB||{},p=(k,rows)=>{if(X[k])rows.forEach(r=>X[k].bank.push(r))};
p("bio11",[[4,"mcq",1,"Prop roots, as in the banyan tree, are modified roots for:",["Support","Storage","Respiration","Reproduction"],0,"They grow down from branches to support the tree."],[4,"sa3",2,"Differentiate between racemose and cymose inflorescence.","Racemose: the main axis keeps growing and flowers are borne laterally in acropetal order (oldest at the base). Cymose: the main axis ends in a flower, so growth is limited and flowers are in basipetal order."],
[6,"mcq",2,"Which tissue joins a muscle to a bone?",["Tendon","Ligament","Cartilage","Areolar tissue"],0,"Tendons are dense regular connective tissue."],[6,"sa3",2,"Name the three types of muscle tissue and one feature of each.","Skeletal (striated, voluntary), smooth (non-striated, involuntary, in walls of organs), cardiac (striated, involuntary, branched, with intercalated discs, never tires)."],
[8,"mcq",1,"The bond joining amino acids in a protein is the:",["Peptide bond","Glycosidic bond","Phosphodiester bond","Hydrogen bond"],0,"Formed between −COOH and −NH₂ groups."],[8,"sa3",2,"What is competitive inhibition? Give an example.","An inhibitor that resembles the substrate binds to the enzyme's active site and blocks the substrate. Example: malonate inhibits succinic dehydrogenase because it resembles succinate."],
[12,"mcq",2,"Which plant hormone promotes fruit ripening?",["Ethylene","Auxin","Cytokinin","Gibberellin"],0,"A gaseous hormone."],[12,"sa3",2,"Why is abscisic acid called a stress hormone?","It increases plant tolerance to stresses such as drought by closing stomata, induces dormancy in seeds and buds, and inhibits growth during unfavourable conditions."]]);
p("eco11",[[7,"sa3",2,"List the steps of a statistical project in economics.","Choose a topic; set objectives; collect data (survey or secondary sources); organise in tables; present with diagrams; analyse with averages and correlation; interpret and write conclusions with limitations."]]);
p("pol11",[[10,"sa3",2,"Why should we study political theory?","It helps us understand ideas like freedom, equality and justice that shape laws and policies; it trains us to think clearly, weigh arguments and take part as informed citizens in public debates."]]);
p("geo11",[[0,"mcq",1,"Geography studies the Earth as the home of:",["Humans","Only animals","Only plants","Only rocks"],0,"It studies spatial patterns and human–nature interaction."],[1,"mcq",2,"According to the Big Bang theory, the universe began about:",["13.7 billion years ago","4.6 billion years ago","65 million years ago","1 billion years ago"],0,"The Earth is about 4.6 billion years old."],[10,"sa3",2,"What are the main effects of global warming?","Melting of glaciers and ice caps, rise in sea level, more extreme weather (heatwaves, heavy rain, droughts), shifts in agriculture and threats to biodiversity."],[13,"mcq",1,"Which is an example of in-situ conservation?",["National park","Zoo","Seed bank","Botanical garden"],0,"Protection in the natural habitat."],[15,"mcq",2,"The Shiwaliks are the:",["Outermost range of the Himalayas","Highest range","Eastern Ghats","Aravallis"],0,"Lesser height, made of unconsolidated sediments."]]);
})();
