import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Subaltern Reclamation vs. Colonial Orientalism',
    subfield: 'south-asian-dalit-antecedents',
    mechanics:
      'Dalit-Buddhist pioneers (Iyothee Thass, Lakshmi Narasu, Bodhanand, Ambedkar) retrieve Buddhism as an indigenous, anti-Brahmanical rationalism rather than an exotic mystic philosophy or a European philological artifact.',
    canonicalExamples: [
      'Iyothee Thass’s Pūrva Bauddha counter-history in Oru Paisa Tamilan (1907)',
      'P. Lakshmi Narasu’s The Essence of Buddhism (1907 / Ambedkar Preface 1948)',
      'Bodhanand Mahasthavir’s Mūl Bhāratvāsī aur Ārya (1930)',
    ],
    recognitionCue: 'Whenever an Indian anti-caste thinker frames Buddhism as "ancestral rationalist heritage" rather than a foreign conversion.',
    teachingHook: 'Ask students how Iyothee Thass’s Madras movement (1898) differs from Henry Steel Olcott’s Theosophical Buddhist revival.',
    linkedConceptIds: ['iyothee-thass-sakya-buddhism', 'purva-bauddha-historiography', 'lakshmi-narasu-essence'],
  },
  {
    name: 'Structural Inversion of Apologetic Categories',
    subfield: 'critique-of-chaturvarnya',
    mechanics:
      'Ambedkar repeatedly takes an apologetic phrase defending hierarchy and inverts its conceptual core to expose hidden coercion.',
    canonicalExamples: [
      '"Division of labour" → "Division of labourers" (Annihilation of Caste §4)',
      '"Sacred social harmony" → "Graded inequality" preventing lower-tier solidarity',
      '"Ancient eternal varṇa" → "Enclosed class via endogamy" (Castes in India, 1916)',
    ],
    recognitionCue: 'Look for parallel lexical flips where an apparently neutral functional term is shown to mask birth-based domination.',
    teachingHook: 'Have students practice Ambedkar’s inversion technique on modern meritocracy or "traditional guild" myths.',
    linkedConceptIds: ['division-of-labourers', 'caste-as-enclosed-class', 'graded-inequality'],
  },
  {
    name: 'Negation-Plus-Affirmation Emancipatory Architecture',
    subfield: 'nagpur-conversion-22-vows',
    mechanics:
      'Every major Ambedkarite rupture pairs an explicit surgical negation of Brahmanical hegemony with an immediate, constructive ethical charter.',
    canonicalExamples: [
      'Mahad 1927 (burning Manusmṛti) + Chavdar Tale civic water assertion',
      '22 Vows: Vows 1–8 (renouncing Hindu gods/Viṣṇu-avatāra/priests) + Vows 9–22 (equality, Pañcaśīla, Eightfold Path)',
      'TBHD Book III: "What is Adhamma" + "What is Saddhamma"',
    ],
    recognitionCue: 'Two-step pairing where clearing internalized hierarchy precedes or accompanies positive ethical vows.',
    teachingHook: 'Explain why Vow 5 (against Buddha as Viṣṇu’s avatāra) proves negation is anti-co-optation armor, not hatred.',
    linkedConceptIds: ['twenty-two-vows', 'civic-anti-brahmanic-vows', 'manusmriti-riddles-critique'],
  },
  {
    name: 'Anti-Brahmanical Historical Counter-Genealogy',
    subfield: 'critique-of-chaturvarnya',
    mechanics:
      'Ambedkar undermines timeless metaphysical claims about caste by showing its contingent, political genesis in ancient struggles between Vedic priestcraft and rival clans or Buddhists.',
    canonicalExamples: [
      'Who Were the Shudras? (1946): Śūdras as Aryan Kṣatriyas stripped of upanayana',
      'The Untouchables (1948): Broken Men stigmatized c. 400 CE via anti-Buddhism + beef politics',
      'Iyothee Thass’s Indirar Desa Charitram: Paraiyars as defeated Pūrva Bauddhas',
    ],
    recognitionCue: 'Historicizing an "eternal" ritual taboo into a dated politico-religious power struggle.',
    teachingHook: 'Show how dating untouchability to ~400 CE shatters the claim that caste hierarchy is eternal.',
    linkedConceptIds: ['broken-men-untouchability', 'shudras-degraded-kshatriyas', 'purva-bauddha-historiography'],
  },
  {
    name: 'Two-Stage Transmission: Lineage + Lay Egalitarianism',
    subfield: 'nagpur-conversion-22-vows',
    mechanics:
      'At Deekshabhoomi, Ambedkar links Navayāna to unbroken Theravāda monastic transmission first, then immediately exercises lay upāsaka authority to democratize initiation.',
    canonicalExamples: [
      'Stage 1: U Chandramani Mahasthavir gives Tiśaraṇa & Pañcaśīla to B. R. & Savita Ambedkar',
      'Stage 2: White-clad Ambedkar administers Tiśaraṇa, Pañcaśīla & 22 Vows to ~500,000 people',
    ],
    recognitionCue: 'Canonical continuity coupled with non-clerical lay empowerment.',
    teachingHook: 'Use this two-stage choreography to refute both "Ambedkar severed all ties with Theravāda" and "Dalits simply submitted to monastic hierarchy."',
    linkedConceptIds: ['chandramani-mahasthavir-initiation', 'white-robe-lay-agency', 'nagpur-deekshabhoomi-1956'],
  },
  {
    name: 'Cascading Hermeneutic Correction (The Four Problems)',
    subfield: 'buddha-and-his-dhamma',
    mechanics:
      'Ambedkar’s four editorial interventions in The Buddha and His Dhamma form a deductive cascade: changing the catalyst of renunciation compels reinterpreting dukkha, karma, and the bhikkhu’s duty.',
    canonicalExamples: [
      'Problem 1 (Rohiṇī water war) → Problem 2 (socialized Four Noble Truths)',
      'Problem 3 (kamma without soul/caste fatalism) → Problem 4 (bhikkhu as social servant)',
    ],
    recognitionCue: 'Tracing how a single narrative shift in Book I reverberates through Books II, IV, and V.',
    teachingHook: 'Draw a four-node dependency diagram on the board showing why none of the Four Problems stands in isolation.',
    linkedConceptIds: ['four-hermeneutic-problems', 'rohini-water-renunciation', 'bhikkhu-as-social-servant'],
  },
  {
    name: 'Source-Aware Selective Redaction (Rathore–Verma Delta)',
    subfield: 'buddha-and-his-dhamma',
    mechanics:
      'Rather than fabricating doctrines from thin air, Ambedkar systematically excerpts Pāli Nikāyas, Dharmananda Kosambi, Ashvaghosha, and Paul Carus, surgically deleting supernatural or fatalistic clauses.',
    canonicalExamples: [
      'Adapting Kosambi’s Rohiṇī dispute while tightening the anti-war political speech',
      'Using Mahāparinibbāna Sutta ("attadīpa") while excising miracle stories',
      'Adapting Milindapañha / Nikāya kamma passages while rejecting transmigration across births',
    ],
    recognitionCue: 'Comparing Ambedkar’s text side-by-side with its source to spot the exact philosophical edit.',
    teachingHook: 'Show students a parallel column of Kosambi/Carus vs. TBHD so they witness Ambedkar’s editorial scalpel.',
    linkedConceptIds: ['rathore-textual-genealogy', 'kosambi-social-buddhism', 'demystified-karma-rebirth'],
  },
  {
    name: 'Non-Theistic Moral Realism (Ethics Without Lawgiver)',
    subfield: 'dhamma-prajna-karuna-ethics',
    mechanics:
      'Ambedkar systematically decouples objective moral obligation from supernatural metaphysics: removing God and soul does not relativize ethics; it elevates morality into the ultimate criterion ("in Dhamma, morality is God").',
    canonicalExamples: [
      'TBHD Book III: "What is Dhamma?" vs. "What is Not Dhamma / Adhamma"',
      '"Buddha and the Future of His Religion" (1950): four criteria of true religion',
      'P. Lakshmi Narasu’s Essence of Buddhism (moral law without creator)',
    ],
    recognitionCue: 'Rejecting Īśvara and ātman *for the sake of* stricter moral accountability, never to excuse license.',
    teachingHook: 'Contrast Ambedkar’s "morality is Dhamma" against both Vedic theism and relativistic postmodern secularism.',
    linkedConceptIds: ['dhamma-vs-religion', 'rejection-of-supernatural-adharma', 'lakshmi-narasu-essence'],
  },
  {
    name: 'Rules vs. Principles Critique of Sacred Law',
    subfield: 'dhamma-prajna-karuna-ethics',
    mechanics:
      'Ambedkar exposes how statutory religious codes (Smṛti Rules) infantilize conscience and freeze hierarchy, whereas ethical Principles (Prajñā, Karuṇā, Maitrī) cultivate free, accountable citizenship.',
    canonicalExamples: [
      'Annihilation of Caste §§21–22 (Hinduism as a Religion of Rules vs. Religion of Principles)',
      'Philosophy of Hinduism (critique of Manusmṛti’s graded criminal penalties)',
      'TBHD Book III (Saddhamma breaking barriers and empowering critical inquiry)',
    ],
    recognitionCue: 'Distinguishing mechanical command-obedience from universal reflective ethical maxims.',
    teachingHook: 'Ask learners whether Pañcaśīla functions as a "rule" or a "principle" in Ambedkar’s system (it serves Prajñā and Maitrī rather than blind ritual obedience).',
    linkedConceptIds: ['religion-of-rules-vs-principles', 'saddhamma-criteria', 'panchasila-civic-morality'],
  },
  {
    name: 'Triadic Translation: Prajñā–Karuṇā–Maitrī ↔ Liberty–Equality–Fraternity',
    subfield: 'dhamma-prajna-karuna-ethics',
    mechanics:
      'Ambedkar maps Buddhist contemplative–ethical virtues onto constitutional democratic ideals, treating Maitrī (universal fellowship) as the indispensable affective bond that prevents Liberty and Equality from colliding.',
    canonicalExamples: [
      'Oct 3, 1954 AIR Broadcast ("My Personal Philosophy" from "my Master, the Buddha")',
      'TBHD Book III, Part IV ("Karuṇā and Maitrī")',
      'Preamble to the Constitution of India (Fraternity assuring dignity of the individual)',
    ],
    recognitionCue: 'Crossing between Pāli ethical vocabulary and modern constitutional political philosophy.',
    teachingHook: 'Show why Equality without Fraternity becomes cold resentment, and Liberty without Equality becomes elite license.',
    linkedConceptIds: ['prajna-karuna-maitri', 'secular-maitri-beyond-karuna', 'constitutional-morality-fraternity'],
  },
  {
    name: 'Deweyan Pragmatism Radicalized by Anti-Caste Struggle',
    subfield: 'dhamma-prajna-karuna-ethics',
    mechanics:
      'Ambedkar adopts John Dewey’s concepts of "associated living" and "social endosmosis" from Columbia (1913–16) and sharpens them against caste’s structural barriers, eventually grounding Deweyan democracy in Buddhist Maitrī.',
    canonicalExamples: [
      'Annihilation of Caste §14 (democracy as "mode of associated living")',
      'Kālāma Sutta inquiry paired with Deweyan experimental intelligence in TBHD',
    ],
    recognitionCue: 'Biological/fluid metaphors ("social endosmosis") applied to democratic communication across castes.',
    teachingHook: 'Highlight how Ambedkar did not merely copy Dewey—he tested pragmatism against the hardest hierarchy on earth: Chaturvarnya.',
    linkedConceptIds: ['associated-living-endosmosis', 'annihilation-of-caste'],
  },
  {
    name: 'Ends–Means Asymmetry in Political Transformation',
    subfield: 'buddha-or-karl-marx',
    mechanics:
      'Ambedkar separates *diagnostic/normative ends* (abolishing exploitation and concentrated private wealth) from *political means* (violent dictatorship vs. moral persuasion and constitutional law), insisting corrupt means corrupt the end.',
    canonicalExamples: [
      'Buddha or Karl Marx (1956): agreeing on property/exploitation diagnosis, rejecting proletarian dictatorship',
      'States and Minorities (1947): embedding State Socialism inside Fundamental Rights',
    ],
    recognitionCue: 'Simultaneous anti-capitalist economic critique and fierce anti-authoritarian defense of civil liberties.',
    teachingHook: 'Ask students: "Why does Ambedkar say Marxists rely on the policeman while the Buddha relies on conscience?"',
    linkedConceptIds: ['buddha-vs-marx-means', 'critique-of-proletarian-dictatorship', 'state-socialism-constitutionalism'],
  },
  {
    name: 'Anti-Bhakti Constitutional Vigilance',
    subfield: 'buddha-or-karl-marx',
    mechanics:
      'Ambedkar transfers his Buddhist critique of blind guru/deity surrender (attadīpa vs. śaraṇāgati) directly into constitutional theory, warning that political hero-worship ("bhakti in politics") destroys democracy.',
    canonicalExamples: [
      'Nov 25, 1949 Constituent Assembly Speech ("Bhakti in religion may be a road to salvation... in politics, bhakti is a sure road to degradation")',
      'Nov 4, 1948 Speech on Constitutional Morality (citing George Grote)',
      'TBHD Book V (Buddha refusing to appoint a successor; "Be lamps unto yourselves")',
    ],
    recognitionCue: 'Connecting anti-hero-worship in politics with the Buddha’s Mahāparinibbāna Sutta teaching.',
    teachingHook: 'Pair the Nov 25, 1949 speech with the Mahāparinibbāna Sutta’s attadīpa principle.',
    linkedConceptIds: ['constitutional-morality-fraternity', 'prajna-karuna-maitri'],
  },
  {
    name: 'Fourth-Yāna Hermeneutic Precedent',
    subfield: 'contemporary-navayana-debate',
    mechanics:
      'Navayāna defenders situate Ambedkar’s selective canonization and social re-centering within Buddhism’s own history of vehicle-formation (Śrāvakayāna → Mahāyāna → Vajrayāna → Navayāna) rather than accepting static Theravāda literalism as the sole norm.',
    canonicalExamples: [
      'Sangharakshita’s defense of the 1956 Great Conversion against Maha Bodhi critics',
      'Pradeep Gokhale’s naturalistic socio-moral reconstruction thesis',
      'Valerian Rodrigues’s civic emancipatory hermeneutic',
    ],
    recognitionCue: 'Comparing Navayāna’s innovations with historical precedents like Mahāyāna upāya or Chan iconoclasm.',
    teachingHook: 'Ask traditionalist critics: "If Nāgārjuna or Huineng could radically re-center Buddhism for their epochs, why deny that hermeneutic legitimacy to Ambedkar?"',
    linkedConceptIds: ['navayana-fourth-vehicle', 'traditionalist-critique-vs-navayana', 'naturalized-karma-gokhale'],
  },
  {
    name: 'Materialized Iconography as Civic Theology',
    subfield: 'contemporary-navayana-debate',
    mechanics:
      'Dalit-Buddhist architecture, flags, marriage liturgies, and paired Buddha–Ambedkar portraits translate philosophical Navayāna into everyday egalitarian space and counter-caste public memory.',
    canonicalExamples: [
      'Deekshabhoomi Stupa in Nagpur (accessible democratic dome)',
      'Paired iconography: Sarnath Buddha + blue-suited Ambedkar with Constitution',
      'Replacing Brahmin wedding/funeral rituals with Pañcaśīla–Tiśaraṇa–22 Vows ceremonies',
    ],
    recognitionCue: 'Visual or ritual innovation in Dalit vihāras serving simultaneously as Buddhist devotion and constitutional citizenship.',
    teachingHook: 'Draw on Gary Tartakov’s analysis to show students how iconography encodes philosophy without words.',
    linkedConceptIds: ['navayana-visual-iconography', 'white-robe-lay-agency', 'prabuddha-bharat-vision'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    bridgeConcept: 'Puruṣasūkta (RV 10.90) & Śramaṇa Anti-Varṇa Revolt',
    structuralParallel:
      'Ambedkar explicitly reads the historical Buddha as the decisive Śramaṇa challenger to Puruṣasūkta’s birth-sanctioned Chaturvarnya and Vedic animal sacrifice.',
    keyContrast:
      'While early Śramaṇas critiqued Brahmin ritual privilege primarily within ascetic renouncer communities, Ambedkar extends anti-varṇa critique into modern constitutional democracy and family-law reform.',
    teachingBridge:
      'Place Puruṣasūkta (Suite 01) right beside Annihilation of Caste (Suite 20) to show a 2,500-year continuity in critiquing cosmic varṇa-legitimation.',
  },
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Vāseṭṭha Sutta, Assalāyana Sutta & Kālāma Inquiry',
    structuralParallel:
      'Ambedkar grounds his rejection of caste-by-birth and blind scripturalism directly in Pāli Nikāya discourses such as the Vāseṭṭha Sutta (conduct, not birth, makes a brāhmaṇa) and Kālāma Sutta.',
    keyContrast:
      'Where the Nikāyas frame dukkha primarily around saṃsāric aging/rebirth alongside social critiques, Ambedkar subordinates cosmic rebirth to structural social dukkha and ethical transformation here and now.',
    teachingBridge:
      'Trace Rathore & Verma’s source-table to show exactly which Nikāya suttas Ambedkar retained verbatim and which passages he revised.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Cetanā–Kamma, Brahmavihāras (Mettā/Karuṇā) & Attadīpa',
    structuralParallel:
      'Ambedkar builds Navayāna ethics on early Buddhist pillars: cetanā-centered moral agency, mettā/karuṇā as universal civic virtues, Pañcaśīla discipline, and self-reliant inquiry (attadīpa).',
    keyContrast:
      'Early Buddhist praxis pairs mettā with jhāna-meditation aimed at ending saṃsāric rebirth, whereas Ambedkar treats Maitrī and Nibbāna primarily as ethical mastery of greed/hatred fueling anti-caste solidarity.',
    teachingBridge:
      'Compare traditional Brahmavihāra meditation (Suite 03) with Ambedkar’s social distinction between Karuṇā and Maitrī in Book III.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Saṅgha Republicanism & Aśokan Dhamma-Vijaya',
    structuralParallel:
      'Ambedkar looked directly to the early democratic procedures of the Vinaya Saṅgha (voting, quorum, egalitarian assemblies) and Emperor Aśoka’s anti-sectarian Dharma Chakra as blueprints for modern Indian democracy.',
    keyContrast:
      'Councils preserved monastic Vinaya hierarchies and canonical texts via oral bhāṇakas, whereas Ambedkar intentionally opened canon-critique to lay democratic scrutiny and white-robed agency.',
    teachingBridge:
      'Connect Ambedkar’s Constituent Assembly speech on Licchavi/Buddhist Saṅgha parliamentary procedures to Suite 04’s Saṅghakamma rules.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Hermeneutic Vehicle-Formation & Canonical Contestation',
    structuralParallel:
      'Just as early Nikāya schools debated what counted as authentic Buddhavacana versus later Abhidharma or Mahāyāna expansions, post-1956 debates pit orthodox Theravādins against Navayāna hermeneutics.',
    keyContrast:
      'Ancient schisms centered on Vinaya rules, arahant fallibility (Mahādeva), or pudgala metaphysics, while Navayāna’s rupture centers on social dukkha, karma-without-transmigration, and anti-caste liberation.',
    teachingBridge:
      'Ask students to compare the Sthavira–Mahāsāṃghika debate over Buddhavacana boundaries with 1958 Maha Bodhi critiques of Ambedkar.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Bodhisattva Social Engagement vs. Solitary Arhat Ideal',
    structuralParallel:
      'Ambedkar’s Problem #4—critiquing the self-absorbed ascetic in favor of a "social servant" bhikkhu vowed to relieve worldly suffering—structurally echoes the early Mahāyāna critique of the solitary Śrāvaka.',
    keyContrast:
      'Mahāyāna frames Bodhisattva compassion through cosmic emptiness (śūnyatā), multiple Buddhas, and Bodhisattva vows across aeons, whereas Ambedkar strips cosmic mythology to keep social service grounded in one historical lifetime.',
    teachingBridge:
      'Compare Vimalakīrti’s lay critique of detached monasticism (Suite 09) with Ambedkar’s white-robed upāsaka ideal at Nagpur.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
    bridgeConcept: 'Structural Dukkha, Anti-War Renunciation & Civic Dhamma',
    structuralParallel:
      'Ambedkar stands as a foundational pioneer of global Socially Engaged Buddhism—anticipating Thich Nhat Hanh, Sulak Sivaraksa, and Buddhadasa by diagnosing poverty, war, and caste as systemic dukkha.',
    keyContrast:
      'While many East/Southeast Asian Engaged Buddhists retained traditional monastic ordination and literal karma/rebirth frameworks, Ambedkar enacted mass lay conversion with explicit political-constitutional vows.',
    teachingBridge:
      'Show how Ambedkar’s 1956 Rohiṇī anti-war renunciation and 1950 Maha Bodhi essay belong at the chronological headwaters of Engaged Buddhism.',
  },
  {
    targetSuiteId: 'neuroscience-secular-ai-now',
    targetSuiteTitle: 'Neuroscience, Secular Buddhism & AI-Era Dharma',
    bridgeConcept: 'Non-Theistic Naturalism vs. Secular Privatized Mindfulness',
    structuralParallel:
      'Ambedkar shares with contemporary secular Buddhists (such as Stephen Batchelor) a commitment to de-mythologizing literal rebirth and supernaturalism while retaining empirical ethics.',
    keyContrast:
      'Western secular Buddhism often remains individualistic, therapeutic, and consumer-friendly, whereas Ambedkar’s Navayāna is fiercely collective, militant against structural hierarchy, and anchored in constitutional justice.',
    teachingBridge:
      'Contrast Ambedkar’s 22 Vows and structural Maitrī with contemporary "McMindfulness" and Western secular Buddhism.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-1956-ex-nihilo',
    trapName: 'The "1956 Ex Nihilo" Fallacy',
    subfield: 'south-asian-dalit-antecedents',
    severity: 'Classic',
    confusedPair: 'Ambedkar’s 1956 Nagpur Conversion vs. Pre-1956 Dalit-Buddhist Revival',
    whySmartLearnersFallForIt:
      'Because the Nagpur ceremony drew half a million converts and massive media attention, histories routinely treat 1956 as the sudden birth of Indian anti-caste Buddhism.',
    exactDistinction:
      'Iyothee Thass founded the Sakya Buddhist Society in Madras in 1898, P. Lakshmi Narasu published The Essence of Buddhism in 1907 (reprinted by Ambedkar in 1948), and Bodhanand Mahasthavir organized Dalit Buddhists in Lucknow from 1916.',
    primarySourceDisproof: 'Ambedkar’s 1948 Preface to Lakshmi Narasu’s The Essence of Buddhism; Iyothee Thass’s Oru Paisa Tamilan (1907–14).',
    quickDiagnosticTest: 'Ask: "Who founded an anti-caste Indian Buddhist society fifty-eight years before Nagpur?"',
    argueToExposeIt: 'Treating 1956 as ex nihilo erases Tamil and North Indian Dalit intellectuals who forged subaltern Buddhist modernism for two generations prior.',
  },
  {
    id: 'dist-olcott-equals-thass',
    trapName: 'Conflating Theosophical Modernism with Iyothee Thass’s Sakya Buddhism',
    subfield: 'south-asian-dalit-antecedents',
    severity: 'Subtle',
    confusedPair: 'Olcott’s Theosophical Buddhist Revival vs. Iyothee Thass’s Anti-Vedic Buddhism',
    whySmartLearnersFallForIt:
      'Henry Steel Olcott physically escorted Iyothee Thass to Colombo in 1898 to take Pañcaśīla from Sumangala Thera, leading readers to assume ideological identity.',
    exactDistinction:
      'Olcott harmonized Buddhism with Upaniṣadic–Theosophical spiritualism and rarely challenged caste root-and-branch; Iyothee Thass rejected Vedic authority completely and mobilized Buddhism specifically as an anti-Brahmanical Paraiyar emancipation movement.',
    primarySourceDisproof: 'Iyothee Thass’s polemics in Tamilan against Brahmanism and Congress Hindu-majoritarianism; G. Aloysius (1998).',
    quickDiagnosticTest: 'Check whether the thinker embraces Vedic-Upaniṣadic universalism (Olcott) or condemns it as priestly usurpation (Iyothee Thass).',
    argueToExposeIt: 'Strategic alliance in 1898 Colombo did not make Iyothee Thass a Theosophist; his Pūrva Bauddha hermeneutic was uncompromisingly anti-Vedic.',
  },
  {
    id: 'dist-caste-as-race',
    trapName: 'The Racial-Aryan Invasion Theory of Caste/Shudras',
    subfield: 'critique-of-chaturvarnya',
    severity: 'Subtle',
    confusedPair: 'Colonial Racial Theories (Risley) vs. Ambedkar’s Endogamy & Degraded-Kṣatriya Theses',
    whySmartLearnersFallForIt:
      'Because anti-caste movements elsewhere (such as non-Brahmin Dravidian discourse) used Aryan-vs.-non-Aryan racial framing, learners assume Ambedkar endorsed it too.',
    exactDistinction:
      'From Castes in India (1916) through Who Were the Shudras? (1946) and The Untouchables (1948), Ambedkar explicitly rejected biological/racial explanations of caste, proving India is racially mixed and grounding caste in *endogamy*, *upanayana denial*, and *anti-Buddhist/beef politics*.',
    primarySourceDisproof: 'Castes in India (1916); Who Were the Shudras? (1946), Chs. 4–6; The Untouchables (1948), Ch. 9.',
    quickDiagnosticTest: 'Did Ambedkar say Untouchables are a distinct biological race? No—explicitly denied in 1948.',
    argueToExposeIt: 'Ambedkar dismantled both colonial anthropometry and Brahmanical birth-purity: caste is socio-ritual enclosure, not genetic race.',
  },
  {
    id: 'dist-untouchability-alone',
    trapName: 'Reducing Ambedkar’s Critique to "Untouchability Reform" Only',
    subfield: 'critique-of-chaturvarnya',
    severity: 'Classic',
    confusedPair: 'Abolishing Untouchability Within Varṇa (Gandhi) vs. Annihilation of Chaturvarnya (Ambedkar)',
    whySmartLearnersFallForIt:
      'Textbook summaries celebrate Ambedkar primarily for Article 17 (abolishing untouchability), making him look like a reformer who only wanted to lift the fifth tier into the fourfold Hindu fold.',
    exactDistinction:
      'In Annihilation of Caste (§§17–20), Ambedkar explicitly proved that untouchability is an inevitable structural byproduct of Chaturvarnya and Śāstric authority—demanding the total annihilation of varṇa and caste, not merely polite inclusion of Harijans.',
    primarySourceDisproof: 'Annihilation of Caste (1936), §§17–22 & Reply to Mahatma Gandhi.',
    quickDiagnosticTest: 'Ask: "Would Ambedkar be satisfied if untouchability vanished while the four varṇas remained?" Answer: Never.',
    argueToExposeIt: 'That was precisely Ambedkar’s core dispute with Gandhi in 1936: Gandhi opposed untouchability while defending idealized varṇa; Ambedkar insisted you cannot uproot untouchability without annihilating Chaturvarnya.',
  },
  {
    id: 'dist-division-of-labour',
    trapName: 'Accepting Varṇa as "Merely Division of Labour"',
    subfield: 'critique-of-chaturvarnya',
    severity: 'Classic',
    confusedPair: 'Technical Division of Labour vs. Birth-Based Division of Labourers',
    whySmartLearnersFallForIt:
      'Economists and Hindu apologists routinely equate Adam Smith’s occupational specialization with ancient varṇa guilds.',
    exactDistinction:
      'Division of labour sorts tasks flexibly by aptitude while valuing workers equally; caste is a *division of labourers* that assigns permanent hereditary rank before aptitude appears and grades workers as pure or polluting.',
    primarySourceDisproof: 'Annihilation of Caste (1936), §4.',
    quickDiagnosticTest: 'Can a skilled child born in a sweeping caste freely become a priest or general under varṇa? If not, it is division of labourers.',
    argueToExposeIt: 'Quote §4 directly: caste is not merely a division of labour, it is an unnatural, watertight, graded division of *labourers* one above the other.',
  },
  {
    id: 'dist-indian-varna-merit',
    trapName: 'Falling for "Guṇa-Karma (Worth-Based) Chaturvarnya"',
    subfield: 'critique-of-chaturvarnya',
    severity: 'Lethal',
    confusedPair: 'Theoretical Worth-Based Varṇa vs. Structural Possibility of Worth-Based Fourfold Caste',
    whySmartLearnersFallForIt:
      'Sophisticated apologists cite Bhagavad Gītā 4.13 ("cāturvarṇyaṃ mayā sṛṣṭaṃ guṇakarmavibhāgaśaḥ") and ask why Ambedkar wouldn’t endorse non-hereditary varṇa.',
    exactDistinction:
      'In §§17–19 of Annihilation of Caste, Ambedkar proves worth-based Chaturvarnya is both *redundant* (if sorted by merit, why keep four rigid labels?) and *impracticable/tyrannical* (no authority can demote an unworthy Brahmin’s son, women get subsumed under husbands, and Śūdras remain barred from learning and arms).',
    primarySourceDisproof: 'Annihilation of Caste (1936), §§17–19.',
    quickDiagnosticTest: 'Ask how a worth-based varṇa society handles a Brahmin’s incompetent child without causing a civil war.',
    argueToExposeIt: 'Ambedkar didn’t ignore Gītā-style worth arguments—he dismantled them on logical, administrative, and gender-equality grounds.',
  },
  {
    id: 'dist-political-opportunism-1956',
    trapName: 'Reducing 1956 Nagpur Conversion to a Short-Term Political Stunt',
    subfield: 'nagpur-conversion-22-vows',
    severity: 'Classic',
    confusedPair: 'Electoral Tactics vs. 21-Year Ethical-Spiritual Trajectory (1935–1956)',
    whySmartLearnersFallForIt:
      'Secular political histories often treat religion purely as an electoral instrument and view Ambedkar’s 1956 conversion—months before his death—as a late tactical maneuver.',
    exactDistinction:
      'Ambedkar announced his exit from Hinduism in Yeola on Oct 13, 1935, wrote Mukti Kon Pathe? in 1936, reprinted Narasu in 1948, published "Buddha and the Future of His Religion" in 1950, and labored for years on The Buddha and His Dhamma before Nagpur.',
    primarySourceDisproof: 'Yeola Speech (1935); "Buddha and the Future of His Religion" (1950); Nagpur Speech (Oct 15, 1956).',
    quickDiagnosticTest: 'Why would a dying statesman spend his final five years writing a 500-page Buddhist text and 22 vows if conversion were merely an election ploy?',
    argueToExposeIt: 'Nagpur was the culmination of two decades of philosophical testing, deliberately deferred until after the Constitution and Hindu Code battle.',
  },
  {
    id: 'dist-22-vows-hatred',
    trapName: 'Misreading Vows 1–8 as Communal Hatred Rather Than Anti-Co-optation',
    subfield: 'nagpur-conversion-22-vows',
    severity: 'Subtle',
    confusedPair: 'Inter-Religious Animus vs. Anti-Hegemonic Boundary Maintenance (Esp. Vow 5)',
    whySmartLearnersFallForIt:
      'Out of context, strong pledges like "I shall have no faith in Brahmā, Viṣṇu, Maheśa..." sound polemical to readers unfamiliar with Purāṇic assimilation.',
    exactDistinction:
      'Vows 1–8 reject *internalizing* caste-sanctioning gods, Viṣṇu-avatāra co-optation (Vow 5), and Brahmin priestcraft (Vow 8)—while Vows 9–22 pledge universal compassion, non-violence, and equality toward all beings.',
    primarySourceDisproof: 'Full text of the 22 Vows (Oct 14, 1956), contrasting Vow 5 with Vows 9–18.',
    quickDiagnosticTest: 'Do any of the 22 Vows advocate harm or discrimination against Hindus? Zero—they reject *worshipping* hierarchical gods while pledging *mettā* to all.',
    argueToExposeIt: 'Explain Vow 5: if you don’t explicitly reject the claim that Buddha is Viṣṇu’s 9th avatāra, caste Hinduism absorbs you right back in.',
  },
  {
    id: 'dist-amabedkar-severed-sangha',
    trapName: 'Claiming Ambedkar Completely Bypassed Traditional Buddhist Initiation',
    subfield: 'nagpur-conversion-22-vows',
    severity: 'Subtle',
    confusedPair: 'Solo Self-Invention vs. Two-Stage Chandramani + Ambedkar Ceremony',
    whySmartLearnersFallForIt:
      'Photos of Ambedkar administering the 22 Vows to the huge crowd overshadow the morning rite conducted by a Burmese elder.',
    exactDistinction:
      'Ambedkar deliberately arranged for the senior-most Burmese monk in India, U Chandramani Mahasthavir of Kushinagar, to administer Tiśaraṇa and Pañcaśīla to him and Savita Ambedkar first, establishing canonical monastic lineage before Ambedkar led the mass initiation.',
    primarySourceDisproof: 'Accounts of the Oct 14, 1956 Deekshabhoomi ceremony (BAWS Vol. 17, Part 3; Sangharakshita; Zelliot).',
    quickDiagnosticTest: 'Who initiated Dr. Ambedkar himself on the morning of October 14, 1956?',
    argueToExposeIt: 'Ambedkar balanced canonical continuity (Chandramani) with lay egalitarian agency (white robes + mass 22 Vows).',
  },
  {
    id: 'dist-tbhd-ignorance',
    trapName: 'Dismissing The Buddha and His Dhamma’s Edits as Ignorance of Pāli Texts',
    subfield: 'buddha-and-his-dhamma',
    severity: 'Lethal',
    confusedPair: 'Accidental Misreading vs. Explicit Four-Problem Critical Hermeneutic',
    whySmartLearnersFallForIt:
      'Early reviewers noticed TBHD lacked footnotes and diverged from orthodox Nikāya wording on renunciation and rebirth, assuming Ambedkar did not know canonical Pāli scholarship.',
    exactDistinction:
      'Ambedkar explicitly stated his four editorial interventions upfront in the Introduction, studied Pāli extensively, and—as Rathore & Verma (2011) proved—worked directly from Nikāya translations, Kosambi, Ashvaghosha, and Paul Carus with surgical precision.',
    primarySourceDisproof: 'TBHD Introduction (Four Problems); Rathore & Verma, The Buddha and His Dhamma: A Critical Edition (2011).',
    quickDiagnosticTest: 'Did Ambedkar hide his disagreements with traditional four sights and rebirth, or declare them upfront in the Introduction?',
    argueToExposeIt: 'Critics may *disagree* philosophically with Ambedkar’s naturalism, but calling it "ignorance" fails against his Introduction and Rathore’s source-map.',
  },
  {
    id: 'dist-four-truths-denied',
    trapName: 'Thinking Ambedkar Rejected Dukkha and Causation Entirely',
    subfield: 'buddha-and-his-dhamma',
    severity: 'Subtle',
    confusedPair: 'Rejecting Pessimistic/Fatalistic Framing vs. Rejecting Structural Suffering & Taṇhā',
    whySmartLearnersFallForIt:
      'Because Ambedkar’s Introduction criticizes the Four Noble Truths as making Buddhism "a gospel of pessimism," readers wrongly conclude he threw out dukkha and craving.',
    exactDistinction:
      'Ambedkar rejects *fatalistic, world-negating* readings of the Four Truths that demobilize oppressed people; in Book II he affirms suffering (explicitly including poverty, exploitation, and social conflict), greed/taṇhā as its root, and the Noble Eightfold Path as its active cure.',
    primarySourceDisproof: 'TBHD Introduction (Problem #2) read alongside Book II, Part III–IV ("The Buddha’s First Sermon" / "Dhamma").',
    quickDiagnosticTest: 'What replaces cosmic world-weariness in Ambedkar’s reading of suffering? Human-inflicted social dukkha + curable greed.',
    argueToExposeIt: 'Read Problem #2 alongside Book II: Ambedkar socializes and historicizes the Four Truths rather than erasing suffering.',
  },
  {
    id: 'dist-classical-atman-vs-santana',
    trapName: 'Equating Classical Buddhist Rebirth with Hindu Ātman-Transmigration',
    subfield: 'buddha-and-his-dhamma',
    severity: 'Lethal',
    confusedPair: 'Ambedkar’s Critique of Karma-Fatalism vs. Classical Theravāda Santāna Theory',
    whySmartLearnersFallForIt:
      'Ambedkar argues in Book IV that rebirth implies an immortal soul contradicting anattā, leading students to assume Theravāda itself teaches a permanent transmigrating soul.',
    exactDistinction:
      'Classical Buddhism (e.g., Milindapañha, Abhidharma) ALREADY rejects an unchanging ātman, explaining rebirth via conditioned consciousness-continuity (santāna). Ambedkar’s sharper move is rejecting *even conditioned personal rebirth across lifetimes* because empirically unverifiable past-life karma inevitably legitimizes caste in Indian society.',
    primarySourceDisproof: 'Milindapañha (flame simile) vs. TBHD Book IV, Part II, Sections II–III.',
    quickDiagnosticTest: 'Does Theravāda teach an unchanging soul (ātman) transmigrating? No. Why did Ambedkar still reject literal rebirth? Because even santāna-rebirth sustains past-life caste alibis.',
    argueToExposeIt: 'High-precision scholars keep classical Buddhist *anattā + santāna* distinct from Ambedkar’s *anattā + single-life/element-recombination* revision.',
  },
  {
    id: 'dist-dhamma-mere-secularism',
    trapName: 'Equating Ambedkar’s Anti-Theistic Dhamma with Value-Neutral Western Secularism',
    subfield: 'dhamma-prajna-karuna-ethics',
    severity: 'Subtle',
    confusedPair: 'Ethical-Moral Realism (Dhamma) vs. Legal-Procedural Secular Neutrality',
    whySmartLearnersFallForIt:
      'Ambedkar rejects God, soul, prayer, and miracles, sounding superficially like a standard Western secularist.',
    exactDistinction:
      'While rejecting supernatural *Religion*, Ambedkar insists *Dhamma* (social morality, Prajñā, Karuṇā, Maitrī) is indispensable because state law alone cannot restrain greed or build Fraternity ("morality is Dhamma, and Dhamma is morality").',
    primarySourceDisproof: 'TBHD Book III, Part I–II; "Buddha and the Future of His Religion" (1950).',
    quickDiagnosticTest: 'Would Ambedkar agree that a good citizen needs only obey state tax/criminal laws without cultivating Maitrī? No.',
    argueToExposeIt: 'Secular state neutrality handles jurisdiction; Dhamma supplies the moral conscience and affective solidarity without which constitutional democracy collapses.',
  },
  {
    id: 'dist-karuna-equals-maitri',
    trapName: 'Collapsing Maitrī into Karuṇā',
    subfield: 'dhamma-prajna-karuna-ethics',
    severity: 'Lethal',
    confusedPair: 'Karuṇā (Compassion for the Suffering) vs. Maitrī (Universal Fellowship Across All Beings)',
    whySmartLearnersFallForIt:
      'In casual English, "compassion" and "loving-kindness" are used interchangeably.',
    exactDistinction:
      'In TBHD Book III, Part IV, Ambedkar explicitly distinguishes them: Karuṇā is love/compassion specifically toward *suffering* beings, whereas Maitrī extends universal fellow-feeling to *all* beings—including peers, non-sufferers, and enemies—making Maitrī the broader, non-hierarchical engine of constitutional Fraternity.',
    primarySourceDisproof: 'The Buddha and His Dhamma, Book III, Part IV ("Karuṇā and Maitrī").',
    quickDiagnosticTest: 'Which virtue in Book III does Ambedkar call wider than Karuṇā because it embraces adversaries and equals alike?',
    argueToExposeIt: 'Explain why pity toward victims (Karuṇā alone) can subtly remain asymmetrical, whereas Maitrī enforces horizontal Fraternity.',
  },
  {
    id: 'dist-french-revolution-origin',
    trapName: 'Tracing Ambedkar’s Liberty–Equality–Fraternity Solely to the French Revolution',
    subfield: 'buddha-or-karl-marx',
    severity: 'Classic',
    confusedPair: '1789 French Enlightenment Exclusivism vs. Ambedkar’s Explicit Buddhist Attribution',
    whySmartLearnersFallForIt:
      'The slogan "Liberty, Equality, Fraternity" is world-famous from the French Revolution, and Ambedkar studied Western constitutionalism deeply.',
    exactDistinction:
      'While engaging Western thinkers (Dewey, Mill, Grote), Ambedkar explicitly declared in his Oct 3, 1954 All India Radio broadcast: "My social philosophy may be said to be enshrined in three words: Liberty, Equality, and Fraternity. Let no one, however, say that I have borrowed my philosophy from the French Revolution. I have not. My philosophy has roots in religion and not in political science. I have derived them from the teachings of my Master, the Buddha."',
    primarySourceDisproof: 'All India Radio Broadcast, "My Personal Philosophy" (Oct 3, 1954); Rathore, Ambedkar’s Preamble (2020).',
    quickDiagnosticTest: 'Recall Ambedkar’s exact Oct 3, 1954 denial regarding Paris 1789.',
    argueToExposeIt: 'Note the nuance: he certainly conversed with Dewey and European law, yet intentionally grounded the *moral soul* of the triad—especially Fraternity/Maitrī—in the Buddha.',
  },
  {
    id: 'dist-ambedkar-pro-capitalist',
    trapName: 'Reading "Buddha or Karl Marx" as a Pro-Capitalist Defense of Private Property',
    subfield: 'buddha-or-karl-marx',
    severity: 'Subtle',
    confusedPair: 'Anti-Dictatorship Critique of Marx vs. Endorsement of Laissez-Faire Capitalism',
    whySmartLearnersFallForIt:
      'Because Ambedkar rejects violent revolution and the dictatorship of the proletariat, Cold War readers enlist him as an anti-socialist liberal.',
    exactDistinction:
      'In Buddha or Karl Marx, Ambedkar *praises* Marx’s critique of private property and exploitation, cites the Buddha’s propertyless Saṅgha as non-violent communism, and in States and Minorities (1947) advocated constitutional State Socialism for key industries and collective farming.',
    primarySourceDisproof: 'Buddha or Karl Marx (1956); States and Minorities (1947), Article II, Section II.',
    quickDiagnosticTest: 'Did Ambedkar disagree with Marx on the evil of concentrated private property, or on the dictatorial means to abolish it?',
    argueToExposeIt: 'Ambedkar is a fierce critic of *both* unchecked capitalist landlordism and Stalinist dictatorship.',
  },
  {
    id: 'dist-neobuddhism-pejorative',
    trapName: 'Uncritically Adopting "Neo-Buddhism" as a Neutral Scholarly Term',
    subfield: 'contemporary-navayana-debate',
    severity: 'Subtle',
    confusedPair: '"Neo-Buddhism" (Implying Inauthenticity) vs. "Navayāna" (Fourth Vehicle)',
    whySmartLearnersFallForIt:
      'Older encyclopedias and journalists used "Neo-Buddhism" routinely as shorthand for Ambedkarite converts.',
    exactDistinction:
      'Many Dalit Buddhists and scholars reject "Neo-Buddhism" because it carries the dismissive implication of "not real Buddhism" (unlike older Asian schools), preferring *Navayāna* ("New Vehicle")—a constructive fourth Yāna continuous with Śrāvakayāna, Mahāyāna, and Vajrayāna.',
    primarySourceDisproof: 'Gary Tartakov, "B. R. Ambedkar and the Navayana Diksha"; Eleanor Zelliot, From Untouchable to Dalit.',
    quickDiagnosticTest: 'Ask how Mahāyāna would sound if critics persistently called it "Neo-Buddhism" to disqualify Nāgārjuna.',
    argueToExposeIt: 'Use *Navayāna* to preserve scholarly parity with the other three historical Buddhist vehicles.',
  },
  {
    id: 'dist-iconography-deification',
    trapName: 'Mistaking Paired Buddha–Ambedkar Statues for "Deifying Ambedkar"',
    subfield: 'contemporary-navayana-debate',
    severity: 'Classic',
    confusedPair: 'Hindu Avatāra/Deity Worship vs. Navayāna Civic–Ethical Memorialization',
    whySmartLearnersFallForIt:
      'Outsiders projecting Hindu mūrti-pūjā onto vihāra spaces assume flowers and garlands before Ambedkar’s statue mean converts made him a god.',
    exactDistinction:
      'Following Tartakov and Zelliot, paired imagery (Sarnath Buddha + blue-suited Ambedkar holding the Constitution) honors two complementary liberators—ethical awakening (Dhamma) and civic emancipation (Constitution)—explicitly rejecting divine worship in Vows 1–8 and the Buddha’s own anti-theism.',
    primarySourceDisproof: 'Gary Tartakov, Dalit Art and Visual Imagery (2012); 22 Vows (1956).',
    quickDiagnosticTest: 'What book is Ambedkar holding in Navayāna statues—a sacred revelation or the Indian Constitution?',
    argueToExposeIt: 'Flowers and *Vandana* express gratitude to an emancipator and teacher (*kalyāṇa-mitta*), not supplication to a cosmic deity.',
  },
  {
    id: 'dist-political-bhakti-harmless',
    trapName: 'Ignoring Ambedkar’s Link Between Religious Bhakti and Political Dictatorship',
    subfield: 'buddha-or-karl-marx',
    severity: 'Lethal',
    confusedPair: 'Charismatic Mass Mobilization vs. Constitutional Morality & Attadīpa',
    whySmartLearnersFallForIt:
      'Democratic politicians routinely rely on passionate personality cults to win elections, treating leader-devotion as normal enthusiasm.',
    exactDistinction:
      'In his Nov 25, 1949 Constituent Assembly farewell address, Ambedkar warned explicitly (citing J. S. Mill) that while bhakti in religion may seek personal salvation, "in politics, Bhakti or hero-worship is a sure road to degradation and to eventual dictatorship"—echoing the Buddha’s final attadīpa charge.',
    primarySourceDisproof: 'Constituent Assembly Debates, Vol. XI (Nov 25, 1949); Mahāparinibbāna Sutta (DN 16).',
    quickDiagnosticTest: 'Did Ambedkar encourage personal hero-worship of political saviors, or warn against it on the eve of the Constitution’s adoption?',
    argueToExposeIt: 'Pair Nov 25, 1949 with the Buddha’s refusal to appoint a successor: genuine democracy and Saddhamma both forbid surrendering critical reason to a charismatic strongman.',
  },
];
