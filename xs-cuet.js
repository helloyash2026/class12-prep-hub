/* Extra MCQs for CUET domain tests (History, Pol. Science, Geography, Economics, Psychology, Sociology, Accountancy, Business Studies).
   M(ch, difficulty, question, [correct, wrong, wrong, wrong], solution) — options are shuffled in a fixed way. */
(function(){
function hs(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function M(ch,d,q,o,sol){const k=hs(q)%4,opts=o.slice(1);opts.splice(k,0,o[0]);return [ch,"mcq",d,q,opts,k,sol]}
const A=(k,rows)=>XADD(k,rows.map(r=>M(...r)));
A("hist",[
[0,1,"Which Harappan site is in present-day Haryana?",["Rakhigarhi","Lothal","Dholavira","Mohenjodaro"],"Rakhigarhi is in Hisar district, Haryana."],
[0,2,"Who first identified the Harappan civilisation as a new civilisation in 1924?",["John Marshall","Alexander Cunningham","R. E. M. Wheeler","Daya Ram Sahni"],"Marshall announced it as a new civilisation."],
[0,2,"Harappan seals were mostly made of:",["Steatite","Copper","Gold","Terracotta only"],"Steatite (soapstone) seals with animal motifs and script."],
[0,2,"The Harappan script is:",["Undeciphered and written right to left","Brahmi","Kharosthi","Deciphered by Prinsep"],"It remains undeciphered."],
[1,1,"Which Mahajanapada became the most powerful by the 4th century BCE?",["Magadha","Avanti","Kosala","Vajji"],"Fertile land, iron mines, elephants, strong rulers."],
[1,2,"Ashoka's inscriptions were mostly in which language?",["Prakrit","Sanskrit","Tamil","Persian"],"In Brahmi script in most places, Kharosthi in the north-west."],
[1,2,"'Devanampiya Piyadassi' was a title of:",["Ashoka","Chandragupta Maurya","Kanishka","Samudragupta"],"'Beloved of the gods', 'pleasant to behold'."],
[2,2,"The critical edition of the Mahabharata was prepared under the leadership of:",["V. S. Sukthankar","B. B. Lal","James Prinsep","Max Müller"],"Work began in 1919 and took 47 years."],
[2,2,"According to the Dharmasutras, the ideal occupation of Kshatriyas was:",["Ruling, waging war and protecting people","Teaching the Vedas","Trade","Serving others"],"Brahmanical norms assigned duties to each varna."],
[3,1,"The Buddha's first sermon was delivered at:",["Sarnath","Bodh Gaya","Kushinagar","Lumbini"],"Near Varanasi."],
[3,2,"The Sanchi stupa was preserved largely because of the support of:",["Begums of Bhopal","British army","Mughal emperors","Marathas"],"Shahjehan Begum and Sultan Jehan Begum."],
[3,2,"Tipitaka means:",["Three baskets","Three jewels","Three paths","Three truths"],"Vinaya, Sutta and Abhidhamma Pitakas."],
[4,2,"Al-Biruni's book Kitab-ul-Hind was written in:",["Arabic","Persian","Sanskrit","Turkish"],"Simple Arabic prose, 80 chapters."],
[4,2,"Ibn Battuta came from:",["Morocco","Persia","France","Portugal"],"Born in Tangier; his travel book is the Rihla."],
[4,2,"François Bernier was a physician from:",["France","Italy","Portugal","England"],"He compared India unfavourably with Europe."],
[5,2,"The Alvars were devotees of:",["Vishnu","Shiva","Buddha","Mahavira"],"Nayanars were devotees of Shiva."],
[5,2,"Basavanna was the leader of:",["Virashaivas (Lingayats)","Alvars","Chishtis","Naths"],"12th-century Karnataka."],
[5,2,"The Chishti silsila's most famous shrine in Ajmer is of:",["Khwaja Muinuddin Chishti","Nizamuddin Auliya","Baba Farid","Salim Chishti"],"Dargah of Muinuddin Chishti."],
[5,2,"Kabir's verses are compiled in:",["Bijak and Kabir Granthavali","Guru Granth Sahib only","Ramcharitmanas","Gita Govinda"],"Bijak (Varanasi tradition), Granthavali (Rajasthan); some in Adi Granth."],
[6,2,"Hampi ruins were brought to light in 1800 by:",["Colin Mackenzie","James Prinsep","John Marshall","Cunningham"],"An engineer and antiquarian of the East India Company."],
[6,2,"The Mahanavami Dibba in Vijayanagara was associated with:",["Rituals of the Mahanavami festival","Water supply","Trade","Royal tombs"],"A massive platform used during the festival."],
[6,2,"Amara-nayakas in Vijayanagara were:",["Military commanders given territories to govern","Temple priests","Foreign traders","Village headmen"],"They paid tribute and maintained troops."],
[7,2,"Ain-i-Akbari was completed in:",["1598","1556","1605","1707"],"By Abul Fazl, as part of the Akbarnama."],
[7,2,"In Mughal India, 'khud-kashta' peasants were:",["Residents of the village who cultivated their own land","Outsiders cultivating land","Landless labourers","Zamindars"],"Pahi-kashta were non-resident cultivators."],
[8,2,"The Permanent Settlement was introduced in Bengal in:",["1793","1757","1813","1857"],"By Lord Cornwallis."],
[8,2,"The Fifth Report (1813) was about:",["Administration and activities of the East India Company","Revolt of 1857","Gandhi's movements","Permanent Settlement only in Madras"],"Submitted to the British Parliament."],
[8,2,"The Santhals settled in the area called:",["Damin-i-koh","Rajmahal plains only","Doab","Deccan"],"Land demarcated for them in 1832."],
[9,1,"Who led the revolt of 1857 in Lucknow?",["Begum Hazrat Mahal","Rani Lakshmibai","Nana Saheb","Kunwar Singh"],"She led the uprising in Awadh."],
[9,2,"The annexation of Awadh took place in:",["1856","1848","1857","1801"],"On grounds of misgovernance."],
[10,1,"Gandhiji's first major satyagraha in India was at:",["Champaran (1917)","Kheda","Ahmedabad","Bardoli"],"For indigo cultivators."],
[10,2,"The Non-Cooperation Movement was withdrawn after:",["Chauri Chaura incident (1922)","Jallianwala Bagh","Dandi March","Simon Commission"],"Violence at Chauri Chaura."],
[10,2,"The Round Table Conference that Gandhiji attended was the:",["Second (1931)","First (1930)","Third (1932)","Fourth"],"After the Gandhi–Irwin Pact."],
[11,1,"The Objectives Resolution was moved by:",["Jawaharlal Nehru","B. R. Ambedkar","Rajendra Prasad","Sardar Patel"],"On 13 December 1946."],
[11,2,"Who was the Chairman of the Drafting Committee?",["B. R. Ambedkar","Rajendra Prasad","Nehru","K. M. Munshi"],"The Constituent Assembly's President was Rajendra Prasad."],
[11,2,"The Constituent Assembly held its first meeting on:",["9 December 1946","26 November 1949","15 August 1947","26 January 1950"],"Constitution adopted on 26 November 1949."]]);
A("pol",[
[0,1,"The Soviet Union disintegrated in:",["1991","1989","1985","2001"],"December 1991."],
[0,2,"Shock therapy refers to:",["Rapid transition from communism to capitalism","A military strategy","A health policy","Cold War arms race"],"Promoted by the World Bank and IMF in the 1990s."],
[0,2,"The Commonwealth of Independent States (CIS) was formed by:",["Russia, Ukraine and Belarus (with others joining)","USA and Russia","EU countries","NAM countries"],"In December 1991."],
[1,2,"The European Union was established by the:",["Maastricht Treaty (1992)","Treaty of Rome","Treaty of Versailles","Paris Treaty"],"Signed 1992."],
[1,2,"ASEAN was established in:",["1967","1945","1991","1985"],"By the Bangkok Declaration."],
[1,2,"China's 'open door' policy was introduced in:",["1978","1949","1991","2001"],"Under Deng Xiaoping."],
[2,2,"SAARC was established in:",["1985","1971","1991","1967"],"At Dhaka."],
[2,2,"Bangladesh became independent in:",["1971","1947","1965","1975"],"After the war of 1971."],
[2,2,"The Indus Waters Treaty between India and Pakistan was signed in:",["1960","1947","1972","1999"],"With World Bank mediation."],
[3,1,"The UN was founded in:",["1945","1919","1950","1948"],"24 October 1945."],
[3,2,"How many permanent members does the UN Security Council have?",["5","10","15","7"],"USA, UK, France, Russia, China."],
[3,2,"The WTO was set up in:",["1995","1945","1991","2001"],"Successor to GATT."],
[4,2,"Cooperative security relies on:",["International cooperation rather than military force alone","Nuclear deterrence only","Alliances only","Isolation"],"It addresses non-traditional threats too."],
[5,2,"The Earth Summit was held in 1992 at:",["Rio de Janeiro","Kyoto","Paris","Stockholm"],"UN Conference on Environment and Development."],
[5,2,"The Kyoto Protocol is about:",["Reducing greenhouse gas emissions","Nuclear weapons","Trade","Ozone layer only"],"Agreed in 1997."],
[6,2,"The World Social Forum first met in:",["Porto Alegre, Brazil (2001)","Mumbai","Davos","Geneva"],"An anti-neoliberal global platform."],
[7,1,"Who played the key role in integrating princely states?",["Sardar Vallabhbhai Patel","Nehru","Ambedkar","Rajaji"],"As Home Minister."],
[7,2,"The States Reorganisation Commission was set up in:",["1953","1947","1960","1956"],"Its report led to the 1956 Act."],
[7,2,"Potti Sriramulu's fast led to the creation of:",["Andhra Pradesh","Gujarat","Punjab","Kerala"],"State for Telugu speakers, 1952–53."],
[8,2,"The first general elections in India were held in:",["1951–52","1947","1950","1957"],"Congress won a large majority."],
[8,2,"Bharatiya Jana Sangh was founded by:",["Syama Prasad Mukherjee","Atal Bihari Vajpayee","Ram Manohar Lohia","Jayaprakash Narayan"],"In 1951."],
[9,2,"The Planning Commission was set up in:",["1950","1947","1951","1965"],"By a resolution of the Government of India."],
[9,2,"The Green Revolution in India began in the:",["1960s","1950s","1980s","1990s"],"High-yielding seeds, irrigation, fertilisers."],
[10,2,"The Panchsheel agreement was signed between India and:",["China","Pakistan","USA","USSR"],"In 1954."],
[10,2,"India's first nuclear test was conducted in:",["1974","1998","1962","1971"],"Pokhran I."],
[11,2,"'Garibi Hatao' was the slogan of:",["Indira Gandhi","Nehru","Morarji Desai","Rajiv Gandhi"],"1971 election."],
[12,2,"The Emergency was declared in:",["June 1975","March 1977","1971","1980"],"Under Article 352 (internal disturbance)."],
[12,2,"The Janata Party government formed in 1977 was led by:",["Morarji Desai","Charan Singh","Jayaprakash Narayan","V. P. Singh"],"First non-Congress government at the Centre."],
[13,2,"The Anandpur Sahib Resolution (1973) related to:",["Punjab and regional autonomy","Assam","Kashmir","Mizoram"],"Passed by the Akali Dal."],
[13,2,"The Mizo Accord was signed in:",["1986","1972","1990","1966"],"Between Rajiv Gandhi and Laldenga."],
[14,2,"The Mandal Commission dealt with:",["Reservation for Other Backward Classes","Centre–state relations","Electoral reform","Linguistic states"],"Implemented in 1990."],
[14,2,"The era of coalition governments at the Centre began after the elections of:",["1989","1977","1999","2014"],"No single party had a majority."]]);
A("geo",[
[0,2,"'Neo-determinism' (stop and go determinism) was given by:",["Griffith Taylor","Ratzel","Vidal de la Blache","Semple"],"A middle path between determinism and possibilism."],
[0,1,"Possibilism emphasises that:",["Humans can modify nature","Nature completely controls humans","Climate decides everything","Humans have no role"],"Associated with French geographers."],
[1,1,"Which is the most populous continent?",["Asia","Africa","Europe","North America"],"About 60% of the world's people."],
[1,2,"The demographic transition theory's final stage has:",["Low birth and low death rates","High birth and death rates","High birth, falling death rates","Rising death rates"],"Stable or slowly changing population."],
[2,2,"The Human Development Report is published by:",["UNDP","World Bank","WHO","IMF"],"Since 1990."],
[2,2,"The concept of human development was introduced by:",["Mahbub-ul-Haq","Amartya Sen","Malthus","Ratzel"],"Amartya Sen contributed the capability approach."],
[3,2,"Shifting cultivation is called 'jhuming' in:",["North-east India","Mexico","Malaysia","Brazil"],"Milpa in Mexico, Ladang in Malaysia."],
[3,2,"Kibbutz is a type of cooperative farming in:",["Israel","Denmark","Russia","China"],"Collective settlements."],
[4,2,"Footloose industries are those that:",["Can be located in a wide variety of places","Need raw materials nearby","Use heavy raw materials","Depend on water"],"Not bound to a particular raw material."],
[5,2,"Quaternary activities are related to:",["Knowledge and information","Agriculture","Manufacturing","Mining"],"Research, data, IT."],
[5,2,"Gold-collar professions belong to:",["Quinary activities","Primary activities","Secondary activities","Tertiary only"],"Top decision-makers and policy-makers."],
[6,2,"The Trans-Siberian Railway connects:",["St Petersburg to Vladivostok","London to Paris","Cape Town to Cairo","Sydney to Perth"],"Longest railway line."],
[6,2,"The Suez Canal links:",["Mediterranean Sea and Red Sea","Atlantic and Pacific","Red Sea and Arabian Sea","Black Sea and Caspian"],"Opened in 1869."],
[6,2,"The Panama Canal connects:",["Atlantic and Pacific oceans","Mediterranean and Red Sea","Indian and Pacific","Arctic and Atlantic"],"Opened in 1914."],
[7,2,"The WTO's headquarters is in:",["Geneva","New York","Paris","Washington"],"Switzerland."],
[8,1,"According to Census 2011, India's population density is about:",["382 persons/km²","250 persons/km²","500 persons/km²","120 persons/km²"],"382 per km²."],
[8,2,"Which state had the lowest sex ratio in Census 2011?",["Haryana","Kerala","Tamil Nadu","Goa"],"Kerala had the highest."],
[9,2,"Settlements in the Ganga plain are mostly:",["Clustered","Dispersed","Hamleted","Isolated"],"Fertile land and water favour clustering."],
[10,2,"Kharif crops are sown in:",["The monsoon season","Winter","Summer only","Spring"],"Rice, cotton, maize; harvested in autumn."],
[10,2,"Which state is the largest producer of rice? (as per NCERT data)",["West Bengal","Punjab","Bihar","Kerala"],"West Bengal leads production."],
[11,2,"Watershed management aims at:",["Conservation of surface and groundwater","Building big dams","Industrialisation","Mining"],"Examples: Haryali, Neeru-Meeru."],
[11,2,"Which sector uses the most water in India?",["Agriculture","Industry","Domestic","Energy"],"Irrigation takes the largest share."],
[12,2,"Which is a non-conventional energy source?",["Solar energy","Coal","Petroleum","Natural gas"],"Renewable sources: solar, wind, geothermal, tidal."],
[12,2,"Jharia and Raniganj are known for:",["Coal","Iron ore","Mica","Petroleum"],"Damodar valley coalfields."],
[13,2,"The Indira Gandhi Canal irrigates:",["Thar desert in Rajasthan","Deccan plateau","Ganga delta","Kashmir valley"],"Taking water from the Harike barrage."],
[13,2,"The Hill Area Development Programme started during the:",["Fifth Five Year Plan","First Plan","Tenth Plan","Twelfth Plan"],"For hilly regions."],
[14,2,"The Golden Quadrilateral connects:",["Delhi, Mumbai, Chennai and Kolkata","Srinagar and Kanyakumari","Silchar and Porbandar","Delhi and Agra"],"National Highways Development Project."],
[14,2,"The Konkan Railway runs along the:",["West coast","East coast","Himalayas","Thar desert"],"Mumbai (Roha) to Mangaluru."],
[15,2,"The deepest land-locked and well-protected port of India is:",["Visakhapatnam","Kandla","Mumbai","Kochi"],"On the Andhra Pradesh coast."],
[16,2,"Urban waste disposal is a major problem because of:",["Rapid urbanisation and poor collection","Low population","Low consumption","Too many landfills"],"Unmanaged waste pollutes land and water."]]);
A("eco",[
[0,2,"GDP at market price minus depreciation equals:",["NDP at market price","GNP at factor cost","NNP at market price","Personal income"],"Net = Gross − depreciation."],
[0,2,"Net factor income from abroad is added to GDP to get:",["GNP","NDP","NNP at factor cost","Personal income"],"GNP = GDP + NFIA."],
[0,2,"Transfer payments are:",["Not included in national income","Included in national income","Part of GDP only","Part of exports"],"No goods or services are produced in return."],
[1,1,"The central bank of India is:",["RBI","SBI","SEBI","NABARD"],"Banker's bank, issues currency."],
[1,2,"Increase in the repo rate generally:",["Reduces money supply","Increases money supply","Has no effect","Increases exports"],"Borrowing becomes costlier for banks."],
[1,2,"The money multiplier equals:",["1/CRR (simple model)","CRR","1 − CRR","1/MPC"],"With a 10% reserve ratio, multiplier = 10."],
[2,2,"MPC + MPS equals:",["1","0","Infinity","MPC/MPS"],"All additional income is either consumed or saved."],
[2,2,"The investment multiplier equals:",["1/(1 − MPC)","1/MPC","MPC/MPS","1 − MPC"],"Or 1/MPS."],
[2,2,"Excess demand leads to:",["Inflationary gap","Deflationary gap","Unemployment","Fall in prices"],"AD exceeds AS at full employment."],
[3,2,"Fiscal deficit equals:",["Total expenditure − (revenue receipts + non-debt capital receipts)","Revenue expenditure − revenue receipts","Interest payments","Total borrowing − interest"],"Shows total borrowing needs."],
[3,2,"Primary deficit equals:",["Fiscal deficit − interest payments","Revenue deficit − interest","Fiscal deficit + interest","Total receipts − expenditure"],"Borrowing excluding interest."],
[3,2,"Which is a direct tax?",["Income tax","GST","Customs duty","Excise duty"],"Burden cannot be shifted."],
[4,2,"Balance of payments has two main accounts:",["Current account and capital account","Revenue and capital","Trade and budget","Public and private"],"Current: goods, services, transfers, income."],
[4,2,"Under a flexible exchange rate, if demand for foreign currency rises, the rupee:",["Depreciates","Appreciates","Is unchanged","Is fixed"],"More rupees needed per unit of foreign currency."],
[5,2,"The New Economic Policy of 1991 is known as:",["LPG — liberalisation, privatisation, globalisation","Green Revolution","Five Year Plan","Nationalisation"],"Reforms after the BoP crisis."],
[5,2,"The first Five Year Plan focused on:",["Agriculture","Heavy industry","Services","Exports"],"1951–56."],
[5,2,"The Second Five Year Plan was based on the model of:",["P. C. Mahalanobis","Gandhi","Ambedkar","Manmohan Singh"],"Heavy industry focus."],
[6,2,"MGNREGA guarantees:",["100 days of wage employment per rural household per year","Free education","Pension","Health insurance"],"Mahatma Gandhi NREGA, 2005."],
[6,2,"Disguised unemployment is common in:",["Agriculture","IT sector","Banking","Manufacturing"],"More workers than needed; marginal productivity near zero."],
[6,2,"Human capital formation includes spending on:",["Education and health","Machines","Buildings","Roads only"],"Improves productivity of people."],
[7,2,"The Great Leap Forward was launched in:",["China (1958)","Pakistan","India","Japan"],"Mass industrialisation campaign."],
[7,2,"Which country among India, China and Pakistan has the lowest population growth (as per NCERT comparison)?",["China","India","Pakistan","All equal"],"Due to its one-child policy."]]);
A("psy",[
[0,1,"IQ is calculated as:",["Mental age ÷ chronological age × 100","Chronological age ÷ mental age","Mental age × 100","Score ÷ 10"],"Concept from William Stern."],
[0,2,"The theory of multiple intelligences was given by:",["Howard Gardner","Spearman","Sternberg","Binet"],"Eight types of intelligence."],
[0,2,"The triarchic theory of intelligence was given by:",["Robert Sternberg","Gardner","Guilford","Thurstone"],"Componential, experiential, contextual."],
[0,2,"PASS model stands for:",["Planning, Attention-arousal, Simultaneous and Successive processing","Personality, Ability, Skill, Speed","Perception, Attention, Sensation, Skill","None of these"],"J. P. Das, Naglieri and Kirby."],
[0,2,"Emotional intelligence was popularised by:",["Daniel Goleman","Freud","Binet","Jung"],"Concept by Salovey and Mayer."],
[1,2,"According to Freud, the part of personality working on the pleasure principle is the:",["Id","Ego","Superego","Persona"],"Ego follows the reality principle."],
[1,2,"The 'Big Five' factors include:",["Openness, conscientiousness, extraversion, agreeableness, neuroticism","Id, ego, superego, persona, shadow","Type A, B, C, D, E","Sattva, rajas, tamas"],"Costa and McCrae."],
[1,2,"The Rorschach test is a:",["Projective test using inkblots","Self-report inventory","Intelligence test","Aptitude test"],"Ten inkblot cards."],
[1,2,"Type A personality is linked to:",["Impatience and a higher risk of heart disease","Calmness","Introversion only","Low achievement"],"Friedman and Rosenman."],
[2,2,"General Adaptation Syndrome was proposed by:",["Hans Selye","Lazarus","Freud","Maslow"],"Alarm, resistance, exhaustion."],
[2,2,"Problem-focused coping involves:",["Changing the stressful situation","Avoiding it","Managing emotions only","Denial"],"Lazarus and Folkman."],
[3,2,"The 4 D's for describing abnormality are deviance, distress, dysfunction and:",["Danger","Disorder","Disease","Delusion"],"Used in DSM-based thinking."],
[3,2,"A persistent irrational fear of a specific object is a:",["Phobia","Delusion","Hallucination","Mania"],"An anxiety disorder."],
[3,2,"OCD involves:",["Obsessions and compulsions","Only hallucinations","Mood swings","Memory loss"],"Repeated unwanted thoughts and behaviours."],
[3,2,"Schizophrenia's positive symptoms include:",["Delusions and hallucinations","Flat affect","Social withdrawal","Poverty of speech"],"Negative symptoms include flat affect, alogia."],
[4,2,"Cognitive behaviour therapy combines:",["Cognitive and behavioural techniques","Drugs and surgery","Dream analysis only","Hypnosis"],"Changes faulty thinking and behaviour."],
[4,2,"Client-centred therapy was developed by:",["Carl Rogers","Albert Ellis","Aaron Beck","Freud"],"Unconditional positive regard, empathy."],
[4,2,"Rational emotive therapy was developed by:",["Albert Ellis","Carl Rogers","Wolpe","Skinner"],"Challenges irrational beliefs."],
[4,2,"Systematic desensitisation was developed by:",["Joseph Wolpe","Pavlov","Skinner","Rogers"],"Used for phobias."],
[5,2,"The three components of an attitude are:",["Affective, behavioural, cognitive (ABC)","Id, ego, superego","Planning, attention, processing","Perception, learning, memory"],"The ABC model."],
[5,2,"Cognitive dissonance theory was given by:",["Leon Festinger","Fritz Heider","Sherif","Asch"],"Inconsistent cognitions create discomfort."],
[5,2,"Attributing others' behaviour to internal causes and our own to situations is the:",["Actor–observer effect","Halo effect","Primacy effect","Bystander effect"],"A common attribution bias."],
[6,2,"Conformity experiments with line judgement were done by:",["Solomon Asch","Milgram","Sherif","Festinger"],"Group pressure."],
[6,2,"Obedience to authority was studied by:",["Stanley Milgram","Asch","Zimbardo","Freud"],"Shock experiment."],
[6,2,"Reduction in individual effort in a group is called:",["Social loafing","Social facilitation","Groupthink","Conformity"],"Latané and colleagues."],
[6,2,"Groupthink is:",["Group members seeking agreement and ignoring alternatives","Social loafing","Leadership","Conflict"],"Irving Janis."],
[6,2,"Sherif's Robbers Cave experiment showed that conflict can be reduced by:",["Superordinate goals","Separation","Competition","Punishment"],"Shared goals needing cooperation."]]);
A("soc",[
[0,2,"Malthus argued that population grows:",["Geometrically while food grows arithmetically","Arithmetically while food grows geometrically","At the same rate as food","Slowly"],"Leading to checks on population."],
[0,2,"Sex ratio in India is measured as:",["Females per 1000 males","Males per 1000 females","Females per 100 males","Children per woman"],"Census measure."],
[0,2,"Dependency ratio compares:",["Dependents (young and old) to working-age population","Males to females","Urban to rural","Literate to illiterate"],"High ratio means more pressure on workers."],
[0,2,"The demographic dividend arises when:",["The working-age share of the population rises","Birth rate rises","Death rate rises","The elderly share grows fast"],"More workers relative to dependents."],
[1,2,"Endogamy means marrying:",["Within one's group","Outside one's group","More than one partner","Only once"],"A key feature of caste."],
[1,2,"Sanskritisation was coined by:",["M. N. Srinivas","G. S. Ghurye","Louis Dumont","B. R. Ambedkar"],"Lower castes adopting upper-caste practices."],
[1,2,"A family where married sons stay with parents is:",["Joint (extended) family","Nuclear family","Matrilocal family","Single-parent family"],"Common in rural India."],
[1,2,"In a matrilineal society, descent is traced through the:",["Mother","Father","Eldest son","Clan chief only"],"Example: Khasi, Nayar (historically)."],
[2,2,"Social exclusion means:",["Being kept from full participation in society","Choosing to live alone","Migration","Economic growth"],"It is involuntary and systematic."],
[2,2,"Prejudice refers to:",["Pre-judged opinions about a group","Discrimination laws","Equality","Social mobility"],"Often negative attitudes."],
[2,2,"Untouchability was abolished by Article:",["17","14","21","32"],"Indian Constitution."],
[2,2,"The Self-Respect Movement was led by:",["E. V. Ramasamy Naicker (Periyar)","Jyotiba Phule","Ambedkar","Narayana Guru"],"Tamil Nadu."],
[3,2,"Communalism refers to:",["Aggressive politics based on religious identity","Community service","Cooperatives","Secular politics"],"Distinct from religiosity."],
[3,2,"Regionalism in India is rooted in:",["Diversity of languages, cultures and geography","Only religion","Only caste","Only economy"],"Linguistic states addressed some demands."],
[3,2,"The civil society includes:",["Voluntary associations outside state and market","Army","Courts only","Family only"],"NGOs, media, groups."],
[4,2,"Colonialism in India led to:",["Deindustrialisation of traditional crafts","Growth of local textiles","No change","Fewer cities"],"Cheap British goods replaced handicrafts."],
[5,2,"Westernisation according to Srinivas means:",["Changes due to British rule in technology, institutions, ideology","Copying upper castes","Modern education only","Urban growth"],"Distinct from sanskritisation."],
[5,2,"Secularisation means:",["Decline in the influence of religion","Increase in rituals","Rise of temples","Caste rigidity"],"In modern societies."],
[6,2,"Land reforms after independence included:",["Abolition of zamindari, tenancy reform, land ceilings","Green Revolution only","Collective farms","Industrialisation"],"With mixed success."],
[6,2,"The Green Revolution mainly benefited:",["Areas with irrigation and better-off farmers","Rain-fed areas","Landless labourers only","Tribal areas"],"Increasing regional inequality."],
[7,2,"The organised sector refers to:",["Registered units with regular salaried jobs and benefits","Small informal shops","Agriculture","Domestic work"],"About 10% of workforce."],
[7,2,"Outsourcing means:",["A firm getting work done by outside agencies","Hiring more permanent staff","Nationalisation","Exporting goods"],"Part of liberalisation-era changes."],
[8,2,"The Chipko movement was related to:",["Saving forests","Dalit rights","Workers' strikes","Language"],"Uttarakhand, 1970s."],
[8,2,"Old social movements were mainly about:",["Class-based issues within political parties","Environment","Gender","Identity only"],"New movements focus on quality of life, environment."],
[8,2,"The Narmada Bachao Andolan opposed:",["The Sardar Sarovar dam and displacement","Deforestation in Uttarakhand","Liquor","Caste"],"Led by Medha Patkar and others."]]);
A("acc",[
[0,1,"In the absence of a partnership deed, profits are shared:",["Equally","In capital ratio","As decided by the eldest partner","Not shared"],"Indian Partnership Act provision."],
[0,2,"Without a partnership deed, interest on partner's loan is allowed at:",["6% per annum","12% per annum","No interest","Bank rate"],"Under the Partnership Act."],
[0,2,"Interest on capital is not allowed if there is no deed: this statement is:",["True","False","True only for losses","True only for loans"],"No interest on capital without an agreement."],
[0,2,"Under the fixed capital method, salary to a partner is credited to:",["Current account","Capital account","Cash account","P&L account"],"Capital accounts stay fixed."],
[0,2,"A guarantee of minimum profit to a partner means:",["The shortfall is borne by guaranteeing partners","The partner gets no profit","The firm pays interest","The deed is void"],"In the agreed ratio."],
[1,2,"Sacrificing ratio equals:",["Old ratio − New ratio","New ratio − Old ratio","Old ratio + New ratio","New ratio ÷ Old ratio"],"For partners who give up a share."],
[1,2,"On change in profit-sharing ratio, accumulated profits are distributed in:",["Old ratio","New ratio","Gaining ratio","Equal ratio"],"Earned before the change."],
[2,2,"Goodwill brought in cash by a new partner is shared by old partners in:",["Sacrificing ratio","Old ratio","New ratio","Capital ratio"],"Compensates them for sacrifice."],
[2,2,"Revaluation account is a:",["Nominal account","Real account","Personal account","Capital account"],"Shows gain or loss on revaluation."],
[2,2,"An increase in the value of an asset on revaluation is:",["Credited to revaluation account","Debited to revaluation account","Credited to capital","Ignored"],"It is a gain."],
[3,2,"Gaining ratio is used on:",["Retirement or death of a partner","Admission","Dissolution","Formation"],"Remaining partners gain share."],
[3,2,"Amount due to a retiring partner, if not paid, is transferred to:",["Retiring partner's loan account","Capital account of others","Revaluation account","Realisation account"],"Interest 6% p.a. by law if no agreement."],
[4,2,"On dissolution, assets (except cash) are transferred to:",["Realisation account","Revaluation account","Capital account","P&L adjustment"],"At book value."],
[4,2,"Realisation expenses paid by the firm are debited to:",["Realisation account","Capital account","Cash account","Partner's loan"],"Reduce realisation profit."],
[5,2,"Shares issued at more than face value are issued at a:",["Premium","Discount","Par","Forfeit"],"Premium goes to Securities Premium."],
[5,2,"Securities premium can be used for:",["Writing off preliminary expenses and issuing bonus shares","Paying dividends","Paying salaries","Buying stock"],"Section 52, Companies Act 2013."],
[5,2,"Forfeited shares can be reissued at a discount not exceeding:",["The amount forfeited on those shares","10% of face value","Face value","Any amount"],"Balance goes to capital reserve."],
[5,2,"Over-subscription means:",["Applications received exceed shares offered","Fewer applications","Shares issued at premium","Shares forfeited"],"Company may allot pro rata."],
[6,2,"Debentures are:",["Borrowed capital (a loan)","Owned capital","Reserves","Shareholders' funds"],"Interest is a charge on profit."],
[6,2,"Interest on debentures is:",["A charge against profit","An appropriation of profit","Paid only if profit","Optional"],"Payable whether profit or loss."],
[7,2,"In the Balance Sheet of a company, 'Reserves and Surplus' appears under:",["Shareholders' funds","Non-current liabilities","Current liabilities","Non-current assets"],"Schedule III format."],
[7,2,"Goodwill appears in the Balance Sheet under:",["Intangible assets","Current assets","Investments","Inventories"],"Under Property, Plant & Equipment and Intangible Assets."],
[8,2,"Common-size statements express items as a percentage of:",["A common base (revenue or total assets)","Previous year","Net profit","Capital"],"Vertical analysis."],
[9,1,"Current ratio equals:",["Current assets ÷ Current liabilities","Quick assets ÷ Current liabilities","Debt ÷ Equity","Sales ÷ Inventory"],"Ideal around 2:1."],
[9,2,"Quick ratio excludes:",["Inventory and prepaid expenses","Cash","Debtors","Bills receivable"],"Ideal 1:1."],
[9,2,"Debt–equity ratio equals:",["Long-term debts ÷ Shareholders' funds","Current liabilities ÷ Equity","Equity ÷ Debt","Total assets ÷ Equity"],"Shows long-term solvency."],
[9,2,"Inventory turnover ratio equals:",["Cost of revenue from operations ÷ Average inventory","Sales ÷ Debtors","Profit ÷ Sales","Inventory ÷ Sales"],"Activity ratio."],
[10,2,"Purchase of machinery is a:",["Investing activity","Operating activity","Financing activity","Cash equivalent"],"Cash Flow Statement (AS 3)."],
[10,2,"Issue of shares for cash is a:",["Financing activity","Investing activity","Operating activity","Non-cash item"],"Changes in owners' capital."],
[10,2,"Depreciation in the indirect method of cash flow is:",["Added back to net profit","Deducted from net profit","Shown in investing","Ignored"],"It is a non-cash expense."]]);
A("bst",[
[0,1,"Management is:",["A process, an activity and a discipline","Only an art","Only a science","A profession like law"],"Achieving goals effectively and efficiently."],
[0,2,"Effectiveness means:",["Completing work on time / achieving goals","Doing work at minimum cost","Using fewer people","Working longer hours"],"Efficiency concerns cost."],
[0,2,"Coordination is called:",["The essence of management","A function of planning only","A separate department","Optional"],"It integrates all functions."],
[1,1,"Fourteen principles of management were given by:",["Henri Fayol","F. W. Taylor","Peter Drucker","Elton Mayo"],"General principles."],
[1,2,"'Functional foremanship' was given by:",["F. W. Taylor","Fayol","Drucker","Maslow"],"Scientific management technique."],
[1,2,"'Unity of command' means:",["An employee should receive orders from only one superior","One head, one plan","Equal treatment","Fair pay"],"Fayol's principle."],
[1,2,"Gang plank is related to the principle of:",["Scalar chain","Order","Equity","Unity of direction"],"Allows direct communication at the same level."],
[2,2,"Liberalisation, privatisation and globalisation were introduced in India in:",["1991","1980","2001","1947"],"New Economic Policy."],
[2,2,"Business environment is:",["Dynamic and complex","Static","Simple","Only economic"],"It changes continuously."],
[3,2,"Planning is:",["Deciding in advance what to do and how","Checking performance","Giving orders","Hiring staff"],"The primary function."],
[3,2,"A single-use plan is:",["Budget","Policy","Procedure","Rule"],"Policies and procedures are standing plans."],
[4,2,"Delegation of authority means:",["Downward transfer of authority to subordinates","Transfer of responsibility","Decentralisation of all decisions","Withdrawing powers"],"Accountability cannot be delegated."],
[4,2,"The informal organisation arises from:",["Social interaction among employees","Rules","Charts","Policies"],"Grapevine communication."],
[4,2,"A divisional structure groups activities by:",["Products","Functions","Employees","Shifts"],"Each division is like a mini-company."],
[5,2,"The first step in staffing is:",["Estimating manpower requirements","Recruitment","Selection","Training"],"Workforce planning."],
[5,2,"Vestibule training is given:",["In a replica of the actual work set-up","On the actual job","In a classroom only","At home"],"Used where errors on actual machines are costly."],
[6,2,"Maslow's need hierarchy starts with:",["Physiological needs","Safety needs","Esteem needs","Self-actualisation"],"Basic needs come first."],
[6,2,"Grapevine is a form of:",["Informal communication","Formal communication","Written communication","Downward communication"],"Spreads fast."],
[7,2,"Management by exception means:",["Attending only to significant deviations","Ignoring all deviations","Controlling everything","Delegating all control"],"Control technique."],
[8,2,"Financial management aims mainly at:",["Maximising shareholders' wealth","Maximising sales","Minimising taxes","Increasing staff"],"Wealth maximisation."],
[8,2,"Working capital is:",["Current assets − current liabilities (net)","Fixed assets","Long-term loans","Equity"],"Needed for day-to-day operations."],
[9,2,"SEBI was given statutory powers in:",["1992","1988","1991","2000"],"Set up in 1988, statutory in 1992."],
[9,2,"Treasury bills are issued by:",["RBI on behalf of the Government of India","Companies","Commercial banks","SEBI"],"Short-term money market instrument."],
[9,2,"The capital market deals in:",["Long-term funds","Short-term funds","Only foreign exchange","Only gold"],"Shares, debentures, bonds."],
[10,2,"The 4 Ps of the marketing mix are:",["Product, Price, Place, Promotion","Plan, Price, People, Profit","Product, Profit, Place, People","Price, Promotion, Profit, Process"],"Marketing mix elements."],
[10,2,"Branding helps in:",["Product differentiation","Lowering price","Avoiding advertising","Reducing quality"],"Identifies the product."],
[11,2,"The Consumer Protection Act currently in force is of:",["2019","1986","2002","1991"],"Replaced the 1986 Act."],
[11,2,"Under the Consumer Protection Act, 2019 (limits revised in 2021), a District Commission hears complaints where the value of goods or services paid is up to:",["₹50 lakh","₹1 crore","₹10 crore","₹20 lakh"],"District: up to ₹50 lakh; State: ₹50 lakh–₹2 crore; National: above ₹2 crore (2021 rules)."]]);
})();
/* Generators for CUET subjects: numericals (Accountancy, Economics) and fact tables */
(function(){
const {R,pick,shuf,N,F,Q,FQ}=window.C11;
const tf=(s,ch,table,q1,q2)=>{Q(s,ch,FQ(table,x=>q1(x),x=>x[1]));if(q2)Q(s,ch,FQ(table,x=>q2(x),x=>x[0]))};
Q("acc",1,d=>{const o=pick([[3,2],[1,1],[2,1],[3,1],[5,3]]),n=pick([[1,1],[2,3],[3,2],[1,2],[2,1]]);if(o[0]*n[1]===o[1]*n[0])return {q:`A and B share profits ${o[0]}:${o[1]}. What is the new ratio if nothing changes?`,ans:`${o[0]}:${o[1]}`,w:[`${o[1]}:${o[0]}`,"1:1","2:3"],sol:"No change."};
  const so=o[0]+o[1],sn=n[0]+n[1],sa=F(o[0]*sn-n[0]*so,so*sn);return {q:`A and B share profits ${o[0]}:${o[1]}. They now agree to share ${n[0]}:${n[1]}. What is A's sacrifice (−) or gain (+)?`,ans:sa,w:[F(n[0]*so-o[0]*sn,so*sn),F(o[0],so),F(n[0],sn)].filter(x=>x!==sa),sol:`A: old ${o[0]}/${so} − new ${n[0]}/${sn} = ${sa} (positive = sacrifice).`}});
Q("acc",2,d=>{const p=[R(20,80)*1000,R(20,80)*1000,R(20,80)*1000],y=pick([2,3]),avg=(p[0]+p[1]+p[2])/3,gw=avg*y;return {q:`Profits of the last three years were ₹${p.join(", ₹")}. Goodwill is valued at ${y} years' purchase of average profit. Find goodwill.`,ans:`₹${N(gw,6)}`,w:[`₹${N(avg,6)}`,`₹${N(avg*(y+1),6)}`,`₹${N((p[0]+p[1]+p[2])*y,6)}`],sol:`Average = ₹${N(avg,6)}; goodwill = ${y} × ${N(avg,6)} = ₹${N(gw,6)}.`}});
Q("acc",0,d=>{const C=R(2,10)*50000,r=pick([5,6,8,10,12]),m=pick([12,6,9]),ioc=C*r/100*m/12;return {q:`A partner's capital is ₹${C}. Interest on capital is ${r}% p.a. Find the interest for ${m} months.`,ans:`₹${N(ioc,6)}`,w:[`₹${N(C*r/100,6)}`,`₹${N(ioc/2,6)}`,`₹${N(C*r/1200,6)}`].filter(x=>x!==`₹${N(ioc,6)}`),sol:`${C} × ${r}/100 × ${m}/12 = ₹${N(ioc,6)}.`}});
Q("acc",9,d=>{const t=R(0,2),ca=R(2,9)*10000,cl=R(1,5)*10000,inv=R(1,Math.floor(ca/20000))*10000;
  if(t===0)return {q:`Current assets ₹${ca}, current liabilities ₹${cl}. Find the current ratio.`,ans:`${N(ca/cl)}:1`,w:[`${N(cl/ca)}:1`,`${N((ca-inv)/cl)}:1`,`${N(ca/cl+1)}:1`],sol:`${ca}/${cl} = ${N(ca/cl)}:1.`};
  if(t===1)return {q:`Current assets ₹${ca} (including inventory ₹${inv}), current liabilities ₹${cl}. Find the quick ratio.`,ans:`${N((ca-inv)/cl)}:1`,w:[`${N(ca/cl)}:1`,`${N(inv/cl)}:1`,`${N((ca+inv)/cl)}:1`],sol:`Quick assets = ${ca-inv}; ${ca-inv}/${cl} = ${N((ca-inv)/cl)}:1.`};
  const debt=R(1,8)*50000,eq=R(2,8)*50000;return {q:`Long-term debt ₹${debt}, shareholders' funds ₹${eq}. Find the debt–equity ratio.`,ans:`${N(debt/eq)}:1`,w:[`${N(eq/debt)}:1`,`${N(debt/(debt+eq))}:1`,`${N(debt/eq+0.5)}:1`],sol:`${debt}/${eq} = ${N(debt/eq)}:1.`}});
Q("acc",5,d=>{const n=R(1,10)*1000,fv=10,pr=pick([0,2,5]),paid=R(5,8);return {q:`${n} shares of ₹${fv} each (issued at a premium of ₹${pr}) on which ₹${paid} per share (excluding premium) was paid are forfeited. What amount is credited to Share Forfeiture account?`,ans:`₹${n*paid}`,w:[`₹${n*fv}`,`₹${n*(paid+pr)}`,`₹${n*(fv-paid)}`].filter(x=>x!==`₹${n*paid}`),sol:`Forfeiture = amount paid on share capital = ${n} × ₹${paid} = ₹${n*paid}${pr?" (premium, if received, is not forfeited)":""}.`}});
Q("eco",0,d=>{const t=R(0,2),gdp=R(200,900)*10,dep=R(10,60)*5,nfia=R(-40,40)*5,nit=R(20,80)*5;
  if(t===0)return {q:`GDP at market price = ₹${gdp} crore, depreciation = ₹${dep} crore. Find NDP at market price.`,ans:`₹${gdp-dep} crore`,w:[`₹${gdp+dep} crore`,`₹${gdp-dep-nit} crore`,`₹${gdp} crore`],sol:`NDPmp = GDPmp − depreciation = ₹${gdp-dep} crore.`};
  if(t===1)return {q:`GDP at market price = ₹${gdp} crore, net factor income from abroad = ₹${nfia} crore. Find GNP at market price.`,ans:`₹${gdp+nfia} crore`,w:[`₹${gdp-nfia} crore`,`₹${gdp} crore`,`₹${gdp+2*nfia+5} crore`],sol:`GNPmp = GDPmp + NFIA = ₹${gdp+nfia} crore.`};
  return {q:`NDP at market price = ₹${gdp} crore, net indirect taxes = ₹${nit} crore. Find NDP at factor cost.`,ans:`₹${gdp-nit} crore`,w:[`₹${gdp+nit} crore`,`₹${gdp} crore`,`₹${gdp-2*nit} crore`],sol:`NDPfc = NDPmp − NIT = ₹${gdp-nit} crore.`}});
Q("eco",2,d=>{const t=R(0,2),mpc=pick([0.5,0.6,0.75,0.8,0.9]);
  if(t===0)return {q:`If MPC = ${mpc}, find the investment multiplier.`,ans:N(1/(1-mpc)),w:[N(1/mpc),N(mpc/(1-mpc)),N(1-mpc)],sol:`k = 1/(1 − MPC) = 1/${N(1-mpc)} = ${N(1/(1-mpc))}.`};
  if(t===1){const dI=R(1,20)*100,dY=dI/(1-mpc);return {q:`MPC = ${mpc}. Investment rises by ₹${dI} crore. By how much does income rise?`,ans:`₹${N(dY)} crore`,w:[`₹${dI} crore`,`₹${N(dI*mpc)} crore`,`₹${N(dY*mpc)} crore`],sol:`ΔY = k × ΔI = ${N(1/(1-mpc))} × ${dI} = ₹${N(dY)} crore.`}}
  return {q:`If MPS = ${N(1-mpc)}, MPC is:`,ans:N(mpc),w:[N(1-mpc+0.05),N(1/(1-mpc)),N(mpc/2)],sol:`MPC = 1 − MPS = ${N(mpc)}.`}});
Q("eco",1,d=>{const crr=pick([5,10,20,25]),dep=R(1,10)*1000;return {q:`The legal reserve ratio is ${crr}%. Initial deposits are ₹${dep} crore. Find total credit (deposits) created.`,ans:`₹${dep*100/crr} crore`,w:[`₹${dep*crr/100} crore`,`₹${dep} crore`,`₹${dep*100/crr-dep} crore`],sol:`Money multiplier = 1/LRR = ${100/crr}; total deposits = ${dep} × ${100/crr} = ₹${dep*100/crr} crore.`}});
Q("eco",3,d=>{const re=R(10,30)*100,rr=R(8,20)*100,ce=R(3,10)*100,ip=R(2,8)*100,ndc=R(1,3)*100,fd=re+ce-rr-ndc;return {q:`Revenue expenditure ₹${re} cr, capital expenditure ₹${ce} cr, revenue receipts ₹${rr} cr, non-debt capital receipts ₹${ndc} cr, interest payments ₹${ip} cr. Find the primary deficit.`,ans:`₹${fd-ip} cr`,w:[`₹${fd} cr`,`₹${re-rr} cr`,`₹${fd+ip} cr`],sol:`Fiscal deficit = ${re+ce} − ${rr+ndc} = ${fd}; primary deficit = ${fd} − ${ip} = ₹${fd-ip} cr.`}});
tf("hist",11,[["Constitution adopted","26 November 1949"],["Constitution came into force","26 January 1950"],["First meeting of Constituent Assembly","9 December 1946"],["Objectives Resolution moved","13 December 1946"]],x=>`${x[0]}:`,x=>`What happened on ${x[1]}?`);
tf("hist",10,[["Champaran Satyagraha","1917"],["Rowlatt Satyagraha","1919"],["Non-Cooperation Movement began","1920"],["Dandi (Salt) March","1930"],["Gandhi–Irwin Pact","1931"],["Quit India Movement","1942"]],x=>`${x[0]} took place in:`,x=>`Which event took place in ${x[1]}?`);
tf("hist",4,[["Al-Biruni","Uzbekistan (Khwarizm), 11th century"],["Ibn Battuta","Morocco, 14th century"],["François Bernier","France, 17th century"],["Abdur Razzaq","Persia (Herat), 15th century"],["Duarte Barbosa","Portugal, 16th century"]],x=>`${x[0]} came from:`);
tf("pol",3,[["UN","1945"],["WTO","1995"],["IMF","1945"],["Amnesty International","1961"],["IAEA","1957"],["Human Rights Watch","1978"]],x=>`The ${x[0]} was established in:`);
tf("pol",9,[["First Five Year Plan","1951–56"],["Second Five Year Plan","1956–61"],["Planning Commission set up","1950"],["NITI Aayog replaced Planning Commission","2015"]],x=>`${x[0]}:`);
tf("geo",6,[["Suez Canal","Mediterranean Sea and Red Sea"],["Panama Canal","Atlantic and Pacific Oceans"],["Trans-Siberian Railway","St Petersburg and Vladivostok"],["Rhine waterway","Rotterdam (Netherlands) and Basel (Switzerland)"],["Trans-Canadian Railway","Halifax and Vancouver"]],x=>`${x[0]} connects:`,x=>`Which route connects ${x[1]}?`);
tf("geo",12,[["Jharia","Coal"],["Bailadila","Iron ore"],["Kolar","Gold"],["Khetri","Copper"],["Digboi","Petroleum"],["Koderma","Mica"]],x=>`${x[0]} is known for:`);
tf("psy",4,[["Client-centred therapy","Carl Rogers"],["Rational emotive therapy","Albert Ellis"],["Cognitive therapy","Aaron Beck"],["Systematic desensitisation","Joseph Wolpe"],["Logotherapy","Victor Frankl"],["Psychoanalysis","Sigmund Freud"]],x=>`${x[0]} was developed by:`,x=>`${x[1]} developed:`);
tf("psy",0,[["Multiple intelligences","Howard Gardner"],["Triarchic theory","Robert Sternberg"],["Two-factor theory (g and s)","Charles Spearman"],["Primary mental abilities","L. L. Thurstone"],["PASS model","J. P. Das, Naglieri and Kirby"],["Structure of intellect","J. P. Guilford"]],x=>`${x[0]} theory of intelligence was given by:`,x=>`${x[1]} proposed:`);
tf("soc",8,[["Chipko movement","Saving forests in Uttarakhand"],["Narmada Bachao Andolan","Against displacement by the Sardar Sarovar dam"],["Self-Respect Movement","Against caste hierarchy in Tamil Nadu"],["Satyashodhak Samaj","Jyotiba Phule's movement for lower castes"]],x=>`${x[0]} is associated with:`,x=>`Which movement: ${x[1]}?`);
tf("soc",1,[["Sanskritisation","M. N. Srinivas"],["Dominant caste","M. N. Srinivas"],["Homo Hierarchicus","Louis Dumont"],["Racial theory of caste","G. S. Ghurye"]],x=>`The concept/book "${x[0]}" is associated with:`);
tf("bst",1,[["Unity of command","One employee, one boss"],["Unity of direction","One head, one plan for a group of activities"],["Scalar chain","Formal line of authority from top to bottom"],["Esprit de corps","Team spirit"],["Equity","Fairness and kindness to workers"],["Division of work","Specialisation"]],x=>`Fayol's principle "${x[0]}" means:`,x=>`Which principle: ${x[1]}?`);
tf("bst",9,[["Treasury bill","Money market instrument issued by RBI for the government"],["Commercial paper","Short-term unsecured promissory note by companies"],["Call money","Overnight borrowing between banks"],["Certificate of deposit","Bearer instrument issued by banks"]],x=>`A ${x[0]} is:`,x=>`Which instrument: ${x[1]}?`);
})();
(function(){function hs(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function M(ch,d,q,o,sol){const k=hs(q)%4,opts=o.slice(1);opts.splice(k,0,o[0]);return [ch,"mcq",d,q,opts,k,sol]}
XADD("soc",[
M(0,2,"The National Population Policy 2000 aimed at a stable population by:",["2045","2000","2020","2100"],"Long-term goal of population stabilisation by 2045."),
M(0,2,"Birth rate is the number of live births per:",["1000 people in a year","100 people","10,000 people","1000 women only"],"Crude birth rate."),
M(1,2,"A caste system in which status is fixed by birth is an example of:",["Ascribed status","Achieved status","Social mobility","Class"],"Status given at birth."),
M(2,2,"The Constitution (Scheduled Tribes) Order is linked to which Article?",["342","17","15","341"],"Article 341 for Scheduled Castes, 342 for Scheduled Tribes."),
M(2,2,"Who wrote 'Annihilation of Caste'?",["B. R. Ambedkar","Jyotiba Phule","Periyar","Gandhi"],"Written in 1936."),
M(3,2,"The idea of a 'nation-state' means:",["A state that claims to represent one nation","A city","A tribe","A federation of countries"],"Political unit tied to a national identity."),
M(4,2,"Industrialisation in colonial India first took place mainly in:",["Port cities like Bombay, Calcutta and Madras","Villages","Hill stations","Forests"],"Linked to trade and colonial needs."),
M(5,2,"Modernisation includes:",["Shift from tradition to rational, scientific outlook","Return to old customs","Caste rigidity","Joint families only"],"A broad process of social change."),
M(6,2,"The practice of agricultural labourers moving from place to place for work is called:",["Circulation of labour (migrant labour)","Sanskritisation","Westernisation","Land reform"],"Seasonal migration."),
M(7,2,"The 'Bombay textile strike' of 1982 was led by:",["Datta Samant","Ambedkar","Gandhi","Medha Patkar"],"A prolonged mill workers' strike."),
M(8,2,"Which is a 'new social movement'?",["Environmental movement","Trade union strike for wages","Peasant revolt over rent","Freedom struggle"],"Focus on quality of life and identity.")]);})();
