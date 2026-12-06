/* Short notes + NCERT-style questions: PHYSICS
   NC(s, chapterIndex|null, oldOnlyName|null, notesText, [[question, answer, "old"?], ...])
   notesText: "## Heading" lines and "- point" lines. */
window.NCD = window.NCD || {};
function NC(s, ch, oldName, notes, qs) { (NCD[s] = NCD[s] || []).push({ ch, oldName, notes, qs }); }

NC("phy",0,null,`
## Electric charge
- Charge is a property of matter. Like charges repel, unlike charges attract.
- Charge is quantised: q = ne, where e = 1.6 × 10⁻¹⁹ C and n is a whole number.
- Charge is conserved: it can move from one body to another but the total never changes.
- Charge is additive: total charge = algebraic sum (+ and − signs count).
## Coulomb's law
- F = kq₁q₂/r², where k = 1/4πε₀ = 9 × 10⁹ N m² C⁻².
- In a medium of dielectric constant K the force becomes F/K.
- Force acts along the line joining the charges. For many charges, add forces as vectors (superposition).
## Electric field
- E = F/q₀: force per unit positive test charge. Unit N/C or V/m.
- Point charge: E = kq/r², pointing away from + charge and towards − charge.
- Field lines start on + charges, end on − charges, never cross, never form closed loops, are denser where the field is stronger.
## Electric dipole
- Two equal and opposite charges ±q separated by 2a. Dipole moment p = q × 2a, from −q to +q.
- On the axis: E = 2kp/r³. On the equator: E = kp/r³ (opposite to p). (For r ≫ a.)
- In a uniform field: torque τ = pE sin θ, net force zero. Stable when p is along E.
## Gauss's law
- Electric flux φ = E·A = EA cos θ. Total flux through a closed surface = q(enclosed)/ε₀.
- Infinite line charge: E = λ/2πε₀r. Infinite plane sheet: E = σ/2ε₀ (does not depend on distance).
- Thin spherical shell: E = kq/r² outside, E = 0 inside.
`,[
["What does it mean that electric charge is quantised? Why can we ignore quantisation in everyday (large-scale) problems?","Quantised means charge always comes in whole-number multiples of the basic charge e = 1.6 × 10⁻¹⁹ C, i.e. q = ne. You can never have 1.5e. In large-scale problems the charges are like microcoulombs, which contain about 10¹³ electrons. Adding or removing one electron changes the charge so little that charge behaves as if it were continuous, so we can ignore quantisation."],
["Two point charges 2 × 10⁻⁷ C and 3 × 10⁻⁷ C are 30 cm apart in air. Find the force between them.","F = kq₁q₂/r² = (9 × 10⁹ × 2 × 10⁻⁷ × 3 × 10⁻⁷)/(0.3)² = (5.4 × 10⁻⁴)/0.09 = 6 × 10⁻³ N. Both charges are positive, so the force is repulsive."],
["Why do electric field lines never cross each other?","At any point the electric field has only one direction, which is the tangent to the field line there. If two lines crossed, there would be two tangents at the crossing point, meaning two directions of the field at the same point, which is impossible."],
["Why can't electric field lines form closed loops?","Electrostatic field lines start on positive charges and end on negative charges. A closed loop would have no starting or ending charge. Also, the electrostatic field is conservative: the work done around a closed path is zero, which would not be true if a line looped back on itself."],
["A dipole is placed in a uniform electric field. What is the net force and the torque on it? When is it in stable equilibrium?","The two charges feel equal and opposite forces qE, so the net force is zero. These forces form a couple, giving torque τ = pE sin θ, which tries to turn the dipole along the field. It is in stable equilibrium when θ = 0 (p parallel to E); at θ = 180° it is in unstable equilibrium."],
["State Gauss's law and use it to find the field of an infinitely long straight wire with uniform charge λ per metre.","Gauss's law: total flux through any closed surface = (charge enclosed)/ε₀. For the wire, take a cylinder of radius r and length l around it. The field is radial, so flux passes only through the curved surface: E × 2πrl = λl/ε₀. So E = λ/(2πε₀r). The field falls as 1/r."],
["Why is the electric field inside a charged conducting shell zero?","Take a Gaussian sphere just inside the shell. All the charge sits on the outer surface, so the charge enclosed is zero. By Gauss's law the flux is zero, and by symmetry the field would have to be the same everywhere on that sphere, so E = 0 inside. This is why a car or metal cage protects you from lightning (electrostatic shielding)."],
["A uniformly charged plane sheet has surface charge density σ. Show that the field near it does not depend on distance.","Take a cylinder (Gaussian pillbox) piercing the sheet, with flat faces of area A on each side. Field is perpendicular to the sheet, so flux passes only through the two flat faces: 2EA = σA/ε₀, giving E = σ/2ε₀. Distance r does not appear, so the field is uniform on each side."],
]);

NC("phy",1,null,`
## Electric potential
- Potential V = work done per unit charge in bringing a positive test charge from infinity to the point. Unit volt (J/C).
- Point charge: V = kq/r (a scalar; just add values with sign).
- Dipole: V = kp cos θ/r². Zero on the equatorial line.
- E = −dV/dr: field points from high to low potential.
## Equipotential surfaces
- Surfaces where V is the same everywhere. No work is done moving a charge along them.
- Field is always perpendicular to an equipotential surface. They never cross.
## Potential energy
- Two charges: U = kq₁q₂/r. Dipole in field: U = −pE cos θ.
## Conductors and dielectrics
- Inside a conductor E = 0, V is constant, charge lives on the outer surface, field at surface is perpendicular.
- A dielectric gets polarised and reduces the field inside it by factor K.
## Capacitors
- C = Q/V, unit farad. Parallel plate: C = ε₀A/d; with dielectric: C = Kε₀A/d.
- Series: 1/C = 1/C₁ + 1/C₂ + … (same charge). Parallel: C = C₁ + C₂ + … (same voltage).
- Energy stored: U = ½CV² = Q²/2C = ½QV. Energy density u = ½ε₀E².
`,[
["Two charges 5 × 10⁻⁸ C and −3 × 10⁻⁸ C are 16 cm apart. Where on the line joining them is the potential zero (between them)?","Let the point be x m from the first charge. kq₁/x + kq₂/(0.16 − x) = 0 ⇒ 5/x = 3/(0.16 − x) ⇒ 5(0.16 − x) = 3x ⇒ 0.8 = 8x ⇒ x = 0.10 m = 10 cm from the 5 × 10⁻⁸ C charge. (There is also a point outside, beyond the smaller charge, at 40 cm from the first charge.)"],
["Why is the electric field perpendicular to an equipotential surface?","Moving a charge along an equipotential surface needs no work because V does not change: W = qΔV = 0. Work = F·d = qE d cos θ = 0, so θ = 90°. Hence E has no component along the surface; it is perpendicular to it."],
["Why is the electrostatic potential constant throughout the inside of a conductor?","Inside a conductor in electrostatic equilibrium, E = 0 (otherwise free electrons would keep moving). Since E = −dV/dr, zero field means V does not change from point to point. So the whole volume, including the surface, is at the same potential."],
["A 12 pF capacitor is connected to a 50 V battery. How much energy is stored?","U = ½CV² = ½ × 12 × 10⁻¹² × 50² = ½ × 12 × 10⁻¹² × 2500 = 1.5 × 10⁻⁸ J."],
["Three capacitors of 9 pF each are connected in series. What is the total capacitance? What is the voltage across each if 120 V is applied?","1/C = 1/9 + 1/9 + 1/9 = 3/9 ⇒ C = 3 pF. In series each capacitor has the same charge Q = CV = 3 × 10⁻¹² × 120 = 3.6 × 10⁻¹⁰ C, so each gets V = Q/9 pF = 40 V (the 120 V shares equally)."],
["What happens to the capacitance, charge, voltage and energy when a dielectric slab fills a charged parallel plate capacitor that is (a) still connected to the battery, (b) disconnected?","Capacitance always becomes KC. (a) Battery connected: V stays the same, Q becomes KQ, energy ½CV² becomes K times larger. (b) Disconnected: Q stays the same, V becomes V/K, energy Q²/2C becomes 1/K of the original (the field pulls the slab in and does work)."],
["Derive the energy stored in a capacitor.","While charging, when the charge is q the voltage is q/C. Moving a small charge dq needs work dW = (q/C)dq. Total work W = ∫₀^Q (q/C)dq = Q²/2C. This work is stored as energy U = Q²/2C = ½CV² = ½QV."],
["Why does a dielectric reduce the electric field inside a capacitor?","The field polarises the dielectric: its molecules line up as tiny dipoles. This leaves a negative surface charge near the positive plate and positive near the negative plate. These bound charges create a field opposite to the applied field, so the net field drops to E₀/K."],
]);

NC("phy",2,null,`
## Current and drift
- Current I = dq/dt, unit ampere. Direction: flow of positive charge.
- Electrons drift slowly against the field: v_d = eEτ/m. Current I = neAv_d.
- Mobility μ = v_d/E = eτ/m.
## Ohm's law and resistance
- V = IR at constant temperature. R = ρl/A; ρ is resistivity (material property).
- Conductivity σ = 1/ρ = ne²τ/m. Current density J = σE.
- Metals: ρ rises with temperature (ρ = ρ₀[1 + α(T − T₀)]). Semiconductors: ρ falls with temperature.
- Non-ohmic devices: diode, thermistor, etc. (V–I graph not a straight line).
## Combinations
- Series: R = R₁ + R₂ + … ; parallel: 1/R = 1/R₁ + 1/R₂ + …
## Cells
- EMF ε is the voltage when no current flows. Terminal voltage V = ε − Ir while giving current.
- Cells in series: ε add, r add. Cells in parallel (equal cells): same ε, r/n.
## Kirchhoff's laws
- Junction law: total current in = total current out (charge conservation).
- Loop law: sum of EMFs = sum of IR drops around a closed loop (energy conservation).
- Wheatstone bridge balanced when P/Q = R/S; then no current through the galvanometer.
## Power
- P = VI = I²R = V²/R. Energy = Pt (1 kWh = 3.6 × 10⁶ J).
## Old book only
- Meter bridge: R/S = l/(100 − l). Potentiometer: compares EMFs (ε₁/ε₂ = l₁/l₂) and measures internal resistance.
`,[
["A copper wire of cross-section 1.0 × 10⁻⁷ m² carries 1.5 A. Electron density is 8.5 × 10²⁸ m⁻³. Find the drift speed.","v_d = I/(neA) = 1.5/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 1.0 × 10⁻⁷) = 1.5/1360 ≈ 1.1 × 10⁻³ m/s, about 1 mm/s. It is tiny, yet the current starts almost instantly because the field travels through the wire at nearly the speed of light and pushes all electrons at once."],
["A battery of EMF 12 V and internal resistance 0.4 Ω is connected to a 4 Ω resistor. Find the current and the terminal voltage.","I = ε/(R + r) = 12/(4 + 0.4) = 2.73 A. Terminal voltage V = ε − Ir = 12 − 2.73 × 0.4 = 10.9 V (equivalently V = IR = 2.73 × 4 ≈ 10.9 V)."],
["Why does the resistance of a metal increase with temperature?","In a metal the number of free electrons hardly changes with temperature. But hotter ions vibrate more, so electrons collide more often and the relaxation time τ falls. Since ρ = m/(ne²τ), smaller τ means larger resistivity."],
["State Kirchhoff's two laws and the principle behind each.","Junction rule: at any junction, the sum of currents entering equals the sum leaving. This is conservation of charge (charge cannot pile up). Loop rule: around any closed loop, the algebraic sum of EMFs equals the algebraic sum of IR drops. This is conservation of energy."],
["Derive the balance condition of a Wheatstone bridge.","With no current in the galvanometer, points B and D are at the same potential. So the current I₁ through P also flows through Q, and I₂ through R also flows through S. Then I₁P = I₂R (drop from A to B equals A to D) and I₁Q = I₂S. Dividing: P/Q = R/S."],
["Show that I = neAv_d.","In time t the electrons move v_d t along the wire. The volume swept is A v_d t, containing nA v_d t electrons, with charge q = neA v_d t. Current I = q/t = neAv_d."],
["Three resistors 2 Ω, 4 Ω and 5 Ω are in parallel. Find the total resistance. If connected to 20 V, find the current through each.","1/R = 1/2 + 1/4 + 1/5 = 0.5 + 0.25 + 0.2 = 0.95 ⇒ R = 1.05 Ω. Each resistor has 20 V: I₂ = 10 A, I₄ = 5 A, I₅ = 4 A; total 19 A."],
["Explain how a potentiometer compares the EMFs of two cells.","A steady current flows in a long uniform wire, so potential falls evenly along it. Each cell is connected (through a galvanometer) to a sliding jockey; the balance length is where the galvanometer reads zero. At balance no current is drawn from the cell, so its full EMF equals the drop across that length: ε ∝ l. Hence ε₁/ε₂ = l₁/l₂.","old"],
]);

NC("phy",3,null,`
## Magnetic force
- On a moving charge: F = qv × B, size qvB sin θ. It is perpendicular to v, so it does no work and does not change speed.
- Charge moving perpendicular to B goes in a circle: r = mv/qB, time period T = 2πm/qB (independent of speed).
- On a current-carrying wire: F = IL × B (= BIL sin θ).
## Biot–Savart law
- dB = (μ₀/4π)·I dl sin θ/r². μ₀ = 4π × 10⁻⁷ T m/A.
- Centre of a circular loop: B = μ₀I/2R. On the axis: B = μ₀IR²/2(R² + x²)^(3/2).
## Ampère's circuital law
- ∮B·dl = μ₀I(enclosed).
- Long straight wire: B = μ₀I/2πr. Long solenoid: B = μ₀nI inside (n = turns per metre), almost zero outside.
## Forces between currents
- Parallel currents attract, opposite currents repel. Force per metre = μ₀I₁I₂/2πd. Defines the ampere.
## Current loop as a dipole
- Magnetic moment m = NIA. Torque in a field τ = mB sin θ.
## Moving-coil galvanometer
- Deflection φ = (NAB/k)I. Current sensitivity = NAB/k; voltage sensitivity = NAB/kR.
- To ammeter: small shunt in parallel, S = I_gG/(I − I_g). To voltmeter: big resistance in series, R = V/I_g − G.
## Old book only
- Velocity selector (v = E/B), cyclotron (frequency qB/2πm), toroid.
`,[
["An electron moves at 3 × 10⁷ m/s perpendicular to a 6 × 10⁻⁴ T field. Find the radius of its path.","r = mv/(eB) = (9.1 × 10⁻³¹ × 3 × 10⁷)/(1.6 × 10⁻¹⁹ × 6 × 10⁻⁴) = (2.73 × 10⁻²³)/(9.6 × 10⁻²³) ≈ 0.28 m = 28 cm."],
["Why does a magnetic field not change the kinetic energy of a moving charge?","The magnetic force qv × B is always perpendicular to the velocity. A force perpendicular to motion does no work (W = Fd cos 90° = 0). With no work done, kinetic energy and speed stay constant; only the direction changes."],
["A long straight wire carries 35 A. Find the magnetic field 20 cm away.","B = μ₀I/(2πr) = (4π × 10⁻⁷ × 35)/(2π × 0.2) = (2 × 10⁻⁷ × 35)/0.2 = 3.5 × 10⁻⁵ T."],
["Use Ampère's law to find the field inside a long solenoid.","Take a rectangular loop with one side of length l inside the solenoid, along the axis, and the opposite side outside. Field outside ≈ 0 and the short sides are perpendicular to B, so only the inside side counts: Bl = μ₀(nl)I. Hence B = μ₀nI, uniform inside."],
["Two parallel wires carry currents in the same direction. Do they attract or repel? Explain.","They attract. Wire 1 makes a magnetic field at wire 2 (circles around wire 1). The force on wire 2, F = IL × B, points towards wire 1 when the currents are in the same direction. By Newton's third law wire 1 is pulled towards wire 2 too."],
["How will you convert a galvanometer of resistance 12 Ω, full-scale current 3 mA, into an ammeter of range 0–6 A?","Connect a small shunt S in parallel. S = I_gG/(I − I_g) = (3 × 10⁻³ × 12)/(6 − 0.003) ≈ 6 × 10⁻³ Ω = 6 mΩ. Most of the current goes through the shunt; the meter's total resistance becomes very small, as an ammeter needs."],
["How will you convert the same galvanometer (12 Ω, 3 mA) into a voltmeter of range 0–18 V?","Connect a large resistance R in series: R = V/I_g − G = 18/0.003 − 12 = 6000 − 12 = 5988 Ω. The high total resistance means the voltmeter draws very little current."],
["Explain how a cyclotron accelerates charged particles.","Two hollow D-shaped electrodes (dees) sit in a strong magnetic field with an alternating voltage across the gap. The ion circles inside a dee (no field inside), and each time it crosses the gap it is accelerated. Because the time period 2πm/qB does not depend on speed, the AC frequency qB/2πm stays in step. The radius grows with each half-turn until the ion leaves at high energy.","old"],
]);

NC("phy",4,null,`
## Bar magnet
- Behaves like a magnetic dipole with moment m (from S to N). Field lines form closed loops, going N → S outside and S → N inside.
- Field on axis: B = (μ₀/4π)(2m/r³). On equator: B = (μ₀/4π)(m/r³).
- Torque in a field: τ = mB sin θ. Energy U = −mB cos θ.
- A solenoid with current behaves like a bar magnet.
## Gauss's law for magnetism
- Net magnetic flux through any closed surface is zero: there are no isolated magnetic poles (monopoles).
## Magnetisation
- Magnetisation M = magnetic moment per unit volume. Intensity H = B/μ₀ − M.
- Susceptibility χ = M/H. Relative permeability μᵣ = 1 + χ.
## Kinds of materials
- Diamagnetic: χ small and negative; weakly repelled (bismuth, copper, water). Superconductors are perfect diamagnets.
- Paramagnetic: χ small and positive; weakly attracted (aluminium, oxygen). Curie's law χ ∝ 1/T.
- Ferromagnetic: χ very large; strongly attracted (iron, cobalt, nickel). Domains. Above the Curie temperature they become paramagnetic.
## Old book only
- Earth's magnetism: declination, dip, horizontal component. Hysteresis: retentivity, coercivity.
`,[
["A bar magnet of moment 0.32 J/T is placed in a uniform 0.15 T field. Find the torque when it is at 30° to the field, and the energy in its stable and unstable positions.","τ = mB sin θ = 0.32 × 0.15 × 0.5 = 0.024 N m. Energy U = −mB cos θ. Stable (θ = 0°): U = −0.048 J. Unstable (θ = 180°): U = +0.048 J."],
["What does Gauss's law for magnetism tell us?","The total magnetic flux through any closed surface is zero. Every field line that enters the surface also leaves it. This means magnetic poles always come in N–S pairs; isolated monopoles do not exist. If you break a magnet, each piece still has both poles."],
["Distinguish between diamagnetic, paramagnetic and ferromagnetic substances.","Diamagnetic: small negative susceptibility, weakly repelled, field lines pushed out (e.g. bismuth, copper). Paramagnetic: small positive susceptibility, weakly attracted, depends on temperature as χ ∝ 1/T (e.g. aluminium). Ferromagnetic: huge positive susceptibility, strongly attracted, made of domains that line up, lose this above the Curie temperature (e.g. iron)."],
["Why does a paramagnetic sample show greater magnetisation when cooled?","Its atoms have permanent magnetic moments. A field tries to line them up while thermal motion jumbles them. At lower temperature there is less jumbling, so more moments stay aligned and magnetisation increases (Curie's law: χ = C/T)."],
["A solenoid of 800 turns with area 2.5 × 10⁻⁴ m² carries 3 A. What is its magnetic moment?","m = NIA = 800 × 3 × 2.5 × 10⁻⁴ = 0.6 A m² (or J/T). It acts like a bar magnet with this moment."],
["Why are diamagnetic materials repelled by a magnet?","When placed in a field, the electron orbits in each atom adjust (like induced currents) to make a tiny moment opposite to the applied field (Lenz-like behaviour). This induced moment is pushed from strong to weak field regions, so the material moves away from the magnet."],
["What are the angle of dip and angle of declination?","Declination: the angle between geographic north (true meridian) and the direction a compass needle points (magnetic meridian), at a place. Dip (inclination): the angle the Earth's total magnetic field makes with the horizontal. Dip is 0° at the magnetic equator and 90° at the magnetic poles.","old"],
["What is hysteresis? Which properties make a material good for a permanent magnet?","When a ferromagnet is magnetised and demagnetised, B lags behind H and traces a loop (hysteresis). For a permanent magnet we want high retentivity (keeps magnetism) and high coercivity (hard to demagnetise), like steel or alnico. Electromagnet and transformer cores need low coercivity and a thin loop (soft iron).","old"],
]);

NC("phy",5,null,`
## Magnetic flux
- φ = B·A = BA cos θ. Unit weber (Wb).
## Faraday's law
- Induced EMF ε = −dφ/dt (for N turns, −N dφ/dt). EMF appears whenever flux changes: by changing B, A or the angle.
## Lenz's law
- The induced current flows so as to oppose the change that causes it (this is energy conservation; the minus sign).
## Motional EMF
- Rod of length l moving at v perpendicular to B: ε = Blv.
- Rotating rod (about one end, angular speed ω): ε = ½Bωl².
## Eddy currents
- Swirling currents induced in solid metal by changing flux. Cause heating and damping. Reduced by laminating cores.
- Uses: magnetic braking in trains, electromagnetic damping in meters, induction furnace.
## Inductance
- Self-inductance: φ = LI, ε = −L dI/dt. Solenoid: L = μ₀n²Al.
- Mutual inductance: φ₂ = MI₁, ε₂ = −M dI₁/dt.
- Energy stored in an inductor: U = ½LI².
## AC generator
- Coil rotating in a field: ε = NBAω sin ωt, peak NBAω.
`,[
["A square loop of side 10 cm has its field changed from 0 to 0.5 T in 0.1 s, perpendicular to the loop. Find the induced EMF.","Change of flux = ΔB × A = 0.5 × 0.01 = 5 × 10⁻³ Wb. ε = Δφ/Δt = 5 × 10⁻³/0.1 = 0.05 V."],
["State Lenz's law and show that it follows from conservation of energy.","Lenz's law: the induced current opposes the change in flux producing it. If it helped the change instead, a small push on a magnet would increase the current, which would pull the magnet faster, increasing the current further, creating energy from nothing. Since that's impossible, the induced current must oppose; we do work against it, and that work becomes electrical energy."],
["A 1.0 m rod moves at 5 m/s perpendicular to a 0.3 T field. Find the EMF between its ends.","ε = Blv = 0.3 × 1.0 × 5 = 1.5 V."],
["What are eddy currents? How are they reduced in a transformer core?","They are loops of current induced inside a solid piece of metal when the flux through it changes. They waste energy as heat. In a transformer the core is made of thin insulated sheets (laminations) so the loops can't grow large, cutting the losses."],
["Derive the energy stored in an inductor.","When the current is i and rising, the back EMF is L di/dt, so the source does work at rate P = L i di/dt. Total work W = ∫₀^I L i di = ½LI². This is stored in the magnetic field of the inductor."],
["Give two uses of eddy currents.","1) Electromagnetic braking: in some trains, magnets near the rails induce eddy currents that oppose motion. 2) Induction furnace: high-frequency AC induces large eddy currents in metal, melting it. Also damping in galvanometers and induction cookers."],
["A coil has self-inductance 0.5 H. The current falls from 4 A to 0 in 0.02 s. Find the induced EMF.","ε = L ΔI/Δt = 0.5 × 4/0.02 = 100 V. The EMF tries to keep the current flowing (opposes the decrease)."],
["Explain how an AC generator produces EMF.","A coil of N turns and area A rotates with angular speed ω in a uniform field B. Flux through it is φ = NBA cos ωt. By Faraday's law ε = −dφ/dt = NBAω sin ωt. So the EMF changes sinusoidally, with peak NBAω. Slip rings and brushes take the current out."],
]);

NC("phy",6,null,`
## AC basics
- v = V₀ sin ωt. RMS value V = V₀/√2 (same heating as DC of that value). Mains: 220 V rms, 50 Hz.
## Single elements
- Resistor: current in phase with voltage.
- Inductor: reactance X_L = ωL; current lags voltage by 90°.
- Capacitor: reactance X_C = 1/ωC; current leads voltage by 90°.
## LCR series circuit
- Impedance Z = √(R² + (X_L − X_C)²). Phase: tan φ = (X_L − X_C)/R.
- Resonance when X_L = X_C: ω₀ = 1/√(LC), Z = R (minimum), current maximum.
- Quality factor Q = ω₀L/R: sharper resonance for higher Q. Used in radio tuning.
## Power
- Average power P = V I cos φ. Power factor cos φ = R/Z.
- Pure L or C: cos φ = 0, no average power (wattless current).
## Transformer
- Works on mutual induction, AC only. V_s/V_p = N_s/N_p = I_p/I_s (ideal).
- Step-up increases voltage, decreases current. Losses: copper (I²R), eddy currents, hysteresis, flux leakage.
- Power is sent at high voltage to cut I²R losses in the lines.
`,[
["A 220 V AC supply is connected to a 100 Ω resistor. Find the rms and peak currents.","I_rms = V_rms/R = 220/100 = 2.2 A. Peak I₀ = √2 × 2.2 ≈ 3.1 A."],
["Why does the current in a pure inductor lag the voltage by 90°?","The inductor's back EMF must equal the applied voltage: L di/dt = V₀ sin ωt. Integrating, i = −(V₀/ωL) cos ωt = (V₀/ωL) sin(ωt − π/2). So the current reaches its peak a quarter-cycle after the voltage."],
["An LCR circuit has L = 5 H, C = 80 μF, R = 40 Ω. Find the resonant angular frequency and the current amplitude at resonance from a 230 V (rms) source.","ω₀ = 1/√(LC) = 1/√(5 × 80 × 10⁻⁶) = 1/√(4 × 10⁻⁴) = 50 rad/s. At resonance Z = R = 40 Ω, so I_rms = 230/40 = 5.75 A, peak = 5.75√2 ≈ 8.1 A."],
["What is wattless current?","In a purely inductive or purely capacitive circuit the phase difference is 90°, so the power factor cos φ = 0 and the average power is zero, even though current flows. This current is called wattless current: energy goes into the field and comes back every cycle."],
["Why is electric power transmitted at high voltage?","For the same power P = VI, a higher voltage means a smaller current. The heat lost in the lines is I²R, so cutting the current greatly reduces the loss. Step-up transformers raise the voltage at the power station; step-down transformers lower it near homes."],
["List the energy losses in a real transformer and how each is reduced.","1) Copper loss (I²R heating of windings): use thick copper wire. 2) Eddy current loss: laminated core. 3) Hysteresis loss: soft iron core with a thin hysteresis loop. 4) Flux leakage: wind primary and secondary over each other on a well-designed core."],
["A step-down transformer converts 2200 V to 220 V. The primary has 3000 turns. How many turns does the secondary have? If the output is 4.4 kW, find the input current (ideal).","N_s = N_p V_s/V_p = 3000 × 220/2200 = 300 turns. Ideal transformer: input power = 4400 W, so I_p = 4400/2200 = 2 A."],
["Define the quality factor of a series resonant circuit and state its significance.","Q = ω₀L/R = 1/(ω₀CR). It measures how sharp the resonance is: a high Q gives a narrow, tall peak in current versus frequency. Radio receivers need high Q so they pick one station clearly and reject nearby frequencies."],
]);

NC("phy",7,null,`
## Displacement current
- Maxwell: a changing electric field also creates a magnetic field. Displacement current I_d = ε₀ dφ_E/dt.
- Ampère–Maxwell law: ∮B·dl = μ₀(I + I_d). Explains the field between capacitor plates while charging.
## Electromagnetic waves
- Made of oscillating E and B fields, perpendicular to each other and to the direction of travel (transverse).
- Produced by accelerating charges. Do not need a medium.
- Speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s. E₀/B₀ = c.
- Carry energy and momentum; they exert radiation pressure.
## The spectrum (long to short wavelength)
- Radio: communication, broadcasting.
- Microwaves: radar, microwave ovens, satellite links.
- Infrared: heat, remote controls, night vision, physiotherapy.
- Visible (400–700 nm): sight.
- Ultraviolet: sterilisation, absorbed by ozone; too much harms skin.
- X-rays: medical imaging, studying crystals.
- Gamma rays: nuclear reactions, cancer treatment.
`,[
["What is displacement current? Why was it needed?","Between the plates of a charging capacitor there is no conduction current, yet a magnetic field exists there. Maxwell explained that the changing electric field acts like a current, I_d = ε₀ dφ_E/dt. Adding it to Ampère's law made the law consistent everywhere and predicted electromagnetic waves."],
["A capacitor of capacitance C is charged by current I. Show that the displacement current between the plates equals I.","Field between plates E = q/(ε₀A), so flux φ_E = EA = q/ε₀. Then I_d = ε₀ dφ_E/dt = ε₀ × (1/ε₀) dq/dt = dq/dt = I. So the displacement current inside equals the conduction current in the wires, keeping current continuous."],
["List the properties of electromagnetic waves.","1) E and B oscillate in phase, perpendicular to each other and to the direction of travel (transverse). 2) Travel through vacuum at c = 3 × 10⁸ m/s. 3) E₀ = cB₀. 4) Carry energy and momentum. 5) Are produced by accelerating charges. 6) Need no medium."],
["Name the part of the spectrum used for: (a) killing germs in water, (b) radar, (c) detecting fractured bones, (d) TV remote, (e) treating cancer.","(a) Ultraviolet. (b) Microwaves. (c) X-rays. (d) Infrared. (e) Gamma rays."],
["Why is the ozone layer important to us?","It absorbs most of the Sun's harmful ultraviolet radiation. Too much UV causes sunburn, skin cancer and eye damage. Without the ozone layer, life on land would be at serious risk."],
["Why are infrared waves called heat waves?","Water molecules in most materials readily absorb infrared. This increases their thermal motion, so the material heats up. That is why we feel warmth from the Sun or a heater mainly through infrared."],
["The peak electric field of a wave is 510 V/m. Find the peak magnetic field and write its frequency if λ = 5 mm.","B₀ = E₀/c = 510/(3 × 10⁸) = 1.7 × 10⁻⁶ T. f = c/λ = 3 × 10⁸/0.005 = 6 × 10¹⁰ Hz (microwave region)."],
]);

NC("phy",8,null,`
## Reflection at mirrors
- Mirror formula 1/v + 1/u = 1/f, f = R/2. Magnification m = −v/u. (New Cartesian sign convention.)
## Refraction
- Snell's law: n₁ sin i = n₂ sin r. n = c/v.
- Real and apparent depth: n = real depth/apparent depth.
- Total internal reflection: light going from denser to rarer medium at angle above the critical angle C, sin C = 1/n. Uses: optical fibres, prisms, mirage, sparkle of diamonds.
## Spherical surfaces and lenses
- Single surface: n₂/v − n₁/u = (n₂ − n₁)/R.
- Lens maker's formula: 1/f = (n − 1)(1/R₁ − 1/R₂).
- Lens formula: 1/v − 1/u = 1/f. m = v/u. Power P = 1/f (in m), unit dioptre.
- Lenses in contact: 1/f = 1/f₁ + 1/f₂; P = P₁ + P₂.
## Prism
- A + δ = i + e; r₁ + r₂ = A. At minimum deviation: n = sin((A + δm)/2)/sin(A/2).
- Thin prism: δ = (n − 1)A.
## Optical instruments
- Simple microscope: m = 1 + D/f (image at D = 25 cm).
- Compound microscope: m = (L/f₀)(D/fₑ) approximately.
- Astronomical telescope: m = f₀/fₑ (normal adjustment); length f₀ + fₑ.
- Reflecting telescopes avoid chromatic aberration and can be made bigger.
`,[
["An object is 12 cm in front of a concave mirror of radius 30 cm. Find the image position and nature.","f = −15 cm, u = −12 cm. 1/v = 1/f − 1/u = −1/15 + 1/12 = (−4 + 5)/60 = 1/60 ⇒ v = +60 cm. The image is 60 cm behind the mirror: virtual, erect, magnified, with m = −v/u = 5."],
["A tank is filled with water (n = 1.33) to 12.5 cm. A needle at the bottom appears raised. By how much?","Apparent depth = real depth/n = 12.5/1.33 ≈ 9.4 cm. The needle appears raised by 12.5 − 9.4 = 3.1 cm."],
["What is total internal reflection? State its two conditions and one use.","When light goes from a denser to a rarer medium and the angle of incidence is more than the critical angle, all of it reflects back into the denser medium. Conditions: (1) light travels from denser to rarer, (2) angle of incidence > critical angle (sin C = 1/n). Use: optical fibres carry light over long distances by repeated total internal reflection."],
["Derive the lens maker's formula.","Treat the lens as two refracting surfaces. First surface: n/v₁ − 1/u = (n − 1)/R₁. The image of the first is the object for the second: 1/v − n/v₁ = (1 − n)/R₂. Adding: 1/v − 1/u = (n − 1)(1/R₁ − 1/R₂). For an object at infinity v = f, giving 1/f = (n − 1)(1/R₁ − 1/R₂)."],
["Two lenses of power +10 D and −5 D are in contact. Find the focal length and nature of the combination.","P = 10 − 5 = +5 D. f = 1/P = 0.2 m = 20 cm. It acts as a converging (convex) lens."],
["A prism of angle 60° gives minimum deviation 30°. Find its refractive index.","n = sin((A + δm)/2)/sin(A/2) = sin 45°/sin 30° = 0.707/0.5 ≈ 1.41."],
["A compound microscope has an objective of focal length 2 cm and eyepiece 5 cm, tube length 20 cm. Find the magnification with the final image at 25 cm (approximate formula).","m ≈ (L/f₀)(1 + D/fₑ) = (20/2)(1 + 25/5) = 10 × 6 = 60. (Using the simpler (L/f₀)(D/fₑ) gives 50.)"],
["Why are reflecting telescopes preferred over refracting telescopes for large instruments?","A mirror has no chromatic aberration (all colours reflect alike) and a paraboloid mirror has no spherical aberration. A large mirror is lighter and can be supported from behind, while a large lens is heavy, sags and is hard to make without flaws. So large telescopes use mirrors."],
]);

NC("phy",9,null,`
## Wavefronts and Huygens' principle
- A wavefront joins points vibrating in the same phase. Rays are perpendicular to wavefronts.
- Huygens: every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the forward envelope.
- Used to prove the laws of reflection and refraction (n₁ sin i = n₂ sin r; light slows down in a denser medium).
## Interference
- Needs two coherent sources (constant phase difference), e.g. Young's double slit.
- Bright fringe: path difference = nλ. Dark: (n + ½)λ.
- Fringe width β = λD/d. Intensity I = 4I₀ cos²(φ/2).
## Diffraction (single slit)
- Light bends around edges. Central maximum is brightest and twice as wide as the others.
- Minima at a sin θ = nλ. Angular width of central max = 2λ/a.
## Old book only: polarisation
- Light is transverse, so it can be polarised (vibrations in one plane) using a Polaroid.
- Malus's law: I = I₀ cos²θ. Unpolarised light through one Polaroid → I₀/2.
- Brewster's law: tan i_B = n; reflected light is fully polarised and reflected + refracted rays are at 90°.
`,[
["Use Huygens' principle to show the law of refraction.","A plane wavefront AB hits the surface at A. In the time t that the wavelet from B travels v₁t to reach C on the surface, the wavelet from A travels v₂t inside the second medium. Drawing the tangent from C to that wavelet gives the refracted wavefront CE. From the triangles: sin i = v₁t/AC and sin r = v₂t/AC, so sin i/sin r = v₁/v₂ = n₂/n₁."],
["In Young's experiment the slits are 0.28 mm apart and the screen is 1.4 m away. The distance between the central and the 4th bright fringe is 1.2 cm. Find λ.","4th bright fringe: y = 4λD/d. λ = yd/(4D) = (1.2 × 10⁻² × 0.28 × 10⁻³)/(4 × 1.4) = 3.36 × 10⁻⁶/5.6 = 6 × 10⁻⁷ m = 600 nm."],
["Why can't two independent bulbs produce an interference pattern?","Light from a bulb is emitted in short random bursts by different atoms. The phase difference between two separate bulbs changes millions of times a second, so bright and dark fringes shift too fast to see; we just see uniform brightness. Interference needs coherent sources with a fixed phase difference."],
["How does the fringe width change if (a) the screen is moved away, (b) the slits are brought closer, (c) the experiment is done in water?","β = λD/d. (a) D increases, so β increases. (b) d decreases, so β increases. (c) In water λ becomes λ/n, so β decreases by factor n (1.33)."],
["Give two differences between interference and diffraction patterns.","1) Interference fringes (double slit) are all of nearly equal width and brightness; in diffraction the central maximum is twice as wide and much brighter than the others, which fade quickly. 2) Interference comes from two separate coherent sources; diffraction comes from secondary wavelets from different parts of the same wavefront."],
["Unpolarised light of intensity I₀ passes through two Polaroids whose axes are at 60°. Find the final intensity.","After the first Polaroid: I₀/2. After the second, by Malus's law: (I₀/2) cos² 60° = (I₀/2)(1/4) = I₀/8.","old"],
["What is Brewster's angle? Find it for glass of n = 1.5.","When light hits a surface at Brewster's angle, the reflected light is completely plane-polarised, and the reflected and refracted rays are at 90°. tan i_B = n = 1.5 ⇒ i_B ≈ 56.3°.","old"],
["What happens to the central maximum in single-slit diffraction if the slit is made narrower?","Its angular width 2λ/a increases, so the central maximum spreads out more (and becomes dimmer, since less light passes)."],
]);

NC("phy",10,null,`
## Electron emission
- Electrons leave a metal only if given at least the work function φ₀: by heat (thermionic), strong field (field emission), or light (photoelectric).
## Photoelectric effect: experimental facts
- There is a threshold frequency ν₀; below it no electrons come out, however bright the light.
- Above ν₀, maximum KE rises with frequency, not with intensity.
- Photocurrent (number of electrons) rises with intensity.
- Emission is instant (no time lag).
- Stopping potential V₀: eV₀ = KE(max).
## Einstein's equation
- Light comes as photons of energy hν. Photon energy E = hν = hc/λ (= 1240/λ(nm) eV).
- hν = φ₀ + KE(max); φ₀ = hν₀. Graph of V₀ against ν: straight line, slope h/e.
- Wave theory fails to explain threshold, instant emission and KE independent of intensity.
## Photon properties
- Energy hν, momentum p = h/λ, zero rest mass, speed c.
## Matter waves
- de Broglie: λ = h/p = h/mv. For electron accelerated through V: λ = 1.227/√V nm.
- Confirmed by the Davisson–Germer experiment (electron diffraction).
`,[
["Write Einstein's photoelectric equation and explain how it accounts for the threshold frequency.","hν = φ₀ + ½mv²(max). A photon gives all its energy hν to one electron. The electron uses φ₀ to escape and the rest becomes KE. If hν < φ₀ (ν < ν₀ = φ₀/h), no electron can escape, no matter how many photons arrive. So there is a threshold frequency."],
["Why does the maximum kinetic energy of photoelectrons not depend on the intensity of light?","Higher intensity means more photons per second, not more energetic photons. Each electron still absorbs one photon of energy hν, so KE(max) = hν − φ₀ stays the same. More photons only mean more electrons, i.e. more current."],
["Light of frequency 7.21 × 10¹⁴ Hz falls on a metal with threshold frequency 5.6 × 10¹⁴ Hz. Find the maximum speed of the electrons.","KE = h(ν − ν₀) = 6.63 × 10⁻³⁴ × 1.61 × 10¹⁴ = 1.07 × 10⁻¹⁹ J. v = √(2KE/m) = √(2 × 1.07 × 10⁻¹⁹/9.1 × 10⁻³¹) ≈ 4.8 × 10⁵ m/s."],
["The work function of caesium is 2.14 eV. Find (a) its threshold frequency, (b) the stopping potential for light of 6 × 10¹⁴ Hz.","(a) ν₀ = φ₀/h = 2.14 × 1.6 × 10⁻¹⁹/6.63 × 10⁻³⁴ ≈ 5.16 × 10¹⁴ Hz. (b) hν = 6.63 × 10⁻³⁴ × 6 × 10¹⁴ = 3.98 × 10⁻¹⁹ J = 2.49 eV. KE = 2.49 − 2.14 = 0.35 eV, so V₀ = 0.35 V."],
["What is the slope of the stopping potential versus frequency graph? What is its intercept?","From eV₀ = hν − φ₀: V₀ = (h/e)ν − φ₀/e. Slope = h/e, the same for every metal. The intercept on the frequency axis is the threshold frequency ν₀; on the V axis it is −φ₀/e."],
["Find the de Broglie wavelength of an electron accelerated through 100 V.","λ = 1.227/√V nm = 1.227/10 = 0.1227 nm. This is similar to X-ray wavelengths and atomic spacings in crystals, which is why electrons diffract from crystals."],
["Why don't we observe the wave nature of a moving cricket ball?","λ = h/mv. For a 0.15 kg ball at 30 m/s, λ = 6.63 × 10⁻³⁴/4.5 ≈ 1.5 × 10⁻³⁴ m, far smaller than anything we can measure. Wave effects only show when λ is comparable to the size of the obstacle, which happens for tiny particles like electrons."],
["An electron and a proton have the same kinetic energy. Which has the shorter de Broglie wavelength?","λ = h/√(2mK). Same K, so λ ∝ 1/√m. The proton is about 1836 times heavier, so it has the shorter wavelength."],
]);

NC("phy",11,null,`
## Rutherford's model
- Alpha particles fired at thin gold foil: most passed straight, a few deflected a lot, about 1 in 8000 bounced back.
- Conclusion: positive charge and nearly all mass in a tiny nucleus; mostly empty space.
- Distance of closest approach: d = 2kZe²/K.
- Problem: an orbiting electron should radiate, spiral in and collapse; and the spectrum would be continuous.
## Bohr's model (hydrogen)
- Electrons move in certain stable orbits without radiating.
- Angular momentum is quantised: mvr = nh/2π.
- Photon emitted on jumping between orbits: hν = Eᵢ − E_f.
- rₙ = 0.529n² Å; vₙ ∝ 1/n; Eₙ = −13.6/n² eV.
- KE = 13.6/n², PE = −27.2/n², total = −13.6/n² eV.
## Spectral series
- Lyman (to n = 1, UV), Balmer (to n = 2, visible), Paschen (3), Brackett (4), Pfund (5) (infrared).
- 1/λ = R(1/n₁² − 1/n₂²), R = 1.097 × 10⁷ m⁻¹.
- Number of lines from level n: n(n − 1)/2.
## de Broglie and Bohr
- Stable orbit fits a whole number of electron waves: 2πr = nλ, which gives Bohr's condition.
`,[
["What did Rutherford conclude from his alpha-scattering experiment?","Most alpha particles passed straight through, so the atom is mostly empty space. A few were deflected through large angles and some bounced back, so there is a tiny region with concentrated positive charge and almost all the mass: the nucleus, about 10⁻¹⁵ m across compared with 10⁻¹⁰ m for the atom."],
["State Bohr's postulates.","1) Electrons revolve in certain stable orbits without radiating energy. 2) Only orbits where angular momentum mvr = nh/2π are allowed (n = 1, 2, 3…). 3) Energy is emitted or absorbed only when an electron jumps between orbits, as a photon with hν = E₂ − E₁."],
["The ground state energy of hydrogen is −13.6 eV. What are the kinetic and potential energies of the electron in this state?","KE = −E = 13.6 eV. PE = 2E = −27.2 eV. (In Bohr's model KE = −E and PE = −2KE.)"],
["Find the wavelength of the first line of the Balmer series (n = 3 → 2).","ΔE = 13.6(1/4 − 1/9) = 13.6 × 5/36 = 1.89 eV. λ = 1240/1.89 ≈ 656 nm (red line, Hα)."],
["Why does Bohr's model work only for hydrogen-like atoms?","It treats one electron moving around a nucleus. In atoms with more electrons, the electrons also repel each other, and the model cannot handle this. It also cannot explain relative line intensities or the fine structure of lines."],
["How did de Broglie explain Bohr's quantisation condition?","He treated the electron as a standing wave around the orbit. For a stable wave, the circumference must hold a whole number of wavelengths: 2πr = nλ. With λ = h/mv, this gives mvr = nh/2π, exactly Bohr's condition."],
["A hydrogen atom in its ground state absorbs 12.75 eV. To which level does it rise? How many spectral lines can it emit on returning?","E = −13.6 + 12.75 = −0.85 eV = −13.6/n² ⇒ n² = 16 ⇒ n = 4. Number of possible lines = 4 × 3/2 = 6."],
["Why is the classical (Rutherford) model of the atom unstable?","An electron going round the nucleus is accelerating, and classical physics says an accelerating charge radiates energy. It would lose energy, spiral into the nucleus in about 10⁻⁸ s, and emit a continuous spectrum. Real atoms are stable and give line spectra, so the model fails."],
]);

NC("phy",12,null,`
## The nucleus
- Made of protons (Z) and neutrons (N); mass number A = Z + N.
- Isotopes: same Z, different A. Isobars: same A. Isotones: same N.
- Radius R = R₀A^(1/3), R₀ = 1.2 fm. Density is the same for all nuclei (about 2.3 × 10¹⁷ kg/m³).
- Atomic mass unit 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV.
## Mass defect and binding energy
- Mass of nucleus < mass of its separate protons + neutrons. Δm = [Zmₚ + Nmₙ] − M.
- Binding energy Eb = Δm c² (Δm in u × 931.5 MeV).
- BE per nucleon curve: peaks near A = 56 (iron, ~8.8 MeV), lower for light and very heavy nuclei.
## Nuclear force
- Very strong, short-range (a few fm), attractive (repulsive at very short distance), charge-independent.
## Fission and fusion
- Fission: heavy nucleus splits (e.g. U-235 + n) → two medium nuclei + neutrons + about 200 MeV. Chain reaction in reactors.
- Fusion: light nuclei join (e.g. hydrogen → helium), needs very high temperature. Powers the Sun.
- Both release energy because products have higher BE per nucleon.
`,[
["What is mass defect? How is it related to binding energy?","The mass of a nucleus is less than the total mass of its protons and neutrons taken separately. This difference Δm is the mass defect. It has been converted into energy that binds the nucleus: Eb = Δm c². To pull the nucleus apart you must supply this energy."],
["Show that nuclear density is independent of mass number.","Mass ≈ A × m (m = mass of a nucleon). Volume = (4/3)πR³ = (4/3)πR₀³A. Density = Am/((4/3)πR₀³A) = 3m/(4πR₀³). A cancels, so all nuclei have about the same density, about 2.3 × 10¹⁷ kg/m³."],
["Find the binding energy of ⁵⁶Fe given its nuclear mass 55.9349 u, mₚ = 1.00783 u, mₙ = 1.00867 u.","Z = 26, N = 30. Mass of parts = 26 × 1.00783 + 30 × 1.00867 = 26.2036 + 30.2601 = 56.4637 u. Δm = 56.4637 − 55.9349 = 0.5288 u. Eb = 0.5288 × 931.5 ≈ 492.6 MeV, i.e. 8.8 MeV per nucleon."],
["Explain with the BE per nucleon curve why both fission and fusion release energy.","BE per nucleon is highest near A = 56. When a heavy nucleus (A ≈ 235, ~7.6 MeV/nucleon) splits into two middle nuclei (~8.5 MeV/nucleon), the products are more tightly bound, so energy is released. When light nuclei fuse into heavier ones, BE per nucleon also rises, again releasing energy."],
["State the properties of the nuclear force.","1) Strongest force in nature (much stronger than electric repulsion between protons). 2) Very short range, only a few femtometres. 3) Attractive, but becomes repulsive below about 0.8 fm, keeping nucleons apart. 4) Same between p–p, n–n and n–p (charge independent)."],
["Why is very high temperature needed for nuclear fusion?","Both nuclei are positively charged and repel strongly. They must come within a few fm for the nuclear force to act. Only at millions of kelvin do they move fast enough to overcome this repulsion, which is why fusion happens in the core of the Sun."],
["How much energy is released when 1 g of U-235 undergoes fission, if each fission gives 200 MeV?","Number of nuclei = (1/235) × 6.02 × 10²³ ≈ 2.56 × 10²¹. Energy = 2.56 × 10²¹ × 200 MeV = 5.1 × 10²³ MeV = 5.1 × 10²³ × 1.6 × 10⁻¹³ J ≈ 8.2 × 10¹⁰ J."],
]);

NC("phy",13,null,`
## Energy bands
- Valence band (filled), conduction band (empty at 0 K), separated by the band gap Eg.
- Conductors: bands overlap. Insulators: big gap (> 3 eV). Semiconductors: small gap (Si 1.1 eV, Ge 0.7 eV).
## Intrinsic and extrinsic
- Intrinsic (pure): electrons = holes, nₑ = nₕ = nᵢ.
- n-type: doped with pentavalent (P, As, Sb); electrons are majority carriers.
- p-type: doped with trivalent (B, Al, In); holes are majority carriers.
- Always nₑnₕ = nᵢ². Doped crystals are still electrically neutral.
## p–n junction
- Diffusion of carriers across the junction leaves a depletion layer with immobile ions and a barrier potential.
- Forward bias (p to +): barrier lowers, depletion layer narrows, large current (after about 0.7 V for Si).
- Reverse bias: barrier rises, layer widens, tiny current until breakdown.
- Dynamic resistance r = ΔV/ΔI.
## Rectifiers
- Half-wave: one diode, output for half the cycle, ripple frequency = input frequency.
- Full-wave: two diodes (centre-tap), both halves used, ripple frequency = 2 × input.
- A capacitor filter smooths the output.
## Old book only
- Zener diode (voltage regulator), photodiode, LED, solar cell, transistors, logic gates.
`,[
["Distinguish between conductors, insulators and semiconductors on the basis of energy bands.","Conductors: valence and conduction bands overlap, so electrons move freely. Insulators: band gap is large (more than about 3 eV), so electrons cannot reach the conduction band at room temperature. Semiconductors: small gap (about 1 eV), so some electrons jump across at room temperature and conduction increases with temperature."],
["What are n-type and p-type semiconductors? How are they made?","n-type: add a pentavalent impurity (like phosphorus) to silicon. Four of its five electrons bond; the fifth is free, so electrons are majority carriers. p-type: add a trivalent impurity (like boron); one bond is missing an electron, creating a hole, so holes are majority carriers."],
["Explain the formation of the depletion layer and barrier potential in a p–n junction.","Electrons diffuse from n to p and holes from p to n, where they recombine. This leaves immobile positive donor ions on the n side and negative acceptor ions on the p side near the junction: a region with no free carriers (depletion layer). These ions create an electric field from n to p, i.e. a potential barrier that stops further diffusion."],
["How does the width of the depletion layer change in forward and reverse bias?","Forward bias: the applied voltage opposes the barrier, carriers are pushed towards the junction, so the depletion layer becomes narrower and current flows easily. Reverse bias: the applied voltage adds to the barrier, carriers are pulled away, so the layer becomes wider and almost no current flows."],
["Draw and explain a full-wave rectifier circuit.","A centre-tap transformer feeds two diodes D₁ and D₂ to a common load. In the first half-cycle the top end is positive, D₁ conducts and current goes through the load. In the next half, the bottom end is positive, D₂ conducts and current goes through the load in the same direction. So both halves give output in one direction; output frequency is twice the input."],
["In pure silicon nᵢ = 1.5 × 10¹⁶ m⁻³. It is doped with 4.5 × 10²² m⁻³ arsenic atoms. Find the electron and hole densities.","Arsenic is pentavalent, so nₑ ≈ 4.5 × 10²² m⁻³. nₕ = nᵢ²/nₑ = (2.25 × 10³²)/(4.5 × 10²²) = 5 × 10⁹ m⁻³. Holes are now very few: minority carriers."],
["Why is a doped semiconductor still electrically neutral?","Each impurity atom added is itself neutral. For example, a phosphorus atom brings an extra electron and an extra proton. The free electron leaves behind a positive ion, but the total charge of the crystal stays zero."],
["What is a Zener diode and how does it work as a voltage regulator?","A heavily doped diode made to work in reverse breakdown. Once the reverse voltage reaches V_Z, the voltage across it stays nearly constant over a wide range of currents. Connected in reverse, in parallel with a load and with a series resistor, it keeps the load voltage at V_Z even if the input changes: extra voltage drops across the series resistor.","old"],
]);

NC("phy",null,"Communication Systems (old book)",`
## Elements of communication
- Transmitter → channel → receiver. Noise gets added in the channel.
- Bandwidth: range of frequencies a signal (or channel) uses. Speech ≈ 2.8 kHz; music ≈ 20 kHz; video ≈ 4.2 MHz.
## Modulation
- Audio signals are too low in frequency to send directly: they would need huge antennas (length ≈ λ/4), radiate poorly, and signals would mix.
- So the message rides on a high-frequency carrier: amplitude modulation (AM), frequency modulation (FM), phase modulation.
- AM: modulation index μ = Am/Ac (kept ≤ 1). Side bands at fc ± fm.
## Propagation
- Ground wave (up to a few MHz), sky wave (3–30 MHz, reflected by the ionosphere), space wave (line of sight; TV, satellite, above 40 MHz).
- Line-of-sight range for antenna height h: d = √(2Rh).
`,[
["Why is modulation necessary?","1) Antenna size: an antenna must be about λ/4 long; audio (20 kHz) has λ = 15 km, so it would need a 3.75 km antenna. 2) Power radiated rises with frequency, so low frequencies radiate poorly. 3) If everyone sent audio directly, all signals would overlap and mix. Putting messages on separate high-frequency carriers solves all three.","old"],
["A TV tower is 75 m tall. Find the maximum distance it can cover (R = 6.4 × 10⁶ m).","d = √(2Rh) = √(2 × 6.4 × 10⁶ × 75) = √(9.6 × 10⁸) ≈ 3.1 × 10⁴ m = 31 km.","old"],
["A 10 kHz message modulates a 1 MHz carrier (AM). What frequencies are present in the modulated wave?","The carrier 1000 kHz and two side bands: 1000 + 10 = 1010 kHz and 1000 − 10 = 990 kHz.","old"],
["Why are sky waves not used for TV transmission?","TV signals are above 40 MHz. Such high frequencies pass through the ionosphere instead of being reflected back to Earth. So TV uses space waves (line of sight) and satellites.","old"],
]);
