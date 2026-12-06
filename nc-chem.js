/* Short notes + NCERT-style questions: CHEMISTRY */
NC("chem",0,null,`
## Types and concentration
- Solution = solute + solvent. Most common: solid in liquid, liquid in liquid, gas in liquid.
- Mass %, ppm, mole fraction (x), molarity M = mol/L (changes with temperature), molality m = mol/kg (does not).
## Solubility
- Gases: Henry's law p = K_H x. Higher K_H means lower solubility. Solubility falls as temperature rises.
- Uses: soda bottles sealed under pressure; scuba divers get "bends" (dissolved N₂ bubbles out when rising fast).
## Vapour pressure and Raoult's law
- Volatile components: pᵢ = xᵢ pᵢ°. Total p = x₁p₁° + x₂p₂°.
- Non-volatile solute lowers vapour pressure: (p° − p)/p° = x(solute).
- Ideal solutions obey Raoult's law, ΔH(mix) = 0, ΔV(mix) = 0 (e.g. benzene + toluene).
- Positive deviation: weaker A–B attraction (ethanol + acetone). Negative: stronger (chloroform + acetone, HNO₃ + water).
- Azeotropes boil at constant composition (minimum or maximum boiling).
## Colligative properties (depend on number of particles)
- Relative lowering of vapour pressure, ΔTb = Kb m, ΔTf = Kf m, osmotic pressure π = CRT.
- Osmotic pressure is best for polymers and proteins (large value at room temperature).
- Reverse osmosis: pressure above π pushes solvent out; used to desalinate water.
## Abnormal molar mass
- van 't Hoff factor i = observed/calculated colligative effect. i > 1 for dissociation (NaCl ≈ 2), i < 1 for association (acetic acid in benzene ≈ 0.5).
- Use ΔTf = iKf m, π = iCRT.
`,[
["Define molarity and molality. Which one is preferred in colligative property work, and why?","Molarity = moles of solute per litre of solution; molality = moles of solute per kg of solvent. Molality is preferred because it uses mass, which does not change with temperature, while volume (and so molarity) changes as the solution expands or contracts."],
["State Henry's law and give two applications.","At constant temperature, the solubility of a gas in a liquid is proportional to its partial pressure above the liquid: p = K_H x. Applications: (1) soft drinks are bottled under high CO₂ pressure to dissolve more gas; (2) deep-sea divers' tanks are diluted with helium to avoid 'bends' caused by N₂ dissolved at high pressure."],
["What are positive and negative deviations from Raoult's law? Give one example of each.","Positive deviation: A–B attractions are weaker than A–A and B–B, so molecules escape more easily; vapour pressure is higher than predicted, ΔH(mix) > 0. Example: ethanol + acetone. Negative deviation: A–B attractions are stronger (e.g. hydrogen bonding between them), vapour pressure is lower, ΔH(mix) < 0. Example: chloroform + acetone."],
["18 g of glucose is dissolved in 1 kg of water. At what temperature will it boil? (Kb = 0.52 K kg/mol)","Moles = 18/180 = 0.1 mol, molality = 0.1 m. ΔTb = Kb m = 0.52 × 0.1 = 0.052 K. Boiling point = 373.15 + 0.052 = 373.202 K."],
["Why is osmotic pressure preferred for finding the molar mass of proteins?","Proteins have large molar masses, so their solutions have tiny ΔTb and ΔTf that are hard to measure. Osmotic pressure is large enough to measure accurately even for dilute solutions, it is measured at room temperature (proteins are damaged by heating), and molarity is used instead of molality."],
["What is reverse osmosis? Give one use.","Normally solvent flows through a semipermeable membrane from pure solvent into the solution. If we apply a pressure greater than the osmotic pressure on the solution side, solvent flows the other way, out of the solution. This is reverse osmosis, used to purify sea water (desalination)."],
["Calculate the freezing point depression of 0.1 m NaCl, assuming complete dissociation. (Kf of water = 1.86 K kg/mol)","NaCl → Na⁺ + Cl⁻, so i = 2. ΔTf = iKf m = 2 × 1.86 × 0.1 = 0.372 K. It freezes at about −0.372 °C."],
["Why does acetic acid show a molar mass of about 120 g/mol in benzene?","In benzene, two acetic acid molecules join by hydrogen bonds into a dimer. This halves the number of particles, so colligative effects are half the expected value and the calculated molar mass doubles (60 × 2 = 120). Here i ≈ 0.5."],
]);

NC("chem",1,null,`
## Electrochemical cells
- Galvanic (voltaic) cell: chemical energy → electrical. Anode (oxidation, −), cathode (reduction, +). Salt bridge keeps solutions neutral.
- Daniell cell: Zn | Zn²⁺ || Cu²⁺ | Cu, E° = 1.10 V.
- E°cell = E°cathode − E°anode. Standard hydrogen electrode E° = 0.
- Higher (more positive) E° = stronger oxidising agent; lower = stronger reducing agent.
## Nernst equation
- E = E° − (0.059/n) log Q at 298 K.
- At equilibrium E = 0: log K = nE°/0.059. ΔG° = −nFE°.
## Conductance
- κ (conductivity) = 1/ρ. Molar conductivity Λm = κ × 1000/M (S cm² mol⁻¹).
- Λm rises on dilution. Strong electrolytes: Λm = Λ°m − A√c. Weak: rises steeply at low c.
- Kohlrausch's law: Λ°m = sum of ion contributions (λ°₊ + λ°₋). Used to find Λ°m of weak electrolytes and their degree of dissociation α = Λm/Λ°m.
## Electrolysis
- Faraday's first law: m = ZIt. Second law: masses deposited ∝ equivalent masses. 1 F = 96487 C/mol e⁻.
- Products depend on electrode potentials (e.g. aqueous NaCl gives H₂ at cathode, Cl₂ at anode).
## Old book only: batteries and corrosion
- Primary: dry cell, mercury cell (not rechargeable). Secondary: lead storage battery, Ni–Cd (rechargeable).
- Fuel cell: H₂ + O₂ → H₂O, high efficiency, no pollution (used in Apollo missions).
- Corrosion is electrochemical: iron oxidised at anode spots, O₂ reduced at cathode spots. Prevented by painting, galvanising (zinc coat), sacrificial anode.
`,[
["How does a salt bridge help a galvanic cell?","It completes the inner circuit by letting ions move between the two half-cells, and it keeps each solution electrically neutral. Without it, positive charge would pile up in the anode solution and negative in the cathode solution, and the current would stop almost at once."],
["Calculate the EMF of the cell Mg | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu. E°(Mg²⁺/Mg) = −2.37 V, E°(Cu²⁺/Cu) = +0.34 V.","E° = 0.34 − (−2.37) = 2.71 V. Reaction: Mg + Cu²⁺ → Mg²⁺ + Cu, n = 2. E = E° − (0.059/2) log([Mg²⁺]/[Cu²⁺]) = 2.71 − 0.0295 log(10⁻³/10⁻⁴) = 2.71 − 0.0295 × 1 = 2.68 V."],
["How is ΔG° related to E°cell? Find ΔG° for the Daniell cell (E° = 1.1 V).","ΔG° = −nFE°. For the Daniell cell n = 2: ΔG° = −2 × 96487 × 1.1 ≈ −2.12 × 10⁵ J/mol = −212 kJ/mol. Negative ΔG° means the reaction is spontaneous."],
["Why does molar conductivity increase on dilution?","Molar conductivity is the conductance of all the ions from one mole of electrolyte. On dilution, for strong electrolytes the ions are farther apart and pull on each other less, so they move faster. For weak electrolytes the degree of dissociation also increases, giving many more ions. Both raise Λm."],
["State Kohlrausch's law and give one use.","At infinite dilution, each ion contributes a fixed amount to the molar conductivity of an electrolyte, regardless of the other ion: Λ°m = ν₊λ°₊ + ν₋λ°₋. Use: finding Λ°m for weak electrolytes like acetic acid, e.g. Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl)."],
["How much charge is needed to reduce 1 mol of Al³⁺ to Al? How long would 5 A take?","Al³⁺ + 3e⁻ → Al, so 3 F = 3 × 96487 = 289461 C. Time = Q/I = 289461/5 ≈ 57892 s ≈ 16 hours."],
["What is a fuel cell? Write the reactions in the H₂–O₂ fuel cell.","A cell that changes the chemical energy of a fuel directly into electricity, with fuel supplied continuously. Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Overall: 2H₂ + O₂ → 2H₂O. It is efficient (about 70%) and non-polluting."],
["Explain rusting of iron as an electrochemical process. How does galvanising protect iron?","At one spot (anode) iron is oxidised: Fe → Fe²⁺ + 2e⁻. Electrons travel to another spot (cathode) where oxygen is reduced in acidic moisture: O₂ + 4H⁺ + 4e⁻ → 2H₂O. Fe²⁺ is further oxidised to hydrated Fe₂O₃ (rust). In galvanising, zinc coats the iron. Zinc is more reactive, so it is oxidised instead of iron, protecting it even if scratched.","old"],
]);

NC("chem",2,null,`
## Rate of reaction
- Rate = change in concentration per unit time. Average vs instantaneous rate.
- For aA → bB: rate = −(1/a)d[A]/dt = (1/b)d[B]/dt.
## Factors
- Concentration, temperature, catalyst, surface area, nature of reactants.
## Rate law and order
- Rate = k[A]^x[B]^y; order = x + y, found by experiment (not from the equation).
- Molecularity: number of molecules in an elementary step (1, 2, rarely 3); always a whole number.
- Units of k: mol L⁻¹ s⁻¹ (zero order), s⁻¹ (first), L mol⁻¹ s⁻¹ (second).
## Integrated rate laws
- Zero order: [A] = [A]₀ − kt; t½ = [A]₀/2k.
- First order: k = (2.303/t) log([A]₀/[A]); t½ = 0.693/k (does not depend on concentration).
- Pseudo-first order: one reactant in large excess (e.g. hydrolysis of ester, inversion of cane sugar).
## Temperature and activation energy
- Rate roughly doubles per 10 °C rise.
- Arrhenius: k = A e^(−Ea/RT). log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂).
- Catalyst lowers Ea by giving another path; does not change ΔG or equilibrium.
## Collision theory
- Molecules must collide with enough energy (≥ Ea) and the right orientation.
`,[
["Distinguish between order and molecularity.","Order: the sum of powers of concentrations in the experimental rate law; can be zero, fractional or whole; found by experiment; applies to the overall reaction. Molecularity: the number of species colliding in one elementary step; always a whole number (1, 2 or 3); theoretical; has no meaning for a complex reaction as a whole."],
["A first-order reaction has k = 1.15 × 10⁻³ s⁻¹. How long will 5 g of reactant take to fall to 3 g?","t = (2.303/k) log(5/3) = (2.303/1.15 × 10⁻³) × 0.2218 ≈ 444 s."],
["Show that the half-life of a first-order reaction does not depend on initial concentration.","k = (2.303/t) log([A]₀/[A]). At t½, [A] = [A]₀/2, so k = (2.303/t½) log 2 ⇒ t½ = 2.303 × 0.3010/k = 0.693/k. [A]₀ cancels, so t½ depends only on k."],
["A reaction is 50% complete in 30 min. How long for 75% completion if it is first order?","75% completion = two half-lives (100 → 50 → 25% left). So 2 × 30 = 60 min."],
["What is a pseudo first-order reaction? Give an example.","A reaction that is really of higher order but behaves as first order because one reactant is in such large excess that its concentration barely changes. Example: acid hydrolysis of ethyl acetate, CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH; water is in huge excess, so rate = k′[ester]."],
["The rate constant doubles from 298 K to 308 K. Find Ea.","log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂). log 2 = 0.3010 = (Ea/(2.303 × 8.314))(1/298 − 1/308) = (Ea/19.15)(1.09 × 10⁻⁴). Ea = 0.3010 × 19.15/(1.09 × 10⁻⁴) ≈ 52.9 kJ/mol."],
["How does a catalyst increase the rate of reaction?","It provides a different path (mechanism) with lower activation energy. More molecules now have enough energy to react, so the rate increases. The catalyst is not used up and does not change ΔG or the equilibrium constant; it only helps reach equilibrium sooner."],
["Why do all collisions not lead to a reaction?","Two conditions must be met: the molecules must collide with at least the activation energy (threshold energy), and they must hit with the proper orientation so the right bonds can break and form. Only a small fraction of collisions meet both, so they are 'effective collisions'."],
]);

NC("chem",3,null,`
## Position and configuration
- d-block: groups 3–12; configuration (n−1)d¹⁻¹⁰ ns¹⁻². Transition element: has an incompletely filled d subshell in the atom or a common ion.
- Zn, Cd, Hg (d¹⁰) are not considered transition elements.
## General properties
- High melting points (strong metallic bonding from many unpaired electrons); hard metals.
- Variable oxidation states (ns and (n−1)d energies are close). Highest in the middle (Mn up to +7).
- Coloured ions: d–d transitions absorb visible light (Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺ are colourless: d⁰ or d¹⁰).
- Paramagnetic when unpaired electrons are present: μ = √(n(n + 2)) BM.
- Good catalysts (variable oxidation states, surfaces): Fe in Haber process, V₂O₅ in contact process.
- Form complexes, interstitial compounds and alloys.
- E°(M²⁺/M) mostly negative; Cu is positive (does not free H₂ from acids).
## Important compounds
- K₂Cr₂O₇: orange; strong oxidiser in acid (Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O). Chromate ⇌ dichromate depends on pH.
- KMnO₄: purple; strong oxidiser. Acid: MnO₄⁻ → Mn²⁺ (5e⁻). Neutral/weak base: → MnO₂ (3e⁻).
## f-block
- Lanthanoids (4f): mainly +3. Lanthanoid contraction: steady decrease in size due to poor shielding by 4f electrons. Result: Zr and Hf have almost the same size.
- Actinoids (5f): all radioactive; show more oxidation states than lanthanoids because 5f, 6d, 7s energies are close.
`,[
["Why do transition elements show variable oxidation states?","Their (n−1)d and ns electrons have very similar energies, so different numbers of electrons can be lost or shared to form bonds. For example, Mn shows every state from +2 to +7."],
["Why are most transition metal ions coloured?","They have partly filled d orbitals. In a compound, the d orbitals split into groups of slightly different energy. An electron absorbs visible light to jump between them (d–d transition), and we see the complementary colour. Ions with d⁰ (Sc³⁺) or d¹⁰ (Zn²⁺) have no such transitions, so they are colourless."],
["Calculate the spin-only magnetic moment of Fe²⁺ (Z = 26).","Fe: [Ar]3d⁶4s². Fe²⁺: 3d⁶, with 4 unpaired electrons. μ = √(n(n+2)) = √(4 × 6) = √24 ≈ 4.90 BM."],
["What is lanthanoid contraction? State two consequences.","The steady decrease in atomic and ionic size from La to Lu. It happens because each added 4f electron shields the others poorly, so the rising nuclear charge pulls the electrons in. Consequences: (1) Zr and Hf (and Nb–Ta) have nearly identical sizes and properties, making them hard to separate; (2) basic strength of the hydroxides decreases from La(OH)₃ to Lu(OH)₃."],
["Why is E°(Cu²⁺/Cu) positive while other first-row metals have negative values?","Copper's high enthalpy of atomisation and high ionisation enthalpies are not balanced by its hydration enthalpy. So converting Cu to Cu²⁺(aq) is energetically uphill, giving a positive E°. This is why copper does not liberate hydrogen from dilute acids."],
["Write the ionic equation for the reaction of acidified KMnO₄ with Fe²⁺ ions.","MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. Permanganate is reduced from +7 to +2 and Fe²⁺ is oxidised to Fe³⁺. The purple colour disappears, so it acts as its own indicator in titrations."],
["What happens when the pH of a dichromate solution is raised?","In base, orange dichromate changes to yellow chromate: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O. Adding acid reverses it. Chromium stays in the +6 state; only the ion changes."],
["Why do actinoids show more oxidation states than lanthanoids?","In actinoids, the 5f, 6d and 7s orbitals are very close in energy, so different numbers of electrons can take part in bonding. In lanthanoids, 4f electrons are buried deeper and less available, so +3 dominates."],
]);

NC("chem",4,null,`
## Basic terms
- Complex: central metal atom/ion bonded to ligands by coordinate bonds, e.g. [Co(NH₃)₆]³⁺.
- Ligand: donor of electron pairs. Monodentate (NH₃, Cl⁻), bidentate (en, C₂O₄²⁻), polydentate (EDTA⁴⁻, hexadentate). Ambidentate: NO₂⁻/ONO⁻, SCN⁻/NCS⁻.
- Coordination number = number of donor atoms bonded. Coordination sphere = metal + ligands in [ ].
- Homoleptic (one type of ligand) vs heteroleptic.
## Werner's theory
- Primary valency = oxidation state (ionisable); secondary valency = coordination number (non-ionisable, fixed geometry).
## IUPAC naming
- Ligands in alphabetical order before the metal; anionic ligands end in -o (chlorido, cyanido); neutral: aqua, ammine, carbonyl.
- Anionic complex: metal ends in -ate (ferrate, cuprate). Oxidation state in Roman numerals.
## Isomerism
- Structural: ionisation, linkage, coordination, solvate (hydrate).
- Stereo: geometrical (cis/trans in square planar [MX₂L₂] and octahedral [MX₂L₄]; fac/mer in [MA₃B₃]) and optical (non-superimposable mirror images, e.g. [Co(en)₃]³⁺).
## Bonding
- Valence Bond Theory: hybridisation decides shape (sp³ tetrahedral, dsp² square planar, d²sp³ inner octahedral, sp³d² outer octahedral). Can't explain colour well.
- Crystal Field Theory: ligands split d orbitals. Octahedral: t₂g lower, e_g higher by Δ₀. Strong-field ligands (CN⁻, CO) cause pairing (low spin); weak-field (F⁻, H₂O) give high spin.
- Spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.
- Colour: d–d transitions; [Ti(H₂O)₆]³⁺ is violet.
## Uses
- EDTA in hardness of water; cisplatin in cancer treatment; chlorophyll (Mg), haemoglobin (Fe), vitamin B₁₂ (Co).
`,[
["Write the IUPAC names of: (a) [Co(NH₃)₄Cl₂]Cl, (b) K₃[Fe(CN)₆], (c) [Pt(NH₃)₂Cl₂].","(a) Tetraamminedichloridocobalt(III) chloride. (b) Potassium hexacyanidoferrate(III). (c) Diamminedichloridoplatinum(II)."],
["Explain, using valence bond theory, why [Ni(CN)₄]²⁻ is square planar and diamagnetic but [NiCl₄]²⁻ is tetrahedral and paramagnetic.","Ni²⁺ is 3d⁸. CN⁻ is a strong ligand: it forces the two unpaired 3d electrons to pair, freeing one 3d orbital. dsp² hybridisation follows, giving square planar shape with no unpaired electrons (diamagnetic). Cl⁻ is weak: no pairing, so 4s and 4p hybridise (sp³), giving a tetrahedral shape with 2 unpaired electrons (paramagnetic)."],
["What is the difference between a double salt and a complex?","Both form from two or more stable compounds in fixed ratio. A double salt (e.g. Mohr's salt, potash alum) breaks up completely into its simple ions in water. A complex ion (e.g. [Fe(CN)₆]⁴⁻) stays intact in water and does not give the tests of its separate ions."],
["Explain, on the basis of crystal field theory, why [Fe(CN)₆]³⁻ has one unpaired electron but [FeF₆]³⁻ has five.","Fe³⁺ is d⁵. CN⁻ is a strong-field ligand: Δ₀ is larger than the pairing energy, so all five electrons go into t₂g: t₂g⁵, one unpaired (low spin). F⁻ is weak-field: Δ₀ is small, so electrons spread out: t₂g³e_g², five unpaired (high spin)."],
["What are ambidentate ligands? Give two examples.","Ligands that can bind through either of two different donor atoms, but only one at a time. Examples: NO₂⁻ binds through N (nitrito-N) or O (nitrito-O); SCN⁻ through S (thiocyanato-S) or N (thiocyanato-N). This gives linkage isomerism."],
["Draw/describe the geometrical isomers of [Pt(NH₃)₂Cl₂].","It is square planar. Cis isomer: the two Cl are next to each other (90° apart), as are the two NH₃. Trans isomer: the two Cl are opposite each other (180°). Cis-platin is the one used as an anticancer drug."],
["Why is [Ti(H₂O)₆]³⁺ violet in colour?","Ti³⁺ is d¹. In the octahedral field the electron sits in t₂g. It absorbs light (mainly in the yellow-green region, about 500 nm) to jump to e_g. The transmitted light appears violet."],
["How many ions are produced in water by (a) [Co(NH₃)₆]Cl₃, (b) [Co(NH₃)₅Cl]Cl₂? How can this be tested?","(a) 4 ions: [Co(NH₃)₆]³⁺ + 3Cl⁻. (b) 3 ions: [Co(NH₃)₅Cl]²⁺ + 2Cl⁻. Test: add AgNO₃. (a) gives 3 mol AgCl per mol, (b) gives 2, because Cl inside the bracket is not free. Conductivity measurements also show the difference."],
]);

NC("chem",5,null,`
## Classification and nature of C–X bond
- Haloalkanes (alkyl halides) and haloarenes (aryl halides). 1°, 2°, 3° by the carbon bearing X.
- C–X is polar (C δ+). Bond strength falls C–F > C–Cl > C–Br > C–I.
## Preparation
- From alcohols: with HX/ZnCl₂, PCl₅, PCl₃, SOCl₂ (best: gaseous by-products).
- From alkenes: add HX (Markovnikov; anti-Markovnikov with HBr + peroxide).
- Finkelstein (R–Cl + NaI in acetone → R–I), Swarts (R–Br + AgF → R–F).
- Haloarenes: electrophilic halogenation (Cl₂/FeCl₃), Sandmeyer (diazonium + CuCl).
## Physical properties
- Boiling point rises with mass: R–I > R–Br > R–Cl; among isomers, more branching = lower boiling point.
- Slightly soluble in water (can't form strong H-bonds).
## Nucleophilic substitution
- SN2: one step, backside attack, inversion of configuration; rate = k[RX][Nu]; 1° > 2° > 3°.
- SN1: two steps via carbocation; racemisation; rate = k[RX]; 3° > 2° > 1°; polar protic solvents help.
- Allylic and benzylic halides are very reactive (stable carbocation).
## Elimination and other reactions
- Alcoholic KOH gives alkene (dehydrohalogenation). Saytzeff rule: the more substituted alkene is the major product.
- Wurtz (2RX + 2Na → R–R), Grignard reagent (RMgX, reacts with water to give RH).
## Haloarenes
- Much less reactive in nucleophilic substitution: resonance gives C–X partial double bond; sp² carbon; phenyl cation unstable.
- −NO₂ groups at ortho/para make substitution easier.
- Halogen is deactivating but ortho/para directing in electrophilic substitution.
## Optical isomerism
- Chiral carbon (four different groups). Enantiomers rotate plane-polarised light equally but oppositely. Racemic mixture: optically inactive.
## Polyhalogen compounds
- CH₂Cl₂ (solvent), CHCl₃ (stored in dark bottles: forms phosgene), CCl₄, freons (ozone depletion), DDT (persistent, bioaccumulates).
`,[
["Why is thionyl chloride preferred for converting alcohols to chloroalkanes?","R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑. Both by-products are gases that escape, leaving fairly pure chloroalkane without a difficult separation."],
["Explain why haloarenes are much less reactive than haloalkanes towards nucleophilic substitution.","1) Resonance: a lone pair on the halogen spreads into the ring, giving the C–X bond partial double-bond character, so it is harder to break. 2) The carbon is sp² hybridised, holding electrons more tightly, so the C–X bond is shorter and stronger. 3) The phenyl cation is unstable, so SN1 doesn't happen. 4) The electron-rich ring repels incoming nucleophiles."],
["Distinguish between SN1 and SN2 mechanisms.","SN2: one step; nucleophile attacks from the back as X leaves; rate = k[RX][Nu] (second order); inversion of configuration; fastest for 1° halides. SN1: two steps; slow formation of a carbocation, then fast attack; rate = k[RX] (first order); racemisation; fastest for 3° halides; favoured by polar protic solvents."],
["What happens when 2-bromobutane is heated with alcoholic KOH? Name the major product and the rule.","Dehydrohalogenation removes HBr to form an alkene. Two products are possible: but-2-ene and but-1-ene. By Saytzeff's rule, the more substituted alkene, but-2-ene, is the major product."],
["Why is chloroform stored in closed dark brown bottles filled to the brim?","In light and air, chloroform is slowly oxidised to phosgene (COCl₂), a very poisonous gas: 2CHCl₃ + O₂ → 2COCl₂ + 2HCl. Dark bottles block light, and filling to the brim keeps out air."],
["What is a racemic mixture? Why is it optically inactive?","An equal mixture of the two enantiomers (d and l forms) of a chiral compound. One rotates plane-polarised light to the right by the same amount the other rotates it to the left, so the effects cancel and the mixture shows no rotation (external compensation)."],
["Why are Grignard reagents prepared under anhydrous conditions?","Grignard reagents are very reactive and react with any source of protons, including water: RMgX + H₂O → RH + Mg(OH)X. Even traces of water would destroy them, so dry ether and dry apparatus are used."],
["Why are haloalkanes only slightly soluble in water even though they are polar?","To dissolve, a haloalkane must break hydrogen bonds between water molecules. The new attractions between haloalkane and water are weaker than those hydrogen bonds, so not enough energy is released, and solubility is low. They dissolve well in organic solvents."],
]);

NC("chem",6,null,`
## Classification
- Alcohols: –OH on sp³ carbon (1°, 2°, 3°). Phenols: –OH on a benzene ring. Ethers: R–O–R′.
## Preparation
- Alcohols: hydration of alkenes (acid), hydroboration–oxidation (anti-Markovnikov), reduction of aldehydes/ketones/acids (NaBH₄, LiAlH₄), Grignard + carbonyl.
- Phenol: from chlorobenzene (Dow), benzenesulphonic acid, diazonium salt (warm with water), cumene (gives acetone too).
- Ethers: dehydration of alcohols (H₂SO₄, 413 K), Williamson synthesis (RONa + R′X, with 1° halide).
## Physical properties
- Higher boiling points than hydrocarbons/ethers of similar mass due to hydrogen bonding.
- Lower alcohols mix with water (hydrogen bonding).
## Acidity
- Phenol is more acidic than alcohols: phenoxide ion is stabilised by resonance. Electron-withdrawing groups (–NO₂) increase acidity; electron-donating (–CH₃) decrease it.
- Alcohols react with Na but not NaOH; phenol reacts with both.
## Reactions of alcohols
- Lucas test (ZnCl₂/HCl): 3° immediate turbidity, 2° in about 5 min, 1° none at room temperature.
- Dehydration to alkenes (ease 3° > 2° > 1°). Oxidation: 1° → aldehyde (PCC) → acid; 2° → ketone; 3° resists.
- Esterification with acids.
## Reactions of phenol
- –OH activates the ring; ortho/para directing. Bromine water → 2,4,6-tribromophenol (white ppt). Nitration with dilute HNO₃ gives o- and p-nitrophenol.
- Kolbe's reaction (→ salicylic acid), Reimer–Tiemann (→ salicylaldehyde).
## Ethers
- Cleaved by HI. Anisole: methoxy group is ortho/para directing.
`,[
["Why is phenol more acidic than ethanol?","When phenol loses H⁺, the phenoxide ion's negative charge spreads over the benzene ring by resonance, which stabilises it. In ethoxide the charge stays on oxygen and the ethyl group even pushes electrons towards it, making it less stable. A more stable anion means a stronger acid."],
["Why do alcohols have higher boiling points than ethers of similar molar mass?","Alcohol molecules are held together by hydrogen bonds between –OH groups, which need extra energy to break. Ethers have no H on oxygen, so they cannot hydrogen-bond with each other."],
["How will you distinguish between 1°, 2° and 3° alcohols using the Lucas test?","Add Lucas reagent (conc. HCl + anhydrous ZnCl₂). 3° alcohols give turbidity immediately (fast carbocation formation), 2° within about 5 minutes, 1° show no turbidity at room temperature (only on heating)."],
["Why is ortho-nitrophenol more volatile than para-nitrophenol?","In o-nitrophenol, the –OH and –NO₂ are close, so the hydrogen bond forms within the same molecule (intramolecular). The molecules don't stick together much, so it is volatile (steam-volatile). In p-nitrophenol, hydrogen bonds form between different molecules (intermolecular), so it boils higher."],
["Write the Williamson synthesis of methoxyethane. Why should the halide be primary?","CH₃CH₂ONa + CH₃I → CH₃OCH₂CH₃ + NaI (or CH₃ONa + CH₃CH₂Br). It is an SN2 reaction. With 2° or especially 3° halides, the strongly basic alkoxide causes elimination instead, giving an alkene."],
["What happens when phenol is treated with bromine water?","The –OH group strongly activates the ring, so bromination happens at all three ortho and para positions without a catalyst. A white precipitate of 2,4,6-tribromophenol forms. This is a test for phenol."],
["Give the equations for Kolbe's reaction and the Reimer–Tiemann reaction.","Kolbe: sodium phenoxide + CO₂ (under pressure, 400 K), then acid → salicylic acid (2-hydroxybenzoic acid). Reimer–Tiemann: phenol + CHCl₃ + aqueous NaOH, then acid → salicylaldehyde (2-hydroxybenzaldehyde)."],
["How is phenol made from cumene?","Cumene (isopropylbenzene) is oxidised by air to cumene hydroperoxide. Treating this with dilute acid splits it into phenol and acetone. This method also gives a useful by-product (acetone)."],
]);

NC("chem",7,null,`
## Structure
- Carbonyl group C=O: carbon sp², polar (C δ+, O δ−). Aldehydes: RCHO; ketones: RCOR′.
## Preparation
- Oxidation of 1° alcohols (PCC) → aldehydes; 2° alcohols → ketones.
- Rosenmund reduction (RCOCl + H₂/Pd–BaSO₄ → RCHO), Stephen reaction (RCN + SnCl₂/HCl → RCHO), Etard reaction (toluene + CrO₂Cl₂ → benzaldehyde).
- Friedel–Crafts acylation (benzene + RCOCl/AlCl₃ → ketone). From nitriles + Grignard.
## Nucleophilic addition
- Aldehydes are more reactive than ketones: less hindrance and less electron donation to the carbonyl carbon.
- Adds HCN (cyanohydrin), NaHSO₃ (bisulphite adduct), Grignard (→ alcohols), alcohols (acetals).
- With ammonia derivatives (addition–elimination): hydroxylamine → oxime, hydrazine → hydrazone, 2,4-DNP → orange/yellow precipitate.
## Reduction and oxidation
- Clemmensen (Zn–Hg/HCl) and Wolff–Kishner (NH₂NH₂/KOH, glycol) reduce C=O to CH₂.
- Aldehydes are easily oxidised: Tollens' test (silver mirror), Fehling's test (red ppt; not by aromatic aldehydes). Ketones are not.
- Iodoform test: CH₃CO– group (and CH₃CH(OH)–) gives yellow CHI₃.
## α-hydrogen reactions
- Aldol condensation (dilute NaOH) with α-H; Cannizzaro reaction (conc. NaOH) without α-H: one molecule oxidised, one reduced.
## Carboxylic acids
- Prepared by oxidation of alcohols/aldehydes/alkylbenzenes, hydrolysis of nitriles, Grignard + CO₂.
- Acidity: carboxylate is resonance-stabilised. Electron-withdrawing groups increase acidity (FCH₂COOH > ClCH₂COOH > CH₃COOH).
- Reactions: with NaHCO₃ gives CO₂ (test), esterification, acid chlorides (PCl₅/SOCl₂), decarboxylation, HVZ reaction (α-halogenation).
`,[
["Why are aldehydes more reactive than ketones towards nucleophilic addition?","Two reasons. Steric: an aldehyde has one H and one group on the carbonyl carbon, while a ketone has two groups that crowd the nucleophile. Electronic: alkyl groups push electrons towards the carbonyl carbon, reducing its positive charge; ketones have two such groups, so their carbon is less attractive to nucleophiles."],
["How will you distinguish between propanal and propanone?","(1) Tollens' test: propanal gives a silver mirror; propanone does not. (2) Fehling's test: propanal gives a red precipitate of Cu₂O; propanone does not. (3) Iodoform test: propanone (has CH₃CO–) gives yellow iodoform; propanal does not."],
["What is aldol condensation? Give an example.","Two molecules of an aldehyde or ketone with an α-hydrogen join in the presence of dilute alkali to form a β-hydroxy aldehyde or ketone (an aldol), which loses water on heating to give an α,β-unsaturated compound. Example: 2CH₃CHO → CH₃CH(OH)CH₂CHO (3-hydroxybutanal) → CH₃CH=CHCHO (but-2-enal) on heating."],
["What is the Cannizzaro reaction? Which aldehydes give it?","Aldehydes without an α-hydrogen, heated with concentrated alkali, undergo self oxidation–reduction: one molecule is reduced to an alcohol, another oxidised to the salt of an acid. Example: 2HCHO + conc. NaOH → CH₃OH + HCOONa. Benzaldehyde gives benzyl alcohol and sodium benzoate."],
["Why is chloroacetic acid stronger than acetic acid?","Chlorine pulls electrons towards itself (−I effect). In the chloroacetate ion this spreads out the negative charge and stabilises the anion. A more stable conjugate base means a stronger acid. More Cl atoms, or Cl nearer the –COOH, increase acidity further."],
["Write the Clemmensen and Wolff–Kishner reductions.","Both convert >C=O to >CH₂. Clemmensen: heat with zinc amalgam and conc. HCl (acidic conditions). Wolff–Kishner: react with hydrazine to form a hydrazone, then heat with KOH in ethylene glycol (basic conditions). Example: acetophenone → ethylbenzene."],
["Why does a carboxylic acid not give the typical reactions of a carbonyl group?","In –COOH, the lone pair on the –OH oxygen is in resonance with the C=O. This reduces the positive character of the carbon, so it does not undergo the usual nucleophilic additions (like with HCN or NaHSO₃) that aldehydes and ketones do."],
["How will you test for a carboxylic acid?","Add sodium hydrogencarbonate solution. A carboxylic acid gives brisk effervescence of CO₂ (which turns lime water milky). Phenols are too weak to do this, so the test distinguishes them."],
]);

NC("chem",8,null,`
## Classification and structure
- 1° (RNH₂), 2° (R₂NH), 3° (R₃N). Nitrogen is sp³, pyramidal, with a lone pair.
## Preparation
- Reduction of nitro compounds (Fe/HCl or H₂/Pd), of nitriles and amides (LiAlH₄).
- Ammonolysis of alkyl halides (gives a mixture).
- Gabriel phthalimide synthesis: pure 1° aliphatic amines (not aromatic amines).
- Hofmann bromamide degradation: RCONH₂ + Br₂ + 4NaOH → RNH₂ (one carbon fewer).
## Basicity
- Lone pair on N accepts H⁺. Aliphatic amines are stronger bases than NH₃ (+I effect of alkyl groups).
- In water: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ (balance of +I effect, hydration and crowding).
- Aniline is a weaker base than NH₃: lone pair delocalised into the ring.
## Reactions
- Acylation (with acid chlorides) — used to protect –NH₂.
- Carbylamine test: 1° amines + CHCl₃ + KOH → foul-smelling isocyanide.
- Hinsberg's reagent (benzenesulphonyl chloride): 1° product dissolves in alkali, 2° product does not, 3° does not react.
- Aniline + bromine water → 2,4,6-tribromoaniline (white ppt). To get monosubstitution, first acetylate.
- Nitration of aniline gives a lot of meta product (anilinium ion is meta directing).
## Diazonium salts
- Aniline + NaNO₂ + HCl at 273–278 K → benzenediazonium chloride (stable only cold).
- Replacements: Sandmeyer (CuCl/CuBr/CuCN), KI → iodobenzene, H₃PO₂ → benzene, warm water → phenol.
- Coupling with phenol or aniline → brightly coloured azo dyes.
`,[
["Arrange in increasing order of basic strength in water: C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N, NH₃. Explain.","NH₃ < C₂H₅NH₂ < (C₂H₅)₃N < (C₂H₅)₂NH. Ethyl groups push electrons onto N (+I), making amines more basic than NH₃. But in water, the protonated amine must also be stabilised by hydrogen bonding with water, and crowding matters. The secondary amine has the best balance of these, while the tertiary amine's ion has only one N–H for hydration and is crowded."],
["Why is aniline a weaker base than ammonia?","In aniline, the nitrogen's lone pair is spread into the benzene ring by resonance, so it is less available to accept a proton. Also the anilinium ion has no such resonance stabilisation. So aniline (pKb ≈ 9.4) is much weaker than ammonia (pKb ≈ 4.75)."],
["How is the Hinsberg test used to distinguish 1°, 2° and 3° amines?","React with benzenesulphonyl chloride. A 1° amine gives a sulphonamide with an acidic N–H that dissolves in alkali. A 2° amine gives a sulphonamide with no N–H, insoluble in alkali. A 3° amine does not react."],
["Why can't aromatic primary amines be prepared by Gabriel phthalimide synthesis?","The method needs the phthalimide anion to do an SN2 substitution on an alkyl halide. Aryl halides do not undergo such nucleophilic substitution easily, so aniline and similar amines cannot be made this way."],
["How do you convert benzene into aniline, and aniline into phenol?","Benzene → nitrobenzene (conc. HNO₃ + H₂SO₄) → aniline (Sn/HCl or Fe/HCl, then base). Aniline → benzenediazonium chloride (NaNO₂ + HCl, 0–5 °C) → phenol (warm with water)."],
["Why is the –NH₂ group of aniline acetylated before nitration?","Direct nitration oxidises aniline and, in the strong acid, aniline becomes the anilinium ion, which is meta directing; we get a mixture with lots of meta product. Acetylation converts –NH₂ to –NHCOCH₃, which is less activating, protects the group from oxidation, and directs mainly to para. Hydrolysis afterwards gives p-nitroaniline."],
["What is the carbylamine reaction?","A 1° amine (aliphatic or aromatic) heated with chloroform and alcoholic KOH forms an isocyanide (carbylamine) with a very bad smell: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O. 2° and 3° amines do not react, so it is a test for 1° amines."],
["Why are diazonium salts of aromatic amines more stable than those of aliphatic amines?","In the benzenediazonium ion, the positive charge is spread over the benzene ring by resonance, which stabilises it (at 0–5 °C). Aliphatic diazonium salts have no such resonance and break down immediately, giving off N₂."],
]);

NC("chem",9,null,`
## Carbohydrates
- Polyhydroxy aldehydes or ketones. Monosaccharides (glucose, fructose), disaccharides (sucrose, maltose, lactose), polysaccharides (starch, cellulose, glycogen).
- Reducing sugars reduce Tollens'/Fehling's (free aldehyde/ketone group). Sucrose is non-reducing.
- Glucose: C₆H₁₂O₆, an aldohexose. Open chain shows –CHO and five –OH; but it doesn't give Schiff's test or react with NaHSO₃, so it exists mainly as a ring (pyranose, α and β anomers). Mutarotation.
- Sucrose = α-glucose + β-fructose (link C1–C2). Hydrolysis gives invert sugar (dextro → laevo).
- Starch = amylose (linear) + amylopectin (branched); α-glucose units. Cellulose: β-glucose, straight chains; humans can't digest it.
## Proteins
- Polymers of α-amino acids joined by peptide bonds (–CO–NH–). Essential amino acids must come from food.
- Amino acids exist as zwitterions (H₃N⁺–CHR–COO⁻).
- Structure levels: primary (sequence), secondary (α-helix, β-pleated sheet; H-bonds), tertiary (folding; fibrous vs globular), quaternary (subunits).
- Denaturation: heat/pH destroy 2° and 3° structure, losing activity (boiled egg). Primary structure stays.
## Enzymes
- Biological catalysts (mostly proteins). Very specific; work under mild conditions.
## Vitamins
- Fat-soluble: A, D, E, K (stored in body). Water-soluble: B group, C (must be taken regularly).
- Deficiency: A – night blindness; B₁ – beri-beri; C – scurvy; D – rickets; K – poor blood clotting.
## Nucleic acids
- Made of nucleotides: sugar + base + phosphate. DNA: deoxyribose, bases A, G, C, T; double helix; A=T, G≡C pairing. RNA: ribose, A, G, C, U; single strand.
- DNA carries heredity; RNA helps make proteins (m-RNA, r-RNA, t-RNA).
## Old book only: hormones
- Chemical messengers, e.g. insulin (blood sugar), thyroxine.
`,[
["Give evidence that glucose has an open-chain structure with an aldehyde group and five –OH groups.","1) With HI it gives n-hexane: six carbons in a straight chain. 2) With hydroxylamine it gives an oxime, and with HCN a cyanohydrin: a carbonyl group is present. 3) Bromine water oxidises it to gluconic acid (same carbon number): the carbonyl is an aldehyde. 4) With acetic anhydride it forms a pentaacetate: five –OH groups."],
["Which facts cannot be explained by the open-chain structure of glucose?","1) It does not give Schiff's test or form a bisulphite compound despite having –CHO. 2) Its pentaacetate does not react with hydroxylamine. 3) It exists in two forms (α and β) with different specific rotations, which slowly change (mutarotation). These are explained by a six-membered ring (pyranose) structure."],
["What is the difference between amylose and amylopectin?","Both are parts of starch made from α-D-glucose. Amylose (15–20%) is a long unbranched chain with C1–C4 links and is water-soluble. Amylopectin (80–85%) is branched: C1–C4 links in the chain plus C1–C6 links at branch points, and is insoluble."],
["What is denaturation of proteins? Give an example.","When a protein is heated or its pH is changed, hydrogen bonds holding its secondary and tertiary structure break. The protein unfolds and loses its biological activity, but its sequence of amino acids (primary structure) is unchanged. Example: boiling an egg makes the clear albumin white and solid; curdling of milk."],
["Why must water-soluble vitamins be supplied regularly in the diet?","Water-soluble vitamins (B group and C) are not stored in the body; any extra is passed out in urine. So they must be taken in regularly. Vitamin B₁₂ is an exception and can be stored in the liver."],
["Give two differences between DNA and RNA.","1) Sugar: DNA has 2-deoxyribose; RNA has ribose. 2) Bases: DNA has thymine; RNA has uracil instead. 3) Structure: DNA is a double helix; RNA is usually single-stranded. 4) Function: DNA stores genetic information; RNA helps make proteins."],
["What are essential amino acids? Give two examples.","Amino acids the human body cannot make, so they must come from food. Examples: valine, leucine, lysine, phenylalanine, tryptophan."],
["Name the deficiency diseases caused by lack of vitamins A, C, D and K.","A: night blindness (and xerophthalmia). C: scurvy (bleeding gums). D: rickets (soft bones in children). K: delayed blood clotting."],
]);

/* ---------- old book only chapters ---------- */
NC("chem",null,"The Solid State (old book)",`
## Solids
- Crystalline (definite shape, sharp melting point, anisotropic) vs amorphous (glass, rubber; isotropic, melt over a range; "supercooled liquids").
- Types: molecular, ionic, metallic, covalent network (diamond, SiO₂).
## Unit cells
- Simple cubic: 1 atom, packing 52.4%. bcc: 2 atoms, 68%. fcc (ccp): 4 atoms, 74%.
- Density ρ = zM/(a³N_A).
- Radius: sc a = 2r; bcc √3a = 4r; fcc √2a = 4r.
- Voids: tetrahedral (2N) and octahedral (N) for N packed spheres.
## Defects
- Schottky: equal cation and anion vacancies, density falls (NaCl). Frenkel: ion shifts to an interstitial site, density same (AgCl, ZnS).
- Metal excess (F-centres give colour), metal deficiency.
## Electrical and magnetic
- Conductors, insulators, semiconductors (band theory). n- and p-type doping.
- Ferro-, antiferro-, ferri-magnetism.
`,[
["Calculate the packing efficiency of a face-centred cubic (ccp) lattice.","fcc has 4 atoms per unit cell; √2 a = 4r, so a = 2√2 r. Volume of atoms = 4 × (4/3)πr³ = (16/3)πr³. Cell volume a³ = 16√2 r³. Efficiency = (16πr³/3)/(16√2 r³) = π/(3√2) = 0.74, i.e. 74%.","old"],
["Silver forms ccp crystals with edge length 4.077 × 10⁻⁸ cm and density 10.5 g/cm³. Find its atomic mass.","M = ρa³N_A/z = 10.5 × (4.077 × 10⁻⁸)³ × 6.022 × 10²³/4 = 10.5 × 6.777 × 10⁻²³ × 6.022 × 10²³/4 ≈ 107 g/mol.","old"],
["Distinguish between Schottky and Frenkel defects.","Schottky: equal numbers of cations and anions are missing from the lattice; density decreases; found in highly ionic compounds with similar-sized ions (NaCl, KCl). Frenkel: an ion (usually the smaller cation) leaves its site and sits in an interstitial position; density is unchanged; found where ions differ greatly in size (AgCl, ZnS).","old"],
["Why does NaCl turn yellow when heated in sodium vapour?","Na atoms deposit on the surface, Cl⁻ ions diffuse out to combine with them, and the Na atoms lose electrons. These electrons occupy the anion vacancies (F-centres). Electrons in F-centres absorb visible light and the crystal looks yellow.","old"],
]);
NC("chem",null,"Surface Chemistry (old book)",`
## Adsorption
- Accumulation of a substance on a surface (not into the bulk, which is absorption). Exothermic; decreases with temperature.
- Physisorption: weak van der Waals forces, reversible, multilayer, low enthalpy. Chemisorption: chemical bonds, irreversible, monolayer, needs activation energy.
- Freundlich isotherm: x/m = kp^(1/n).
## Catalysis
- Homogeneous and heterogeneous. Enzyme catalysis: specific, works best at body temperature and suitable pH.
## Colloids
- Particle size 1–1000 nm. Lyophilic (stable, reversible: starch, gum) vs lyophobic (need stabilising: metal sols).
- Multimolecular, macromolecular, associated colloids (micelles: soap above CMC).
- Properties: Tyndall effect, Brownian motion, electrophoresis, coagulation (Hardy–Schulze rule: higher charge on coagulating ion, greater power).
- Emulsions: oil in water (milk), water in oil (butter).
`,[
["Distinguish between physisorption and chemisorption.","Physisorption: weak van der Waals forces; low enthalpy (20–40 kJ/mol); reversible; forms many layers; not specific; decreases with rising temperature. Chemisorption: chemical bonds; high enthalpy (80–240 kJ/mol); irreversible; single layer; highly specific; first increases with temperature (needs activation energy).","old"],
["What is the Tyndall effect? Why don't true solutions show it?","When a beam of light passes through a colloid, its path becomes visible because colloidal particles scatter light. In a true solution the particles are too small to scatter light noticeably, so the beam is not seen.","old"],
["State the Hardy–Schulze rule. Which is the most effective in coagulating a negative sol: NaCl, BaCl₂ or AlCl₃?","The greater the charge on the ion opposite to the sol's charge, the greater its coagulating power. For a negative sol the cations matter: Al³⁺ > Ba²⁺ > Na⁺. So AlCl₃ is the most effective.","old"],
["How does soap clean dirt? (micelles)","A soap ion has a water-loving –COO⁻ head and a long oil-loving hydrocarbon tail. Above the critical micelle concentration, the tails cluster around oily dirt with heads outward, forming micelles. These are washed away by water, carrying the grease with them.","old"],
]);
NC("chem",null,"General Principles and Processes of Isolation of Elements (old book)",`
## Steps
- Concentration of ore (gravity separation, magnetic separation, froth flotation for sulphide ores, leaching).
- Conversion to oxide: calcination (heat without air, for carbonates) or roasting (heat in air, for sulphides).
- Reduction to metal: with carbon (smelting), CO, or more reactive metals; electrolysis for very reactive metals (Al, Na).
- Refining: distillation, liquation, electrolytic refining, zone refining (very pure Si, Ge), vapour phase refining (Mond process for Ni, van Arkel for Zr/Ti).
## Thermodynamics
- Ellingham diagram: ΔG° vs T for oxide formation. A metal (or C/CO) lower in the diagram can reduce oxides above it.
## Examples
- Iron in blast furnace: Fe₂O₃ reduced by CO; limestone removes silica as slag (CaSiO₃).
- Aluminium: bauxite purified (Baeyer process), then electrolysis in molten cryolite (Hall–Héroult).
- Copper from sulphide ore: self-reduction; blister copper.
`,[
["What is the role of a depressant in froth flotation?","In an ore with two sulphides, a depressant stops one of them from coming into the froth. For example, NaCN depresses ZnS so that only PbS rises with the froth, allowing the two to be separated.","old"],
["Why is cryolite added in the electrolytic extraction of aluminium?","Cryolite (Na₃AlF₆) lowers the melting point of alumina from about 2323 K to about 1250 K, saving energy, and makes the melt a better conductor of electricity.","old"],
["What is zone refining? Which elements are purified this way?","A circular heater moves slowly along a rod of impure metal. Impurities are more soluble in the melt than in the solid, so they travel with the molten zone to one end, which is cut off. It gives very pure semiconductors like silicon, germanium and gallium.","old"],
["How does an Ellingham diagram help in choosing a reducing agent?","It plots ΔG° of formation of oxides against temperature. Any element whose line lies below another metal's line at a given temperature can reduce that metal's oxide there, because the overall ΔG° is negative. For example, below about 983 K, CO reduces many oxides better; above it, carbon is a better reducer.","old"],
]);
NC("chem",null,"The p-Block Elements: Groups 15–18 (old book)",`
## Group 15 (N, P, As, Sb, Bi)
- ns²np³. Oxidation states −3 to +5; +3 becomes more stable down the group (inert pair effect).
- N₂ is inert (triple bond). NH₃: Haber process, basic, forms complexes. HNO₃: Ostwald process, strong oxidiser.
- Phosphorus: white (reactive, P₄ tetrahedra), red (polymeric, stable). PH₃, PCl₃, PCl₅. Oxoacids H₃PO₃ (dibasic), H₃PO₄ (tribasic).
## Group 16 (O, S, Se, Te, Po)
- ns²np⁴. O₂ is paramagnetic. Ozone: strong oxidiser, protects from UV.
- Sulphur allotropes: rhombic and monoclinic. SO₂: reducing and bleaching. H₂SO₄ by contact process (V₂O₅ catalyst); strong dehydrating agent.
## Group 17 (F, Cl, Br, I)
- ns²np⁵. Strong oxidisers (F₂ strongest). Fluorine shows only −1. HF has hydrogen bonding.
- Cl₂: bleaching by oxidation (moisture needed). Interhalogens (ClF₃ etc.).
## Group 18 (noble gases)
- Very stable; Xe forms fluorides (XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral) and oxides.
`,[
["Why is N₂ much less reactive than P₄?","N₂ has a very strong triple bond (bond enthalpy about 941 kJ/mol), which is hard to break. P₄ has weaker single P–P bonds in a strained tetrahedral structure (60° angles), so white phosphorus is very reactive.","old"],
["Why is H₃PO₃ dibasic while H₃PO₄ is tribasic?","Only H atoms attached to oxygen (P–OH) are ionisable. H₃PO₃ has two P–OH groups and one P–H bond, so it is dibasic. H₃PO₄ has three P–OH groups, so it is tribasic. The P–H bond in H₃PO₃ also makes it a reducing agent.","old"],
["Why does fluorine show only the −1 oxidation state?","Fluorine is the most electronegative element and has no d orbitals in its valence shell, so it cannot expand its octet. It always gains one electron, giving −1.","old"],
["What is the shape of XeF₄? Explain.","Xe has 8 valence electrons; 4 form bonds with F and 4 remain as 2 lone pairs. Six electron pairs give an octahedral arrangement (sp³d²); the two lone pairs sit opposite each other, so the molecule is square planar.","old"],
]);
NC("chem",null,"Polymers (old book)",`
## Classification
- By source: natural (starch, rubber), semi-synthetic (rayon), synthetic (nylon).
- By structure: linear (PVC), branched (LDPE), cross-linked (Bakelite, melamine).
- By formation: addition (chain-growth: polythene, PVC, Teflon, polyacrylonitrile) and condensation (step-growth: nylon-6,6, terylene, Bakelite).
- By forces: elastomers (rubber), fibres (nylon), thermoplastics (polythene), thermosetting (Bakelite).
## Examples
- Nylon-6,6: hexamethylenediamine + adipic acid. Nylon-6: caprolactam.
- Terylene (Dacron): ethylene glycol + terephthalic acid.
- Natural rubber: cis-polyisoprene; vulcanisation with sulphur adds cross-links (harder, less sticky).
- Buna-S (butadiene + styrene), Buna-N (butadiene + acrylonitrile, oil resistant), neoprene.
- Biodegradable: PHBV, nylon-2-nylon-6.
`,[
["Distinguish between addition and condensation polymerisation.","Addition: monomers with double bonds add one after another; no small molecule is lost; polymer mass is a multiple of monomer mass (e.g. polythene from ethene). Condensation: two different monomers with functional groups join, losing small molecules like H₂O or HCl (e.g. nylon-6,6 from hexamethylenediamine and adipic acid).","old"],
["What is vulcanisation of rubber? Why is it done?","Heating natural rubber with sulphur (about 3–5%) at 373–415 K. Sulphur forms cross-links between polymer chains. Raw rubber is soft, sticky when hot and brittle when cold; vulcanised rubber is harder, more elastic and works over a wider range of temperature (used in tyres).","old"],
["Distinguish between thermoplastic and thermosetting polymers.","Thermoplastics (polythene, PVC) are linear or slightly branched with weak forces between chains; they soften on heating and harden on cooling again and again. Thermosetting polymers (Bakelite) form heavily cross-linked 3-D networks on heating and set permanently; they cannot be re-melted.","old"],
]);
NC("chem",null,"Chemistry in Everyday Life (old book)",`
## Drugs
- Analgesics: non-narcotic (aspirin, paracetamol) and narcotic (morphine).
- Antipyretics (lower fever), antacids (Mg(OH)₂, ranitidine), antihistamines, tranquillisers.
- Antimicrobials: antibiotics (penicillin; broad vs narrow spectrum), antiseptics (on living tissue: Dettol, iodine tincture), disinfectants (on non-living things: phenol 1%).
- Antifertility drugs: synthetic hormones (norethindrone).
## Chemicals in food
- Artificial sweeteners: saccharin, aspartame (unstable when cooking), sucralose, alitame.
- Preservatives: sodium benzoate, salt, sugar. Antioxidants: BHT, BHA.
## Cleansing agents
- Soaps: sodium salts of fatty acids; don't work in hard water (scum).
- Synthetic detergents: work in hard water; anionic, cationic, non-ionic. Branched chains don't biodegrade.
`,[
["What is the difference between an antiseptic and a disinfectant? Can a substance be both?","Antiseptics kill or stop microbes on living tissue (Dettol, iodine tincture). Disinfectants kill microbes on non-living things like floors and drains. Yes: phenol at 0.2% is an antiseptic, while at 1% it is a disinfectant.","old"],
["Why should aspartame be used only in cold foods and drinks?","Aspartame breaks down at cooking temperatures and loses its sweetness. So it is used only in cold drinks and foods.","old"],
["Why do soaps not work in hard water, while detergents do?","Hard water contains Ca²⁺ and Mg²⁺ ions, which form insoluble calcium and magnesium salts with soap (scum). The soap is wasted. Detergents' calcium and magnesium salts are soluble, so they still clean.","old"],
]);
