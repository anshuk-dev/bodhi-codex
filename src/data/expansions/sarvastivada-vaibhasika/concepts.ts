import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Saṃghabhūti (trans.), Vibhāṣāśāstra (Piposha lun, T 1547)',
  'Buddhavarman (trans.), Abhidharmavibhāṣāśāstra (Apitan piposha lun, T 1546)',
  'Ghoṣaka, Abhidharmāmṛtarasaśāstra (Apitan ganluwei lun, T 1553)',
  'Upaśānta, Abhidharmahṛdayaśāstra (Apitan xin lun jing, T 1551)',
  'Skandhila, Abhidharmāvatāraśāstra (Ru apidamo lun, T 1554)',
  'Saṃghabhadra, Abhidharmasamayapradīpikā (Apidamo zang xianzong lun, T 1563)',
  'Anonymous (Neo-Vaibhāṣika / Vimalamitra?), Abhidharmadīpa with Vibhāṣāprabhāvṛtti (Jaini ed.)',
  'Yaśomitra, Sphuṭārthā Abhidharmakośavyākhyā (Wogihara ed.)',
  'Sthiramati, Tattvārthā Abhidharmakośabhāṣyaṭīkā (Tibetan Tengyur)',
  'Puguang, Jushelun Ji (T 1821) & Fabao, Jushelun Shu (T 1822)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'canon-vibhasa',
    name: 'Canon & Exegesis of Sarvāstivāda',
    summary:
      'Traces the textual architecture of the seven-book Ṣaṭpādābhidharma—Kātyāyanīputra’s Jñānaprasthāna as the body supported by six pādas—through the monumental Kaśmīra Abhidharmamahāvibhāṣā, Gandhāran Hṛdaya digests, Vasubandhu’s Kośabhāṣya, and Neo-Vaibhāṣika syntheses.',
    coreTension:
      'Kaśmīra Vaibhāṣika orthodoxy treating the Mahāvibhāṣā as quasi-canonical finality versus Gandhāran Westerners (Pāścātya / Bāhyaka) and Dārṣṭāntikas appealing directly to sūtra reasonableness.',
    whyOftenOverlooked:
      'Modern readers frequently treat Vasubandhu’s Abhidharmakośa as the sole voice of Sarvāstivāda, ignoring both the internal diversity recorded inside the Mahāvibhāṣā and the preceding Gandhāran Abhidharmahṛdaya tradition.',
  },
  {
    id: 'seventy-five-dharmas',
    name: 'The 75-Dharma Architecture',
    summary:
      'Examines the Pañcavastuka inventory of ultimate reals (dravya-sat): 11 rūpas (including avijñapti-rūpa), 1 citta, 46 caittas across six moral-functional groups, 14 viprayukta-saṃskāras, and 3 asaṃskṛtas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha).',
    coreTension:
      'Balancing exhaustive ontological realism (every genuinely irreducible explanatory factor must be an ultimate dravya) against the danger of proliferating hypostatized abstractions.',
    whyOftenOverlooked:
      'Casual readers memorize the headline "75 dharmas" without studying the exact exclusion rules—such as why amoha is subsumed under prajñā, why smṛti is universal, or why pratisaṃkhyā-nirodha is plural.',
  },
  {
    id: 'sarvam-asti',
    name: 'Pan-Temporal Realism (Sarvam Asti)',
    summary:
      'Analyzes the signature Sarvāstivāda thesis that past, present, and future dharmas all exist in substance (sarvadā asti), grounded in four canonical-philosophical proofs and the ontological bifurcation of timeless svabhāva from momentary kāritra.',
    coreTension:
      'Preserving genuine karmic causation, intentionality toward non-present objects, and scriptural authority without collapsing into eternalism (śāśvatavāda) or negating impermanence (anityatā).',
    whyOftenOverlooked:
      'Dismissed hastily as "naive eternalism" by critics who fail to distinguish macro-objects (prajñapti-sat, which do not exist eternally) from ultimate dharma-svabhāvas (which do).',
  },
  {
    id: 'four-masters-time',
    name: 'The Four Vaibhāṣika Masters on Time',
    summary:
      'Explores the classic Mahāvibhāṣā and Kośabhāṣya (V.25–26) four-way debate among Dharmatrāta (bhāvānyathātva), Ghoṣaka (lakṣaṇānyathātva), Vasumitra (avasthānyathātva), and Buddhadeva (anyonyathātva) over how one eternal svabhāva differentiates past, present, and future.',
    coreTension:
      'Finding a principle of temporal differentiation that neither alters the dharma’s immutable intrinsic nature (which risks Sāṃkhya pariṇāmavāda) nor relativizes time into simultaneity.',
    whyOftenOverlooked:
      'Students often memorize Vasumitra as "the winner" while overlooking why Dharmatrāta, Ghoṣaka, and Buddhadeva each represent enduring philosophical options in the metaphysics of time (substantial change, property-indexicalism, and B-series relationalism).',
  },
  {
    id: 'viprayukta-samskaras',
    name: 'Viprayukta-saṃskāras (14 Disjoined Forces)',
    summary:
      'Studies the third conditioned realm of dharmas neither physical nor mental: prāpti and aprāpti, nikāya-sabhāgatā, āsaṃjñika, the two meditative cessations, jīvitendriya, the four saṃskṛta-lakṣaṇas (with secondary anulakṣaṇas), and the three linguistic kāyas.',
    coreTension:
      'Explaining personal karmic continuity, species-likeness, biological life across mind-cessation, temporal change, and linguistic meaning without admitting an ātman or storehouse consciousness.',
    whyOftenOverlooked:
      'Because neither Theravāda nor Sautrāntika accepts them, the 14 viprayuktas are often treated as scholastic clutter rather than ingenious solutions to real problems in Buddhist metaphysics.',
  },
  {
    id: 'causation-epistemology',
    name: 'Six Causes, Four Conditions & Direct Realism',
    summary:
      'Maps the systematic causal matrix—six hetus (including simultaneous sahabhū-hetu and universal sarvatraga-hetu), four pratyayas, and five phalas—alongside partless atomic non-contact physics (paramāṇu) and direct perceptual realism (nirākāra-pratyakṣa).',
    coreTension:
      'Reconciling strict single-moment impermanence (kṣaṇikatva) with simultaneous mutual causation (sahabhū-hetu) and direct unmediated contact with external material aggregates.',
    whyOftenOverlooked:
      'Many textbooks conflate Sarvāstivāda direct realism with Sautrāntika representationalism, missing how simultaneous causation (sahabhū-hetu) is the very engine keeping direct realism alive.',
  },
  {
    id: 'samghabhadra-defense',
    name: 'Saṃghabhadra’s Orthodox Defense (Nyāyānusāra)',
    summary:
      'Follows Saṃghabhadra’s 5th-century Kaśmīra counter-offensive in the Abhidharmanyāyānusāra and Samayapradīpikā against Vasubandhu and Sthavira Śrīlāta—refining kāritra vs. sāmarthya and defending prāpti, avijñapti, and atomic aggregate perception.',
    coreTension:
      'Defending traditional Vaibhāṣika realism against devastating Sautrāntika parsimony critiques without abandoning the Mahāvibhāṣā’s canonical parameters.',
    whyOftenOverlooked:
      'Because the Nyāyānusāra survives only in Xuanzang’s dense Chinese translation rather than Sanskrit, Vasubandhu’s Kośabhāṣya is frequently read as having had the final word.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Ṣaṭpādābhidharma',
    transliteration: 'षट्पादाभिधर्म (Skt.) / 六足論 (Ch. liùzúlùn)',
    tradition: 'Canonical Sarvāstivāda Literature',
    meaning: 'The six auxiliary Abhidharma treatises ("six feet") surrounding Kātyāyanīputra’s central Jñānaprasthāna ("body").',
    source: 'Yaśomitra, Abhidharmakośavyākhyā I.3',
    contrastTerm: 'Sapta-pakaraṇa (Theravāda seven Abhidhamma books)',
    teachingCue: 'Never confuse the six feet + one body of Sarvāstivāda with the seven books of Pāli Abhidhamma—only the count of seven matches!',
  },
  {
    term: 'Pañcavastuka',
    transliteration: 'पञ्चवस्तुक (Skt.) / 五事 (Ch. wǔshì)',
    tradition: 'Vasumitra’s Prakaraṇapāda',
    meaning: 'The fivefold ontological classification of all dharmas into rūpa, citta, caitta, cittaviprayukta-saṃskāra, and asaṃskṛta.',
    source: 'Prakaraṇapāda ch. 1 (T 1542); Pañcavastukavibhāṣā',
    contrastTerm: 'Skandha–Āyatana–Dhātu sūtra taxonomies',
    teachingCue: 'The Pañcavastuka schema provided the master architecture later expanded to 75 (Vaibhāṣika) and 100 (Yogācāra) dharmas.',
  },
  {
    term: 'Pāścātya / Bāhyaka',
    transliteration: 'पाश्चात्य / बाह्यक (Skt.) / 西方師 (Ch.)',
    tradition: 'Intra-Sarvāstivāda Geography',
    meaning: 'The "Western Masters" or "Outsiders" of Gandhāra and Bactria, frequently contrasted with the orthodox Kaśmīra Vaibhāṣikas.',
    source: 'Abhidharmamahāvibhāṣā; Abhidharmakośabhāṣya I.3, II.22',
    contrastTerm: 'Kaśmīra Vaibhāṣika (Kāśmīrāḥ)',
    teachingCue: 'Gandhāran masters often favored simpler or more moderate positions than Kaśmīra orthodoxy.',
  },
  {
    term: 'Dārṣṭāntika',
    transliteration: 'दार्ष्टान्तिक (Skt.) / 譬喻師 (Ch. pìyùshī)',
    tradition: 'Early Anti-Vaibhāṣika Critics',
    meaning: '"Exemplifiers"—early Sarvāstivāda-adjacent critics (such as Kumāralāta and Buddhadeva’s associates) who privileged scriptural examples (dṛṣṭānta) over Vaibhāṣika reification and foreshadowed Sautrāntika.',
    source: 'Abhidharmamahāvibhāṣā (passim); Nyāyānusāra',
    contrastTerm: 'Vaibhāṣika orthodoxy',
    teachingCue: 'In the Mahāvibhāṣā, Dārṣṭāntika is often the derogatory or descriptive label for early prototypes of what later becomes Sautrāntika.',
  },
  {
    term: 'Bhāvānyathātva',
    transliteration: 'भावान्यथात्व (Skt.)',
    tradition: 'Four Masters on Time (Dharmatrāta)',
    meaning: '"Alteration of mode/state"—the view that a dharma preserves its dravya across the three times while changing its modal quality (bhāva), like gold shaped into a bowl or crown.',
    source: 'Abhidharmakośabhāṣya V.25',
    contrastTerm: 'Avasthānyathātva (Vasumitra)',
    teachingCue: 'Remember the Vaibhāṣika refutation: modal transformation of an eternal substrate collapses into Sāṃkhya pariṇāmavāda.',
  },
  {
    term: 'Lakṣaṇānyathātva',
    transliteration: 'लक्षणान्यथात्व (Skt.)',
    tradition: 'Four Masters on Time (Ghoṣaka)',
    meaning: '"Alteration of temporal mark"—the view that a dharma retains all three temporal characteristics simultaneously while foregrounding one, like a man attached to one woman without being detached from others.',
    source: 'Abhidharmakośabhāṣya V.25',
    contrastTerm: 'Avasthānyathātva (Vasumitra)',
    teachingCue: 'Critiqued for blending past, present, and future marks together in one dharma (adhva-sāṃkarya).',
  },
  {
    term: 'Avasthānyathātva',
    transliteration: 'अवस्थान्यथात्व (Skt.)',
    tradition: 'Four Masters on Time (Vasumitra)',
    meaning: '"Alteration of condition"—the orthodox Vaibhāṣika view that temporal difference reflects solely whether a dharma exercises kāritra (like a counting token placed in units, hundreds, or thousands).',
    source: 'Abhidharmakośabhāṣya V.25–26',
    contrastTerm: 'Anyonyathātva (Buddhadeva)',
    teachingCue: 'Same dravya, different positional efficacy (kāritra).',
  },
  {
    term: 'Anyonyathātva',
    transliteration: 'अन्योन्यथात्व (Skt.)',
    tradition: 'Four Masters on Time (Buddhadeva)',
    meaning: '"Mutual/relational alteration"—the view that one dharma is designated past, present, or future purely relative to preceding and succeeding dharmas, like one woman being both mother and daughter.',
    source: 'Abhidharmakośabhāṣya V.25–26',
    contrastTerm: 'Avasthānyathātva (Vasumitra)',
    teachingCue: 'Rejected for making all three times exist simultaneously within one single period.',
  },
  {
    term: 'Sāmarthya',
    transliteration: 'सामर्थ्य (Skt.) / 功能 (Ch. gōngnéng)',
    tradition: 'Saṃghabhadra’s Neo-Vaibhāṣika',
    meaning: 'Cooperative capacity or auxiliary functional power by which even past or future dharmas can serve as cognitive objects or assisting conditions without being present.',
    source: 'Saṃghabhadra, Nyāyānusāra ch. 52 (T 1562)',
    contrastTerm: 'Kāritra (fruit-projecting activity restricted to the present)',
    teachingCue: 'Saṃghabhadra splits causal power into kāritra (strictly present) and sāmarthya (possible across time).',
  },
  {
    term: 'Sahabhū-hetu',
    transliteration: 'सहभूहेतु (Skt.) / 俱有因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes',
    meaning: 'Simultaneous co-existent cause—dharmas arising at the exact same instant that reciprocally condition one another (anyonyaphala) or jointly generate a single effect (ekaphala).',
    source: 'Abhidharmakośabhāṣya II.50–51',
    contrastTerm: 'Sabhāga-hetu / Vipāka-hetu (diachronic causes)',
    teachingCue: 'Use the tripod of reeds analogy; note that simultaneous causation enables direct perception.',
  },
  {
    term: 'Saṃprayuktaka-hetu',
    transliteration: 'संप्रयुक्तकहेतु (Skt.) / 相應因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes',
    meaning: 'Associated mental cause—citta and its co-arising caittas sharing fivefold equality (āśraya, ālambana, ākāra, kāla, dravya).',
    source: 'Abhidharmakośabhāṣya II.34, II.53',
    contrastTerm: 'Viprayukta (disjoined from mind)',
    teachingCue: 'Every saṃprayuktaka-hetu is a sahabhū-hetu, but physical sahabhū-hetus (like the 4 elements) are NOT saṃprayuktaka.',
  },
  {
    term: 'Sabhāga-hetu',
    transliteration: 'सभागहेतु (Skt.) / 同類因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes',
    meaning: 'Homogeneous cause—past or present conditioned dharmas generating subsequent dharmas of the same moral species (kuśala → kuśala, etc.) within the same realm/stage.',
    source: 'Abhidharmakośabhāṣya II.52',
    contrastTerm: 'Vipāka-hetu (heterogeneous moral ripening)',
    teachingCue: 'Sabhāga-hetu preserves stream-continuity (niṣyanda-phala) in matter, mind, and viprayuktas alike.',
  },
  {
    term: 'Sarvatraga-hetu',
    transliteration: 'सर्वत्रगहेतु (Skt.) / 遍行因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes',
    meaning: 'Universal defilement cause—the eleven universal anuśayas (under darśana-heya of suffering and origin) that generate defilements across all five categories within the same bhūmi.',
    source: 'Abhidharmakośabhāṣya II.54, V.12',
    contrastTerm: 'Kāraṇa-hetu (universal across all dharmas)',
    teachingCue: '"Universal" here means universal across kleśa-classes in one realm, NOT across the whole cosmos.',
  },
  {
    term: 'Vipāka-hetu',
    transliteration: 'विपाकहेतु (Skt.) / 異熟因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes & Karma',
    meaning: 'Retributive maturation cause—only akuśala and sāsrava kuśala dharmas ripening across time into morally indeterminate (avyākṛta) sentient fruits.',
    source: 'Abhidharmakośabhāṣya II.54b–55',
    contrastTerm: 'Sabhāga-hetu (same-quality outflow)',
    teachingCue: 'Vipāka means "differently ripened": different in time AND different in moral species (morally active cause → morally neutral fruit).',
  },
  {
    term: 'Kāraṇa-hetu',
    transliteration: 'कारणहेतु (Skt.) / 能作因 (Ch.)',
    tradition: 'Vaibhāṣika Six Causes',
    meaning: 'Efficient/universal cause—all dharmas other than the effect itself (svato ’nye), ranging from active helpers to passive non-obstructing realities.',
    source: 'Abhidharmakośabhāṣya II.50a',
    contrastTerm: 'Hetu-pratyaya (the other five hetus)',
    teachingCue: 'Corresponds directly to adhipati-pratyaya and produces adhipati-phala.',
  },
  {
    term: 'Samanantara-pratyaya',
    transliteration: 'समनन्तरप्रत्यय (Skt.) / 等無間緣 (Ch.)',
    tradition: 'Vaibhāṣika Four Conditions',
    meaning: 'Equal and immediately antecedent condition—any citta-caitta cluster (except an Arhat’s final dying mind) making room for the very next mental moment.',
    source: 'Abhidharmakośabhāṣya II.62',
    contrastTerm: 'Ālambana-pratyaya (cognitive object condition)',
    teachingCue: 'Strictly mental: rūpa never serves as samanantara-pratyaya, though past pre-nirodha mind can span a meditative cessation gap.',
  },
  {
    term: 'Paramāṇu',
    transliteration: 'परमाणु (Skt.) / 極微 (Ch. jíwēi)',
    tradition: 'Vaibhāṣika Material Atomism',
    meaning: 'The minimal, partless, non-touching unit of matter (rūpa), never found isolated in nature but always bound in minimal eight-dravya clusters (saṃghāta-paramāṇu) in kāma-dhātu.',
    source: 'Abhidharmakośabhāṣya I.43–44, II.22',
    contrastTerm: 'Saṃghāta-paramāṇu / Aṇu (seven-atom aggregate)',
    teachingCue: 'Vaibhāṣika distinguishes conceptual partless dravya-paramāṇu from the minimal physical aggregate (saṃghāta).',
  },
  {
    term: 'Nikāya-sabhāgatā',
    transliteration: 'निकायसभागता (Skt.) / 眾同分 (Ch.)',
    tradition: 'Viprayukta-saṃskāra Taxonomy',
    meaning: 'Group homogeneity—a real disjoined dharma causing mutual resemblance among sentient beings of the same realm or species.',
    source: 'Abhidharmakośabhāṣya II.41',
    contrastTerm: 'Vaiśeṣika Sāmānya (realist universal)',
    teachingCue: 'Vasubandhu mocks nikāya-sabhāgatā as a veiled return to Vaiśeṣika sāmānya (universal "cow-ness" or "human-ness").',
  },
  {
    term: 'Pratisaṃkhyā-nirodha',
    transliteration: 'प्रतिसंख्यानिरोध (Skt.) / 擇滅無為 (Ch.)',
    tradition: 'Vaibhāṣika Unconditioned Dharmas',
    meaning: 'Cessation through discriminative wisdom—plural unconditioned disjunctions (visaṃyoga) from impure bonds, synonymous with Nirvāṇa.',
    source: 'Abhidharmakośabhāṣya I.6a, II.55',
    contrastTerm: 'Apratisaṃkhyā-nirodha (cessation through absent conditions)',
    teachingCue: 'Remember that pratisaṃkhyā-nirodha is plural—one distinct disjunction per severed kleśa-bond!',
  },
  {
    term: 'Nirākāra-pratyakṣa',
    transliteration: 'निराकारप्रत्यक्ष (Skt.)',
    tradition: 'Vaibhāṣika Epistemology',
    meaning: 'Image-less direct perception—the Vaibhāṣika theory that sensory consciousness apprehends external material aggregates directly without an internal mental representation (ākāra).',
    source: 'Abhidharmakośabhāṣya I.42, IX; Nyāyānusāra ch. 4',
    contrastTerm: 'Sākāra-jñāna (Sautrāntika representationalism)',
    teachingCue: 'Simultaneous causation lets the eye and object meet in the same kṣaṇa, eliminating any need for Sautrāntika mental snapshots.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'satpadabhidharma-corpus',
    name: 'Ṣaṭpādābhidharma (The Seven Canonical Treatises)',
    tier: 'Basic',
    subfield: 'canon-vibhasa',
    definition:
      'The seven foundational Abhidharma texts recognized as authoritative scripture by the Sarvāstivāda school: Kātyāyanīputra’s Jñānaprasthāna ("body") and six auxiliary "feet" (Saṅgītiparyāya, Dharmaskandha, Prajñaptiśāstra, Vijñānakāya, Dhātukāya, and Prakaraṇapāda).',
    intuitiveAnalogy:
      'Like a central architectural dome (Jñānaprasthāna) resting on six load-bearing pillars (pādas) that distribute earlier sūtra classifications into an interlocking doctrinal edifice.',
    mechanism:
      'While early pādas like the Saṅgītiparyāya and Dharmaskandha closely organize numerical Āgama lists, middle-period texts like the Vijñānakāya launch explicit polemics for sarvam asti and against Pudgalavāda, and Vasumitra’s Prakaraṇapāda introduces the fivefold Pañcavastuka ontology; Kātyāyanīputra then synthesizes the whole system in the Jñānaprasthāna.',
    nuanceAndEdgeCases:
      'Crucially, Sarvāstivādins regarded these seven works as Buddhavacana (either spoken by the Buddha across occasions and compiled by disciples, or directly authorized), whereas Sautrāntikas rejected their canonical status as late human compositions (śāstras). Only the Prakaraṇapāda / Dharmaskandha survive in substantial Sanskrit fragments; the corpus is preserved in Chinese (mostly Xuanzang).',
    argueAndTeachPlaybook:
      'Contrast the seven-text Sarvāstivāda Abhidharma with the seven-text Theravāda Abhidhamma: same number (7), completely different texts—showing independent parallel evolution from shared mātṛkā roots.',
    linkedConceptIds: ['mahavibhasa-orthodoxy', 'seventy-five-dharmas-system'],
    linkedSuiteIds: ['councils-and-canonization', 'theravada-abhidhamma'],
    primarySource: 'Jñānaprasthāna (T 1544); Yaśomitra, Kośavyākhyā I.3',
    recallAnchor: '1 Body (Jñānaprasthāna) + 6 Feet (Saṅgīti, Dharmaskandha, Prajñapti, Vijñāna, Dhātu, Prakaraṇa).',
  },
  {
    id: 'mahavibhasa-orthodoxy',
    name: 'The Abhidharmamahāvibhāṣā & Kaśmīra Orthodoxy',
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    definition:
      'The vast 200-fascicle encyclopedic commentary on Kātyāyanīputra’s Jñānaprasthāna compiled in Kaśmīra (c. 2nd century CE), which defined the "Vaibhāṣika" ("Vibhāṣā-followers") doctrinal orthodoxy.',
    intuitiveAnalogy:
      'A multi-volume Supreme Court digest recording dissenting opinions from Gandhāran Westerners and Dārṣṭāntikas before issuing Kaśmīra’s binding majority rulings.',
    mechanism:
      'Rather than offering a single monologue, the Mahāvibhāṣā preserves dozens of competing sub-school views (Dharmatrāta, Ghoṣaka, Vasumitra, Buddhadeva, Pārśva, Dārṣṭāntikas, Vibhajyavādins, Pudgalavādins) and systematically adjudicates them via scriptural harmonization and Abhidharma logic.',
    nuanceAndEdgeCases:
      'Three Chinese translations survive (Saṅghabhūti’s partial Vibhāṣā T 1547, Buddhavarman’s 60-fascicle T 1546, and Xuanzang’s complete 200-fascicle T 1545), revealing editorial strata and shifts in Kaśmīra institutional authority over time.',
    argueAndTeachPlaybook:
      'Remind advanced readers that the Mahāvibhāṣā is actually a goldmine for studying early heterodox voices (like Dārṣṭāntika and Pāścātya) precisely because it quotes them extensively before refuting them.',
    linkedConceptIds: ['satpadabhidharma-corpus', 'kasmira-vs-pascatya'],
    linkedSuiteIds: ['early-sectarianism', 'councils-and-canonization'],
    primarySource: 'Abhidharmamahāvibhāṣā (T 1545)',
    recallAnchor: 'Kaśmīra’s 200-fascicle adjudication of the Jñānaprasthāna—birthplace of the name "Vaibhāṣika."',
  },
  {
    id: 'kasmira-vs-pascatya',
    name: 'Kaśmīra Vaibhāṣikas vs. Gandhāra Westerners (Pāścātyas)',
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    definition:
      'The internal doctrinal divide within Sarvāstivāda between the strict Kaśmīra establishment (Kāśmīrāḥ) and the Gandhāran/Bactrian "Western Masters" (Pāścātyas / Bāhyakas), whose views frequently align with Dharmaśrī’s Abhidharmahṛdaya and receive sympathetic treatment from Vasubandhu.',
    intuitiveAnalogy:
      'Like two regional supreme courts interpreting the same constitution: Kaśmīra insists on maximalist literalism (treating every structural factor as a real dravya), while Gandhāra leans toward doctrinal economy.',
    mechanism:
      'Key points of dispute include: whether every single moment of Buddha-speech is literally a Buddha-word dravya vs. mere acoustic convention; subtle differences in atomic aggregation and spatial orientation; the classification of certain meditative attainments and anusayas; and strict adherence to every Vibhāṣā verdict.',
    nuanceAndEdgeCases:
      'Vasubandhu often sides with the Gandhāran Pāścātyas or Dārṣṭāntikas before moving all the way to Sautrāntika presentism—meaning "Sarvāstivāda" was never a monolith.',
    argueAndTeachPlaybook:
      'Whenever you see "Kāśmīrāḥ" vs. "Pāścātyāḥ" in the Abhidharmakośabhāṣya, recognize an intra-Sarvāstivāda regional schism, not necessarily a Sarvāstivāda-vs.-Theravāda debate.',
    linkedConceptIds: ['mahavibhasa-orthodoxy', 'hrdaya-digest-lineage'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya I.3, II.22, IV.1; Mahāvibhāṣā',
    recallAnchor: 'Kaśmīra = strict maximalist Vibhāṣā orthodoxy; Gandhāra (Pāścātya) = Western Sarvāstivāda moderates.',
  },
  {
    id: 'hrdaya-digest-lineage',
    name: 'The Abhidharmahṛdaya Digest Lineage (Dharmaśrī to Vasubandhu)',
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    definition:
      'The Gandhāran–Bactrian handbook tradition—launched by Dharmaśrī’s Abhidharmahṛdaya (T 1550) and expanded by Upaśānta (T 1551), Dharmatrāta (Saṃyuktābhidharmahṛdaya, T 1552), and Skandhila (Abhidharmāvatāra, T 1554)—that distilled Sarvāstivāda into structured mnemonic verses.',
    intuitiveAnalogy:
      'If the Mahāvibhāṣā is an unruly 20-volume encyclopedia, Dharmaśrī’s Hṛdaya is the sleek textbook whose chapter outline Vasubandhu inherited and perfected.',
    mechanism:
      'Dharmaśrī organized Abhidharma into ten logical topics (dhātu, saṃskāra, karma, anuśaya, āryapudgala, jñāna, samādhi, sūtra, prakīrṇaka, and discussion), establishing the topical architecture directly mirrored by Vasubandhu’s eight-chapter Abhidharmakośa.',
    nuanceAndEdgeCases:
      'Ghoṣaka’s Abhidharmāmṛtarasa (T 1553) offers an alternative prose summary, while Skandhila’s Abhidharmāvatāra organizes the whole path strictly around the 8 categories (5 skandhas + 3 asaṃskṛtas).',
    argueAndTeachPlaybook:
      'Trace the pedagogical arc: Ṣaṭpādābhidharma → Mahāvibhāṣā → Hṛdaya digests → Kośakārikā/Bhāṣya → Nyāyānusāra.',
    linkedConceptIds: ['mahavibhasa-orthodoxy', 'kasmira-vs-pascatya'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Dharmaśrī, Abhidharmahṛdaya (T 1550); Dharmatrāta, Saṃyuktābhidharmahṛdaya (T 1552)',
    recallAnchor: 'Dharmaśrī’s Hṛdaya created the thematic verse-digest blueprint for Vasubandhu’s Kośa.',
  },
  {
    id: 'darstantika-critics',
    name: 'Dārṣṭāntika Skeptics Inside the Mahāvibhāṣā',
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    definition:
      'A reformist exegetical wing repeatedly cited in the Mahāvibhāṣā who challenged Kaśmīra’s proliferation of real dravyas—rejecting real viprayukta-saṃskāras, avijñapti-rūpa, and pan-temporal realism in favor of sūtra-guided analogies (dṛṣṭānta).',
    intuitiveAnalogy:
      'The empirical minimalists sitting inside the Sarvāstivāda seminar room, constantly asking: "Did the Buddha actually teach this extra entity, or are we reifying grammar?"',
    mechanism:
      'Associated with figures like Kumāralāta (and overlapping on select issues with Buddhadeva), Dārṣṭāntikas argued that only present dharmas exist, mental factors reduce to modes of citta (in some lineages), and prāpti/lakṣaṇas are merely nominal expressions.',
    nuanceAndEdgeCases:
      'Scholars (such as Katō Junshō and Collett Cox) note that "Dārṣṭāntika" initially functioned as a broad critical label in the Mahāvibhāṣā before coalescing into the more self-conscious "Sautrāntika" ("Sūtra-followers") identity by the time of Śrīlāta and Vasubandhu.',
    argueAndTeachPlaybook:
      'Show that Sautrāntika did not suddenly invade from outside; its core anti-realist arguments were already germinating among Dārṣṭāntika dissenters inside the Mahāvibhāṣā.',
    linkedConceptIds: ['mahavibhasa-orthodoxy', 'kasmira-vs-pascatya'],
    linkedSuiteIds: ['sautrantika-critique', 'early-sectarianism'],
    primarySource: 'Abhidharmamahāvibhāṣā (T 1545); Nyāyānusāra',
    recallAnchor: 'Dārṣṭāntika = early sūtra-and-example critics in the Mahāvibhāṣā, direct precursors of Sautrāntika.',
  },
  {
    id: 'rupa-eleven-taxonomy',
    name: 'The Eleven Rūpa Dharmas & Threefold Matrix',
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    definition:
      'The eleven ultimate material dharmas: five translucent sense-organs (rūpa-prasāda), five physical sense-objects (including the 4 mahābhūtas + 7 upādāya tangibles inside spraṣṭavya), and one invisible, non-obstructive unmanifest matter (avijñapti-rūpa).',
    intuitiveAnalogy:
      'Five organic receivers, five physical broadcast channels, plus one silent moral tape-recording imprinted in subtle matter.',
    mechanism:
      'The 5 sense faculties are NOT the gross fleshly eyeball or ear-lobe (adhiṣṭhāna), but ultra-subtle translucent matter (prasāda-rūpa) arranged at their surface/interior capable of apprehending objects. Only visible color/shape (rūpa-āyatana) is both visible (sanidarśana) and obstructive (sapratigha); the other 9 manifest rūpas are invisible yet obstructive.',
    nuanceAndEdgeCases:
      'Notice that visible rūpa-āyatana subdivides into color (varṇa: blue, yellow, red, white, etc.) and shape (saṃsthāna: long, short, square, round)—and Vaibhāṣikas famously assert shape is a real dravya distinct from color, whereas Sautrāntikas reduce shape to spatial arrangement of colors!',
    argueAndTeachPlaybook:
      'Highlight the distinction between the gross physical eye (golaka) and the actual cakṣur-indriya (rūpa-prasāda) so students do not mistake Abhidharma sense-bases for naive anatomy.',
    linkedConceptIds: ['seventy-five-dharmas-system', 'avijnapti-rupa-karma'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya I.9–13, I.29',
    recallAnchor: '1 visible-obstructive + 9 invisible-obstructive + 1 invisible-non-obstructive (avijñapti) = 11 rūpas.',
  },
  {
    id: 'avijnapti-rupa-karma',
    name: 'Avijñapti-rūpa (Unmanifest Moral Matter)',
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    definition:
      'An imperceptible, non-obstructive material dharma generated by intense bodily/vocal action (vijñapti) or meditative absorption that preserves moral discipline (saṃvara) or habitual immorality (asaṃvara) across unrelated states of mind.',
    intuitiveAnalogy:
      'Like striking a bronze bell (vijñapti): long after the strike ends, an inaudible structural resonance (avijñapti) continues humming inside the alloy regardless of what else happens in the room.',
    mechanism:
      'Classified in three types: prātimokṣa-saṃvara (vow-discipline, kāma-dhātu only, generated via ritual speech/posture and persisting till death or renunciation), dhyāna-saṃvara (co-arising with rūpa-dhātu meditative minds), and anāsrava-saṃvara (co-arising with noble path-minds). It is morally wholesome or unwholesome despite being rūpa—an exception to the rule that matter is morally neutral!',
    nuanceAndEdgeCases:
      'Wait—ordinary rūpa is morally indeterminate (avyākṛta), yet avijñapti-rūpa IS kuśala or akuśala! Why? Because it is propelled by strong moral cetanā/vijñapti and produces karmic maturation. Sautrāntikas reject avijñapti-rūpa as a contradiction in terms ("moral matter?!") and replace it with mental seeds/resolution.',
    argueAndTeachPlaybook:
      'Emphasize the astonishing rule-exception: avijñapti-rūpa is the ONLY kind of matter in Sarvāstivāda that can be morally wholesome or unwholesome!',
    linkedConceptIds: ['rupa-eleven-taxonomy', 'prapti-and-aprapti'],
    linkedSuiteIds: ['sautrantika-critique', 'theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya I.11, IV.4–17',
    recallAnchor: 'Invisible, non-obstructive, yet dependent on the 4 elements—and the ONLY moral rūpa.',
  },
  {
    id: 'citta-single-category',
    name: 'Single Citta Category & Six-Consciousness Architecture',
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    definition:
      'Vaibhāṣika counts citta (mind/vijñāna) as a single dharma category—bare apprehension of an object’s bare presence (vastu-mātra-grahaṇa)—differentiated functionally into six consciousnesses by sense-base.',
    intuitiveAnalogy:
      'Electricity is a single type of phenomenon that manifests as lamp-light, fan-motion, or heater-warmth depending solely on the appliance (sense-organ) through which it runs.',
    mechanism:
      'While citta apprehends the bare object, its accompanying caittas apprehend specific qualities (pleasure via vedanā, conceptual marks via saṃjñā, volition via cetanā). Crucially, two cittas can NEVER arise simultaneously in one continuum (ekasantāne dvicittābhāva).',
    nuanceAndEdgeCases:
      'Because only one citta exists per instant, Vaibhāṣika rejects both Theravāda’s distinct bhavaṅga/manodvāra mechanics and Yogācāra’s simultaneous 7th/8th consciousnesses—forcing Vaibhāṣika to offload multi-stream continuity onto prāpti and avijñapti.',
    argueAndTeachPlaybook:
      'Show how the "one citta per moment" rule is the hidden engine driving half of Vaibhāṣika metaphysics: if you can only run one conscious thread at a time, you need prāpti and avijñapti for background states.',
    linkedConceptIds: ['caitta-six-subgroups', 'seventy-five-dharmas-system'],
    linkedSuiteIds: ['yogacara-cittamatra', 'theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya I.16–17, II.34',
    recallAnchor: 'One citta per moment (upalabdhi); 6 senses = 6 bases, NOT 6 separate ontological dharma types.',
  },
  {
    id: 'caitta-six-subgroups',
    name: 'The 46 Caittas Across Six Functional Subgroups',
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    definition:
      'The forty-six mental factors associated with citta, partitioned into 10 universal (mahābhūmika), 10 wholesome-universal (kuśala-mahābhūmika), 6 defiled-universal (kleśa-mahābhūmika), 2 unwholesome-universal (akuśala-mahābhūmika), 10 minor defilements (parītta-kleśa-bhūmika), and 8 indeterminate (aniyata).',
    intuitiveAnalogy:
      'An operating system’s core background processes (10 universal), ethical security suite (10 wholesome), malware suites (6 defiled / 2 unwholesome), localized bugs (10 minor defilements), and modular plug-ins (8 variable factors).',
    mechanism:
      'Every citta has at least the 10 mahābhūmikas. If wholesome, add the 10 kuśala-mahābhūmikas (total 20, plus vitarka/vicāra in kāma/first dhyāna = 22). If unwholesome, add the 6 kleśa-mahābhūmikas + 2 akuśala-mahābhūmikas + relevant aniyata/parītta factors. Notice that vitarka and vicāra co-exist simultaneously in Vaibhāṣika despite being coarse and subtle inquiry!',
    nuanceAndEdgeCases:
      'A classic scholarly detail: Dharmatrāta and Vasubandhu note minor count variations across texts (e.g., whether rāga/pratigha/māna/vicikitsā are placed in aniyata to yield 46, and why vitarka/vicāra coexist). Also, the 10 parītta-kleśa-bhūmikas (anger, enmity, envy, stinginess, etc.) operate only in manovijñāna and never with one another simultaneously.',
    argueAndTeachPlaybook:
      'Walk students through building a minimal wholesome mind-moment (1 citta + 10 universal + 10 wholesome + vitarka/vicāra = 23 mental items) to make the 46-caitta table come alive.',
    linkedConceptIds: ['citta-single-category', 'samprayuktaka-hetu-concept'],
    linkedSuiteIds: ['theravada-abhidhamma', 'yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya II.23–33',
    recallAnchor: '10 + 10 + 6 + 2 + 10 + 8 = 46 Caittas; minimum mental cluster in any citta = 11 (1 citta + 10 mahābhūmika).',
  },
  {
    id: 'mahabhumika-ten',
    name: 'The Ten Mahābhūmika Mental Factors',
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    definition:
      'The ten universal mental factors co-arising with every moment of consciousness without exception: vedanā, cetanā, saṃjñā, chanda, sparśa, mati (prajñā), smṛti, manaskāra, adhimokṣa, and samādhi.',
    intuitiveAnalogy:
      'The bare minimum perceptual-volitional cockpit of any conscious event: feeling tone, drive, labeling, contact, minimal discernment, memory-retention, attention, resolve, and focus.',
    mechanism:
      'Because these ten are morally indeterminate in baseline capacity, even an intense burst of rage involves smṛti (holding the provocation in mind), samādhi (focusing on the enemy), and mati/prajñā (distinguishing target from backdrop)—though corrupted into wrong mindfulness and wrong concentration.',
    nuanceAndEdgeCases:
      'Theravāda Abhidhamma puts only 7 factors in its universal sabbacittasādhāraṇa list (omitting chanda, adhimokṣa, prajñā, smṛti, samādhi—placing sati and paññā strictly in wholesome sobhana!). This is a golden exam contrast between the two Abhidharma traditions.',
    argueAndTeachPlaybook:
      'Ask: "Can an angry murderer have smṛti and samādhi?" Under Theravāda: NO (sati is strictly wholesome). Under Sarvāstivāda: YES (baseline cognitive retention and focus are morally neutral mahābhūmikas).',
    linkedConceptIds: ['caitta-six-subgroups'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya II.24',
    recallAnchor: 'Sarvāstivāda includes prajñā, smṛti, and samādhi in ALL minds (10 universals); Theravāda excludes them (7 universals).',
  },
  {
    id: 'pratitya-and-svabhava-compatibility',
    name: 'Compatibility of Svabhāva with Pratītyasamutpāda',
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    definition:
      'The Vaibhāṣika thesis that every conditioned dharma possesses an immutable intrinsic nature (svabhāva) while remaining thoroughly dependently originated (pratītyasamutpanna) with respect to its temporal arising into kāritra.',
    intuitiveAnalogy:
      'Sodium and chlorine each possess an invariant chemical essence (svabhāva), yet table salt crystals still arise purely through dependent conditions (temperature, saturation, bonding).',
    mechanism:
      'Vaibhāṣikas separate essential identity (what kind of dharma X is, fixed eternally as fire’s heat or earth’s solidity) from existential activation (when X enters the present via six causes and four conditions). Thus pratītyasamutpāda governs activation and causal interaction, while svabhāva prevents fire from turning into water or nothingness.',
    nuanceAndEdgeCases:
      'This exact distinction becomes Nāgārjuna’s bullseye in Mūlamadhyamakakārikā ch. 15: Nāgārjuna argues that whatever depends on causes and conditions is "fabricated" (kṛtaka) and therefore cannot possess genuine svabhāva ("akṛtrimaḥ svabhāvo hi nirapekṣaḥ paratra ca").',
    argueAndTeachPlaybook:
      'Teach students NEVER to define Vaibhāṣika svabhāva using Nāgārjuna’s polemical definition ("independent existence"); always specify that Vaibhāṣika svabhāva means irreducible typological identity, not causal independence.',
    linkedConceptIds: ['svabhava-svalaksana', 'sarvam-asti-four-arguments'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'analytic-buddhist-philosophy'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 76; Abhidharmakośabhāṣya V.25',
    recallAnchor: 'Vaibhāṣika svabhāva = dependent on causes for kāritra, independent only of conceptual imputation.',
  },
  {
    id: 'scriptural-proof-sarvam-asti',
    name: 'The Scriptural Proof (Āgama Authority for Past/Future Rūpa)',
    tier: 'Basic',
    subfield: 'sarvam-asti',
    definition:
      'The first of the four classic Vaibhāṣika arguments for sarvam asti, citing canonical Āgama passages where the Buddha speaks directly of past and future rūpa as existing ("asti atītaṃ rūpam...") and instructs disciples to relinquish attachment to them.',
    intuitiveAnalogy:
      'You cannot be urged by a physician to renounce or turn away from a literal zero—if the Buddha commanded dispassion toward past and future aggregates, those aggregates must be real targets of attachment.',
    mechanism:
      'Combining texts like the Paramārthaśūnyatā-sūtra and Saṃyuktāgama teachings on the three times, Sarvāstivādins argue that the Buddha’s literal phrasing ("there exists past matter, there exists future matter") establishes pan-temporal existence as direct Buddhavacana.',
    nuanceAndEdgeCases:
      'Sautrāntikas counter in AKBh V.25 with a grammatical/hermeneutical move: the Buddha used "asti" (exists) as an idiomatic particle covering "was" (bhūtapūrva) and "will be" (bhaviṣyat)—just as one says "there is the past eclipse" or "there is an absence of light."',
    argueAndTeachPlaybook:
      'Stage the hermeneutical clash: Vaibhāṣika literalism ("asti means asti across tense!") vs. Sautrāntika idiomatic pragmatism ("asti here is conventional shorthand for past-existence and future-potential").',
    linkedConceptIds: ['sarvam-asti-four-arguments', 'dual-object-vijnana-proof'],
    linkedSuiteIds: ['councils-and-canonization', 'sautrantika-critique'],
    primarySource: 'Vijñānakāya ch. 1; Abhidharmakośabhāṣya V.25',
    recallAnchor: 'Proof #1: Āgama sūtras literally state "asti atītaṃ rūpam"; Sautrāntika replies "asti is idiomatic for was/will be."',
  },
  {
    id: 'dual-object-vijnana-proof',
    name: 'The Dual-Condition Consciousness & Non-Objectless Cognition Proofs',
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    definition:
      'The second and third classic proofs for sarvam asti: consciousness requires two real conditions (faculty + ālambana object), and every genuine cognition must take an existent referent rather than absolute nothingness (nirālambanā buddhi is impossible).',
    intuitiveAnalogy:
      'A pair of tongs cannot grip empty air—likewise, awareness (vijñāna) is inherently relational and cannot arise unless both an organ-support and a genuinely existent object anchor it.',
    mechanism:
      'Even when we remember yesterday’s fire or anticipate tomorrow’s sunrise, manovijñāna unmistakably arises with a determinate content. If past and future dharmas were completely non-existent (asat), manovijñāna would arise from a single condition (manas alone) and apprehend sheer nothingness—violating the sūtra law "dvayaṃ pratītya vijñānasyotpādaḥ."',
    nuanceAndEdgeCases:
      'Vasubandhu challenges this using negative existentials ("the thirteenth āyatana," "prior non-existence of sound") and perceptual illusions: if cognition can take a non-existent as its intentional target, it needs no real past dravya. Saṃghabhadra replies that even negative judgments synthesize real existing linguistic/elemental dravyas.',
    argueAndTeachPlaybook:
      'Connect this debate directly to modern analytic philosophy of intentionality (Meinong’s Jungle vs. Russell’s Theory of Descriptions): Vaibhāṣika plays the "Meinongian/direct-referentialist" role against Sautrāntika’s representationalist/deflationary semantics.',
    linkedConceptIds: ['sarvam-asti-four-arguments', 'samghabhadra-objectless-cognition'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Vijñānakāya ch. 1; Abhidharmakośabhāṣya V.25–27',
    recallAnchor: 'Proofs #2 & #3: Dvayaṃ pratītya vijñānam + no nirālambana cognition → past/future objects must be real.',
  },
  {
    id: 'past-karma-efficacy-proof',
    name: 'The Past-Karma Efficacy Proof (Phala-utpatti)',
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    definition:
      'The fourth classic proof for sarvam asti: since a wholesome or unwholesome action performed long ago yields its karmic maturation fruit (vipāka-phala) in the distant future, the past deed must still exist as a real dharma rather than vanishing into sheer non-being.',
    intuitiveAnalogy:
      'An uncashed check written last year can still settle a debt today only if the underlying obligation remains legally real; an extinguished zero cannot pay for anything.',
    mechanism:
      'Vaibhāṣikas reject action-at-a-temporal-distance out of absolute nothingness: if a past action became totally non-existent (abhūtvā bhāvaḥ / bhūtvā abhāvaḥ) immediately upon ceasing, there would be no causal bridge connecting moral action to distant rebirth.',
    nuanceAndEdgeCases:
      'This proof directly catalyzes the invention of Sautrāntika’s bīja (mental seed / santati-pariṇāma-viśeṣa) and Yogācāra’s ālayavijñāna: presentists can only refute Vaibhāṣika’s fourth proof by inventing a present-tense causal proxy (seeds/traces) to carry karmic efficacy forward!',
    argueAndTeachPlaybook:
      'Highlight the architectural watershed in Indian Buddhism: every school had to choose one of three solutions to karmic delay—(1) Real past dharmas (Sarvāstivāda), (2) Causal mental seeds in the stream (Sautrāntika), or (3) Storehouse consciousness (Yogācāra).',
    linkedConceptIds: ['sarvam-asti-four-arguments', 'vipaka-hetu-concept'],
    linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya V.25',
    recallAnchor: 'Proof #4: Ex nihilo nihil fit—if past karma were total nothingness, how could it ripen into future rebirth?',
  },
  {
    id: 'karitra-vs-svabhava',
    name: 'Svabhāva vs. Kāritra (Essence vs. Temporal Efficacy)',
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    definition:
      'The core Vaibhāṣika metaphysical distinction separating what a dharma timelessly is (its unchanging svabhāva/dravya) from when it acts (its momentary kāritra, causal efficacy defining the present).',
    intuitiveAnalogy:
      'A stage actor’s identity remains constant backstage (future), onstage under the spotlight (present), and in the green room after the scene (past); stepping into the spotlight is kāritra, not acquiring a new essence.',
    mechanism:
      'Conditioned dharmas never gain or lose svabhāva; they are neither created ex nihilo nor annihilated into nothingness. Instead, when supporting causes and conditions assemble, a dharma’s kāritra flashes for one kṣaṇa, transferring it from future to present, and immediately lapses into the past.',
    nuanceAndEdgeCases:
      'Crucially, "entering the present" does NOT mean spatial locomotion (as if the future were a storage room in the sky); it is a purely functional change of condition (avasthā). Yet critics still press: how can a dharma gain kāritra without changing?',
    argueAndTeachPlaybook:
      'Emphasize that Vaibhāṣika rejects both creation ex nihilo (abhūtvā bhāva) and absolute destruction (bhūtvā abhāva)—a dharma’s trajectory is purely modal/functional via kāritra.',
    linkedConceptIds: ['vasumitra-avasthanyathatva', 'samghabhadra-karitra-samarthya'],
    linkedSuiteIds: ['sautrantika-critique', 'nagarjuna-madhyamaka'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 76–77; Abhidharmakośabhāṣya V.25–27',
    recallAnchor: 'Svabhāva = timeless essence; Kāritra = momentary spotlight of present efficacy.',
  },
  {
    id: 'sautrantika-presentism-contrast',
    name: 'Sautrāntika Presentism & Bīja Counter-Model',
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    definition:
      'The rival presentist ontology championed by Vasubandhu in the Abhidharmakośabhāṣya against Sarvāstivāda: only the present moment exists (dharmas arise out of prior non-existence and perish completely into non-existence), while karmic continuity is carried by subtle transformational capacities (bīja) in the stream.',
    intuitiveAnalogy:
      'Instead of storing every past and future domino standing upright forever in an invisible warehouse, each falling domino imparts a momentum-trace onto the very next domino in the present.',
    mechanism:
      'Sautrāntikas invoke the Paramārthaśūnyatā-sūtra ("the eye, arising, comes from nowhere; ceasing, goes nowhere") to argue that Sarvāstivāda’s eternal svabhāvas contradict genuine dependent origination—and replace real past karma with santati-pariṇāma-viśeṣa (distinctive transformation of the mental continuum).',
    nuanceAndEdgeCases:
      'Paradoxically, while Vaibhāṣikas look more eternalist on svabhāva, Sautrāntikas face their own severe puzzles: how can an absolute past non-entity be known by memory, and how does bīja work without collapsing into a cryptic viprayukta-saṃskāra?',
    argueAndTeachPlaybook:
      'Present the Vaibhāṣika–Sautrāntika duel as a genuine philosophical stalemate with symmetric costs: pan-temporal realism has the kāritra regress, while strict presentism struggles with truthmakers for past/future statements and memory.',
    linkedConceptIds: ['sarvam-asti-four-arguments', 'samghabhadra-karitra-samarthya'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Abhidharmakośabhāṣya V.25–27, IX',
    recallAnchor: 'Paramārthaśūnyatā-sūtra ("comes from nowhere, goes nowhere") = Sautrāntika’s silver bullet against sarvam asti.',
  },
  {
    id: 'dharmatrata-bhavanyathatva',
    name: 'Dharmatrāta’s Bhāvānyathātva (Change of Mode)',
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    definition:
      'The first of the four Mahāvibhāṣā temporal theories, proposed by Bhadanta Dharmatrāta, holding that a dharma traverses future, present, and past through an alteration of its mode or existential quality (bhāva) while its substance (dravya) remains unaltered.',
    intuitiveAnalogy:
      'A lump of gold molded successively into a bowl, a crown, and a bracelet—or milk curdling into yogurt: the gold-substance stays constant while its modal form (bhāva) alters.',
    mechanism:
      'When a dharma enters the present, it abandons its "future mode" and assumes its "present mode"; when it passes away, it drops the present mode and assumes the "past mode," leaving its dravya intact.',
    nuanceAndEdgeCases:
      'Why does Vaibhāṣika orthodoxy reject Dharmatrāta? Because positing real changing modes (bhāvas) inherent in a permanent dravya reproduces Sāṃkhya’s pariṇāmavāda (where prakṛti stays eternal while its guṇa-modes evolve)—and leaves unanswered what causes the mode itself to arise and perish!',
    argueAndTeachPlaybook:
      'Note carefully: this Bhadanta Dharmatrāta of the Mahāvibhāṣā is distinguished by modern scholars from the later Dharmatrāta who compiled the Saṃyuktābhidharmahṛdaya.',
    linkedConceptIds: ['vasumitra-avasthanyathatva', 'ghosaka-laksananyathatva'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
    recallAnchor: 'Dharmatrāta = gold-vessel / milk-curd (bhāvānyathātva) → rejected as Sāṃkhya pariṇāmavāda.',
  },
  {
    id: 'ghosaka-laksananyathatva',
    name: 'Ghoṣaka’s Lakṣaṇānyathātva (Change of Temporal Mark)',
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    definition:
      'The second Mahāvibhāṣā temporal theory, proposed by Bhadanta Ghoṣaka, holding that a dharma permanently possesses all three temporal characteristics (lakṣaṇas)—past, present, and future—yet is designated "present" when the present characteristic is manifested without losing the others.',
    intuitiveAnalogy:
      'A man passionately attached to one woman at a particular moment is not thereby devoid of attraction toward other women; similarly, a present dharma manifests its present mark without shedding its past and future marks.',
    mechanism:
      'By denying that a dharma ever lacks any temporal mark, Ghoṣaka avoids claiming that new properties pop into being ex nihilo (unlike Dharmatrāta’s emerging bhāvas).',
    nuanceAndEdgeCases:
      'Vaibhāṣikas reject Ghoṣaka because if every dharma always possesses past, present, and future lakṣaṇas simultaneously, the three time-periods become ontologically conflated (adhva-sāṃkarya)—and Ghoṣaka’s analogy fails because mere latent potential for attraction is not actual simultaneous co-occurrence.',
    argueAndTeachPlaybook:
      'Compare Ghoṣaka’s view to contemporary "indexical/multi-tense realism" where every event bears all relational temporal profiles yet only one is highlighted.',
    linkedConceptIds: ['dharmatrata-bhavanyathatva', 'vasumitra-avasthanyathatva'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
    recallAnchor: 'Ghoṣaka = man attached to one woman yet un-detached from others (lakṣaṇānyathātva) → rejected for mixing the three times.',
  },
  {
    id: 'buddhadeva-anyonyathatva',
    name: 'Buddhadeva’s Anyonyathātva (Relational Temporality)',
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    definition:
      'The fourth Mahāvibhāṣā temporal theory, proposed by Bhadanta Buddhadeva, holding that a single dharma is designated past, present, or future purely relationally (apekṣayā) with respect to what precedes and follows it.',
    intuitiveAnalogy:
      'One and the exact same woman is simultaneously called "daughter" in relation to her mother and "mother" in relation to her own child—without undergoing any internal change whatsoever.',
    mechanism:
      'No extra bhāva, lakṣaṇa, or kāritra needs to be added to a dharma’s dravya; its temporal status is an extrinsic relational description determined by its position in the causal series.',
    nuanceAndEdgeCases:
      'Vaibhāṣikas dismiss Buddhadeva because relational designation would make all three times coexist within a single time-period (e.g., within the past itself, an earlier past event is "past" relative to a middle past event, which is "future" relative to the earlier one)—dissolving objective presentness!',
    argueAndTeachPlaybook:
      'Point out the striking philosophical irony: Buddhadeva is essentially defending McTaggart’s B-series (earlier-than / later-than relations) against the Mahāvibhāṣā’s demand for an objective A-series "now"!',
    linkedConceptIds: ['vasumitra-avasthanyathatva', 'karitra-vs-svabhava'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
    recallAnchor: 'Buddhadeva = woman as daughter/mother (anyonyathātva) → rejected because it flattens all three times into B-series relativity.',
  },
  {
    id: 'four-masters-comparative-grid',
    name: 'Comparative Matrix of the Four Masters on Time',
    tier: 'Advanced',
    subfield: 'four-masters-time',
    definition:
      'The overarching structural comparison in Abhidharmakośabhāṣya V.25–26 evaluating all four Vaibhāṣika temporal theories along three axes: what changes, what analogy proves it, and what philosophical flaw disqualifies three of them.',
    intuitiveAnalogy:
      'Four attempts to square the same circle: how to keep an immutable essence (dravya) while accounting for genuine temporal passage.',
    mechanism:
      '(1) Dharmatrāta changes bhāva (gold-vessel → rejected as Sāṃkhya transformation); (2) Ghoṣaka foregrounds one lakṣaṇa (attached man → rejected as temporal confusion); (3) Vasumitra changes avasthā via kāritra (abacus token → endorsed as Vaibhāṣika orthodoxy); (4) Buddhadeva relativizes via anyonyathātva (mother-daughter → rejected as collapsing three times into one).',
    nuanceAndEdgeCases:
      'Note that even Dharmatrāta, Ghoṣaka, and Buddhadeva are treated with deep respect in the Mahāvibhāṣā as great Sarvāstivāda elders ("Bhadanta")—their disagreement is strictly intra-school over how to articulate sarvam asti, not whether sarvam asti is true.',
    argueAndTeachPlaybook:
      'Use this 4-row grid as a diagnostic anchor in seminars: mastering the exact Sanskrit name, analogy, and refutation of each master guarantees immunity against AKBh V.25–26 traps.',
    linkedConceptIds: ['dharmatrata-bhavanyathatva', 'ghosaka-laksananyathatva', 'vasumitra-avasthanyathatva', 'buddhadeva-anyonyathatva'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya V.25–26; Mahāvibhāṣā ch. 77',
    recallAnchor: 'Dharmatrāta (bhāva/gold) • Ghoṣaka (lakṣaṇa/man) • Vasumitra (avasthā/token — orthodox) • Buddhadeva (anyonya/mother-daughter).',
  },
  {
    id: 'non-samskrta-timelessness',
    name: 'Temporal Exclusion of Unconditioned Dharmas',
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    definition:
      'The Vaibhāṣika doctrinal rule that only the 72 conditioned (saṃskṛta) dharmas exist in and traverse the three times; the 3 unconditioned (asaṃskṛta) dharmas exist outside the three times entirely (adhva-vinirmukta).',
    intuitiveAnalogy:
      'Past, present, and future are lanes on a racetrack for conditioned sprinters (kāritra); unconditioned dharmas are the stadium foundation itself—real, yet never running in any lane.',
    mechanism:
      'Because "past, present, and future" are defined strictly in terms of whether a dharma has ceased, is exercising, or has not yet exercised kāritra—and asaṃskṛtas never exercise kāritra—they cannot be located in past, present, or future without falsely turning them into impermanent conditioned entities.',
    nuanceAndEdgeCases:
      'Careful: even though asaṃskṛtas have no kāritra and lie outside time, their PRĀPTI (in the case of the two nirodhas) IS conditioned and DOES exist within the three times! That is how an Arhat enters liberation at a specific historical moment without making Nirvāṇa itself temporal.',
    argueAndTeachPlaybook:
      'Ask: "If Nirvāṇa is timeless, how can someone attain it on Tuesday?" Answer: Nirvāṇa (pratisaṃkhyā-nirodha) doesn’t change on Tuesday; the monk’s prāpti of it arises on Tuesday!',
    linkedConceptIds: ['three-asamskrtas', 'prapti-and-aprapti'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya I.5–6, V.25',
    recallAnchor: '72 Saṃskṛtas = inside the 3 times; 3 Asaṃskṛtas = real yet outside time (only their prāpti enters time).',
  },
  {
    id: 'viprayukta-fourteen-inventory',
    name: 'Complete Inventory of the 14 Cittaviprayukta-saṃskāras',
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    definition:
      'The complete fourteen-item list of conditioning forces disjoined from mind and matter: (1) prāpti, (2) aprāpti, (3) nikāya-sabhāgatā, (4) āsaṃjñika, (5) asaṃjñi-samāpatti, (6) nirodha-samāpatti, (7) jīvitendriya, (8–11) jāti, sthiti, jarā, anityatā, and (12–14) nāma-kāya, pada-kāya, vyañjana-kāya.',
    intuitiveAnalogy:
      'The invisible structural architecture of reality: tethers (1–2), species-molds (3), unconsciousness-blockers (4–6), biological timers (7–11), and semantic carriers (12–14).',
    mechanism:
      'Each item bridges a gap left by pure physicalism (rūpa) and pure mentalism (citta/caitta): neither physical atoms nor conscious mind-moments can account for unconscious life-duration, cross-realm species uniformity, temporal rise-and-decay of matter itself, or fixed linguistic meanings.',
    nuanceAndEdgeCases:
      'Note that AKBh II.35 explicitly adds "ādi" ("and others like these"), indicating subtle debates on whether items like sāmagrī (assembly) or pṛthagjanatva (ordinary-personhood, subsumed under aprāpti of āryadharmas in Vaibhāṣika!) count separately—in contrast to Yogācāra’s 24 viprayuktas, which explicitly add pṛthagjanatva, pravṛtti, etc.',
    argueAndTeachPlaybook:
      'Chunk the 14 items into four functional clusters (2 Possessions + 1 Species + 3 Mind-Stoppers + 5 Life/Time Marks + 3 Language Units = 14) for effortless mastery.',
    linkedConceptIds: ['prapti-and-aprapti', 'samskrta-laksanas-four', 'linguistic-kayas-three'],
    linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya II.35–47',
    recallAnchor: '2 (Prāpti/Aprāpti) + 1 (Sabhāgatā) + 3 (Āsaṃjñika/2 Samāpattis) + 5 (Jīvita + 4 Lakṣaṇas) + 3 (Nāma/Pada/Vyañjana) = 14.',
  },
  {
    id: 'samskrta-laksanas-four',
    name: 'The Four Saṃskṛta-lakṣaṇas & Eight-plus-One Regress Closure',
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    definition:
      'The four primary conditioning marks—origination (jāti), duration (sthiti), decay (jarā), and impermanence (anityatā)—which, paired with four secondary marks (anulakṣaṇas), act simultaneously to produce, sustain, weaken, and terminate every single conditioned dharma.',
    intuitiveAnalogy:
      'A firework rocket packaged with four built-in fuses—ignition, burn-hold, fade, and blowout—each paired with a miniature partner fuse so they all fire together in a single self-contained flash.',
    mechanism:
      'Every single conditioned dharma arises accompanied by 4 primary lakṣaṇas and 4 secondary anulakṣaṇas (jātijāti, sthitisthti, jarājarā, anityatānityatā). Primary jāti generates the dharma plus the 7 other marks (excluding itself); secondary jātijāti generates primary jāti alone—closing the causal loop without infinite regress.',
    nuanceAndEdgeCases:
      'Notice the counterintuitive consequence: in Vaibhāṣika, ALL FOUR lakṣaṇas operate within the SAME single moment (kṣaṇa), rather than across four successive moments—so jarā (decay) does not mean gradual aging across years, but the instantaneous weakening that hands the dharma over to anityatā!',
    argueAndTeachPlaybook:
      'Clarify why Vaibhāṣikas reject Sautrāntika’s sequential reading of the Trilakṣaṇasūtra: if jāti occurred at t₁ and anityatā at t₃, then a dharma would exist without impermanence at t₁!',
    linkedConceptIds: ['viprayukta-fourteen-inventory', 'sahabhu-hetu-simultaneous'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya II.45–46',
    recallAnchor: 'Primary jāti produces 8 items (dharma + 3 primary + 4 secondary); jātijāti produces 1 (primary jāti).',
  },
  {
    id: 'linguistic-kayas-three',
    name: 'Nāma-kāya, Pada-kāya, and Vyañjana-kāya (Linguistic Realism)',
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    definition:
      'Three cittaviprayukta-saṃskāra dharmas accounting for semantic structure: vyañjana-kāya (phoneme/syllable bases), nāma-kāya (word/name units denoting entities), and pada-kāya (syntactic sentence units expressing relations).',
    intuitiveAnalogy:
      'Airwaves from a loudspeaker are temporary physical vibrations (śabda), whereas the actual English words and propositions ("All conditioned things are impermanent") are objective semantic patterns carried by those waves.',
    mechanism:
      'Audible sound (śabda-āyatana) arises and vanishes syllable by syllable, never co-existing simultaneously as a full word or sentence. To explain how discrete sounds convey unified meanings, Vaibhāṣika holds that vocal sound manifests real non-physical, non-mental nāma/pada/vyañjana dharmas which manovijñāna grasps.',
    nuanceAndEdgeCases:
      'Crucial debate in AKBh I.25–26 & II.47: what is "Buddhavacana" (the Buddha’s teaching)? Kaśmīra Vaibhāṣikas insist it is fundamentally nāma-pada-vyañjana-kāya (viprayukta-saṃskāra), whereas some Westerners/Sautrāntikas identify it with vocal sound (śabda/vāc).',
    argueAndTeachPlaybook:
      'Connect this directly to the ancient Indian Bhartṛhari/Mīmāṃsā sphoṭa problem: how do momentary sequential phonemes ever yield one unified sentence-meaning?',
    linkedConceptIds: ['viprayukta-fourteen-inventory', 'kasmira-vs-pascatya'],
    linkedSuiteIds: ['sautrantika-critique', 'pramana-epistemology'],
    primarySource: 'Abhidharmakośabhāṣya I.25–26, II.47',
    recallAnchor: 'Vyañjana (phonemes) → Nāma (names/words) → Pada (sentences): all three are non-acoustic viprayukta reals.',
  },
  {
    id: 'asamjnika-and-samapattis',
    name: 'Āsaṃjñika, Asaṃjñi-samāpatti & Nirodha-samāpatti',
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    definition:
      'Three closely related cittaviprayukta-saṃskāra dharmas whose sole causal function is temporarily halting all conscious mental activity (citta and caittas): āsaṃjñika (the unconscious celestial rebirth state), asaṃjñi-samāpatti (worldly meditation attaining it), and nirodha-samāpatti (Ārya cessation attainment).',
    intuitiveAnalogy:
      'Three distinct circuit-breakers that pause the mind-stream: one karmic-cosmological (rebirth among Unconscious Gods), one worldly-ascetic (fourth dhyāna non-perception), and one transcendent-noble (nirodha-samāpatti).',
    mechanism:
      'Why classify a mind-blocking force as a real viprayukta dharma? Because if mind simply stopped on its own with nothing actively blocking it, nothing would explain why consciousness stays suspended for aeons (āsaṃjñika) or days (samāpatti) and then restarts at a determinate threshold.',
    nuanceAndEdgeCases:
      'Watch the subtle karma/fruit pairing: asaṃjñi-samāpatti (attained by ordinary meditators) acts as the cause whose vipāka-fruit is āsaṃjñika rebirth in the fourth dhyāna heaven! By contrast, nirodha-samāpatti is attained only by Anāgāmins and Arhats and yields no karmic rebirth fruit.',
    argueAndTeachPlaybook:
      'Drill the triad cleanly: asaṃjñi-samāpatti = non-Ārya meditation cause; āsaṃjñika = its unconscious heaven vipāka; nirodha-samāpatti = Ārya peaceful abiding.',
    linkedConceptIds: ['viprayukta-fourteen-inventory', 'samanantara-pratyaya-concept'],
    linkedSuiteIds: ['early-buddhist-praxis', 'yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya II.41b–44',
    recallAnchor: 'Three mind-stoppers: Asaṃjñi-samāpatti (cause) → Āsaṃjñika (heaven fruit); Nirodha-samāpatti (Ārya only).',
  },
  {
    id: 'prajnapti-viprayukta-prthagjanatva',
    name: 'Why Pṛthagjanatva Is NOT Separate from Aprāpti',
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    definition:
      'The sharp Vaibhāṣika parsimony rule (AKBh II.40) explaining "ordinary worldling status" (pṛthagjanatva) simply as the aprāpti (non-acquisition) of noble outflows-free dharmas (ārya-dharmas), refusing to add a 15th separate dharma.',
    intuitiveAnalogy:
      'Unlicensed status is not a second physical certificate in your pocket—it is simply the absence of a driver’s license (aprāpti of Ārya-dharmas).',
    mechanism:
      'When an ordinary person attains the Path of Seeing (darśana-mārga, specifically duḥkhe dharmajñāna-kṣānti), the aprāpti of noble dharmas ceases and prāpti of noble dharmas arises—automatically ending pṛthagjanatva.',
    nuanceAndEdgeCases:
      'Crucial comparative detail: later Yogācāra (which expands 14 viprayuktas to 24) and some early Abhidharma texts DO list pṛthagjanatva separately, whereas orthodox Vaibhāṣika folds it cleanly into aprāpti!',
    argueAndTeachPlaybook:
      'Show that Vaibhāṣika realism, despite its reputation for multiplying entities, still applies internal Occam’s razor whenever aprāpti already suffices.',
    linkedConceptIds: ['prapti-and-aprapti', 'viprayukta-fourteen-inventory'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya II.40',
    recallAnchor: 'Vaibhāṣika pṛthagjanatva = aprāpti of ārya-dharmas (NOT a 15th viprayukta, unlike Yogācāra’s 24-item list).',
  },
  {
    id: 'six-hetus-four-pratyayas',
    name: 'The Six-Cause, Four-Condition, Five-Fruit Architecture',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The complete Vaibhāṣika causal calculus combining six causes (kāraṇa, sahabhū, sabhāga, saṃprayuktaka, sarvatraga, vipāka), four conditions (hetu, samanantara, ālambana, adhipati), and five fruits (vipāka, niṣyanda, visaṃyoga, puruṣakāra, adhipati).',
    intuitiveAnalogy:
      'A multi-dimensional engineering blueprint specifying vertical lineage (sabhāga), horizontal co-support (sahabhū/saṃprayuktaka), moral delayed-action (vipāka), defilement contagion (sarvatraga), cognitive intentionality (ālambana), and cosmic non-obstruction (kāraṇa/adhipati).',
    mechanism:
      'Every conditioned dharma arises through an intersection of these axes: e.g., a wholesome mental moment requires 4 conditions (5 hetus as hetu-pratyaya; previous citta as samanantara; its object as ālambana; everything else non-obstructing as adhipati), whereas physical matter requires only 2 conditions (hetu-pratyaya and adhipati-pratyaya, lacking samanantara and ālambana).',
    nuanceAndEdgeCases:
      'Memorize the exact condition counts per dharma class (AKBh II.64): citta-caittas require all 4 pratyayas; the two mind-stopping samāpattis require 3 pratyayas (all except ālambana!); rūpa and the remaining viprayuktas require 2 pratyayas (hetu and adhipati); asaṃskṛtas have 0 productive pratyayas.',
    argueAndTeachPlaybook:
      'Drill the 4 / 3 / 2 / 0 condition-count table from AKBh II.64—it instantly unlocks dozens of Abhidharma causation questions.',
    linkedConceptIds: ['sahabhu-hetu-simultaneous', 'karana-hetu-concept', 'samanantara-pratyaya-concept'],
    linkedSuiteIds: ['theravada-abhidhamma', 'nagarjuna-madhyamaka'],
    primarySource: 'Abhidharmakośabhāṣya II.49–65',
    recallAnchor: 'Citta/Caitta = 4 pratyayas; 2 Samāpattis = 3 (no ālambana); Rūpa/other Viprayuktas = 2; Asaṃskṛtas = 0.',
  },
  {
    id: 'karana-hetu-concept',
    name: 'Kāraṇa-hetu & Adhipati-pratyaya (Non-Obstruction Holism)',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The broadest causal relation in Vaibhāṣika: every dharma in existence other than the effect itself (svato ’nye), encompassing both active cooperative helps (like eye and light for seeing) and passive non-obstruction (anāvaraṇa).',
    intuitiveAnalogy:
      'The open air in a stadium does not push a runner forward, yet if the air froze solid the runner could not move—passive non-obstruction is itself a causal condition.',
    mechanism:
      'Because kāraṇa-hetu includes passive non-obstruction, even past, future, and unconditioned dharmas (such as ākāśa and Nirvāṇa) serve as kāraṇa-hetu for present events, mapping exactly onto adhipati-pratyaya and yielding adhipati-phala.',
    nuanceAndEdgeCases:
      'Wait: does a dharma serve as kāraṇa-hetu for ITSELF? Never ("svato ’nye"—all dharmas other than itself!), preventing self-causation (svata utpatti). Notice also that unlike the other 5 hetus, kāraṇa-hetu is excluded from hetu-pratyaya.',
    argueAndTeachPlaybook:
      'Highlight the contrast between active kāraṇa-hetu (sahakāri, like soil and water) and passive kāraṇa-hetu (anāvaraṇa-mātra, like distant Mt. Sumeru).',
    linkedConceptIds: ['six-hetus-four-pratyayas', 'three-asamskrtas'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya II.50a, II.61',
    recallAnchor: 'Kāraṇa-hetu = svato ’nye (all other dharmas) = Adhipati-pratyaya → Adhipati-phala.',
  },
  {
    id: 'samprayuktaka-hetu-concept',
    name: 'Saṃprayuktaka-hetu & Fivefold Mental Equality',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The mental association cause binding citta and its co-arising caittas through five simultaneous equalities: same sense-organ support (āśraya), cognitive object (ālambana), mode/aspect (ākāra), instant (kāla), and numerical token-unity (dravya).',
    intuitiveAnalogy:
      'A chamber ensemble playing the exact same measure at the exact same tempo from the exact same score—one violinist, one cellist, one flutist (same dravya = one token each), never two violinists playing different songs.',
    mechanism:
      'Saṃprayuktaka-hetu is a strict mental subset of sahabhū-hetu: all associated causes are simultaneous causes, sharing the identical puruṣakāra-phala, yet emphasizing cognitive unification into a single coherent experiential episode.',
    nuanceAndEdgeCases:
      'Crucial catch: "same dravya" (dravya-samatā) does NOT mean they share the same substance or svabhāva! It means that in any one mind-moment there is strictly ONE token of citta, ONE token of vedanā, ONE token of saṃjñā, etc.—never two parallel feelings in a single mind.',
    argueAndTeachPlaybook:
      'Always disambiguate dravya-samatā immediately—even advanced readers misread it as "identical svabhāva," which would destroy the whole distinction among caittas.',
    linkedConceptIds: ['caitta-six-subgroups', 'sahabhu-hetu-simultaneous'],
    linkedSuiteIds: ['theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya II.34, II.53',
    recallAnchor: '5 Equalities: Āśraya, Ālambana, Ākāra, Kāla, Dravya (1 token per type—NOT same svabhāva!).',
  },
  {
    id: 'sabhaga-hetu-concept',
    name: 'Sabhāga-hetu & Niṣyanda-phala (Stream Homogeneity)',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The diachronic causal principle by which past or present conditioned dharmas generate subsequent dharmas of the exact same moral species (wholesome, unwholesome, or indeterminate) within the same cosmological realm (bhūmi), yielding a natural outflow fruit (niṣyanda-phala).',
    intuitiveAnalogy:
      'Habit momentum or biological heredity: wheat seeds yield wheat shoots (not barley), and wholesome practice reinforces future wholesome inclination.',
    mechanism:
      'Sabhāga-hetu cannot operate backward or simultaneously—it works strictly from past/present to present/future, explaining habit formation, physical continuity of material streams, and gradual spiritual cultivation (except that supramundane anāsrava path-dharmas can act as sabhāga-hetu across realms since they are unattached to bhūmis!).',
    nuanceAndEdgeCases:
      'Two advanced twists from AKBh II.52: (1) anāsrava (pure path) dharmas transcend bhūmi boundaries and act as sabhāga-hetu regardless of realm, and (2) while a weaker moral factor can act as sabhāga-hetu for an equal or stronger future factor (e.g., first-grade meditation aiding ninth-grade meditation), a superior path stage does NOT act as sabhāga-hetu for an inferior one!',
    argueAndTeachPlaybook:
      'Contrast sabhāga-hetu (same moral quality → niṣyanda-phala) with vipāka-hetu (active moral quality → neutral avyākṛta vipāka-phala).',
    linkedConceptIds: ['vipaka-hetu-concept', 'six-hetus-four-pratyayas'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya II.52',
    recallAnchor: 'Sabhāga-hetu = same moral class, same bhūmi (except anāsrava) → Niṣyanda-phala.',
  },
  {
    id: 'vipaka-hetu-concept',
    name: 'Vipāka-hetu & Moral Asymmetry of Karmic Maturation',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The exclusively ethical causal law whereby morally unwholesome (akuśala) or defiled-wholesome (sāsrava kuśala) dharmas produce a morally indeterminate (avyākṛta) sentient maturation fruit (vipāka-phala) across a temporal gap.',
    intuitiveAnalogy:
      'Planting a bitter or sweet mango pit (morally charged action) eventually grows into a neutral tree-trunk and healthy/sickly body (morally indeterminate vipāka—suffering or pleasant bodily birth-endowment, not itself a new sin or virtue).',
    mechanism:
      'Neither morally neutral (avyākṛta) dharmas—because they lack moral potency like rotten seeds—nor outflow-free noble (anāsrava) dharmas—because they cut off cyclic rebirth—can ever be vipāka-hetu. Furthermore, vipāka-phala applies ONLY to sentient beings (sattvākhya), never to insentient landscapes (bhājanaloka, which are adhipati-phala!).',
    nuanceAndEdgeCases:
      'Vital distinction: pleasant/painful bodily birth, sensory organs, and lifespan (jīvitendriya) are vipāka-phala; external mountains, weather, and shared environments are collective adhipati-phala, NOT vipāka-phala!',
    argueAndTeachPlaybook:
      'Clarify the common misconception that "everything you experience, including weather or a rock falling, is vipāka": in strict Vaibhāṣika Abhidharma, insentient external worlds are adhipati-phala, while sentient organismic traits are vipāka-phala.',
    linkedConceptIds: ['sabhaga-hetu-concept', 'past-karma-efficacy-proof'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya II.54b–57',
    recallAnchor: 'Vipāka-hetu = akuśala or sāsrava kuśala ONLY → Vipāka-phala = avyākṛta & sentient-only (sattvākhya).',
  },
  {
    id: 'samanantara-pratyaya-concept',
    name: 'Samanantara-pratyaya & Cross-Gap Mental Continuity',
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    definition:
      'The immediately antecedent mental condition by which a ceasing citta-caitta cluster vacates the single mental slot for its equal successor—operating strictly within mind, yet capable of spanning unconscious meditative cessations via sarvam asti.',
    intuitiveAnalogy:
      'A single-lane relay baton handoff: the runner at t₁ steps off the track so the runner at t₂ takes the exact single-lane slot—even if a meditation-pause keeps the track empty for three days before t₂ enters.',
    mechanism:
      'Even though nirodha-samāpatti suspends consciousness for days, the pre-cessation mind (existing permanently as a past dharma under sarvam asti) serves directly as samanantara-pratyaya for the post-cessation mind—the moment the blocking viprayukta dharma expires.',
    nuanceAndEdgeCases:
      'Remember the famous sole exception: the final dying consciousness (carama-citta) of an Arhat entering nirupadhiśeṣa-parinirvāṇa has no successor mind and therefore is NOT a samanantara-pratyaya.',
    argueAndTeachPlaybook:
      'Demonstrate how samanantara-pratyaya + sarvam asti shields Vaibhāṣika from needing either Theravāda bhavaṅga or Yogācāra ālayavijñāna.',
    linkedConceptIds: ['asamjnika-and-samapattis', 'six-hetus-four-pratyayas'],
    linkedSuiteIds: ['yogacara-cittamatra', 'theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya II.44, II.62',
    recallAnchor: 'Citta/caitta only; spans nirodha-samāpatti via sarvam asti; sole exception = Arhat’s final citta.',
  },
  {
    id: 'paramanu-atomism',
    name: 'Paramāṇu Atomism & Non-Contact Sevenfold Molecules',
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    definition:
      'The Vaibhāṣika physical theory reducing all extended matter to partless, momentary minimal units (dravya-paramāṇu) that never occur in isolation and aggregate into seven-atom molecular arrays (aṇu) without touching.',
    intuitiveAnalogy:
      'Like a central drone flanked symmetrically by six hovering drones (front, back, left, right, above, below) held in formation by air currents (vāyu-dhātu) without physically colliding.',
    mechanism:
      'In kāma-dhātu, the smallest physical aggregate (saṃghāta-paramāṇu) always contains at least 8 inseparable dravyas (4 elements + color, odor, taste, touch). To avoid both spatial collapse (if partless atoms touched completely) and infinite divisibility (if they touched partially), Kaśmīra Vaibhāṣikas deny atomic contact (asparśana), claiming atoms cluster at minimal separation.',
    nuanceAndEdgeCases:
      'Note the internal disagreement cited in AKBh I.43: Vasumitra denies contact; Bhadanta (Dharmatrāta?) equates "contact" with sheer gapless proximity (nirantaratva). Vasubandhu later turns both options against atomism in Viṃśatikā 12–14: if a central atom is surrounded on six sides, it already has six directional faces and cannot be partless!',
    argueAndTeachPlaybook:
      'Walk students through Vasubandhu’s later Viṃśatikā refutation straight out of AKBh I.43—showing that Yogācāra anti-atomism grew directly out of Vaibhāṣika’s own non-contact dilemma.',
    linkedConceptIds: ['rupa-eleven-taxonomy', 'dravya-vs-prajnapti'],
    linkedSuiteIds: ['yogacara-cittamatra', 'sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya I.43–44, II.22',
    recallAnchor: 'Partless paramāṇus never touch (asparśana), yet unite in 8-dravya minimal clusters (kāma-dhātu).',
  },
  {
    id: 'nirakara-direct-realism',
    name: 'Vaibhāṣika Direct Epistemological Realism (Nirākāra-pratyakṣa)',
    tier: 'Advanced',
    subfield: 'causation-epistemology',
    definition:
      'The Vaibhāṣika theory of perception holding that sensory consciousness directly apprehends present external material objects (bāhyārtha-pratyakṣa) without any intermediary mental image or likeness (nirākāra).',
    intuitiveAnalogy:
      'Opening a clear window directly onto a garden (direct realism) rather than watching a live-streamed CCTV monitor of a garden that vanished a millisecond ago (Sautrāntika representationalism).',
    mechanism:
      'Because sahabhū-hetu allows sense-faculty, sense-object, and sensory consciousness to operate simultaneously within the same present kṣaṇa, the mind does not need to construct an internal replica (ākāra) of an already-perished cause; external objects are directly given as ālambana-pratyaya.',
    nuanceAndEdgeCases:
      'Vaibhāṣikas further classify perception into three kinds: indriya-pratyakṣa (sensory direct apprehension), anubhava-pratyakṣa (experiential mental apprehension), and buddhi-pratyakṣa (discriminative cognition)—before later Sautrāntika/Yogācāra epistemology narrowed pratyakṣa strictly to non-conceptual sensation.',
    argueAndTeachPlaybook:
      'Map the three-stage epistemological evolution of Buddhism: Vaibhāṣika direct realism (nirākāra) → Sautrāntika representationalism (sākāra + external inference) → Yogācāra idealism (sākāra without external matter).',
    linkedConceptIds: ['sahabhu-hetu-simultaneous', 'paramanu-atomism', 'samghabhadra-samcaya-perception'],
    linkedSuiteIds: ['sautrantika-critique', 'pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Abhidharmakośabhāṣya I.42, IX; Nyāyānusāra ch. 4',
    recallAnchor: 'Simultaneous causation enables direct contact-free apprehension of external objects (nirākāra-pratyakṣa).',
  },
  {
    id: 'caksuh-pasyati-debate',
    name: 'The "Eye Sees" (Cakṣuḥ Paśyati) Controversy',
    tier: 'Intermediate',
    subfield: 'causation-epistemology',
    definition:
      'The famous AKBh I.42 debate over the agent/locus of visual perception, in which Kaśmīra Vaibhāṣika defends the thesis that the translucent physical eye-faculty (cakṣur-indriya) sees when supported by eye-consciousness—against Vijñānavādin/Dharmatrāta claims that consciousness sees.',
    intuitiveAnalogy:
      'Like arguing that the camera lens itself captures the scene when powered on—because putting a wall in front of the lens blocks sight, whereas consciousness itself is non-physical and cannot be blocked by walls.',
    mechanism:
      'Vaibhāṣikas prove cakṣur-indriya is the seer via four arguments: (1) walls/obstacles block the eye-organ (sapratigha), not consciousness; (2) consciousness cannot simultaneously see two directions at once unless anchored in physical organs; (3) the sūtra literally says "seeing forms with the eye" (cakṣuṣā rūpāṇi dṛṣṭvā).',
    nuanceAndEdgeCases:
      'Vasubandhu (Sautrāntika) cuts through the entire controversy with an anti-essentialist punchline: "Like chewing space!" Asking whether the eye sees or consciousness sees falsely presumes an agent-instrument split—seeing is simply the momentary arising of visual consciousness dependent on eye and form.',
    argueAndTeachPlaybook:
      'Use AKBh I.42 to show how Vaibhāṣikas push functional analysis toward substance-realism (making cakṣus the literal seer) while Vasubandhu pushes it toward deflationary process-relationalism.',
    linkedConceptIds: ['rupa-eleven-taxonomy', 'nirakara-direct-realism'],
    linkedSuiteIds: ['sautrantika-critique', 'buddhavacana-nikayas'],
    primarySource: 'Abhidharmakośabhāṣya I.42',
    recallAnchor: 'Vaibhāṣika: Cakṣur-indriya sees (blocked by walls); Vasubandhu: "Who sees?" is an empty grammatical question.',
  },
  {
    id: 'samghabhadra-nyayanusara-project',
    name: 'Saṃghabhadra’s Nyāyānusāra & Samayapradīpikā Counter-Offensive',
    tier: 'Advanced',
    subfield: 'samghabhadra-defense',
    definition:
      'The monumental 5th-century Neo-Vaibhāṣika polemical synthesis by Master Saṃghabhadra—comprising the 80-fascicle Abhidharmanyāyānusāra ("Conformance to Correct Reasoning," T 1562) and its summary Samayapradīpikā (T 1563)—composed specifically to refute Vasubandhu’s Kośabhāṣya and Sthavira Śrīlāta.',
    intuitiveAnalogy:
      'If Vasubandhu’s Kośabhāṣya was a devastating Supreme Court dissent against Vaibhāṣika orthodoxy, Saṃghabhadra’s Nyāyānusāra is an exhaustive 80-volume rebuttal rewriting every contested verse to prove orthodoxy was right all along.',
    mechanism:
      'Saṃghabhadra accepts Vasubandhu’s Kośakārikās whenever they accurately state Kaśmīra orthodoxy, modifies verses where Vasubandhu subtly introduced Sautrāntika slants, and engages in relentless sentence-by-sentence counter-argumentation against "the Sūtrakāra" (Vasubandhu) and "the Sthavira" (Śrīlāta).',
    nuanceAndEdgeCases:
      'Legend recorded by Xuanzang claims Vasubandhu declined a face-to-face debate with Saṃghabhadra out of respect or strategic prudence after praising the Nyāyānusāra’s brilliance (calling it worthy of the title Nyāyānusāra rather than its earlier working title!). Historically, Saṃghabhadra’s refinements reshaped East Asian Kusha/Jushe Abhidharma studies.',
    argueAndTeachPlaybook:
      'Never stop the story of Abhidharma at Vasubandhu’s Kośa; Saṃghabhadra proves that Vaibhāṣika realism remained an intellectually formidable opponent well into the 5th century.',
    linkedConceptIds: ['samghabhadra-karitra-samarthya', 'samghabhadra-bija-critique'],
    linkedSuiteIds: ['sautrantika-critique', 'chinese-buddhist-schools'],
    primarySource: 'Saṃghabhadra, Abhidharmanyāyānusāra (T 1562); Xuanzang, Datang Xiyuji',
    recallAnchor: 'Nyāyānusāra (T 1562) = Saṃghabhadra’s line-by-line Neo-Vaibhāṣika rebuttal of Vasubandhu & Śrīlāta.',
  },
  {
    id: 'samghabhadra-karitra-no-regress',
    name: 'Saṃghabhadra’s Anti-Regress Solution for Kāritra',
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    definition:
      'Saṃghabhadra’s technical refutation of Vasubandhu’s infinite-regress attack on kāritra: kāritra is not a second conditioned substance added onto a dharma, but the dharma itself insofar as assembled conditions enable it to project its succeeding fruit (phalākṣepa).',
    intuitiveAnalogy:
      'Water’s boiling is not a second invisible liquid sitting inside the pot that itself needs a second boiler; boiling simply IS water in the relational condition of 100°C heating.',
    mechanism:
      'By denying that kāritra is a separate 76th dravya while insisting it is only a relational state of fruit-projection occurring once per dharma-life, Saṃghabhadra eliminates any need for a "second kāritra" to activate the first—while maintaining that only present dharmas project a next-moment fruit.',
    nuanceAndEdgeCases:
      'Yet does Saṃghabhadra pay a hidden price? Critics ask: if kāritra just IS the dharma under assembled conditions, what prevents those external conditions from doing all the explanatory work without past/future svabhāvas? Saṃghabhadra replies that conditions cannot pull a complete non-entity out of thin air—the dharma must already exist as future.',
    argueAndTeachPlaybook:
      'Stage the exchange cleanly: Vasubandhu’s fork ("Is kāritra identical or different?") vs. Saṃghabhadra’s third horn ("Conditioned functional-projection of the dharma itself under co-assembled conditions").',
    linkedConceptIds: ['samghabhadra-karitra-samarthya', 'vasumitra-avasthanyathatva'],
    linkedSuiteIds: ['sautrantika-critique', 'analytic-buddhist-philosophy'],
    primarySource: 'Saṃghabhadra, Nyāyānusāra ch. 52 (T 1562)',
    recallAnchor: 'Kāritra is not a 76th dravya—it is the dharma’s relational phalākṣepa-śakti, requiring no meta-kāritra.',
  },
  {
    id: 'samghabhadra-bija-critique',
    name: 'Saṃghabhadra’s Critique of Sautrāntika Bīja & Śrīlāta’s Anudhātu',
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    definition:
      'Saṃghabhadra’s sustained attack in the Nyāyānusāra on both Vasubandhu’s mental seeds (bīja / santati-pariṇāma-viśeṣa) and Śrīlāta’s subsidiary element (anudhātu) as incoherent presentist substitutes for prāpti and sarvam asti.',
    intuitiveAnalogy:
      'Accusing a minimalist chef of bragging that he removed salt from the recipe while secretly stirring in "white crystalline salinity-powder."',
    mechanism:
      'Saṃghabhadra presses a devastating dilemma: during a wholesome meditation mind, where does the unwholesome "seed of greed" reside? (1) If identical to the wholesome citta, then one mind is simultaneously wholesome and unwholesome (contradicting Abhidharma). (2) If distinct from the wholesome citta yet real, it is just an unacknowledged viprayukta-saṃskāra like prāpti. (3) If merely a conceptual fiction (prajñapti), then unreal fiction cannot cause real future defilements!',
    nuanceAndEdgeCases:
      'Modern scholarship notes that Saṃghabhadra’s relentless exposure of Sautrāntika bīja-aporia helps explain why Vasubandhu (or the Yogācāra tradition) ultimately felt compelled to posit a real neutral storehouse consciousness (ālayavijñāna) to house seeds coherently!',
    argueAndTeachPlaybook:
      'Use Saṃghabhadra’s trilemma against bīja to reveal the hidden historical bridge from Abhidharma realism → Sautrāntika seed-nominalism → Yogācāra ālayavijñāna!',
    linkedConceptIds: ['prapti-and-aprapti', 'samghabhadra-nyayanusara-project'],
    linkedSuiteIds: ['sautrantika-critique', 'yogacara-cittamatra'],
    primarySource: 'Saṃghabhadra, Nyāyānusāra ch. 12, 18, 50 (T 1562)',
    recallAnchor: 'Saṃghabhadra’s Bīja Trilemma: identical to wholesome citta (contradiction), distinct (just prāpti!), or unreal (impotent).',
  },
  {
    id: 'samghabhadra-samcaya-perception',
    name: 'Saṃghabhadra’s Saṃcaya (Aggregate) Theory of Direct Perception',
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    definition:
      'Saṃghabhadra’s neo-Vaibhāṣika account of how imperceptible partless atoms (paramāṇus) serve as genuine real perceptual objects (ālambana-pratyaya) when assembled in a real cooperative cluster (saṃcaya / saṃghāta).',
    intuitiveAnalogy:
      'A single pixel or grain of dust cannot trigger vision on its own, yet ten thousand pixels assembled in real physical proximity jointly cross the perceptual threshold without becoming an imaginary ghost.',
    mechanism:
      'Against Vasubandhu’s objection that an aggregate is prajñapti-sat and therefore cannot be a real causal ālambana, Saṃghabhadra argues that while the arbitrary macro-label ("pitcher") is conceptual, the real simultaneous spatial-causal cooperation (eka-kārya) of assembled atomic dravyas acts directly on the eye-faculty.',
    nuanceAndEdgeCases:
      'In the Ālambanaparīkṣā, Dignāga specifically targets this saṃcaya theory (arguing that either the aggregate is non-different from atoms—hence non-manifest as gross shape—or a conceptual imposition lacking causal efficacy, like a double moon!).',
    argueAndTeachPlaybook:
      'Trace the three-step epistemological chain: Vaibhāṣika atomic clusters → Saṃghabhadra’s saṃcaya realism → Dignāga’s Ālambanaparīkṣā refutation.',
    linkedConceptIds: ['paramanu-atomism', 'nirakara-direct-realism'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Saṃghabhadra, Nyāyānusāra ch. 4 (T 1562); Dignāga, Ālambanaparīkṣā',
    recallAnchor: 'Saṃcaya = cooperative atomic array as real ālambana (defended by Saṃghabhadra, later attacked by Dignāga).',
  },
  {
    id: 'samghabhadra-objectless-cognition',
    name: 'Saṃghabhadra’s Defense Against Objectless Cognition (Asad-ālambana)',
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    definition:
      'Saṃghabhadra’s sophisticated linguistic-ontological rebuttal in Nyāyānusāra ch. 50–51 against Vasubandhu’s claim that cognitions of "non-existence" (abhāva), illusions, or future absences prove cognition requires no real existent object.',
    intuitiveAnalogy:
      'When you say "There is no elephant in this room," your mind is not staring at a ghostly "non-elephant" entity—it is cognizing the real room and the real concept/name "elephant" plus the cognition of exclusion.',
    mechanism:
      'Saṃghabhadra argues that every putative "objectless" or "non-existent" thought takes real constituent dharmas as its ālambana: either (a) past/future real dharmas, (b) real linguistic nāma-kāyas ("thirteenth āyatana"), or (c) real present dharmas apprehended under mis-attribution (seeing a coiled rope as a snake). Thus no cognition ever lacks a real dravya-anchor.',
    nuanceAndEdgeCases:
      'Notice how Saṃghabhadra cleverly weaponizes the 14 viprayukta-saṃskāras (specifically nāma-kāya!) to rescue direct realism from negative existentials—making words themselves real objective ālambanas when physical referents are absent.',
    argueAndTeachPlaybook:
      'Show how this anticipates Russell’s/Frege’s semantic strategies: instead of admitting non-existent Meinongian objects, Saṃghabhadra decomposes empty descriptions into real linguistic/elemental parts.',
    linkedConceptIds: ['dual-object-vijnana-proof', 'linguistic-kayas-three'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'sautrantika-critique'],
    primarySource: 'Saṃghabhadra, Nyāyānusāra ch. 50–51 (T 1562)',
    recallAnchor: 'Even negative thoughts ("no thirteenth āyatana") have real ālambanas: real nāma-kāyas and real present/past dharmas.',
  },
  {
    id: 'abhidharmadipa-post-kosa',
    name: 'The Abhidharmadīpa & Vibhāṣāprabhāvṛtti (Sanskrit Neo-Vaibhāṣika)',
    tier: 'Expert',
    subfield: 'samghabhadra-defense',
    definition:
      'An anonymous Sanskrit Neo-Vaibhāṣika treatise and auto-commentary (preserved in a Tibetan palm-leaf manuscript edited by P. S. Jaini), composed shortly after Vasubandhu to defend Kaśmīra orthodoxy against the Kośabhāṣya and Mahāyāna critics.',
    intuitiveAnalogy:
      'The Sanskrit twin-cousin to Saṃghabhadra’s Chinese-preserved Nyāyānusāra—proving that Neo-Vaibhāṣika resistance continued vigorously in Sanskrit in India itself.',
    mechanism:
      'Closely paralleling Saṃghabhadra’s arguments (and borrowing Vasubandhu’s verse structure while correcting his Sautrāntika deviations), the Abhidharmadīpa defends sarvam asti, prāpti, avijñapti, and the historical Buddhavacana status of the Mahāyāna-rejected Abhidharma canons, even polemically labeling the Kośakāra (Vasubandhu) as a crypto-Vaitulika/Mahāyānist.',
    nuanceAndEdgeCases:
      'Authorship remains debated (Vimalamitra or Íśvara have been proposed, though unconfirmed). Its survival in original Sanskrit provides invaluable lexical confirmation of terms otherwise reconstructed from Xuanzang’s Chinese Nyāyānusāra.',
    argueAndTeachPlaybook:
      'Cite the Abhidharmadīpa whenever demonstrating that Sanskrit-language Vaibhāṣika scholasticism fought back fiercely against Vasubandhu on Indian soil.',
    linkedConceptIds: ['samghabhadra-nyayanusara-project', 'satpadabhidharma-corpus'],
    linkedSuiteIds: ['sautrantika-critique', 'prajnaparamita-mahayana'],
    primarySource: 'Abhidharmadīpa with Vibhāṣāprabhāvṛtti (P. S. Jaini ed.)',
    recallAnchor: 'Sanskrit Neo-Vaibhāṣika treatise refuting the Kośabhāṣya alongside Saṃghabhadra’s Nyāyānusāra.',
  },
  {
    id: 'klesa-ninety-eight-anusayas',
    name: 'The 98 Anuśayas (Latent Defilements) & Path-Abandonment Matrix',
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    definition:
      'The classic Sarvāstivāda soteriological taxonomy enumerating 98 fundamental defilement-tendencies (anuśaya) across the three realms (kāma, rūpa, ārūpya) and five abandonment-paths (four truths seen in darśana-mārga plus bhāvanā-mārga).',
    intuitiveAnalogy:
      'A precise diagnostic map of 98 psychological viruses showing exactly which spiritual insight (seeing Suffering, Origin, Cessation, Path—or sustained meditative cultivation) eradicates each strain.',
    mechanism:
      'Deriving from 10 fundamental anuśayas (rāga, pratigha, māna, avidyā, vicikitsā, plus 5 views: satkāyadṛṣṭi, antagrāhadṛṣṭi, mithyādṛṣṭi, dṛṣṭiparāmarśa, śīlavrataparāmarśa), distributed across the 4 truths of darśana-mārga and bhāvanā-mārga in kāma-dhātu (36) and excluding pratigha (hatred) in rūpa-dhātu (31) and ārūpya-dhātu (31): 36 + 31 + 31 = 98 (plus 10 paryavasthānas = 108!).',
    nuanceAndEdgeCases:
      'Critical Vaibhāṣika vs. Sautrāntika clash (AKBh V.1–2): Vaibhāṣika identifies anuśaya directly with active manifest kleśa (caitta) rather than a dormant seed, holding that what makes it "latent" is its persistent prāpti; Sautrāntika defines anuśaya as the dormant bīja-state vs. active paryavasthāna!',
    argueAndTeachPlaybook:
      'Remember the arithmetic 36 + 31 + 31 = 98 (because hatred/pratigha cannot exist in the upper rūpa and ārūpya meditative realms)—and contrast Vaibhāṣika ("anuśaya = kleśa itself") with Sautrāntika ("anuśaya = bīja").',
    linkedConceptIds: ['prapti-and-aprapti', 'caitta-six-subgroups'],
    linkedSuiteIds: ['early-buddhist-praxis', 'sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya V.1–6',
    recallAnchor: '36 (Kāma) + 31 (Rūpa) + 31 (Ārūpya) = 98 Anuśayas; Vaibhāṣika says anuśaya IS kleśa (not a seed).',
  },
  {
    id: 'darshana-marga-sixteen-moments',
    name: 'The Sixteen Moments of the Path of Seeing (Darśana-mārga)',
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    definition:
      'The rapid sixteen-moment cognitive sequence (eight kṣāntis "receptivities" and eight jñānas "knowledges" across the Four Noble Truths in kāma-dhātu and upper realms) marking the irreversible entry into Stream-Entry (Srotaāpanna) or higher Ārya fruition.',
    intuitiveAnalogy:
      'Eight pairs of lock-breaking strikes (kṣānti, cutting the prāpti of darśana-heya defilements) immediately followed by eight verification stamps (jñāna, establishing prāpti of pratisaṃkhyā-nirodha).',
    mechanism:
      'In moments 1–15 (from duḥkhe dharmajñāna-kṣānti through mārge ’nvayajñāna-kṣānti), the practitioner is in the Path of Seeing; at the 16th moment (mārge ’nvayajñāna), the practitioner enters the fruit (phala-stha) and begins bhāvanā-mārga.',
    nuanceAndEdgeCases:
      'Note the subtle distinction: while the path takes 15–16 moments in Vaibhāṣika (gradual truth-by-truth penetration, anupūrvābhisamaya), Ekābhisamaya schools (like Theravāda/Mahāsāṃghika variants) argue all Four Noble Truths are penetrated in a single simultaneous flash!',
    argueAndTeachPlaybook:
      'Link this directly to Suite 05/06 debates: Sarvāstivāda is the classic champion of gradual sixteen-moment penetration (anupūrvābhisamaya) against single-moment penetration (ekābhisamaya).',
    linkedConceptIds: ['klesa-ninety-eight-anusayas', 'prapti-and-aprapti'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
    primarySource: 'Abhidharmakośabhāṣya VI.25–30',
    recallAnchor: '8 Kṣāntis + 8 Jñānas = 16 moments (1–15 = darśana-mārga; 16 = first fruit), proving gradual penetration.',
  },
  {
    id: 'antarabhava-defense',
    name: 'Antarābhava (Intermediate Existence Between Death and Rebirth)',
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    definition:
      'The Sarvāstivāda–Vaibhāṣika doctrine affirming a real conditioned five-skandha intermediate state (antarābhava / gandharva) bridging the moment of death (maraṇa-bhava) and the moment of conception (upapatti-bhava).',
    intuitiveAnalogy:
      'A subtle wind-borne traveler already shaped like its destination-species, moving unimpeded through solid walls toward the parents whose karmic union matches its craving.',
    mechanism:
      'Consisting of ultra-subtle, non-obstructed rūpa and mental skandhas (invisible to ordinary eyes, visible to the divine eye), antarābhava has the shape of the future rebirth destiny, feeds on subtle odors (hence called gandharva), and bridges spatial distance where birth occurs away from the deathbed.',
    nuanceAndEdgeCases:
      'Exceptions and specifics in AKBh III.10–14: beings reborn directly into the formless realm (ārūpya-dhātu) from ārūpya have NO antarābhava (since ārūpya lacks spatial location), whereas kāma/rūpa rebirths do have it (and contrary to popular myth, Vaibhāṣika says those destined for Avīci hell also have antarābhava, while Theravāda denies antarābhava altogether!).',
    argueAndTeachPlaybook:
      'Highlight the pan-Buddhist irony: Theravāda rejects antarābhava, yet Tibetan bardo literature draws its systematic blueprint straight from Vasubandhu’s Vaibhāṣika exposition in AKBh III!',
    linkedConceptIds: ['satpadabhidharma-corpus', 'rupa-eleven-taxonomy'],
    linkedSuiteIds: ['theravada-abhidhamma', 'tibetan-scholasticism'],
    primarySource: 'Abhidharmakośabhāṣya III.10–14',
    recallAnchor: 'Antarābhava = subtle 5-skandha gandharva bridging death and rebirth (except ārūpya-to-ārūpya).',
  },
  {
    id: 'buddha-omniscience-limits',
    name: 'Vaibhāṣika Model of Buddha’s Omniscience & Non-Simultaneity',
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    definition:
      'Because Vaibhāṣika restricts every continuum—even a Buddha’s—to strictly one citta per moment, the Buddha’s omniscience (sarvajñatā) is understood as sequential effortless mastery: knowing anything he turns attention (āvarjana) toward, rather than cognizing all infinite dharmas simultaneously in a single instant.',
    intuitiveAnalogy:
      'An instant-access master library where the librarian can pull any exact volume in one moment upon turning to it, rather than holding every book open in front of her eyes simultaneously.',
    mechanism:
      'Even in the supreme knowledge of all aspects (sarvākārajñatā), a single moment of consciousness can apprehend all dharmas only via their shared sāmānya-lakṣaṇa ("all dharmas are non-self / impermanent"), whereas apprehending individual particulars happens sequentially upon intention.',
    nuanceAndEdgeCases:
      'Wait—is there ANY single instant where one citta knows all dharmas? Yes! When contemplating the general mark "all dharmas are non-self" (sarvadharmā anātmānaḥ), one citta-moment takes all dharmas as its ālambana—EXCEPT itself (svabhāva) and its co-arising caittas/lakṣaṇas (to avoid self-cognition/svasaṃvedana)! That leaves the two-moment sākāra/nirākāra puzzle.',
    argueAndTeachPlaybook:
      'Point out the anti-reflexivity rule (AKBh VII.18 / IX): a fingertip cannot touch itself, a knife cannot cut itself, and a citta cannot cognize itself in the same moment—directly opposing Dignāga’s later svasaṃvedana!',
    linkedConceptIds: ['citta-single-category', 'samprayuktaka-hetu-concept'],
    linkedSuiteIds: ['early-sectarianism', 'pramana-epistemology'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 9; Abhidharmakośabhāṣya VII.18',
    recallAnchor: 'One citta cannot cognize itself (no svasaṃvedana); omniscience = knowing anything upon attention, or all via anātman.',
  },
  {
    id: 'no-self-cognition-svasamvedana-denial',
    name: 'Vaibhāṣika Rejection of Reflexive Self-Awareness (Svasaṃvedana)',
    tier: 'Expert',
    subfield: 'causation-epistemology',
    definition:
      'The Vaibhāṣika rule that no single moment of consciousness can take itself—or its simultaneously associated caittas and lakṣaṇas—as its cognitive object (ālambana-pratyaya), requiring a second subsequent moment of manovijñāna to cognize the first.',
    intuitiveAnalogy:
      'A sharp sword cannot slice its own blade, nor can an eyeball directly see its own pupil without a mirror.',
    mechanism:
      'If a consciousness cognizing "everything is non-self" also cognized itself in that same instant, subject and object would collapse into identity, violating the dual-condition requirement (āśraya + distinct ālambana) and rendering sahabhū/saṃprayuktaka items self-referential. Hence even the universal "non-self" insight requires two moments: Moment 1 cognizes all other dharmas; Moment 2 cognizes Moment 1.',
    nuanceAndEdgeCases:
      'Notice the sharp contrast with Mahāsāṃghika (who used the "lamp illuminating itself" analogy to affirm self-awareness) and Dignāga/Dharmakīrti (who made svasaṃvedana a pillar of pramāṇa epistemology). Vaibhāṣika rejects the lamp analogy: a lamp illuminates dark pots, not itself, for darkness never existed inside the lamp!',
    argueAndTeachPlaybook:
      'Pair the knife/fingertip argument (Vaibhāṣika) against the self-illuminating lamp argument (Mahāsāṃghika / Dignāga) so students see the entire pre-history of the svasaṃvedana debate.',
    linkedConceptIds: ['buddha-omniscience-limits', 'nirakara-direct-realism'],
    linkedSuiteIds: ['pramana-epistemology', 'early-sectarianism'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 9; Abhidharmakośabhāṣya VII.18',
    recallAnchor: 'No sword cuts itself: Moment 1 knows external/other dharmas; Moment 2 knows Moment 1 (no svasaṃvedana).',
  },
  {
    id: 'prapti-four-types-nuance',
    name: 'Technical Mechanics of Prāpti (Sahajā, Pūrvajā, Paścājjā & Cessation)',
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    definition:
      'The intricate temporal taxonomy of prāpti (AKBh II.37–40) distinguishing acquisition arising simultaneously with its acquired dharma (sahajā), after it (paścājjā), or prior to it (pūrvajā—specifically for future dharmas!), alongside how prāpti is severed by counter-paths.',
    intuitiveAnalogy:
      'A warranty certificate that can be stamped at the moment of purchase (sahajā), renewed afterward (paścājjā), or pre-issued as an advance claim ticket before delivery (pūrvajā).',
    mechanism:
      'For past dharmas, prāpti arises only afterward (paścājjā); for future dharmas, prāpti arises beforehand (pūrvajā); for present dharmas, prāpti arises simultaneously (sahajā). Remarkably, prāpti of unconditioned nirodhas is neither pūrvajā nor paścājjā (since nirodhas have no time!), yet is acquired via path-moments.',
    nuanceAndEdgeCases:
      'Another lethal nuance: a wholesome dharma’s prāpti is wholesome; an unwholesome dharma’s prāpti is unwholesome; a neutral dharma’s prāpti is neutral—with exceptions such as subtle karmic/viprayukta transitions and the moral status of prāpti for nirodhas (which is always wholesome, kuśala, for pratisaṃkhyā-nirodha!).',
    argueAndTeachPlaybook:
      'Use pūrvajā-prāpti as proof of how tightly prāpti depends on sarvam asti: you can hold a real pre-acquisition of a future wholesome state only if future dharmas exist!',
    linkedConceptIds: ['prapti-and-aprapti', 'prajnapti-viprayukta-prthagjanatva'],
    linkedSuiteIds: ['sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya II.37–40',
    recallAnchor: 'Present = sahajā; Past = paścājjā; Future = pūrvajā; Pratisaṃkhyā-nirodha’s prāpti is always kuśala.',
  },
  {
    id: 'akasa-asamskrta-real',
    name: 'Ākāśa as an Unconditioned Real (Anāvaraṇa-svabhāva)',
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    definition:
      'The Vaibhāṣika classification of space (ākāśa) as a permanent, unconditioned ultimate real (asaṃskṛta-dravya) whose intrinsic nature is non-obstruction (anāvaraṇa)—neither hindering matter nor hindered by it.',
    intuitiveAnalogy:
      'An infinitely accommodating open stage that neither pushes actors around nor gets dented by their props, enabling physical motion without itself being part of physical stuff.',
    mechanism:
      'Vaibhāṣika carefully distinguishes unconditioned ākāśa (true space, outside the 12 āyatanas except inside dharma-āyatana) from "space-element" (ākāśa-dhātu), which means visible empty gaps/cavities (like a doorway or nostril) constituted by light and darkness—and therefore classified as conditioned visible rūpa!',
    nuanceAndEdgeCases:
      'This distinction between unconditioned ākāśa (anāvaraṇa, dharma-āyatana) and conditioned ākāśa-dhātu (light/dark cavity, rūpa-āyatana) in AKBh I.28 is one of the smartest traps in Abhidharma!',
    argueAndTeachPlaybook:
      'Always test learners on ākāśa vs. ākāśa-dhātu: ākāśa is unconditioned non-obstruction; ākāśa-dhātu (cavity/aperture) is conditioned visible rūpa (light and darkness)!',
    linkedConceptIds: ['three-asamskrtas', 'non-samskrta-timelessness'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
    primarySource: 'Abhidharmakośabhāṣya I.5, I.28',
    recallAnchor: 'Ākāśa = unconditioned real (non-obstruction); Ākāśa-dhātu = conditioned cavity/light-darkness (rūpa)!',
  },
  {
    id: 'kshanikatva-vaibhasika-vs-sautrantika',
    name: 'Vaibhāṣika Kṣaṇikatva (Momentariness of Activity vs. Persistence of Svabhāva)',
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    definition:
      'The distinctive Sarvāstivāda theory of momentariness (kṣaṇikatva): every conditioned dharma exercises its present causal efficacy (kāritra) for strictly one indivisible instant (kṣaṇa), yet its underlying svabhāva never annihilates into nothingness.',
    intuitiveAnalogy:
      'A single flash of lightning lasts one instant in the present sky (kāritra), yet the dharma itself neither leaps out of zero nor evaporates into zero.',
    mechanism:
      'How long is a kṣaṇa? Vaibhāṣikas define it as the shortest duration required for a dharma to arise, endure, decay, and cease—specifically, the time for a single dharma to pass from future to past (around 64/65 or 120 kṣaṇas per finger-snap in different texts). Unlike Sautrāntika, where momentariness proves total annihilation without remainder (nirāśraya-nāśa), Vaibhāṣika holds kṣaṇikatva pertains solely to kāritra.',
    nuanceAndEdgeCases:
      'Critically, Vaibhāṣikas reject Sautrāntika’s "spontaneous destruction without external cause" (ahetuka-vināśa): for Vaibhāṣikas, a dharma ceases precisely because of the conditioned force anityatā (one of the 4 saṃskṛta-lakṣaṇas) co-arising with it!',
    argueAndTeachPlaybook:
      'Contrast the two causes of cessation: Vaibhāṣika says cessation requires a real conditioned dharma (anityatā); Sautrāntika says existence itself is inherently self-perishing without any external killer.',
    linkedConceptIds: ['karitra-vs-svabhava', 'samskrta-laksanas-four'],
    linkedSuiteIds: ['sautrantika-critique', 'pramana-epistemology'],
    primarySource: 'Abhidharmakośabhāṣya II.45–46, IV.2–3; Mahāvibhāṣā ch. 136',
    recallAnchor: 'Vaibhāṣika kṣaṇikatva = momentary kāritra driven by real anityatā; Sautrāntika kṣaṇikatva = uncaused spontaneous total annihilation.',
  },
  {
    id: 'four-parinamas-cosmology-nuance',
    name: 'Vaibhāṣika Sūtra Hermeneutics: Nītārtha vs. Neyārtha Realism',
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    definition:
      'The Sarvāstivāda hermeneutical principle treating Abhidharma dharma-analysis—and sūtras speaking literally of aggregates, sense-bases, and past/future dharmas—as definitive meaning (nītārtha), while reading person-talk ("I," "being," "chariot") as provisional convention (neyārtha / prajñapti).',
    intuitiveAnalogy:
      'Reading a legal statute alongside everyday street slang: when the Buddha says "Devadatta walked," that is everyday conventional shorthand (saṃvṛti/neyārtha); when he analyzes rūpa, vedanā, and skandhas, that is definitive ultimate speech (paramārtha/nītārtha).',
    mechanism:
      'Because Sarvāstivādins accept the 7 canonical Abhidharma texts as authoritative Buddhavacana, they reverse the Sautrāntika claim that sūtras alone are definitive: sūtras are often pedagogical and situational (abhiprāyika), whereas Abhidharma states the exact ontology (lakṣaṇa) unambiguously.',
    nuanceAndEdgeCases:
      'In later Mahāyāna (e.g., Samdhinirmocana and Madhyamaka), the exact opposite happens: Abhidharma dharma-realism itself is demoted to provisional neyārtha, while emptiness or three-natures becomes nītārtha.',
    argueAndTeachPlaybook:
      'Trace the three-tier shift in Buddhist hermeneutics: Sautrāntika (Sūtra = supreme, Abhidharma = human śāstra) vs. Vaibhāṣika (Abhidharma = ultimate dharma-precision) vs. Mahāyāna (Prajñāpāramitā = ultimate śūnyatā).',
    linkedConceptIds: ['satpadabhidharma-corpus', 'dravya-vs-prajnapti'],
    linkedSuiteIds: ['councils-and-canonization', 'nagarjuna-madhyamaka'],
    primarySource: 'Abhidharmamahāvibhāṣā ch. 1; Abhidharmakośabhāṣya I.3, III.15',
    recallAnchor: 'For Vaibhāṣikas, Abhidharma expresses nītārtha dharma-precision; person-talk in sūtras is neyārtha.',
  },
];
