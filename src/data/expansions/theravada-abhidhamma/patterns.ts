import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Epistemic Irreducibility Without Eternal Substance',
    subfield: 'paramattha-vs-pannatti',
    mechanics:
      'Theravāda repeatedly distinguishes "ultimate" (paramattha = irreducible analytical event/unconditioned element) from "eternal/independent" (nicca/attā), maintaining radical impermanence for citta, cetasika, and rūpa while granting them real analytical sabhāva.',
    canonicalExamples: [
      'Aṭṭhasālinī 39 defining dhamma by sabhāva while affirming paccayāyatta dependence.',
      'Ledi Sayadaw’s Paramatthadīpanī auditing Vibhāvinī-ṭīkā to block hidden substance-talk.',
    ],
    recognitionCue: 'Any question testing whether Theravāda paramatthas are permanent substrates.',
    teachingHook: 'Ask: "Are water pixels on a screen permanent just because they are the lowest unit of image analysis?"',
    linkedConceptIds: ['citta-ultimate', 'sabhava-analytic'],
  },
  {
    name: 'Two-Tier Translation (Sammuti vs. Paramattha)',
    subfield: 'paramattha-vs-pannatti',
    mechanics:
      'Rather than discarding conventional truths like "person," "monk," or "compassion toward beings," Theravāda preserves them cleanly under paññatti while tracing their causal execution to underlying paramatthas.',
    canonicalExamples: [
      'Puggalapaññatti cataloging person-types alongside Dhammasaṅgaṇī’s impersonal dhammas.',
      'Karuṇā and muditā taking conventional "beings" (paññatti) as ārammaṇa-paccaya.',
    ],
    recognitionCue: 'Look for apparent tension between sutta person-language and Abhidhamma impersonality.',
    teachingHook: 'Show how Puggalapaññatti is the canon’s own bridge between ethics and ontology.',
    linkedConceptIds: ['pannatti-twofold', 'sobhana-cetasika-25'],
  },
  {
    name: 'Singularity of Consciousness (Ekacittakkhaṇika Law)',
    subfield: 'cittavithi-bhavanga',
    mechanics:
      'Only one citta arises at any given instant across the mental stream (no parallel dual tracks of subconscious + conscious awareness running concurrently), forcing bhavaṅga to halt whenever an active cittavīthi fires.',
    canonicalExamples: [
      'Bhavaṅgupaccheda arresting the life-continuum before pañcadvārāvajjana.',
      'Contrast with Yogācāra ālayavijñāna co-existing alongside manovijñāna.',
    ],
    recognitionCue: 'Questions pitting sequential Theravāda bhavaṅga against simultaneous subconscious layers.',
    teachingHook: 'Use rapid cinema frames (one frame per instant) to explain how sequential flashes feel simultaneous.',
    linkedConceptIds: ['bhavanga-continuum', 'cittavithi-17-moments'],
  },
  {
    name: 'Asymmetric Mind–Matter Lifespan (1:17 Ratio)',
    subfield: 'sabhava-momentary-ontology',
    mechanics:
      'Mental events (citta + cetasikas) live 1 mind-moment (3 sub-moments), whereas material kalāpas live 17 mind-moments (51 sub-moments)—anchoring direct present-object sense perception and demanding pacchājāta mental support for aging matter.',
    canonicalExamples: [
      '17-moment pañcadvāra-vīthi exhausting the exact lifespan of the impinging sense-object.',
      'Kammaja-rūpa stopping production 17 moments before cuti-citta.',
    ],
    recognitionCue: 'Any calculation involving duration of rūpa vs. nāma or why vīthi has 17 moments.',
    teachingHook: 'Contrast Sautrāntika 1:1 momentariness (forcing representationalism) with Theravāda 1:17 (preserving direct realism).',
    linkedConceptIds: ['khanavada-1-to-17-ratio', 'pacchajata-vs-purejata'],
  },
  {
    name: 'Rejection of Citta-Vippayutta Intermediaries',
    subfield: 'kathavatthu-logic',
    mechanics:
      'Unlike Sarvāstivāda—which creates 14 mind-dissociated forces (prāpti, jīvita, jāti, etc.) to bridge gaps—Theravāda refuses citta-vippayutta dhammas, resolving latency, continuity, and karmic delay purely via mental dispositions and Paṭṭhāna relations.',
    canonicalExamples: [
      'Kathāvatthu IX.4 / XI.1 rejecting citta-vippayutta anusayas.',
      'Nānākkhaṇika-kamma-paccaya replacing Sarvāstivāda prāpti.',
    ],
    recognitionCue: 'Spot Sarvāstivāda concepts (prāpti, aprāpti, citta-viprayukta-anusaya) sneaking in as distractors.',
    teachingHook: 'Show how Theravāda’s Ockham’s razor eliminates disembodied "possession-ropes" and "latent microbes."',
    linkedConceptIds: ['kv-sarvam-asti-critique', 'no-antarabhava-argument'],
  },
  {
    name: 'Single-Moment vs. Multi-Life Structural Isomorphism',
    subfield: 'seven-canonical-books',
    mechanics:
      'Abhidhamma systematically maps diachronic Sutta processes onto synchronic single-moment architectures—demonstrating that birth, aging, death, and dependent arising operate at micro-phenomenological speed right now.',
    canonicalExamples: [
      'Vibhaṅga Ch. 6 ekacittakkhaṇika-paṭiccasamuppāda.',
      'Fourfold temporal characteristics (upacaya, santati, jaratā, aniccatā) inside one rūpa lifespan.',
    ],
    recognitionCue: 'Questions contrasting Nikāya temporal narratives with Vibhaṅga Abhidhamma-bhājanīya.',
    teachingHook: 'Zoom in from "lifetimes" to "milliseconds" using the exact same twelve-link blueprint.',
    linkedConceptIds: ['vibhanga-18-analyses', 'ekacittakkhanika-paticcasamuppada'],
  },
  {
    name: 'Mātikā Cross-Indexing & Quantifier Exhaustion',
    subfield: 'seven-canonical-books',
    mechanics:
      'Canonical books avoid vague generalizations by running every phenomenon through fixed 22-triplet / 100-couplet grids and checking bidirectional conversion ("All A are B? All B are A?").',
    canonicalExamples: [
      'Yamaka’s anuloma/paṭiloma checks on kusala-mūla vs. kusala-dhamma.',
      'Dhātukathā’s 14 methods mapping Nibbāna outside khandhas yet inside dhammāyatana.',
    ],
    recognitionCue: 'Questions probing whether converse statements hold across Abhidhamma categories.',
    teachingHook: 'Draw overlapping Venn diagrams to turn dry Yamaka prose into crisp logical puzzles.',
    linkedConceptIds: ['dhammasangani-matika', 'yamaka-paired-logic', 'dhatukatha-14-methods'],
  },
  {
    name: 'Fourfold Causal Clustering in Paṭṭhāna',
    subfield: 'patthana-24-conditions',
    mechanics:
      'Conditions operate in tight structural clusters: Contiguity Quartet (anantara, samanantara, natthi, vigata), Presence Quartet (atthi, avigata + sahajāta/nissaya), and Object–Predominance–Support links—compressed by Anuruddha into Ārammaṇa, Upanissaya, Kamma, and Atthi.',
    canonicalExamples: [
      'Every non-parinibbāna citta activating the full Contiguity Quartet for the next citta.',
      'Abhidhammatthasaṅgaha VIII.28 collapsing 24 conditions into 4 master categories.',
    ],
    recognitionCue: 'Questions asking which conditions share identical extension or condense into the Chapter VIII quartet.',
    teachingHook: 'Group the 24 paccayas into 4 color-coded families instead of memorizing a flat 1-to-24 list.',
    linkedConceptIds: ['patthana-24-overview', 'anantara-natthi-vigata'],
  },
  {
    name: 'Non-Spatial Rebirth Continuity (Zero-Gap Anantara)',
    subfield: 'cittavithi-bhavanga',
    mechanics:
      'Because citta has no spatial trajectory, death-to-rebirth transition requires zero physical travel through an intermediate realm; cuti immediately conditions paṭisandhi in the next mind-moment while new kammaja-rūpa materializes directly at the rebirth site.',
    canonicalExamples: [
      'Kathāvatthu VIII.2 refuting antarābhava.',
      'Mirror-reflection and seal-in-wax similes in Visuddhimagga XVII.',
    ],
    recognitionCue: 'Debates about how rebirth occurs without an astral body or bardo.',
    teachingHook: 'Ask: "Does a reflection travel across the room from your face to the mirror?"',
    linkedConceptIds: ['patisandhi-bhavanga-cuti', 'no-antarabhava-argument'],
  },
  {
    name: 'Symmetrical Contraposition in Kathāvatthu',
    subfield: 'kathavatthu-logic',
    mechanics:
      'Moggaliputta Tissa’s aṭṭhamukha tests every thesis by forcing both Sakavādin and Paravādin through mirrored conditional equivalences (Anuloma vs. Paṭikamma), exposing hidden category violations.',
    canonicalExamples: [
      'Kv I.1 testing puggala against the 57 known paramatthas.',
      'Kv I.6 testing whether past dhammas retain present temporal attributes.',
    ],
    recognitionCue: 'Descriptions of Anuloma, Paṭikamma, Niggaha, or early Indian pre-Pramāṇa formal logic.',
    teachingHook: 'Write out one Kathāvatthu exchange as a clean Modus Tollens proof on the board.',
    linkedConceptIds: ['kathavatthu-atthamukha', 'kv-puggalakatha-critique'],
  },
  {
    name: 'Unconditioned Realization Without Causal Production',
    subfield: 'commentarial-visuddhimagga',
    mechanics:
      'The Noble Eightfold Path never *causes* Nibbāna to come into existence (uppādaka-hetu); rather, supramundane magga acts as an attainment/revelation condition (pāpuṇana) removing the ignorance that veiled unconditioned Nibbāna.',
    canonicalExamples: [
      'Visuddhimagga XVI.67–74 distinguishing production from attainment.',
      'Gotrabhū pivoting to Nibbāna right before magga cuts the fetters.',
    ],
    recognitionCue: 'Objections claiming that if the Path leads to Nibbāna, Nibbāna must be a conditioned effect.',
    teachingHook: 'Use the "uncovering a hidden mountain peak by clearing fog" simile.',
    linkedConceptIds: ['nibbana-asankhata', 'lokuttara-magga-phala'],
  },
  {
    name: 'Subtle Spiritual Materialism Checkpoints',
    subfield: 'commentarial-visuddhimagga',
    mechanics:
      'High-level concentration and insight states generate luminous cittaja-rūpa (obhāsa), rapture, and serenity that naturally tempt egoic appropriation (nikanti)—requiring explicit diagnostic pruning (Maggāmagga-ñāṇadassana) before true Bhaṅga and Saṅkhārupekkhā unfold.',
    canonicalExamples: [
      'Visuddhimagga XX.105–130 cataloging the 10 vipassanūpakkilesas.',
      '9 wholesome qualities turned corrupt solely by the 10th factor, nikanti.',
    ],
    recognitionCue: 'Questions involving radiant lights, bliss, or false claims of enlightenment mid-retreat.',
    teachingHook: 'Emphasize that even spiritual bliss must pass the Three Marks test (anicca-dukkha-anattā).',
    linkedConceptIds: ['vipassanupakkilesa-10', 'satta-visuddhi-map'],
  },
  {
    name: 'Follow-Up Conceptual Synthesis (Tad-anuvattaka Manodvāra)',
    subfield: 'cittavithi-bhavanga',
    mechanics:
      'Raw five-sense processes cognize ONLY single present physical paramatthas (color, sound); everyday recognition of meaningful words, faces, and emotional stories is constructed milliseconds later by rapid cascades of mind-door processes.',
    canonicalExamples: [
      'Four consequent mind-door processes: atīta-ggahaṇa, samūha-ggahaṇa, attha-ggahaṇa, nāma-ggahaṇa.',
      'Hearing an insult: neutral sota-viññāṇa vs. conceptual dosa-mūla mind-door reaction.',
    ],
    recognitionCue: 'Questions asking how Abhidhamma explains recognizing a "chair" or "sentence" if pañca-viññāṇa only senses raw color/sound.',
    teachingHook: 'Show how this anticipates modern cognitive neuroscience’s split between early sensory cortex and higher semantic integration.',
    linkedConceptIds: ['manodvara-vithi', 'cittavithi-17-moments'],
  },
  {
    name: 'Supramundane Fulfillment of Path Factors in Dry Insight',
    subfield: 'commentarial-visuddhimagga',
    mechanics:
      'Even when a meditator bypasses mundane jhānas (sukkhavipassaka), the single-moment lokuttara magga-citta intrinsically supplies first-jhāna-level right concentration (paṭhamajjhāna-magga), reconciling sutta jhāna-requirements with bare-insight lineages.',
    canonicalExamples: [
      'Abhidhammatthasaṅgaha I.27–29 multiplying 8 lokuttara cittas by 5 jhāna levels = 40.',
      'Visuddhimagga XXI.111 explaining momentary concentration’s convergence at path.',
    ],
    recognitionCue: 'Debates between jhāna-first and dry-insight meditation schools.',
    teachingHook: 'Point out that 40 lokuttara cittas exist precisely because path moments vary by jhāna accompaniment—starting at 1st jhāna.',
    linkedConceptIds: ['dry-insight-sukkhavipassaka', 'lokuttara-magga-phala'],
  },
  {
    name: 'Self-Correcting Commentarial Tradition Against Reification',
    subfield: 'commentarial-visuddhimagga',
    mechanics:
      'Whenever pedagogical abbreviations risk hardening into ontological dogma (e.g., treating sabhāva as a substance or ṭhiti as static pause), internal Theravāda masters audit late manuals directly against canonical Paṭṭhāna and Yamaka.',
    canonicalExamples: [
      'Ledi Sayadaw’s 1897 Paramatthadīpanī correcting Sumaṅgala’s Vibhāvinī-ṭīkā.',
      'Dhammapāla’s Paramatthamañjūsā refining Buddhaghosa’s Visuddhimagga formulations.',
    ],
    recognitionCue: 'Questions testing historical evolution across Aṭṭhakathā, Ṭīkā, and modern Burmese scholarship.',
    teachingHook: 'Break the stereotype of "static Theravāda scholasticism" by showcasing Ledi Sayadaw’s dynamic process-critique.',
    linkedConceptIds: ['ledi-paramatthadipani', 'abhidhammatthasangaha-synthesis'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Satta Visuddhi, Kamma as Cetanā & Jhāna Taxonomy',
    structuralParallel:
      'Both suites ground liberation in ethical purification, attentional mastery (samādhi), and liberative insight into the Three Marks, defining kamma strictly through volition (cetanā).',
    keyContrast:
      'Early Buddhist praxis frames jhānas and satipaṭṭhāna through flexible sutta phenomenology (4 jhānas); Theravāda Abhidhamma formalizes 5 jhānas, locates karmic cetanā strictly within the 7 javanas, and maps insight into 16 discrete ñāṇas.',
    teachingBridge:
      'Show how Abhidhamma’s 5-jhāna model merely splits 1st jhāna’s dual removal of vitakka and vicāra into two cleaner steps.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Third Council Pāṭaliputta & Vibhajjavāda Canonization',
    structuralParallel:
      'The Third Council under Emperor Aśoka and Moggaliputta Tissa serves as the institutional watershed establishing both the Vibhajjavāda textual lineage and the Kathāvatthu.',
    keyContrast:
      'Suite 04 focuses on oral transmission (bhāṇakas), Vinaya schisms, and missions to Sri Lanka; Suite 06 focuses on the internal logical mechanics and doctrinal ontology encoded in Kathāvatthu and the 7-book canon.',
    teachingBridge:
      'Pair Mahinda’s arrival in Sri Lanka (Suite 04) with the preservation of the Old Sinhala Aṭṭhakathās later translated into Pāli by Buddhaghosa (Suite 06).',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Presentism, Momentariness & Rejection of Prāpti / Trikāla',
    structuralParallel:
      'Both Theravāda Vibhajjavāda and Sautrāntika reject Sarvāstivāda pan-temporal existence (sarvam asti) and citta-viprayukta-saṃskāras like prāpti, defending strict presentism.',
    keyContrast:
      'Sautrāntika pushes momentariness to 1 instant even for matter (forcing representationalist epistemology and mental seeds bīja) and treats nirvāṇa as mere absence (abhāva); Theravāda grants rūpa 17 mind-moments (enabling direct perception), uses nānākkhaṇika-kamma instead of bīja, and insists Nibbāna is a positive unconditioned paramattha.',
    teachingBridge:
      'Use this triangular debate (Vaibhāṣika vs. Sautrāntika vs. Theravāda) to show why Theravāda occupies a distinct third Abhidharma position.',
  },
  {
    targetSuiteId: 'nagarjuna-madhyamaka',
    targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
    bridgeConcept: 'Sabhāva vs. Svabhāva & Two Truths Semantics',
    structuralParallel:
      'Both traditions deconstruct substantial personal selfhood (puggala/ātman) via conditional interdependence and employ a rigorous Two Truths distinction (sammuti/paramattha vs. saṃvṛti/paramārtha).',
    keyContrast:
      'Nāgārjuna rejects ANY ultimate irreducible natures (svabhāva) as incoherent, declaring emptiness itself empty; Theravāda retains four analytical paramatthas whose sabhāva signifies condition-dependent functional specificity (salakkhaṇa), not self-causation.',
    teachingBridge:
      'Test whether Nāgārjuna’s MMK XV refutation lands on Sarvāstivāda dravya-svabhāva rather than Buddhaghosa’s paccayāyatta sabhāva.',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Bhavaṅga vs. Ālayavijñāna & Subliminal Continuity',
    structuralParallel:
      'Both traditions confronted the exact same explanatory gap left by early Buddhism: what maintains personal-karmic continuity during deep sleep, fainting, and Nirodha-samāpatti?',
    keyContrast:
      'Yogācāra adds a 7th (kliṣṭamanas) and 8th (ālayavijñāna) consciousness running concurrently alongside active perception and storing karmic bījas, ultimately embracing cittamātra idealism; Theravāda maintains strict mind-matter dual-aspect realism (rūpa + nāma) and sequential single-track bhavaṅga.',
    teachingBridge:
      'Compare how each tradition solves Nirodha-samāpatti emergence: Yogācāra keeps subtle ālaya humming; Theravāda lets ALL citta stop and bridges via anantara-paccaya.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    bridgeConcept: 'Pabhassara Citta (AN 1.49) Hermeneutics',
    structuralParallel:
      'Both traditions treat AN 1.49’s declaration of the naturally luminous mind defiled by adventitious stains as a key canonical touchstone.',
    keyContrast:
      'Tathāgatagarbha elevates luminous mind into an innate, unconditioned Buddha-matrix already replete with awakened qualities; Theravāda’s Aṭṭhasālinī and Manorathapūraṇī interpret pabhassara citta strictly as conditioned, impermanent vipāka bhavaṅga lacking active akusala cetasikas.',
    teachingBridge:
      'One canonical verse, two radically different ontologies—ideal for teaching hermeneutical divergence.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Pre-Pramāṇa Formal Logic (Kathāvatthu & Yamaka) vs. Trairūpya',
    structuralParallel:
      'Both corpora cultivate uncompromising logical rigor against rival schools, dissecting conceptualization (paññatti vs. vikalpa/apoha) and immediate perceptual contact.',
    keyContrast:
      'Dignāga–Dharmakīrti construct an epistemological theory of pramāṇa, svabhāva/kārya inference, and svasaṃvedana (reflexive self-awareness); Theravāda Abhidhamma rejects simultaneous svasaṃvedana (since a citta cannot take itself as its own object simultaneously) and relies on Kathāvatthu’s contraposition and retrospective paccavekkhaṇa.',
    teachingBridge:
      'Ask students: "Can a knife cut itself?"—Theravāda says no (requiring a subsequent citta for introspection), whereas Dignāga says awareness illuminates itself like a lamp.',
  },
  {
    targetSuiteId: 'buddhist-modernism-reform',
    targetSuiteTitle: 'Buddhist Modernism, Colonialism & Revival',
    bridgeConcept: 'Ledi Sayadaw, Burmese Abhidhamma & Mass Vipassanā',
    structuralParallel:
      'Modern Burmese vipassanā movements (Ledi Sayadaw, Mahasi Sayadaw, U Ba Khin, Goenka, Pa-Auk Sayadaw) exported Theravāda Abhidhamma categories—kalāpas, nāmarūpa-pariccheda, and the 16 insight knowledges—to global lay audiences.',
    keyContrast:
      'While secular Buddhist modernists often strip away Abhidhamma cosmology and rebirth as medieval accretion, Burmese revivalists like Ledi Sayadaw insisted that direct vipassanā liberation relies squarely on Abhidhamma’s dynamic paramattha ontology.',
    teachingBridge:
      'Trace Goenka’s "kalāpa" language and Mahasi’s "16 ñāṇas" directly back to Visuddhimagga XIV–XXII and Ledi Sayadaw’s Paramatthadīpanī.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-matika-all-books',
    trapName: 'Assuming Dhammasaṅgaṇī Already Contains the 89/52 Closed Tallies',
    subfield: 'seven-canonical-books',
    severity: 'Lethal',
    confusedPair: 'Canonical Dhammasaṅgaṇī open lists ("ye-vā-panaka") vs. Abhidhammatthasaṅgaha closed 89/52 tallies',
    whySmartLearnersFallForIt:
      'Because modern Theravāda primers teach 89 cittas and 52 cetasikas as "the Abhidhamma," learners project those exact manual numbers back into Dhammasaṅgaṇī.',
    exactDistinction:
      'Dhammasaṅgaṇī enumerates ethical types and lists ~50+ factors plus open "ye-vā-panaka" ("or whatever other incorporeal factors arise on that occasion"); the standardized closed tallies of 89/121 cittas and 52 cetasikas were crystallized in Buddhaghosa’s Aṭṭhasālinī and Anuruddha’s Abhidhammatthasaṅgaha.',
    primarySourceDisproof: 'Dhammasaṅgaṇī §1 ("ye vā pana tasmiṃ samaye aññepi atthi paṭiccasamuppannā arūpino dhammā"); Aṭṭhasālinī 131–133.',
    quickDiagnosticTest: 'Look for the phrase "ye-vā-panaka"—it proves canonical Abhidhamma left the factor list phenomenologically open-ended.',
    argueToExposeIt: 'Cite Dhammasaṅgaṇī §1 directly to show how post-canonical systematizers closed the ye-vā-panaka sets into 52.',
  },
  {
    id: 'dist-cetana-only-kamma',
    trapName: 'Equating Presence of Cetanā with Creation of New Kamma',
    subfield: 'paramattha-vs-pannatti',
    severity: 'Classic',
    confusedPair: 'Universal Cetasika Cetanā (all 89 cittas) vs. Kammic Javana Cetanā (kusala/akusala only)',
    whySmartLearnersFallForIt:
      'From AN 6.63 ("Cetanāhaṃ bhikkhave kammaṃ vadāmi"), students infer that wherever cetanā is present, new kamma is created.',
    exactDistinction:
      'In Abhidhamma, cetanā is one of the 7 sabbacittasādhāraṇa universals present even in passive vipāka and Arahant kiriya cittas as a structural coordinator; it generates rebirth-producing kamma ONLY in mundane kusala and akusala javanas.',
    primarySourceDisproof: 'Abhidhammatthasaṅgaha II.2, IV.6–12; Aṭṭhasālinī 88.',
    quickDiagnosticTest: 'Ask: "Does an Arahant have cetanā?" Yes, in every kiriya and phala moment—yet creates zero kamma!',
    argueToExposeIt: 'Distinguish coordinating volition (present in all mind-moments) from karmically generative volition (javana kusala/akusala).',
  },
  {
    id: 'dist-hadayavatthu-dhammasangani',
    trapName: 'Crediting Dhammasaṅgaṇī with Naming Hadayavatthu',
    subfield: 'paramattha-vs-pannatti',
    severity: 'Lethal',
    confusedPair: 'Paṭṭhāna’s unnamed physical base ("yaṃ rūpaṃ nissāya") vs. Commentarial Hadayavatthu',
    whySmartLearnersFallForIt:
      'Hadayavatthu is universally listed among the 28 rūpas in Theravāda manuals.',
    exactDistinction:
      'Dhammasaṅgaṇī’s Rūpa-kaṇḍa omits hadayavatthu entirely; Paṭṭhāna carefully refers to it only functionally without naming the heart ("that materiality in dependence on which mind-element operates"); Buddhaghosa’s commentaries/Visuddhimagga explicitly identify it as hadayavatthu.',
    primarySourceDisproof: 'Dhammasaṅgaṇī §596; Paṭṭhāna I.8 (Nissaya-paccaya); Visuddhimagga XIV.60.',
    quickDiagnosticTest: 'Check whether the word "hadayavatthu" appears in Dhammasaṅgaṇī. It does not.',
    argueToExposeIt: 'Explain why the Paṭṭhāna’s careful functional wording actually leaves Theravāda open to dialogue with modern neuroscience without violating canonical text.',
  },
  {
    id: 'dist-akasa-unconditioned',
    trapName: 'Treating Space (Ākāsa-dhātu) as Unconditioned in Theravāda',
    subfield: 'paramattha-vs-pannatti',
    severity: 'Subtle',
    confusedPair: 'Sarvāstivāda Ākāśa (unconditioned asaṃskṛta) vs. Theravāda Ākāsa-dhātu (anipphanna-rūpa)',
    whySmartLearnersFallForIt:
      'Sarvāstivāda lists ākāśa alongside two cessations as three unconditioned dharmas, and English speakers think of empty space as eternal.',
    exactDistinction:
      'Theravāda insists Nibbāna is the ONLY unconditioned element (Kathāvatthu VI.6 explicitly rejects unconditioned space!); ākāsa-dhātu is merely the conditioned limiting boundary/gap (pariccheda-rūpa) between material kalāpas (and anipphanna).',
    primarySourceDisproof: 'Kathāvatthu VI.6 (Ākāsakathā); Abhidhammatthasaṅgaha VI.6–7.',
    quickDiagnosticTest: 'Count the unconditioned paramatthas in Theravāda: strictly ONE (Nibbāna).',
    argueToExposeIt: 'Cite Kathāvatthu VI.6 directly, where Theravāda refutes the view that space is asaṅkhata.',
  },
  {
    id: 'dist-hetu-general-cause',
    trapName: 'Translating Hetu-paccaya as "General Cause"',
    subfield: 'patthana-24-conditions',
    severity: 'Classic',
    confusedPair: 'Sutta/Sanskrit Hetu (reason/general cause) vs. Paṭṭhāna Hetu-paccaya (exclusively 6 mental roots)',
    whySmartLearnersFallForIt:
      'In Nyāya, Pramāṇa, and everyday Sanskrit/Pāli, hetu means "reason" or "cause."',
    exactDistinction:
      'In the Paṭṭhāna, "general condition" is paccaya, whereas hetu-paccaya refers strictly and exclusively to the 6 mental roots (lobha, dosa, moha, alobha, adosa, amoha). Hence an "ahetuka" citta still has paccayas (contact, object, proximity)—it just lacks the 6 ethical roots.',
    primarySourceDisproof: 'Paṭṭhāna I.1 (Hetu-paccaya); Abhidhammatthasaṅgaha III.5, VIII.13.',
    quickDiagnosticTest: 'Does bare eye-consciousness have causes (paccayas)? Yes (eye + form + attention). Does it have hetu-paccaya? No (it is ahetuka)!',
    argueToExposeIt: 'Use the "ahetuka yet sappaccaya" formula to break the equivocation.',
  },
  {
    id: 'dist-pacchajata-retro-origination',
    trapName: 'Confusing Pacchājāta-paccaya with Backward Origination of Past Matter',
    subfield: 'patthana-24-conditions',
    severity: 'Lethal',
    confusedPair: 'Sustaining still-present older matter (pacchājāta) vs. Creating already-ceased past events',
    whySmartLearnersFallForIt:
      '"Postnascence" sounds like a later effect reaching backward in time to create its own cause.',
    exactDistinction:
      'Pacchājāta-paccaya operates ONLY while the previously originated material kalāpa is still alive within its 17-moment lifespan—sustaining its persistence (upatthambhaka), never retroactively causing its initial arising (uppāda).',
    primarySourceDisproof: 'Paṭṭhāna I.11; Abhidhammatthasaṅgaha VIII.19; Visuddhimagga XVII.80.',
    quickDiagnosticTest: 'Can today’s consciousness condition a material kalāpa that ceased 20 moments ago via pacchājāta? Never—the matter must still be present.',
    argueToExposeIt: 'Use the Paṭṭhāna’s rain-on-earlier-sprouted-seedlings analogy: rain nourishes living crops, it doesn’t plant last month’s seed.',
  },
  {
    id: 'dist-purejata-at-patisandhi',
    trapName: 'Applying Purejāta-paccaya Between Heart-Base and Paṭisandhi-Citta',
    subfield: 'patthana-24-conditions',
    severity: 'Lethal',
    confusedPair: 'Vatthu-purejāta (from 1st bhavaṅga onward) vs. Sahajāta-aññamañña (strictly at conception/paṭisandhi)',
    whySmartLearnersFallForIt:
      'Learners memorize "heart-base conditions mind via vatthu-purejāta" and apply it automatically to all moments of life.',
    exactDistinction:
      'At the exact first instant of rebirth (paṭisandhi), hadayavatthu and paṭisandhi-citta arise SIMULTANEOUSLY—so hadayavatthu CANNOT be prenascent (purejāta) at conception! Instead, at paṭisandhi alone they condition each other via sahajāta and aññamañña; purejāta starts at the very next moment (1st bhavaṅga).',
    primarySourceDisproof: 'Paṭṭhāna (Paṭisandhi-vāra); Abhidhammatthasaṅgaha VIII.16–19.',
    quickDiagnosticTest: 'Did heart-base arise BEFORE paṭisandhi-citta? No, both arose at sub-moment 1 of life!',
    argueToExposeIt: 'Point out that paṭisandhi is the ONE exception in a material existence where mind and heart-base are mutually conascent.',
  },
  {
    id: 'dist-vippayutta-means-conflict',
    trapName: 'Interpreting Vippayutta-paccaya as "Causal Disconnect" or "Moral Friction"',
    subfield: 'patthana-24-conditions',
    severity: 'Subtle',
    confusedPair: 'Paṭṭhāna Vippayutta-paccaya (mind–matter bridge) vs. Causal non-relation / conflict',
    whySmartLearnersFallForIt:
      'Vippayutta literally means "dissociated," which sounds like lack of relation or incompatibility.',
    exactDistinction:
      'Vippayutta-paccaya is a vigorous, positive causal support relation strictly bridging ONTOLOGICALLY DISTINCT domains (nāma conditioning rūpa, or rūpa conditioning nāma) precisely because mind and matter cannot co-share an object or cognitive mode (unlike nāma–nāma sampayutta).',
    primarySourceDisproof: 'Paṭṭhāna I.19–20; Abhidhammatthasaṅgaha VIII.21.',
    quickDiagnosticTest: 'Does vippayutta-paccaya exist in the immaterial arūpaloka? No, because there is no rūpa to bridge to nāma!',
    argueToExposeIt: 'Contrast it with paccanīka (non-condition): vippayutta IS a positive paccaya, just across the mind–matter boundary.',
  },
  {
    id: 'dist-nirodha-no-anantara',
    trapName: 'Assuming Nirodha-samāpatti Breaks Anantara-paccaya Permanently',
    subfield: 'commentarial-visuddhimagga',
    severity: 'Lethal',
    confusedPair: 'Gap in physical clock-time (up to 7 days) vs. Ordinal gap in mental sequence (anantara)',
    whySmartLearnersFallForIt:
      'If consciousness shuts off completely for seven days during Nirodha-samāpatti, it seems "immediate proximity" (anantara) must fail.',
    exactDistinction:
      'In Theravāda Abhidhamma, anantara-paccaya means "zero intervening cittas" between mind-moment N and mind-moment N+1—so the pre-cessation nevasaññānāsaññāyatana javana STILL directly conditions the emergence phala-citta via anantara-paccaya across the 7-day absence of cittas!',
    primarySourceDisproof: 'Visuddhimagga XXIII.43–52; Paṭṭhāna-aṭṭhakathā.',
    quickDiagnosticTest: 'Did any consciousness arise between the last arūpa-javana and the emergence phala-citta? Zero—so they remain ordinally adjacent.',
    argueToExposeIt: 'Distinguish clock-duration from citta-sequence adjacency.',
  },
  {
    id: 'dist-pabhassara-buddha-nature',
    trapName: 'Reading Theravāda Pabhassara Citta as Eternal Buddha-Nature',
    subfield: 'cittavithi-bhavanga',
    severity: 'Subtle',
    confusedPair: 'Aṭṭhakathā Bhavaṅga gloss of AN 1.49 vs. Mahāyāna Tathāgatagarbha',
    whySmartLearnersFallForIt:
      'Both traditions quote AN 1.49 ("luminous mind defiled by adventitious stains"), and modern comparative books often harmonize them.',
    exactDistinction:
      'Buddhaghosa’s Manorathapūraṇī and Aṭṭhasālinī explicitly gloss pabhassara citta as conditioned, impermanent, resultant bhavaṅga (which is free of active akusala cetasikas, yet still samsāric and bound by latent dispositions until path-eradication)—NOT an unconditioned eternal awakened nature.',
    primarySourceDisproof: 'Manorathapūraṇī I (on AN 1.49); Aṭṭhasālinī 140.',
    quickDiagnosticTest: 'Does an unawakened person’s pabhassara citta guarantee future Nibbāna without Noble Path cutting fetters? Not in Theravāda.',
    argueToExposeIt: 'Remind students that Theravāda bhavaṅga vanishes every time a sense-object triggers an active cittavīthi.',
  },
  {
    id: 'dist-manodvara-no-concept',
    trapName: 'Thinking a Single 17-Moment Sense-Door Vīthi Cognizes Words or Objects Like "Tree"',
    subfield: 'cittavithi-bhavanga',
    severity: 'Subtle',
    confusedPair: 'Raw paramattha sense-door vīthi vs. Follow-up conceptual mind-door vīthis (tad-anuvattaka)',
    whySmartLearnersFallForIt:
      'In lived experience, opening our eyes seems to reveal "a green tree" instantaneously.',
    exactDistinction:
      'A single pañcadvāra-vīthi apprehends ONLY a raw present paramattha datum (e.g., color-patch rūpārammaṇa); recognizing shape, category ("tree"), meaning, and name requires multiple rapid subsequent mind-door processes (atīta-, samūha-, attha-, nāma-ggahaṇa).',
    primarySourceDisproof: 'Abhidhammatthasaṅgaha IV.16–19; Abhidhammatthavibhāvinī.',
    quickDiagnosticTest: 'Can pañcadvāra-vīthi take a conceptual paññatti as its object? Never—only present physical rūpa!',
    argueToExposeIt: 'Explain that everyday perception feels unified only because millions of cittas cycle per second.',
  },
  {
    id: 'dist-kalapa-is-paramattha',
    trapName: 'Counting "Kalāpa" Itself as a 29th Ultimate Material Paramattha',
    subfield: 'sabhava-momentary-ontology',
    severity: 'Subtle',
    confusedPair: '28 Constituent Rūpas (paramatthas) vs. The Kalāpa Cluster Unit (samūha-construct)',
    whySmartLearnersFallForIt:
      'Because vipassanā manuals speak constantly of "seeing kalāpas rise and fall," learners assume kalāpas are ultimate atoms.',
    exactDistinction:
      'A kalāpa is a microscopic composite bundle of 8–13 ultimate rūpas; its constituent elements (earth, water, fire, wind, color, etc.) are paramatthas, whereas the cluster as a group must itself be penetrated and broken down by vipassanā (samūha-ghana-vinibbhoga).',
    primarySourceDisproof: 'Visuddhimagga XVIII / XX; Paramatthamañjūsā.',
    quickDiagnosticTest: 'If you stop vipassanā while perceiving solid tiny particles (kalāpas) without dissecting them into the 4 elements, you are still inside samūha-ghana.',
    argueToExposeIt: 'Quote Visuddhimagga XX: sammasana must dissect material groups into their component primaries.',
  },
  {
    id: 'dist-paravadin-confusion',
    trapName: 'Confusing the Paravādin’s Opening Thesis in Kathāvatthu with Theravāda Orthodoxy',
    subfield: 'kathavatthu-logic',
    severity: 'Classic',
    confusedPair: 'Sakavādin (Theravādin questioner) vs. Paravādin (sectarian respondent answering "Āmantā / Yes")',
    whySmartLearnersFallForIt:
      'Every Kathāvatthu section opens with a bold proposition ("The person is known in the ultimate sense? Yes!"), and inexperienced readers mistake that opening "Yes" for the book’s own teaching!',
    exactDistinction:
      'In the Kathāvatthu, the Sakavādin (Theravādin) asks a diagnostic question to draw out the opponent’s heresy, and the Paravādin (opponent) answers "Āmantā" ("Yes")—whereupon the Sakavādin systematically refutes them via Anuloma.',
    primarySourceDisproof: 'Kathāvatthu I.1; Kathāvatthu-aṭṭhakathā 1–10.',
    quickDiagnosticTest: 'Remember: the speaker who opens by affirming puggala, sarvam asti, or antarābhava is ALWAYS the opponent being cross-examined.',
    argueToExposeIt: 'Show the dialogue attribution commentary from Pañcappakaraṇaṭṭhakathā identifying each Paravādin sect.',
  },
  {
    id: 'dist-antaraparinibbayin-bardo',
    trapName: 'Reading Canonical "Antarāparinibbāyin" as Proof of Theravāda Antarābhava',
    subfield: 'kathavatthu-logic',
    severity: 'Subtle',
    confusedPair: 'Intermediate limbo state (antarābhava) vs. Early-half Pure Abode attainment (antarāparinibbāyin)',
    whySmartLearnersFallForIt:
      'Sarvāstivādins themselves cited the "antarāparinibbāyin" (one of 5 types of Non-Returner) as scriptural proof of an intermediate existence.',
    exactDistinction:
      'Theravāda (Kv VIII.2 and commentaries on AN 7.52) interprets antarāparinibbāyin not as attaining Nibbāna in a ghostly bardo between lives, but as attaining Arahantship immediately after rebirth in the Pure Abodes (Aviha heaven) before the midpoint of that lifespan.',
    primarySourceDisproof: 'Kathāvatthu VIII.2; Manorathapūraṇī on AN 7.52; Visuddhimagga XXIII.',
    quickDiagnosticTest: 'Ask how Theravāda classifies all 5 Anāgāmins without admitting an intermediate realm: all 5 are reborn directly into Suddhāvāsa Pure Abodes.',
    argueToExposeIt: 'Compare the Sarvāstivāda literalist reading (bardo) with Theravāda’s temporal-midpoint reading.',
  },
  {
    id: 'dist-uppada-dhamma-magga',
    trapName: 'Assuming Magga-Citta Occurs Repeatedly Like Jhāna',
    subfield: 'commentarial-visuddhimagga',
    severity: 'Classic',
    confusedPair: 'Magga-citta (strictly once per Noble stage) vs. Phala-samāpatti (repeatable meditative fruition)',
    whySmartLearnersFallForIt:
      'Because Anāgāmins and Arahants enter supramundane peace repeatedly, people assume they repeatedly enter "the Path."',
    exactDistinction:
      'Each of the four lokuttara magga-cittas arises strictly ONCE for a single mind-moment in an individual’s history to sever its assigned fetters; what an Ariya re-enters repeatedly for hours is their achieved Phala (fruition-attainment, phala-samāpatti).',
    primarySourceDisproof: 'Visuddhimagga XXIII.1–15; Abhidhammatthasaṅgaha IV.24, IX.21.',
    quickDiagnosticTest: 'Can an Arahant re-enter Arahatta-magga next Tuesday? No—only Arahatta-phala-samāpatti.',
    argueToExposeIt: 'Use the surgical analogy: you perform an amputation once (magga), then enjoy healed health indefinitely (phala).',
  },
  {
    id: 'dist-sukkhavipassaka-no-jhana',
    trapName: 'Claiming Dry-Insight (Sukkhavipassaka) Awakening Lacks Jhāna Factors Altogether',
    subfield: 'commentarial-visuddhimagga',
    severity: 'Lethal',
    confusedPair: 'Prior mundane jhāna mastery (samathayānika) vs. Intrinsic 1st-jhāna factors inside lokuttara magga-citta',
    whySmartLearnersFallForIt:
      'Modern debates pit "jhāna" against "dry vipassanā," leading learners to think dry-insight practitioners awaken without any jhāna factors at all.',
    exactDistinction:
      'While a sukkhavipassaka skips prior *mundane* rūpa/arūpa jhāna absorptions, at the exact instant of lokuttara magga-citta their path consciousness STILL possesses the five supramundane first-jhāna factors (vitakka, vicāra, pīti, sukha, ekaggatā) taking Nibbāna as object.',
    primarySourceDisproof: 'Abhidhammatthasaṅgaha I.27–29; Visuddhimagga XXI.111; Paramatthamañjūsā.',
    quickDiagnosticTest: 'Which of the 40 lokuttara cittas does a dry-insight practitioner attain? Specifically the 1st-jhāna magga and phala.',
    argueToExposeIt: 'This resolves the apparent clash between suttas requiring sammā-samādhi and dry-insight lineages.',
  },
  {
    id: 'dist-ledi-anti-abhidhamma',
    trapName: 'Misreading Ledi Sayadaw’s Critique of Vibhāvinī-ṭīkā as Anti-Abhidhamma Modernism',
    subfield: 'commentarial-visuddhimagga',
    severity: 'Subtle',
    confusedPair: 'Critique of medieval 12th-c. ṭīkā formulations vs. Rejection of canonical Abhidhamma',
    whySmartLearnersFallForIt:
      'Hearing that Ledi Sayadaw attacked a classic commentary and taught laypeople directly makes him sound like a Protestantized Sutta-only modernist.',
    exactDistinction:
      'Ledi Sayadaw’s Paramatthadīpanī critiqued Sumaṅgala’s Vibhāvinī-ṭīkā strictly from WITHIN rigorous canonical Abhidhamma fidelity—using Paṭṭhāna, Yamaka, and Dhammasaṅgaṇī to purge subtle reifications of sabhāva and ṭhiti.',
    primarySourceDisproof: 'Paramatthadīpanī (1897); Paṭṭhānuddesa-dīpanī; Niyama-dīpanī.',
    quickDiagnosticTest: 'Ask who wrote the Paṭṭhānuddesa-dīpanī championing the 24 conditions for modern meditators: Ledi Sayadaw himself.',
    argueToExposeIt: 'Contrast Ledi Sayadaw’s canonical Abhidhamma revival with secular modernists who dismiss Abhidhamma.',
  },
  {
    id: 'dist-arammanadhipati-dosa',
    trapName: 'Including Hatred-Rooted (Dosa-mūla) Cittas Under Ārammaṇādhipati-paccaya',
    subfield: 'patthana-24-conditions',
    severity: 'Lethal',
    confusedPair: 'Obsessive intense hatred (dosa) vs. Technical Ārammaṇādhipati (cherished object-predominance)',
    whySmartLearnersFallForIt:
      'Psychologically, an intense enemy can dominate all your thoughts, sounding like "object predominance."',
    exactDistinction:
      'In the Paṭṭhāna, ārammaṇādhipati requires esteeming/prizing the object (garuṃ katvā)—which occurs only in greed-rooted (lobha-mūla) craving, wholesome reverence, or supramundane devotion to Nibbāna, NEVER in dosa-mūla or moha-mūla cittas!',
    primarySourceDisproof: 'Paṭṭhāna I.3 (Ārammaṇādhipati); Abhidhammatthasaṅgaha VIII.15.',
    quickDiagnosticTest: 'Do you prize and cherish a hated enemy as an object of attraction? No—so hatred has ārammaṇa-paccaya, NOT ārammaṇādhipati!',
    argueToExposeIt: 'Explain how Abhidhamma restricts ārammaṇādhipati strictly to positively valorized (coveted or revered) objects.',
  },
  {
    id: 'dist-dhatukatha-nibbana',
    trapName: 'Locating Nibbāna Inside the Five Aggregates (Khandhas) or Outside All Āyatanas',
    subfield: 'seven-canonical-books',
    severity: 'Subtle',
    confusedPair: 'Nibbāna as khandha-vimutta (outside 5 khandhas) vs. Included in Dhammāyatana / Dhammadhātu',
    whySmartLearnersFallForIt:
      'Students either lump everything real into the 5 aggregates, or assume Nibbāna is so transcendent it cannot appear in the 12 sense-bases.',
    exactDistinction:
      'Dhātukathā proves that Nibbāna is strictly EXCLUDED from the 5 khandhas (which contain only conditioned phenomena), yet INCLUDED within dhammāyatana (mind-object base) and dhammadhātu (mind-object element) because Nibbāna can be directly cognized by supramundane mind!',
    primarySourceDisproof: 'Dhātukathā Ch. 1; Vibhaṅga Ch. 2–3; Abhidhammatthasaṅgaha VII.34–40.',
    quickDiagnosticTest: 'Run the 3-grid check on Nibbāna: Khandhas = 0; Āyatanas = 1 (dhammāyatana); Dhātus = 1 (dhammadhātu).',
    argueToExposeIt: 'Show how this single Dhātukathā theorem reconciles transcendence (beyond conditioned aggregates) with direct knowability (object of mind).',
  },
];
