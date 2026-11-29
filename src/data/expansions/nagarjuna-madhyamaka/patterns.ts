import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Tri-Temporal Dissolution (Traikālya-parīkṣā)',
    subfield: 'svabhava-critique-mmk',
    mechanics:
      'Slices any supposed intrinsic process (motion, production, origination, destruction) across past (already happened), future (not yet happened), and present (defined circularly by the process), proving no intrinsic locus exists.',
    canonicalExamples: [
      'MMK 2.1–6 (gata, agata, gamyamāna in motion)',
      'MMK 7.14–16 (arising of arisen, unarisen, currently arising)',
      'Vaidalyaprakaraṇa (refutation of Nyāya proof before/during/after conclusion)',
    ],
    recognitionCue: 'Look for three exhaustive temporal partitions where two are disqualified and the third collapses into double-counting.',
    teachingHook: 'Ask: "Does medicine cure an already-cured person, a not-yet-sick person, or a currently-being-cured person?"',
    linkedConceptIds: ['mmk2-motion-triad', 'vaidalya-sixteen-padarthas'],
  },
  {
    name: 'Identity vs. Difference Binary Exhaustion (Ekatva–Anyatva)',
    subfield: 'svabhava-critique-mmk',
    mechanics:
      'Tests whether two putatively intrinsic entities (fire/fuel, mover/motion, self/aggregates, cause/effect) are identical or strictly distinct—showing identity collapses their duality while strict difference destroys their relation.',
    canonicalExamples: [
      'MMK 10.1–15 (fire and fuel)',
      'MMK 18.1 (Ātman and skandhas)',
      'MMK 2.18–21 (mover and motion)',
    ],
    recognitionCue: 'Any argument opening with "If A and B were identical... if A and B were wholly different..."',
    teachingHook: 'The classic Madhyamaka pincer: sameness erases relation; radical otherness severs dependence.',
    linkedConceptIds: ['mmk18-atman-skandha-analysis', 'mmk2-motion-triad'],
  },
  {
    name: 'Symmetrical Mirroring of Conditioned Marks',
    subfield: 'svabhava-critique-mmk',
    mechanics:
      'Exposes hidden infinite regresses whenever an opponent posits a secondary real property (like "arising," "endurance," or "cessation" as independent saṃskṛtalakṣaṇas in MMK 7) to explain conditionedness.',
    canonicalExamples: [
      'MMK 7.1–3 (if arising is conditioned, it needs an arising-of-arising)',
      'VV 31–32 (pramāṇa requiring a meta-pramāṇa)',
    ],
    recognitionCue: 'Whenever an opponent invents a metaphysical glue or super-characteristic to explain how X happens.',
    teachingHook: 'Ask "Who watches the watchman?"—and remember Nāgārjuna cuts off both infinite regress and arbitrary self-exemption.',
    linkedConceptIds: ['pramana-infinite-regress', 'hetu-vs-pratyaya-mmk1'],
  },
  {
    name: 'Reciprocal Co-Constitution Collapse (Parasparāpekṣā)',
    subfield: 'vigrahavyavartani-epistemology',
    mechanics:
      'Demonstrates that paired opposites or correlatives (long/short, father/son, pramāṇa/prameya, agent/action) cannot pre-exist their relation, refuting intrinsic svabhāva in either pole.',
    canonicalExamples: [
      'Vigrahavyāvartanī 46–51 (pramāṇa and prameya like father and son)',
      'MMK 8.12 (agent and action depend mutually)',
      'MMK 10.8–11 (fire and fuel)',
    ],
    recognitionCue: 'Any pair where A’s very definition presupposes B and B’s definition presupposes A.',
    teachingHook: 'Hold up two playing cards leaning together: remove either one and both fall—neither stands by svabhāva.',
    linkedConceptIds: ['pramana-prameya-mutual-dependence', 'svabhava-three-marks'],
  },
  {
    name: 'Illusion-Cures-Illusion Conventional Efficacy',
    subfield: 'vigrahavyavartani-epistemology',
    mechanics:
      'Answers essentialist charges of self-refutation by showing that empty conventional phenomena (words, arguments, medicine, conjured guards) interact causally with other empty phenomena without requiring intrinsic essence.',
    canonicalExamples: [
      'Vigrahavyāvartanī 22–28 (nirmāṇa stopping nirmāṇa; mirage warning)',
      'Ratnāvalī 2.10–15 (magical elephant illusion and medicinal remedies)',
    ],
    recognitionCue: 'Whenever an opponent says "If X is empty, X cannot do Y," check for the hidden assumption that efficacy needs svabhāva.',
    teachingHook: 'A dream tiger still wakes a dreamer; an empty argument still cures essentialism.',
    linkedConceptIds: ['magical-emanation-speech', 'svavacanavirodha-self-refutation'],
  },
  {
    name: 'Therapeutic Pragmatism Over Dogma (No-Thesis Strategy)',
    subfield: 'vigrahavyavartani-epistemology',
    mechanics:
      'Disarms opponents trying to trap Madhyamaka into defending an alternative metaphysical counter-system by explicitly disclaiming any svabhāva-positing pratijñā while still ruthlessly exposing incoherence.',
    canonicalExamples: [
      'Vigrahavyāvartanī 29 ("nāsti ca mama pratijñā")',
      'Catuḥśataka 16.25 ("no fault can be pinned on one who holds neither existence, non-existence, nor both")',
    ],
    recognitionCue: 'Opponent asks "Well then, what is YOUR ultimate metaphysical entity?" and the Mādhyamika refuses the bait.',
    teachingHook: 'A doctor curing a fever does not replace fever with a "new super-temperature"; health is the absence of fever.',
    linkedConceptIds: ['vigraha-no-thesis', 'sunyata-of-sunyata'],
  },
  {
    name: 'Stratification Without Two-World Dualism',
    subfield: 'two-truths-ethics',
    mechanics:
      'Distinguishes conventional validity (tathyasaṃvṛti) from illusion (mithyāsaṃvṛti) inside the conventional domain while identifying ultimate truth (paramārtha) strictly as the empty mode of being of that very conventional domain.',
    canonicalExamples: [
      'MMK 24.8–10 & 25.19–20',
      'Madhyamakāvatāra 6.23–28',
      'Bodhicaryāvatāra 9.2',
    ],
    recognitionCue: 'Both "everything is empty ultimately" and "empirically water quenches thirst while mirages do not" are asserted simultaneously.',
    teachingHook: 'Two truths = two epistemic perspectives on ONE dependently arisen field, never two geographical realms.',
    linkedConceptIds: ['two-truths-samvrti-paramartha', 'tathya-vs-mithya-samvrti', 'mmk25-nirvana-samsara-identity'],
  },
  {
    name: 'Emptiness as Moral & Political Activator',
    subfield: 'two-truths-ethics',
    mechanics:
      'Turns non-essentialism into concrete social reform and personal altruism: because power, wealth, caste, and suffering lack rigid intrinsic permanence, hoarding and retributive cruelty are irrational and suffering is remediable.',
    canonicalExamples: [
      'Ratnāvalī Ch. 4 (hospitals, prisoner rehabilitation, food relief)',
      'Bodhicaryāvatāra 8.90–140 (parātma-samatā / parivartana)',
    ],
    recognitionCue: 'Ethical imperatives derived explicitly from anātman / śūnyatā rather than divine command or egoistic contract.',
    teachingHook: 'If poverty or character were fixed svabhāva, social reform would be impossible; emptiness means suffering can be changed.',
    linkedConceptIds: ['ratnavali-royal-ethics', 'paratma-samata-argument'],
  },
  {
    name: 'Pure Cancellation Guardrail (Prasajya Discipline)',
    subfield: 'catuskoti-negation-logic',
    mechanics:
      'Systematically blocks the slide from negating one metaphysical pole ("not existent") to affirming its opposite ("therefore non-existent") or a mystical fourth entity ("neither-nor" as a thing) by keeping negation strictly non-implicative.',
    canonicalExamples: [
      'MMK 1.1 (four-corner causation)',
      'MMK 22.11 ("not empty, not non-empty, not both, not neither")',
      'Candrakīrti, Prasannapadā Ch. 1 on Bhāviveka',
    ],
    recognitionCue: 'Whenever a student asks "If you reject A and reject ¬A, aren’t you contradicting yourself or inventing a mystery?", check for paryudāsa smuggled in.',
    teachingHook: 'Prasajya sweeps the desk clean; paryudāsa merely swaps one paperweight for another.',
    linkedConceptIds: ['prasajya-vs-paryudasa', 'presupposition-failure-semantics'],
  },
  {
    name: 'Antidote Self-Dissolution (Śūnyatāśūnyatā Reflex)',
    subfield: 'catuskoti-negation-logic',
    mechanics:
      'Turns the emptiness critique back upon the concept of "emptiness" itself so the therapeutic medicine cannot ossify into an eternalist dogma or fifth dṛṣṭi.',
    canonicalExamples: [
      'MMK 13.7–8 (emptiness as exit of all views)',
      'MMK 24.11 (misgrasped snake simile)',
      'Madhyamakāvatāra 6.185–186 (sixteen emptinesses culminating in emptiness of emptiness)',
    ],
    recognitionCue: 'Statements warning that clinging to emptiness is worse than clinging to existence.',
    teachingHook: 'Two sticks rubbed together to make fire end up burning both sticks.',
    linkedConceptIds: ['sunyata-of-sunyata', 'snake-grasping-simile', 'prapancopasama'],
  },
  {
    name: 'Opponent’s-Own-Rules Judo (Paraprasiddha Prasaṅga)',
    subfield: 'aryadeva-prasangika-svatantrika',
    mechanics:
      'Refuses to enter a debate with shared intrinsic premises; instead adopts the opponent’s own definitions, logic, and examples temporarily to expose internal inconsistency.',
    canonicalExamples: [
      'Buddhapālita on MMK 1.1 against Sāṃkhya',
      'Candrakīrti turning Dignāga’s ubhayasiddha rule against Bhāviveka (Prasannapadā Ch. 1)',
    ],
    recognitionCue: 'The Mādhyamika asks "By YOUR own rule X, doesn’t Y follow—which you yourself reject?"',
    teachingHook: 'Candrakīrti beats Bhāviveka using Dignāga’s own logic textbook without signing onto Dignāga’s ontology.',
    linkedConceptIds: ['buddhapalita-prasanga-method', 'paramarthatah-qualification'],
  },
  {
    name: 'Unanalyzed-Convention vs. Meta-Epistemic Overreach',
    subfield: 'candrakirti-prasannapada-avatara',
    mechanics:
      'Defends ordinary practical knowledge (pots, fire, four worldly pramāṇas) precisely by shielding it from philosophical attempts to ground it in svalakṣaṇas, paratantra, or autonomous syllogisms.',
    canonicalExamples: [
      'Prasannapadā Ch. 1 (four worldly pramāṇas over Dignāga’s two)',
      'Madhyamakāvatāra 6.31–35 (cowherds vs. metaphysicians)',
      'Madhyamakāvatāra 6.158–166 (chariot as avicāraramaṇīya)',
    ],
    recognitionCue: 'Candrakīrti defending everyday speech against Buddhist logicians and idealists alike.',
    teachingHook: 'Metaphysicians break ordinary life trying to give it an ironclad foundation it never needed.',
    linkedConceptIds: ['lokaprasiddha-worldly-convention', 'candrakirti-four-pramanas'],
  },
  {
    name: 'Parity of External Object and Consciousness',
    subfield: 'candrakirti-prasannapada-avatara',
    mechanics:
      'Dismantles Yogācāra asymmetry ("external matter is unreal, mind is really existent as paratantra") by showing cognition and its object co-depend equally: neither exists ultimately, and both function equally conventionally.',
    canonicalExamples: [
      'Madhyamakāvatāra 6.45–71 (dream analogy cuts both ways)',
      'Bodhicaryāvatāra 9.11–16 (if illusion is mind, who sees mind?)',
    ],
    recognitionCue: 'Whenever an idealist cites dreams or hallucinations to elevate consciousness above external objects.',
    teachingHook: 'In a dream, the dreaming observer and the dream tiger vanish together upon waking—the observer isn’t made of real concrete.',
    linkedConceptIds: ['candrakirti-critique-paratantra', 'candrakirti-sevenfold-chariot'],
  },
  {
    name: 'Anti-Reflexive Action Rule (Svakriyā-virodha)',
    subfield: 'santideva-ethical-madhyamaka',
    mechanics:
      'Applies the grammatical/causal impossibility of an entity acting directly on itself (knife cutting itself, fingertip touching itself, eye seeing itself) to dismantle self-certifying pramāṇas and Yogācāra svasaṃvedana.',
    canonicalExamples: [
      'Vigrahavyāvartanī 34–39 (lamp)',
      'Madhyamakāvatāra 6.72–76 (sword/eye/memory)',
      'Bodhicaryāvatāra 9.18–25 (sword, lamp, bamboo, rat-bite memory)',
    ],
    recognitionCue: 'Classic triad of analogies: sword blade, lamp flame, and fingertip.',
    teachingHook: 'Notice the remarkable 600-year continuity of this pattern from Nāgārjuna’s VV to Candrakīrti to Śāntideva.',
    linkedConceptIds: ['candrakirti-critique-svasamvedana', 'santideva-refutation-svasamvedana'],
  },
  {
    name: 'Continuum Parity Against Egoistic Partiality',
    subfield: 'santideva-ethical-madhyamaka',
    mechanics:
      'Exploits the internal temporal division of a single person’s karmic stream ("present me" vs. "old-age me") to prove that caring across momentary aggregates already crosses non-identical bundles—leaving zero rational barrier against caring for others’ bundles.',
    canonicalExamples: [
      'Bodhicaryāvatāra 8.95–103 (future self, hand-and-foot analogy, ownerless pain)',
      'Śikṣāsamuccaya Ch. 1 (dedicating body and merit to all streams)',
    ],
    recognitionCue: 'Any move comparing diachronic self-concern ("me tomorrow") with synchronic altruism ("my neighbor today").',
    teachingHook: 'If caring for "80-year-old me" is rational without an enduring soul, caring for "my neighbor" follows by the exact same logic.',
    linkedConceptIds: ['paratma-samata-argument', 'santideva-paratma-parivartana'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'buddhavacana-nikayas',
    targetSuiteTitle: 'Buddhavacana & Nikāya–Āgama Core',
    bridgeConcept: 'Kaccānagotta Sutta (SN 12.15) & Middle Way Beyond Being/Non-Being',
    structuralParallel:
      'MMK 15.7 explicitly cites the Buddha’s Kātyāyanāvavāda ("this world rests upon the duality of existence and non-existence") as the canonical anchor for rejecting both eternalism (astitva) and nihilism (nāstitva).',
    keyContrast:
      'Early Nikāyas primarily deconstruct the person (pudgala-nairātmya) and avoid speculative avyākata questions, whereas Nāgārjuna extends anātman universally to every dharma (dharma-nairātmya) via systematic reductio.',
    teachingBridge:
      'Present Nāgārjuna not as inventing a new Mahāyāna religion, but as fiercely defending SN 12.15 against Abhidharma essentialism.',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Svabhāva (Intrinsic Nature) & Tri-Temporal Existence',
    structuralParallel:
      'Sarvāstivāda’s Abhidharma systematized 75 real dharmas each defined by an immutable svabhāva existing across past, present, and future (sarvam asti)—supplying the exact foil for MMK Chs. 1, 7, 15, and 19.',
    keyContrast:
      'For Vaibhāṣikas, svabhāva guarantees causal order and dharma taxonomy; for Nāgārjuna (MMK 15.2, 24.20), svabhāva makes causal change and the Four Noble Truths impossible.',
    teachingBridge:
      'Teach MMK Ch. 1 and Ch. 15 directly after Vaibhāṣika svabhāva/kāritra—Nāgārjuna’s sharp edge only clicks when you see the opponent he is carving.',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Prajñaptisat Nominalism & Anti-Atomist Deconstruction',
    structuralParallel:
      'Both Sautrāntika and Madhyamaka wield nominalism (prajñapti) to dismantle Vaibhāṣika prāpti, conditioned marks (MMK 7 // AKBh 2.46), wholes, and unconditioned space/nirvāṇa as real dravyas.',
    keyContrast:
      'Sautrāntika stops reduction at irreducible momentary point-instants (svalakṣaṇas / bīja-streams) that remain dravyasat; Madhyamaka pushes nominalism all the way down—even moments and conditions are empty (upādāya prajñapti).',
    teachingBridge:
      'Frame Sautrāntika as the halfway house: they empty wholes and dissociated factors, while Nāgārjuna and Āryadeva empty the remaining momentary bricks too.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    bridgeConcept: 'Śāntarakṣita–Kamalaśīla Yogācāra–Svātantrika Synthesis',
    structuralParallel:
      'Building directly on Bhāviveka’s Svātantrika use of Dignāgan inference and paramārthataḥ, Śāntarakṣita’s Madhyamakālaṃkāra synthesizes conventional Yogācāra (including svasaṃvedana!) with ultimate Madhyamaka emptiness.',
    keyContrast:
      'Candrakīrti and Śāntideva reject even conventional svasaṃvedana and conventional mind-only, whereas Śāntarakṣita adopts both conventionally while arguing ultimate niḥsvabhāvatā via "neither one nor many" (ekānekaviyoga).',
    teachingBridge:
      'Use this contrast to prevent collapsing "Svātantrika" into Bhāviveka alone—show both Bhāviveka’s Sautrāntika-Svātantrika and Śāntarakṣita’s Yogācāra-Svātantrika.',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
    bridgeConcept: 'Kumārajīva’s Sanlun & Zhiyi’s Threefold Truth (Santai)',
    structuralParallel:
      'Kumārajīva’s translations of MMK (Zhonglun), Śataśāstra, and Dvādaśamukha founded Chinese Sanlun ("Three Treatises") Madhyamaka, and Zhiyi explicitly drew MMK 24.18’s equation into Tiantai’s Threefold Truth (Empty, Provisional, Middle).',
    keyContrast:
      'Indo-Tibetan Prāsaṅgika treats emptiness strictly via prasajya negation without metaphysical harmony-totalities, whereas Tiantai and Huayan unfold MMK 24.18 into dynamic mutual inclusion (yuanrong / shishi wuai).',
    teachingBridge:
      'Trace MMK 24.18’s journey from Sanskrit "prajñaptir upādāya" to Kumārajīva’s Chinese "jiaming" (provisional designation) and Zhiyi’s Threefold Truth.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan, Seon & Zen Philosophy',
    bridgeConcept: 'Prapañcopaśama, No-Thesis & Non-Duality of Saṃsāra/Nirvāṇa',
    structuralParallel:
      'MMK 25.19–20 (non-duality of saṃsāra and nirvāṇa) and VV 29 ("no thesis") directly nourish Chan’s suspicion of conceptual reification and kōan-style dismantling of binary views (P vs. ¬P).',
    keyContrast:
      'Indian Madhyamaka works through exhaustive dialectical reasoning (yukti) and scholastic commentary, whereas classical Chan often compresses tetralemma exhaustion into abrupt paradoxical dialogue and embodied practice.',
    teachingBridge:
      'Compare Nāgārjuna’s snake simile (MMK 24.11) with Chan warnings against "clinging to emptiness as a nest."',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    bridgeConcept: 'Rangtong Madhyamaka, Object of Negation (Dgag Bya) & Candrakīrti’s Supremacy',
    structuralParallel:
      'Tibetan scholasticism canonized Candrakīrti’s Prāsaṅgika as the pinnacle of Madhyamaka view, sparking intense debate among Tsongkhapa, Gorampa, and Mipham over prasajya negation, conventional pramāṇas, and BCA 9.2 ("buddher agocaraḥ").',
    keyContrast:
      'Dolpopa’s Shentong ("other-emptiness") treats ultimate buddha-nature as non-empty of its own luminous qualities, directly opposing Nāgārjuna/Candrakīrti’s Rangtong ("self-emptiness," where emptiness itself is empty).',
    teachingBridge:
      'Show how virtually every major Tibetan debate (Tsongkhapa vs. Gorampa; Rangtong vs. Shentong) is an exegetical battle over MMK, MA 6, and BCA 9.',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Semantics of Catuṣkoṭi, Grounding & Parfitian Altruism',
    structuralParallel:
      'Contemporary analytic philosophy engages Madhyamaka on anti-foundationalism (Westerhoff, Garfield), paraconsistent dialetheism vs. presupposition-failure semantics (Priest vs. Siderits/Ruegg), and Śāntideva’s anticipation of Parfitian personal-identity reductionism.',
    keyContrast:
      'Analytic reconstructions often formalize Madhyamaka solely as semantics or metaphysics, whereas Nāgārjuna, Candrakīrti, and Śāntideva treat dialectical analysis as soteriological therapy for kleśas and bodhisattva compassion.',
    teachingBridge:
      'Pair Garfield & Priest’s dialetheic reading with Westerhoff’s non-essentialist relationalism to model rigorous philosophical disagreement.',
  },
  {
    targetSuiteId: 'engaged-buddhism-ecophilosophy',
    targetSuiteTitle: 'Engaged Buddhism, Peace Ethics & Eco-Dharma',
    bridgeConcept: 'Ratnāvalī Welfare Ethics & Interdependence Without Boundaries',
    structuralParallel:
      'Nāgārjuna’s Ratnāvalī social welfare policies and Śāntideva’s dissolution of ego-boundaries (BCA 8) provide the classical doctrinal engine for contemporary Engaged Buddhism’s critique of structural violence and ecological alienation.',
    keyContrast:
      'Modern eco-Buddhism sometimes romanticizes "interconnection" into an organic cosmic holism, whereas strict Madhyamaka insists relational interdependence (pratītyasamutpāda) empties even "the cosmic whole" of svabhāva.',
    teachingBridge:
      'Challenge students to ground eco-dharma in Ratnāvalī Ch. 4 and BCA 8 without turning "Nature" into a new Brahmanical svabhāva.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-sunyata-nihilism',
    trapName: 'Equating Śūnyatā With Cosmic Nothingness (Nihilism)',
    subfield: 'svabhava-critique-mmk',
    severity: 'Classic',
    confusedPair: 'Empty of svabhāva (niḥsvabhāva) vs. Non-existent (abhāva / asat)',
    whySmartLearnersFallForIt:
      'The English word "emptiness" suggests an empty vacuum, and MMK’s relentless negations of causation, motion, and nirvāṇa look at first glance like universal denial.',
    exactDistinction:
      'Nāgārjuna explicitly equates śūnyatā with pratītyasamutpāda (MMK 24.18) and refutes non-existence (abhāva) just as fiercely as intrinsic existence (MMK 15.10–11, 25.7–8). Things exist conventionally precisely because they lack svabhāva.',
    primarySourceDisproof: 'MMK 24.14–19 & 15.10–11 ("assertion of non-existence is nihilism").',
    quickDiagnosticTest: 'Ask: "In MMK 24.18, what is emptiness said to be identical to?" If the answer isn’t dependent origination and dependent designation, nihilism crept in.',
    argueToExposeIt: 'Point out MMK 24.19: if emptiness meant non-existence, then nothing could arise, cease, or be liberated—the exact opposite of Nāgārjuna’s conclusion.',
  },
  {
    id: 'dist-svabhava-causal-power',
    trapName: 'Confusing Conditioned Dharmas With Unconditioned Svabhāva',
    subfield: 'svabhava-critique-mmk',
    severity: 'Subtle',
    confusedPair: 'Abhidharma svalakṣaṇa (conditioned specific characteristic) vs. MMK 15.2 svabhāva (unfabricated & non-dependent)',
    whySmartLearnersFallForIt:
      'Sarvāstivāda Abhidharma uses "svabhāva" for fleeting conditioned dharmas like heat or consciousness; learners assume Nāgārjuna accepts Abhidharma’s looser definition.',
    exactDistinction:
      'In MMK 15.1–2, Nāgārjuna forces the concept to its strict logical limit: genuine svabhāva must be akṛtrima (unproduced by causes) and nirapekṣa (non-dependent). Thus a "conditioned dharma with svabhāva" is an oxymoron.',
    primarySourceDisproof: 'MMK 15.1–2 ("The arising of intrinsic nature through causes and conditions is illogical").',
    quickDiagnosticTest: 'Test any candidate "essence": "Is it produced or sustained by anything else?" If yes, it fails MMK 15.2.',
    argueToExposeIt: 'Ask why Nāgārjuna uses heat in fire (MMK 15.2 commentarial example) to prove even classic dharma marks fail the svabhāva test.',
  },
  {
    id: 'dist-mmk2-zeno-stasis',
    trapName: 'Reading MMK Ch. 2 Motion Critique as Parmenidean Stasis',
    subfield: 'svabhava-critique-mmk',
    severity: 'Subtle',
    confusedPair: 'Nāgārjuna’s critique of intrinsic motion vs. Parmenides/Zeno’s defense of motionless Being',
    whySmartLearnersFallForIt:
      'MMK 2.1’s denial of motion on gata, agata, and gamyamāna strongly resembles Zeno’s Flying Arrow paradox.',
    exactDistinction:
      'Zeno critiques plurality and motion to vindicate an unchanging One; Nāgārjuna immediately applies the identical tri-temporal critique to rest/stasis (sthiti) in MMK 2.15–17, dissolving both motion and immobility.',
    primarySourceDisproof: 'MMK 2.15–17 (deconstruction of resting / ceasing motion).',
    quickDiagnosticTest: 'Check whether the commentator thinks Nāgārjuna leaves a static timeless substance standing after motion falls.',
    argueToExposeIt: 'Cite MMK 2.15: a mover cannot rest, nor a non-mover, nor a third category—stasis collapses alongside motion.',
  },
  {
    id: 'dist-parabhava-survives',
    trapName: 'Thinking Madhyamaka Replaces Svabhāva With Parabhāva',
    subfield: 'svabhava-critique-mmk',
    severity: 'Lethal',
    confusedPair: 'Pratītyasamutpāda (mutual relational dependence) vs. Parabhāva (dependence on another entity’s svabhāva)',
    whySmartLearnersFallForIt:
      'Since Nāgārjuna denies things exist "by themselves" (svabhāva) and affirms they depend on conditions, learners guess they exist "by another" (parabhāva).',
    exactDistinction:
      'In MMK 1.3 and 15.3, Nāgārjuna explicitly rejects parabhāva: "other-essence" is defined as the svabhāva of an extrinsic other! Without any svabhāva anywhere, there is no intrinsic "other" either.',
    primarySourceDisproof: 'MMK 15.3 ("Without svabhāva, how can there be parabhāva? For parabhāva is just the svabhāva of an other").',
    quickDiagnosticTest: 'Ask: "Does Nāgārjuna affirm parabhāva in MMK 15?" Correct answer: No—both svabhāva and parabhāva fall together.',
    argueToExposeIt: 'Read MMK 1.3 and 15.3 verbatim: parabhāva is relational only in name; logically it presupposes an essential "other."',
  },
  {
    id: 'dist-nirvana-samsara-ethics',
    trapName: 'Concluding MMK 25.19–20 Means Conventional Delusion = Awakening',
    subfield: 'svabhava-critique-mmk',
    severity: 'Lethal',
    confusedPair: 'Ultimate ontological non-difference (MMK 25.19–20) vs. Conventional phenomenological/ethical identity',
    whySmartLearnersFallForIt:
      'The verse literally says "there is not the slightest difference between saṃsāra and nirvāṇa," inviting antinomian or quietist readings.',
    exactDistinction:
      'Their identity lies strictly in ultimate mode of being (both are equally empty of svabhāva, never intrinsically arisen or ceased). Conventionally, afflicted rebirth (duḥkha) and awakening remain sharply distinct, requiring the Eightfold Path.',
    primarySourceDisproof: 'MMK 24.8–10, 24.40, and 25.19–24 read in sequence with Prasannapadā Ch. 25.',
    quickDiagnosticTest: 'Ask: "Does Nāgārjuna abolish ethical restraint and practice in MMK 24–25 or Ratnāvalī?" Clearly no.',
    argueToExposeIt: 'Point to MMK 25.9: nirvāṇa is conditioned existence seen *unappropriated* (anupādāya)—the psychological/cognitive shift makes all the conventional difference.',
  },
  {
    id: 'dist-no-thesis-quietism',
    trapName: 'Interpreting VV 29 ("No Thesis") as Refusing to Argue or Assert',
    subfield: 'vigrahavyavartani-epistemology',
    severity: 'Subtle',
    confusedPair: 'Refusing an intrinsic svabhāva-positing pratijñā vs. Refusing conventional philosophical claims or reductios',
    whySmartLearnersFallForIt:
      'Taken out of context, "nāsti ca mama pratijñā" sounds like Pyrrhonian silence or refusing to hold any philosophical position at all.',
    exactDistinction:
      'In VV 29–30, Nāgārjuna clarifies that he lacks a *pratijñā* asserting intrinsically real properties of intrinsically real things; he actively uses conventional reasoning and opponent-directed reductios (VV 22–28, 31–70) to refute essentialism.',
    primarySourceDisproof: 'Vigrahavyāvartanī 22–30 & 70; Candrakīrti, Prasannapadā Ch. 1.',
    quickDiagnosticTest: 'Notice that Nāgārjuna spends 40 more verses *after* v. 29 refuting Nyāya pramāṇas—hardly silent quietism!',
    argueToExposeIt: 'Contrast VV 29 with VV 52–70: Nāgārjuna rejects holding an ultimate essentialist thesis, not making conventional dialectical counter-moves.',
  },
  {
    id: 'dist-vv-metalanguage-fix',
    trapName: 'Projecting Tarskian Metalanguage Hierarchy Onto VV 22–29',
    subfield: 'vigrahavyavartani-epistemology',
    severity: 'Lethal',
    confusedPair: 'Tarskian exemption ("my statement about emptiness is on a higher unempty level") vs. Nāgārjuna’s radical inclusion ("my own words are ALSO empty")',
    whySmartLearnersFallForIt:
      'Analytic readers trained on Russell/Tarski instinctively dodge self-reference paradoxes by excluding the statement itself from its quantifier domain.',
    exactDistinction:
      'Nāgārjuna explicitly *accepts* in VV 22 that his own negation is empty of svabhāva! He escapes self-refutation not by exempting his speech from emptiness, but by denying the opponent’s premise that causal/logical efficacy requires svabhāva.',
    primarySourceDisproof: 'Vigrahavyāvartanī 22–23 ("Indeed, my words are empty, just like a magically created person").',
    quickDiagnosticTest: 'Ask: "Does Nāgārjuna claim his thesis is an exception to emptiness?" Emphatically no.',
    argueToExposeIt: 'Quote VV 22–23: exempting one’s own words would actually *create* a svabhāva exception and destroy universal emptiness.',
  },
  {
    id: 'dist-pramana-skepticism',
    trapName: 'Mistaking VV 31–51 for Radical Anti-Empirical Skepticism',
    subfield: 'vigrahavyavartani-epistemology',
    severity: 'Subtle',
    confusedPair: 'Anti-foundationalist critique of intrinsic pramāṇas vs. Denying we can tell water from mirages conventionally',
    whySmartLearnersFallForIt:
      'Attacking perception, inference, and testimony (pramāṇas) looks identical to radical skepticism denying all knowledge.',
    exactDistinction:
      'Nāgārjuna targets the Nyāya metaphysical doctrine that pramāṇas possess *svataḥ siddhi* (intrinsic self-established warrant independent of prameyas). Conventionally, pramāṇa and prameya co-operate reliably without ultimate foundations.',
    primarySourceDisproof: 'Vigrahavyāvartanī 46–51; Candrakīrti, Prasannapadā Ch. 1 (four worldly pramāṇas).',
    quickDiagnosticTest: 'Ask whether Nāgārjuna rejects conventional perceptual distinction or only intrinsic self-grounding.',
    argueToExposeIt: 'Cite Candrakīrti’s adoption of four worldly pramāṇas right after endorsing VV’s critique of Nyāya/Dignāga foundationalism.',
  },
  {
    id: 'dist-two-truths-platonism',
    trapName: 'Two-World Platonism on Saṃvṛti and Paramārtha',
    subfield: 'two-truths-ethics',
    severity: 'Classic',
    confusedPair: 'Two epistemic/ontological perspectives on the same phenomena vs. Two separate realms (illusory Earth vs. Real Absolute)',
    whySmartLearnersFallForIt:
      'Translating saṃvṛti as "superficial illusion" and paramārtha as "Ultimate Reality" sounds just like Plato’s cave vs. Forms or Advaita’s Māyā vs. Brahman.',
    exactDistinction:
      'In Madhyamaka, paramārtha is nothing over and above the emptiness of svabhāva *of* saṃvṛti phenomena (MMK 24.18, 25.19). Removing every conventional table leaves zero "ultimate substance" behind—emptiness is a dependent quality of tables, not a separate realm.',
    primarySourceDisproof: 'MMK 24.8–10, 24.18; Madhyamakāvatāra 6.23; Bodhicaryāvatāra 9.2.',
    quickDiagnosticTest: 'Ask: "If all conventional things vanished, would paramārtha sit there by itself?" Madhyamaka answer: No (śūnyatāśūnyatā).',
    argueToExposeIt: 'Point out that MMK 13.7 explicitly states: without something empty, there could be no emptiness either.',
  },
  {
    id: 'dist-samvrti-all-false',
    trapName: 'Collapsing Tathyasaṃvṛti Into Mithyāsaṃvṛti',
    subfield: 'two-truths-ethics',
    severity: 'Subtle',
    confusedPair: 'Ultimate emptiness of all conventions vs. Equal conventional falsity of all conventions',
    whySmartLearnersFallForIt:
      'Because Candrakīrti’s first gloss on saṃvṛti is "concealment by ignorance," students infer everything inside saṃvṛti is equally false.',
    exactDistinction:
      'Madhyamakāvatāra 6.24–26 draws a sharp intra-conventional line between undamaged faculties perceiving functional objects (tathyasaṃvṛti) and defective illusions/mirages (mithyāsaṃvṛti). Only ultimate analysis finds both empty.',
    primarySourceDisproof: 'Madhyamakāvatāra 6.24–26 & Bhāṣya.',
    quickDiagnosticTest: 'Apply the thirst test: water quenches thirst (tathya), mirage does not (mithyā)—both empty ultimately.',
    argueToExposeIt: 'Remind the learner that Candrakīrti insists ordinary worldly consensus rejects mirages and double moons without needing ultimate insight.',
  },
  {
    id: 'dist-fourth-koti-mystery',
    trapName: 'Reifying the Fourth Catuṣkoṭi Lemma ("Neither P Nor ¬P") as Positive Reality',
    subfield: 'catuskoti-negation-logic',
    severity: 'Classic',
    confusedPair: 'Rejecting the fourth lemma ("not neither-P-nor-¬P") vs. Endorsing "neither P nor ¬P" as a mystical transcendent state',
    whySmartLearnersFallForIt:
      'Popular books on Buddhism regularly summarize Madhyamaka as "reality is neither existent nor non-existent," stopping at a positive 4th corner rather than negating it.',
    exactDistinction:
      'In the negative catuṣkoṭi (MMK 22.11, 25.17–18), Nāgārjuna *negates* all four corners—including the fourth! He never invites clinging to "neither existent nor non-existent" as an ultimate metaphysical category.',
    primarySourceDisproof: 'MMK 22.11 ("‘Empty’ should not be said, nor ‘non-empty,’ nor both, nor neither").',
    quickDiagnosticTest: 'Count the negations in MMK 22.11 and 25.17: there are four negations, not three negations plus a mystic fourth affirmation.',
    argueToExposeIt: 'Read MMK 22.11 aloud—explicitly including "na cobhayaṃ na cānobhayam" ("nor both, nor neither").',
  },
  {
    id: 'dist-prasajya-paryudasa-flip',
    trapName: 'Misreading Madhyamaka Negation as Paryudāsa (Implicative)',
    subfield: 'catuskoti-negation-logic',
    severity: 'Lethal',
    confusedPair: 'Prasajya-pratiṣedha (pure cancellation) vs. Paryudāsa-pratiṣedha (predicate replacement)',
    whySmartLearnersFallForIt:
      'In everyday logic and English, saying "not A" almost automatically implies "some other non-A state B" (e.g., "not arising from self" implies "arising from other").',
    exactDistinction:
      'Prāsaṅgika Madhyamaka insists all ultimate negations are prasajya: negating "arising from self" leaves zero commitment to "arising from other," and negating intrinsic existence leaves zero commitment to an absolute "Non-Existence."',
    primarySourceDisproof: 'Prasannapadā Ch. 1 (Candrakīrti on MMK 1.1 and Bhāviveka).',
    quickDiagnosticTest: 'Ask: "After negating A, does the statement imply any remaining positive counter-property in the domain?" If yes, it’s paryudāsa.',
    argueToExposeIt: 'Use the classic Sanskrit grammarian contrast: "A Brahmin does not drink liquor" (prasajya: pure prohibition) vs. "Bring a non-Brahmin" (paryudāsa: implies a Kṣatriya/Vaiśya/Śūdra).',
  },
  {
    id: 'dist-mmk18-8-contradiction',
    trapName: 'Reading MMK 18.8 Positive Tetralemma as Literal Dialetheism',
    subfield: 'catuskoti-negation-logic',
    severity: 'Lethal',
    confusedPair: 'Pedagogical/graduated upāya in MMK 18.8 vs. Literal simultaneous affirmation of P, ¬P, both, and neither',
    whySmartLearnersFallForIt:
      'MMK 18.8 literally translates: "Everything is real, not real, both real and not real, and neither real nor not real—that is the Buddhas’ teaching."',
    exactDistinction:
      'Candrakīrti (Prasannapadā 18.8) explains this as a four-stage graduated pedagogy (anuśāsana) tailored to different audiences: conventional reality for beginners, emptiness for intermediate students, Two Truths together for advanced, and prapañca-exhaustion for the ripest.',
    primarySourceDisproof: 'Candrakīrti, Prasannapadā on MMK 18.8; contrast with MMK 8.7 and 25.17.',
    quickDiagnosticTest: 'Check whether the interpreter reads MMK 18.8 sequentially by addressee or as a single flat contradiction.',
    argueToExposeIt: 'Point out that MMK 8.7 explicitly denies existent and non-existent can co-reside in one locus like light and darkness.',
  },
  {
    id: 'dist-bhaviveka-ultimate-svabhava',
    trapName: 'Caricaturing Bhāviveka as Endorsing Ultimate Svabhāva',
    subfield: 'aryadeva-prasangika-svatantrika',
    severity: 'Subtle',
    confusedPair: 'Bhāviveka’s conventional definable characteristics (and Dignāgan logic) vs. Realist belief in ultimate svabhāva',
    whySmartLearnersFallForIt:
      'Because Tibetan Prāsaṅgikas criticize Svātantrikas for accepting "conventional svalakṣaṇa," students mistakenly think Bhāviveka rejected emptiness ultimately.',
    exactDistinction:
      'Bhāviveka is thoroughly committed to ultimate emptiness (niḥsvabhāvatā)—indeed he inserts "paramārthataḥ" precisely to deny svabhāva ultimately! His dispute with Buddhapālita/Candrakīrti concerns formal inferential method and conventional intrinsic characteristics, never ultimate essence.',
    primarySourceDisproof: 'Bhāviveka, Prajñāpradīpa Ch. 1; Madhyamakahṛdayakārikā Ch. 3.',
    quickDiagnosticTest: 'Verify: Does Bhāviveka affirm svabhāva *paramārthataḥ*? Never—his syllogisms prove *niḥsvabhāvatā* ultimately.',
    argueToExposeIt: 'Cite Bhāviveka’s exact syllogism conclusion: "Ultimately, internal sense-bases do NOT arise from themselves."',
  },
  {
    id: 'dist-prasangika-rejects-all-logic',
    trapName: 'Assuming Prāsaṅgikas Reject All Valid Reasoning & Inference',
    subfield: 'aryadeva-prasangika-svatantrika',
    severity: 'Subtle',
    confusedPair: 'Rejecting autonomous Dignāgan svatantra-anumāna vs. Rejecting opponent-based inference (paraprasiddha) and worldly reason',
    whySmartLearnersFallForIt:
      'Because Candrakīrti attacks Bhāviveka’s syllogisms and Dignāga’s pramāṇas, students conclude Prāsaṅgikas reject logic altogether.',
    exactDistinction:
      'Candrakīrti explicitly accepts inferences grounded in the opponent’s own commitments (paraprasiddha-anumāna) and worldly inference (anumāna as one of four worldly pramāṇas in Prasannapadā Ch. 1). What he rejects is Dignāga’s essentialist requirement of an intrinsically established common subject (ubhayasiddha svalakṣaṇa).',
    primarySourceDisproof: 'Prasannapadā Ch. 1 (defense of paraprasiddha-anumāna and four worldly pramāṇas).',
    quickDiagnosticTest: 'Ask: "Why did Candrakīrti accept smoke-to-fire inference conventionally while rejecting Bhāviveka’s syllogism?"',
    argueToExposeIt: 'Show that Candrakīrti’s own refutation of Bhāviveka uses Dignāga’s áśrayāsiddha logic rigorously.',
  },
  {
    id: 'dist-svatantrika-single-monolith',
    trapName: 'Treating Svātantrika as a Single Homogeneous School',
    subfield: 'aryadeva-prasangika-svatantrika',
    severity: 'Lethal',
    confusedPair: 'Bhāviveka’s Sautrāntika-Svātantrika vs. Śāntarakṣita/Kamalaśīla’s Yogācāra-Svātantrika',
    whySmartLearnersFallForIt:
      'When framed purely via the MMK Ch. 1 syllogism debate, all Svātantrikas look identical.',
    exactDistinction:
      'Bhāviveka (and Jñānagarbha) affirmed conventional external objects and rejected Yogācāra mind-only and svasaṃvedana (Sautrāntika-Svātantrika), whereas Śāntarakṣita and Kamalaśīla endorsed Yogācāra mind-only and svasaṃvedana conventionally while upholding Madhyamaka ultimately (Yogācāra-Svātantrika).',
    primarySourceDisproof: 'Bhāviveka, Tarkajvālā Ch. 5 (anti-Yogācāra) vs. Śāntarakṣita, Madhyamakālaṃkāra vv. 16, 91–93.',
    quickDiagnosticTest: 'Ask: "Did Bhāviveka accept conventional cittamātra or svasaṃvedana?" No—he fiercely refuted Yogācāra!',
    argueToExposeIt: 'Contrast Tarkajvālā Ch. 5 with Madhyamakālaṃkāra to split Svātantrika cleanly into its two wings.',
  },
  {
    id: 'dist-lokaprasiddha-superstition',
    trapName: 'Equating Lokaprasiddha With Uncritical Endorsement of Popular Dogmas',
    subfield: 'candrakirti-prasannapada-avatara',
    severity: 'Subtle',
    confusedPair: 'Unexamined everyday worldly conventions (pots, chariots, promises) vs. Sectarian or philosophical theories held in society (Ātman, Īśvara, caste)',
    whySmartLearnersFallForIt:
      'Candrakīrti says Prāsaṅgikas defer to "the world" (loka), sounding like naive cultural relativism or endorsement of popular religion.',
    exactDistinction:
      'In Madhyamakāvatāra 6.25–35 and 6.166, Candrakīrti explicitly distinguishes non-analytical everyday conventions (which even cowherds agree on without metaphysical theory) from speculative Tīrthika or Abhidharma doctrines (Ātman, Creator, svalakṣaṇas), which are invalid even conventionally.',
    primarySourceDisproof: 'Madhyamakāvatāra 6.25–35 & 6.166.',
    quickDiagnosticTest: 'Ask: "Does Candrakīrti accept an eternal Ātman or Īśvara conventionally because many Indians believe in them?" No!',
    argueToExposeIt: 'Cite MA 6.25: Candrakīrti rejects non-Buddhist metaphysical entities as failing even tathyasaṃvṛti.',
  },
  {
    id: 'dist-fivefold-vs-sevenfold',
    trapName: 'Confusing Nāgārjuna’s Fivefold Search With Candrakīrti’s Sevenfold Search',
    subfield: 'candrakirti-prasannapada-avatara',
    severity: 'Lethal',
    confusedPair: 'Nāgārjuna’s 5-fold Tathāgata/self schema (MMK 22.1) vs. Candrakīrti’s 7-fold Chariot schema (MA 6.150–165)',
    whySmartLearnersFallForIt:
      'Both analyze whole/parts and self/aggregates using the chariot motif (echoing the Milindapañha and Vajirā Sutta).',
    exactDistinction:
      'MMK 22.1 (and 10.14) lists 5 relations: (1) identical, (2) different, (3) locus-in-aggregates, (4) aggregates-in-self, (5) possessor of aggregates. Candrakīrti in MA 6.150–151 adds two more: (6) mere collection (samudāya) and (7) shape/arrangement (saṃsthāna)—closing the reductionist and gestalt loopholes.',
    primarySourceDisproof: 'MMK 22.1 vs. Madhyamakāvatāra 6.150–165.',
    quickDiagnosticTest: 'Check which two items are unique to Candrakīrti’s sevenfold list: collection (6) and shape (7).',
    argueToExposeIt: 'Show why adding #6 and #7 was vital against Abhidharma reductionists and Vaiśeṣika/gestalt theorists.',
  },
  {
    id: 'dist-santideva-paratma-ego-swap',
    trapName: 'Misreading Parātma-parivartana as Trading One Ego for Another',
    subfield: 'santideva-ethical-madhyamaka',
    severity: 'Subtle',
    confusedPair: 'Self-hatred / swapping ego-boundaries vs. Dissolving the illusory "owner of pain" boundary altogether',
    whySmartLearnersFallForIt:
      'The phrase "exchanging self and other" sounds like merely switching teams so you treat the other person’s ego as your new master while neglecting yourself entirely.',
    exactDistinction:
      'In BCA 8.90–103, Śāntideva’s foundation is *equality* (parātma-samatā): pain has NO owner (duḥkhasya svāmī nāsti). Exchanging self and other is a corrective meditation that breaks ingrained self-cherishing (ātmasneha) so you respond impartially to suffering—including your own body as a dharma-instrument.',
    primarySourceDisproof: 'Bodhicaryāvatāra 8.90–103 & 8.110–139.',
    quickDiagnosticTest: 'Ask: "Does Śāntideva say my suffering isn’t worth alleviating, or that suffering has no intrinsic owner?"',
    argueToExposeIt: 'Quote BCA 8.102–103: ALL suffering without distinction is to be warded off simply because it is suffering.',
  },
  {
    id: 'dist-ratbite-svasamvedana-miss',
    trapName: 'Misinterpreting Śāntideva’s Rat-Bite Analogy (BCA 9.24)',
    subfield: 'santideva-ethical-madhyamaka',
    severity: 'Lethal',
    confusedPair: 'Inferential/associative memory of seeing via the remembered object vs. Subconscious svasaṃvedana occurring unawares',
    whySmartLearnersFallForIt:
      'Because the winter rat-bite went unnoticed until spring thunder, readers wrongly think Śāntideva concedes an unconscious perception that later surfaces.',
    exactDistinction:
      'Śāntideva’s target is Dignāga’s *necessity* premise ("memory of seeing blue is impossible unless seeing reflexively cognized itself at t1"). The rat-bite shows you can come to remember/infer "I was bitten then" solely through causal association with later symptoms (swelling at spring thunder) *without* any self-awareness of the bite at t1; likewise, remembering blue triggers associative awareness of "seeing blue" without prior svasaṃvedana.',
    primarySourceDisproof: 'Bodhicaryāvatāra 9.24 & Prajñākaramati’s Pañjikā.',
    quickDiagnosticTest: 'Ask: "What premise of Dignāga’s memory argument does BCA 9.24 break?" That memory of an experience entails prior reflexive self-awareness.',
    argueToExposeIt: 'Trace Dignāga’s PS 1.11d syllogism alongside BCA 9.23–24 so the exact target of the rat-bite counterexample is crystal clear.',
  },
];
