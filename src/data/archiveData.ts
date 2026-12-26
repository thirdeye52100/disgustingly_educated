import type { ArchiveTopicItem } from '../types';

export const ROUTE_188_BEAT_TEMPLATES = {
  novel: [
    'Concrete 1998 sensory anchor within first 3 sentences (temperature, radio/cassette, road texture)',
    'Subtext mismatch: what Janie/Oliver talk about vs. what actually hurts underneath',
    'One physical object in the car or room shifts hands or changes emotional meaning',
    'Scene ends on an irreversible micro-turn or unspoken decision (no summary wrap-up)',
  ],
  screenplay: [
    'SLUGLINE establishes exact 1998 time-of-day & South GA / Gulf / East TX geography',
    'Visual action blocks <= 4 lines—show internal contradiction strictly through behavior, zero unfilmable interior monologue',
    'Enter scene late, exit early: cut first 2 polite lines of greeting',
    'Visual or sonic button cutting cleanly into the next highway mile',
  ],
  prompt: [
    'Zero abstract emotion nouns ("sadness", "fear", "anger")—render feeling in things only',
    'Ground the camera in one specific Southern room, porch, or roadside stop',
    'Read final paragraph aloud to test cadence and cut throat-clearing adjectives',
  ],
};

export const WEEKLY_CRAFT_PROMPTS = [
  {
    id: 'cp-01',
    title: 'Feeling in Extremes, in Things Only',
    source: 'Workshop Craft Exercise · A2',
    prompt:
      'Write a 250–400 word 1998 scene between Janie and Oliver at a rural Georgia gas pump or late-night diner where intense longing or resentment is conveyed strictly through objects, coins, heat, and physical distance—without naming a single emotion word.',
  },
  {
    id: 'cp-02',
    title: 'Blue in the Rearview (1998)',
    source: 'Archive Prompt · Nov 17',
    prompt:
      'Draft the moment South Georgia pine line drops out of the rearview mirror crossing west: what detail makes turning back feel impossible?',
  },
  {
    id: 'cp-03',
    title: 'Subtext Over the Map',
    source: 'Workshop Week 4 · Scene & Subtext',
    prompt:
      'Two people argue over a folded 1998 Rand McNally paper highway map while actually arguing over who broke a promise first.',
  },
  {
    id: 'cp-04',
    title: 'How Place Builds Character',
    source: 'Workshop Craft Exercise · A1 (Morrison Lens)',
    prompt:
      'Introduce a small town along Route 188 through one local contradiction—a landmark, store sign, or habit everyone inside town understands and outsiders misread.',
  },
];

// Complete Oct 27 – Dec 26, 2026 topic index from Daily_Reps_Topics.pdf (15 pages)
export const OCT_DEC_ARCHIVE_TOPICS: ArchiveTopicItem[] = [
  // GRC Early ISC2 CC
  { id: 'arc-grc-01', category: 'GRC (Early ISC2 CC)', postedDate: 'Oct 27–30', title: 'ISC2 CC Domain 1 · Security Principles (Sessions 1–4)' },
  { id: 'arc-grc-02', category: 'GRC (Early ISC2 CC)', postedDate: 'Oct 31–Nov 2', title: 'ISC2 CC Domain 2 · BC/DR & Incident Response (Sessions 1–3)' },
  { id: 'arc-grc-03', category: 'GRC (Early ISC2 CC)', postedDate: 'Nov 3–5', title: 'ISC2 CC Domain 3 · Access Controls (Sessions 1–3)' },
  { id: 'arc-grc-04', category: 'GRC (Early ISC2 CC)', postedDate: 'Nov 6–8', title: 'ISC2 CC Domain 4 · Network Security (Sessions 1–3)' },
  { id: 'arc-grc-05', category: 'GRC (Early ISC2 CC)', postedDate: 'Nov 9–10', title: 'ISC2 CC Domain 5 · Security Operations (Sessions 1–2)' },

  // Writing Prompts & Workshop Archive
  { id: 'arc-wr-01', category: 'Writing & Craft Syllabus', postedDate: 'Nov 16', title: 'Prompt: What the waiting sounds like' },
  { id: 'arc-wr-02', category: 'Writing & Craft Syllabus', postedDate: 'Nov 17', title: 'Prompt: Blue in the Rearview' },
  { id: 'arc-wr-03', category: 'Writing & Craft Syllabus', postedDate: 'Nov 18', title: 'Prompt: The Face Before the Door' },
  { id: 'arc-wr-04', category: 'Writing & Craft Syllabus', postedDate: 'Nov 19', title: 'Prompt: Who’s Hosting Thanksgiving' },
  { id: 'arc-wr-05', category: 'Writing & Craft Syllabus', postedDate: 'Nov 20', title: 'Prompt: Just a Trim' },
  { id: 'arc-wr-06', category: 'Writing & Craft Syllabus', postedDate: 'Nov 21', title: 'Prompt: The Night Before the Feast' },
  { id: 'arc-wr-07', category: 'Writing & Craft Syllabus', postedDate: 'Nov 22', title: 'Prompt: To the One Who Kept Quiet' },
  { id: 'arc-wr-08', category: 'Writing & Craft Syllabus', postedDate: 'Nov 23', title: 'Prompt: What the Court Said About Her Door' },
  { id: 'arc-wr-09', category: 'Writing & Craft Syllabus', postedDate: 'Nov 23–29', title: 'Craft Week 1: Orientation — The Notebook & Concrete Image (A1: Morrison’s Bottom; A2: Feeling in Things Only)' },
  { id: 'arc-wr-10', category: 'Writing & Craft Syllabus', postedDate: 'Syllabus', title: 'Craft Weeks 2–12: Character/Desire, POV/Psychic Distance, Subtext, Re-vision, Poetry, CNF, Place & the South, Screenwriting' },

  // Law & Court Cases (Page 4)
  { id: 'arc-law-01', category: 'Law & Landmark Cases', postedDate: 'Oct 31', title: 'FERPA Educational Privacy — Owasso ISD v. Falvo' },
  { id: 'arc-law-02', category: 'Law & Landmark Cases', postedDate: 'Nov 1', title: 'Fourth Amendment Cell Phone Searches — Riley v. California' },
  { id: 'arc-law-03', category: 'Law & Landmark Cases', postedDate: 'Nov 2', title: 'Title VII Disparate Impact — Griggs v. Duke Power Co.' },
  { id: 'arc-law-04', category: 'Law & Landmark Cases', postedDate: 'Nov 3', title: 'Computer Fraud and Abuse Act (CFAA) — Van Buren v. United States' },
  { id: 'arc-law-05', category: 'Law & Landmark Cases', postedDate: 'Nov 4', title: 'First Amendment Student Speech — Tinker v. Des Moines' },
  { id: 'arc-law-06', category: 'Law & Landmark Cases', postedDate: 'Nov 5', title: 'Fourteenth Amendment Restrictive Covenants — Shelley v. Kraemer' },
  { id: 'arc-law-07', category: 'Law & Landmark Cases', postedDate: 'Nov 6', title: 'Sixth Amendment Right to Counsel — Gideon v. Wainwright' },
  { id: 'arc-law-08', category: 'Law & Landmark Cases', postedDate: 'Nov 7', title: 'Equal Protection in Jury Selection — Batson v. Kentucky' },
  { id: 'arc-law-09', category: 'Law & Landmark Cases', postedDate: 'Nov 8', title: 'Interracial Marriage & Due Process/Equal Protection — Loving v. Virginia' },
  { id: 'arc-law-10', category: 'Law & Landmark Cases', postedDate: 'Nov 9', title: 'FTC Act Section 5 Data Security Enforcement — FTC v. Wyndham Worldwide Corp.' },
  { id: 'arc-law-11', category: 'Law & Landmark Cases', postedDate: 'Nov 10', title: 'Fifth Amendment Custodial Interrogation — Miranda v. Arizona' },
  { id: 'arc-law-12', category: 'Law & Landmark Cases', postedDate: 'Nov 11', title: 'Equal Protection & College Admissions — SFFA v. Harvard' },
  { id: 'arc-law-13', category: 'Law & Landmark Cases', postedDate: 'Nov 12', title: 'Fourth Amendment Cell-Site Location Records — Carpenter v. United States' },
  { id: 'arc-law-14', category: 'Law & Landmark Cases', postedDate: 'Nov 13', title: 'GDPR Article 17 Right to Erasure — Google Spain v. AEPD (C-131/12)' },
  { id: 'arc-law-15', category: 'Law & Landmark Cases', postedDate: 'Nov 14', title: 'Equal Protection in Graduate Law Education — Sweatt v. Painter' },
  { id: 'arc-law-16', category: 'Law & Landmark Cases', postedDate: 'Nov 15', title: 'Tribal Sovereignty vs. State Power — Worcester v. Georgia' },
  { id: 'arc-law-17', category: 'Law & Landmark Cases', postedDate: 'Nov 16', title: 'Title IX Peer Harassment Liability — Davis v. Monroe County Board of Ed.' },
  { id: 'arc-law-18', category: 'Law & Landmark Cases', postedDate: 'Nov 17', title: 'Fourth Amendment Exclusionary Rule — Mapp v. Ohio' },
  { id: 'arc-law-19', category: 'Law & Landmark Cases', postedDate: 'Dec 1', title: 'First Amendment Press Freedom & Actual Malice — NY Times Co. v. Sullivan' },

  // Money (Page 5)
  { id: 'arc-mon-01', category: 'Money & Personal Finance', postedDate: 'Oct 31', title: 'Credit: Daily periodic rate & how credit card interest compounds' },
  { id: 'arc-mon-02', category: 'Money & Personal Finance', postedDate: 'Nov 1', title: 'Business: Self-employment tax mechanics on LLC net profits' },
  { id: 'arc-mon-03', category: 'Money & Personal Finance', postedDate: 'Nov 2', title: 'Retirement: Traditional pre-tax vs. Roth after-tax tradeoffs' },
  { id: 'arc-mon-04', category: 'Money & Personal Finance', postedDate: 'Nov 3', title: 'Index Funds: How a 1% expense ratio compounds drag over 30 years' },
  { id: 'arc-mon-05', category: 'Money & Personal Finance', postedDate: 'Nov 4', title: 'Taxes: Marginal vs. effective tax rates (why raises never lower net pay)' },
  { id: 'arc-mon-06', category: 'Money & Personal Finance', postedDate: 'Nov 5', title: 'Banking: FDIC/NCUA deposit coverage & real APY mechanics' },
  { id: 'arc-mon-07', category: 'Money & Personal Finance', postedDate: 'Nov 6', title: 'Business: Quarterly estimated taxes balancing a W-2 paycheck + LLC' },
  { id: 'arc-mon-08', category: 'Money & Personal Finance', postedDate: 'Nov 7', title: 'Debt Payoff: Mathematical Avalanche vs. Behavioral Snowball' },
  { id: 'arc-mon-09', category: 'Money & Personal Finance', postedDate: 'Nov 8', title: 'Economics: Purchasing power inflation vs. nominal and real returns' },
  { id: 'arc-mon-10', category: 'Money & Personal Finance', postedDate: 'Nov 10', title: 'Retirement: Governmental/University 457(b) early-access advantage' },

  // Black American History (Page 6)
  { id: 'arc-bah-01', category: 'Black American History', postedDate: 'Nov 3', title: 'Fort Mose (1738): Free Black sanctuary town in Spanish Florida predating the Underground Railroad' },
  { id: 'arc-bah-02', category: 'Black American History', postedDate: 'Nov 4', title: 'Antebellum Georgia Free Person of Color registries & guardianship laws' },
  { id: 'arc-bah-03', category: 'Black American History', postedDate: 'Nov 5', title: 'Lewis Latimer: Patent draftsman for Bell’s telephone & carbon-filament electric lighting pioneer' },
  { id: 'arc-bah-04', category: 'Black American History', postedDate: 'Nov 6', title: 'Nicodemus, Kansas (1877): Exoduster Black homesteaders on the High Plains' },
  { id: 'arc-bah-05', category: 'Black American History', postedDate: 'Nov 7', title: 'The Original 33 (1868): Georgia’s first Black Reconstruction legislators expelled and fought back' },
  { id: 'arc-bah-06', category: 'Black American History', postedDate: 'Nov 8', title: 'The Fisk Jubilee Singers (1871): Concert tour preserving spirituals and saving Fisk University' },
  { id: 'arc-bah-07', category: 'Black American History', postedDate: 'Nov 9', title: 'Black Seminole Scouts: Four Congressional Medals of Honor & broken land promises' },
  { id: 'arc-bah-08', category: 'Black American History', postedDate: 'Nov 10', title: 'Tallahassee 1956 Bus Boycott: Carpool convictions & church infiltration' },
  { id: 'arc-bah-09', category: 'Black American History', postedDate: 'Nov 11', title: 'Oscar Micheaux’s Within Our Gates (1920): Censorship battles & single surviving print found in Madrid' },
  { id: 'arc-bah-10', category: 'Black American History', postedDate: 'Nov 12', title: 'Ellen & William Craft: 1848 Macon escape and their Woodville Cooperative Farm School in Georgia' },
  { id: 'arc-bah-11', category: 'Black American History', postedDate: 'Nov 13', title: 'Freedman’s Savings & Trust Registers: Financial collapse leaving priceless genealogical records' },
  { id: 'arc-bah-12', category: 'Black American History', postedDate: 'Nov 14', title: 'Alice Ball (1915): Chaulmoogra oil injectable leprosy treatment & reclaiming stolen credit' },
  { id: 'arc-bah-13', category: 'Black American History', postedDate: 'Nov 15', title: 'Hog Hammock (Hogg Hummock), Sapelo Island: Geechee land consolidation & modern zoning fight' },
  { id: 'arc-bah-14', category: 'Black American History', postedDate: 'Nov 16', title: 'George Henry White (1901): Farewell speech of the last post-Reconstruction Black Congressman for 28 years' },
  { id: 'arc-bah-15', category: 'Black American History', postedDate: 'Nov 17', title: 'Thomas A. Dorsey ("Georgia Tom" from Villa Rica): From barrelhouse blues to founding modern gospel' },
  { id: 'arc-bah-16', category: 'Black American History', postedDate: 'Nov 18', title: 'Cherokee Freedmen: 1866 treaty citizenship rights broken and restored in 2017 federal ruling' },
  { id: 'arc-bah-17', category: 'Black American History', postedDate: 'Nov 19', title: 'Elizabeth Jennings Graham (1854): NYC Third Avenue streetcar desegregation lawsuit (represented by young Chester Arthur)' },
  { id: 'arc-bah-18', category: 'Black American History', postedDate: 'Nov 24', title: 'Hattie McDaniel Off Screen: Winning the 1945 Sugar Hill restrictive-covenant fight & the missing Oscar plaque' },
  { id: 'arc-bah-19', category: 'Black American History', postedDate: 'Nov 25', title: 'King of England’s Soldiers (1782–1787): Armed maroon settlement at Bear Creek in the Savannah River swamps' },
  { id: 'arc-bah-20', category: 'Black American History', postedDate: 'Dec 1', title: '1850/1860 Slave Schedules & Crossing Genealogy’s 1870 Census Brick Wall' },
  { id: 'arc-bah-21', category: 'Black American History', postedDate: 'Dec 2', title: 'Garrett Morgan: 1916 Lake Erie tunnel rescue with his safety hood & three-position traffic signal' },
  { id: 'arc-bah-22', category: 'Black American History', postedDate: 'Dec 3', title: 'Robert Hungerford School Land: How Eatonville’s historic vocational campus acres were eroded' },
  { id: 'arc-bah-23', category: 'Black American History', postedDate: 'Dec 4', title: 'Josiah T. Walls: Florida’s first Black US Representative & contested Reconstruction elections' },

  // Psychology, Human Body, Geography, Astronomy (Pages 6–7)
  { id: 'arc-sci-01', category: 'Psychology & Human Body', postedDate: 'Nov 30–Dec 2', title: 'Psychology Lessons 1–2: Empirical method vs. hindsight bias; Correlation vs. Experimental Causation' },
  { id: 'arc-sci-02', category: 'Psychology & Human Body', postedDate: 'Nov 8–17', title: 'Cardiovascular Series (5 parts): Four chambers, valves/lub-dub, SA node electrical spark, vascular pressure & coronary arteries' },
  { id: 'arc-sci-03', category: 'Psychology & Human Body', postedDate: 'Nov 19 & Dec 20', title: 'Hematology Series: Erythrocytes (hemoglobin red discs) & Leukocytes (immune patrol)' },
  { id: 'arc-geo-01', category: 'Geography & Astronomy', postedDate: 'Nov 13–25', title: 'Geography Lessons 1–6: South GA/FL line, Map Scale/Legend, Thomasville Lat/Long, SE Capitals, 4 US Regions, 4 Great Rivers' },
  { id: 'arc-geo-02', category: 'Geography & Astronomy', postedDate: 'Nov 13–Dec 5', title: 'Astronomy Lessons 1–5: Cosmic Address, Tidal Locking & Lunar Phases, Eclipses/Nodes, Axial Tilt Seasons, Mercury Solar Day' },

  // Music Room, Nature, Facts, Ponder & Creative Studio (Pages 8–15)
  { id: 'arc-mus-01', category: 'Music Room', postedDate: 'Nov 16–30', title: 'Featured Artists: Cab Calloway (Nov 16) · Scott Joplin & Ragtime Form (Nov 23) · The Fisk Jubilee Singers (Nov 30)' },
  { id: 'arc-nat-01', category: 'Natural History (Animals & Plants)', postedDate: 'Oct–Dec', title: '23 Creatures Logged: Axolotl, Shoebill, Mantis Shrimp, Gopher Tortoise, Coelacanth, Florida Manatee, Eastern Indigo Snake, Hoatzin, Naked Mole-Rat & more' },
  { id: 'arc-nat-02', category: 'Natural History (Animals & Plants)', postedDate: 'Oct–Dec', title: '7 Ethnobotanical Plants: Sweet Wormwood (artemisinin), American Beautyberry, Sacred Lotus, African Baobab, Madagascar Periwinkle, Benne (Sesame), White-Topped Pitcher Plant' },
  { id: 'arc-fac-01', category: 'Daily Facts & Ponder Archive', postedDate: 'Oct 27–Dec 15', title: '33 Logged Facts: Bessie Coleman (1921 FAI license), Onesimus (1716 smallpox inoculation), Juliette Gordon Low (Savannah), 1735 Georgia slavery ban, St. Augustine (1565), Shannon Number, Seikilos Epitaph, Wood Frogs & more' },
  { id: 'arc-pon-01', category: 'Daily Facts & Ponder Archive', postedDate: 'Oct 31–Nov 20', title: '20 Philosophical Ponder Prompts: Ring of Gyges solitude, Ship of Theseus habits, Aristotle’s akrasia vs. impetuosity, Rawls’s veil of ignorance & attention' },
  { id: 'arc-stu-01', category: 'Creative Studio & Soulaan Archive', postedDate: 'Nov 9–Dec 26', title: '46 Visual Design Prompts: Editorial covers ("Sweat", "The Monkey’s Paw", "Simplify", "Issue One: A Hidden Life", "Vindicated", "Peace Offering", "The Light Comes Back"), Brodovitch & Irving Penn studies, YCH Cosmetics & Top Notch Cleaning identity reps' },
];
