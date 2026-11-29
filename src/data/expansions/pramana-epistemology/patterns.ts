import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Epistemic-Ontological Co-Variation (Two Objects → Two Instruments)',
    subfield: 'two-pramana-dualism',
    mechanics:
      'Whenever an opponent proposes a third or fourth independent pramāṇa (testimony, analogy, presumption, absence), Dignāga demands to see a third irreducible object-kind (*prameya*) distinct from unique particular and conceptual universal; failing that, the extra pramāṇa collapses into perception or inference.',
    canonicalExamples: [
      'Reducing *śabda* and *upamāna* to *anumāna* (PS 2.5ab, PS 5)',
      'Reducing Bhāṭṭa Mīmāṃsā’s 6th pramāṇa (*abhāva/anupalabdhi*) to inferential *anupalabdhi-hetu* (NB 2.12)',
    ],
    recognitionCue: 'Look for: "How many kinds of *prameya*? Only two → therefore only two *pramāṇas*."',
    teachingHook: 'Ask students to invent a hypothetical 3rd object-kind that is neither concrete particular nor general construct.',
    linkedConceptIds: ['two-pramana-vyavastha', 'reduction-of-sabda-upamana'],
  },
  {
    name: 'Pre-Verbal Fitness Screening (Yogya as Conceptual Boundary)',
    subfield: 'svalaksana-samanyalaksana',
    mechanics:
      'Dharmakīrti replaces actual spoken language with *fitness/capacity* (*yogyatā*) for verbal fusion so that pre-linguistic categorization in animals and infants is cleanly diagnosed as *kalpanā* without conceding Bhartṛhari’s linguistic monism.',
    canonicalExamples: [
      'Nyāyabindu 1.5 (*abhilāpasaṃsargayogyapratibhāsā*)',
      'Infant approaching milk or cow avoiding cliff via habit (*vāsanā*)',
    ],
    recognitionCue: 'Notice the modal suffix/word *yogya* ("fit for") separating structural generality from literal speech.',
    teachingHook: 'Great for cognitive-science connections: animal concepts vs. raw phenomenal qualia.',
    linkedConceptIds: ['abhilapasamsarga-yogya', 'samanyalaksana-universal'],
  },
  {
    name: 'Positive-Appearance-Plus-Exclusion Dialectical Spiral',
    subfield: 'apoha-semantics',
    mechanics:
      'In every phase of the 500-year *apoha* debate, Buddhist nominalists distinguish *phenomenal content* (positive mental reflection *buddhyākāra*) from *ontological referent* (zero real universals, functioning purely via contrast/exclusion).',
    canonicalExamples: [
      'Dharmakīrti’s *ekapratyavamarśa* + *ekārthakriyā* (PV Svārthānumāna 73ff.)',
      'Śāntarakṣita’s *pratibimba* vs. *paryudāsa/prasajya* (TS 1003ff.)',
      'Ratnakīrti’s *anyāpohaviśiṣṭo vidhiḥ* (Apohasiddhi)',
    ],
    recognitionCue: 'Whenever a critic accuses *apoha* of nihilistic emptiness of meaning, the Buddhist separates *mental image* from *metaphysical universal*.',
    teachingHook: 'Phenomenology can be positive while ontology stays strictly nominalist.',
    linkedConceptIds: ['ratnakirti-qualified-positive-apoha', 'santarakshita-tripartite-apoha'],
  },
  {
    name: 'Asymmetric Domain Quantification in Trairūpya',
    subfield: 'trairupya-hetucakra',
    mechanics:
      'Buddhist formal logic enforces an asymmetric quantification across homologues and heterologues: existential attestation in *sapakṣa* (≥1 instance) paired with universal exclusion from *vipakṣa* (0 instances), preventing both *asādhāraṇa* isolation and *viruddha* inversion.',
    canonicalExamples: [
      'Hetucakra Cell 2 (all sapakṣa, no vipakṣa) and Cell 8 (some sapakṣa, no vipakṣa)',
      'Dharmakīrti’s restrictive *eva* placement in Nyāyabindu 2.5–7',
    ],
    recognitionCue: 'Check the asymmetrical pair: *some* sapakṣa vs. *zero* vipakṣa.',
    teachingHook: 'Venn diagrams make *H ⊆ S* instantly intuitive: H doesn’t have to fill all of S!',
    linkedConceptIds: ['trairupya-three-conditions', 'hetucakra-nine-cells'],
  },
  {
    name: 'Bipartite Natural Necessity (Tādātmya or Tadutpatti Exhaustion)',
    subfield: 'dharmakirti-causal-realism',
    mechanics:
      'Whenever an opponent offers an inductive generalization, Dharmakīrti compresses all candidate rational connections down to either shared essence (*tādātmya*) or causal production (*tadutpatti*), exposing everything else as contingent *kākatālīya* coincidence.',
    canonicalExamples: [
      'Śiṃśapā → tree (*tādātmya*, *svabhāva-hetu*)',
      'Smoke → fire (*tadutpatti*, *kārya-hetu*)',
      'Rejecting "all crows are black" or "fire → smoke" as non-necessary',
    ],
    recognitionCue: 'Ask: "Same thing under two descriptions (*tādātmya*) or effect born from cause (*tadutpatti*)?"',
    teachingHook: 'Use this two-item filter to evaluate any scientific or philosophical generalization.',
    linkedConceptIds: ['svabhavapratibandha-necessity', 'svabhava-karya-anupalabdhi'],
  },
  {
    name: 'Backward Causal Inference Asymmetry (Effect → Cause Only)',
    subfield: 'dharmakirti-causal-realism',
    mechanics:
      'Because auxiliary conditions (*sahakārin*) can always be blocked (*pratibandhaka*) before an effect matures, causal inference moves strictly backward from realized effect to prior cause (*kārya-hetu*), never deterministically forward (*kāraṇa-hetu*).',
    canonicalExamples: [
      'Smoke → prior fire (valid *kārya-hetu*)',
      'Dry wood/fire → future smoke (invalid *kāraṇa-hetu* due to potential wet wind or extinguishing)',
    ],
    recognitionCue: 'Whenever a syllogism infers a *future* result from a *present* cause, check for *pratibandhaka* vulnerability.',
    teachingHook: 'Contrasts sharply with naive Laplacian determinism.',
    linkedConceptIds: ['svabhava-karya-anupalabdhi', 'pancakarani-causal-test'],
  },
  {
    name: 'Perceptibility Qualification on Negative Evidence (Dṛśyānupalabdhi)',
    subfield: 'dharmakirti-causal-realism',
    mechanics:
      'Negative existential claims ("no X is here") count as valid *anupalabdhi-hetu* solely when X satisfies *upalabdhilakṣaṇaprāpti* (full perceptibility conditions); non-perception of supersensible or hidden realities (*adṛśyānupalabdhi*) yields zero epistemic force.',
    canonicalExamples: [
      'No pot on a brightly lit desk (valid *dṛśyānupalabdhi*, NB 2.12–16)',
      'Refuting Kumārila’s claim that not seeing an omniscient person disproves omniscience (*Sarvajñasiddhi*)',
    ],
    recognitionCue: 'Always test negative claims with: "Would we definitely see it if it were here?"',
    teachingHook: 'Directly models modern philosophy of science’s rule on absence of evidence.',
    linkedConceptIds: ['svabhava-karya-anupalabdhi', 'ratnakirti-sarvajnasiddhi'],
  },
  {
    name: 'Infinite-Regress Pruning (Anavasthā Razor)',
    subfield: 'svasamvedana-idealism',
    mechanics:
      'Dignāga and Dharmakīrti repeatedly eliminate realist intermediate entities—second-order introspections (*anuvyavasāya*), real relations (*samavāya*), and extra epistemic results—by showing they require an infinite chain of identical intermediaries.',
    canonicalExamples: [
      'C1 needing C2 needing C3 ad infinitum → *svasaṃvedana* (PS 1.11)',
      'Relation R needing R1 and R2 ad infinitum (*Sambandhaparīkṣā* 1–6)',
    ],
    recognitionCue: 'Spot *anavasthā* (infinite regress) forcing collapse back into intrinsic self-constitution.',
    teachingHook: 'Pair *anavasthā* in philosophy of mind (svasaṃvedana) with *anavasthā* in metaphysics (Sambandhaparīkṣā).',
    linkedConceptIds: ['svasamvedana-reflexive', 'sambandhapariksa-relations'],
  },
  {
    name: 'Internalizing Subject–Object–Result Inside One Cognition',
    subfield: 'two-pramana-dualism',
    mechanics:
      'What external realists split across three separate substances (sense organ, contact, conscious judgment), Dignāga folds inside a single self-luminous momentary cognition as *grāhyākāra*, *grāhakākāra*, and *svasaṃvitti*.',
    canonicalExamples: [
      'Dignāga’s *pramāṇa = pramāṇaphala* (PS 1.8–10)',
      'Dharmakīrti’s *sārūpya* as *pramāṇa* in NB 1.20–21',
    ],
    recognitionCue: 'Look for three traditional Nyāya nouns re-mapped onto three *aspects* (*ākāra/bhāga*) of one awareness.',
    teachingHook: 'Shows how epistemology smoothly becomes phenomenology.',
    linkedConceptIds: ['pramana-phala-identity', 'svasamvedana-reflexive'],
  },
  {
    name: 'Causeless Cessation (Nirhetuka-vināśa) Pairing with Momentariness',
    subfield: 'dharmakirti-causal-realism',
    mechanics:
      'Because existence itself is momentary (*kṣaṇika*), things do not need an external destroyer to perish; external forces like hammers only cause the *next* dissimilar series (potsherds), preserving momentariness against Nyāya causal-destruction claims.',
    canonicalExamples: [
      'Hammer striking a clay pot doesn’t cause non-existence (*abhāva*), only potsherd-moments (*PV / Hetubindu*)',
      'Ratnakīrti’s *Kṣaṇabhaṅgasiddhi* defense of *nirhetuka-vināśa*',
    ],
    recognitionCue: 'Whenever an opponent asks "What destroys a momentary flash if nothing hits it?", invoke *nirhetuka-vināśa*.',
    teachingHook: 'Explains why Buddhists say impermanence is built into arising itself.',
    linkedConceptIds: ['kramakrama-momentariness-proof', 'ratnakirti-sattvanumana'],
  },
  {
    name: 'Public-Ground Neutrality (Ubhayasiddha Discipline)',
    subfield: 'trairupya-hetucakra',
    mechanics:
      'Unlike sectarian exegesis, Buddhist *parārthānumāna* forbids using privately accepted premises (*anyatarāsiddha*) or unshared subjects (*āśrayāsiddha*), forcing debaters onto neutral conceptual or empirical common ground.',
    canonicalExamples: [
      'Using "sound as audible datum" when debating Mīmāṃsakas on permanence (*Hetucakra*)',
      'Dharmakīrti’s *Vādanyāya* eliminating rhetorical *nigrahasthānas* in favor of *trairūpya*',
    ],
    recognitionCue: 'Check whether BOTH debaters accept the *dharmin* and *hetu* before evaluating *vyāpti*.',
    teachingHook: 'Connects Buddhist *vāda* directly to modern rules of charitable cross-worldview argumentation.',
    linkedConceptIds: ['svadharmi-ubhayasiddha-debate', 'vadanyaya-debate-rules'],
  },
  {
    name: 'Epistemic Soteriology (Vetting Path via Rational Pramāṇa)',
    subfield: 'two-pramana-dualism',
    mechanics:
      'Dharmakīrti bridges cold formal logic and warm Buddhist liberation by validating the Buddha as *pramāṇabhūta* on testable doctrines (Four Noble Truths, *anātman*) before trusting supersensible teachings (*āgamāśritānumāna*), then cultivating those logical truths into *yogipratyakṣa*.',
    canonicalExamples: [
      'PV *Pramāṇasiddhi* validating *mahākaruṇā*, rebirth, and Four Noble Truths',
      'Three-step arc: *śrutamayī* → *cintāmayī* → *bhāvanāmayī* (*yogipratyakṣa*)',
    ],
    recognitionCue: 'Notice *pramāṇa* validating *bhāvanā* (truth first via logic, vividness later via meditation).',
    teachingHook: 'Refutes the cliché that Buddhist logic is dry scholasticism detached from awakening.',
    linkedConceptIds: ['pramanabhuta-buddha', 'yogipratyaksa-cultivation'],
  },
  {
    name: 'Modal Universalization via Vipakṣabādhakapramāṇa',
    subfield: 'late-navya-pramana',
    mechanics:
      'When defending universal claims covering every existent ("all existents are momentary") where no external *sapakṣa* or real *vipakṣa* lies outside the subject, Vikramaśīla logicians replace enumerative examples with a formal modal reductio proving the *vipakṣa* impossible.',
    canonicalExamples: [
      'Jñānaśrīmitra’s *Kṣaṇabhaṅgādhyāya* & Ratnakīrti’s *Kṣaṇabhaṅgasiddhi*',
      'Ratnākaraśānti’s *Antarvyāptisamarthana*',
    ],
    recognitionCue: 'Look for *vipakṣabādhaka* answering Vācaspati’s *asiddha-vipakṣa* objection.',
    teachingHook: 'Marks the pivot from empirical induction to modal-conceptual proof.',
    linkedConceptIds: ['ratnakirti-sattvanumana', 'antarvyapti-vs-bahirvyapti'],
  },
  {
    name: 'One-or-Many (Ekānekaviyoga) Mereological Scalpel',
    subfield: 'late-navya-pramana',
    mechanics:
      'Inherited from Vasubandhu’s *Viṃśatikā* and Dignāga’s *Ālambanaparīkṣā*, the "neither one nor many" dilemma destroys composite wholes, partless atoms, and ultimately even variegated *sākāra* awareness by proving true unity fails under inspection.',
    canonicalExamples: [
      'Dignāga’s *Ālambanaparīkṣā* refuting atoms and aggregates',
      'Śāntarakṣita’s *Madhyamakālaṃkāra* v. 1 deconstructing *citrādvaita* into *śūnyatā*',
      'Ratnākaraśānti turning *ekānekaviyoga* against *Sākāra* Yogācāra',
    ],
    recognitionCue: 'Any argument partitioning reality exhaustively into "single indivisible unit vs. collection of units" runs this pattern.',
    teachingHook: 'Track the same scalpel slicing atoms (Dignāga), then variegated mind (Ratnākaraśānti/Śāntarakṣita).',
    linkedConceptIds: ['santarakshita-ekanekaviyoga', 'sakara-vs-nirakara-yogacara'],
  },
  {
    name: 'Pragmatic Bridge Repair (Grāhya vs. Adhyavaseya)',
    subfield: 'late-navya-pramana',
    mechanics:
      'Whenever strict object-dualism threatens to trap inference inside a sterile mental echo-chamber of universals, post-Dharmakīrti epistemologists split immediate mental content (*grāhya*) from action-guiding real target (*adhyavaseya*).',
    canonicalExamples: [
      'Dharmottara’s *Nyāyabinduṭīkā* 1.12–17',
      'Ratnakīrti’s *Apohasiddhi* explaining how hearing "cow" leads you to milk a real particular cow',
    ],
    recognitionCue: 'Spot *adhyavasāya* ("determinate projection") linking conceptual signs back to practical particulars.',
    teachingHook: 'Explains how language and logic hook onto real-world action without real universals.',
    linkedConceptIds: ['dharmottara-grhya-adhyavaseya', 'avisaṃvadaka-validity'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pre-buddhist-matrix',
    targetSuiteTitle: 'Pre-Buddhist Śramaṇa & Vedic Matrix',
    bridgeConcept: 'Anti-Vedic Apauruṣeyatva & Anti-Cārvāka Induction',
    structuralParallel:
      'Dignāga and Dharmakīrti inherit early Śramaṇa rejection of eternal Vedic revelation and caste-scriptural infallibility, translating those debates into formal *pramāṇa* refutations of Mīmāṃsā *apauruṣeyatva* and Cārvāka perception-only skepticism.',
    keyContrast:
      'Early Śramaṇa debates argued largely through ethical and experiential appeal, whereas Dharmakīrti engages Cārvāka’s inductive skepticism via *svabhāvapratibandha* and Mīmāṃsā via *arthakriyā*.',
    teachingBridge:
      'Compare Cārvāka’s rejection of inference with Dharmakīrti’s *svabhāvapratibandha* solution in PV *Svārthānumāna*.',
  },
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Kālāma-style Empirical Verification → Avisaṃvādakatva & Yogipratyakṣa',
    structuralParallel:
      'The Nikāyas’ insistence on testing Dharma by direct experiential fruit (*sandiṭṭhika*) and cultivating *vipassanā* insight evolves into Dharmakīrti’s *avisaṃvādaka* pragmatic verification and *śrutamayī–cintāmayī–bhāvanāmayī* ascent to *yogipratyakṣa*.',
    keyContrast:
      'Early Nikāya inquiry relies on meditative discernment (*yoniso manasikāra*) without formal syllogistic theory, whereas Dharmakīrti codifies strict *trairūpya* and *svasaṃvedana*.',
    teachingBridge:
      'Show how *yogipratyakṣa* (NB 1.11) formalizes Nikāya liberating insight (*yathābhūtañāṇadassana*) in technical epistemology.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Cittavīthi Sensory-Mental Sequence vs. Mānasapratyakṣa',
    structuralParallel:
      'Both traditions analyze perception as a rapid micro-temporal causal stream of distinct cognitive moments rather than an enduring soul observing objects, separating raw sensory reception from later conceptual judgment.',
    keyContrast:
      'Theravāda *Abhidhamma* maps a 17-moment *cittavīthi* process rejecting radical single-moment destruction (*bhaṅga* has duration across sub-moments) and rejecting *svasaṃvedana*, whereas Dharmakīrti insists on single-instant *kṣaṇabhaṅga* and reflexive *svasaṃvedana*.',
    teachingBridge:
      'Compare *pañcadvārāvajjana → cakkhuviññāṇa → sampaṭicchana* (Theravāda) with *indriyapratyakṣa → mānasapratyakṣa → vikalpa* (Dharmakīrti).',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Critique of Real Svabhāva, Tri-Temporal Existence & Unconditioned Dharmas',
    structuralParallel:
      'Pramāṇa epistemology shares Abhidharma’s analytic reduction of macroscopic persons and wholes into momentary dharmas.',
    keyContrast:
      'Vaibhāṣika asserts real *svabhāva* across past, present, and future (*sarvam asti*), real *prāpti*, and eternal unconditioned *ākāśa*; Dharmakīrti’s *arthakriyā* and *kramākrama* demolish past/future existence and unconditioned real substances.',
    teachingBridge:
      'Use *arthakriyāsāmarthya* to explain why past and future dharmas—lacking present causal activity—cannot exist ultimately.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    bridgeConcept: 'Śāntarakṣita & Kamalaśīla’s Tattvasaṃgraha + Luminous Mind',
    structuralParallel:
      'Śāntarakṣita and Kamalaśīla unite Dharmakīrtian *pramāṇa* logic (*Tattvasaṃgraha*) with Madhyamaka (*Madhyamakālaṃkāra*), while Dharmakīrti himself (PV *Pramāṇasiddhi* 208) echoes the *prabhāsvaracitta* ("mind is naturally luminous; defilements are adventitious") motif!',
    keyContrast:
      'Tathāgatagarbha literature frames luminous Buddha-nature soteriologically via scriptural similes, whereas Pramāṇa scholars defend luminosity (*svasaṃvedana* / *prakāśasvabhāva*) through inference and anti-Mīmāṃsā epistemology (*Sarvajñasiddhi*).',
    teachingBridge:
      'Point students directly to PV *Pramāṇasiddhi* 208: *prabhāsvaram idaṃ cittaṃ prakṛtyāgantavo malāḥ*—Dharmakīrti quoting the luminous-mind principle inside a logic treatise!',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    bridgeConcept: 'Tshad ma (Pramāṇa) Debate Curriculum & Sakya Paṇḍita vs. Chapa Chökyi Senge',
    structuralParallel:
      'Dharmakīrti’s *Pramāṇavārttika* (*Tshad ma rnam ’grel*) and Mokṣākaragupta’s *Tarkabhāṣā* became the bedrock of Tibetan monastic debate (*bsDus grwa*), directly shaping Sakya Paṇḍita’s *Tshad ma rigs gter*, Gelug epistemology (*blo rigs / rtags rigs*), and *Sākāra/Nirākāra* controversies.',
    keyContrast:
      'Chapa Chökyi Senge and Gelugpa interpreters treat Dharmakīrti’s *apoha* and *pramāṇa* partly in service of Prāsaṅgika *rangtong* (rejecting *svasaṃvedana* at Gelug level), whereas Sakya Paṇḍita keeps strict Dignāga–Dharmakīrti nominalism and Nyingma/Kagyu thinkers embrace *svasaṃvedana* (*rang rig*) toward *rigpa*.',
    teachingBridge:
      'Trace how Indian debates between Ratnakīrti, Ratnākaraśānti, and Candrakīrti re-erupted as Tibet’s greatest scholastic controversies.',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Apoha vs. Fregean/Inferentialist Semantics & Dharmakīrti vs. Hume/Berkeley/Bradley',
    structuralParallel:
      'Contemporary analytic philosophers (Mark Siderits, Tom Tillemans, John Dunne, Jay Garfield, Jonardon Ganeri, Evan Thompson) actively converse with Dignāga and Dharmakīrti on tropes (*svalakṣaṇa*), induction (*svabhāvapratibandha*), relations (*Sambandhaparīkṣā*), and reflexive consciousness (*svasaṃvedana*).',
    keyContrast:
      'Western empiricists like Hume stalled at custom/habit for induction, whereas Dharmakīrti offered *tādātmya*/*tadutpatti*; Western phenomenology debated Brentano/Sartre pre-reflective self-consciousness, paralleling *svasaṃvedana*.',
    teachingBridge:
      'Assign Dharmakīrti alongside Hume (causality), Bradley (relations), Berkeley (*sahopalambhaniyama*), and Sartre (*svasaṃvedana*).',
  },
  {
    targetSuiteId: 'neuroscience-secular-ai-now',
    targetSuiteTitle: 'Neuroscience, Secular Buddhism & AI-Era Dharma',
    bridgeConcept: 'Non-Conceptual Svalakṣaṇa Processing, Predictive Categories (Kalpanā) & Phenomenal Self-Awareness',
    structuralParallel:
      'Dignāga–Dharmakīrti’s split between raw pre-conceptual sensory flux (*kalpanāpoḍha*) and top-down habit-driven conceptual projection (*kalpanā* / *samāropa* / *adhyavasāya*) parallels contemporary predictive-processing models distinguishing bottom-up prediction-error signals from top-down generative priors.',
    keyContrast:
      'Modern AI lacks *svasaṃvedana* (intrinsic phenomenal self-luminosity) despite executing *apoha*-like vector classification boundaries, sharpening the distinction between functional categorization and conscious awareness.',
    teachingBridge:
      'Ask: "Can an LLM perform *anyāpoha* boundary classification without *svasaṃvedana*?"—an electrifying modern seminar prompt.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-pramana-syllogism-vs-trairupya',
    trapName: 'Confusing the Three Trairūpya Rules with the Three/Five Syllogism Steps',
    subfield: 'trairupya-hetucakra',
    severity: 'Classic',
    confusedPair: 'Trairūpya logical conditions vs. Avayava rhetorical members',
    whySmartLearnersFallForIt:
      'Both relate to Buddhist inference (*anumāna*) and both involve counts of two, three, or five elements.',
    exactDistinction:
      'Trairūpya (*pakṣadharmatā, anvaya, vyatireka*) specifies the *semantic/logical validity conditions* a reason *hetu* must satisfy; *avayava* specifies the *verbal sentences* spoken in *parārthānumāna* (reduced by Buddhists from Nyāya’s 5 steps down to 2 core propositions).',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 2.5–7 (trairūpya) vs. 3.1–29 (parārthānumāna members).',
    quickDiagnosticTest: 'Are we testing *truth/validity* of a reason (trairūpya) or *sentence structure* of a spoken proof (avayava)?',
    argueToExposeIt: 'Point out that *svārthānumāna* (silent inference) uses *trairūpya* with ZERO spoken *avayavas*.',
  },
  {
    id: 'dist-karya-vs-karana-hetu',
    trapName: 'Assuming You Can Infer Future Effects from Present Causes (Kāraṇa-hetu)',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Lethal',
    confusedPair: 'Kārya-hetu (effect → cause) vs. Kāraṇa-hetu (cause → future effect)',
    whySmartLearnersFallForIt:
      'Modern deterministic science routinely predicts future effects from causes, so students assume Dharmakīrti’s *tadutpatti* runs symmetrically in both temporal directions.',
    exactDistinction:
      'Dharmakīrti insists *tadutpatti* yields necessary inference ONLY from realized effect to prior cause (*kārya-hetu*, e.g. smoke → fire); inferring a future effect from a present cause fails because unperceived obstacles (*pratibandhaka*) or missing auxiliary conditions (*sāmagrī-vaikalya*) can still intervene.',
    primarySourceDisproof: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 7–9.',
    quickDiagnosticTest: 'Check the temporal arrow: Effect → Cause = valid *kārya-hetu*; Cause → Future Effect = invalid!',
    argueToExposeIt: 'Give Dharmakīrti’s classic example: dry fuel + fire can still fail to emit smoke if dampened or blown away, whereas real smoke proves fire.',
  },
  {
    id: 'dist-viruddha-vs-anaikantika',
    trapName: 'Mistaking Viruddha (Contradictory) for Mere Inconclusiveness (Anaikāntika)',
    subfield: 'trairupya-hetucakra',
    severity: 'Classic',
    confusedPair: 'Hetucakra Cells 4 & 6 (Viruddha) vs. Cells 1, 3, 5, 7, 9 (Anaikāntika)',
    whySmartLearnersFallForIt:
      'Both are invalid *hetvābhāsas* in the Hetucakra that fail *trairūpya*.',
    exactDistinction:
      '*Anaikāntika* leaves both S and ¬S live possibilities (present in both *sapakṣa* and *vipakṣa*, or in neither); *viruddha* appears in ZERO *sapakṣas* and in *vipakṣa*, actively *proving the negation of your own thesis*!',
    primarySourceDisproof: 'Dignāga, Hetucakraḍamaru Cells 4 & 6; Nyāyabindu 3.',
    quickDiagnosticTest: 'Count *sapakṣa*: 0 sapakṣa + ≥some vipakṣa = *viruddha* (proves ¬S); 0 sapakṣa + 0 vipakṣa = *asādhāraṇa* (Cell 5).',
    argueToExposeIt: 'Show "Sound is permanent because it is produced" (Cell 4)—being produced actually proves sound is *impermanent*!',
  },
  {
    id: 'dist-anupalabdhi-sixth-pramana',
    trapName: 'Treating Anupalabdhi as a Separate Third/Sixth Pramāṇa Like Bhāṭṭa Mīmāṃsā',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Subtle',
    confusedPair: 'Dharmakīrti’s Anupalabdhi-hetu (sub-type of anumāna) vs. Kumārila’s Anupalabdhi-pramāṇa',
    whySmartLearnersFallForIt:
      'Dharmakīrti gives *anupalabdhi* huge space in *Nyāyabindu* Ch. 2 (listing 11 sub-types), echoing Kumārila’s emphasis on non-apprehension.',
    exactDistinction:
      'Bhāṭṭa Mīmāṃsā treats *anupalabdhi* as a 6th independent *pramāṇa* grasping real ontological absence (*abhāva*); Dharmakīrti denies real *abhāva* entities and classifies *anupalabdhi* strictly as the 3rd type of *hetu* within *anumāna* (*svarūpānupalabdhi* etc.), justifying practical negative speech.',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 2.11–16; Kumārila, Ślokavārttika Abhāvaparičcheda.',
    quickDiagnosticTest: 'Ask: "How many pramāṇas does Dharmakīrti accept?" Still strictly TWO—*anupalabdhi* sits inside *anumāna*!',
    argueToExposeIt: 'Point out *anupalabdhi-hetu* appears in Chapter 2 of *Nyāyabindu* (*Svārthānumāna*), not as a separate chapter.',
  },
  {
    id: 'dist-adrsya-anupalabdhi',
    trapName: 'Using Anupalabdhi to Disprove Imperceptible or Distant Entities',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Subtle',
    confusedPair: 'Valid Dṛśyānupalabdhi (perceptible) vs. Invalid Adṛśyānupalabdhi (imperceptible)',
    whySmartLearnersFallForIt:
      'Students summarize *anupalabdhi* loosely as "what you don’t perceive doesn’t exist."',
    exactDistinction:
      'Dharmakīrti explicitly limits *anupalabdhi* to *upalabdhilakṣaṇaprāpta*—entities that *would* be perceived under current conditions if present. Non-perception of ghosts, subtle karma, distant planets, or another mind’s omniscience proves zero absence (*adṛśyānupalabdhi*).',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 2.12–16; Ratnakīrti, Sarvajñasiddhi.',
    quickDiagnosticTest: 'Apply the perceptibility test: "If X were right here right now, would my senses detect it?" If no, *anupalabdhi* is silent.',
    argueToExposeIt: 'Cite Ratnakīrti’s exact defense against Kumārila in *Sarvajñasiddhi*: failing to see an omniscient mind is *adṛśyānupalabdhi*.',
  },
  {
    id: 'dist-proper-names-svalaksana',
    trapName: 'Thinking Proper Names ("Devadatta") Refer Directly Without Kalpanā',
    subfield: 'svalaksana-samanyalaksana',
    severity: 'Lethal',
    confusedPair: 'Unique proper-name referent vs. momentary perceptual svalakṣaṇa',
    whySmartLearnersFallForIt:
      'In analytic philosophy (Mill/Kripke), proper names are rigid designators for unique individuals, tempting students to map proper names onto *svalakṣaṇas*.',
    exactDistinction:
      'In PS 1.3d, Dignāga explicitly lists *nāman* (arbitrary proper names like "Dittha") as the very FIRST type of conceptual construction (*kalpanā*)! A person endures across countless changing momentary *svalakṣaṇas*, so any name binds disparate moments conceptually.',
    primarySourceDisproof: 'Dignāga, Pramāṇasamuccaya 1.3d & Vṛtti.',
    quickDiagnosticTest: 'Is the referent verbalizable and repeatable across two consecutive moments? If yes, it is *kalpanā*, even if it names one person.',
    argueToExposeIt: 'Quote Dignāga’s own example "Dittha" (*yadṛcchāśabda*) in PS 1.3d.',
  },
  {
    id: 'dist-manasapratyaksa-vs-kalpana',
    trapName: 'Confusing Mānasapratyakṣa (Mental Perception) with Conceptual Thought',
    subfield: 'svalaksana-samanyalaksana',
    severity: 'Lethal',
    confusedPair: 'NB 1.9 Mānasapratyakṣa vs. Manovijñāna as conceptual vikalpa',
    whySmartLearnersFallForIt:
      'In Abhidharma and ordinary parlance, "mental cognition" (*manovijñāna*) handles thinking, judging, and imagining.',
    exactDistinction:
      'In Dignāga–Dharmakīrti’s fourfold perception list (NB 1.7–11), *mānasapratyakṣa* (1.9) is a strictly *non-conceptual* (*kalpanāpoḍha*) mental perception arising immediately after sense-perception on the next moment of the object—completely distinct from conceptual *vikalpa* and distinct from *svasaṃvedana* (1.10)!',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 1.9–10; Dharmottara, Nyāyabinduṭīkā 1.9.',
    quickDiagnosticTest: 'Check NB 1.9: is it *kalpanāpoḍha*? Yes—otherwise it could not be one of the four *pratyakṣas*!',
    argueToExposeIt: 'Walk through the exact 4-item NB list so students keep 1.9 (*mānasa*) separate from both 1.10 (*svasaṃvedana*) and conceptual *vikalpa*.',
  },
  {
    id: 'dist-tadatmya-vs-synonymy',
    trapName: 'Equating Svabhāva-hetu (Tādātmya) with Empty Verbal Synonymy',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Subtle',
    confusedPair: 'Ontological identity with conceptual asymmetry (*tādātmya*) vs. bare tautology',
    whySmartLearnersFallForIt:
      'Saying "śiṃśapā and tree are the same thing" sounds as if "this is a tree because it is a śiṃśapā" begs the question like "this is a bachelor because it is an unmarried man."',
    exactDistinction:
      'Ontologically there is only one real tree-particular, yet *conceptually* the exclusions differ (*vṛkṣa* includes mango trees; *śiṃśapā* does not), and a learner can know the narrower term (*śiṃśapā* or *produced*) while doubting the broader entailment (*tree* or *impermanent*).',
    primarySourceDisproof: 'Dharmakīrti, Pramāṇavārttika Svārthānumāna 1–5; Nyāyabindu 2.13.',
    quickDiagnosticTest: 'Test asymmetry: every śiṃśapā is a tree, NOT every tree is a śiṃśapā → non-synonymous exclusion!',
    argueToExposeIt: 'Use Frege’s Morning Star / Evening Star analogy: one object (*tādātmya*), two distinct conceptual modes of presentation.',
  },
  {
    id: 'dist-bhranta-anumana-vs-false',
    trapName: 'Inferring That Because Dharmakīrti Calls Anumāna "Bhrānta," Inference Is Unreliable',
    subfield: 'svalaksana-samanyalaksana',
    severity: 'Lethal',
    confusedPair: 'Error regarding immediate object (*ākāra-samāropa*) vs. epistemic unreliability (*visaṃvāda*)',
    whySmartLearnersFallForIt:
      'Since NB 1.4 defines perception as *abhrānta* ("non-erroneous") and Dharmakīrti calls concepts *bhrānta* in PV, readers jump to thinking inference is invalid or anti-rational.',
    exactDistinction:
      'Inference is *bhrānta* only insofar as it treats an internal mental image as an external shared universal (*samāropa*), NOT because it deceives action: it remains an authentic *pramāṇa* precisely because it is *avisaṃvādaka* (causally reliable in guiding action to real *svalakṣaṇas*).',
    primarySourceDisproof: 'Dharmakīrti, PV Pratyakṣa 55–57 & Svārthānumāna; Dharmottara, NBT 1.1.',
    quickDiagnosticTest: 'Contrast *visaṃvādaka-bhrānti* (mirage—leads to sand) vs. *avisaṃvādaka-bhrānti* (inference—leads to real fire).',
    argueToExposeIt: 'Ask: "If Dharmakīrti thought inference were unreliable, why did he write seven treatises on valid inference?"',
  },
  {
    id: 'dist-prasangika-vs-pramana-svasamvedana',
    trapName: 'Assuming All Mahāyāna Philosophers Endorse Svasaṃvedana',
    subfield: 'svasamvedana-idealism',
    severity: 'Subtle',
    confusedPair: 'Yogācāra–Pramāṇa & Svātantrika acceptance of *svasaṃvedana* vs. Prāsaṅgika rejection',
    whySmartLearnersFallForIt:
      'Because Dignāga, Dharmakīrti, and Śāntarakṣita make *svasaṃvedana* central to Mahāyāna epistemology, students project it across all of Mahāyāna.',
    exactDistinction:
      'Prāsaṅgika Mādhyamikas—specifically Candrakīrti (MA 6.72–78) and Śāntideva (BCA 9.17–26)—vigorously *refute* *svasaṃvedana* even conventionally, arguing a sword cannot cut itself and explaining memory inferentially via the rat-bite analogy.',
    primarySourceDisproof: 'Candrakīrti, Madhyamakāvatāra 6.72–78; Śāntideva, Bodhicaryāvatāra 9.17–26.',
    quickDiagnosticTest: 'Check the author: Dignāga/Dharmakīrti/Śāntarakṣita/Ratnakīrti = YES (*svasaṃvedana*); Candrakīrti/Śāntideva/Tsongkhapa = NO!',
    argueToExposeIt: 'Contrast BCA 9.24 (rat-bite poison) directly against PS 1.11 (memory of seeing blue).',
  },
  {
    id: 'dist-yogacara-solipsism-caricature',
    trapName: 'Equating Dharmakīrti’s Yogācāra Idealism with Solipsism',
    subfield: 'svasamvedana-idealism',
    severity: 'Classic',
    confusedPair: 'Vijñaptimātra anti-external-matter idealism vs. solitary-mind solipsism',
    whySmartLearnersFallForIt:
      'Rejecting mind-independent physical matter sounds superficially like denying that other people exist.',
    exactDistinction:
      'Dharmakīrti wrote an entire treatise, *Santānāntarasiddhi*, explicitly proving *other sentient mindstreams* (*santānāntara*) via *kārya-hetu* from unwilled purposeful speech appearances within one’s own phenomenal stream.',
    primarySourceDisproof: 'Dharmakīrti, Santānāntarasiddhi.',
    quickDiagnosticTest: 'Does Yogācāra posit one solitary mind or plural interacting mindstreams? Plural mindstreams (*santānāntara*)!',
    argueToExposeIt: 'Explain Dharmakīrti’s symmetry argument: Sautrāntikas also only infer other minds from phenomenal speech-cues, never by touching thoughts directly.',
  },
  {
    id: 'dist-jnanasrimitra-vs-ratnakarasanti',
    trapName: 'Conflating Sākāra Yogācāra (Ratnakīrti) with Nirākāra Yogācāra (Ratnākaraśānti)',
    subfield: 'late-navya-pramana',
    severity: 'Lethal',
    confusedPair: 'Satyākāravāda / Citrādvaita (Jñānaśrīmitra & Ratnakīrti) vs. Alīkākāravāda / Nirākāra (Ratnākaraśānti)',
    whySmartLearnersFallForIt:
      'Both Ratnakīrti and Ratnākaraśānti were 11th-century Vikramaśīla Yogācāra–Pramāṇa masters with nearly identical names!',
    exactDistinction:
      'Jñānaśrīmitra and his pupil Ratnakīrti championed *Sākāra* (*citrādvaita*: variegated phenomenal forms are real non-dual facets of awareness), whereas Ratnākaraśānti (Śāntipa) championed *Nirākāra* (*prakāśamātra*: phenomenal forms are false illusions while imageless luminosity alone is real).',
    primarySourceDisproof: 'Ratnakīrti, Citrādvaitaprakāśavāda vs. Ratnākaraśānti, Vijñaptimātratāsiddhi.',
    quickDiagnosticTest: 'Check the name and thesis: *Ratna-kīrti* = *Sākāra/Citrādvaita*; *Ratnākara-śānti* = *Nirākāra/Alīkākāra* + radical *Antarvyāpti*.',
    argueToExposeIt: 'Highlight how Tibet inherited BOTH rival Vikramaśīla positions as *rNam bden pa* vs. *rNam rdzun pa*.',
  },
  {
    id: 'dist-antarvyapti-vs-asadharanatva',
    trapName: 'Mistaking Antarvyāpti (Internal Concomitance) for Cell 5 Asādhāraṇa Fallacy',
    subfield: 'late-navya-pramana',
    severity: 'Lethal',
    confusedPair: 'Valid Antarvyāpti backed by *vipakṣabādhaka* vs. Invalid Cell 5 *Asādhāraṇa*',
    whySmartLearnersFallForIt:
      'Both lack an external *sapakṣa* example (*dṛṣṭānta*) outside the *pakṣa*!',
    exactDistinction:
      'In Cell 5 ("Sound is permanent because audible"), nothing connects audibility to permanence—there is zero *vipakṣabādhakapramāṇa* ruling out audible-impermanent things. In *antarvyāpti* ("All existents are momentary"), a formal modal reductio (*kramākrama* / *vipakṣabādhaka*) proves permanence and causal existence are mutually contradictory inside the *pakṣa* itself.',
    primarySourceDisproof: 'Ratnākaraśānti, Antarvyāptisamarthana; Ratnakīrti, Kṣaṇabhaṅgasiddhi.',
    quickDiagnosticTest: 'Ask: "Is there a *vipakṣabādhakapramāṇa* proving ¬S cannot coexist with H?" Yes → *antarvyāpti*; No → *asādhāraṇa*!',
    argueToExposeIt: 'Show why Cell 5 fails even under *antarvyāpti*: "audible" is perfectly compatible with impermanence.',
  },
  {
    id: 'dist-dignaga-alayavijnana-absence',
    trapName: 'Expecting Ālayavijñāna to Play a Prominent Role in Dignāga’s Pramāṇasamuccaya',
    subfield: 'svasamvedana-idealism',
    severity: 'Subtle',
    confusedPair: 'Classical Yogācāra Soteriology (Asaṅga/Vasubandhu) vs. Dignāga–Dharmakīrti Public Pramāṇa',
    whySmartLearnersFallForIt:
      'Because Dignāga and Dharmakīrti belong to the Yogācāra philosophical tradition, students assume *ālayavijñāna* and *kliṣṭamanas* dominate *Pramāṇasamuccaya* and *Nyāyabindu*.',
    exactDistinction:
      'Dignāga and Dharmakīrti deliberately avoid sectarian *ālayavijñāna* terminology in their public *pramāṇa* works (using neutral terms like *vāsanā*, *santāna*, and *svasaṃvedana*) so their arguments satisfy *ubhayasiddha* rules when debating Nyāya, Mīmāṃsā, and Sautrāntika!',
    primarySourceDisproof: 'Dignāga, Pramāṇasamuccaya (omits ālayavijñāna); Dharmakīrti, PV Pratyakṣa & Santānāntarasiddhi.',
    quickDiagnosticTest: 'Check vocabulary: 8-consciousness model = Asaṅga/Vasubandhu/Xuanzang; *pratyakṣa/anumāna/svasaṃvedana* = Dignāga/Dharmakīrti.',
    argueToExposeIt: 'Point out that Dharmakīrti defends rebirth in PV *Pramāṇasiddhi* via sequential *citta-santāna* without needing *ālayavijñāna* as an extra storehouse.',
  },
  {
    id: 'dist-dharmottara-grhya-confusion',
    trapName: 'Thinking Inference’s Grāhya and Adhyavaseya Are Both Svalakṣaṇas',
    subfield: 'late-navya-pramana',
    severity: 'Subtle',
    confusedPair: 'Directly grasped conceptual image (*grāhya*) vs. pragmatically targeted particular (*adhyavaseya*)',
    whySmartLearnersFallForIt:
      'Since inference leads you to real fire (*svalakṣaṇa*), learners forget that *grāhya* in inference remains strictly a conceptual universal (*sāmānyalakṣaṇa*).',
    exactDistinction:
      'In Dharmottara’s *Nyāyabinduṭīkā*, inference’s *grāhya* (what directly shines in thought) is ALWAYS *sāmānyalakṣaṇa* (non-real mental construct), whereas its *adhyavaseya* (what is projected as target for practical action) is *svalakṣaṇa*—preserving Dignāga’s *pramāṇavyavasthā* at the *grāhya* level.',
    primarySourceDisproof: 'Dharmottara, Nyāyabinduṭīkā 1.12–17.',
    quickDiagnosticTest: 'Ask: "What directly appears in inferential thought?" Concept (*grāhya*). "What do you actually boil water with?" Particular (*adhyavaseya*).',
    argueToExposeIt: 'Show how Dharmottara preserves PS 1.2 while answering how concepts move human bodies toward real things.',
  },
  {
    id: 'dist-nirhetuka-vinasa-nihilism',
    trapName: 'Confusing Causeless Destruction (Nirhetuka-vināśa) with Causeless Arising',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Subtle',
    confusedPair: 'Spontaneous momentary perishing (*nirhetuka-vināśa*) vs. arbitrary causeless origination (*ahetukavāda*)',
    whySmartLearnersFallForIt:
      'Hearing "destruction has no cause" sounds as if Buddhists abandon *pratītyasamutpāda* causality.',
    exactDistinction:
      'Arising (*utpāda*) is 100% causally governed (*pratītyasamutpanna*, *tadutpatti*); only *cessation* (*vināśa*) requires no extra external destroyer because arising *as momentary* already entails vanishing immediately—while external events like hammers cause the *next* dissimilar arising (potsherds)!',
    primarySourceDisproof: 'Dharmakīrti, Hetubindu; Ratnakīrti, Kṣaṇabhaṅgasiddhi.',
    quickDiagnosticTest: 'Does a pot need a cause to *arise*? YES. Does its momentary flash need a separate destroyer to *cease* after 1 instant? NO.',
    argueToExposeIt: 'Use the spark metaphor: a spark needs fuel/friction to ignite, not a special "extinguisher-entity" to vanish an instant later.',
  },
  {
    id: 'dist-santarakshita-sautrantika-error',
    trapName: 'Classifying Śāntarakṣita as a Pure Dharmakīrtian Yogācārin Rather Than Yogācāra–Svātantrika–Madhyamaka',
    subfield: 'late-navya-pramana',
    severity: 'Subtle',
    confusedPair: 'Śāntarakṣita’s conventional Yogācāra–Pramāṇa acceptance vs. his ultimate Madhyamaka commitment',
    whySmartLearnersFallForIt:
      'In *Tattvasaṃgraha*, Śāntarakṣita spends thousands of verses defending Dharmakīrtian logic, *svasaṃvedana*, and *apoha* against non-Buddhists.',
    exactDistinction:
      'In *Madhyamakālaṃkāra* (and *Tattvasaṃgraha*’s external-atom & Yogācāra sections), Śāntarakṣita explicitly uses Dharmakīrtian *ekānekaviyoga* to show that even non-dual *svasaṃvedana* consciousness lacks ultimate *svabhāva*, crowning Madhyamaka emptiness above Yogācāra.',
    primarySourceDisproof: 'Śāntarakṣita, Madhyamakālaṃkāra 1, 63–93; Kamalaśīla, Pañjikā.',
    quickDiagnosticTest: 'Check the summit of the ladder: Ratnakīrti stops at *Sākāra Yogācāra*; Śāntarakṣita climbs one rung higher to *Madhyamaka*.',
    argueToExposeIt: 'Quote *Madhyamakālaṃkāra* 92–93 ("relying on Mind-Only, know external objects don’t exist; relying on this [Madhyamaka], know Mind itself lacks intrinsic nature").',
  },
  {
    id: 'dist-svabhava-hetu-vs-arya-svabhava',
    trapName: 'Conflating Dharmakīrti’s Svabhāva-hetu with Madhyamaka’s Refuted Svabhāva',
    subfield: 'dharmakirti-causal-realism',
    severity: 'Lethal',
    confusedPair: 'Dharmakīrti’s logical *svabhāva-hetu* (essential-property inference) vs. Nāgārjuna’s unfabricated eternal *svabhāva*',
    whySmartLearnersFallForIt:
      'The exact same Sanskrit word *svabhāva* is Dharmakīrti’s #1 valid reason AND Nāgārjuna’s #1 metaphysical target!',
    exactDistinction:
      'In Nāgārjuna (MMK 15.2), *svabhāva* means an impossible unfabricated, non-dependent absolute essence; in Dharmakīrti (NB 2.13), *svabhāva-hetu* simply means a *dependent momentary particular’s own causal/classificatory nature* (*tādātmya*, e.g. "produced → impermanent"!)—used precisely to prove *impermanence* rather than eternalism!',
    primarySourceDisproof: 'Dharmakīrti, Nyāyabindu 2.13 vs. Nāgārjuna, MMK 15.2.',
    quickDiagnosticTest: 'Check context: "produced (*kṛtaka*) is a *svabhāva-hetu* for impermanence"—completely conditioned and momentary, zero eternal *svabhāva*!',
    argueToExposeIt: 'Remind students that Śāntarakṣita literally uses a *svabhāva-hetu* (*ekānekaviyoga*) to prove *niḥsvabhāvatā* ("emptiness of svabhāva")!',
  },
  {
    id: 'dist-bhatta-jnatata-vs-nyaya',
    trapName: 'Confusing Bhāṭṭa Mīmāṃsā’s Jñātatā with Nyāya’s Anuvyavasāya',
    subfield: 'svasamvedana-idealism',
    severity: 'Lethal',
    confusedPair: 'Bhāṭṭa inferential *jñātatā* ("knownness" on object) vs. Nyāya second-order perception *anuvyavasāya*',
    whySmartLearnersFallForIt:
      'Both Kumārila (Bhāṭṭa) and Nyāya reject Buddhist *svasaṃvedana* (*svaprakāśa*) in favor of *paraprakāśa*.',
    exactDistinction:
      'Nyāya holds that cognition C1 is *directly perceived* by a second inner mental perception C2 (*anuvyavasāya*); Bhāṭṭa Mīmāṃsā denies cognitions are EVER perceived directly at all—holding we only *infer* (by *arthāpatti*) our own seeing from a newly produced property of "manifestness/knownness" (*jñātatā*) appearing on the pot!',
    primarySourceDisproof: 'Kumārila, Ślokavārttika Śūnyavāda; Śāntarakṣita, TS 2012–2030.',
    quickDiagnosticTest: 'How do you know you saw the pot? Nyāya: *second inner perception*; Bhāṭṭa: *inference from knownness on the pot*; Buddhist: *intrinsic svasaṃvedana*.',
    argueToExposeIt: 'Draw the 3-column Indian philosophy-of-mind comparison so students never collapse Kumārila into Nyāya.',
  },
];
