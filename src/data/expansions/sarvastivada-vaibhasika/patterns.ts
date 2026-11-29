import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Dual-Condition Intentionality Anchor',
    subfield: 'sarvam-asti',
    mechanics:
      'Whenever faced with memory, anticipation, or negation, Vaibhāṣikas invoke the canonical formula dvayaṃ pratītya vijñānasyotpādaḥ ("consciousness arises dependent on two") to insist every cognition requires a real existent ālambana rather than an empty representation.',
    canonicalExamples: [
      'Past fire in recollection (Vijñānakāya ch. 1)',
      'Future karmic fruition (AKBh V.25)',
      'Nāma-kāya referent for "thirteenth āyatana" (Nyāyānusāra ch. 50)',
    ],
    recognitionCue: 'Any argument ruling out nirālambanā buddhi (objectless thought).',
    teachingHook: 'Compare this to Meinongian / direct-referentialist resistance to intentional non-existents.',
    linkedConceptIds: ['dual-object-vijnana-proof', 'samghabhadra-objectless-cognition'],
  },
  {
    name: 'Synchronous Mutual Grounding Without Temporal Lag',
    subfield: 'causation-epistemology',
    mechanics:
      'Rather than forcing all causal relations onto a diachronic t₁ → t₂ arrow, Vaibhāṣika solves structural cohesion (elements in matter, mental factors in mind, sense-contact in perception) via reciprocal simultaneity (sahabhū-hetu / anyonyaphala).',
    canonicalExamples: [
      'Four mahābhūtas mutually sustaining one saṃghāta-paramāṇu',
      'Citta and co-arising caittas sharing 5 equalities',
      'Dharma and its 4 primary + 4 secondary saṃskṛta-lakṣaṇas',
    ],
    recognitionCue: 'Look for the tripod of reeds analogy or the contrast with "two horns of a cow."',
    teachingHook: 'Ask whether synchronic grounding in contemporary analytic metaphysics faces the same circularity objections Sautrāntikas raised against sahabhū-hetu.',
    linkedConceptIds: ['sahabhu-hetu-simultaneous', 'samprayuktaka-hetu-concept'],
  },
  {
    name: 'Physicalist Offloading of Moral Memory',
    subfield: 'seventy-five-dharmas',
    mechanics:
      'Because consciousness admits only one active stream per moment and refuses to store latent defilements or vows inside incompatible mental moments, Vaibhāṣika offloads ethical persistence onto non-mental reals: avijñapti-rūpa (for physical/vocal vows) and prāpti (for personal ownership).',
    canonicalExamples: [
      'Prātimokṣa vow enduring during sleep (AKBh IV.4)',
      'Latent anuśayas clinging during kuśala citta via prāpti (AKBh II.36)',
    ],
    recognitionCue: 'Moral continuity surviving across sleep, distraction, or opposite mental states.',
    teachingHook: 'Contrast Vaibhāṣika’s "embodied vow-matter" (avijñapti) with Sautrāntika mental seeds and Yogācāra ālayavijñāna.',
    linkedConceptIds: ['avijnapti-rupa-karma', 'prapti-and-aprapti'],
  },
  {
    name: 'Analytical Pluralization of the Unconditioned',
    subfield: 'seventy-five-dharmas',
    mechanics:
      'Where other systems treat the unconditioned as an undifferentiated One, Vaibhāṣika pluralizes even Nirvāṇa—positing distinct pratisaṃkhyā-nirodhas for every severed defilement-bond alongside distinct apratisaṃkhyā-nirodhas for every blocked arising.',
    canonicalExamples: [
      'Plural pratisaṃkhyā-nirodhas matching severed saṃyojanas (AKBh I.6)',
      'Permanent blocking of missed sound-cognitions via apratisaṃkhyā-nirodha (AKBh I.6b)',
    ],
    recognitionCue: 'Watch for why Stream-Entry does not simultaneously bestow Arhatship.',
    teachingHook: 'Point out that Vaibhāṣika extends mereological/analytical pluralism all the way into the unconditioned.',
    linkedConceptIds: ['three-asamskrtas'],
  },
  {
    name: 'Distinguishing Attainment-Cause from Production-Cause',
    subfield: 'seventy-five-dharmas',
    mechanics:
      'To preserve the unconditioned status of Nirvāṇa while maintaining that the Noble Eightfold Path accomplishes liberation, Vaibhāṣika splits "generating a new conditioned effect" (utpatti-hetu) from "obtaining prāpti of an eternal disjunction" (prāpti-hetu / visaṃyoga-phala).',
    canonicalExamples: [
      'Darśana-mārga moments cutting defilement-prāpti and obtaining visaṃyoga-phala (AKBh II.55)',
    ],
    recognitionCue: 'Any paradox asking "How can an impermanent path create an unconditioned Nirvāṇa?"',
    teachingHook: 'Use the analogy of uncovering buried gold or unlocking handcuffs: the effort causes the unlocking (prāpti), not the unconditioned freedom itself.',
    linkedConceptIds: ['three-asamskrtas', 'darshana-marga-sixteen-moments'],
  },
  {
    name: 'Anti-Sāṃkhya Boundary Policing',
    subfield: 'four-masters-time',
    mechanics:
      'Throughout temporal and causal debates, Kaśmīra orthodoxy fiercely polices the boundary against Sāṃkhya satkāryavāda/pariṇāmavāda—rejecting Dharmatrāta’s modal alteration and insisting svabhāva never transforms into a different quality.',
    canonicalExamples: [
      'Rejection of Dharmatrāta’s bhāvānyathātva (AKBh V.25)',
      'Distinction between immutable svabhāva and fleeting kāritra',
    ],
    recognitionCue: 'Gold-into-ornaments or milk-into-curds analogies triggering immediate orthodox alarm.',
    teachingHook: 'Show how closely pan-temporal realism walks the razor’s edge next to Sāṃkhya eternalism.',
    linkedConceptIds: ['dharmatrata-bhavanyathatva', 'vasumitra-avasthanyathatva'],
  },
  {
    name: 'Non-Contact Atomic Clustering (Asparśana-Saṃghāta)',
    subfield: 'causation-epistemology',
    mechanics:
      'Caught between spatial collapse (if partless atoms touch completely) and hidden divisibility (if they touch in parts), Vaibhāṣika denies physical contact altogether—explaining solidity via non-touching seven-atom clusters bound by vāyu-dhātu.',
    canonicalExamples: [
      'Vasumitra’s denial of atomic contact (AKBh I.43)',
      'Minimal 8-dravya kāma-dhātu cluster (AKBh II.22)',
    ],
    recognitionCue: 'Any discussion of whether partless paramāṇus touch wholly, partially, or not at all.',
    teachingHook: 'Preview how Vasubandhu turns this exact 6-directional geometry into his famous Viṃśatikā refutation of external matter.',
    linkedConceptIds: ['paramanu-atomism', 'samghabhadra-samcaya-perception'],
  },
  {
    name: 'Semantic Realism Over Acoustic Tokenism',
    subfield: 'viprayukta-samskaras',
    mechanics:
      'Whenever transient physical vibrations (śabda) fail to coexist simultaneously long enough to compose a word or proposition, Vaibhāṣika posits timelessly structured (yet conditioned) semantic reals—vyañjana, nāma, and pada-kāyas.',
    canonicalExamples: [
      'Buddhavacana as nāma-pada-vyañjana-kāya in Kaśmīra orthodoxy (AKBh I.25–26, II.47)',
    ],
    recognitionCue: 'Disputes asking whether the Buddha’s teaching is physical speech-sound or disjoined semantic structure.',
    teachingHook: 'Contrast Kaśmīra linguistic realism with Gandhāran/Sautrāntika acoustic nominalism.',
    linkedConceptIds: ['linguistic-kayas-three', 'kasmira-vs-pascatya'],
  },
  {
    name: 'Asymmetrical Moral Transformation in Vipāka',
    subfield: 'causation-epistemology',
    mechanics:
      'Unlike homogeneous continuity (sabhāga-hetu), karmic maturation strictly crosses moral categories: morally potent deeds (akuśala / sāsrava kuśala) always ripen into morally neutral (avyākṛta) sentient endowments—never into new moral virtues or sins, nor into insentient environments.',
    canonicalExamples: [
      'Jīvitendriya and sensory organs as avyākṛta vipāka-phala (AKBh II.54b–57)',
      'External world (bhājanaloka) classified as adhipati-phala rather than vipāka-phala',
    ],
    recognitionCue: 'Distinguishing sentient bodily/sensory results from insentient environmental results.',
    teachingHook: 'Explain that if suffering itself were unwholesome (akuśala), pain would trap beings in an automatic sin-loop; making vipāka neutral preserves moral agency.',
    linkedConceptIds: ['vipaka-hetu-concept', 'sabhaga-hetu-concept'],
  },
  {
    name: 'Cross-Gap Causal Bridging via Past Reality',
    subfield: 'sarvam-asti',
    mechanics:
      'Rather than inventing a subconscious continuum (bhavaṅga or ālayavijñāna), Vaibhāṣika leverages the real existence of past dharmas under sarvam asti to bridge temporal gaps directly—such as restarting consciousness after days in nirodha-samāpatti.',
    canonicalExamples: [
      'Pre-absorption citta acting as samanantara-pratyaya across nirodha-samāpatti (AKBh II.44)',
    ],
    recognitionCue: 'Any gap where mind stops completely yet resumes coherently later.',
    teachingHook: 'Show how sarvam asti performs explanatory work for Vaibhāṣika that ālayavijñāna performs for Yogācāra.',
    linkedConceptIds: ['samanantara-pratyaya-concept', 'asamjnika-and-samapattis'],
  },
  {
    name: 'Anti-Reflexivity of Consciousness (No Svasaṃvedana)',
    subfield: 'causation-epistemology',
    mechanics:
      'Vaibhāṣika enforces strict subject-object asymmetry: no dharma can act on itself ("a sword cannot cut itself, a fingertip cannot touch itself"), forcing self-knowledge—even of the universal "all dharmas are non-self"—into a two-moment sequence.',
    canonicalExamples: [
      'Two-moment non-self contemplation (AKBh VII.18)',
      'Refutation of Mahāsāṃghika self-illuminating lamp analogy (Mahāvibhāṣā ch. 9)',
    ],
    recognitionCue: 'Look for knife/fingertip analogies or "Moment 1 knows others, Moment 2 knows Moment 1."',
    teachingHook: 'Contrast directly with Dignāga’s svasaṃvedana in Suite 13.',
    linkedConceptIds: ['no-self-cognition-svasamvedana-denial', 'buddha-omniscience-limits'],
  },
  {
    name: 'Regional Polemical Stratification (Kaśmīra vs. Gandhāra)',
    subfield: 'canon-vibhasa',
    mechanics:
      'Inside the Sarvāstivāda literature, Kaśmīra Vaibhāṣikas routinely defend stricter, maximalist ontological claims while Gandhāran Pāścātyas and Dārṣṭāntikas advocate parsimonious alternatives—many later adopted by Vasubandhu.',
    canonicalExamples: [
      'Buddhavacana as nāma-kāya (Kaśmīra) vs. vāc/śabda (Westerners)',
      'Dārṣṭāntika skepticism toward prāpti and avijñapti in Mahāvibhāṣā',
    ],
    recognitionCue: 'Notice labels like Kāśmīrāḥ, Pāścātyāḥ, Bāhyakāḥ, and Dārṣṭāntikāḥ in the Kośabhāṣya.',
    teachingHook: 'Teach students to map Abhidharma debates geographically (Kaśmīra Valley vs. Gandhāra/Bactria) as well as doctrinally.',
    linkedConceptIds: ['kasmira-vs-pascatya', 'darstantika-critics'],
  },
  {
    name: 'Two-Voice Reading of the Abhidharmakośabhāṣya',
    subfield: 'canon-vibhasa',
    mechanics:
      'Vasubandhu systematically states Kaśmīra Vaibhāṣika doctrine in mnemonic kārikās (often qualifying controversial claims with "kila" = "so they say"), then cross-examines and dismantles it from a Sautrāntika standpoint in the prose Bhāṣya.',
    canonicalExamples: [
      'AKBh I.42 ("cakṣuḥ paśyati" refuted as "chewing space")',
      'AKBh II.36–46 (prāpti and 4 lakṣaṇas dismantled in prose)',
      'AKBh V.25–27 (Vasumitra praised then dismantled via kāritra regress)',
    ],
    recognitionCue: 'The word "kila" ("allegedly") in a verse signals Vasubandhu is about to attack that Vaibhāṣika dogma in the commentary.',
    teachingHook: 'Give students the "kila detector" trick—it immediately unlocks Vasubandhu’s authorial voice.',
    linkedConceptIds: ['hrdaya-digest-lineage', 'samghabhadra-nyayanusara-project'],
  },
  {
    name: 'Neo-Vaibhāṣika Precision-Splitting (Saṃghabhadra’s Strategy)',
    subfield: 'samghabhadra-defense',
    mechanics:
      'Rather than retreating from Kaśmīra orthodoxy, Saṃghabhadra rescues contested Vaibhāṣika theses by splitting overly broad Mahāvibhāṣā concepts into two precise analytical functions (kāritra vs. sāmarthya; isolated atom vs. saṃcaya array).',
    canonicalExamples: [
      'Kāritra (present fruit-projection) vs. Sāmarthya (cross-temporal capacity) in Nyāyānusāra ch. 52',
      'Imperceptible single atom vs. perceptible cooperative saṃcaya in Nyāyānusāra ch. 4',
    ],
    recognitionCue: 'Whenever a classic Vaibhāṣika dilemma gets resolved by distinguishing two sub-modes of activity or aggregation.',
    teachingHook: 'Show how analytic philosophy of religion evolves through forced conceptual clarification under hostile cross-examination.',
    linkedConceptIds: ['samghabhadra-karitra-samarthya', 'samghabhadra-samcaya-perception'],
  },
  {
    name: 'Tu Quoque Parsimony Reversal (The Bīja Trap)',
    subfield: 'samghabhadra-defense',
    mechanics:
      'Against Sautrāntika accusations of ontological bloat (prāpti, avijñapti), Saṃghabhadra forces nominalists to explain how their own functional substitutes (bīja, anudhātu, santati-pariṇāma-viśeṣa) can exert real causal power without either contradicting present mental qualities or secretly reinventing viprayukta reals.',
    canonicalExamples: [
      'Nyāyānusāra ch. 12 & 18 critique of Vasubandhu’s bīja and Śrīlāta’s anudhātu',
    ],
    recognitionCue: 'Asking a nominalist: "Is your seed/disposition identical with the present mind, distinct, or unreal?"',
    teachingHook: 'Model how realist metaphysics fights back against Ockham’s razor by exposing "unpaid causal debts" in nominalism.',
    linkedConceptIds: ['samghabhadra-bija-critique'],
  },
  {
    name: 'Gradualist Truth Penetration (Anupūrvābhisamaya)',
    subfield: 'seventy-five-dharmas',
    mechanics:
      'Sarvāstivāda pairs its analytical pluralism with a strictly sequential sixteen-moment Path of Seeing (8 kṣāntis + 8 jñānas across the Four Noble Truths), rejecting single-flash instantaneous penetration (ekābhisamaya) and systematically aligning 98 anuśayas with exact abandonment moments.',
    canonicalExamples: [
      '15+1 moments of darśana-mārga (AKBh VI.25–30)',
      '98 anuśayas distributed across 3 realms and 5 abandonment paths (AKBh V.1–6)',
    ],
    recognitionCue: 'Any 16-moment (8 kṣānti + 8 jñāna) soteriological progression.',
    teachingHook: 'Contrast Sarvāstivāda gradual 16-moment abhisamaya with Theravāda single-truth-penetration debates in Suite 05/06.',
    linkedConceptIds: ['darshana-marga-sixteen-moments', 'klesa-ninety-eight-anusayas'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'From 75 Dharmas & Prāpti to 100 Dharmas & Ālayavijñāna',
    structuralParallel:
      'Yogācāra directly adopts the fivefold Pañcavastuka schema of Vasumitra/Vaibhāṣika while expanding it to 100 dharmas (including 24 viprayuktas) and inherits the exact structural challenges of continuity across nirodha-samāpatti and latent karmic seeds.',
    keyContrast:
      'Where Vaibhāṣika defends external paramāṇu realism, a single citta per moment, and prāpti/sarvam asti, Yogācāra collapses external atoms via Vasubandhu’s Viṃśatikā critique and replaces prāpti with ālayavijñāna.',
    teachingBridge:
      'Show how Saṃghabhadra’s trilemma against Sautrāntika bīja actually explains why Yogācāra needed a neutral eighth consciousness!',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Ālambana, Svalakṣaṇa & Svasaṃvedana Debates',
    structuralParallel:
      'Dignāga’s Ālambanaparīkṣā and Pramāṇasamuccaya engage directly with Vaibhāṣika and Saṃghabhadra on atomic aggregates (saṃcaya), perceptual objecthood (ālambana), and cognitive self-awareness.',
    keyContrast:
      'Vaibhāṣika treats svalakṣaṇa as a repeatable essence-type, upholds nirākāra direct realism, and rejects svasaṃvedana; Dignāga–Dharmakīrti redefine svalakṣaṇa as an unrepeatable momentary particular, adopt sākāra representationalism/idealism, and affirm svasaṃvedana.',
    teachingBridge:
      'Warn students never to read Dharmakīrti’s nominalist svalakṣaṇa back into Vaibhāṣika Abhidharma.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Sthavira Schism & Anti-Pudgalavāda Polemics',
    structuralParallel:
      'Devaśarman’s Vijñānakāya stands alongside the Theravāda Kathāvatthu as one of the earliest canonical refutations of Pudgalavāda (Vātsīputrīya) and Mahāsāṃghika doctrines.',
    keyContrast:
      'The Sthavira split over sarvam asti (Sarvāstivāda vs. Vibhajyavāda) and gradual 16-moment realization (anupūrvābhisamaya) vs. single-flash realization (ekābhisamaya) defined the sectarian geography of classical Indian Buddhism.',
    teachingBridge:
      'Use the Vijñānakāya alongside Kathāvatthu to illustrate how Sarvāstivāda forged its identity through early polemics.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Abhidharma Canonicity & Kaśmīra Council Traditions',
    structuralParallel:
      'Both Theravāda and Sarvāstivāda trace their Abhidharma matrices back to early śrāvaka elders (Śāriputra, Maudgalyāyana, Mahākauṣṭhila) and formalize canonical commentaries via royal-sponsored assemblies.',
    keyContrast:
      'Vaibhāṣika treats the seven Ṣaṭpādābhidharma treatises as authentic Buddhavacana and nītārtha ultimate truth, whereas Sautrāntikas deny Abhidharma canonicity and restrict Buddhavacana strictly to the Sūtra and Vinaya Piṭakas.',
    teachingBridge:
      'Examine how the etymology of "Sautrāntika" ("those who take the Sūtras as standard") was coined specifically against Vaibhāṣika canonical claims for the Jñānaprasthāna.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Cetanā Ethics, Smṛtyupasthāna & Cessation Attainments',
    structuralParallel:
      'Vaibhāṣika systematizes the Nikāya–Āgama path—turning satipaṭṭhāna into svalakṣaṇa/sāmānya-lakṣaṇa discernment and mapping nirodha-samāpatti and four noble fruits.',
    keyContrast:
      'While Early Buddhism locates karma primarily in mental volition (cetanā), Vaibhāṣika adds avijñapti-rūpa to account for vow-discipline and treats smṛti/samādhi as morally neutral universals.',
    teachingBridge:
      'Contrast Early Buddhist soteriological pragmatism with Vaibhāṣika’s exhaustive metaphysical mapping of every path-moment.',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
    bridgeConcept: 'The Jushe (Kośa) School & Xuanzang’s Translations',
    structuralParallel:
      'Xuanzang’s monumental Chinese translations of the Mahāvibhāṣā, Ṣaṭpādābhidharma, Kośabhāṣya, and Nyāyānusāra (alongside Paramārtha’s earlier Kośa) made Sarvāstivāda–Vaibhāṣika the foundational analytical grammar (Jushe zong / Kusha-shū) for East Asian Buddhist scholasticism.',
    keyContrast:
      'East Asian panjiao (doctrinal classification) traditions such as Tiantai and Huayan ranked Sarvāstivāda as elementary "Hīnayāna realism" (e.g., Tripiṭaka Teaching), even while borrowing its dharma-taxonomy vocabulary wholesale.',
    teachingBridge:
      'Point out that without Puguang’s and Fabao’s Tang-dynasty Kośa commentaries and Xuanzang’s preservation of Nyāyānusāra, Saṃghabhadra’s entire corpus would be lost.',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    bridgeConcept: 'Abhidharmakośa Monastic Curriculum & Bardo Origins',
    structuralParallel:
      'The Abhidharmakośa (Chö Ngönpa Dzö) remains one of the Five Great Treatises (Zhungchen Nga) memorized and debated across Tibetan monastic universities—and Tibetan bardo theory draws directly on AKBh III’s antarābhava exposition.',
    keyContrast:
      'Tibetan doxography (grub mtha’) uses Vaibhāṣika realism as the baseline first tier of the four philosophical schools (Vaibhāṣika, Sautrāntika, Cittamātra, Madhyamaka), training novices to refute partless atoms and svabhāva before ascending to Madhyamaka.',
    teachingBridge:
      'Clarify how Tibetan monastic debate uses Vaibhāṣika as the indispensable realist foil for sharpening Prāsaṅgika dialectic.',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Eternalism vs. Presentism, Truthmakers & Mereology',
    structuralParallel:
      'Sarvāstivāda vs. Sautrāntika directly parallels contemporary analytic debates between eternalism/growing-block theories vs. presentism, Meinongian truthmakers for past/negative propositions, and trope-realist mereology.',
    keyContrast:
      'Unlike Western B-theorists (whose eternalism treats all times symmetrically without an objective "now"), Vaibhāṣikas insist on an objective A-series presentness (kāritra), exposing them to Vasubandhu’s McTaggart-like regress.',
    teachingBridge:
      'Pair AKBh V.25–27 with McTaggart’s 1908 paradox and contemporary truthmaker objections to presentism for a brilliant comparative seminar.',
  },
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    bridgeConcept: 'Anti-Sāṃkhya & Anti-Vaiśeṣika Boundary Disputes',
    structuralParallel:
      'Sarvāstivāda’s dharma-realism, atomic theory (paramāṇu), and causal analysis engaged closely with Vaiśeṣika atomism/universals and Sāṃkhya satkāryavāda.',
    keyContrast:
      'Vaibhāṣika adopts atomic irreducibility yet rejects Vaiśeṣika eternal atoms, substance-inherence (samavāya), and isolated single-element atoms; likewise, it affirms pan-temporal svabhāva yet rejects Sāṃkhya’s eternal evolving prakṛti.',
    teachingBridge:
      'Use AKBh II.41 (nikāya-sabhāgatā vs. Vaiśeṣika sāmānya) and V.25 (Dharmatrāta vs. Sāṃkhya pariṇāma) to show Abhidharma’s brahmanical interlocutors.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-all-75-conditioned',
    trapName: 'Assuming All 75 Dharmas Exercise Kāritra',
    subfield: 'seventy-five-dharmas',
    severity: 'Classic',
    confusedPair: '72 Conditioned (saṃskṛta) dharmas vs. 75 Total dharmas',
    whySmartLearnersFallForIt:
      'Because "the 75 dharmas" are taught as the inventory of reality, students forget that three of them are unconditioned.',
    exactDistinction:
      'Only 72 dharmas (11 rūpa + 1 citta + 46 caitta + 14 viprayukta) are saṃskṛta, arise with the four marks, and enter the three times via kāritra. The 3 asaṃskṛtas never exercise kāritra.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya I.5–6, II.35',
    quickDiagnosticTest: 'Ask: Does ākāśa have jāti (origination) or kāritra? No—75 minus 3 = 72 conditioned dharmas.',
    argueToExposeIt: 'Point out that calling Nirvāṇa conditioned or impermanent would demolish the Four Noble Truths.',
  },
  {
    id: 'dist-akasa-vs-akasa-dhatu',
    trapName: 'Conflating Unconditioned Ākāśa with Conditioned Ākāśa-dhātu',
    subfield: 'seventy-five-dharmas',
    severity: 'Lethal',
    confusedPair: 'Ākāśa (unconditioned asaṃskṛta) vs. Ākāśa-dhātu (conditioned visible cavity/light-darkness)',
    whySmartLearnersFallForIt:
      'Both translate as "space" or "space-element" in English surveys of Buddhist cosmology.',
    exactDistinction:
      'Ākāśa is an unconditioned real characterized by non-obstruction (anāvaraṇa). Ākāśa-dhātu (among the six dhātus) denotes visible spatial apertures/cavities (doorways, nostrils) consisting of light and darkness—classified as conditioned visible rūpa!',
    primarySourceDisproof: 'Abhidharmakośabhāṣya I.5, I.28',
    quickDiagnosticTest: 'Can you see unconditioned ākāśa with your eyes? No; you see only ākāśa-dhātu (cavities of light and shadow).',
    argueToExposeIt: 'Cite AKBh I.28 directly: ākāśa-dhātu is ālokāndhakāra (light and darkness), hence sanidarśana rūpa.',
  },
  {
    id: 'dist-amoha-separate-caitta',
    trapName: 'Listing Amoha (Non-Delusion) as a Separate Item Among the 10 Kuśala-mahābhūmikas',
    subfield: 'seventy-five-dharmas',
    severity: 'Lethal',
    confusedPair: 'Vaibhāṣika 10 kuśala-mahābhūmikas vs. Theravāda/Yogācāra wholesome lists',
    whySmartLearnersFallForIt:
      'Alobha and adveṣa are listed explicitly among the 10 kuśala-mahābhūmikas, making the third wholesome root "amoha" seem glaringly expected.',
    exactDistinction:
      'Vaibhāṣika subsumes amoha under mati/prajñā (already counted in the 10 universal mahābhūmikas), replacing the third slot with vīrya or apramāda/praśrabdhi/avihiṃsā to avoid double-counting.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.25–26',
    quickDiagnosticTest: 'Check the 10 kuśala-mahābhūmikas: śraddhā, apramāda, praśrabdhi, upekṣā, hrī, apatrāpya, alobha, adveṣa, avihiṃsā, vīrya—no amoha!',
    argueToExposeIt: 'Remember that Theravāda includes amoha alongside paññā/amoha nuances, whereas Vaibhāṣika equates amoha with prajñā.',
  },
  {
    id: 'dist-smrti-samadhi-wholesome-only',
    trapName: 'Assuming Smṛti (Mindfulness) and Samādhi Are Strictly Wholesome in Sarvāstivāda',
    subfield: 'seventy-five-dharmas',
    severity: 'Subtle',
    confusedPair: 'Theravāda sobhana classification of sati vs. Sarvāstivāda mahābhūmika classification of smṛti/samādhi',
    whySmartLearnersFallForIt:
      'Modern mindfulness discourse and Theravāda Abhidhamma define sati as exclusively wholesome (sobhana).',
    exactDistinction:
      'In Sarvāstivāda, smṛti (memory/retention), samādhi (one-pointed focus), and mati/prajñā (discernment) are morally neutral mahābhūmika universals present in EVERY citta—including greedy, angry, or deluded minds.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.24',
    quickDiagnosticTest: 'Does an angry assassin have smṛti and samādhi in Vaibhāṣika psychology? Yes (as baseline cognitive functions).',
    argueToExposeIt: 'Point out that Theravāda counts 7 sabbacittasādhāraṇas precisely because it excludes sati, paññā, chanda, adhimokkha, and samādhi from the neutral universals!',
  },
  {
    id: 'dist-ghosaka-vs-buddhadeva',
    trapName: 'Confusing Ghoṣaka’s Lakṣaṇānyathātva with Buddhadeva’s Anyonyathātva',
    subfield: 'four-masters-time',
    severity: 'Subtle',
    confusedPair: 'Ghoṣaka (all 3 marks present) vs. Buddhadeva (relational designation)',
    whySmartLearnersFallForIt:
      'Both are criticized in AKBh V.25–26 for blurring or mixing the three times.',
    exactDistinction:
      'Ghoṣaka posits three real temporal marks (lakṣaṇas) co-existing inside every dharma (analogy: a man attached to one woman yet un-detached from others). Buddhadeva posits NO extra marks or modes at all—pure relationality relative to earlier/later dharmas (analogy: one woman as daughter and mother).',
    primarySourceDisproof: 'Abhidharmakośabhāṣya V.25–26',
    quickDiagnosticTest: 'Match analogy to master: attached man = Ghoṣaka (lakṣaṇa); mother-daughter = Buddhadeva (anyonya).',
    argueToExposeIt: 'Note that Ghoṣaka fails by multiplying co-present marks (adhva-sāṃkarya), whereas Buddhadeva fails by collapsing time into pure B-series relations.',
  },
  {
    id: 'dist-vasubandhu-endorses-vasumitra',
    trapName: 'Thinking Vasubandhu Ultimately Accepts Vasumitra’s Kāritra Model',
    subfield: 'four-masters-time',
    severity: 'Subtle',
    confusedPair: 'Vasubandhu ranking Vasumitra best of the four vs. Vasubandhu accepting sarvam asti',
    whySmartLearnersFallForIt:
      'AKBh V.26 explicitly writes "caturthas [actually tṛtīyaḥ: Vasumitra] teṣāṃ śreṣṭhaḥ" ("the third, Vasumitra, is the best of them").',
    exactDistinction:
      'Vasubandhu calls Vasumitra’s theory the best *among the four Vaibhāṣika proposals*, then immediately refutes Vasumitra’s kāritra doctrine too in V.26–27 from a Sautrāntika presentist standpoint!',
    primarySourceDisproof: 'Abhidharmakośabhāṣya V.26–27',
    quickDiagnosticTest: 'Does Vasubandhu conclude in V.27 that past and future exist? No—he concludes sarvam asti fails altogether.',
    argueToExposeIt: 'Always read past the praise sentence in V.26 to the immediately following kāritra regress critique.',
  },
  {
    id: 'dist-samprayuktaka-same-svabhava',
    trapName: 'Misreading "Dravya-samatā" in Saṃprayuktaka-hetu as Shared Svabhāva',
    subfield: 'causation-epistemology',
    severity: 'Lethal',
    confusedPair: 'Same numerical token count (dravya-samatā) vs. same essence (svabhāva-ekatva)',
    whySmartLearnersFallForIt:
      'Dravya normally means "substantial entity," so "samadravya" sounds like "being the exact same substance."',
    exactDistinction:
      'Citta and its caittas have DIFFERENT svabhāvas (bare awareness vs. feeling vs. volition). "Dravya-samatā" in AKBh II.34 means numerical parity—strictly ONE token of citta, ONE token of vedanā, ONE token of saṃjñā per moment.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.34, II.53',
    quickDiagnosticTest: 'Can two feelings (pleasant and painful vedanā) coexist in one citta-moment? No—that is what dravya-samatā rules out!',
    argueToExposeIt: 'Show that if citta and vedanā had the same svabhāva, the 46 caittas would collapse into 1!',
  },
  {
    id: 'dist-vipaka-environment-mistake',
    trapName: 'Classifying External Landscapes and Weather as Vipāka-phala',
    subfield: 'causation-epistemology',
    severity: 'Subtle',
    confusedPair: 'Sentient karmic maturation (vipāka-phala) vs. collective environmental result (adhipati-phala)',
    whySmartLearnersFallForIt:
      'Popular Buddhist talk says "bad weather or barren land is our collective karma’s vipāka."',
    exactDistinction:
      'In strict Vaibhāṣika taxonomy, vipāka-phala is strictly restricted to sentient organisms (sattvākhya: body, senses, feeling, lifespan). External physical worlds (bhājanaloka), climate, and geography are adhipati-phala produced via collective kāraṇa-hetu!',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.57, IV.85',
    quickDiagnosticTest: 'Are rocks and mountains vipāka-phala? Never—insentient objects cannot be vipāka-phala.',
    argueToExposeIt: 'Remind students that vipāka-phala must belong to a sentient continuum (sattvākhya).',
  },
  {
    id: 'dist-avijnapti-is-mental',
    trapName: 'Classifying Avijñapti-rūpa as a Caitta or Viprayukta-saṃskāra',
    subfield: 'seventy-five-dharmas',
    severity: 'Classic',
    confusedPair: 'Avijñapti-rūpa (11th rūpa) vs. mental/disjoined dharmas',
    whySmartLearnersFallForIt:
      'Avijñapti is invisible, non-obstructive, and morally wholesome/unwholesome—every trait students associate with mind or viprayuktas!',
    exactDistinction:
      'Despite being invisible and non-obstructive (apratigha), avijñapti-rūpa arises in strict dependence on the four great elements and is explicitly classified as the 11th dharma inside rūpa-skandha (and dharma-āyatana).',
    primarySourceDisproof: 'Abhidharmakośabhāṣya I.11, I.29, IV.4',
    quickDiagnosticTest: 'Where does avijñapti sit in the 12 āyatanas? Inside dharma-āyatana, yet it remains rūpa-skandha!',
    argueToExposeIt: 'Point out that calling it "rūpa" is literally why Sautrāntikas ridicule it ("how can non-obstructive ethical matter exist?").',
  },
  {
    id: 'dist-prapti-for-akasa',
    trapName: 'Claiming Prāpti Applies to All Three Asaṃskṛtas Including Ākāśa',
    subfield: 'viprayukta-samskaras',
    severity: 'Lethal',
    confusedPair: 'Prāpti of the two nirodhas vs. ākāśa',
    whySmartLearnersFallForIt:
      'AKBh II.36 notes prāpti applies to one’s own conditioned continuum "plus the unconditioned"—inviting overgeneralization to all three asaṃskṛtas.',
    exactDistinction:
      'Prāpti applies ONLY to pratisaṃkhyā-nirodha and apratisaṃkhyā-nirodha (the two cessations), NEVER to ākāśa (space), because no sentient being acquires or loses non-obstructive space.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.36',
    quickDiagnosticTest: 'Can an Arhat gain or lose prāpti of ākāśa? No—only of the two nirodhas.',
    argueToExposeIt: 'Quote AKBh II.36: "svasantānapatitānāṃ nirodhayoś ca" ("of dharmas in one’s own stream and of the two cessations").',
  },
  {
    id: 'dist-four-laksanas-sequential',
    trapName: 'Treating Jāti, Sthiti, Jarā, and Anityatā as Four Successive Moments',
    subfield: 'viprayukta-samskaras',
    severity: 'Subtle',
    confusedPair: 'Vaibhāṣika single-moment co-operation of 4 lakṣaṇas vs. Sautrāntika multi-moment stream interpretation',
    whySmartLearnersFallForIt:
      'In ordinary life, birth, staying, aging, and death happen sequentially over decades.',
    exactDistinction:
      'For Vaibhāṣikas, all four primary lakṣaṇas (plus 4 secondary anulakṣaṇas) co-exist and operate within the SAME single moment (kṣaṇa) of a dharma’s present kāritra! Sautrāntikas are the ones who interpret them sequentially across an entire continuum (santāna).',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.45–46',
    quickDiagnosticTest: 'If anityatā occurred in Moment 4 while jāti occurred in Moment 1, what would happen to Moment 1? It would lack impermanence!',
    argueToExposeIt: 'Explain that synchronous lakṣaṇas prove every single kṣaṇa is simultaneously born, sustained, weakened, and terminated.',
  },
  {
    id: 'dist-nirakara-vs-sakara-swap',
    trapName: 'Swapping Vaibhāṣika Direct Realism (Nirākāra) and Sautrāntika Representationalism (Sākāra)',
    subfield: 'causation-epistemology',
    severity: 'Classic',
    confusedPair: 'Nirākāra-pratyakṣa (Vaibhāṣika) vs. Sākāra-jñāna (Sautrāntika)',
    whySmartLearnersFallForIt:
      'Sautrāntika comes later and feels "more realist" in denying eternal past/future dharmas, so students assume Sautrāntika must be direct realist too.',
    exactDistinction:
      'Because Sautrāntika insists cause must precede effect, the external object perishes before cognition arises—forcing Sautrāntika into representationalism (cognizing an internal ākāra). Vaibhāṣika’s simultaneous causation (sahabhū-hetu) allows direct image-less contact (nirākāra-pratyakṣa).',
    primarySourceDisproof: 'Abhidharmakośabhāṣya I.42, IX; Nyāyānusāra ch. 4',
    quickDiagnosticTest: 'Who believes we directly perceive external objects without a mediating mental copy? Vaibhāṣika!',
    argueToExposeIt: 'Link epistemology to causation: synchronous cause = direct perception; diachronic cause = delayed representation.',
  },
  {
    id: 'dist-samghabhadra-karitra-equals-samarthya',
    trapName: 'Equating Saṃghabhadra’s Kāritra with Sāmarthya',
    subfield: 'samghabhadra-defense',
    severity: 'Lethal',
    confusedPair: 'Kāritra (fruit-projecting activity) vs. Sāmarthya (auxiliary capacity)',
    whySmartLearnersFallForIt:
      'In earlier Mahāvibhāṣā passages, activity and capacity are often treated loosely as synonyms.',
    exactDistinction:
      'Saṃghabhadra’s decisive Neo-Vaibhāṣika innovation in Nyāyānusāra ch. 52 is separating them: kāritra is strictly the momentary power to project one’s own succeeding fruit (phalākṣepa-śakti, defining the present alone), whereas sāmarthya is auxiliary cooperative capacity exercisable even by past and future dharmas.',
    primarySourceDisproof: 'Saṃghabhadra, Nyāyānusāra ch. 52 (T 1562)',
    quickDiagnosticTest: 'Can a past dharma exercise kāritra? No. Can it exercise sāmarthya? Yes, according to Saṃghabhadra!',
    argueToExposeIt: 'Without this exact split, Saṃghabhadra could not answer how past karma or past memories function.',
  },
  {
    id: 'dist-theravada-vs-sarvastivada-octad',
    trapName: 'Confusing Vaibhāṣika’s 8-Dravya Cluster with Theravāda’s Suddhaṭṭhaka',
    subfield: 'causation-epistemology',
    severity: 'Lethal',
    confusedPair: 'Vaibhāṣika 8-dravya saṃghāta-paramāṇu vs. Theravāda 8-dhamma pure octad',
    whySmartLearnersFallForIt:
      'Both count exactly 8 minimal inseparable material units (4 mahābhūtas + 4 derived qualities)!',
    exactDistinction:
      'Vaibhāṣika counts: 4 mahābhūtas + color, odor, taste, AND tangibility (spraṣṭavya). Theravāda counts: 4 mahābhūtas + color, odor, taste, AND nutriment (ojā)—treating tangibility simply as 3 of the mahābhūtas (excluding water/āpo)!',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.22 vs. Visuddhimagga XI / Abhidhammatthasaṅgaha VI',
    quickDiagnosticTest: 'Is water (āpo) tangible in Vaibhāṣika? Yes (spraṣṭavya includes all 4 mahābhūtas). In Theravāda? No (āpo is intangible)!',
    argueToExposeIt: 'Highlighting this 8th-item swap (spraṣṭavya vs. ojā) instantly distinguishes the two Abhidharma physics systems.',
  },
  {
    id: 'dist-sarvastivada-accepts-svasamvedana',
    trapName: 'Attributing Reflexive Self-Awareness (Svasaṃvedana) to Vaibhāṣikas',
    subfield: 'causation-epistemology',
    severity: 'Subtle',
    confusedPair: 'Vaibhāṣika two-moment introspection vs. Mahāsāṃghika/Dignāga reflexive self-cognition',
    whySmartLearnersFallForIt:
      'Every Buddhist knows we are aware of our own thoughts, and svasaṃvedana is famous in Indian Buddhism.',
    exactDistinction:
      'Vaibhāṣika explicitly rejects same-moment self-cognition ("a knife cannot cut itself"): Moment 1 cognizes its object; only a subsequent Moment 2 of manovijñāna cognizes Moment 1.',
    primarySourceDisproof: 'Abhidharmamahāvibhāṣā ch. 9; Abhidharmakośabhāṣya VII.18',
    quickDiagnosticTest: 'Can one citta know ALL dharmas including itself in one instant in Vaibhāṣika? No—it excludes itself and its co-arising mental factors!',
    argueToExposeIt: 'Remember the two-moment contemplation of "all dharmas are non-self" in AKBh VII.18.',
  },
  {
    id: 'dist-prthagjanatva-15th-viprayukta',
    trapName: 'Counting Pṛthagjanatva as a Separate Item Among Vaibhāṣika’s 14 Viprayuktas',
    subfield: 'viprayukta-samskaras',
    severity: 'Lethal',
    confusedPair: 'Vaibhāṣika 14 viprayuktas (subsuming pṛthagjanatva under aprāpti) vs. Yogācāra 24 viprayuktas',
    whySmartLearnersFallForIt:
      'Pṛthagjanatva (ordinary worldling state) is discussed prominently right inside AKBh II.40 alongside prāpti/aprāpti.',
    exactDistinction:
      'In AKBh II.40, Vaibhāṣika defines pṛthagjanatva simply as the non-acquisition (aprāpti) of noble dharmas—NOT as a separate 15th dharma. Later Yogācāra lists pṛthagjanatva separately among its 24 viprayuktas.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.40',
    quickDiagnosticTest: 'Count the 14 items in AKBh II.35: prāpti, aprāpti, sabhāgatā, āsaṃjñika, 2 samāpattis, jīvita, 4 lakṣaṇas, 3 kāyas = 14 (no pṛthagjanatva!).',
    argueToExposeIt: 'Remind students why AKBh II.40 asks "What is pṛthagjanatva?" and answers "āryadharmāṇām aprāptiḥ."',
  },
  {
    id: 'dist-sarvatraga-means-cosmic',
    trapName: 'Interpreting Sarvatraga-hetu as Cosmically Universal Across All Dharmas',
    subfield: 'causation-epistemology',
    severity: 'Classic',
    confusedPair: 'Kāraṇa-hetu (cosmically universal non-obstruction) vs. Sarvatraga-hetu (universal among defilements)',
    whySmartLearnersFallForIt:
      'Literally, "sarvatraga" means "going everywhere / universal."',
    exactDistinction:
      'In the six-hetu system, sarvatraga-hetu applies strictly to the 11 universal defilements (anuśayas) within a single realm (bhūmi) infecting all five classes of defilements in that realm—never across wholesome dharmas or across other realms.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya II.54, V.12',
    quickDiagnosticTest: 'Can a wholesome mind or physical stone be a sarvatraga-hetu? Never—that is kāraṇa-hetu!',
    argueToExposeIt: 'Always pair sarvatraga-hetu with the 11 darśana-heya anuśayas of suffering and origin.',
  },
  {
    id: 'dist-buddhist-texts-all-kosa-vaibhasika',
    trapName: 'Treating Vasubandhu’s Prose Kośabhāṣya as Pure Vaibhāṣika Doctrine',
    subfield: 'canon-vibhasa',
    severity: 'Classic',
    confusedPair: 'Abhidharmakośakārikā (Vaibhāṣika summary) vs. Abhidharmakośabhāṣya (Sautrāntika critique)',
    whySmartLearnersFallForIt:
      'The Kośabhāṣya is the most widely translated source for Vaibhāṣika philosophy.',
    exactDistinction:
      'While Vasubandhu’s verses summarize Kaśmīra Vaibhāṣika orthodoxy (with occasional skeptical markers like "kila"), his prose auto-commentary repeatedly rejects Vaibhāṣika doctrines (prāpti, avijñapti, sarvam asti, direct perception) in favor of Sautrāntika.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya I–IX; Saṃghabhadra, Nyāyānusāra',
    quickDiagnosticTest: 'Who wrote the Abhidharmakośa? Vasubandhu—whom Saṃghabhadra attacked as a Sautrāntika critic!',
    argueToExposeIt: 'Verify every Kośa quote against the Mahāvibhāṣā or Nyāyānusāra before labeling it orthodox Vaibhāṣika.',
  },
  {
    id: 'dist-single-moment-enlightenment',
    trapName: 'Attributing Simultaneous Four-Truth Penetration (Ekābhisamaya) to Sarvāstivāda',
    subfield: 'seventy-five-dharmas',
    severity: 'Subtle',
    confusedPair: 'Sarvāstivāda gradual 16-moment darśana-mārga vs. Theravāda/Mahāsāṃghika ekābhisamaya',
    whySmartLearnersFallForIt:
      'Both traditions speak of a sudden breakthrough at Stream-Entry.',
    exactDistinction:
      'Sarvāstivāda famously defends anupūrvābhisamaya (gradual penetration across 15+1 distinct moments: 8 kṣāntis and 8 jñānas covering each of the Four Noble Truths in kāma and upper realms sequentially), directly opposing ekābhisamaya.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya VI.25–30',
    quickDiagnosticTest: 'How many moments does darśana-mārga take in Vaibhāṣika? 15 moments (plus the 16th entering fruit)—never 1!',
    argueToExposeIt: 'Link gradual 16-moment abhisamaya to the 4-truth distribution of the 98 anuśayas.',
  },
  {
    id: 'dist-antarabhava-denied-by-sarvastivada',
    trapName: 'Thinking Sarvāstivāda Rejects Intermediate Existence (Antarābhava)',
    subfield: 'canon-vibhasa',
    severity: 'Classic',
    confusedPair: 'Theravāda/Mahāsāṃghika denial of antarābhava vs. Sarvāstivāda affirmation of antarābhava',
    whySmartLearnersFallForIt:
      'Introductory books on Buddhism often cite the Theravāda rule ("rebirth is instantaneous with no intermediate state") as if it were universal early/Abhidharma Buddhism.',
    exactDistinction:
      'Sarvāstivāda–Vaibhāṣika is the primary classical Abhidharma school defending antarābhava (a subtle five-skandha gandharva bridging death and rebirth), dedicating AKBh III.10–14 to proving it against Theravāda/Vibhajyavāda.',
    primarySourceDisproof: 'Abhidharmakośabhāṣya III.10–14; Kathāvatthu VIII.2',
    quickDiagnosticTest: 'Which Nikāya school laid the textual foundation for Tibetan bardo doctrine? Sarvāstivāda, NOT Theravāda!',
    argueToExposeIt: 'Contrast Kathāvatthu VIII.2 (rejecting antarābhava) with AKBh III.10–14 (defending it with seven sūtra and logical proofs).',
  },
];
