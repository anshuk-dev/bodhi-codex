import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-dalit-antecedents-arc',
    title: 'From Madras Paraiyar Reclamation to Nagpur 1956',
    subfield: 'south-asian-dalit-antecedents',
    arcSummary:
      'Traces how subaltern anti-caste Buddhism crystallized six decades before Ambedkar’s 1956 conversion through Tamil, Telugu/Madras, Goan, and North Indian networks.',
    synthesisTakeaway:
      'Navayāna was not an isolated 1956 improvisation; it stood atop a fifty-eight-year South Asian subaltern Buddhist infrastructure linking Madras, Colombo, Lucknow, and Bombay.',
    linkedConceptIds: [
      'iyothee-thass-sakya-buddhism',
      'purva-bauddha-historiography',
      'lakshmi-narasu-essence',
      'kosambi-social-buddhism',
      'bodhanand-kausalyayan-lineage',
    ],
    steps: [
      {
        stepNumber: 1,
        label: '1898 Sakya Buddhist Society (Madras)',
        thinkerOrText: 'Iyothee Thass (C. Ayodhya Dasa Pandithar)',
        claim: 'Tamil Dalits are Pūrva Bauddhas ("original Buddhists") degraded for resisting Brahmanical priestcraft; embracing Buddhism restores ancestral dignity.',
        transitionWhy: 'Created non-Brahmanical rituals, schools, and Tamil weekly Oru Paisa Tamilan (1907), inspiring urban Dalit intellectuals across South India.',
      },
      {
        stepNumber: 2,
        label: '1907 Rationalist-Scientific Synthesis',
        thinkerOrText: 'P. Lakshmi Narasu, The Essence of Buddhism',
        claim: 'Buddhism is a non-theistic, anti-caste, empirically grounded moral philosophy compatible with modern science.',
        transitionWhy: 'Provided Ambedkar (who reprinted Narasu’s work in 1948) with a rigorous anti-supernatural philosophical lexicon.',
      },
      {
        stepNumber: 3,
        label: '1916–1940 North & West Indian Bridges',
        thinkerOrText: 'Bodhanand Mahasthavir & Dharmananda Kosambi',
        claim: 'Bodhanand mobilized Mūlnivāsī Dalit Buddhists in Lucknow (1916), while Kosambi’s Bhagavān Buddha (1940) recovered the historical Buddha confronting the Rohiṇī water war.',
        transitionWhy: 'Supplied both institutional monastic solidarity and the exact textual narrative Ambedkar used in Book I of The Buddha and His Dhamma.',
      },
      {
        stepNumber: 4,
        label: '1956 Deekshabhoomi Synthesis',
        thinkerOrText: 'B. R. Ambedkar & U Chandramani Mahasthavir',
        claim: 'Half a million converts unite canonical Tiśaraṇa–Pañcaśīla with anti-caste 22 Vows, turning regional antecedents into an all-India emancipatory movement.',
        transitionWhy: 'Consolidated subaltern anti-caste rationalism into the global fourth vehicle: Navayāna.',
      },
    ],
  },
  {
    id: 'chain-chaturvarnya-demolition',
    title: 'Thirty-Year Deconstruction of Chaturvarnya (1916–1956)',
    subfield: 'critique-of-chaturvarnya',
    arcSummary:
      'Follows Ambedkar’s escalation from sociological diagnosis of endogamy to burning the Manusmṛti, calling to dynamite Śāstric authority, and reconstructing caste history.',
    synthesisTakeaway:
      'Because Chaturvarnya is structurally stabilized by endogamy, graded inequality, and sacred Śāstric authority, partial "reform" preserves its foundation; only structural exit and annihilation suffice.',
    linkedConceptIds: [
      'caste-as-enclosed-class',
      'division-of-labourers',
      'graded-inequality',
      'manusmriti-riddles-critique',
      'broken-men-untouchability',
    ],
    steps: [
      {
        stepNumber: 1,
        label: '1916 Sociological Mechanism',
        thinkerOrText: 'Castes in India (Columbia Seminar)',
        claim: 'Endogamy superimposed upon exogamy creates caste as an "enclosed class," enforced via sati, enforced widowhood, and child marriage.',
        transitionWhy: 'Exposes caste as a reproducible social technology controlling women and marriage rather than racial biology.',
      },
      {
        stepNumber: 2,
        label: '1927 Ritual Break at Mahad',
        thinkerOrText: 'Mahad Satyagraha & Burning of Manusmṛti',
        claim: 'Publicly asserting water rights (March) and burning the Manusmṛti (Dec 25) declares Dharmaśāstra inequality legally and morally illegitimate.',
        transitionWhy: 'Demonstrated that upper-caste reformists would defend sacred texts even against basic human civic access.',
      },
      {
        stepNumber: 3,
        label: '1936 Philosophical Knockout',
        thinkerOrText: 'Annihilation of Caste',
        claim: 'Caste is a division of *labourers*, destroys social endosmosis, rests on Śāstric "rules" rather than moral "principles," and therefore requires repudiating the Vedas and Śāstras.',
        transitionWhy: 'Provoked Gandhi’s defense of varṇa and clarified why temple-entry reform cannot cure Chaturvarnya.',
      },
      {
        stepNumber: 4,
        label: '1946–1955 Historical & Scriptural Autopsy',
        thinkerOrText: 'Who Were the Shudras?, The Untouchables, Riddles in Hinduism',
        claim: 'Śūdras were degraded Kṣatriyas; Untouchables were Broken Men penalized for anti-Brahmanical/Buddhist allegiance and beef-eating; Purāṇic myths are riddled with moral contradictions.',
        transitionWhy: 'Completed the historical and rational case that emancipation requires leaving Hinduism for Saddhamma.',
      },
    ],
  },
  {
    id: 'chain-yeola-to-22-vows',
    title: 'From Yeola Declaration (1935) to Nagpur 22 Vows (1956)',
    subfield: 'nagpur-conversion-22-vows',
    arcSummary:
      'Maps the 21-year strategic, philosophical, and ritual discipline bridging Ambedkar’s 1935 vow to leave Hinduism and the 1956 Deekshabhoomi initiation.',
    synthesisTakeaway:
      'The 21-year gap between Yeola and Nagpur was not hesitation—it was the deliberate labor of building India’s constitutional safeguards first and crafting an intellectually bulletproof Buddhist liturgy.',
    linkedConceptIds: [
      'yeola-declaration-1935',
      'chandramani-mahasthavir-initiation',
      'twenty-two-vows',
      'civic-anti-brahmanic-vows',
      'prabuddha-bharat-vision',
    ],
    steps: [
      {
        stepNumber: 1,
        label: '1935 Yeola & 1936 Mukti Kon Pathe?',
        thinkerOrText: 'Yeola Conference & Mahar Parishad Speech',
        claim: 'Ambedkar vows not to die a Hindu and argues conversion provides both material solidarity and psychological liberation from internalized inferiority.',
        transitionWhy: 'Opened comparative scrutiny of Sikhism, Christianity, Islam, and Buddhism.',
      },
      {
        stepNumber: 2,
        label: '1948–1950 Constitutional & Philosophical Filtering',
        thinkerOrText: 'Narasu Preface (1948) & "Buddha and the Future of His Religion" (1950)',
        claim: 'Buddhism alone satisfies the three tests of modern religion: morality as essence, reason/science, and Liberty-Equality-Fraternity—plus it is indigenous to India.',
        transitionWhy: 'Avoided foreign-religion stigma while grounding Dalit liberation in India’s deepest anti-caste heritage.',
      },
      {
        stepNumber: 3,
        label: 'Oct 14, 1956 Two-Stage Deekshabhoomi Rite',
        thinkerOrText: 'U Chandramani Mahasthavir & B. R. Ambedkar',
        claim: 'Ambedkar receives Tiśaraṇa and Pañcaśīla from Kushinagar’s eldest monk, then administers Refuge, Precepts, and the 22 Vows to the mass congregation.',
        transitionWhy: 'Combined canonical Theravāda transmission with egalitarian lay self-determination.',
      },
      {
        stepNumber: 4,
        label: 'Dual Architecture of the 22 Vows',
        thinkerOrText: 'Bāīs Pratijñā (Vows 1–8 & 9–22)',
        claim: 'Vows 1–8 sever Hindu deities, Viṣṇu-avatāra co-optation, and Brahmin rituals; Vows 9–22 commit converts to equality, Eightfold Path, Pañcaśīla, and Saddhamma.',
        transitionWhy: 'Ensured converts did not merely add Buddha as one more caste-village deity.',
      },
    ],
  },
  {
    id: 'chain-four-hermeneutic-problems',
    title: 'How the Four Problems Reconstruct The Buddha and His Dhamma',
    subfield: 'buddha-and-his-dhamma',
    arcSummary:
      'Demonstrates the tight logical dependency linking Ambedkar’s four hermeneutic interventions across Books I–V of The Buddha and His Dhamma.',
    synthesisTakeaway:
      'Change the origin story of renunciation (Problem 1) and you automatically transform the diagnosis of suffering (Problem 2), the mechanics of moral responsibility (Problem 3), and the vocation of the Saṅgha (Problem 4).',
    linkedConceptIds: [
      'four-hermeneutic-problems',
      'rohini-water-renunciation',
      'social-dukkha-hermeneutic',
      'demystified-karma-rebirth',
      'bhikkhu-as-social-servant',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Problem 1: Social Conflict Over Water, Not Fear of Aging',
        thinkerOrText: 'TBHD Book I (Rohiṇī River Dispute)',
        claim: 'Siddhārtha goes into exile to avert war between Śākyas and Koliyas—anchoring his quest in social peace rather than existential dread of mortality.',
        transitionWhy: 'If the quest begins with social violence, the awakening must diagnose social exploitation.',
      },
      {
        stepNumber: 2,
        label: 'Problem 2: Socializing the Four Noble Truths',
        thinkerOrText: 'TBHD Introduction & Book II',
        claim: 'Traditional "life is all sorrow" sounds like paralyzing fatalism to oppressed castes; the Buddha’s real focus is ending human-created dukkha and greed-driven conflict.',
        transitionWhy: 'Requires proving that present suffering is remediable social causation, not deserved cosmic punishment.',
      },
      {
        stepNumber: 3,
        label: 'Problem 3: Severing Karma from Soul-Transmigration',
        thinkerOrText: 'TBHD Book IV, Part II',
        claim: 'Past-life karma determinism violates anattā and excuses untouchability; kamma governs moral-social consequences here and now, while rebirth is merely physical element recombination.',
        transitionWhy: 'Restores human agency to fight injustice today—requiring moral guides who engage society.',
      },
      {
        stepNumber: 4,
        label: 'Problem 4: Bhikkhu as Bahujanahitāya Social Servant',
        thinkerOrText: 'TBHD Book V ("The Sangha")',
        claim: 'The bhikkhu is not a self-absorbed meditator fleeing the world, but a disciplined educator cultivating Prajñā, Karuṇā, and Maitrī in public life.',
        transitionWhy: 'Completes the transition from ascetic escape to emancipatory Saddhamma.',
      },
    ],
  },
  {
    id: 'chain-buddha-marx-synthesis',
    title: 'Ambedkar’s Triangulation: Liberalism vs. Marxism vs. Navayāna',
    subfield: 'buddha-or-karl-marx',
    arcSummary:
      'Positions Ambedkar’s political thought across Western liberalism, Revolutionary Marxism, and Constitutional Maitrī.',
    synthesisTakeaway:
      'Pure liberalism secures formal Liberty without economic Equality; Marxism pursues Equality by destroying Liberty through dictatorship; only Constitutional Dhamma unites Liberty, Equality, and Fraternity.',
    linkedConceptIds: [
      'buddha-vs-marx-means',
      'sangha-voluntary-communism',
      'state-socialism-constitutionalism',
      'critique-of-proletarian-dictatorship',
      'constitutional-morality-fraternity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Critique of Possessive Liberalism',
        thinkerOrText: 'States and Minorities (1947) & Nov 25, 1949 Speech',
        claim: 'Formal political equality ("one man, one vote") without social and economic equality ("one man, one value") leaves the oppressed at the mercy of landlords and monopolists.',
        transitionWhy: 'Explains Ambedkar’s serious engagement with Marxian exploitation theory and State Socialism.',
      },
      {
        stepNumber: 2,
        label: 'Convergence with Marx on Ends',
        thinkerOrText: 'Buddha or Karl Marx (1956)',
        claim: 'Both the Buddha and Marx recognize systemic suffering/exploitation and diagnose unchecked private property as a primary driver of greed and class conflict.',
        transitionWhy: 'Demonstrated via the Saṅgha’s voluntary renunciation of private wealth (eight requisites).',
      },
      {
        stepNumber: 3,
        label: 'Divergence from Marx on Means',
        thinkerOrText: 'Buddha or Karl Marx (1956)',
        claim: 'Violent revolution and the dictatorship of the proletariat annihilate Liberty and never voluntarily wither away; coercion fails once state force withdraws.',
        transitionWhy: 'Forces a turn toward moral persuasion, constitutional law, and inner conversion.',
      },
      {
        stepNumber: 4,
        label: 'The Synthesis: Constitutional Maitrī',
        thinkerOrText: 'Oct 3, 1954 AIR Broadcast & Indian Preamble',
        claim: 'Liberty, Equality, and Fraternity—drawn from "my Master, the Buddha"—require both enforceable constitutional rights and the non-violent moral discipline of Maitrī.',
        transitionWhy: 'Establishes a democratic alternative to both laissez-faire inequality and Stalinist authoritarianism.',
      },
    ],
  },
  {
    id: 'chain-contemporary-navayana-scholarship',
    title: 'From Dismissal as "Neo-Buddhism" to Navayāna Philosophy',
    subfield: 'contemporary-navayana-debate',
    arcSummary:
      'Charts the evolution of scholarly and intra-Buddhist reception of Ambedkar’s Buddhism from 1957 polemics to 21st-century constructive philosophy.',
    synthesisTakeaway:
      'Dismissive early labels like "Ambedkarism" or "Neo-Buddhism" have yielded to rigorous philosophical engagement treating Navayāna as a fourth Yāna with coherent ethics, iconography, and textual genealogy.',
    linkedConceptIds: [
      'traditionalist-critique-vs-navayana',
      'navayana-visual-iconography',
      'naturalized-karma-gokhale',
      'rodrigues-civic-emancipation',
      'rathore-textual-genealogy',
    ],
    steps: [
      {
        stepNumber: 1,
        label: '1957–1960s Orthodox Skepticism',
        thinkerOrText: 'Maha Bodhi & Light of the Dhamma Reviewers',
        claim: 'Traditionalist reviewers faulted The Buddha and His Dhamma for dropping literal rebirth and traditional Four Noble Truths phrasing, dubbing it "Ambedkarism."',
        transitionWhy: 'Provoked ethnographic, artistic, and doctrinal defenses from both Dalit insiders and allies.',
      },
      {
        stepNumber: 2,
        label: '1970s–1990s Ethnographic & Iconographic Recognition',
        thinkerOrText: 'Eleanor Zelliot, Sangharakshita & Gary Tartakov',
        claim: 'Fieldwork proved Dalit conversion generated deep cultural autonomy, educational uplift, and a distinct visual/architectural Navayāna tradition.',
        transitionWhy: 'Shifted focus from whether Dalits were "orthodox" to how Navayāna functioned as living liberation.',
      },
      {
        stepNumber: 3,
        label: '2000s–2010s Philosophical & Textual Reconstruction',
        thinkerOrText: 'Valerian Rodrigues, Gail Omvedt, Pradeep Gokhale, Rathore & Verma',
        claim: 'Scholars uncovered the exact Pāli/Kosambi/Carus source-grid of TBHD, framed Navayāna as naturalized socio-moral Buddhism, and traced its civic emancipation.',
        transitionWhy: 'Established Ambedkar as a major global Buddhist philosopher alongside Kyoto School and Engaged Buddhism.',
      },
      {
        stepNumber: 4,
        label: '2020s Constitutional Maitrī & Pragmatist Retrieval',
        thinkerOrText: 'Aakash Singh Rathore (2020) & Scott Stroud (2023)',
        claim: 'Recent philosophy links Navayāna Maitrī directly to Indian constitutional Fraternity and Deweyan pragmatism as a living resource against authoritarian populism.',
        transitionWhy: 'Makes Navayāna central to contemporary global political and Buddhist philosophy.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-endogamy-enclosed-class',
    title: 'Endogamy as the Generative Mechanism of Caste',
    subfield: 'critique-of-chaturvarnya',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'Castes in India: Their Mechanism, Genesis and Development (1916/1917)',
    premises: [
      'P1: Pre-caste Indo-Aryan society consisted of fluid occupational classes (Brāhmaṇa, Kṣatriya, Vaiśya, Śūdra) superimposed upon exogamous clan (gotra) marriage rules.',
      'P2: A class becomes a permanent caste only when it encloses itself by forbidding marriage outside its boundary—superimposing endogamy over exogamy.',
      'P3: Strict endogamy creates demographic imbalances ("surplus women" and "surplus men" upon spouse death), which threatened the boundary if they married outside.',
      'P4: Therefore, priestly elites instituted sati, enforced ascetic widowhood, and child marriage to neutralize demographic surpluses, and other classes imitated this enclosure.',
    ],
    bridgeRule: 'Any institution whose structural boundary condition is strict endogamy—requiring patriarchal control of female sexuality to sustain numerical parity—is structurally a caste, regardless of skin color or profession.',
    conclusion: 'Caste is fundamentally an "enclosed class" sustained by endogamy and gender subordination, so inter-caste marriage and women’s emancipation strike at its structural core.',
    steelmanVersion: 'Far from reducing caste to biology or economics, Ambedkar identifies the exact social-reproductive mechanism (endogamy + gender policing) that locks hierarchy across generations.',
    classicObjection: 'Does this overlook economic land-holding, ritual purity taboos (Louis Dumont), or colonial census hardening as independent drivers of caste?',
    counterReply: 'Economic monopolies and purity taboos explain *why* elites wanted enclosure and *how* they justified it, but endogamy remains the necessary reproductive gatekeeper: without hereditary marriage closure, wealth and purity rules cannot freeze into birth-castes.',
    seminarDebateMove: 'Ask any "purely economic" theorist of caste: if class alone explains caste, why do poor Brahmins and wealthy Dalits still refuse intermarriage?',
    teachingAnalogy: 'Wealth is the water inside a swimming pool, but endogamy is the concrete wall that keeps the water from ever mixing with the surrounding lake.',
  },
  {
    id: 'arg-chaturvarnya-instability',
    title: 'Why Even Idealized "Worth-Based" Chaturvarnya Collapses',
    subfield: 'critique-of-chaturvarnya',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'Annihilation of Caste (1936), §§17–19',
    premises: [
      'P1: Defenders of idealized Chaturvarnya (such as Gandhi or the Ārya Samāj) claim varṇa should assign people to four compartments based on personal worth (guṇa-karma) rather than birth.',
      'P2: Assigning individuals by worth already presupposes a flexible, modern egalitarian system—making the rigid fourfold label-system (Brāhmaṇa, Kṣatriya, Vaiśya, Śūdra) completely redundant and misleading.',
      'P3: Moreover, no stable legal or social mechanism exists to strip status from an unworthy Brahmin’s child or force an empowered caste to relinquish inherited privilege without bloodshed.',
      'P4: Furthermore, Chaturvarnya reduces women to appendages of husbands’ varṇas and permanently deprives the Śūdra of knowledge, weapons, and property—producing systemic tyranny.',
    ],
    bridgeRule: 'A social design that collapses back into birth-privilege in practice, requires authoritarian policing to re-sort every generation, and denies education/self-defense to its base is both impracticable and vicious.',
    conclusion: 'Idealized Chaturvarnya is structurally incoherent: either it abandons fixed compartments altogether (ceasing to be varṇa) or it inevitably degenerates into birth-based caste oppression.',
    steelmanVersion: 'Ambedkar meets varṇa apologists on their *strongest* ground—even granting "varṇa by merit"—and proves the fourfold model itself is sociologically unworkable and tyrannical.',
    classicObjection: 'Could meritocratic testing every generation (like Plato’s Republic classes or civil-service exams) assign people fairly to the four varṇas?',
    counterReply: 'Human aptitudes do not neatly divide into four fixed hereditary archetypes, nor can a society label citizens "Śūdra" without reproducing contempt and blocking cross-occupation solidarity.',
    seminarDebateMove: 'Challenge varṇa-by-worth defenders with Ambedkar’s exact question: "If a Brahmin’s son turns out stupid and a Śūdra’s son brilliant, who has the police power to demote the Brahmin family?"',
    teachingAnalogy: 'Trying to keep the four-caste hierarchy while promising "merit promotion" is like keeping feudal titles of Duke and Serf and pretending an annual exam will peacefully swap their castles.',
  },
  {
    id: 'arg-political-vs-social-reform',
    title: 'Primacy of Social Emancipation Over Mere Political Independence',
    subfield: 'critique-of-chaturvarnya',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'Annihilation of Caste (1936), §§2–3; Constituent Assembly Speech (Nov 25, 1949)',
    premises: [
      'P1: Political constitutions depend on the underlying social morality and habits of mutual respect among citizens to operate justly.',
      'P2: A society fractured into graded castes denies fellow-feeling, treats lower castes as subhuman, and habitually uses social boycotts to crush dissent.',
      'P3: Merely transferring state power from British rulers to upper-caste elites without annihilating caste leaves the oppressed trapped under domestic social tyranny.',
    ],
    bridgeRule: 'Where social tyranny exercises harsher daily coercion than state law, political freedom without social democracy simply nationalizes upper-caste domination.',
    conclusion: 'Social reform and the annihilation of caste are necessary preconditions for genuine, durable political democracy—not secondary issues to be postponed until after independence.',
    steelmanVersion: 'Ambedkar is not anti-independence; he insists that Swaraj for a caste-ridden society becomes Brahmin-Bania Raj unless social and economic democracy accompany political freedom.',
    classicObjection: 'Did the Congress Socialists not argue that once British imperialism is overthrown, a sovereign Indian state can legislate away caste rapidly?',
    counterReply: 'Ambedkar points out in Annihilation of Caste (§2) that when the Social Conference died inside Congress, political reformers proved unwilling to risk upper-caste votes—and even post-1950 constitutional law remains sabotaged wherever social caste-consciousness reigns.',
    seminarDebateMove: 'Quote Ambedkar’s blunt retort to Indian Socialists: "Can you have economic revolution without first confronting the social monster of caste that divides workers against themselves?"',
    teachingAnalogy: 'Installing a democratic parliament on top of an unreformed caste hierarchy is like putting a Ferrari steering wheel onto a bullock cart with square wheels.',
  },
  {
    id: 'arg-narasu-thass-indigenous-rationalism',
    title: 'The Subaltern Anti-Caste Pedigree of Indian Buddhist Modernism',
    subfield: 'south-asian-dalit-antecedents',
    proponent: 'Iyothee Thass & P. Lakshmi Narasu',
    sourceWork: 'Oru Paisa Tamilan (1907–14) & The Essence of Buddhism (1907)',
    premises: [
      'P1: Colonial Orientalists and upper-caste Vedāntins often portrayed Indian religion as timelessly Hindu/Vedic while treating Buddhism as an extinct monastic asceticism.',
      'P2: Iyothee Thass’s Sakya Buddhist Society (1898) and Narasu’s Essence of Buddhism (1907) demonstrated within South India itself that Buddhism offered an indigenous, rationalist, anti-caste ethics.',
      'P3: Ambedkar explicitly reprinted Narasu’s book in 1948, echoing its anti-theistic, anti-soul, scientific-ethical framing.',
    ],
    bridgeRule: 'If a continuous subaltern rationalist Buddhist current existed in South India from 1898 onward and directly fed Ambedkar’s 1948–1956 work, Navayāna cannot be explained purely as Western colonial mimicry.',
    conclusion: 'Dalit Buddhism possesses an autonomous, indigenous anti-Brahmanical lineage predating Nagpur 1956 by nearly six decades.',
    steelmanVersion: 'Places Ambedkar inside a multi-generational South Asian subaltern counter-public rather than treating him as an isolated genius borrowing solely from Europe.',
    classicObjection: 'Did Iyothee Thass not cooperate with Henry Steel Olcott, a Western Theosophist?',
    counterReply: 'Yes tactically for Colombo connections in 1898, but Iyothee Thass sharply diverged from Olcott’s Hindu-sympathetic Theosophy—rejecting Vedic authority entirely and grounding his movement in Tamil Paraiyar egalitarian history.',
    seminarDebateMove: 'Ask critics who call Navayāna "purely Westernized" why Iyothee Thass was organizing Sakya Buddhist marriages in Royapettah and Kolar Gold Fields in 1898–1910.',
    teachingAnalogy: 'Ambedkar was not the first spark in dry grass—he connected a long-smoldering network of Madras and Lucknow embers into an all-India blaze.',
  },
  {
    id: 'arg-22-vows-double-movement',
    title: 'Why the 22 Vows Require Explicit Anti-Hindu Negation',
    subfield: 'nagpur-conversion-22-vows',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'Nagpur Conversion Address & The 22 Vows (Oct 14, 1956)',
    premises: [
      'P1: Purāṇic Brahmanism historically neutralized heterodox movements by absorbing their founders into its pantheon (most famously declaring the Buddha the ninth avatāra of Viṣṇu) while preserving caste.',
      'P2: Taking only classical Tiśaraṇa and Pañcaśīla without explicit repudiation of Hindu deities and Brahmin ritual leaves converts vulnerable to syncretic re-absorption into lower-caste Hindu status.',
      'P3: Vows 1–8 explicitly renounce Hindu deities, Viṣṇu-avatāra mythology (Vow 5), śrāddha rites, and Brahmin priests, while Vows 9–22 reconstruct positive Buddhist equality and ethics.',
    ],
    bridgeRule: 'Where an enveloping hierarchy excels at absorptive co-optation, genuine emancipation requires an explicit boundary-drawing negation (neti) paired with positive ethical reconstruction.',
    conclusion: 'Vows 1–8 are not gratuitous religious hostility; they are the necessary psychological and sociological firewall protecting Navayāna from caste co-optation.',
    steelmanVersion: 'Frames the 22 Vows as structural anti-hegemonic pedagogy rather than sectarian anger.',
    classicObjection: 'Does rejecting other religions’ deities violate Buddhist mettā/tolerance toward non-Buddhists?',
    counterReply: 'Notice the wording of Vows 1–8: converts renounce *worshipping* and *believing in* those hierarchical deities and caste rituals for themselves—they vow zero hatred toward neighbors while freeing their own consciousness from internalizing inferiority.',
    seminarDebateMove: 'Read Vow 5 aloud: "I do not and shall not believe that Lord Buddha was the incarnation of Vishnu. I believe this to be sheer madness and false propaganda." Ask why that specific mythological defense was indispensable.',
    teachingAnalogy: 'A former captive leaving a cult does not merely buy a new coat—they must explicitly cancel the old membership contract so recruiters cannot claim they never left.',
  },
  {
    id: 'arg-rohini-social-dukkha',
    title: 'From the Rohiṇī Water Dispute to Socialized Four Noble Truths',
    subfield: 'buddha-and-his-dhamma',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'The Buddha and His Dhamma (1957), Introduction & Books I–II',
    premises: [
      'P1: The traditional "Four Sights" legend implausibly claims a 29-year-old prince was wholly ignorant of old age, sickness, and death—making his renunciation look like an escapist reaction to universal biology.',
      'P2: Historical-commentarial evidence (via Kosambi) shows a concrete political crisis: the Śākya–Koliya war threat over the Rohiṇī River, where Siddhārtha opposed bloodshed and accepted exile.',
      'P3: If Siddhārtha renounced household life to uncover the roots of human conflict and greed-driven suffering, then the Four Noble Truths cannot be a fatalistic resignation to misery—they must diagnose craving/exploitation (taṇhā) as the curable cause of social dukkha.',
    ],
    bridgeRule: 'A foundational narrative determines the normative horizon of the philosophy it inaugurates; grounding parivrājā in anti-war conflict-resolution harmonizes the Dhamma with social emancipation.',
    conclusion: 'Replacing the Four Sights with the Rohiṇī dispute restores historical plausibility to Siddhārtha’s renunciation and rescues the Four Noble Truths from quietist pessimism.',
    steelmanVersion: 'Explains why Ambedkar’s revision in Book I was a rigorous philosophical prerequisite for his ethics in Books II–III, not an arbitrary literary flourish.',
    classicObjection: 'In the Ariyapariyesanā Sutta (MN 26), the Buddha himself describes seeking release from aging, sickness, and death—are the Four Sights not symbolically faithful to early Nikāya soteriology?',
    counterReply: 'Ambedkar does not deny biological aging/death exist; he argues that mythologizing them as a sheltered prince’s sudden shock obscures the Buddha’s urgent ethical focus on *preventable, human-inflicted suffering* (class conflict, war, cruelty) that Saddhamma can actually cure.',
    seminarDebateMove: 'Concede the MN 26 text on existential aging/death, then ask: "Why did Ambedkar fear that emphasizing existential sorrow to Indian Dalits would reinforce upper-caste preaching that suffering is inevitable?"',
    teachingAnalogy: 'If a patient is being beaten, telling them "all existence is pain, detach from your body" helps the assailant; diagnosing the *clash of greed* empowers stopping the beating.',
  },
  {
    id: 'arg-anatta-vs-punarjanma',
    title: 'The Anattā–Punarjanma Inconsistency Argument',
    subfield: 'buddha-and-his-dhamma',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'The Buddha and His Dhamma (1957), Book IV, Part II',
    premises: [
      'P1: The Buddha unequivocally rejected an eternal soul (ātman/attā) in the Anattalakkhaṇa Sutta and across the Nikāyas.',
      'P2: Traditional Indian karma-rebirth doctrine—especially as weaponized by Brahmanism to justify caste birth—presupposes an enduring moral subject carrying merit and demerit across lives.',
      'P3: Claiming an individual suffers untouchability today because of "past-life karma" contradicts anattā and paralyzes moral resistance to present injustice.',
      'P4: Therefore, authentic kamma must denote causal moral responsibility within this empirical life and shared society, while "rebirth" can coherently mean only the material recombination of the four physical elements.',
    ],
    bridgeRule: 'Where two inherited doctrines contradict each other and one serves as an ideological prop for caste oppression, philosophical fidelity to anattā and karuṇā demands revising the literalist rebirth doctrine.',
    conclusion: 'Rejection of soul-transmigration and past-life caste determinism is required by logical consistency with anattā as well as ethical solidarity.',
    steelmanVersion: 'Turns the tables on orthodox critics: Ambedkar argues *he* is the one taking anattā seriously, whereas karmic fatalism smuggles Ātman back in through the side door.',
    classicObjection: 'Classical Theravāda (Milindapañha, Visuddhimagga) explains rebirth *without* a permanent soul via conditioned consciousness-continuity (vijñāna-santāna)—like one flame lighting another.',
    counterReply: 'Ambedkar was aware of the "flame" metaphor (discussing Milindapañha’s conceptual tension in Book IV), yet judged that *any* doctrine linking present birth-station to past-life personal deeds remains empirically unverifiable and socially lethal in caste-stratified India.',
    seminarDebateMove: 'Distinguish carefully in debate: (a) classical Buddhism already rejects Ātman-transmigration; (b) Ambedkar goes one step further and rejects even *santāna*-rebirth as a moral-social hazard and scientific non-starter.',
    teachingAnalogy: 'Changing a fuel label from "permanent tank" to "flowing pipeline" doesn’t help if the pipeline is still used to charge newborn babies for debts allegedly incurred before they existed.',
  },
  {
    id: 'arg-dhamma-vs-religion',
    title: 'Why Modern Society Needs Dhamma While Rejecting Religion',
    subfield: 'dhamma-prajna-karuna-ethics',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'The Buddha and His Dhamma, Book III; "Buddha and the Future of His Religion" (1950)',
    premises: [
      'P1: "Religion" traditionally centers on personal salvation, belief in God, an immortal soul, infallible revelations, and ritual appeasement—which clash with science and breed priestly hierarchy.',
      'P2: Yet purely secular legalism without inner moral conscience fails because state police cannot monitor every human interaction ("law is the guardian of the few; morality must govern the many").',
      'P3: Dhamma (specifically Saddhamma) is pure social righteousness—right relations between human beings grounded in Prajñā, Karuṇā, and Maitrī, without God, soul, or superstition.',
    ],
    bridgeRule: 'A civilization requires an internalized moral bond beyond state coercion, yet modern reason cannot sustain supernatural dogma; only a non-theistic ethical Dhamma fulfills both conditions.',
    conclusion: 'Therefore, rejecting supernatural "religion" does not entail abandoning the sacred; humanity urgently needs *Dhamma* precisely because it rejects *Religion*.',
    steelmanVersion: 'Offers a third way beyond religious fundamentalism and flat bureaucratic secularism.',
    classicObjection: 'Without a divine judge or cosmic karmic afterlife, what motivates self-sacrifice when unethical behavior goes unpunished by human courts?',
    counterReply: 'Ambedkar grounds moral motivation in cultivated *Maitrī* (fellow-feeling), *Prajñā* (recognizing interdependent flourishing), and civic *Prabuddha* dignity—arguing that morality bought by heavenly bribery or hellish fear is mere prudence, not true virtue.',
    seminarDebateMove: 'Quote Ambedkar’s famous definition from Book III: "Morality in religion is only an appendage; in Dhamma, morality is God"—asking students what shifts when morality moves from periphery to center.',
    teachingAnalogy: 'Traditional religion is a leaky house where morality is kept in a back closet behind statues and rituals; Dhamma tears down the superstitious scaffolding and makes ethical solidarity the entire structure.',
  },
  {
    id: 'arg-buddha-over-marx-means',
    title: 'Superiority of Buddhist Moral Conversion Over Marxist Dictatorship',
    subfield: 'buddha-or-karl-marx',
    proponent: 'B. R. Ambedkar',
    sourceWork: 'Buddha or Karl Marx (Nov 20, 1956 Kathmandu Address / BAWS Vol. 3)',
    premises: [
      'P1: Both the Buddha and Karl Marx seek to abolish systemic exploitation and the misery caused by unchecked private property.',
      'P2: Marxist strategy employs violent class war and establishes a "dictatorship of the proletariat" to coerce equality from above.',
      'P3: Coerced compliance persists only as long as the violent state apparatus remains watching, and dictatorships historically entrench new bureaucratic tyrannies while destroying Liberty.',
      'P4: The Buddha’s strategy transforms human desire (lobha/taṇhā) through Pañcaśīla, Prajñā, Maitrī, and voluntary democratic Saṅgha norms—achieving enduring moral conversion alongside constitutional Equality.',
    ],
    bridgeRule: 'Means shape ends: methods that annihilate Liberty and rely on external terror cannot generate a free, fraternal society; only non-violent moral transformation paired with constitutional justice preserves all three ideals (Liberty, Equality, Fraternity).',
    conclusion: 'The Buddha’s path surpasses Marx’s because it pursues classless solidarity without sacrificing democratic Liberty or breeding perpetual state violence.',
    steelmanVersion: 'Refuses both anti-communist capitalist apologetics (Ambedkar agrees exploitation must end!) and Stalinist apologetics (insisting Liberty cannot be deferred).',
    classicObjection: 'Do entrenched propertied and upper-caste elites ever surrender power through moral persuasion alone without coercive pressure?',
    counterReply: 'Ambedkar does not rely on naive begging! He pairs Buddhist moral conversion with *Constitutional State Socialism* and organized democratic agitation (like Mahad)—using democratic law rather than extra-constitutional dictatorship as the instrument of structural change.',
    seminarDebateMove: 'Prevent the misreading that Ambedkar was an economic conservative: remind the room he endorsed *State Socialism* in 1947 while rejecting *proletarian dictatorship* in 1956.',
    teachingAnalogy: 'A police barricade keeps drivers from speeding only on that block; driver education and shared civic care make roads safe everywhere.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-chaturvarnya-audit',
    title: 'Sociological Audit of Caste & Chaturvarnya Apologetics',
    subfield: 'critique-of-chaturvarnya',
    purpose: 'Diagnose and dismantle common defenses of caste/varṇa ("division of labour," "merit by guṇa," "mere social custom") using Ambedkar’s analytical framework.',
    steps: [
      {
        phase: '1. Endogamy Test',
        operation: 'Check whether the social boundary enforces birth-group marriage closure and polices women’s autonomy.',
        edgeCaseFailure: 'Treating caste as purely economic class or skin-color prejudice misses the reproductive engine (endogamy) identified in 1916.',
      },
      {
        phase: '2. Labour vs. Labourers Inversion',
        operation: 'Verify whether roles are chosen freely by trained aptitude or assigned hereditarily with ritual stigma attached to the worker.',
        edgeCaseFailure: 'Accepting "varṇa as occupational guild" overlooks graded inequality and prohibition of occupational mobility.',
      },
      {
        phase: '3. Graded Inequality Check',
        operation: 'Map how each intermediate tier enjoys relative superiority over someone below it—preventing unified anti-caste solidarity.',
        edgeCaseFailure: 'Modeling caste as a simple binary (rich vs. poor) explains neither lower-caste rivalries nor why Chaturvarnya endures.',
      },
      {
        phase: '4. Scriptural Authority Audit',
        operation: 'Identify whether the hierarchy relies on sacred Śāstric infallibility ("religion of rules") rather than revisable ethical principles.',
        edgeCaseFailure: 'Condemning "bad practices" while preserving Vedic/Smṛti infallibility leaves the ideological generator intact.',
      },
    ],
    workedCase: {
      scenario: 'A speaker argues: "Ancient varṇa was simply a harmonious guild system based on temperament (guṇa-karma); only British colonialism rigidified it into caste."',
      diagnosis: 'Fails Steps 1–4: Manusmṛti and Puruṣasūkta codified birth-based privileges and Śūdra exclusion millennia before British rule; no mechanism ever demoted an unfit Brahmin by guṇa; and endogamy was policed by Dharmaśāstra long before colonial censuses.',
    },
    applyInDebateOrTeaching: 'Walk students step-by-step from *Castes in India* (endogamy) to *Annihilation of Caste* (division of labourers + Śāstric authority) so they never get sidetracked by idealized varṇa apologetics.',
  },
  {
    id: 'proto-tbhd-hermeneutic-check',
    title: 'The Four-Problem Hermeneutic Audit for The Buddha and His Dhamma',
    subfield: 'buddha-and-his-dhamma',
    purpose: 'Evaluate any controversial passage or editorial change in Ambedkar’s The Buddha and His Dhamma against his explicit methodological criteria.',
    steps: [
      {
        phase: '1. Source-Delta Identification',
        operation: 'Compare Ambedkar’s passage against its Pāli Nikāya, Kosambi, or Paul Carus source (using Rathore & Verma’s Critical Edition map).',
        edgeCaseFailure: 'Assuming Ambedkar "invented things out of ignorance" when he deliberately modified an existing canonical or commentarial text.',
      },
      {
        phase: '2. Map to the Four Problems',
        operation: 'Identify which of the Four Critical Problems (Renunciation, Four Truths pessimism, Karma/Rebirth vs. Anattā, Bhikkhu role) triggered the edit.',
        edgeCaseFailure: 'Judging an edit by purely philological antiquarianism without recognizing Ambedkar’s explicit normative filter.',
      },
      {
        phase: '3. Coherence with Anattā & Prajñā',
        operation: 'Test whether the rejected element smuggled in ātman, fatalism, or supernatural miracle-belief.',
        edgeCaseFailure: 'Confusing classical santāna-rebirth with Ambedkar’s pragmatic test of how karma functions socially in India.',
      },
    ],
    workedCase: {
      scenario: 'A graduate student complains that Ambedkar "falsified Buddhism" by making Siddhārtha leave home over the Rohiṇī River water dispute rather than the Four Sights.',
      diagnosis: 'Applying Steps 1–3: Ambedkar transparently flagged this as Problem #1 in his Introduction, drew the Rohiṇī dispute from commentarial/Jātaka sources via Kosambi (not ex nihilo), and did so to ground Dhamma in resolving human social conflict rather than fearing biological aging.',
    },
    applyInDebateOrTeaching: 'Always separate two distinct questions in seminar: (1) What did early Pāli compilers actually write? (2) Why did Ambedkar reconstruct it this way, and is his reconstruction internally coherent?',
  },
  {
    id: 'proto-dhamma-vs-religion-filter',
    title: 'Dhamma vs. Religion & Adharma Diagnostic Protocol',
    subfield: 'dhamma-prajna-karuna-ethics',
    purpose: 'Distinguish Ambedkar’s normative Saddhamma from both supernatural "Religion" and relativistic secularism.',
    steps: [
      {
        phase: '1. Supernatural Dependency Test',
        operation: 'Ask whether the belief relies on Creator God (Īśvara), immortal soul (ātman), infallible revelation, or miracles—if yes, classify as Religion / Adharma.',
        edgeCaseFailure: 'Treating all anti-theism as moral nihilism.',
      },
      {
        phase: '2. Rules vs. Principles Test',
        operation: 'Determine whether the norm demands blind ritual compliance (Rules) or reflective ethical responsibility (Principles).',
        edgeCaseFailure: 'Equating Buddhist Pañcaśīla with arbitrary Hindu caste-taboos; Śīla serves Prajñā and Maitrī.',
      },
      {
        phase: '3. Barrier-Breaking & Maitrī Test',
        operation: 'Verify whether the practice actively breaks down caste/class barriers and cultivates Karuṇā + Maitrī across adversaries.',
        edgeCaseFailure: 'Reducing Dhamma to private mindfulness meditation detached from justice.',
      },
    ],
    workedCase: {
      scenario: 'A modern mindfulness program teaches breath awareness to increase corporate productivity while remaining silent on caste/labor exploitation.',
      diagnosis: 'Passes Step 1 (non-theistic), but fails Steps 2–3: stripped of Prajñā-critique of greed and social Maitrī, isolated mindfulness lacks Saddhamma’s commitment to breaking barriers and ending social dukkha.',
    },
    applyInDebateOrTeaching: 'Use Book III ("What is Dhamma?" & "What is Saddhamma?") to critique both supernatural priestcraft and apolitical corporate wellness.',
  },
  {
    id: 'proto-constitutional-maitri-analysis',
    title: 'Constitutional Morality & Buddha–Marx Policy Evaluation',
    subfield: 'buddha-or-karl-marx',
    purpose: 'Analyze political movements and economic policies through Ambedkar’s twin lenses of Constitutional Morality and Buddhist-Socialist Fraternity.',
    steps: [
      {
        phase: '1. Means–Ends Alignment Check',
        operation: 'Evaluate whether a movement protects democratic Liberty and due process while attacking economic exploitation (rejecting violent dictatorship).',
        edgeCaseFailure: 'Sacrificing civil liberties "temporarily" for promises of future equality.',
      },
      {
        phase: '2. Social & Economic Democracy Test',
        operation: 'Check whether formal voting equality ("one man, one vote") is backed by material dignity and social endosmosis ("one man, one value").',
        edgeCaseFailure: 'Celebrating formal constitutional text while tolerating caste boycotts and economic bondage.',
      },
      {
        phase: '3. Political Bhakti / Anarchy Audit',
        operation: 'Detect personality cults ("bhakti in politics") or extra-constitutional coercion ("grammar of anarchy") that erode institutional restraint.',
        edgeCaseFailure: 'Confusing charismatic hero-worship with democratic leadership.',
      },
    ],
    workedCase: {
      scenario: 'A populist regime wins elections via majoritarian mobilization, commands fierce devotion to a Supreme Leader, and undermines minority protections while promising welfare.',
      diagnosis: 'Fails Steps 1 and 3: embodies Ambedkar’s explicit Nov 25, 1949 warning against "bhakti in politics" and violation of Constitutional Morality—majoritarian electoralism stripped of Maitrī and institutional restraint.',
    },
    applyInDebateOrTeaching: 'Show how Ambedkar’s Nov 4, 1948 and Nov 25, 1949 Constituent Assembly speeches operate in full continuity with his 1956 Buddha or Karl Marx thesis.',
  },
];

export const addedWisdom: string[] = [
  'Before Nagpur 1956, Madras had already awakened: Iyothee Thass (1898) and Lakshmi Narasu (1907) proved anti-caste Buddhism was an indigenous South Asian rationalist revolt.',
  'Caste is not skin color and not division of labour—it is an enclosed class maintained by endogamy and policed through the subordination of women.',
  'Graded inequality is caste’s deadliest defense mechanism: because every middle tier dominates someone below it, the oppressed rarely unite to overthrow the pyramid.',
  'A religion of Rules produces blind ritual obedience; Saddhamma is a religion of Principles that awakens moral judgment.',
  'You cannot build a democratic republic on top of sacred texts that command inequality: hence Mahad (1927) burned Manusmṛti and Nagpur (1956) swore the 22 Vows.',
  'Vow 5—rejecting the claim that Buddha was an avatāra of Viṣṇu—is the structural firewall that prevents Brahmanism from digesting Navayāna back into caste.',
  'At Deekshabhoomi, U Chandramani Mahasthavir gave canonical lineage, while Ambedkar’s white robes asserted egalitarian lay agency.',
  'Change why Siddhārtha left home (Rohiṇī water war, not Four Sights) and you change what awakening cures (social dukkha, not mere fear of aging).',
  'Past-life caste karma contradicts anattā; Ambedkar rescues responsibility by grounding kamma in the empirical, social present.',
  'The bhikkhu is not a self-obsessed recluse fleeing the village, but a disciplined social servant committed to bahujanahitāya bahujanasukhāya.',
  'Religion without morality is superstition; Dhamma is morality itself—right relations between human beings.',
  'Karuṇā tends to those who suffer; Maitrī goes wider, extending active fellowship to all beings, even opponents, powering constitutional Fraternity.',
  'Liberty, Equality, and Fraternity were not borrowed from Paris 1789—Ambedkar explicitly traced them to his Master, the Buddha.',
  'Marx and the Buddha agreed on ending exploitation and curbing private greed, but parted ways over dictatorship versus moral conversion.',
  'State Socialism embedded in Fundamental Rights secures economic democracy without surrendering Liberty to a proletarian dictatorship.',
  'In religion, bhakti may comfort the soul; in politics, bhakti is the shortest road to dictatorship.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-dalit-antecedents',
    topic: 'Tracing Pre-1956 Dalit-Buddhist Antecedents',
    subfield: 'south-asian-dalit-antecedents',
    noviceExplanation:
      'Many textbooks start Dalit Buddhism on October 14, 1956, as if Dr. Ambedkar invented it overnight. In reality, nearly sixty years earlier in Madras (1898), Tamil scholar Iyothee Thass founded the Sakya Buddhist Society, and physicist P. Lakshmi Narasu wrote The Essence of Buddhism (1907), which Ambedkar himself reprinted in 1948—alongside Dharmananda Kosambi and Bodhanand Mahasthavir in the north.',
    expertDefense:
      'Recognizing these antecedents solves a major historiographical error: it shows that subaltern anti-caste Buddhism was an indigenous South Asian rationalist tradition distinct from upper-caste Theosophical Orientalism, supplying Ambedkar with both historical precedent (Pūrva Bauddha counter-history) and textual reconstructions (Kosambi’s Rohiṇī narrative).',
    socraticSequence: [
      'Why do you think colonial censuses automatically classified Tamil Paraiyars as "Hindus" even when they were excluded from Hindu temples?',
      'What changes politically and psychologically if a community understands Buddhism as returning to its ancestral heritage (Pūrva Bauddha) rather than adopting a "foreign" religion?',
      'How does Ambedkar’s 1948 decision to reprint Lakshmi Narasu’s 1907 book revise our picture of the years between Yeola (1935) and Nagpur (1956)?',
    ],
    memorableAnalogy:
      'Ambedkar did not strike a lone match in empty dark air—he gathered embers burning in Madras (1898), Lucknow (1916), and Pune (1940) into a nationwide torch.',
    commonAudienceTrap:
      'Assuming Henry Steel Olcott’s colonial Buddhist modernism and Iyothee Thass’s Sakya Buddhism shared the same theology; Iyothee Thass fiercely rejected Vedic authority while Olcott harmonized with Vedānta.',
  },
  {
    id: 'script-critique-chaturvarnya',
    topic: 'Why Caste Is a "Division of Labourers," Not Labour',
    subfield: 'critique-of-chaturvarnya',
    noviceExplanation:
      'Defenders of caste often say, "Every society needs doctors, teachers, soldiers, and cleaners—varṇa was just an efficient division of labour!" Ambedkar flips that claim on its head: true division of labour sorts tasks by trained skill without demeaning anyone, whereas caste sorts *human beings* at birth into rigid, hereditary cages where some work is treated as sacred and other work as polluting.',
    expertDefense:
      'Combine Annihilation of Caste (§4) with Castes in India (1916) and Philosophy of Hinduism: caste locks occupational immobility through endogamy (superimposed on exogamy), stabilizes hierarchy through graded inequality (preventing bottom-up coalition), and protects its authority via Śāstric infallibility—meaning no mere economic growth or temple-entry gesture can dissolve it without breaking Śāstric hegemony.',
    socraticSequence: [
      'If a software engineer’s child becomes a musician and a janitor’s child becomes a surgeon, that is division of labour—what prevents that under Chaturvarnya?',
      'Why did Ambedkar argue in 1916 that strict endogamy required sati, enforced widowhood, and child marriage?',
      'Why do oppressed intermediate castes sometimes defend caste hierarchy against Dalits even when they themselves are subordinated by upper castes?',
    ],
    memorableAnalogy:
      'Division of labour is assigning players to positions on a soccer team based on skill; division of labourers is chaining a child’s ankle to the goalpost at birth and calling their family permanently impure.',
    commonAudienceTrap:
      'Thinking Ambedkar opposed only "untouchability" (the fifth tier) while leaving the four varṇas intact; in Annihilation of Caste he proved Chaturvarnya itself is the structural parent of untouchability.',
  },
  {
    id: 'script-nagpur-22-vows',
    topic: 'The Meaning of the 22 Vows at Nagpur (1956)',
    subfield: 'nagpur-conversion-22-vows',
    noviceExplanation:
      'On October 14, 1956 in Nagpur, Dr. Ambedkar first took traditional Buddhist Refuge and the Five Precepts from the senior Burmese monk U Chandramani, and then led nearly half a million people through 22 special vows. The first eight vows cleanly reject Hindu gods, rituals, and Brahmin priests, while vows 9 through 22 commit converts to human equality, compassion, and the Buddha’s Eightfold Path.',
    expertDefense:
      'The two-part architecture of the ceremony (Chandramani → Ambedkar → mass vows) and the two-part logic of the 22 Vows (1–8 negation / 9–22 affirmation) represent a sophisticated anti-hegemonic strategy: Vow 5 blocks Purāṇic Viṣṇu-avatāra absorption, Vows 6–8 break economic and ritual dependence on Brahmin priests, and Vows 9–22 establish a lay-centered egalitarian Sangha ethos.',
    socraticSequence: [
      'Why wasn’t taking the Three Refuges (Tiśaraṇa) and Five Precepts (Pañcaśīla) alone enough for Dalit converts in India?',
      'Why does Vow 5 specifically single out the claim that the Buddha was an incarnation (avatāra) of Viṣṇu?',
      'What message did Ambedkar send by wearing white lay attire and administering the vows himself after receiving ordination from Chandramani Mahasthavir?',
    ],
    memorableAnalogy:
      'Vows 1–8 clear the tangled roots of an old caste-tree so it cannot sprout back; Vows 9–22 plant and water the orchard of Saddhamma.',
    commonAudienceTrap:
      'Reading Vows 1–8 as hatred toward Hindu neighbors rather than an essential internal declaration of independence from caste-sanctioning deities and priestcraft.',
  },
  {
    id: 'script-tbhd-four-problems',
    topic: 'Ambedkar’s Four Hermeneutic Problems in The Buddha and His Dhamma',
    subfield: 'buddha-and-his-dhamma',
    noviceExplanation:
      'In the Introduction to The Buddha and His Dhamma, Ambedkar openly admits four parts of traditional Buddhist stories troubled him: why a 29-year-old prince would only just discover old age and death; why the Four Noble Truths can sound hopeless; why past-life karma could excuse caste oppression; and whether monks should hide in forests or serve suffering people. His whole book answers those four puzzles.',
    expertDefense:
      'Using Rathore & Verma’s Critical Edition alongside Kosambi’s Bhagavān Buddha, we can see Ambedkar systematically resolving the four problems into one coherent socio-ethical system: (1) Rohiṇī water conflict (anti-war exile); (2) structural dukkha/taṇhā remediable in society; (3) kamma restricted to empirical moral action consistent with anattā; and (4) the bhikkhu redefined via bahujanahitāya as an active educator.',
    socraticSequence: [
      'If Siddhārtha left home to stop a war over river water rather than out of shock at seeing an old man, how does that change what we expect enlightenment to look like?',
      'Why did Ambedkar believe past-life karma theory clashed with the Buddha’s own doctrine of anattā (non-self)?',
      'What happens to oppressed communities if a spiritual teacher tells them "all life is suffering caused by your own past desires"?',
    ],
    memorableAnalogy:
      'Like a master watchmaker tuning four misaligned gears together: adjust why Siddhārtha left home, and the gears of suffering, responsibility, and monastic duty all click into ethical alignment.',
    commonAudienceTrap:
      'Claiming Ambedkar misread traditional Buddhism out of ignorance of Pāli—when he explicitly listed the four points in his Introduction as deliberate philosophical corrections.',
  },
  {
    id: 'script-dhamma-prajna-karuna',
    topic: 'Dhamma vs. Religion & Maitrī vs. Karuṇā',
    subfield: 'dhamma-prajna-karuna-ethics',
    noviceExplanation:
      'For Ambedkar, "Religion" usually means worshipping God, believing in an immortal soul, and following fixed rituals—which often divide people. "Dhamma," by contrast, is about right, compassionate relationships between human beings right here on earth, guided by wisdom (Prajñā), compassion for those who hurt (Karuṇā), and universal friendliness toward everyone (Maitrī).',
    expertDefense:
      'In Book III of The Buddha and His Dhamma, Ambedkar crafts a non-theistic moral realism ("morality is Dhamma, and Dhamma is morality") that steers between supernatural priestcraft (Adharma) and cold utilitarianism. Crucially, he distinguishes Karuṇā (love for suffering beings) from Maitrī (universal solidarity even with rivals and equals), linking Prajñā–Karuṇā–Maitrī directly to Deweyan "social endosmosis" and constitutional Fraternity.',
    socraticSequence: [
      'If you remove God, an immortal soul, and afterlife rewards, why wouldn’t ethics collapse into "do whatever you can get away with"?',
      'What is the subtle difference between feeling Karuṇā (compassion for someone suffering) and practicing Maitrī (universal fellowship)?',
      'Why does Ambedkar classify miracle-belief and infallible scripture not as harmless folklore, but as Adharma?',
    ],
    memorableAnalogy:
      'Karuṇā is rushing an ambulance to someone injured; Maitrī is building a neighborhood where everyone shares the road with mutual dignity.',
    commonAudienceTrap:
      'Conflating Ambedkar’s anti-supernatural Dhamma with value-neutral secularism; Ambedkar views Dhamma as indispensable moral glue that law alone cannot manufacture.',
  },
  {
    id: 'script-buddha-or-marx',
    topic: 'Buddha or Karl Marx: Same Diagnosis, Different Cure',
    subfield: 'buddha-or-karl-marx',
    noviceExplanation:
      'Just weeks before his passing in 1956, Ambedkar asked: Buddha or Karl Marx? Surprisingly, he agreed with Marx that extreme private property creates greed and exploits the poor—and even argued the Buddha’s Saṅgha practiced peaceful communism! Where Ambedkar drew a sharp line was the method: Marxists used violent revolution and dictatorship, which crush freedom, whereas the Buddha combined moral transformation with democratic persuasion.',
    expertDefense:
      'Read alongside States and Minorities (1947) and his Constituent Assembly speeches on Constitutional Morality, Buddha or Karl Marx articulates Ambedkar’s "Constitutional Buddhist Socialism": secure economic justice through enforceable Fundamental Rights and state stewardship while rejecting proletarian dictatorship because coercive compliance vanishes once state violence abates, leaving Liberty destroyed.',
    socraticSequence: [
      'Why did Ambedkar point to a monk’s eight simple requisites (robes, bowl, needle, etc.) in a discussion of Karl Marx?',
      'If Ambedkar rejected violent revolution, did that mean he accepted unregulated laissez-faire capitalism?',
      'Why did Ambedkar warn the Constituent Assembly that "bhakti in politics" is even more dangerous than bhakti in religion?',
    ],
    memorableAnalogy:
      'Marx and the Buddha both see a patient suffering from a fever of greed; Marx prescribes a violent surgery that risks killing the patient’s freedom, while the Buddha cures the mind and builds constitutional guardrails.',
    commonAudienceTrap:
      'Pigeonholing Ambedkar as either a Cold War pro-capitalist liberal (ignoring States and Minorities and his praise of Marx’s critique of exploitation) or an anti-democratic revolutionary.',
  },
  {
    id: 'script-contemporary-navayana',
    topic: 'Is Navayāna a Fourth Vehicle (Yāna) or "Neo-Buddhism"?',
    subfield: 'contemporary-navayana-debate',
    noviceExplanation:
      'Ever since 1956, some traditional monks have asked whether Ambedkar’s movement is "real Buddhism" because it de-emphasizes literal past-life rebirth and solitary monastery life, sometimes calling it "Neo-Buddhism." Ambedkarite Buddhists and many modern scholars prefer the term *Navayāna* ("New Vehicle")—seeing it as a fourth great chapter alongside Theravāda, Mahāyāna, and Vajrayāna, focused on social liberation.',
    expertDefense:
      'Synthesizing Zelliot, Tartakov, Gokhale, Rodrigues, Omvedt, and Rathore shows how Navayāna mirrors earlier Buddhist paradigm shifts (such as Mahāyāna’s re-centering of the Bodhisattva over the solitary arhat): it preserves anicca, anattā, śīla, prajñā, and maitrī while naturalizing karma/rebirth (Gokhale) and embedding Dhamma in constitutional fraternity and egalitarian iconography (Tartakov, Rathore).',
    socraticSequence: [
      'Why do Dalit-Buddhist scholars often reject the term "Neo-Buddhism" in favor of "Navayāna"?',
      'How does Mahāyāna’s historical critique of early monasticism illuminate the debate between orthodox Theravāda and Navayāna today?',
      'What does pairing an image of the Sarnath Buddha with Ambedkar holding the Constitution signify philosophically?',
    ],
    memorableAnalogy:
      'Just as Mahāyāna did not cease to be Buddhist when it widened the ship from solitary rafts to a great ferry for all beings, Navayāna widens the ferry to cross the ocean of social oppression.',
    commonAudienceTrap:
      'Assuming "traditional Buddhism" is a single static monolith untouched by historical reinvention, while holding Navayāna to an ahistorical purity test.',
  },
];
