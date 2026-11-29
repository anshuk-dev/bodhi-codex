import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Vasubandhu, Pañcaskandhaprakaraṇa (Exposition of the Five Aggregates)',
  'Vasubandhu, Pratītyasamutpādavyākhyā (Commentary on Dependent Origination)',
  'Dharmakīrti, Pramāṇavārttika (esp. Pramāṇasiddhi & Pratyakṣa chapters on arthakriyā & momentariness)',
  'Dharmakīrti, Hetubindu & Vādanyāya (logic of kṣaṇikatva and non-cognition)',
  'Ratnakīrti, Kṣaṇabhaṅgasiddhi (Anvayātmikā & Vyatirekātmikā)',
  'Śāntarakṣita & Kamalaśīla, Tattvasaṃgraha & Pañjikā (Sthirasiddhidūṣaṇa & Bahirarthaparīkṣā)',
  'Dignāga, Pramāṇasamuccaya & Vṛtti (Chapter 1: Pratyakṣa & Svasaṃvedana)',
  'Mādhava Vidyāraṇya, Sarvadarśanasaṃgraha (Chapter 2: Bauddha-darśana, summarizing Sautrāntika as bāhyārthānumeyavāda)',
  'Paramārtha, Vasubandhu-carita (Life of Vasubandhu, T2049 — biographical account of AKBh & Saṅghabhadra)',
  'Saṃyuktāgama / Sāṃyutta Nikāya: Paramatthasuññatā Sutta, Phenapiṇḍūpama Sutta (SN 22.95), Bhārahāra Sutta (SN 22.22)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'darstantika-origins',
    name: 'Dārṣṭāntika–Sautrāntika Origins & Sūtraprāmāṇikatā',
    summary:
      'Traces the northwestern Indian dissent led by Kumāralāta and Śrīlāta against Kāśmīra Vaibhāṣika Abhidharma literalism, culminating in Vasubandhu’s ironic deployment of Sautrāntika critiques inside the Abhidharmakośabhāṣya.',
    coreTension:
      'Are the seven Sarvāstivāda Abhidharma treatises and the Mahāvibhāṣā infallible Buddhavacana (śāstra-pramāṇa), or human scholastic compilations answerable to Sūtra and reason (sūtra-pramāṇa)?',
    whyOftenOverlooked:
      'Students routinely treat the Abhidharmakośa as a purely Vaibhāṣika textbook and miss the polemical fracture between the kārikās ("kila") and the prose Bhāṣya, as well as the historical bridge from Dārṣṭāntika similes to Śrīlāta’s Sautrāntika-vibhāṣā.',
  },
  {
    id: 'radical-momentariness',
    name: 'Radical Momentariness (Kṣaṇabhaṅga-siddhi)',
    summary:
      'Examines the transition from general Buddhist impermanence (anityatā) to strict single-instant existence (kṣaṇikatva) proved via spontaneous causeless destruction (nirhetuka-vināśa) and, later, the equivalence of existence with causal efficacy (arthakriyā).',
    coreTension:
      'Does a conditioned thing cease only when struck by an external destroyer or a separate anityatā-mark after enduring for a moment, or does its very arising guarantee instantaneous spontaneous vanishing?',
    whyOftenOverlooked:
      'Learners conflate everyday change ("pots break later") with radical momentariness ("nothing crosses two instants"), and often project Dharmakīrti’s later sattvānumāna back onto AKBh without noting their distinct proof strategies.',
  },
  {
    id: 'viprayukta-asamskrta',
    name: 'Critique of Viprayukta-saṃskāras & Unconditioned Dharmas',
    summary:
      'Applies the Sautrāntika nominalist razor (prajñaptisat vs. dravyasat) to dismantle the fourteen dissociated conditioning factors (prāpti, sabhāgatā, jīvitendriya, linguistic bodies) and the three Vaibhāṣika unconditioned dharmas (ākāśa, pratisaṅkhyānirodha, apratisaṅkhyānirodha).',
    coreTension:
      'Do metaphysical glue-entities (prāpti) and negative states (space, nirvāṇa) possess independent positive substance (dravya), or are they conceptual labels (prajñapti) for stream-patterns and sheer absences (abhāva)?',
    whyOftenOverlooked:
      'Because "unconditioned" sounds spiritually exalted, students wrongly assume all Buddhists reify nirvāṇa into an eternal metaphysical entity, overlooking Saṅghabhadra’s fierce clash with Vasubandhu over nirvāṇa as abhāva.',
  },
  {
    id: 'bija-santati',
    name: 'Bīja (Seed) & Santati-pariṇāma-viśeṣa Continuity',
    summary:
      'Explains how Sautrāntikas account for delayed karmic ripening, memory, latent defilements (anuśaya), moral vows (without avijñapti-rūpa), and exit from cessation attainment (nirodhasamāpatti) using purely sequential stream-transformation.',
    coreTension:
      'Without either Sarvāstivāda existing past dharmas, Vaibhāṣika prāpti, or Yogācāra’s eighth storehouse consciousness (ālayavijñāna), how does a momentary mind-stream bridge temporal gaps?',
    whyOftenOverlooked:
      'Textbooks routinely collapse Sautrāntika bīja backward into Yogācāra ālayavijñāna, erasing the acute philosophical friction between Śrīlāta’s anudhātu, Vasubandhu’s six-consciousness nominal bīja, and his later turn in Karmasiddhiprakaraṇa.',
  },
  {
    id: 'representationalism-sakara',
    name: 'Epistemological Representationalism (Sākārajñānavāda)',
    summary:
      'Analyzes the Sautrāntika theory that strict sequential causation (t1 object → t2 cognition) precludes direct contact with external atoms, forcing perception to grasp internal mental representations (ākāra) from which external reality is inferred (bāhyārthānumeyavāda).',
    coreTension:
      'If awareness directly inspects only an internal mental ākāra resembling a vanished t1 object, can external reality remain epistemically secure—or does Sautrāntika representationalism collapse into Yogācāra idealism?',
    whyOftenOverlooked:
      'Readers frequently confuse Sautrāntika indirect realism (external objects exist and are inferred) with Yogācāra idealism (external objects do not exist), missing the vital intermediate step that links AKBh to Dignāga.',
  },
  {
    id: 'anti-atomism-whole',
    name: 'Anti-Atomism & Whole Deconstruction',
    summary:
      'Details Sautrāntika mereological reductionism against Nyāya–Vaiśeṣika wholes (avayavin) and Vaibhāṣika indivisible atoms (paramāṇu), especially the spatial gap/contact (sāntara/nirantara) and six-directional aggregation dilemmas.',
    coreTension:
      'Can macroscopic perceived objects be explained as aggregates of partless physical atoms without either shattering partlessness (via six directional faces) or collapsing spatial extension to a single point?',
    whyOftenOverlooked:
      'The six-sided atom argument is widely remembered only from Vasubandhu’s Viṃśatikā, obscuring its Abhidharma origins in AKBh 1.43d and Saṅghabhadra’s ingenious saṅghāta-paramāṇu counter-move.',
  },
  {
    id: 'akbh-pudgalaviniscaya',
    name: 'Vasubandhu’s AKBh Dialectic & Chapter 9 (Pudgalaviniścaya)',
    summary:
      'Covers Vasubandhu’s master-work prose appendix refuting Vātsīputrīya personalism (avaktavya pudgala), Nyāya–Vaiśeṣika/Sāṃkhya Ātman, and theistic Īśvara causation, alongside canonical Sūtra hermeneutics (Bhārahāra Sūtra).',
    coreTension:
      'How can a purely momentary, selfless causal stream ground moral responsibility, memory, rebirth, and liberation without slipping into either Pudgalavāda crypto-personalism or Ucchedavāda annihilationism?',
    whyOftenOverlooked:
      'Because Chapter 9 has no verse kārikās, introductory Abhidharma courses often stop at Chapter 8, missing Vasubandhu’s most celebrated philosophical prose treatise on personal identity and causation.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Dravyasat',
    transliteration: 'द्रव्यसत् (Dravyasat)',
    tradition: 'Abhidharma / Sautrāntika',
    meaning: 'Substantially real or irreducibly existent—capable of bearing its own causal efficacy without breaking down under conceptual or physical analysis.',
    source: 'AKBh 6.4; AKBh 2.36d',
    contrastTerm: 'Prajñaptisat (nominally/conventionally existent)',
    teachingCue: 'Sautrāntika shrinks the dravyasat inventory radically compared to Vaibhāṣika’s 75 dharmas.',
  },
  {
    term: 'Sūtraprāmāṇikatā',
    transliteration: 'सूत्रप्रामाणिकता (Sūtraprāmāṇikatā)',
    tradition: 'Sautrāntika Hermeneutics',
    meaning: 'The methodological principle that Sūtras alone hold final canonical authority over contested Abhidharma treatises.',
    source: 'Yaśomitra, Sphuṭārthā on AKBh 1.3',
    contrastTerm: 'Śāstraprāmāṇikatā (Vaibhāṣika deference to Mahāvibhāṣā)',
    teachingCue: 'Always distinguish Sautrāntika’s high regard for Abhidharma *method* from its rejection of Kāśmīra *textual infallibility*.',
  },
  {
    term: 'Kila',
    transliteration: 'किल (Kila)',
    tradition: 'AKBh Rhetorical Syntax',
    meaning: 'Sanskrit particle meaning "allegedly" or "so they say," inserted in Kośa verses to mark Kāśmīra Vaibhāṣika tenets Vasubandhu holds at arm’s length.',
    source: 'AK 1.3, 2.36, 5.25; Yaśomitra, Sphuṭārthā',
    contrastTerm: 'Yuktam / Etad eva sādhu (Sautrāntika endorsement in prose Bhāṣya)',
    teachingCue: 'A single word in Sanskrit verse signals the entire dual-voice architecture of the Kośa.',
  },
  {
    term: 'Ācāryadeśīya',
    transliteration: 'आचार्यदेशीय (Ācāryadeśīya)',
    tradition: 'Yaśomitra Commentary',
    meaning: 'Literally "almost a master" or "proximate master"—Yaśomitra’s technical designation for Vasubandhu when he voices Sautrāntika critiques in AKBh.',
    source: 'Yaśomitra, Sphuṭārthā on AKBh',
    contrastTerm: 'Pūrvācāryāḥ ("Former Masters," often referring to early Yogācāra/Sautrāntika predecessors)',
    teachingCue: 'Use Yaśomitra’s labels to track who is speaking behind unnamed "some say" passages in AKBh.',
  },
  {
    term: 'Arthakriyā-sāmarthya',
    transliteration: 'अर्थक्रियासामर्थ्य (Arthakriyā-sāmarthya)',
    tradition: 'Sautrāntika–Pramāṇa',
    meaning: 'Capacity for purposeful causal efficacy; equated by Dharmakīrti with real existence (sattā) to deduce universal momentariness.',
    source: 'Dharmakīrti, Pramāṇavārttika 1.166, 3.3; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    contrastTerm: 'Kūṭastha-nityatā (unchanging eternal existence)',
    teachingCue: 'In Sautrāntika–Pramāṇa ontology, "existing" means "making a causal difference right now."',
  },
  {
    term: 'Visadṛśa-santati-utpatti',
    transliteration: 'विसदृशसन्तत्युत्पत्ति (Visadṛśa-santati-utpatti)',
    tradition: 'Sautrāntika Momentariness',
    meaning: 'Arising of a dissimilar successor series (e.g., ash after wood burns); Vasubandhu’s causal account of what looks like "external destruction."',
    source: 'AKBh 4.3a',
    contrastTerm: 'Sadṛśa-santati (similar continuous series, e.g., intact wood-moments)',
    teachingCue: 'Explains why fires and hammers seem to "destroy" objects even though destruction itself has no cause.',
  },
  {
    term: 'Saṃskṛtalakṣaṇa',
    transliteration: 'संस्कृतलक्षण (Saṃskṛtalakṣaṇa)',
    tradition: 'Abhidharma',
    meaning: 'The conditioned marks (arising, endurance, decay, impermanence); interpreted by Sautrāntika as phases of a multi-moment stream rather than mini-substances in one instant.',
    source: 'AKBh 2.45c–46',
    contrastTerm: 'Vaibhāṣika four-lakṣaṇa + four-anulakṣaṇa realism',
    teachingCue: 'Vaibhāṣika puts eight mark-entities into one moment; Sautrāntika reads them as a descriptive arc across a series.',
  },
  {
    term: 'Abhāva-mātra',
    transliteration: 'अभावमात्र (Abhāva-mātra)',
    tradition: 'Sautrāntika',
    meaning: 'Sheer absence or non-being; Sautrāntika’s reduction of space (ākāśa) and both nirodhas (including nirvāṇa) away from positive substancehood.',
    source: 'AKBh 2.55d',
    contrastTerm: 'Dravya-asaṃskṛta (Vaibhāṣika real unconditioned entity)',
    teachingCue: 'Distinguish absence of suffering (soteriological peace) from metaphysical non-entity (not nihilism about liberation).',
  },
  {
    term: 'Anudhātu',
    transliteration: 'अनुधातु (Anudhātu)',
    tradition: 'Śrīlāta’s Sautrāntika',
    meaning: '"Subsidiary element" or "follow-on latent trace" posited by Sthavira Śrīlāta to carry karmic and memory potential across momentary streams.',
    source: 'Saṅghabhadra, Nyāyānusāra (T1562)',
    contrastTerm: 'Vasubandhu’s prajñapti-bīja / Yogācāra ālayavijñāna',
    teachingCue: 'Shows Śrīlāta’s middle step between Vaibhāṣika realism and pure nominalist bīja.',
  },
  {
    term: 'Bījāvasthā',
    transliteration: 'बीजावस्था (Bījāvasthā)',
    tradition: 'Sautrāntika Psychology',
    meaning: 'Seed-state or latent potential state of a defilement (anuśaya), contrasted with active manifest outburst (paryavasthāna).',
    source: 'AKBh 5.2a',
    contrastTerm: 'Paryavasthāna (active manifest defilement)',
    teachingCue: 'Solves how a sleeping or virtuous person still has dormant greed without feeling greed at that moment.',
  },
  {
    term: 'Cetanā-viśeṣa',
    transliteration: 'चेतनाविशेष (Cetanā-viśeṣa)',
    tradition: 'Sautrāntika Ethics',
    meaning: 'Specific mental volition and its lingering stream-modification, replacing Vaibhāṣika avijñapti-rūpa ("unmanifest physical form") in moral vows.',
    source: 'AKBh 4.4',
    contrastTerm: 'Avijñapti-rūpa (Vaibhāṣika non-manifest matter)',
    teachingCue: 'Karmic imprint stays mental/stream-based rather than turning morality into invisible matter.',
  },
  {
    term: 'Sūkṣma-citta',
    transliteration: 'सूक्ष्मचित्त (Sūkṣma-citta)',
    tradition: 'Early Sautrāntika / Vasumitra debate',
    meaning: 'Subtle, non-conceptual residual mind posited by some masters (cited in AKBh 2.44d) to persist during nirodhasamāpatti so consciousness can restart.',
    source: 'AKBh 2.44d; Karmasiddhiprakaraṇa',
    contrastTerm: 'Anyonya-bījatva (body and mind mutually seeding each other)',
    teachingCue: 'A direct precursor to Yogācāra’s subtle ālayavijñāna.',
  },
  {
    term: 'Anyonya-bījatva',
    transliteration: 'अन्योन्यबीजत्व (Anyonya-bījatva)',
    tradition: 'Pūrvācārya / Sautrāntika in AKBh',
    meaning: 'Mutual seeding of mind and body: physical sense-organs hold latent seeds to regenerate consciousness after unconscious cessation attainment.',
    source: 'AKBh 2.44d',
    contrastTerm: 'Sūkṣma-citta / Ālayavijñāna continuity',
    teachingCue: 'Demonstrates that classical Sautrāntika in AKBh did not yet rely on an eighth mental storehouse.',
  },
  {
    term: 'Ākāra',
    transliteration: 'आकार (Ākāra)',
    tradition: 'Sautrāntika Epistemology',
    meaning: 'Cognitive form, aspect, or phenomenal imprint inside awareness resembling the external object that caused it.',
    source: 'AKBh 1.42–43; Dignāga, Ālambanaparīkṣā',
    contrastTerm: 'Bāhyārtha (mind-independent external object)',
    teachingCue: 'The ākāra is directly known; the bāhyārtha is inferred as its cause.',
  },
  {
    term: 'Sārūpya',
    transliteration: 'सारूप्य (Sārūpya)',
    tradition: 'Sautrāntika–Pramāṇa',
    meaning: 'Structural resemblance or conformity between the internal cognitive ākāra and the external object-cause, grounding valid perceptual knowledge.',
    source: 'Dignāga, Pramāṇasamuccaya 1; Dharmakīrti, Nyāyabindu',
    contrastTerm: 'Sannikarṣa (Nyāya direct physical sense-object contact)',
    teachingCue: 'For Sautrāntika, knowing an external blue thing relies on causal production + sārūpya, not direct touch.',
  },
  {
    term: 'Bāhyārthānumeyavāda',
    transliteration: 'बाह्यार्थानुमेयवाद (Bāhyārthānumeyavāda)',
    tradition: 'Indian Doxography',
    meaning: 'Doctrine that external objects are strictly inferred (anumeya) from internal representations rather than directly perceived.',
    source: 'Mādhava, Sarvadarśanasaṃgraha (Bauddha chapter)',
    contrastTerm: 'Bāhyārtha-pratyakṣavāda (Vaibhāṣika direct realism)',
    teachingCue: 'Standard Sanskrit doxographical label for Sautrāntika epistemology.',
  },
  {
    term: 'Sañcita',
    transliteration: 'सञ्चित (Sañcita)',
    tradition: 'Abhidharma / Dignāga',
    meaning: 'An aggregated collection of atoms (such as a macroscopic visible patch) whose apparent unity is nominal rather than substantial.',
    source: 'AKBh 1.43d; Dignāga, Ālambanaparīkṣā',
    contrastTerm: 'Paramāṇu (indivisible atomic constituent)',
    teachingCue: 'Sautrāntika treats sañcita as what appears, while debating whether aggregates can really cause perception.',
  },
  {
    term: 'Ṣaḍdigbhāgabheda',
    transliteration: 'षड्दिग्भागभेद (Ṣaḍdigbhāgabheda)',
    tradition: 'Anti-Atomist Mereology',
    meaning: 'Division into six directional sides (N, S, E, W, zenith, nadir)—the fatal contradiction pressed against indivisible extended atoms.',
    source: 'AKBh 1.43d; Vasubandhu, Viṃśatikā v. 12',
    contrastTerm: 'Niravayava-paramāṇu (partless atom)',
    teachingCue: 'Six neighbors touching one atom prove it either has six parts or collapses to one point.',
  },
  {
    term: 'Avaktavya Pudgala',
    transliteration: 'अवक्तव्य पुद्गल (Avaktavya Pudgala)',
    tradition: 'Vātsīputrīya (target of AKBh 9)',
    meaning: 'The "ineffable person" claimed by Vātsīputrīyas to be neither identical with nor different from the five aggregates.',
    source: 'AKBh, Chapter 9 (Pudgalaviniścaya)',
    contrastTerm: 'Skandha-santati-prajñapti (conventional label for the aggregate-stream)',
    teachingCue: 'Vasubandhu forces "neither same nor different" into nominalism via the milk/fire analogies.',
  },
  {
    term: 'Sahabhū-hetu',
    transliteration: 'सहभूहेतु (Sahabhū-hetu)',
    tradition: 'Vaibhāṣika vs. Sautrāntika Causation',
    meaning: 'Simultaneous mutual cause (e.g., mind and mental factors causing each other at the exact same instant), accepted by Vaibhāṣika and rejected by Sautrāntika.',
    source: 'AKBh 2.50c–d',
    contrastTerm: 'Pūrvakāla-kāraṇa (strictly antecedent cause preceding effect)',
    teachingCue: 'Sautrāntika’s cow-horns critique: simultaneous items cannot cause one another.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // 1. darstantika-origins (5 added + 2 base = 7)
  {
    id: 'kumaralata-darstantika',
    name: 'Kumāralāta & the Dārṣṭāntika Movement',
    tier: 'Basic',
    subfield: 'darstantika-origins',
    definition:
      'The early northwestern (Takṣaśilā/Gandhāra) anti-dogmatic movement led by Kumāralāta that used vivid parables and concrete similes (dṛṣṭānta) to expose Kāśmīra Vaibhāṣika reification of Abhidharma categories.',
    intuitiveAnalogy:
      'Like using sharp everyday fables to pop pretentious academic jargon—showing that "possession" or "endurance" are poetic ways of speaking, not invisible objects.',
    mechanism:
      'Recorded across the Mahāvibhāṣā and Kumāralāta’s Kalpanāmaṇḍitikā, Dārṣṭāntika masters challenged Kāśmīra literalism on past/future existence, avijñapti-rūpa, and mental factors, laying the intellectual seedbed from which Sautrāntika formalized its Sūtra-first epistemology.',
    nuanceAndEdgeCases:
      'Modern scholarship (e.g., Przyluski, Katō, Cox) notes that "Dārṣṭāntika" was originally an external/polemical epithet in the Mahāvibhāṣā before Śrīlāta and Vasubandhu embraced the positive self-designation "Sautrāntika."',
    argueAndTeachPlaybook:
      'Trace the three-step evolution: Dārṣṭāntika narrative skepticism → Śrīlāta’s Sautrāntika-vibhāṣā → Vasubandhu’s AKBh prose critiques.',
    linkedConceptIds: ['sutrapramanikata', 'srilata-sautrantika'],
    linkedSuiteIds: ['early-sectarianism', 'sarvastivada-vaibhasika'],
    primarySource: 'Kumāralāta, Kalpanāmaṇḍitikā; Mahāvibhāṣā (T1545)',
    recallAnchor: 'Dārṣṭāntikas = Kumāralāta’s northwestern "Exemplifiers" before the name Sautrāntika crystallized.',
  },
  {
    id: 'srilata-sautrantika',
    name: 'Śrīlāta & the Sautrāntika-vibhāṣā',
    tier: 'Advanced',
    subfield: 'darstantika-origins',
    definition:
      'The pivotal 4th–5th century Sautrāntika systematizer (referred to by Saṅghabhadra as "the Sthavira") who authored the Sautrāntika-vibhāṣā and formulated rigorous theories of sequential causation and anudhātu.',
    intuitiveAnalogy:
      'If Kumāralāta supplied the parables and Vasubandhu supplied the dazzling textbook ambush, Śrīlāta built the technical counter-system.',
    mechanism:
      'Known primarily through extensive verbatim citations in Saṅghabhadra’s Nyāyānusāra, Śrīlāta attacked Vaibhāṣika simultaneous causation, tri-temporal existence, and prāpti, while proposing anudhātu ("subsidiary element") to secure causal continuity.',
    nuanceAndEdgeCases:
      'Vasubandhu’s AKBh adopts many of Śrīlāta’s critiques of Kāśmīra orthodoxy yet occasionally distances himself from Śrīlāta’s specific technical solutions (like anudhātu or reducing all mental factors to sequential mind-moments).',
    argueAndTeachPlaybook:
      'Warn advanced students against treating "Sautrāntika" as a monolithic doctrine: compare Śrīlāta (via Saṅghabhadra) against Vasubandhu (AKBh).',
    linkedConceptIds: ['kumaralata-darstantika', 'anudhatu-continuity'],
    linkedSuiteIds: ['sarvastivada-vaibhasika'],
    primarySource: 'Saṅghabhadra, Nyāyānusāra (T1562); Yaśomitra, Sphuṭārthā',
    recallAnchor: 'Sthavira Śrīlāta = the systematic architect behind Sautrāntika’s counter-Vibhāṣā.',
  },
  {
    id: 'harivarman-tattvasiddhi',
    name: 'Harivarman’s Satyasiddhiśāstra Bridge',
    tier: 'Intermediate',
    subfield: 'darstantika-origins',
    definition:
      'An influential 3rd–4th century treatise (Chengshi lun) combining Bahuśrutīya and Dārṣṭāntika–Sautrāntika critiques to dismantle Sarvāstivāda realism and advance twofold emptiness.',
    intuitiveAnalogy:
      'A twin sibling branch on the same anti-Vaibhāṣika tree—using nominalist Abhidharma surgery not only to trim 75 dharmas, but to empty dharmas altogether.',
    mechanism:
      'Harivarman rejects real past and future dharmas, prāpti, and avijñapti-rūpa as distinct realities, argues for radical momentariness, and uses Sūtra authority to bridge Śrāvakayāna Abhidharma toward Mahāyāna śūnyatā.',
    nuanceAndEdgeCases:
      'In China, the Chengshi school was initially treated as Mahāyāna until Sanlun (Jizang) reclassified it as Hīnayāna; historically it preserves priceless early Dārṣṭāntika arguments predating Vasubandhu.',
    argueAndTeachPlaybook:
      'Use Harivarman to show that anti-Vaibhāṣika nominalism was a broad pan-Indian current, not Vasubandhu’s private invention.',
    linkedConceptIds: ['kumaralata-darstantika', 'sutrapramanikata'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'nagarjuna-madhyamaka'],
    primarySource: 'Harivarman, Satyasiddhiśāstra (T1646)',
    recallAnchor: 'Harivarman’s Chengshi lun bridges Dārṣṭāntika nominalism to dharma-emptiness.',
  },
  {
    id: 'sanghabhadra-counteroffensive',
    name: 'Saṅghabhadra’s Nyāyānusāra Counter-Offensive',
    tier: 'Advanced',
    subfield: 'darstantika-origins',
    definition:
      'The monumental 80-fascicle Vaibhāṣika reply (Shun zhengli lun) authored by Vasubandhu’s contemporary Saṅghabhadra specifically to refute the Sautrāntika critiques of AKBh and Śrīlāta.',
    intuitiveAnalogy:
      'The orthodox empire strikes back: accepting Vasubandhu’s challenge on pure logic and Sūtra exegesis rather than merely quoting tradition.',
    mechanism:
      'Saṅghabhadra accepts Vasubandhu’s Kośa kārikās (with strategic emendations) while systematically attacking the Bhāṣya’s nominalism, arguing that nirvāṇa cannot be mere abhāva, past dharmas must have svabhāva to anchor memory/karma, and saṅghāta-paramāṇus resolve spatial atomism.',
    nuanceAndEdgeCases:
      'Saṅghabhadra coins sophisticated neo-Vaibhāṣika revisions (like distinguishing kāritra from sāmarthya) precisely under pressure from Sautrāntika criticism—proving how deeply Sautrāntika reshaped Abhidharma philosophy.',
    argueAndTeachPlaybook:
      'Remind students that reading AKBh without Saṅghabhadra is like hearing only the prosecution’s closing argument.',
    linkedConceptIds: ['vasubandhu-ironic-stance', 'sanghata-paramanu-defense'],
    linkedSuiteIds: ['sarvastivada-vaibhasika'],
    primarySource: 'Saṅghabhadra, Nyāyānusāra (T1562); Abhidharmasamayapradīpikā (T1563)',
    recallAnchor: 'Saṅghabhadra’s Nyāyānusāra = Vaibhāṣika’s sharpest philosophical defense against Vasubandhu and Śrīlāta.',
  },
  {
    id: 'crypto-yogacara-debate',
    name: 'The "Crypto-Yogācāra" Debate in Kośa Scholarship',
    tier: 'Expert',
    subfield: 'darstantika-origins',
    definition:
      'The modern historiographical controversy over whether Vasubandhu wrote AKBh as a convinced Sautrāntika who later converted to Yogācāra, or was already drawing silently on Yogācārabhūmi doctrines behind a "Sautrāntika" mask.',
    intuitiveAnalogy:
      'Was Vasubandhu a strict Sautrāntika who changed teams later, or an undercover Yogācārin writing inside a Vaibhāṣika genre so his colleagues would actually read him?',
    mechanism:
      'Traditional hagiography (Paramārtha) tells of Vasubandhu converting to Mahāyāna via his elder brother Asaṅga AFTER writing AKBh. Yet Kritzer, Mejor, and Skilling document extensive lexical and doctrinal overlaps between AKBh’s "Sautrāntika" solutions (bīja, anuśaya as bījāvasthā, nirodhasamāpatti puzzles) and the earlier Yogācārabhūmi.',
    nuanceAndEdgeCases:
      'Even if AKBh borrows from Yogācārabhūmi Abhidharma strata, Vasubandhu strictly honors Śrāvakayāna methodological limits in AKBh—never invoking ālayavijñāna or mind-only idealism.',
    argueAndTeachPlaybook:
      'Present both Paramārtha’s conversion narrative and Kritzer’s textual parallels so students grasp the difference between hagiography and philology.',
    linkedConceptIds: ['vasubandhu-ironic-stance', 'nirodhasamapatti-crisis'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'Paramārtha, Life of Vasubandhu (T2049); AKBh 2.36d, 5.2a',
    recallAnchor: 'Paramārtha says later conversion; Kritzer shows Yogācārabhūmi DNA already inside AKBh’s Sautrāntika.',
  },

  // 2. radical-momentariness (5 added + 2 base = 7)
  {
    id: 'visadrsa-santati',
    name: 'Visadṛśa-santati-utpatti (Dissimilar Series Production)',
    tier: 'Intermediate',
    subfield: 'radical-momentariness',
    definition:
      'The Sautrāntika explanation of apparent external destruction: hammers, fires, and axes never cause "non-existence" (abhāva), but instead act as auxiliary conditions triggering a dissimilar subsequent series (e.g., shards or ash).',
    intuitiveAnalogy:
      'Turning off a slide projector does not slice the previous image; it stops the next copy of that image from appearing on the wall, replacing it with darkness.',
    mechanism:
      'In AKBh 4.3a, opponents point to boiling water vanishing under fire as proof of caused destruction. Vasubandhu replies that fire-moments coalesce with water-moments to produce progressively smaller water-series and rising steam-moments—every water-moment already vanished spontaneously on its own!',
    nuanceAndEdgeCases:
      'Distinguish two series types: sadṛśa-santati (homogeneous series giving the illusion of a stable pot) vs. visadṛśa-santati (heterogeneous shift perceived as "breaking" or "burning").',
    argueAndTeachPlaybook:
      'Use the boiling-pot example directly from AKBh 4.3a: fire doesn’t destroy water; fire produces fewer and fewer successor water-drops until none arise.',
    linkedConceptIds: ['nirhetuka-vinasa', 'ksanabhanga-siddhi'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Vasubandhu, AKBh 4.3a',
    recallAnchor: 'Sadṛśa series = apparent permanence; visadṛśa series = apparent destruction.',
  },
  {
    id: 'sahabhu-hetu-rejection',
    name: 'Rejection of Simultaneous Causation (Sahabhū-hetu)',
    tier: 'Advanced',
    subfield: 'radical-momentariness',
    definition:
      'The Sautrāntika–Dārṣṭāntika insistence that cause and effect must be strictly sequential (cause at t1, effect at t2), dismantling Vaibhāṣika simultaneous mutual causation.',
    intuitiveAnalogy:
      'The left and right horns of a bull sprout at the same time, and a lamp’s flame co-arises with nearby light—yet neither horn causes the other, and fast succession explains the light.',
    mechanism:
      'Vaibhāṣikas held that the four great elements, mind and mental factors, and primary/secondary marks cause each other simultaneously (sahabhū-hetu). Śrīlāta and Vasubandhu (AKBh 2.50c–d) object that if B already exists simultaneously with A, A has nothing left to bring B into existence!',
    nuanceAndEdgeCases:
      'This strict diachronic rule ("cause precedes effect") has massive epistemological fallout: it directly forces Sautrāntika into representationalism (sākārajñānavāda) because an object-cause at t1 cannot coexist with perceptual cognition at t2.',
    argueAndTeachPlaybook:
      'Connect AKBh 2.50 (metaphysics of causation) directly to AKBh 1.42–43 (epistemology of perception): one rule generates both.',
    linkedConceptIds: ['sakara-representationalism', 'srilata-sautrantika'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'pramana-epistemology'],
    primarySource: 'AKBh 2.50c–d; Saṅghabhadra, Nyāyānusāra',
    recallAnchor: 'Cow horns arise together without causing each other: causation requires temporal precedence.',
  },
  {
    id: 'samskrta-laksana-critique',
    name: 'Deconstruction of the Four Saṃskṛtalakṣaṇas',
    tier: 'Intermediate',
    subfield: 'radical-momentariness',
    definition:
      'The Sautrāntika reduction of Vaibhāṣika’s real "conditioned marks" (arising, endurance, decay, impermanence—plus four secondary marks) into conceptual descriptions of a multi-moment stream.',
    intuitiveAnalogy:
      'A river having a source, a middle course, and a delta does not mean every single water droplet contains three invisible tiny "source, middle, and delta" gremlins inside it.',
    mechanism:
      'In AKBh 2.46, Vasubandhu argues: (1) Sūtras list three marks, not four real substances inside one moment. (2) Within one indivisible kṣaṇa, "endurance" (sthiti) and "aging/decay" (jarā) directly contradict each other. (3) Real jāti creating an unarisen dharma either falls into infinite regress (needing anujāti) or grants causal agency to non-existent future dharmas.',
    nuanceAndEdgeCases:
      'In Sautrāntika reinterpretation, arising (utpāda) = beginning of a stream (or arising after prior non-existence, abhūtvā bhāvaḥ); cessation (vyaya) = stream’s end (bhūtvā abhāvaḥ); endurance-change (sthityanyathātva) = consecutive dissimilarities across moments of the stream.',
    argueAndTeachPlaybook:
      'Show students the exact Sanskrit formula Vasubandhu offers in AKBh 2.46: arising is "existing after not having existed," not a separate entity named jāti.',
    linkedConceptIds: ['nirhetuka-vinasa', 'prapti-critique'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'Vasubandhu, AKBh 2.45c–46',
    recallAnchor: 'Four marks describe a stream across time, never eight mini-substances packed into one kṣaṇa.',
  },
  {
    id: 'sattvanumana-proof',
    name: 'Sattvānumāna (Ratnakīrti & Dharmakīrti’s Existence-Proof of Momentariness)',
    tier: 'Expert',
    subfield: 'radical-momentariness',
    definition:
      'The formal Pramāṇa-Sautrāntika inferential proof that existence itself (sattā) analytically entails momentariness (kṣaṇikatva) via causal efficacy (arthakriyā), superseding empirical arguments from decay.',
    intuitiveAnalogy:
      'You don’t need to watch a mountain crumble over millennia to know it’s momentary; if it can interact with your eyes right now, its nature cannot be frozen across two different times.',
    mechanism:
      'Formulated by Dharmakīrti and refined in Ratnakīrti’s Kṣaṇabhaṅgasiddhi: "Whatever exists is momentary (like a cloud/jar); existence is pervaded by causal efficacy (arthakriyā); and an enduring entity can act neither simultaneously nor successively—hence non-momentary things lack existence (vyatireka)."',
    nuanceAndEdgeCases:
      'Why does Ratnakīrti need a purely negative/existential pervasion (vyatireka)? Because finding a completely agreed non-momentary positive counter-example (vipakṣa) is contentious; proving non-momentariness is empty of causal power seals universal momentariness analytically.',
    argueAndTeachPlaybook:
      'Contrast AKBh’s two-step vināśa argument (negative: ceasing has no cause) with Dharmakīrti/Ratnakīrti’s arthakriyā argument (positive: existing IS acting momentarily).',
    linkedConceptIds: ['ksanabhanga-siddhi', 'nirhetuka-vinasa'],
    linkedSuiteIds: ['pramana-epistemology', 'analytic-buddhhist-philosophy'],
    primarySource: 'Dharmakīrti, Pramāṇavārttika & Hetubindu; Ratnakīrti, Kṣaṇabhaṅgasiddhi',
    recallAnchor: 'Existence = arthakriyā → cannot act all at once or wait unchanged → strictly momentary.',
  },
  {
    id: 'universal-momentariness-rupa',
    name: 'Universal Momentariness Across Both Matter and Mind',
    tier: 'Intermediate',
    subfield: 'radical-momentariness',
    definition:
      'The Sautrāntika commitment that physical matter (rūpa) is just as instantaneously momentary as mental states (citta), rejecting schools that restrict momentariness to consciousness alone.',
    intuitiveAnalogy:
      'A granite boulder looks still compared to a racing thought only because its replacement frames look nearly identical (sadṛśa-santati), like a smooth waterfall seen from afar.',
    mechanism:
      'Against Vātsīputrīyas (who held mind perishes every instant while coarse matter like earth and mountains endures for long stretches until external collapse), Vasubandhu argues (AKBh 4.2–3) that if matter endured even two moments without changing, no external condition could ever alter or break it later.',
    nuanceAndEdgeCases:
      'Note the contrast with Theravāda Abhidhamma as well: classical Theravāda assigns seventeen mental moments (cittakkhaṇa) to the lifespan of a single material dharma (rūpa), whereas Sautrāntika makes mind and matter strictly co-momentary (one kṣaṇa each).',
    argueAndTeachPlaybook:
      'Build a quick three-way comparison table: Vātsīputrīya (matter endures long) vs. Theravāda (matter = 17 mind-moments) vs. Sautrāntika (matter = mind = 1 kṣaṇa).',
    linkedConceptIds: ['nirhetuka-vinasa', 'visadrsa-santati'],
    linkedSuiteIds: ['theravada-abhidhamma', 'early-sectarianism'],
    primarySource: 'AKBh 4.2b–3b',
    recallAnchor: 'Rocks perish every instant too—only their similarity across frames hides the flux.',
  },

  // 3. viprayukta-asamskrta (5 added + 2 base = 7)
  {
    id: 'trikala-presentism',
    name: 'Critique of Sarvāstivāda Tri-Temporal Existence (Sarvam Asti)',
    tier: 'Intermediate',
    subfield: 'viprayukta-asamskrta',
    definition:
      'Vasubandhu’s systematic demolition of all four Vaibhāṣika models (Dharmatrāta, Ghoṣaka, Vasumitra, Buddhadeva) defending the real existence of past and future dharmas.',
    intuitiveAnalogy:
      'Saying "the past exists because it is a real thing in a past drawer" is like treating yesterday’s eaten sandwich as still sitting intact inside an invisible refrigerator.',
    mechanism:
      'In AKBh 5.25–27, Vasubandhu rejects Dharmatrāta’s mode-change (bhāvānyathātva) as crypto-Sāṃkhya transformationism; Ghoṣaka’s mark-emphasis (lakṣaṇānyathātva) as mixing all three times everywhere; Buddhadeva’s relativity (anyathānyathātva) as making all three times exist inside one phase; and Vasumitra’s function-change (avasthānyathātva / kāritra) via the svabhāva-vs-kāritra identity dilemma.',
    nuanceAndEdgeCases:
      'Sautrāntika also reinterprets the four canonical Vaibhāṣika proofs of sarvam asti (including "consciousness requires an existent object" when thinking of the past): one can conceive of non-existent things (like a past sound or future sprout) without those objects existing substantially right now.',
    argueAndTeachPlaybook:
      'Walk students through Vasubandhu’s knockout move on Vasumitra’s kāritra: if kāritra itself arises and ceases while svabhāva stays permanent, then kāritra is a conditioned non-past/future thing arising ex nihilo—destroying sarvam asti from within!',
    linkedConceptIds: ['prapti-critique', 'sutrapramanikata'],
    linkedSuiteIds: ['sarvastivada-vaibhasika'],
    primarySource: 'Vasubandhu, AKBh 5.25–27',
    recallAnchor: 'Four Vaibhāṣika time-models fall: only present dharmas exist; past = was, future = will be.',
  },
  {
    id: 'sabagata-critique',
    name: 'Reduction of Sabhāgatā (Species-Likeness) & Āsaṃjñika',
    tier: 'Intermediate',
    subfield: 'viprayukta-asamskrta',
    definition:
      'The Sautrāntika critique of Vaibhāṣika "class-homogeneity" (nikāya-sabhāgatā) and non-conceptual attainment-substances as unscriptural real universals smuggled into Buddhism.',
    intuitiveAnalogy:
      'Positing a real thing called "humanness" inside every human so we recognize each other is like positing a real invisible "chairness" floating inside wooden chairs.',
    mechanism:
      'In AKBh 2.41–44, Vasubandhu points out that sabhāgatā is imperceptible, unattested as a dravya in Sūtras, and indistinguishable from the Vaiśeṣika realist universal (sāmānya). Likewise, asaṃjñisamāpatti and nirodhasamāpatti require no positive "mind-blocking substance"—they are simply the temporary non-arising of mind caused by meditative absorption.',
    nuanceAndEdgeCases:
      'Note how Sautrāntika turns Vaibhāṣika’s own anti-Brahmanical weapons back on Vaibhāṣika: "You reject Vaiśeṣika universals, yet your sabhāgatā IS a Vaiśeṣika universal!"',
    argueAndTeachPlaybook:
      'Pair Vasubandhu’s critique of sabhāgatā with Dharmakīrti’s later apoha nominalism as its logical continuation.',
    linkedConceptIds: ['prapti-critique', 'asamskrta-abhava'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'pramana-epistemology'],
    primarySource: 'Vasubandhu, AKBh 2.41–44',
    recallAnchor: 'Sabhāgatā = crypto-Vaiśeṣika universal; similarity needs no extra substance.',
  },
  {
    id: 'linguistic-kayas-nominalism',
    name: 'Nominalist Reduction of Nāma-, Pada-, and Vyañjana-Kāyas',
    tier: 'Intermediate',
    subfield: 'viprayukta-asamskrta',
    definition:
      'The Sautrāntika reduction of Vaibhāṣika’s three immaterial linguistic substances (word-body, sentence-body, syllable-body) to articulated sound-waves (śabda) interpreted sequentially by memory.',
    intuitiveAnalogy:
      'When you hear the melody of a song, there is no ghostly "melody-substance" floating alongside the musical notes; your memory simply integrates sequential sound-waves.',
    mechanism:
      'Vaibhāṣikas argued that since individual syllables perish as soon as spoken, a non-physical viprayukta "word-body" must carry unified meaning. Vasubandhu (AKBh 2.47) answers that articulated vocal sounds arranged by speaker intention (saṅketa) produce sequential auditory impressions, which conceptual mind synthesizes into words and sentences without ghostly word-entities.',
    nuanceAndEdgeCases:
      'Notice the parallel fight outside Buddhism: Bhartṛhari and Mīmāṃsakas posited an eternal sphoṭa or śabda-brahman for the exact same temporal-accumulation reason, and Buddhist nominalists reject both Vaibhāṣika kāyas and Hindu sphoṭa.',
    argueAndTeachPlaybook:
      'Ask: "If a real word-body isn’t sound, why do birds’ chirps or wind lack word-bodies unless humans agree on phonetic conventions?"',
    linkedConceptIds: ['prapti-critique', 'jivitendriya-reduction'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'pramana-epistemology'],
    primarySource: 'Vasubandhu, AKBh 2.47a–b',
    recallAnchor: 'Words and sentences are patterned sound + conventional agreement, not ghostly viprayuktas.',
  },
  {
    id: 'jivitendriya-reduction',
    name: 'Jīvitendriya as Projected Karmic Lifespan Momentum (Ākṣepa)',
    tier: 'Advanced',
    subfield: 'viprayukta-asamskrta',
    definition:
      'The Sautrāntika analysis of "life-faculty" (jīvitendriya) as a nominal label for the karmically launched duration-momentum (ākṣepa) of an organism’s homogeneous skandha-continuum, not an independent substance.',
    intuitiveAnalogy:
      'An arrow flies for 100 yards not because a tiny invisible "flight-spirit" rides inside the shaft, but because of the initial bowstring impulse (ākṣepa).',
    mechanism:
      'In AKBh 2.45a–b, Vasubandhu denies that any extra viprayukta entity keeps heat and consciousness alive. Past projecting karma (ākṣepaka-karma) sets the causal trajectory (sthiti-kāla-niyama) of the three realms’ body-mind stream; when that karmic momentum spends itself, death occurs.',
    nuanceAndEdgeCases:
      'Even in nirodhasamāpatti (where mind halts), the meditator’s physical body retains heat and faculties not thanks to a separate jīvitendriya-dravya, but because the karmically projected organic stream continues.',
    argueAndTeachPlaybook:
      'Contrast "vitalism" (life needs a separate life-force entity) with Sautrāntika "dynamic trajectory" (life-span is initial karmic impulse playing out).',
    linkedConceptIds: ['prapti-critique', 'nirodhasamapatti-crisis'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'Vasubandhu, AKBh 2.45a–b',
    recallAnchor: 'Jīvitendriya = bowshot trajectory (ākṣepa) of past karma, not an invisible vital substance.',
  },
  {
    id: 'sanghabhadra-abhava-critique',
    name: 'Nirvāṇa as Abhāva vs. Positive Soteriology Debate',
    tier: 'Expert',
    subfield: 'viprayukta-asamskrta',
    definition:
      'The profound Abhidharma controversy between Sautrāntika (nirvāṇa as pure non-arising/abhāva of suffering and kleśas) and Vaibhāṣika (nirvāṇa as a real positive dravya capable of being a meditative object).',
    intuitiveAnalogy:
      'Is "health" a real glowing substance sitting inside your body alongside your organs, or is it simply the absence of disease and harmonious functioning?',
    mechanism:
      'In AKBh 2.55d, Sautrāntika insists calling nirvāṇa a real substance turns liberation into an eternal entity violating the extinguished-lamp simile. Saṅghabhadra counters in Nyāyānusāra that the Third Noble Truth (Nirodha-satya) is known by noble wisdom (āryaprajñā)—and sheer non-existence cannot be a real Noble Truth or object of direct realization.',
    nuanceAndEdgeCases:
      'Vasubandhu anticipates Saṅghabhadra’s refuge-objection in AKBh 2.55d: praising nirvāṇa as "highest among dharmas" means praising sheer cessation of all suffering above all positive conditioned and unconditioned things—just as calling "non-existence of debt" the best wealth doesn’t make debt-freedom a bag of gold coins.',
    argueAndTeachPlaybook:
      'Stage the exact exchange from AKBh 2.55d: "How can non-existence be the best of dharmas?" → "Because absolute freedom from pain surpasses every existent state."',
    linkedConceptIds: ['asamskrta-abhava', 'sanghabhadra-counteroffensive'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'nagarjuna-madhyamaka'],
    primarySource: 'AKBh 2.55d; Saṅghabhadra, Nyāyānusāra',
    recallAnchor: 'Nirvāṇa = debt-freedom (abhāva of suffering), not an eternal ontological gemstone.',
  },

  // 4. bija-santati (5 added + 1 base = 6)
  {
    id: 'anudhatu-continuity',
    name: 'Śrīlāta’s Anudhātu Theory',
    tier: 'Expert',
    subfield: 'bija-santati',
    definition:
      'Śrīlāta’s technical doctrine of a "subsidiary element" (anudhātu)—an ever-renewing subtle karmic/cognitive potency carried by the psychophysical stream—devised to explain memory, karma, and latent tendencies without Sarvāstivāda past dharmas.',
    intuitiveAnalogy:
      'Like a faint scent perfuming a garment through repeated washings, anudhātu tracks how experiences leave a subtle persistent inclination within each new moment of the stream.',
    mechanism:
      'Preserved in Saṅghabhadra’s Nyāyānusāra, Śrīlāta distinguishes the primary manifest consciousness/matter from its accompanying anudhātu ("follow-on dhātu") seeded by past deeds and perceptions. Saṅghabhadra relentlessly attacks anudhātu as either a disguised prāpti/ālayavijñāna or incapable of surviving between incompatible mental states.',
    nuanceAndEdgeCases:
      'Crucial scholarly distinction: Vasubandhu in AKBh avoids Śrīlāta’s quasi-reified term anudhātu and instead uses bīja ("seed") explicitly glossed as nominal (prajñaptisat) capacity of the stream itself.',
    argueAndTeachPlaybook:
      'Compare Śrīlāta’s anudhātu, Vasubandhu’s AKBh nominalist bīja, and Yogācāra’s ālayavijñāna as three progressively sharper iterations of Buddhist continuity theory.',
    linkedConceptIds: ['srilata-sautrantika', 'bija-doctrine'],
    linkedSuiteIds: ['yogacara-cittamatra', 'sarvastivada-vaibhasika'],
    primarySource: 'Saṅghabhadra, Nyāyānusāra (T1562)',
    recallAnchor: 'Śrīlāta’s anudhātu = subtle follow-on element; Vasubandhu prefers strictly nominal bīja.',
  },
  {
    id: 'anusaya-paryavasthana-split',
    name: 'Anuśaya (Seed-State) vs. Paryavasthāna (Manifest Outburst)',
    tier: 'Intermediate',
    subfield: 'bija-santati',
    definition:
      'Vasubandhu’s Sautrāntika reconciliation of Abhidharma debates on latent tendencies (anuśaya), defining them as the dormant seed-state (bījāvasthā) of defilements rather than active mental factors.',
    intuitiveAnalogy:
      'An unlit match does not actively burn inside your pocket, yet it carries the latent capacity to ignite when struck; likewise, greed sits as bījāvasthā inside a calm mind until triggered.',
    mechanism:
      'Vaibhāṣikas equated anuśaya with active defiled caitasikas (creating puzzles about latent greed during wholesome states), while Mahāsāṃghikas turned anuśaya into a separate viprayukta entity. Vasubandhu (AKBh 5.2a) defines anuśaya as non-manifest seed-capacity (prajñapti) within the stream, and paryavasthāna as its active manifest eruption.',
    nuanceAndEdgeCases:
      'Note how Vasubandhu frames this etymologically: anuśaya means "lying dormant alongside/sleeping" (anuśete), whereas paryavasthāna means "wrapping around / overwhelming" consciousness.',
    argueAndTeachPlaybook:
      'Ask: "Can an ordinary person feel anger while genuinely meditating on loving-kindness?" No active anger—yet the anuśaya-seed hasn’t been uprooted yet!',
    linkedConceptIds: ['bija-doctrine', 'crypto-yogacara-debate'],
    linkedSuiteIds: ['early-sectarianism', 'theravada-abhidhamma'],
    primarySource: 'Vasubandhu, AKBh 5.1d–2a',
    recallAnchor: 'Anuśaya = sleeping kleśa-seed (bījāvasthā); paryavasthāna = awake manifest outburst.',
  },
  {
    id: 'cetana-vow-continuity',
    name: 'Cetanā-Stream vs. Avijñapti-rūpa in Ethics & Vows',
    tier: 'Intermediate',
    subfield: 'bija-santati',
    definition:
      'The Sautrāntika ethical psychology replacing Vaibhāṣika "unmanifest matter" (avijñapti-rūpa) with mental volitional seeds (cetanā-bīja) and continuous mindfulness-resolution.',
    intuitiveAnalogy:
      'Keeping a promise not to steal while you sleep does not require an invisible layer of physical plastic coating your skin; it relies on the deep mental resolve imprinted by your vow.',
    mechanism:
      'Vaibhāṣikas categorized vows (prātimokṣa, dhyāna, and pure restraint) as real subtle matter (avijñapti-rūpa) so merit continues even during distracted or unconscious states. Vasubandhu (AKBh 4.4) dismantles "non-resistant matter" as a contradiction in terms and attributes ongoing restraint to a transformed volitional disposition (bīja) initiated by cetanā.',
    nuanceAndEdgeCases:
      'In AKBh 4.4, Vasubandhu cites the Sūtra definition of karma—"Monks, I declare volition (cetanā) to be karma" (AN 6.63)—as his decisive Sūtra trump card against materializing morality.',
    argueAndTeachPlaybook:
      'Connect Sautrāntika’s internalizing of karma directly back to Early Buddhism’s cetanāham bhikkhave kammaṃ vadāmi.',
    linkedConceptIds: ['bija-doctrine', 'sutrapramanikata'],
    linkedSuiteIds: ['early-buddhist-praxis', 'sarvastivada-vaibhasika'],
    primarySource: 'Vasubandhu, AKBh 4.1–4; AN 6.63 (Nibbedhika Sutta)',
    recallAnchor: 'Morality lives in transformed volitional seeds (cetanā), not invisible physical matter (avijñapti).',
  },
  {
    id: 'nirodhasamapatti-crisis',
    name: 'The Nirodhasamāpatti Re-Arising Crisis',
    tier: 'Advanced',
    subfield: 'bija-santati',
    definition:
      'The acute theoretical dilemma in AKBh 2.44d: if all six consciousnesses completely cease during nirodhasamāpatti (attainment of cessation), how does consciousness re-ignite upon exit without past dharmas or prāpti?',
    intuitiveAnalogy:
      'If every candle flame in a room is totally extinguished, how does the wick spontaneously relight itself three days later without an ember or a match?',
    mechanism:
      'Vasubandhu surveys two non-Vaibhāṣika solutions: (1) Pūrvācāryas’ anyonya-bījatva ("mutual seeding"), where the living physical sense-body retains mental seeds capable of restarting mind; and (2) Vasumitra’s sūkṣma-citta ("subtle uninterrupted mind"), holding that only gross conceptual consciousness ceases. Later, in Karmasiddhiprakaraṇa, Vasubandhu rejects both as flawed and embraces ālayavijñāna.',
    nuanceAndEdgeCases:
      'Watch the subtle problem with anyonya-bījatva: physical rūpa and mental citta belong to different causal realms (rūpa vs. arūpa), making it philosophically awkward for matter alone to generate a brand-new mental moment—especially in the formless realm!',
    argueAndTeachPlaybook:
      'Trace Vasubandhu’s intellectual cliffhanger across three texts: AKBh 2.44d (lists options) → Karmasiddhiprakaraṇa (critiques options, adopts ālayavijñāna) → Triṃśikā.',
    linkedConceptIds: ['bija-doctrine', 'crypto-yogacara-debate'],
    linkedSuiteIds: ['yogacara-cittamatra', 'theravada-abhidhamma'],
    primarySource: 'AKBh 2.44d; Vasubandhu, Karmasiddhiprakaraṇa §§20–36',
    recallAnchor: 'Restarting mind after total cessation breaks classical six-mind Sautrāntika—forcing the birth of ālayavijñāna.',
  },
  {
    id: 'smrti-bija-memory',
    name: 'Memory & Recognition Without an Enduring Self (Smṛti-Bīja)',
    tier: 'Intermediate',
    subfield: 'bija-santati',
    definition:
      'The Sautrāntika causal account of recollection (smṛti) in AKBh Chapter 9: an initial perception leaves a specific transformation-capacity in the mental stream that ripens into recognition when triggered by similarity or attention.',
    intuitiveAnalogy:
      'Like an echo or a domino cascade: the first domino doesn’t walk down the table to knock over the hundredth domino; each impulse passes a specific directional pattern down the chain.',
    mechanism:
      'In AKBh 9, Vasubandhu identifies four conditions for memory: an unbroken mental stream (santati), attention directed toward the object’s mark (tannimitta-manasikāra), similarity/association (sādṛśya/sambandha), and absence of counteracting trauma/distraction. Together, the altered stream generates recollection without an enduring "rememberer."',
    nuanceAndEdgeCases:
      'Vasubandhu turns the tables on Nyāya: an eternal, unchanging Ātman actually makes memory IMPOSSIBLE, because what never changes cannot acquire a new memory-impression (saṃskāra) from yesterday’s perception!',
    argueAndTeachPlaybook:
      'Teach Vasubandhu’s exact list of memory conditions in AKBh 9 to counter the naive charge that momentariness equals cosmic amnesia.',
    linkedConceptIds: ['bija-doctrine', 'pudgalaviniscaya-dialectic'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'neuroscience-secular-ai-now'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9 (Pudgalaviniścaya)',
    recallAnchor: 'Memory needs causal impression-transmission across one santati, never a frozen soul-observer.',
  },

  // 5. representationalism-sakara (5 added + 1 base = 6)
  {
    id: 'karmic-lag-perception',
    name: 'The Two-Instant Temporal Lag in Perception (T1 → T2)',
    tier: 'Intermediate',
    subfield: 'representationalism-sakara',
    definition:
      'The structural consequence of combining Sautrāntika momentariness with sequential causation: every perceptual act grasps an image caused by an external object that perished one instant earlier.',
    intuitiveAnalogy:
      'Every sense experience is like starlight astronomy: you never see the star as it exists at the moment of seeing, only the imprint launched earlier.',
    mechanism:
      'In AKBh 1.42–43, Vasubandhu notes that eye-consciousness cannot arise at the exact same instant as its object-condition (ālambana-pratyaya) and organ-condition (adhipati-pratyaya), since causes must precede effects. Thus, at t2 when visual cognition arises, the t1 blue atoms have already vanished, leaving only their imprinted ākāra.',
    nuanceAndEdgeCases:
      'This temporal lag distinguishes Sautrāntika radically from both Vaibhāṣika (where present eye and present object co-produce simultaneous consciousness) and Nyāya (where sense-rays physically touch enduring objects).',
    argueAndTeachPlaybook:
      'Draw the t1 → t2 diagram on the board; students immediately grasp why direct realism collapses once simultaneous causation is rejected.',
    linkedConceptIds: ['sakara-representationalism', 'sahabhu-hetu-rejection'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Vasubandhu, AKBh 1.42–43',
    recallAnchor: 't1 object dies before t2 cognition lives → perception is always mediated by a representation.',
  },
  {
    id: 'sarupya-epistemic-criterion',
    name: 'Sārūpya (Structural Resemblance) as Criterion of Valid Cognition',
    tier: 'Advanced',
    subfield: 'representationalism-sakara',
    definition:
      'The bridge-relation in Sautrāntika–Pramāṇa epistemology ensuring that an internal mental image (ākāra) faithfully represents a specific external object rather than arbitrary noise.',
    intuitiveAnalogy:
      'A passport photograph is valid not because it IS the traveler, nor merely because the camera caused it, but because it preserves the structural likeness (sārūpya) of the traveler’s face.',
    mechanism:
      'Causal production alone is insufficient (the eye-organ also causes visual cognition, yet the cognition doesn’t represent the eyeball!). Therefore, Sautrāntika and Dignāga require sārūpya ("co-formity" / structural isomorphism): the cognition’s ākāra is specifically patterned by the external object’s features (blue rather than yellow), qualifying it as a pramāṇa of that object.',
    nuanceAndEdgeCases:
      'How can we verify sārūpya between an internal ākāra and an external object we never see directly without an ākāra? This notorious "veil of perception" puzzle becomes the Achilles’ heel exploited by Madhyamaka and Yogācāra critics.',
    argueAndTeachPlaybook:
      'Compare Sautrāntika sārūpya directly to John Locke’s "resemblance" thesis for primary qualities—and Berkeley’s critique ("only an idea can be like an idea").',
    linkedConceptIds: ['sakara-representationalism', 'alambanapariksa-bridge'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 1.10; Dharmakīrti, Pramāṇavārttika 3',
    recallAnchor: 'Eyeball causes sight too; what picks out the object is causal production PLUS sārūpya.',
  },
  {
    id: 'alambanapariksa-bridge',
    name: 'Dignāga’s Ālambanaparīkṣā & the Collapse of External Atoms',
    tier: 'Expert',
    subfield: 'representationalism-sakara',
    definition:
      'Dignāga’s razor-sharp eight-verse critique proving that neither single indivisible atoms nor aggregated wholes can satisfy Sautrāntika’s own two conditions for an external perceptual object (ālambana).',
    intuitiveAnalogy:
      'Like demanding that a witness must both be present at the crime scene AND match the security sketch: single atoms were at the scene but don’t match the sketch, while aggregates match the sketch but aren’t real agents at the scene.',
    mechanism:
      'In Ālambanaparīkṣā vv. 1–6: (1) Single paramāṇus cause cognition (condition 1 satisfied) yet lack macroscopic shape, so they do not impart the cognitive ākāra (condition 2 fails). (2) Aggregated collections (sañcita) impart the macroscopic ākāra (condition 2 satisfied) yet are nominal prajñapti wholes lacking real causal power (condition 1 fails). Conclusion: the true ālambana is the internal cognitive form itself!',
    nuanceAndEdgeCases:
      'Some later Sautrāntikas try a rescue (v. 4): "Aggregated atoms together (sañcitāḥ paramāṇavaḥ) have a special collective efficacy." Dignāga replies that "aggregatedness" adds nothing over single atoms unless atoms touch—re-triggering the six-side dilemma!',
    argueAndTeachPlaybook:
      'Walk step-by-step through Dignāga’s 2×2 matrix (Cause? Yes/No × Resembles ākāra? Yes/No) to show why external realism fails Sautrāntika’s own test.',
    linkedConceptIds: ['sakara-representationalism', 'paramanu-dilemma'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Dignāga, Ālambanaparīkṣā vv. 1–8',
    recallAnchor: 'Single atoms = real cause, wrong shape; aggregates = right shape, unreal cause → internal ālambana wins.',
  },
  {
    id: 'aprapyakaritva-vision',
    name: 'Aprāpyakāritva (Non-Contact Sensory Causation)',
    tier: 'Intermediate',
    subfield: 'representationalism-sakara',
    definition:
      'The Abhidharma/Sautrāntika thesis that distance senses (sight and hearing) operate without physical contact (aprāpyakāritva) between organ and object, opposing Nyāya visual-ray extramission.',
    intuitiveAnalogy:
      'You can see a distant mountain peak and a nearby leaf simultaneously—something impossible if your eye had to shoot physical rays across miles to touch them.',
    mechanism:
      'In AKBh 1.43, Vasubandhu argues that if the eye had to contact objects like the tongue or skin, it could not see things behind glass/crystal, see distant stars instantaneously alongside eyelashes, or perceive objects vastly larger than the pupil.',
    nuanceAndEdgeCases:
      'Both Vaibhāṣika and Sautrāntika reject Nyāya extramission for sight/hearing, though they diverge on whether non-contact perception is direct (Vaibhāṣika) or mediated by an ākāra (Sautrāntika).',
    argueAndTeachPlaybook:
      'Use AKBh 1.43’s crystal-glass and size-discrepancy proofs to show how empirical observation drove Abhidharma philosophy of perception.',
    linkedConceptIds: ['karmic-lag-perception', 'sakara-representationalism'],
    linkedSuiteIds: ['sarvastivada-vaibhasika'],
    primarySource: 'Vasubandhu, AKBh 1.43',
    recallAnchor: 'Eyes see through crystal and across miles without shooting beams—non-contact causation.',
  },
  {
    id: 'svasamvedana-foothold',
    name: 'From Ākāra to Svasaṃvedana (Reflexive Self-Awareness)',
    tier: 'Advanced',
    subfield: 'representationalism-sakara',
    definition:
      'The epistemological transition whereby recognizing that perception directly inspects an internal cognitive ākāra entails that cognition is reflexively aware of itself without a second meta-cognition.',
    intuitiveAnalogy:
      'A lamp does not need a second flashlight pointed at it in order to be visible; by illuminating a blue wall, the lamp’s light is simultaneously self-manifest.',
    mechanism:
      'If awareness directly grasps an internal ākāra rather than a bare external atom, then knowing that ākāra IS knowing a feature of cognition itself. Dignāga formalizes this as svasaṃvedana—arguing that without intrinsic self-awareness, remembering *that I saw blue* (not merely *blue*) would require an infinite regress of higher-order observations.',
    nuanceAndEdgeCases:
      'Contrast AKBh’s cautious stance (whether a cognition can cognize itself directly in the same instant, touched upon in AKBh 9 and earlier Abhidharma) with Dignāga’s bold embrace of svasaṃvedana as an aspect of every conscious moment.',
    argueAndTeachPlaybook:
      'Show how sākārajñānavāda creates a natural bridge from Sautrāntika representationalism to Dignāga’s dual-aspect (grāhyākāra / grāhakākāra) awareness.',
    linkedConceptIds: ['sakara-representationalism', 'sarupya-epistemic-criterion'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Dignāga, Pramāṇasamuccaya 1.9–11; AKBh 9',
    recallAnchor: 'To inspect an internal ākāra directly is already to be self-luminously aware of cognition.',
  },

  // 6. anti-atomism-whole (5 added + 1 base = 6)
  {
    id: 'avayavin-refutation',
    name: 'Refutation of the Nyāya–Vaiśeṣika Whole (Avayavin)',
    tier: 'Intermediate',
    subfield: 'anti-atomism-whole',
    definition:
      'The Buddhist nominalist argument dismantling the Nyāya–Vaiśeṣika thesis that a composite whole (e.g., cloth or pot) is a real unitary substance distinct from and inhering in its parts.',
    intuitiveAnalogy:
      'Suppose a red thread and a blue thread are woven together: if the cloth were a single real whole distinct from the threads, it would have to be both completely red and completely blue—or hover invisibly without either color.',
    mechanism:
      'Vasubandhu and later Sautrāntikas press the inherence dilemma: does the unitary whole (avayavin) exist wholly in each part or partially in each part? If wholly in one thread, the other threads are redundant; if partially in each thread, the "unitary" whole is itself divided into parts, dissolving back into mere aggregation (prajñapti).',
    nuanceAndEdgeCases:
      'In AKBh 6.4, Vasubandhu extends this mereological test across all macroscopic objects: anything whose concept disappears when physically broken or mentally analyzed (e.g., pot, water) is strictly conventional truth (saṃvṛti-satya).',
    argueAndTeachPlaybook:
      'Combine the classic Milinda chariot test with Vasubandhu’s whole-vs-part inherence dilemma ("wholly in one thread or partially across threads?").',
    linkedConceptIds: ['paramanu-dilemma', 'samvrti-broken-test'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'early-sectarianism'],
    primarySource: 'Vasubandhu, AKBh 6.4, 9; Dharmakīrti, Pramāṇavārttika',
    recallAnchor: 'Does the whole sit wholly in one part or get split across parts? Either way, avayavin collapses.',
  },
  {
    id: 'samvrti-broken-test',
    name: 'AKBh 6.4 Two-Truths Criterion (The Breakage & Analysis Test)',
    tier: 'Basic',
    subfield: 'anti-atomism-whole',
    definition:
      'Vasubandhu’s canonical Abhidharma definition of conventional truth (saṃvṛti-sat) versus ultimate truth (paramārtha-sat) in AKBh 6.4, grounded in physical division and mental abstraction.',
    intuitiveAnalogy:
      'Smash a clay pitcher with a hammer and "pitcher" vanishes; mentally strip away color, smell, and touch from water and "water" vanishes—whatever survives neither test is ultimate dharma.',
    mechanism:
      'AK 6.4 states: "That of which the idea ceases when broken or mentally separated from other properties—like a pot or water—is conventionally real (saṃvṛtisat); otherwise it is ultimately real (paramārthasat)." For Sautrāntikas, this test leaves only momentary color, sound, odor, taste, tactile, and mental particulars—and even atoms fail once subjected to the six-side test!',
    nuanceAndEdgeCases:
      'Notice the historical irony: AK 6.4 was meant to protect ultimate atomic rūpa-dharmas as paramārthasat, yet applying mental/spatial analysis relentlessly to atoms themselves undermines them in Viṃśatikā!',
    argueAndTeachPlaybook:
      'Have students run AK 6.4’s two tests (hammer-breakage + mental property-stripping) on "forest," "pot," "water," and finally "atom."',
    linkedConceptIds: ['avayavin-refutation', 'paramanu-dilemma'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'nagarjuna-madhyamaka'],
    primarySource: 'Vasubandhu, Abhidharmakośabhāṣya 6.4',
    recallAnchor: 'Survives breakage + mental stripping = paramārtha; disappears under either = saṃvṛti.',
  },
  {
    id: 'sanghata-paramanu-defense',
    name: 'Saṅghāta-paramāṇu vs. Dravya-paramāṇu Debate',
    tier: 'Expert',
    subfield: 'anti-atomism-whole',
    definition:
      'The technical distinction between a theoretical single substance-atom (dravya-paramāṇu) and the smallest actually occurring eight-dharma atomic cluster (saṅghāta-paramāṇu), refined by Vaibhāṣikas and debated in AKBh 2.22.',
    intuitiveAnalogy:
      'Just as an isolated single quark never floats free in nature but always appears bound in a hadron cluster, Abhidharma argues an isolated atom never exists without its seven companions.',
    mechanism:
      'According to AKBh 2.22, in the desire realm at least eight dharmas always co-occur in the smallest physical aggregate (four great elements + color, odor, taste, tangible). Saṅghabhadra invokes this cluster model (plus non-contact proximity) to parry Sautrāntika/Yogācāra attacks on touching single points.',
    nuanceAndEdgeCases:
      'Idealists reply that an eight-dharma cluster is STILL either spatially extended (hence divisible into parts) or point-sized (hence unable to build a visible mountain, even multiplied a billion times).',
    argueAndTeachPlaybook:
      'Show why Saṅghabhadra’s move from single atoms to clusters is brilliant yet still vulnerable to the zero-times-anything = zero extension paradox.',
    linkedConceptIds: ['paramanu-dilemma', 'sanghabhadra-counteroffensive'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'yogacara-cittamatra'],
    primarySource: 'AKBh 2.22; Saṅghabhadra, Nyāyānusāra',
    recallAnchor: 'Even an eight-dharma saṅghāta cluster either has parts or has zero size.',
  },
  {
    id: 'non-contact-proximity-paradox',
    name: 'The Gap vs. Gapless Contact (Sāntara–Nirantara) Paradox',
    tier: 'Advanced',
    subfield: 'anti-atomism-whole',
    definition:
      'Vasubandhu’s dilemma in AKBh 1.43d asking whether adjacent atoms leave empty intervals between them (sāntara) or meet with zero interval (nirantara).',
    intuitiveAnalogy:
      'If marbles in a jar have gaps, why doesn’t a needle pass cleanly through a solid diamond? If they have zero gaps, why don’t zero-width points collapse into one dot?',
    mechanism:
      'If atoms are separated by gaps (sāntara): (a) what prevents another atom from entering the gap, and (b) since Sautrāntika denies space (ākāśa) is a real separator-substance, how is the gap measured? If atoms have zero gap (nirantara) and are partless, touching without overlap is impossible; touching with total overlap yields zero aggregate volume.',
    nuanceAndEdgeCases:
      'Kāśmīra Vaibhāṣikas opted for "non-contact with zero interval" (na spṛśanti, nirantara) to avoid the six-side part problem, which Vasubandhu mocks in AKBh 1.43d: what is the difference between zero-gap non-contact and contact?!',
    argueAndTeachPlaybook:
      'Read AKBh 1.43d aloud as a miniature Socratic comedy: "What could zero-distance non-touching possibly mean?"',
    linkedConceptIds: ['paramanu-dilemma', 'sanghata-paramanu-defense'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'yogacara-cittamatra'],
    primarySource: 'Vasubandhu, AKBh 1.43d; Viṃśatikā v. 13',
    recallAnchor: 'Gaps invite penetration; zero-gap non-contact is wordplay; contact forces six parts.',
  },
  {
    id: 'shadow-obstruction-argument',
    name: 'Shadow & Obstruction Proof Against Partless Atoms',
    tier: 'Advanced',
    subfield: 'anti-atomism-whole',
    definition:
      'The perceptual argument (explicit in Viṃśatikā v. 14 and rooted in Abhidharma resistance/sapratighatva debates) that casting a shadow on one side while illuminated on the other proves atoms must have distinct directional faces—or cannot be external partless solids.',
    intuitiveAnalogy:
      'Stand a brick in sunlight: its east face is bright while its west face is in shadow. If an atom had no distinct east and west faces, how could a collection of atoms ever cast a shadow?',
    mechanism:
      'If a partless atom blocks light completely, light cannot strike one side without striking the other—so no shadow can ever form. If light strikes one face and shadow falls on the opposite face, the atom possesses spatial differentiation (digbhāgabheda) and therefore parts.',
    nuanceAndEdgeCases:
      'Notice how this argument weaponizes the classic Abhidharma definition of rūpa as sapratigha (spatially resistant/obstructive): true physical obstruction requires distinct front and back sides, which contradicts atomic partlessness!',
    argueAndTeachPlaybook:
      'Connect the traditional rūpa definition ("resistance/impenetrability") to the shadow paradox to show Vasubandhu turns Abhidharma’s own definitions against atomism.',
    linkedConceptIds: ['paramanu-dilemma', 'non-contact-proximity-paradox'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'AKBh 1.43d (sapratighatva); Vasubandhu, Viṃśatikā v. 14',
    recallAnchor: 'Sunlight on the east, shadow on the west = front/back parts, shattering partless atoms.',
  },

  // 7. akbh-pudgalaviniscaya (5 added + 1 base = 6 -> Wait: let's check total added = 5+5+5+5+5+5+6 = 36!)
  {
    id: 'prajnapti-milk-analogy',
    name: 'The Milk & Chariot Nominalism Model (Prajñapti-upādāna)',
    tier: 'Basic',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'Vasubandhu’s signature demonstration in AKBh Chapter 9 that "person" (pudgala) functions grammatically and ontologically just like "milk" or "chariot"—a convenient concept resting on conditioned parts.',
    intuitiveAnalogy:
      'You cannot hand someone a cup of "milk" after subtracting all color, smell, taste, and liquid molecules; yet calling the combo "milk" is indispensable for buying breakfast.',
    mechanism:
      'Against Vātsīputrīyas claiming the pudgala is "designated in dependence upon the aggregates" (skandhān upādāya prajñapyate) while remaining a real sixth ontological category, Vasubandhu replies that every dependent designation (upādāya prajñapti)—like milk upon four sensible elements—is purely conventional, never a separate real referent.',
    nuanceAndEdgeCases:
      'Note the subtle grammatical clash: Vātsīputrīyas interpreted "upādāya prajñapti" ("designated in dependence upon") as compatible with unique ineffable existence; Vasubandhu insists dependent designation is the very hallmark of non-substantial conventionality.',
    argueAndTeachPlaybook:
      'Have students compare Nāgasena’s chariot in Milindapañha with Vasubandhu’s "milk" in AKBh 9—same nominalist pattern, sharper ontological taxonomy.',
    linkedConceptIds: ['pudgalaviniscaya-dialectic', 'samvrti-broken-test'],
    linkedSuiteIds: ['early-sectarianism', 'buddhavacana-nikayas'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9 (Pudgalaviniścaya)',
    recallAnchor: '"Person" depends on skandhas the way "milk" depends on color, taste, odor, and touch.',
  },
  {
    id: 'five-cognizable-dilemma',
    name: 'The Fivefold Cognizable (Pañcajñeya) Epistemic Trap',
    tier: 'Expert',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'Vasubandhu’s epistemic assault in AKBh 9 forcing the Vātsīputrīya pudgala through the six-consciousness framework: which consciousness knows the pudgala, and how?',
    intuitiveAnalogy:
      'Claiming a mysterious person lives inside the house without ever appearing on any camera, microphone, or thermometer leaves no way to distinguish it from a fiction.',
    mechanism:
      'Vātsīputrīyas answer that all six consciousnesses know the pudgala "indirectly/incidentally" when perceiving visible forms, sounds, and thoughts. Vasubandhu strikes back: if eye-consciousness cognizes the pudgala when seeing blue, is the pudgala blue (hence rūpa-skandha) or non-blue? If non-blue and not caused by blue, eye-consciousness cannot perceive it—meaning it reduces to a conceptual inference (mental construct), not a perceived substance!',
    nuanceAndEdgeCases:
      'Vātsīputrīyas tried to call the pudgala a "fifth category of cognizable" (pañcama-jñeya) beyond past, future, present, and unconditioned. Vasubandhu notes this breaks every Sūtra classification ("all dharmas are the 12 āyatanas / 18 dhātus").',
    argueAndTeachPlaybook:
      'Use the "six-door audit": check every candidate self against eye, ear, nose, tongue, body, and mind consciousnesses.',
    linkedConceptIds: ['pudgalaviniscaya-dialectic', 'sutrapramanikata'],
    linkedSuiteIds: ['early-sectarianism', 'sarvastivada-vaibhasika'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9 (Pudgalaviniścaya)',
    recallAnchor: 'If the eye sees the pudgala, it is colored matter; if not, it isn’t a perceived real.',
  },
  {
    id: 'nyaya-atman-inference-critique',
    name: 'Critique of Nyāya’s Inference for Ātman (Desire-Locus Argument)',
    tier: 'Expert',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'Vasubandhu’s rebuttal of the Nyāya-Sūtra argument that qualities like desire, aversion, effort, pleasure, pain, and cognition require an eternal Ātman-substance as their substratum (āśraya).',
    intuitiveAnalogy:
      'A river does not need a solid invisible steel pipe running underneath it to hold its waves together; flowing water moments themselves sustain the stream.',
    mechanism:
      'Nyāya argues (NS 1.1.10): cognition and desire are qualities (guṇas), qualities must inhere in a substance (dravya), and bodily elements are unconscious—hence an eternal Ātman must be their substratum. Vasubandhu replies: (1) Sautrāntika rejects the substance-quality (dravya-guṇa) metaphysics altogether; (2) cognition’s causal basis (āśraya) is simply the preceding mental moment and sense-organ (mana-āyatana + ṣaḍāyatana), not a static substance.',
    nuanceAndEdgeCases:
      'Notice the clash of deep ontologies: Nyāya assumes a categorical substance-attribute ontology (Aristotelian/Vaiśeṣika-like), whereas Vasubandhu operates with a pure process/event ontology of causal conditions.',
    argueAndTeachPlaybook:
      'Highlight the collision between substance-attribute metaphysics (Nyāya: qualities need a bearer) and Buddhist process metaphysics (events need prior causes, not bearers).',
    linkedConceptIds: ['pudgalaviniscaya-dialectic', 'smrti-bija-memory'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'analytic-buddhist-philosophy'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9 (replying to Nyāya-Sūtra 1.1.10)',
    recallAnchor: 'Qualities don’t need a static bearer-hook (Ātman); mental events depend on prior mental causes.',
  },
  {
    id: 'isvara-sequential-dilemma',
    name: 'Anti-Theistic Sequential Causation Argument (Against Īśvara)',
    tier: 'Advanced',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'The Buddhist causal refutation of an eternal, singular creator god (Īśvara), demonstrating that an unchanging eternal cause contradicts the sequential diversity of temporal events.',
    intuitiveAnalogy:
      'If an oven were permanently at full heat with zero waiting for dough or timers, every loaf of bread in history would bake at the exact same instant rather than one after another.',
    mechanism:
      'In AKBh 2.64d (and echoed in Ch. 9/later Pramāṇa), Vasubandhu presses: if Īśvara alone is the cause of all beings, why do things arise sequentially over time rather than all at once? If you say Īśvara waits for his own wish or auxiliary conditions (karma, time), then either his wish/conditions fluctuate—making him non-sovereign and dependent on causes—or an infinite regress of wishes ensues.',
    nuanceAndEdgeCases:
      'Moreover, Vasubandhu adds a moral-theodicy sting: if a benevolent Īśvara intentionally creates hells and sentient suffering without karma driving it, he becomes cruel rather than compassionate.',
    argueAndTeachPlaybook:
      'Show how the same logic refuting eternal Ātman (an unchanging thing cannot produce changing sequences) refutes eternal Īśvara.',
    linkedConceptIds: ['pudgalaviniscaya-dialectic', 'ksanabhanga-siddhi'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'pramana-epistemology'],
    primarySource: 'Vasubandhu, AKBh 2.64d & Ch. 9',
    recallAnchor: 'One unchanging sovereign cause = all effects at once; sequential effects = dependence on changing conditions.',
  },
  {
    id: 'grammatical-agent-deconstruction',
    name: 'Grammatical Agency vs. Causal Action (Kāraka Critique)',
    tier: 'Advanced',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'Vasubandhu’s linguistic-philosophical critique in AKBh 9 showing that Sanskrit grammar’s subject-verb structure ("Devadatta walks," "consciousness cognizes") misleads people into inventing a metaphysical agent behind the process.',
    intuitiveAnalogy:
      'Saying "the lightning flashes" or "the rain rains" does not mean there is a little entity named "Lightning" sitting behind the flash pushing it out—the flashing IS the lightning.',
    mechanism:
      'When opponents argue "Walking requires a walker; knowing requires a knower (Ātman)," Vasubandhu replies that even "Devadatta walks" refers solely to a continuous series of bodily moments arising in successive locations. Similarly, "consciousness cognizes" is non-distinct from consciousness arising in conformity with an object—no second agent-self stands behind cognition!',
    nuanceAndEdgeCases:
      'Compare this directly to Nietzsche’s famous critique ("there is no doer behind the deed; the deed is everything") and Wittgenstein’s warning against bewitchment by surface grammar.',
    argueAndTeachPlaybook:
      'Put "It is raining" and "Devadatta walks" side by side to break the illusion that every grammatical subject requires a persistent metaphysical noun-substance.',
    linkedConceptIds: ['pudgalaviniscaya-dialectic', 'prajnapti-milk-analogy'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'buddhavacana-nikayas'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9 (Pudgalaviniścaya)',
    recallAnchor: 'Surface grammar ("walker walks") creates fake metaphysical ghosts; only the process-stream occurs.',
  },
  {
    id: 'karma-without-agent-paradox',
    name: 'Moral Accountability Without Numerical Identity',
    tier: 'Intermediate',
    subfield: 'akbh-pudgalaviniscaya',
    definition:
      'Vasubandhu’s resolution of the soteriological objection ("if no self persists, who reaps karma and who attains nirvāṇa?") via non-branching causal stream unity.',
    intuitiveAnalogy:
      'The elderly adult who retires on savings made at age twenty is not atom-for-atom identical to that twenty-year-old, yet belongs to the exact same causal biography—unlike a stranger across town.',
    mechanism:
      'In AKBh 9, Vasubandhu cites the Paramārthaśūnyatā Sūtra ("actions exist, results exist, yet no agent is found apart from conditions") and explains that karmic deeds transform only their own subsequent santati. Thus, my present volition conditions my future suffering or liberation without either needing an eternal soul or allowing random cross-stream transfer.',
    nuanceAndEdgeCases:
      'Note how closely this anticipates Derek Parfit’s Relation R (psychological connectedness and continuity) in modern analytic philosophy—while retaining rebirth across death-moments through uninterrupted subtle causal transmission.',
    argueAndTeachPlaybook:
      'Pair AKBh 9’s causal-lineage answer with Parfit’s branch-line/continuity framework (Suite 22) to show its enduring rigor.',
    linkedConceptIds: ['bija-doctrine', 'pudgalaviniscaya-dialectic'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'early-buddhist-praxis'],
    primarySource: 'Vasubandhu, AKBh, Chapter 9; Paramārthaśūnyatā Sūtra',
    recallAnchor: 'No eternal agent needed: causal stream continuity keeps my karma mine and never yours.',
  },
];
