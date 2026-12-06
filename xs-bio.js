/* Extra subjects for streams. XS(key, data). Bank rows: [chapter, type (mcq|sa2|sa3|la|case), difficulty 1-3, question, options|0, answer index|null, solution] */
window.XSUB = window.XSUB || {};
function XS(k, o) { XSUB[k] = o; }

XS("bio",{name:"Biology",total:"70 theory + 30 practical",color:"#16a34a",dark:"#4ade80",board:[70,180],
pattern:[[null,"Multiple choice and Assertion–Reason","mcq",16,1],[null,"Very short answer","sa2",5,2],[null,"Short answer","sa3",7,3],[null,"Case-based","case",2,4],[null,"Long answer","la",3,5]],
cols:["NCERT read","Diagrams","Revised"],
units:[["Reproduction",16,["Sexual Reproduction in Flowering Plants","Human Reproduction","Reproductive Health"]],
["Genetics and Evolution",20,["Principles of Inheritance and Variation","Molecular Basis of Inheritance","Evolution"]],
["Biology and Human Welfare",12,["Human Health and Disease","Microbes in Human Welfare"]],
["Biotechnology and its Applications",12,["Biotechnology: Principles and Processes","Biotechnology and its Applications"]],
["Ecology and Environment",10,["Organisms and Populations","Ecosystem","Biodiversity and Conservation"]]],
facts:[["Double fertilisation","Sperm + egg → zygote (2n); sperm + 2 polar nuclei → PEN (3n)"],["Menstrual cycle","28 days: menstrual 1–5, follicular, ovulation ~day 14 (LH surge), luteal"],["Mendel ratios","Monohybrid 3:1 (genotype 1:2:1); dihybrid 9:3:3:1; test cross 1:1"],["Chargaff","A = T, G = C; purines = pyrimidines"],["Central dogma","DNA → (transcription) mRNA → (translation) protein"],["Lac operon","Inducer lactose binds repressor → structural genes z, y, a expressed"],["Hardy–Weinberg","p² + 2pq + q² = 1; p + q = 1"],["Immunity","Innate (barriers) vs acquired; active vs passive; IgA, IgE, IgG, IgM, IgD"],["Restriction enzyme","EcoRI cuts GAATTC (palindrome), sticky ends"],["PCR","Denaturation (94 °C) → annealing → extension (Taq polymerase)"],["Population growth","Exponential dN/dt = rN; logistic dN/dt = rN(K − N)/K"],["10% law","Only ~10% energy passes to the next trophic level"],["Biodiversity hotspots","34 in world; India: Western Ghats–Sri Lanka, Indo-Burma, Himalaya"]],
tips:["Diagrams carry marks: practise labelled diagrams of the anther, embryo sac, human sperm and ovum, replication fork, and lac operon.","Genetics numericals (crosses, pedigree) are scoring: write the Punnett square neatly.","Learn examples with names: GM crops (Bt cotton), biofertilisers (Rhizobium, Azotobacter), drugs from microbes (penicillin, cyclosporin A).","Ecology case questions use data: read graphs of population growth and pyramids carefully."],
bank:[
[0,"mcq",1,"The part of the pistil that receives pollen is the:",["Style","Ovary","Stigma","Ovule"],2,"The stigma is the landing platform for pollen grains."],
[0,"mcq",1,"The endosperm in angiosperms is usually:",["Haploid","Diploid","Triploid","Tetraploid"],2,"It forms from fusion of a male gamete with two polar nuclei (triple fusion): 3n."],
[0,"mcq",2,"Which wall layer of the anther nourishes developing pollen grains?",["Epidermis","Endothecium","Middle layers","Tapetum"],3,"The tapetum, the innermost wall layer, has dense cytoplasm and nourishes the pollen."],
[0,"mcq",2,"Apomixis is:",["Seed formation without fertilisation","Fruit formation without fertilisation","Pollination by water","Fusion of two male gametes"],0,"Apomixis produces seeds asexually, without fertilisation (e.g. some grasses)."],
[0,"sa2",1,"What is double fertilisation?","In the embryo sac, one male gamete fuses with the egg (syngamy) forming the diploid zygote, and the other fuses with the two polar nuclei (triple fusion) forming the triploid primary endosperm nucleus. Two fusions take place, so it is called double fertilisation; it is unique to angiosperms."],
[0,"sa3",2,"Describe the structure of a typical (7-celled, 8-nucleate) embryo sac.","At the micropylar end: the egg apparatus (one egg cell and two synergids with filiform apparatus). At the chalazal end: three antipodal cells. In the centre: a large central cell with two polar nuclei. Total: 7 cells and 8 nuclei. It develops from the functional megaspore by three mitotic divisions (monosporic development)."],
[0,"sa3",2,"List three devices flowers have developed to prevent self-pollination.","(1) Dichogamy: pollen release and stigma receptivity are not at the same time. (2) Herkogamy: anther and stigma are placed at different positions. (3) Self-incompatibility: a genetic mechanism prevents pollen of the same plant from germinating on the stigma. (Also unisexual flowers, dioecy.)"],
[0,"la",2,"Describe the development of the male gametophyte (pollen grain) from a microspore mother cell.","Each pollen mother cell (2n) in the anther undergoes meiosis to form a tetrad of four haploid microspores. The microspores separate and develop into pollen grains. The pollen wall has a tough outer exine (sporopollenin, with germ pores) and an inner intine. The mature pollen grain contains a large vegetative cell and a small generative cell. In about 60% of angiosperms pollen is shed at this 2-celled stage; in others the generative cell divides mitotically into two male gametes before shedding (3-celled stage)."],
[1,"mcq",1,"Spermatogenesis takes place in the:",["Seminiferous tubules","Epididymis","Vas deferens","Prostate"],0,"Sperms are formed in the seminiferous tubules of the testis."],
[1,"mcq",1,"Which hormone surge triggers ovulation?",["FSH","LH","Progesterone","Oxytocin"],1,"A sharp LH surge around day 14 causes the Graafian follicle to rupture."],
[1,"mcq",2,"The cells that secrete testosterone are:",["Sertoli cells","Leydig cells","Spermatogonia","Germ cells"],1,"Leydig (interstitial) cells between the tubules secrete androgens."],
[1,"mcq",2,"Implantation of the blastocyst occurs in the:",["Fallopian tube","Ovary","Endometrium of uterus","Cervix"],2,"The blastocyst embeds in the endometrium of the uterus."],
[1,"sa2",1,"What is the role of Sertoli cells?","They provide nourishment to developing germ cells (sperms) in the seminiferous tubules."],
[1,"sa3",2,"Explain the events of the menstrual cycle.","(1) Menstrual phase (days 1–5): endometrium breaks down, bleeding. (2) Follicular phase: FSH and LH rise, follicles mature, oestrogen rebuilds the endometrium. (3) Ovulation (~day 14): LH surge releases the ovum. (4) Luteal phase: corpus luteum secretes progesterone, keeping the endometrium ready for implantation. Without fertilisation the corpus luteum degenerates, progesterone falls, and menstruation begins again."],
[1,"la",3,"Draw a labelled diagram of a human sperm and explain the role of each part. Compare spermatogenesis and oogenesis.","Sperm: head (nucleus + acrosome with enzymes to penetrate the ovum), neck, middle piece (mitochondria for energy), tail (movement). Spermatogenesis: begins at puberty, continuous, in testes, one spermatocyte gives 4 sperms. Oogenesis: begins before birth, stops at menopause, cyclic, one oocyte gives 1 ovum + polar bodies, meiosis completed only after sperm entry."],
[2,"mcq",1,"Which of these is a barrier method of contraception?",["Copper-T","Condom","Oral pills","Vasectomy"],1,"Condoms physically stop sperm from meeting the ovum."],
[2,"mcq",2,"Amniocentesis is banned for:",["Detecting genetic disorders","Sex determination","Checking fetal growth","Blood test"],1,"It is misused for foetal sex determination, leading to female foeticide, so it's banned for that purpose."],
[2,"sa2",1,"What is IVF–ET?","In vitro fertilisation–embryo transfer: ova and sperms are fused in the laboratory, and the resulting embryo is transferred into the uterus or fallopian tube (test-tube baby)."],
[2,"sa3",2,"State three features of an ideal contraceptive.","It should be user-friendly and easily available, effective and reversible, with no or least side effects, and should not interfere with sexual drive or the sexual act."],
[3,"mcq",1,"In a monohybrid cross, the F₂ phenotypic ratio is:",["1:1","3:1","9:3:3:1","1:2:1"],1,"Tall × dwarf gives 3 tall : 1 dwarf in F₂."],
[3,"mcq",2,"ABO blood group shows:",["Incomplete dominance","Codominance and multiple alleles","Polygenic inheritance","Pleiotropy"],1,"Iᴬ and Iᴮ are codominant; three alleles (Iᴬ, Iᴮ, i) are involved."],
[3,"mcq",2,"Sickle-cell anaemia is caused by substitution of:",["Glutamic acid by valine","Valine by glutamic acid","Lysine by valine","Glycine by alanine"],0,"At the 6th position of the β-globin chain, GAG → GUG changes glutamic acid to valine."],
[3,"sa2",2,"What is a test cross? Why is it done?","Crossing an individual showing the dominant phenotype with a homozygous recessive parent. It tells whether the dominant individual is homozygous (all offspring dominant) or heterozygous (1:1 ratio)."],
[3,"sa3",2,"Explain incomplete dominance with an example.","In snapdragon (Antirrhinum), red (RR) × white (rr) gives pink (Rr) F₁, because neither allele fully dominates. F₂ ratio is 1 red : 2 pink : 1 white, the same for phenotype and genotype."],
[3,"case",2,"Case: In a family, both parents are normal but their son is colour-blind. (i) Write the genotypes of the parents. (ii) Can their daughter be colour-blind? (iii) What type of inheritance is this?","(i) Father XY (normal), mother XᶜX (carrier). (ii) No — daughters get the father's normal X, so they can at most be carriers. (iii) X-linked recessive inheritance (criss-cross: mother to son)."],
[3,"la",3,"Explain Mendel's dihybrid cross and state the law of independent assortment.","Cross round yellow (RRYY) × wrinkled green (rryy). F₁: all round yellow (RrYy). F₁ selfed gives F₂ in the ratio 9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green. Law: when two pairs of traits are combined in a hybrid, the segregation of one pair is independent of the other pair during gamete formation, so 4 types of gametes form in equal proportion."],
[4,"mcq",1,"The enzyme that makes RNA from a DNA template is:",["DNA polymerase","RNA polymerase","Ligase","Helicase"],1,"RNA polymerase carries out transcription."],
[4,"mcq",2,"In the lac operon, lactose acts as the:",["Repressor","Inducer","Promoter","Operator"],1,"Lactose (allolactose) binds the repressor and inactivates it, switching the genes on."],
[4,"mcq",2,"Which experiment proved semi-conservative replication of DNA?",["Hershey–Chase","Griffith","Meselson–Stahl","Avery–MacLeod–McCarty"],2,"Meselson and Stahl used ¹⁵N and ¹⁴N in E. coli and density-gradient centrifugation."],
[4,"sa2",2,"What are the start and stop codons?","Start codon: AUG (codes methionine). Stop codons: UAA, UAG, UGA — they don't code for any amino acid."],
[4,"sa3",2,"Describe the Hershey–Chase experiment and its conclusion.","Bacteriophages were grown with radioactive ³²P (labels DNA) or ³⁵S (labels protein) and allowed to infect bacteria. After blending and centrifuging, radioactivity was found inside bacteria only with ³²P. So DNA, not protein, entered the bacteria and is the genetic material."],
[4,"case",3,"Case: A DNA strand reads 3′-TACGGATTC-5′. (i) Write the mRNA. (ii) How many amino acids will it code? (iii) Name the process.","(i) 5′-AUGCCUAAG-3′. (ii) Three codons: three amino acids (Met–Pro–Lys). (iii) Transcription makes the mRNA; translation makes the polypeptide."],
[4,"la",3,"Explain the lac operon with a diagram.","The lac operon in E. coli has a regulator gene (i) making a repressor, a promoter (p), an operator (o), and three structural genes z (β-galactosidase), y (permease), a (transacetylase). Without lactose, the repressor binds the operator and blocks RNA polymerase: genes are off. When lactose (inducer) is present, it binds the repressor, changing its shape so it can't bind the operator; RNA polymerase transcribes the genes, and enzymes to digest lactose are made. This is negative, inducible regulation."],
[5,"mcq",1,"Darwin's finches are an example of:",["Convergent evolution","Adaptive radiation","Mutation","Genetic drift"],1,"From one ancestor, finches evolved many beak types for different foods on the Galápagos."],
[5,"mcq",2,"Wings of a bird and a butterfly are:",["Homologous","Analogous","Vestigial","Atavistic"],1,"Same function, different structure and origin: analogous organs (convergent evolution)."],
[5,"sa2",2,"State the Hardy–Weinberg principle.","In a large, randomly mating population with no mutation, migration, selection or drift, allele and genotype frequencies stay constant from generation to generation: p² + 2pq + q² = 1."],
[5,"sa3",2,"What is industrial melanism? How does it support natural selection?","In England before industrialisation, light-coloured moths were more common (camouflaged on pale lichen). After soot darkened tree trunks, dark moths were better hidden from birds and became common. The environment selected the better-adapted form."],
[6,"mcq",1,"Which disease is caused by Plasmodium?",["Typhoid","Malaria","Pneumonia","Ringworm"],1,"Plasmodium, a protozoan, causes malaria; it is carried by female Anopheles mosquito."],
[6,"mcq",2,"Antibodies are produced by:",["T-lymphocytes","B-lymphocytes","Macrophages","Neutrophils"],1,"B-cells (plasma cells) secrete antibodies."],
[6,"mcq",2,"HIV mainly attacks:",["B-cells","Helper T-cells","RBCs","Platelets"],1,"HIV infects helper T-lymphocytes (and macrophages), lowering immunity."],
[6,"sa2",1,"Differentiate between active and passive immunity.","Active: the body makes its own antibodies after infection or vaccination; slow but long-lasting. Passive: ready-made antibodies are given (e.g. mother's milk colostrum, antitoxin); quick but short-lived."],
[6,"sa3",2,"What is cancer? Name three methods to detect it.","Uncontrolled division of cells that lose contact inhibition, forming tumours; malignant tumours spread (metastasis). Detection: biopsy and histopathology, radiography/CT/MRI, blood tests, and antibodies against cancer-specific antigens."],
[6,"la",3,"Describe the life cycle of Plasmodium in humans and mosquito.","Sporozoites enter human blood through the bite of an infected female Anopheles. They multiply in liver cells, then attack RBCs, multiply and burst them, releasing haemozoin (causing chill and fever every 3–4 days). Some form gametocytes. A mosquito taking blood picks them up; fertilisation and development occur in its gut, sporozoites move to salivary glands, and the cycle continues."],
[7,"mcq",1,"Lactic acid bacteria (LAB) convert milk into:",["Cheese","Curd","Butter","Paneer"],1,"LAB like Lactobacillus turn milk into curd and add vitamin B₁₂."],
[7,"mcq",2,"Cyclosporin A, used in organ transplant, is from:",["Trichoderma polysporum","Monascus purpureus","Penicillium notatum","Aspergillus niger"],0,"Cyclosporin A, an immunosuppressant, is produced by the fungus Trichoderma polysporum."],
[7,"sa2",1,"What are biofertilisers? Give two examples.","Organisms that enrich soil nutrients. Examples: Rhizobium (nitrogen fixation in legume roots), Azotobacter, Anabaena/Nostoc (cyanobacteria), mycorrhiza (phosphorus uptake)."],
[7,"sa3",2,"Explain the role of microbes in sewage treatment.","Primary treatment physically removes floating debris and settles solids. Secondary (biological) treatment: effluent is aerated so aerobic microbes form flocs that consume organic matter, lowering BOD. The sludge is sent to anaerobic digesters where bacteria produce biogas (methane, H₂S, CO₂)."],
[8,"mcq",1,"Which enzyme joins DNA fragments?",["Restriction endonuclease","DNA ligase","Polymerase","Lysozyme"],1,"DNA ligase seals the sugar–phosphate backbone."],
[8,"mcq",2,"The first restriction endonuclease isolated was:",["EcoRI","Hind II","BamHI","Taq"],1,"Hind II was the first restriction enzyme isolated."],
[8,"sa2",2,"What is a selectable marker? Give an example.","A gene that helps identify and select transformants, e.g. antibiotic-resistance genes like ampᴿ or tetᴿ in pBR322."],
[8,"sa3",2,"Describe the steps of PCR.","(1) Denaturation: heat to ~94 °C separates the DNA strands. (2) Annealing: primers bind to complementary sequences at a lower temperature. (3) Extension: Taq polymerase (heat-stable) adds nucleotides at ~72 °C. Repeating ~30 cycles amplifies DNA a billion times."],
[8,"la",3,"Explain the steps in recombinant DNA technology.","(1) Isolate DNA. (2) Cut it at specific sites with restriction enzymes. (3) Amplify the gene of interest by PCR. (4) Ligate it into a vector (plasmid) cut with the same enzyme, using DNA ligase. (5) Insert the recombinant DNA into a host (e.g. by making cells competent with CaCl₂, heat shock, or microinjection/gene gun). (6) Select transformants using markers. (7) Grow the host in bioreactors to make the product, then downstream processing (purification, formulation)."],
[9,"mcq",1,"Bt cotton is resistant to:",["Drought","Bollworm","Fungi","Weeds"],1,"Bt toxin genes (cry) from Bacillus thuringiensis kill the cotton bollworm."],
[9,"mcq",2,"The first human protein made by rDNA technology and approved for use was:",["Interferon","Insulin (Humulin)","Growth hormone","Vaccine"],1,"Eli Lilly produced human insulin (Humulin) in E. coli in 1983."],
[9,"sa2",2,"What is RNA interference? Name its use in agriculture.","Silencing a specific mRNA using complementary dsRNA. Used to make tobacco plants resistant to the nematode Meloidogyne incognita."],
[9,"sa3",3,"Explain how human insulin is produced using rDNA technology.","Insulin has chains A and B joined by disulphide bonds. In 1983 Eli Lilly prepared two DNA sequences for chains A and B, inserted them into plasmids of E. coli, and the bacteria made the two chains separately. The chains were extracted and joined by disulphide bonds to form human insulin."],
[10,"mcq",1,"The interaction where both species benefit is:",["Commensalism","Mutualism","Parasitism","Amensalism"],1,"Mutualism: e.g. lichens (fungus + alga), mycorrhiza."],
[10,"mcq",2,"Logistic growth is shown by a:",["J-shaped curve","S-shaped (sigmoid) curve","Straight line","U-shaped curve"],1,"Growth slows as the population nears carrying capacity K: sigmoid curve."],
[10,"sa3",2,"State three adaptations of desert plants.","Thick cuticle and sunken stomata reduce water loss; CAM photosynthesis (stomata open at night); leaves reduced to spines with flattened green stems (e.g. Opuntia) doing photosynthesis."],
[11,"mcq",1,"The pyramid of energy is always:",["Inverted","Upright","Spindle-shaped","Irregular"],1,"Energy decreases at each level (10% law), so the pyramid is always upright."],
[11,"mcq",2,"Primary productivity is expressed in:",["g/m²/yr","kg/m","J","kcal only"],0,"Productivity is the rate of biomass production per unit area per time: g m⁻² yr⁻¹ (or kcal m⁻² yr⁻¹)."],
[11,"sa3",2,"Explain the steps of decomposition.","Fragmentation (detritivores like earthworms break detritus), leaching (soluble nutrients sink into soil), catabolism (bacteria and fungi break it down with enzymes), humification (dark humus forms), and mineralisation (humus breaks down to release inorganic nutrients)."],
[12,"mcq",1,"Which is an example of ex-situ conservation?",["National park","Biosphere reserve","Zoological park","Sacred grove"],2,"Zoos, botanical gardens and seed banks protect species outside their habitat."],
[12,"mcq",2,"The 'Evil Quartet' refers to causes of:",["Pollution","Biodiversity loss","Global warming","Ozone depletion"],1,"Habitat loss, over-exploitation, alien species invasion and co-extinctions."],
[12,"sa3",2,"Why is biodiversity important? Give three reasons.","Narrowly utilitarian: food, medicines, timber, fibre. Broadly utilitarian: ecosystem services like oxygen (Amazon), pollination, climate regulation. Ethical: every species has a right to exist."],
[12,"case",2,"Case: The Western Ghats have many endemic amphibians. (i) What is a hotspot? (ii) Name the other Indian hotspots. (iii) Give one in-situ method of conservation.","(i) A region with very high species richness and endemism that is under threat. (ii) Indo-Burma and the Himalaya. (iii) National parks, wildlife sanctuaries, biosphere reserves or sacred groves."],
],
notes:[
`## Flower and pollen
- Stamen = anther + filament; anther is bilobed, tetrasporangiate. Wall: epidermis, endothecium, middle layers, tapetum (nourishes pollen).
- Microsporogenesis: pollen mother cell → meiosis → tetrad of microspores → pollen grains.
- Pollen wall: exine (sporopollenin, very tough) with germ pores; intine inside.
## Ovule and embryo sac
- Megaspore mother cell → meiosis → 4 megaspores; 1 functional (monosporic).
- Embryo sac: 7 cells, 8 nuclei (egg apparatus, 3 antipodals, central cell with 2 polar nuclei).
## Pollination
- Autogamy, geitonogamy, xenogamy. Agents: wind, water, insects. Outbreeding devices: dichogamy, self-incompatibility, unisexuality.
## Fertilisation and after
- Double fertilisation: syngamy (zygote, 2n) + triple fusion (PEN, 3n).
- Endosperm develops before embryo. Seeds: albuminous vs non-albuminous. Apomixis and polyembryony.`,
`## Male system
- Testes in scrotum (2–2.5 °C lower). Seminiferous tubules with spermatogonia and Sertoli cells; Leydig cells make testosterone.
- Ducts: rete testis → vasa efferentia → epididymis → vas deferens → ejaculatory duct → urethra. Glands: seminal vesicles, prostate, bulbourethral.
## Female system
- Ovaries, fallopian tubes (infundibulum, ampulla, isthmus), uterus (endometrium, myometrium, perimetrium), cervix, vagina; mammary glands.
## Gametogenesis
- Spermatogenesis: from puberty, 4 sperms per spermatocyte. Oogenesis: starts before birth, 1 ovum + polar bodies.
- Hormones: GnRH → FSH, LH. Menstrual cycle ~28 days, ovulation ~day 14.
## Fertilisation to birth
- Fertilisation in the ampulla; cleavage → morula → blastocyst → implantation in endometrium.
- Placenta: exchange and hormones (hCG, hPL, oestrogen, progesterone). Parturition by oxytocin (foetal ejection reflex). Lactation; colostrum has IgA.`,
`## Reproductive health
- Population explosion: need for family planning. Amniocentesis ban for sex determination.
## Contraception
- Natural (periodic abstinence, coitus interruptus, lactational amenorrhoea), barriers (condoms, diaphragms), IUDs (Copper-T, hormone-releasing), oral pills (Saheli), injectables, surgical (vasectomy, tubectomy). Emergency pills within 72 h.
## MTP and STIs
- MTP legal up to 24 weeks with conditions (2017 amendment rules). STIs: gonorrhoea, syphilis, genital herpes, HIV; prevention by safe practices.
## Infertility
- ART: IVF–ET (ZIFT, IUT), GIFT, ICSI, artificial insemination (IUI).`,
`## Mendel's laws
- Law of dominance, law of segregation (monohybrid 3:1), law of independent assortment (dihybrid 9:3:3:1).
- Test cross: with homozygous recessive. Incomplete dominance (snapdragon 1:2:1), codominance (ABO), multiple alleles.
## Chromosomal theory
- Sutton and Boveri; Morgan's Drosophila work: linkage and recombination.
## Sex determination
- XX–XY (humans), XX–XO (grasshopper), ZW–ZZ (birds).
## Disorders
- Mendelian: haemophilia, colour blindness (X-linked recessive), sickle-cell anaemia, phenylketonuria, thalassemia.
- Chromosomal: Down's (trisomy 21), Klinefelter's (XXY), Turner's (XO).`,
`## DNA structure
- Double helix (Watson & Crick); antiparallel strands; A=T (2 H-bonds), G≡C (3). Nucleosome: DNA wrapped around histone octamer.
## Genetic material
- Griffith (transformation), Avery–MacLeod–McCarty (DNA is the transforming principle), Hershey–Chase (DNA is genetic material).
## Replication
- Semi-conservative (Meselson–Stahl). DNA polymerase works 5′→3′; leading and lagging strand (Okazaki fragments joined by ligase).
## Transcription and code
- RNA polymerase; promoter, structural gene, terminator. In eukaryotes: splicing, capping, tailing.
- Genetic code: triplet, degenerate, universal, non-overlapping; AUG start; UAA, UAG, UGA stop.
## Translation and regulation
- tRNA adaptor, ribosome; lac operon (inducible). Human Genome Project; DNA fingerprinting (VNTRs).`,
`## Origin of life
- Big Bang; Oparin–Haldane theory; Miller's experiment made amino acids from CH₄, NH₃, H₂, water vapour with sparks.
## Evidence
- Palaeontology (fossils), homologous organs (divergent), analogous organs (convergent), industrial melanism.
## Theories
- Darwin: natural selection, branching descent. Hugo de Vries: mutation (saltation).
- Adaptive radiation: Darwin's finches, Australian marsupials.
## Hardy–Weinberg
- p² + 2pq + q² = 1; disturbed by gene flow, drift, mutation, recombination, natural selection (stabilising, directional, disruptive).
## Human evolution
- Dryopithecus → Ramapithecus → Australopithecus → Homo habilis → Homo erectus → Neanderthal → Homo sapiens.`,
`## Diseases
- Typhoid (Salmonella typhi, Widal test), pneumonia (Streptococcus), common cold (rhinovirus), malaria (Plasmodium), amoebiasis (Entamoeba), ascariasis, filariasis, ringworm.
## Immunity
- Innate: physical, physiological, cellular, cytokine barriers. Acquired: B-cells (humoral) and T-cells (cell-mediated), memory.
- Antibody: H₂L₂ structure. Vaccination; allergies (IgE, histamine); autoimmunity.
## AIDS and cancer
- HIV: retrovirus; infects helper T-cells; ELISA test.
- Cancer: carcinogens, oncogenes; diagnosis and treatment (surgery, radiation, chemotherapy, interferon).
## Drugs and alcohol abuse
- Opioids, cannabinoids, coca alkaloids; effects and prevention.`,
`## Microbes at home
- LAB: milk → curd; baker's yeast (Saccharomyces) in bread; Propionibacterium in Swiss cheese (holes).
## Industry
- Beverages (yeast), antibiotics (penicillin by Fleming), organic acids (citric by Aspergillus niger), enzymes (streptokinase as clot buster, lipases), cyclosporin A, statins (Monascus).
## Sewage treatment
- Primary (physical), secondary (aerobic flocs, lowers BOD), anaerobic sludge digestion → biogas.
## Biogas, biocontrol, biofertilisers
- Methanogens (Methanobacterium) in cattle dung → biogas. Biocontrol: ladybird, Bacillus thuringiensis, Trichoderma, baculoviruses. Biofertilisers: Rhizobium, Azotobacter, cyanobacteria, mycorrhiza.`,
`## Tools
- Restriction enzymes (recognise palindromes, sticky ends), DNA ligase, vectors (plasmid pBR322 with ori, selectable markers, cloning sites), competent hosts.
- Insertional inactivation: blue–white selection using β-galactosidase.
## Processes
- Isolation of DNA → cutting → PCR amplification → ligation → transformation → selection → culture in bioreactors → downstream processing.
- Gel electrophoresis separates DNA by size (ethidium bromide stain, UV light).`,
`## Agriculture
- GM crops: Bt cotton (cry genes kill insects), pest-resistant tobacco by RNAi.
## Medicine
- Human insulin (Eli Lilly, 1983), gene therapy (ADA deficiency), molecular diagnosis (PCR, ELISA).
## Transgenic animals
- Used for studying disease, biological products (rosie the cow gave α-lactalbumin-rich milk), vaccine and chemical safety testing.
## Ethics
- GEAC; biopiracy and patents (Basmati, turmeric, neem).`,
`## Organism and environment
- Factors: temperature, water, light, soil. Regulate, conform, migrate or suspend (hibernation, diapause).
- Adaptations: desert plants and animals, Allen's rule.
## Populations
- Density, natality, mortality, immigration, emigration; age pyramids.
- Growth: exponential (J) and logistic (S, carrying capacity K).
## Interactions
- Mutualism (+/+), competition (−/−), predation and parasitism (+/−), commensalism (+/0), amensalism (−/0).`,
`## Ecosystem
- Structure and function; productivity (GPP, NPP); decomposition steps.
## Energy flow
- Unidirectional; 10% law; food chains (grazing and detritus) and food webs.
## Ecological pyramids
- Number, biomass, energy (energy always upright).
## Succession
- (Removed from current syllabus: nutrient cycling details and succession are reduced; check your syllabus.)`,
`## Biodiversity
- Genetic, species, ecological diversity. India is one of 12 mega-diversity countries.
- Species–area relationship: log S = log C + Z log A.
## Loss of biodiversity
- Evil quartet: habitat loss, over-exploitation, alien species (Nile perch, Parthenium), co-extinctions.
## Conservation
- In-situ: biosphere reserves, national parks, sanctuaries, hotspots, sacred groves. Ex-situ: zoos, botanical gardens, seed banks, cryopreservation.
- Earth Summit (Rio, 1992), World Summit (Johannesburg, 2002).`]
});
