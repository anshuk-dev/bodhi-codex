import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Canonical Self-Authentication by Genre & Well-Spokenness',
    subfield: 'origins-historiography',
    mechanics:
      'Early Mahāyāna texts disarm novelty objections not by claiming a break with the Buddha, but by adopting traditional aṅga labels (Vaipulya) and invoking Dharma-congruence ("whatever is well-spoken is Buddhavacana").',
    canonicalExamples: [
      'Aṣṭasāhasrikā & Saddharmapuṇḍarīka identifying as Vaipulya discourses',
      'Pratyutpanna Samādhi Sūtra burying manuscripts to await future receptive ages',
    ],
    recognitionCue: 'Watch for prophecy of future slanderers alongside appeals to hidden Nāga or stupa repositories.',
    teachingHook: 'Legitimacy comes from doctrinal coherence and meditative encounter rather than solely oral chain-of-custody.',
    linkedConceptIds: ['vaipulya-buddhavacana', 'cult-of-the-book'],
  },
  {
    name: 'Inverse Ascetic Polemic Inside Monasteries',
    subfield: 'origins-historiography',
    mechanics:
      'Rather than relaxing monastic standards, ascetic Bodhisattva texts weaponize classical forest-dwelling (āraṇyaka) ideals against comfortable town-dwelling monastics who reject Mahāyāna sūtras.',
    canonicalExamples: [
      'Ugraparipṛcchā telling householders ultimate realization requires forest renunciation',
      'Rāṣṭrapālaparipṛcchā lamenting worldly, property-loving settled monks',
    ],
    recognitionCue: 'Fierce praise of solitude, begging bowls, and rags paired with Bodhisattva vows.',
    teachingHook: 'Notice who wears the badge of conservative rigor—often the Mahāyāna forest monk!',
    linkedConceptIds: ['forest-hermit-hypothesis', 'bodhisattvayana-not-sect'],
  },
  {
    name: 'Comparative Merit Hyperbole (Text Over Relics)',
    subfield: 'origins-historiography',
    mechanics:
      'Sūtras quantify merit using galactic/Ganges-sand arithmetic to establish that copying, reciting, or honoring a single four-line verse of the sūtra vastly outweighs filling worlds with seven-jeweled stūpas.',
    canonicalExamples: [
      'Vajracchedikā §§8, 11, 15, 24 ("even a four-line gāthā")',
      'Aṣṭasāhasrikā Ch. 3–5 comparison between relics and Prajñāpāramitā manuscripts',
    ],
    recognitionCue: '"More merit than filling trichiliocosms with the seven precious substances..."',
    teachingHook: 'Merit-arithmetic isn’t mercenary accounting—it’s rhetoric shifting institutional devotion from bone-stūpas to Dharma-texts.',
    linkedConceptIds: ['cult-of-the-book', 'stupa-versus-pustaka'],
  },
  {
    name: 'Triadic Dialectical Syntax (A → ¬A → "Called A")',
    subfield: 'prajnaparamita-core',
    mechanics:
      'Every major metaphysical or ethical noun is posited, stripped of intrinsic svabhāva via negation, and immediately reinstated purely as nominal designation.',
    canonicalExamples: [
      'Vajracchedikā §13 ("What the Tathāgata taught as Prajñāpāramitā, that is not Prajñāpāramitā; therefore it is called Prajñāpāramitā")',
      'Vajracchedikā §14 (patience), §17 (Buddha-dharmas), §30 (world-systems)',
    ],
    recognitionCue: 'Three-clause sequence ending with "tena ucyate..." / "therefore it is called..."',
    teachingHook: 'Never stop at clause two—clause three protects ordinary speech and compassionate ethics.',
    linkedConceptIds: ['vajracchedika-triadic-negation', 'prajnaparamita-non-abiding'],
  },
  {
    name: 'Performative Self-Purging of Emptiness',
    subfield: 'prajnaparamita-core',
    mechanics:
      'To prevent emptiness from hardening into a new ontological idol, sūtras negate "emptiness" itself and compare clinging to emptiness to swallowing unexpelled purgative poison.',
    canonicalExamples: [
      'Kāśyapaparivarta §§63–65 (the medicine that stays in the belly)',
      'Aṣṭasāhasrikā Ch. 2 (even nirvāṇa is māyopama)',
    ],
    recognitionCue: 'Any sentence attacking "views of emptiness" as worse than self-views.',
    teachingHook: 'Emptiness is a broom, not a piece of furniture to keep in the living room.',
    linkedConceptIds: ['mayopama-all-dharmas', 'anupalambha-non-apprehension'],
  },
  {
    name: 'Non-Apprehension as Epistemic-Ethical Seal',
    subfield: 'prajnaparamita-core',
    mechanics:
      'Liberation and ethical purity alike are diagnosed negatively by what is *not* seized (anupalambha / animitta): no self, no mark, no attainment, no gift-pride.',
    canonicalExamples: [
      'Heart Sūtra "aprāptitvāt" (because nothing is attained)',
      'Vajracchedikā §4 giving without abiding in form, sound, or marks',
    ],
    recognitionCue: 'Negative prefixes (a-/an-): anupalambha, animitta, apratiṣṭhita, aprāpti.',
    teachingHook: 'In Prajñāpāramitā, perfection is measured by what grasping drops away, not by adding spiritual possessions.',
    linkedConceptIds: ['anupalambha-non-apprehension', 'tri-mandala-parisuddhi'],
  },
  {
    name: 'Asymmetric Synergy of Compassion and Wisdom',
    subfield: 'bodhicitta-paramitas',
    mechanics:
      'Compassion motivates entering conditioned worlds without falling into egoistic bias, while wisdom prevents saṃsāric entrapment without retreating into sterile quietism—producing non-abiding engagement.',
    canonicalExamples: [
      'Vajracchedikā §3 (save all beings / no being exists)',
      'Aṣṭasāhasrikā ("five pāramitās blind without prajñā")',
    ],
    recognitionCue: 'Paired opposites held simultaneously without weakening either side.',
    teachingHook: 'Two wings of one bird: wisdom alone risks detachment; compassion alone risks burnout.',
    linkedConceptIds: ['bodhicitta-dual-structure', 'apratisthita-nirvana', 'six-paramitas-architecture'],
  },
  {
    name: 'Qualitative Threshold Shifts Across the Path',
    subfield: 'bodhicitta-paramitas',
    mechanics:
      'Bodhisattva development is punctuated by irreversible qualitative leaps—entering noble insight at 1st bhūmi, non-duality of dependent origination at 6th, and effortless spontaneity at 8th.',
    canonicalExamples: [
      'Daśabhūmika transition from effortful (sābhoga) 7th bhūmi to effortless (anābhoga) 8th bhūmi Acalā',
      'Aṣṭasāhasrikā Ch. 17 signs of an irreversible (avaivartika) Bodhisattva',
    ],
    recognitionCue: 'Transitions marked by *anutpattika-dharma-kṣānti* or *avaivartika*.',
    teachingHook: 'Progress isn’t merely quantitative mileage—the *mode* of agency transforms from strenuous effort to spontaneous responsiveness.',
    linkedConceptIds: ['ten-bhumis-ascent', 'ksanti-beyond-ego'],
  },
  {
    name: 'Parabolic Hermeneutics & Retrospective Reframing',
    subfield: 'lotus-ekayana-upaya',
    mechanics:
      'Instead of polemically erasing earlier Buddhist scriptures, the Lotus Sūtra tells vivid family/medical parables that retrospectively reframe prior teachings as urgent rescue stages inside one continuous story.',
    canonicalExamples: [
      'Burning House (Ch. 3), Prodigal Son (Ch. 4), Medicinal Herbs (Ch. 5), Conjured City (Ch. 7), Physician (Ch. 16)',
    ],
    recognitionCue: 'A wise father, guide, or doctor withholding full disclosure until the ward matures.',
    teachingHook: 'Parables manage canon conflict without calling past teachers frauds.',
    linkedConceptIds: ['ekayana-upaya', 'parable-of-burning-house', 'conjured-city-sramana-rest'],
  },
  {
    name: 'Universal Inclusion via Formal Prophecy (Vyākaraṇa)',
    subfield: 'lotus-ekayana-upaya',
    mechanics:
      'Abstract universalism is made concrete and legally binding in narrative time by issuing explicit Buddhahood prophecies to traditionally excluded or "completed" figures.',
    canonicalExamples: [
      'Śāriputra, Mahākāśyapa, Ānanda, nuns, Devadatta, Nāga Princess in Lotus Chs. 6–12',
    ],
    recognitionCue: 'Detailed future Buddha-name, Buddha-land name, and kalpa lifespan bestowed individually.',
    teachingHook: 'Vyākaraṇa turns "everyone has potential" into guaranteed narrative fulfillment.',
    linkedConceptIds: ['universal-vyakarana-prophecy', 'triyana-provisionality'],
  },
  {
    name: 'Performative Escalation Ending in Silence',
    subfield: 'vimalakirti-advaya',
    mechanics:
      'A philosophical dialogue systematically enumerates dozens of clever verbal solutions, exposes the structural limitation of language itself, and then terminates in enacted silence.',
    canonicalExamples: [
      'Vimalakīrtinirdeśa Ch. 8/9 (31 Bodhisattvas → Mañjuśrī → Vimalakīrti’s silence)',
    ],
    recognitionCue: 'Serial answers climbing toward a meta-critique of speech followed by *tūṣṇīṃbhāva*.',
    teachingHook: 'Directly ancestral to later Chan gong’an/kōan dialogues.',
    linkedConceptIds: ['vimalakirti-thunderous-silence', 'acintya-vimoksa-inconceivable'],
  },
  {
    name: 'Mirror-Hologram Cosmology (Part Equals Whole)',
    subfield: 'avatamsaka-interpenetration',
    mechanics:
      'Conventional spatial containers (dust motes, mustard seeds, single pores, single jewels) are shown mirroring and holding vast cosmic assemblies without shrinking the cosmos or bursting the container.',
    canonicalExamples: [
      'Maitreya’s Vairocana Tower nested towers inside every jewel (Gaṇḍavyūha)',
      'Indra’s Net infinite reflection across nodes (Avataṃsaka)',
    ],
    recognitionCue: 'Nested scale-inversions paired with "without crowding or mutual obstruction."',
    teachingHook: 'Holographic containment visually dramatizes lack of svabhāva-boundaries.',
    linkedConceptIds: ['dharmadhatu-interpenetration', 'indras-net-infinite-reflection', 'maitreya-vairocana-kuta-tower'],
  },
  {
    name: 'Spiral Return to Concrete Praxis',
    subfield: 'avatamsaka-interpenetration',
    mechanics:
      'Peak visionary or meditative ecstasy is deliberately punctuated and redirected downward into humble, ongoing ethical vows and ordinary social service.',
    canonicalExamples: [
      'Maitreya snapping fingers to end the Tower vision and sending Sudhana to Samantabhadra’s Ten Vows',
      'Vimalakīrti resuming teaching and dining after thunderous silence',
    ],
    recognitionCue: 'A sublime climax followed by an anti-escapist return to practice.',
    teachingHook: 'Mahāyāna distrusts staying locked inside cosmic fireworks; insight returns to vows.',
    linkedConceptIds: ['maitreya-vairocana-kuta-tower', 'gandavyuha-sudhana-pilgrimage'],
  },
  {
    name: 'Karmic-Vow Engineering of Sacred Environments',
    subfield: 'pure-land-trikaya',
    mechanics:
      'Pure Buddha-fields are neither uncreated eternal heavens nor arbitrary miracles; they are karmically engineered soteriological environments ripened out of explicit, detailed Bodhisattva vows.',
    canonicalExamples: [
      'Dharmākara’s 48 vows producing Sukhāvatī (Larger Sukhāvatīvyūha)',
      'Akṣobhya’s vow of never harboring anger shaping Abhirati (Akṣobhyavyūha)',
    ],
    recognitionCue: 'Long list of conditional vows ("May I not attain supreme awakening unless my field has feature X...").',
    teachingHook: 'Every miracle in Sukhāvatī tracks back to a specific vow grounded in Buddhist causality.',
    linkedConceptIds: ['sukhavati-dharmakara-vows', 'buddhaksetra-purification-mind'],
  },
  {
    name: 'Epistemic Stratification of Buddhahood (Trikāya)',
    subfield: 'pure-land-trikaya',
    mechanics:
      'Apparent contradictions in how a Buddha appears (formless truth vs. radiant cosmic deity vs. mortal ascetic) are resolved by indexing appearance to the epistemic-karmic level of the observer.',
    canonicalExamples: [
      'Suvarṇaprabhāsottama Ch. 3 distinguishing Dharmakāya, Saṃbhogakāya, and Nirmāṇakāya',
      'Lotus Ch. 16 explaining Śākyamuni’s historical parinirvāṇa as upāya',
    ],
    recognitionCue: 'Different audiences perceiving radically different forms of the same awakened reality.',
    teachingHook: 'Same principle as Vimalakīrti Ch. 1: what you see reflects your own karmic lens.',
    linkedConceptIds: ['trikaya-dharmakaya-axis', 'sambhogakaya-celestial-assembly', 'nirmanakaya-skillful-manifestation'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Early Nikāyas',
    bridgeConcept: 'Rūpakāya / Dhammakāya & Non-Self Antecedents',
    structuralParallel:
      'Early Mahāyāna builds directly on Nikāya themes—SN 22.87 ("he who sees Dhamma sees me"), Subhūti’s araṇavihāra, and the Three Doors to Liberation—expanding them cosmically.',
    keyContrast:
      'Nikāyas focus on dismantling self-clinging toward personal arhatship; early Mahāyāna universalizes emptiness to all dharmas and replaces personal cessation with multi-aeon Buddhahood.',
    teachingBridge:
      'Show students that Mahāyāna didn’t import emptiness from nowhere—it pressed early Nikāya anattā and dependent origination all the way down.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Councils, Transmission & Canonization',
    bridgeConcept: 'Oral Chain-of-Custody vs. Vaipulya & Book-Cult',
    structuralParallel:
      'Both eras grapple with authenticating Buddhavacana amid textual proliferation and regional dispersion across India and Central Asia.',
    keyContrast:
      'Nikāya councils anchored authenticity in oral recitation lineages back to Ānanda/Upāli; early Mahāyāna elevated written manuscripts, internal Dharma-coherence, and visionary samādhi.',
    teachingBridge:
      'Compare the Pāli Mahāpadeśa test with the Pratyutpanna Samādhi’s visionary transmission and Schopen’s cult of the book.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Early Sectarianism & Abhidharma Origins',
    bridgeConcept: 'Mahāsāṃghika / Lokottaravāda Buddhology & Bhūmi Seeds',
    structuralParallel:
      'Early Mahāyāna inherited supramundane (lokottara) buddhology and proto-bhūmi schemes incubated inside Mahāsāṃghika–Lokottaravāda texts like the Mahāvastu.',
    keyContrast:
      'Early sectarians remained defined by Vinaya nikāya splits; Mahāyāna remained a trans-nikāya vocation coexisting inside Sarvāstivāda, Dharmaguptaka, and Mahāsāṃghika monasteries.',
    teachingBridge:
      'Mahāsāṃghika transcendent buddhology wasn’t "Mahāyāna yet," but it built the runway for Lotus Ch. 16 and Trikāya.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Praxis & Path Architecture',
    bridgeConcept: 'Four Noble Truths & Samādhi Reconfigured as Pāramitās',
    structuralParallel:
      'Both traditions integrate ethical discipline (śīla), concentration (samādhi/dhyāna), and liberating wisdom (prajñā) alongside buddhānusmṛti meditation.',
    keyContrast:
      'Early praxis aims at uprooting craving to end saṃsāric rebirth (nirupadhiśeṣa-nirvāṇa); Bodhisattvayāna directs praxis toward apratiṣṭhita-nirvāṇa and sarvākārajñatā.',
    teachingBridge:
      'Map the three trainings (śīla–samādhi–prajñā) directly onto the six pāramitās (dāna–śīla–kṣānti–vīrya–dhyāna–prajñā).',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra & Vijñaptimātra',
    bridgeConcept: 'Daśabhūmika "Cittamātra" & Pratyutpanna Dream-Mind',
    structuralParallel:
      'Both the 6th bhūmi of the Daśabhūmika ("triple world is cittamātra") and Pratyutpanna Samādhi ("all Buddhas seen are mind-made") provided scriptural seeds for Yogācāra idealism.',
    keyContrast:
      'Early Mahāyāna sūtras lacked Yogācāra’s technical architecture of ālayavijñāna, trisvabhāva, and fixed pañcagotra (which later clashed with Lotus Ekayāna).',
    teachingBridge:
      'Notice how Yogācāra’s Sandhinirmocana Sūtra actually *reverses* Lotus Ekayāna by putting Prajñāpāramitā in the Second Turning and Yogācāra in the Third!',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Buddha-Nature',
    bridgeConcept: 'Luminous Mind (Aṣṭa), Ekayāna (Lotus) & Kleśas as Gotra (Vimalakīrti)',
    structuralParallel:
      'Aṣṭasāhasrikā’s "naturally luminous mind," Lotus Sūtra’s universal vyākaraṇa, and Vimalakīrti’s tathāgatagotra laid the direct foundation for Buddha-nature doctrine.',
    keyContrast:
      'Early Mahāyāna frames potential through emptiness, prophecy, and vow without yet theorizing an innate covered matrix (garbha) inside every sentient being.',
    teachingBridge:
      'Trace the three precursors: Aṣṭa (luminous mind) + Lotus (everyone will be Buddha) + Vimalakīrti (defilements as Buddha-seed) → Tathāgatagarbha Sūtra.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan & Zen Philosophy',
    bridgeConcept: 'Vajracchedikā Non-Abiding Mind & Vimalakīrti’s Silence',
    structuralParallel:
      'East Asian Chan adopted the Diamond Sūtra’s "generate an unanchored mind" (§10), the Heart Sūtra’s form-emptiness identity, and Vimalakīrti’s thunderous silence as its philosophical core.',
    keyContrast:
      'Indian sūtras embed these insights inside cosmic multi-kalpa Bodhisattva narratives; Chan compresses them into sudden direct encounter ("mind-to-mind transmission").',
    teachingBridge:
      'Recall the Platform Sūtra legend: Huineng awakens upon hearing a line from the Diamond Sūtra—Suite 09’s DNA runs right through Chan.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism & Ecophilosophy',
    bridgeConcept: 'Indra’s Net, Non-Abiding Action & Bodhisattva Solidarity',
    structuralParallel:
      'Modern Engaged Buddhism (Thich Nhat Hanh’s "Interbeing," Joanna Macy, Gary Snyder) draws explicitly on the Heart Sūtra, Avataṃsaka’s Indra’s Net, and Vimalakīrti’s "sick because beings are sick."',
    keyContrast:
      'Ancient sūtras frame cosmic interdependence soteriologically toward Buddhahood across kalpas, whereas modern thinkers translate Indra’s Net into ecological and social-justice ethics.',
    teachingBridge:
      'Show how Thich Nhat Hanh’s "Interbeing" is a modern English rendering of Avataṃsaka interpenetration + Heart Sūtra emptiness.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-lay-vimalakirti-norm',
    trapName: 'Mistaking Vimalakīrti for the Sociological Norm of Early Mahāyāna',
    subfield: 'origins-historiography',
    severity: 'Subtle',
    confusedPair: 'Vimalakīrti’s literary householder ideal vs. historical sociology of early Mahāyāna authors and donors',
    whySmartLearnersFallForIt:
      'Vimalakīrti is one of the most memorable characters in all Buddhist literature, making it tempting to assume early Mahāyāna was overwhelmingly lay-run.',
    exactDistinction:
      'Vimalakīrti is a sophisticated monastic-authored literary device humbling Śrāvaka literalism; actual early Mahāyāna sociology (Ugraparipṛcchā, Schopen’s Śākyabhikṣu inscriptions) was overwhelmingly monastic and often fiercely ascetic.',
    primarySourceDisproof:
      'Ugraparipṛcchā Sūtra (stating householders cannot reach supreme perfection without going forth into forest solitude); Gupta inscriptions overwhelmingly naming monks and nuns.',
    quickDiagnosticTest: 'Who authored and preserved Vimalakīrti? Monastic communities—as internal critique, not a lay revolt.',
    argueToExposeIt:
      'Compare Vimalakīrti with the Ugraparipṛcchā side by side: same movement, very different rhetorical strategies.',
  },
  {
    id: 'dist-hirakawa-stupa-collapse',
    trapName: 'Accepting Hirakawa’s Stūpa-Guild Origin Theory Uncritically',
    subfield: 'origins-historiography',
    severity: 'Subtle',
    confusedPair: 'Hirakawa’s hypothesis (Mahāyāna born from lay stūpa shrines outside vihāras) vs. current consensus (monks venerated stūpas AND wrote Mahāyāna book-cult texts)',
    whySmartLearnersFallForIt:
      'Hirakawa’s thesis was standard in mid-20th-century textbooks and sounds sociologically neat.',
    exactDistinction:
      'Archaeology shows Nikāya monks heavily participated in stūpa cults, while early Mahāyāna sūtras (Aṣṭasāhasrikā) actually *rank written books above stūpas*—the reverse of Hirakawa’s prediction.',
    primarySourceDisproof:
      'Aṣṭasāhasrikā Ch. 3–5; Gregory Schopen (1975, 1979); Paul Harrison (1995).',
    quickDiagnosticTest: 'Do early Prajñāpāramitā sūtras champion stūpa worship *over* books, or books *over* stūpas? Books over stūpas!',
    argueToExposeIt:
      'Show that Hirakawa’s binary ("monks = vihāra, laity = stūpa") fails both epigraphically and textually.',
  },
  {
    id: 'dist-theravada-anachronism',
    trapName: 'Projecting Modern "Theravāda vs. Mahāyāna" Back to 1st-Century India',
    subfield: 'origins-historiography',
    severity: 'Classic',
    confusedPair: 'Early Indian Śrāvaka Nikāyas (Sarvāstivāda, Mahāsāṃghika, etc.) vs. modern Sri Lankan/Southeast Asian Theravāda',
    whySmartLearnersFallForIt:
      'World-religions charts present Buddhism as "Theravāda vs. Mahāyāna" from Day One.',
    exactDistinction:
      'Early Indian Mahāyānists argued primarily with Sarvāstivāda–Vaibhāṣika and Northern Nikāya monks inside shared Indian monasteries—and called the rival ideal Śrāvakayāna or "Hīnayāna," not Theravāda.',
    primarySourceDisproof:
      'Lokakṣema’s Gandhāran/Northern context; Heart Sūtra’s polemic against Sarvāstivāda *prāpti* and 75-dharma realism.',
    quickDiagnosticTest: 'Which Indian Abhidharma school’s 75-dharma svabhāva-realism did Prajñāpāramitā mainly target? Sarvāstivāda, not Sri Lankan Theravāda.',
    argueToExposeIt:
      'Remind learners that "Hīnayāna" was an internal polemical term used by Mahāyānists against Śrāvakayāna goals, never an accurate synonym for Theravāda.',
  },
  {
    id: 'dist-two-world-sunyata',
    trapName: 'Two-World Platonizing of "Form Is Emptiness"',
    subfield: 'prajnaparamita-core',
    severity: 'Lethal',
    confusedPair: 'Śūnyatā as non-dual dependent nature *of* form vs. Śūnyatā as a pure hidden substratum behind illusory appearances',
    whySmartLearnersFallForIt:
      'Western metaphysics reflexively separates "mere appearances" (form) from "true underlying reality" (emptiness).',
    exactDistinction:
      'If emptiness sat *behind* form as a hidden true reality, emptiness would not be form ("śūnyataiva rūpam") and would itself possess svabhāva! Emptiness is purely form’s own lack of independent essence.',
    primarySourceDisproof:
      'Prajñāpāramitāhṛdaya Sūtra ("rūpān na pṛthak śūnyatā, śūnyatāyā na pṛthag rūpam").',
    quickDiagnosticTest: 'Ask: "Can emptiness exist independently if all forms disappear?" Answer: No—that’s why emptiness is itself empty.',
    argueToExposeIt:
      'Read all four lines of the Heart Sūtra formula aloud—the second pair ("not other than") explicitly blocks two-world separation.',
  },
  {
    id: 'dist-diamond-logical-chaos',
    trapName: 'Reading Vajracchedikā’s "X is not X" as Irrational Contradiction',
    subfield: 'prajnaparamita-core',
    severity: 'Classic',
    confusedPair: 'Anti-essentialist negation + conventional rescue vs. dialetheic violation of Non-Contradiction',
    whySmartLearnersFallForIt:
      'Stripped of Sanskrit/philosophical context, "A is not A, therefore it is A" looks like sheer paradox-mongering.',
    exactDistinction:
      'The negation denies *svabhāva* (A as self-existent substance), while the conclusion affirms *prajñapti* (A as valid conventional designation). Two different semantic levels mean zero contradiction.',
    primarySourceDisproof:
      'Vajracchedikā §§8, 13, 14, 17 ("tena ucyate..." = "therefore it is *called*...").',
    quickDiagnosticTest: 'Look at the final verb: does it say "therefore it *intrinsically is* A," or "therefore it is *called* (ucyate) A"? Called!',
    argueToExposeIt:
      'Point directly to the word *ucyate* ("is named/called")—semantic convention, not essential identity.',
  },
  {
    id: 'dist-aprapti-failure',
    trapName: 'Misreading Heart Sūtra "No Attainment" (Aprāpti) as "No Enlightenment"',
    subfield: 'prajnaparamita-core',
    severity: 'Lethal',
    confusedPair: 'Negating Vaibhāṣika reified *prāpti*-possession vs. denying that Bodhisattvas attain awakening',
    whySmartLearnersFallForIt:
      'The English phrase "no attainment" sounds like spiritual pessimism or effortless "you’re already enlightened so don’t practice."',
    exactDistinction:
      'Immediately after saying "no wisdom, and no attainment, because nothing is attained (*aprāptitvāt*)," the Heart Sūtra states the Bodhisattva has no mental obstruction and *attains unsurpassed complete awakening (anuttarāṃ samyaksaṃbodhim abhisaṃbuddhaḥ)*.',
    primarySourceDisproof:
      'Prajñāpāramitāhṛdaya Sūtra (the very next sentence following *aprāptitvāt*).',
    quickDiagnosticTest: 'Read three lines further down in the Heart Sūtra: do all Buddhas rely on Prajñāpāramitā to attain awakening? Yes!',
    argueToExposeIt:
      'Show how *aprāptitvāt* targets the Sarvāstivāda *viprayukta-saṃskāra* dharma called *prāpti* ("possession").',
  },
  {
    id: 'dist-heart-sutra-oldest',
    trapName: 'Assuming the Short Heart Sūtra Is the Oldest Prajñāpāramitā Text',
    subfield: 'prajnaparamita-core',
    severity: 'Subtle',
    confusedPair: 'Short liturgical distillation (Hṛdaya) vs. earliest foundational strata (Ratnaguṇasaṃcayagāthā & Aṣṭasāhasrikā)',
    whySmartLearnersFallForIt:
      'Form-critical intuition often assumes short texts came first and expanded into long ones.',
    exactDistinction:
      'In Prajñāpāramitā textual history, the Aṣṭasāhasrikā (8,000 lines) and Ratnaguṇasaṃcayagāthā came *first* (c. 1st c. BCE–1st c. CE), expanded into 25,000/100,000 lines, and only centuries later were distilled into the 1-page Heart and Diamond summaries.',
    primarySourceDisproof:
      'Lokakṣema translated Aṣṭasāhasrikā in 179 CE; Heart Sūtra shares verbatim wording with Kumārajīva’s 5th-c. Pañcaviṃśatisāhasrikā.',
    quickDiagnosticTest: 'Which Prajñāpāramitā text did Lokakṣema translate in 179 CE? The Aṣṭasāhasrikā, NOT the Heart Sūtra.',
    argueToExposeIt:
      'Explain the genre word *hṛdaya* ("heart/essence/summary")—you can only distill an essence *after* the huge texts already exist.',
  },
  {
    id: 'dist-bodhisattva-delayed-martyr',
    trapName: 'Caricaturing Apratiṣṭhita-Nirvāṇa as "Postponing Enlightenment Forever"',
    subfield: 'bodhicitta-paramitas',
    severity: 'Classic',
    confusedPair: 'Becoming a fully awakened Buddha active in the world (apratiṣṭhita-nirvāṇa) vs. staying unawakened at the threshold like a stalled gatekeeper',
    whySmartLearnersFallForIt:
      'Popular summaries frequently claim "Bodhisattvas refuse to enter nirvāṇa until every last blade of grass is saved."',
    exactDistinction:
      'You cannot effectively liberate all beings without attaining full Buddhahood first! A Bodhisattva attains complete awakening (*anuttarā samyaksaṃbodhi*) precisely so their non-abiding activity can manifest endlessly without retreating into private extinction.',
    primarySourceDisproof:
      'Aṣṭasāhasrikā; Daśabhūmika (10th bhūmi culminates in Buddhahood, not stalled refusal); Śāntideva/Indian Mahāyāna consensus.',
    quickDiagnosticTest: 'Does a doctor refuse medical school graduation to help patients, or graduate *in order* to treat patients fully?',
    argueToExposeIt:
      'Distinguish "refusing *Śrāvaka private extinction*" (true!) from "refusing *Buddhahood*" (false—attaining Buddhahood is the very vow of *bodhicitta*!).',
  },
  {
    id: 'dist-ten-paramitas-theravada',
    trapName: 'Conflating Mahāyāna Ten Pāramitās with Theravāda Ten Pāramīs',
    subfield: 'bodhicitta-paramitas',
    severity: 'Subtle',
    confusedPair: 'Daśabhūmika’s 10 Pāramitās (6 + upāya, praṇidhāna, bala, jñāna) vs. Theravāda Jātaka/Cariyāpiṭaka’s 10 Pāramīs',
    whySmartLearnersFallForIt:
      'Both lists contain ten items and share dāna, śīla, kṣānti, vīrya, and prajñā.',
    exactDistinction:
      'Theravāda’s 10 pāramīs list dāna, sīla, nekkhamma (renunciation), paññā, viriya, khanti, sacca (truthfulness), adhiṭṭhāna (determination), mettā, and upekkhā—omitting dhyāna as a separate item and lacking upāya/praṇidhāna/bala/jñāna matched to the 10 bhūmis.',
    primarySourceDisproof:
      'Daśabhūmika Sūtra (bhūmis 1–10) vs. Pāli Buddhavaṃsa / Cariyāpiṭaka.',
    quickDiagnosticTest: 'Does the Pāli 10-pāramī list include *upāya-kauśalya* as #7? No—that’s distinctively Mahāyāna Daśabhūmika.',
    argueToExposeIt:
      'Place both ten-item lists side by side to show where they overlap (dāna, śīla, kṣānti, vīrya, prajñā) and where they diverge.',
  },
  {
    id: 'dist-klesa-indulgence',
    trapName: 'Antinomian Misreading of "Kleśas as Tathāgatagotra"',
    subfield: 'bodhicitta-paramitas',
    severity: 'Lethal',
    confusedPair: 'Saṃsāric affliction as raw soil out of which compassion grows (Vimalakīrti Ch. 8) vs. endorsing greed, hatred, and precept-breaking',
    whySmartLearnersFallForIt:
      'When Vimalakīrti calls the 62 wrong views and kleśas the "family of the Tathāgata," it sounds like celebrating delusion.',
    exactDistinction:
      'The lotus needs pond mud to grow, *not* because mud smells like lotus petals, but because seeds cannot sprout on sterile high granite (quietistic extinction). Kleśas must still be understood, transformed by wisdom, and purified.',
    primarySourceDisproof:
      'Vimalakīrtinirdeśa Ch. 8 (explicitly using the lotus-in-mud simile alongside rigorous śīla throughout Ch. 2–4).',
    quickDiagnosticTest: 'Does Vimalakīrti praise acting out hatred and greed, or using engagement in defiled worlds to cultivate compassion?',
    argueToExposeIt:
      'Ask: "If you eat pond mud instead of planting a lotus seed, do you get a lotus?"',
  },
  {
    id: 'dist-ekayana-universalist-erasure',
    trapName: 'Assuming All Mahāyāna Sūtras Agreed with Lotus Ekayāna',
    subfield: 'lotus-ekayana-upaya',
    severity: 'Lethal',
    confusedPair: 'Lotus Sūtra’s definitive Ekayāna (universal Buddhahood) vs. later Yogācāra Triyāna/Pañcagotra theory (fixed capacities)',
    whySmartLearnersFallForIt:
      'Ekayāna became so dominant in East Asia (Tiantai, Chan, Pure Land) that students assume *every* Mahāyāna school endorsed it.',
    exactDistinction:
      'In India and later in Xuanzang’s Faxiang Yogācāra, texts like the *Sandhinirmocana Sūtra* and *Mahāyānasūtrālaṃkāra* argued the exact opposite: that *Ekayāna* was provisional upāya, while the three vehicles reflect real differences in spiritual lineage (*gotra*).',
    primarySourceDisproof:
      'Saddharmapuṇḍarīka Ch. 2 vs. Sandhinirmocana Sūtra Ch. 7 (Three Turnings of the Wheel).',
    quickDiagnosticTest: 'Did Xuanzang’s Faxiang school agree with Zhiyi’s Tiantai school that *everyone* becomes a Buddha? No!',
    argueToExposeIt:
      'Showing how Lotus and Sandhinirmocana reverse each other’s *nītārtha/neyārtha* labels prevents flattening Indian Mahāyāna.',
  },
  {
    id: 'dist-lotus-historical-nihilism',
    trapName: 'Reading Lotus Ch. 16 as Denying Historical Śākyamuni',
    subfield: 'lotus-ekayana-upaya',
    severity: 'Subtle',
    confusedPair: 'Historical life at Kapilavastu/Bodh Gayā as *upāya manifestation* vs. claiming Siddhārtha Gautama never existed',
    whySmartLearnersFallForIt:
      'Hearing "I did not truly attain awakening for the first time at Gayā" sounds like modern mythicism.',
    exactDistinction:
      'Chapter 16 affirms Śākyamuni genuinely manifested birth, awakening, preaching, and parinirvāṇa in Jambudvīpa—but reframes that historical career as a pedagogical *appearance* projected by an inconceivably ancient awakened reality.',
    primarySourceDisproof:
      'Saddharmapuṇḍarīka Ch. 16 ("constantly dwelling on Vulture Peak... I show parinirvāṇa as skillful means").',
    quickDiagnosticTest: 'In the Physician parable, did the doctor actually leave medicine and visit his children? Yes—only his *death* was a pedagogical device.',
    argueToExposeIt:
      'Distinguish buddhological *upāya-manifestation* (meaningful pedagogical appearance) from modern historical skepticism.',
  },
  {
    id: 'dist-naga-princess-equal-body',
    trapName: 'Conflating Lotus Ch. 12 (Nāga Princess) with Vimalakīrti Ch. 7 (Goddess)',
    subfield: 'lotus-ekayana-upaya',
    severity: 'Subtle',
    confusedPair: 'Nāga Princess transforming into a male body to display Buddhahood vs. Vimalakīrti’s Goddess swapping bodies to abolish gender essentialism',
    whySmartLearnersFallForIt:
      'Both star female figures confounding Śāriputra’s skepticism about female Buddhahood.',
    exactDistinction:
      'In Lotus Ch. 12, the Nāga Princess *changes into a man* before sitting on the lotus throne in the southern world, partially accommodating traditional "male-body" expectations; in Vimalakīrti Ch. 7, the Goddess refuses permanent sex-change and proves *both* male and female marks are empty.',
    primarySourceDisproof:
      'Saddharmapuṇḍarīka Ch. 12 vs. Vimalakīrtinirdeśa Ch. 7.',
    quickDiagnosticTest: 'Who stays female at the end of the episode? The Goddess in Vimalakīrti—not the Nāga Princess in the Lotus!',
    argueToExposeIt:
      'Comparing those two Śāriputra dialogues side-by-side reveals a genuine philosophical escalation between the two sūtras.',
  },
  {
    id: 'dist-vimalakirti-anti-monastic',
    trapName: 'Turning Vimalakīrti Into an Anti-Vinaya Libertine',
    subfield: 'vimalakirti-advaya',
    severity: 'Classic',
    confusedPair: 'Non-clinging engagement in worldly venues (gambling halls, brothels) out of upāya vs. glorifying sensual indulgence',
    whySmartLearnersFallForIt:
      'Ch. 2 famously depicts Vimalakīrti visiting taverns, gambling houses, and brothels.',
    exactDistinction:
      'Chapter 2 explicitly specifies he enters those places *pure as a white lotus*, solely to preach Dharma, expose the dangers of greed and lust, and turn patrons toward awakening—while personally keeping strict inner celibacy and detachment.',
    primarySourceDisproof:
      'Vimalakīrtinirdeśa Ch. 2 (Upāyakauśalya: "entering brothels to demonstrate the perils of desire").',
    quickDiagnosticTest: 'Why does Vimalakīrti go to gambling dens? To gamble for profit, or to teach gamblers detachment? To teach detachment!',
    argueToExposeIt:
      'Read Ch. 2’s exact purpose clauses—every worldly venue corresponds to a specific liberating lesson.',
  },
  {
    id: 'dist-vimalakirti-silence-agnostic',
    trapName: 'Equating Vimalakīrti’s Silence with Agnostic Mysticism',
    subfield: 'vimalakirti-advaya',
    severity: 'Lethal',
    confusedPair: 'Dialectically framed silence enacting *prapañca*-cessation vs. "we just can’t know ultimate truth" or "words fail before God"',
    whySmartLearnersFallForIt:
      'Romantic readings treat any famous silence in religion as identical awe before the Mystery.',
    exactDistinction:
      'Agnostic silence pleads ignorance; theistic silence bows before an eternal Creator/Absolute. Vimalakīrti’s silence is *earned* after 31 relational deconstructions and Mañjuśrī’s linguistic diagnosis—enacting the emptiness of both speech and substantial reality.',
    primarySourceDisproof:
      'Vimalakīrtinirdeśa Ch. 8/9 (31 definitions + Mañjuśrī’s meta-commentary + Vimalakīrti’s silence).',
    quickDiagnosticTest: 'Does Vimalakīrti say "nobody knows"? No—he demonstrates why propositional binary structure cannot capture non-duality.',
    argueToExposeIt:
      'Show why silence *before* Ch. 8 would mean nothing; its philosophical force depends entirely on the 31 preceding answers.',
  },
  {
    id: 'dist-indras-net-pantheism',
    trapName: 'Collapsing Indra’s Net into Monistic Pantheism',
    subfield: 'avatamsaka-interpenetration',
    severity: 'Lethal',
    confusedPair: 'Avataṃsaka relational interpenetration (each particular mirrors all without losing distinctiveness) vs. Spinozistic/pantheistic "One Cosmic God-Substance"',
    whySmartLearnersFallForIt:
      '"All in one, one in all" sounds identical to Western pantheism or Hindu *Sarvaṃ khalv idaṃ Brahma*.',
    exactDistinction:
      'Pantheism presupposes a single substantial Divine Essence whose modes are finite things. Indra’s Net has *no* central jewel-substance outside the web: each jewel is empty of svabhāva, constituted wholly by mutual reflection with distinct fellow jewels.',
    primarySourceDisproof:
      'Buddhāvataṃsaka Sūtra; Gaṇḍavyūha (preserving 53 distinct teachers and distinct nested towers inside mutual containment).',
    quickDiagnosticTest: 'If you remove every single jewel in Indra’s Net, is there a hidden "Net-Substance" left over? No!',
    argueToExposeIt:
      'Emphasize *mutual containment of particulars*—distinct shapes never melt into gray soup.',
  },
  {
    id: 'dist-cittamatra-solipsism',
    trapName: 'Reading Daśabhūmika "Cittamātra" as Ego-Solipsism',
    subfield: 'avatamsaka-interpenetration',
    severity: 'Lethal',
    confusedPair: 'Mental conditioning driving the 12 nidānas without Ātman/Īśvara vs. "nothing exists outside my private ego"',
    whySmartLearnersFallForIt:
      'English "mind-only" immediately triggers Berkeleyan or solipsistic associations.',
    exactDistinction:
      'In Daśabhūmika’s 6th bhūmi, *cittamātra* appears inside a contemplation of the 12 links of dependent origination to refute a Creator-God or substantial Soul—and within an Avataṃsaka framework of boundless interpenetrating Dharmadhātu.',
    primarySourceDisproof:
      'Daśabhūmika Sūtra (6th Bhūmi, analyzing ignorance → formations → consciousness → nāmarūpa across one mind-stream).',
    quickDiagnosticTest: 'What problem is the 6th-bhūmi sage analyzing right when speaking the "cittamātra" sentence? The 12 nidānas of dependent origination!',
    argueToExposeIt:
      'Always read the sentence immediately before and after *cittamātram idaṃ traidhātukam* in the 6th bhūmi.',
  },
  {
    id: 'dist-pureland-grace-anti-karma',
    trapName: 'Viewing Amitābha’s Vows as Abolishing Karma Like Protestant Sola Gratia',
    subfield: 'pure-land-trikaya',
    severity: 'Subtle',
    confusedPair: 'Bodhisattva merit-dedication acting as an assisting condition (parināmanā) inside karma vs. forensic divine grace waiving moral law',
    whySmartLearnersFallForIt:
      'Later Japanese Shinran drew explicit analogies noted by Western Protestant missionaries ("Other Power" vs. "Self Power").',
    exactDistinction:
      'In the Indian Sukhāvatīvyūha sūtras, Amitābha does not arbitrarily pardon sins by divine decree; Dharmākara earned immeasurable karmic merit over aeons and shares it as a supportive causal condition (*pratyaya*) with sincere aspirants—excluding five heinous *ānantarya* crimes in the Sanskrit/T360 baseline.',
    primarySourceDisproof:
      'Larger Sukhāvatīvyūha Sūtra (T360 Vow 18 explicitly mentions excluding five heinous offenses and Dharma-slander; emphasis on wholesome roots).',
    quickDiagnosticTest: 'How did Amitābha acquire the power to create Sukhāvatī? Omnipotent fiat, or aeons of Bodhisattva merit-cultivation? Aeons of merit!',
    argueToExposeIt:
      'Even "Other Power" (tariki) in Pure Land is *bodhisattva causal merit* shared horizontally, not transcendent divine decree from outside dependent origination.',
  },
  {
    id: 'dist-dharmakaya-creator-person',
    trapName: 'Personifying Dharmakāya Into a Cosmic Creator Deity',
    subfield: 'pure-land-trikaya',
    severity: 'Lethal',
    confusedPair: 'Dharmakāya (unconditioned suchness/emptiness of dharmas) vs. cosmic anthropomorphic God emitting avatars',
    whySmartLearnersFallForIt:
      'In Vajracchedikā, Lotus, and Trikāya diagrams, Dharmakāya sits at the top above Saṃbhogakāya and Nirmāṇakāya—resembling Hindu Nirguṇa → Saguṇa → Avatāra.',
    exactDistinction:
      'In early Mahāyāna and Trikāya doctrine, Dharmakāya is neither an eternal personal conscious agent nor a world-creator; it is *dharmatā* (the true, empty, non-arising nature of reality realized by all Buddhas).',
    primarySourceDisproof:
      'Vajracchedikā §26 ("dharmato buddhā draṣṭavyāḥ"); Suvarṇaprabhāsottama Ch. 3.',
    quickDiagnosticTest: 'Did Dharmakāya design and manufacture the physical universe out of nothing? Never in Mahāyāna sūtras.',
    argueToExposeIt:
      'Keep *dharmatā* (way things are: empty/suchness) distinct from *Īśvara* (intentional creator deity).',
  },
];
