import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: '3+1 Epistemic Provenance Pattern in Brahmajāla (DN 1)',
    subfield: 'brahmajala-sixty-two-views',
    mechanics:
      'Across sassatavāda, ekaccasassatavāda, antānantavāda, and adhiccasamuppannavāda, DN 1 repeatedly attributes the earlier subtypes to limited yogic/meditative perception and adds a final subtype derived purely by speculative reasoning (takkī, vīmaṃsī).',
    canonicalExamples: [
      '4 Sassatavāda (3 past-life recall + 1 rationalist)',
      '4 Antānantavāda (3 kasiṇa spatial projections + 1 rationalist)',
      '2 Adhiccasamuppannavāda (1 Asaññasattā recall + 1 rationalist)',
    ],
    recognitionCue: 'Look for the closing "takkī hoti vīmaṃsī" subtype capping a list of meditative errors.',
    teachingHook: 'Demonstrates that early Buddhism critiques *both* naive contemplative mysticism and ungrounded armchair rationalism.',
    linkedConceptIds: ['pubbanta-eighteen-views', 'brahmajala-sixty-two-grid'],
  },
  {
    name: 'Horizon-Boundary Projection Fallacy',
    subfield: 'brahmajala-sixty-two-views',
    mechanics:
      'An epistemic failure to recall or perceive prior to boundary T (e.g., 40 eons, Brahmā’s empty palace, or waking from Asaññasattā) is illegitimately converted into an absolute ontological claim ("nothing existed before T" or "this has existed eternally").',
    canonicalExamples: [
      'Great Brahmā forgetting his descent from Ābhassara (DN 1.2.2–6)',
      'Former Asaññasattā deity inferring causeless origination (DN 1.2.29–32)',
      '40-eon yogin concluding beginningless eternalism (DN 1.1.33)',
    ],
    recognitionCue: 'Mistaking the limit of personal memory ("as far back as I remember") for the limit of reality.',
    teachingHook: 'Ask students: "If your childhood memory starts at age three, does that prove you popped out of nothing at age three?"',
    linkedConceptIds: ['ekaccasassatavada-brahma-delusion', 'pubbanta-eighteen-views'],
  },
  {
    name: 'Kṣatriya-to-Brahmin Esoteric Reversal Motif',
    subfield: 'sramana-second-urbanization',
    mechanics:
      'Both late Upaniṣads and early Buddhist Nikāyas feature Kṣatriya rulers or eastern sages instructing proud Vedic Brahmins on rebirth, karma, and true nobility—indexing the historical shift of intellectual leadership eastward.',
    canonicalExamples: [
      'King Pravāhaṇa Jaivali teaching Pañcāgnividyā to Āruṇi (ChU 5.3; BṛhU 6.2)',
      'King Aśvapati Kaikeya teaching Vaiśvānara Ātman (ChU 5.11)',
      'Gotama instructing Ambaṭṭha (DN 3) and Assalāyana (MN 93)',
    ],
    recognitionCue: 'A Brahmin master humbling himself before a Kṣatriya or śramaṇa teacher for esoteric truth.',
    teachingHook: 'Use ChU 5.3 alongside DN 2 to illustrate the Greater Magadha/Kṣatriya intellectual surge.',
    linkedConceptIds: ['punarmrtyu-samsara-genesis', 'greater-magadha-matrix'],
  },
  {
    name: 'Negative Moral Ledger via Opposite Metaphysics',
    subfield: 'six-teachers-samannaphala',
    mechanics:
      'Four seemingly incompatible philosophies—Kassapa’s nihilism, Gosāla’s fatalism, Ajita’s materialism, and Pakudha’s eternalist atomism—converge on the exact same practical consequence: denying that deliberate moral effort alters karmic destiny.',
    canonicalExamples: [
      'Pūraṇa Kassapa (zero merit/demerit)',
      'Makkhali Gosāla (inevitable niyati script)',
      'Ajita Kesakambalī (4 elements disperse) & Pakudha Kaccāyana (7 eternal bodies)',
    ],
    recognitionCue: 'Opposite ontologies (annihilationism vs. sevenfold eternalism) collapsing into identical ethical paralysis (abrahmacariyavāsa in MN 76).',
    teachingHook: 'Show that moral realism requires *both* causal continuity and open agency—missing from all four.',
    linkedConceptIds: ['purana-kassapa-akiriyavada', 'makkhali-gosala-niyati', 'pakudha-sattakayavada'],
  },
  {
    name: 'Catuskoṭi-Form Tetralemma Polarization',
    subfield: 'brahmajala-sixty-two-views',
    mechanics:
      'Speculative questions across pre-Buddhist India routinely split into four exhaustive logical combinations (P, ¬P, P∧¬P, ¬P∧¬¬P), visible in antānantavāda, amarāvikkhepa, and the avyākata riddles.',
    canonicalExamples: [
      'World finite / infinite / both / neither (DN 1.2.16–23)',
      'Sañjaya’s fourfold negation (DN 2.32)',
      'Tathāgata after death exists / does not / both / neither (MN 72)',
    ],
    recognitionCue: 'Any four-cornered symmetry of "A, not-A, both, neither."',
    teachingHook: 'Compare Sañjaya’s cowardly evasion of the four corners with the Buddha’s diagnostic rejection of the frame in MN 72.',
    linkedConceptIds: ['antananatavada-cosmic-bounds', 'avyakata-vs-amaravikkhepa'],
  },
  {
    name: 'Re-Sacralization via Moral Metaphor',
    subfield: 'vedic-yajna-rta',
    mechanics:
      'Instead of merely rejecting Vedic vocabulary ("sacrifice," "threefold Veda," "sacred fire," "purification bath"), early śramaṇas systematically hijack those prestigious nouns and redefine them ethically.',
    canonicalExamples: [
      'True "Three Fires" = greed, hatred, delusion vs. householder, parent, monastic (AN 7.44)',
      'True "Bathing" = moral purity vs. Phaggunī river dip (MN 7 Vatthūpama)',
      'True "Brāhmaṇa" = liberated sage (Dhp 383–423)',
    ],
    recognitionCue: 'A Vedic ritual term suddenly paired with psychological virtues ("not external water, but inner Dhamma washes evil").',
    teachingHook: 'Ask why strategic redefinition is rhetorically far stronger in debate than inventing alien jargon.',
    linkedConceptIds: ['pranagnihotra-interiorization', 'varnasrama-critique-buddhism'],
  },
  {
    name: 'Body–Mind Split Reified into Partial Eternalism',
    subfield: 'upanisadic-atman-brahman',
    mechanics:
      'When thinkers concede the decay of the visible body and sense-organs, they instinctively rescue immortality by isolating a subtler faculty—breath, intellect, witness, or citta—as an untouched eternal substance.',
    canonicalExamples: [
      'Kaṭha 1.3 separating mortal chariot-horses from immortal puruṣa',
      'DN 1.2.13–15 rationalist holding eyes/ears perish while citta/viññāṇa is eternal',
      'Monk Sāti holding "this same viññāṇa runs on unchanged" (MN 38)',
    ],
    recognitionCue: 'Arguments conceding bodily impermanence only to relocate permanence inside "pure awareness."',
    teachingHook: 'Highlight how MN 38 & DN 1 treat "eternal-mind / mortal-body" dualism as a primary obstacle to awakening.',
    linkedConceptIds: ['ekaccasassatavada-brahma-delusion', 'samkhya-purusa-prakrti-dualism'],
  },
  {
    name: 'Physicalization vs. Psychologization of Karma',
    subfield: 'sramana-karma-epistemology',
    mechanics:
      'Pre-Buddhist karma theories alternate between concrete physical models (ritual action on altar bricks; Jain karmic soot clinging to the soul) and psychological models (Upaniṣadic kāma–kratu; Buddhist cetanā).',
    canonicalExamples: [
      'Brāhmaṇa physical ritual exactitude',
      'Jain āsava particles & kāyadaṇḍa primacy (MN 56)',
      'Buddhist cetanā & manokamma primacy (AN 6.63, MN 56)',
    ],
    recognitionCue: 'Tests involving unintentional physical accidents or involuntary suffering (blind step on an insect).',
    teachingHook: 'Physicalized karma yields extreme bodily immobilization (Jain); psychologized karma yields mindful mental vigilance (Buddhist).',
    linkedConceptIds: ['jain-kamma-vs-buddhist-cetana', 'devadaha-threefold-critique'],
  },
  {
    name: 'Closed Single-Cause Determinism Trap',
    subfield: 'sramana-karma-epistemology',
    mechanics:
      'Whenever an ancient school isolates a single omnipotent determinant—past karma alone, God’s will alone, or cosmic fate alone—it collapses present human agency into fatalistic despair.',
    canonicalExamples: [
      'Pubbekatahetuvāda (past-karma-only determinism, MN 101)',
      'Issaranimmānahetuvāda (divine creator determinism, AN 3.61)',
      'Ahetu-appaccayavāda / Niyati (Makkhali Gosāla, DN 2.20)',
    ],
    recognitionCue: 'Any universal quantifier ("all suffering/pleasure is caused *solely* by X").',
    teachingHook: 'Contrast single-cause fatalism with Sīvaka Sutta’s (SN 36.21) eightfold multi-conditional ecology.',
    linkedConceptIds: ['devadaha-threefold-critique', 'makkhali-gosala-niyati'],
  },
  {
    name: 'Ascetic Self-Mortification vs. Formless Escapism Polarity',
    subfield: 'samkhya-yoga-proto-dualism',
    mechanics:
      'Pre-Buddhist renouncers oscillated between punishing the body to burn past karmic substance (Jain/Ājīvika tapas) and withdrawing consciousness into rarefied formless spheres (Āḷāra/Uddaka samāpatti)—neither uprooting craving and ignorance.',
    canonicalExamples: [
      'Gotama’s Uruvelā extreme fasting & breath-arrest (MN 36)',
      'Nigaṇṭha tapas-nirjarā (MN 101)',
      'Āḷāra & Uddaka’s 7th & 8th arūpa attainments (MN 26)',
    ],
    recognitionCue: 'Extreme bodily pain OR ultra-refined trance mistaken for final awakening.',
    teachingHook: 'The Buddhist Middle Way avoids *both* bodily torture and meditative escapism by pairing calm jhāna with analytical insight.',
    linkedConceptIds: ['alara-uddaka-samapatti', 'yoga-pratyahara-dhyana'],
  },
  {
    name: 'Biological & Empirical Universalism Against Birth-Caste',
    subfield: 'sramana-second-urbanization',
    mechanics:
      'Anti-caste śramaṇa arguments bypass mythic origin stories by appealing directly to shared human anatomy, cross-border social fluidity, uniform physical laws, and universal ethical capacity.',
    canonicalExamples: [
      'Assalāyana Sutta (MN 93: Yona–Kamboja two-class fluidity & fire test)',
      'Vāseṭṭha Sutta (MN 98: human species vs. distinct animal species)',
      'Aggañña Sutta (DN 27: evolutionary social contract satire)',
    ],
    recognitionCue: 'Appeals to womb-birth equality, fire-burning parity, or comparative foreign societies.',
    teachingHook: 'Show how empirical observation was weaponized in the 5th century BCE against sacred cosmogonic hierarchy.',
    linkedConceptIds: ['varnasrama-critique-buddhism', 'purusa-sukta-cosmogony'],
  },
  {
    name: 'Coarse Verificationism Confusing Detection Limits with Non-Existence',
    subfield: 'sramana-karma-epistemology',
    mechanics:
      'Materialist sceptics demand macroscopic physical evidence (weight change, sealed-jar inspection, returning ghosts) for non-physical causal continuity, committing a category error between coarse matter and mental conditioning.',
    canonicalExamples: [
      'Chieftain Pāyāsi’s corpse-scales and sealed-jar trials (DN 23)',
      'Ajita Kesakambalī’s charnel-ground ashes reduction (DN 2.23)',
      'Kumāra Kassapa’s dream, fire-stick, and blind-man counter-analogies (DN 23)',
    ],
    recognitionCue: 'Arguments of the form "We weighed/opened the body and saw nothing exit, therefore mind/karma stops."',
    teachingHook: 'Point out that even modern neuroscience cannot "weigh" a first-person dream in grams—only measure physical correlates.',
    linkedConceptIds: ['payasi-empirical-reductio', 'ajita-kesakambali-materialism'],
  },
  {
    name: 'Pre-Classical Terminological Fluidity',
    subfield: 'samkhya-yoga-proto-dualism',
    mechanics:
      'Before classical darśana manuals (4th–8th c. CE), key terms—sāṃkhya, yoga, lokāyata, puruṣa, ātman, nibbāna—shifted meanings Fluidly across Upaniṣads, Mahābhārata strata, and Pāli Nikāyas.',
    canonicalExamples: [
      'Kaṭha 1.3 calling the supreme state "Puruṣa" alongside "Mahān Ātmā"',
      'Early Nikāyas using "Lokāyata" for Brahmin dialectical casuistry before Cārvāka materialism',
      'Jain/Ājīvika/Buddhist divergent definitions of "nibbāna" and "āsava"',
    ],
    recognitionCue: 'Danger of importing 500-years-later textbook definitions into 5th-century BCE dialogues.',
    teachingHook: 'Always ask: "What does this term mean *in this specific century and text*?" before translating.',
    linkedConceptIds: ['proto-samkhya-chariot', 'carvaka-lokayata-hedonism-nuance'],
  },
  {
    name: 'Two-Truth Structural Contrast: Upaniṣadic vs. Jain vs. Buddhist',
    subfield: 'upanisadic-atman-brahman',
    mechanics:
      'Three major traditions distinguish apparent multiplicity from deeper reality differently: Upaniṣads (names/forms are mere speech masking One Sat), Jains (modes change while enduring dravya persists), and Buddhists (conventional person-names organize selfless dependent processes).',
    canonicalExamples: [
      'Chāndogya 6.1 (vācārambhaṇaṃ vikāro nāmadheyam)',
      'Bhagavatī Sūtra (dravya vs. paryāya)',
      'DN 9 Poṭṭhapāda ("these are merely worldly conventions, loka-samaññā")',
    ],
    recognitionCue: 'Phrases warning that everyday names ("pot," "person," "self") are linguistic conventions.',
    teachingHook: 'Teach students that noticing conventionality of names is common across all three—what differs is *what remains* underneath.',
    linkedConceptIds: ['upani-atman-brahman', 'jain-syadvada-anekanta-roots'],
  },
  {
    name: 'Second-Order Diagnostic Shift from Ontology to Affective Craving',
    subfield: 'brahmajala-sixty-two-views',
    mechanics:
      'Rather than refuting speculative ontologies solely through counter-metaphysics, early Buddhism consistently pivots from "Is Theory X true?" to "What craving, feeling, and clinging (vedanā → taṇhā → upādāna) motivates asserting Theory X as absolute?"',
    canonicalExamples: [
      'Brahmajāla Sutta refrain (DN 1.3.32–74)',
      'Aṭṭhakavagga view-clinging critique (Sutta Nipāta 4)',
      'Aggivacchagotta Sutta (MN 72: "the jungle of views")',
    ],
    recognitionCue: 'A debate shifting from metaphysical truth-values to the psychological distress caused by view-attachment.',
    teachingHook: 'This therapeutic pivot is the direct ancestor of Nāgārjuna’s relinquishing of all views (MMK 27.30).',
    linkedConceptIds: ['paritassitavipphandita-genealogy', 'avyakata-vs-amaravikkhepa'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Gaṇasaṅgha Constitutionalism & Bhāṇaka Preservation of DN 1–2',
    structuralParallel:
      'Vajjian republican assembly protocols (DN 16) shaped the consensus procedures of the First and Second Councils, while bhāṇaka reciter lineages preserved the Brahmajāla and Sāmaññaphala lists.',
    keyContrast:
      'Republican assemblies governed clan territories by hereditary oligarchy; Buddhist council assemblies governed renouncers across former castes by Vinaya precedent.',
    teachingBridge:
      'Link DN 16’s seven Vajjian conditions directly to the Rājagaha and Vesālī council narratives.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Pudgalavāda "Person" vs. Upaniṣadic Ātman & Pakudha’s Jīva',
    structuralParallel:
      'When Vātsīputrīya–Pudgalavādins later posited an "inexpressible person" (pudgala) neither identical with nor separate from the skandhas, rival Buddhist schools accused them of smuggling pre-Buddhist Ātman/tīrthika substance back inside the Saṅgha.',
    keyContrast:
      'Upaniṣads affirm Ātman as eternal absolute; Pudgalavādins insist the pudgala is only a pragmatic/non-substantial carrier that ceases in parinirvāṇa—yet critics saw structural continuity.',
    teachingBridge:
      'Compare Sāti’s unchanging viññāṇa in MN 38 with Kathāvatthu 1.1’s opening refutation of Pudgalavāda.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Vibhajjavāda Analytical Method (MN 99, AN 4.42)',
    structuralParallel:
      'The Theravāda school’s proud historical title "Vibhajjavāda" ("Doctrine of Analysis") descends directly from the Buddha’s anti-dogmatic analytical method used against ekaṃsavāda Brahmins and Jain syādvāda.',
    keyContrast:
      'Nikāya vibhajjavāda breaks down ambiguous questions contextually; Abhidhamma systematizes it into exhaustive dhammas, cittavīthi, and 24 Paṭṭhāna conditions.',
    teachingBridge:
      'Trace Kathāvatthu’s refutation of rival schools back to the analytical template in AN 4.42.',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Svabhāva Dharma Pluralism vs. Pakudha’s Seven Eternal Kāyas',
    structuralParallel:
      'Both Pakudha Kaccāyana and Sarvāstivāda–Vaibhāṣika seek irreducible fundamental constituents (kāyas vs. dharmas) to ground real existence and avoid nihilism.',
    keyContrast:
      'Pakudha’s seven bodies are uncreated, static, non-conditioned eternal substances (including an eternal jīva); Vaibhāṣika conditioned dharmas are momentary in functional efficacy (kāritra) and exclude any self/ātman.',
    teachingBridge:
      'Ask students whether Vaibhāṣika "past and future dharmas exist (sarvam asti)" risks sliding back toward pre-Buddhist eternalism—a critique Sautrāntikas actually made!',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Ālayavijñāna vs. Upaniṣadic Ātman & DN 1 Mind-Eternalism',
    structuralParallel:
      'To explain karmic seeds and unconscious deep-sleep/nirodha continuity without a physicalist gap, Yogācāra posited the storehouse consciousness (ālayavijñāna)—which texts like Saṃdhinirmocana admit could be mistaken by fools for an Ātman.',
    keyContrast:
      'Upaniṣadic Ātman (and DN 1’s fourth partial-eternalist view) is permanent and unchanging; ālayavijñāna is likened to a roaring torrent changing every instant and transformed into non-conceptual wisdom at awakening.',
    teachingBridge:
      'Read Saṃdhinirmocana Sūtra’s warning about mistaking ālaya for ātman alongside MN 38’s rebuke of Sāti.',
  },
  {
    targetSuiteId: 'tathagatagarbha-synthesis',
    targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
    bridgeConcept: 'Buddha-nature Rhetoric vs. Upaniṣadic Self-Essence',
    structuralParallel:
      'Tathāgatagarbha sūtras (like Mahāparinirvāṇa Sūtra) deliberately employ positive epithets ("permanence, bliss, self, purity") and explicitly warn they sound dangerously close to non-Buddhist tīrthika Ātman doctrines.',
    keyContrast:
      'Upaniṣadic Ātman is an independent monistic substance; orthodox Indian Tathāgatagarbha interpreters (Ratnagotravibhāga) clarify that "Self" here means emptiness/non-duality of defilements or pure potential for awakening, not an unchanging ego-soul.',
    teachingBridge:
      'Use Laṅkāvatāra Sūtra’s explicit question ("Doesn’t Tathāgatagarbha resemble the tīrthikas’ Ātman?") to show Buddhists themselves remembered the pre-Buddhist boundary.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Anti-Cārvāka Physicalism & Anti-Vedic Śruti Epistemology',
    structuralParallel:
      'Dharmakīrti’s Pramāṇavārttika (especially the Pramāṇasiddhi chapter proving rebirth against Cārvākas and refuting Vedic infallibility) continues the exact two-front war waged in DN 13 (Tevijja) and DN 23 (Pāyāsi).',
    keyContrast:
      'Early Nikāyas use parables and experiential tests; Pramāṇa philosophers formalize these into strict inference (anumāna), perception (pratyakṣa), and causal-efficacy (arthakriyā) proofs.',
    teachingBridge:
      'Pair Kumāra Kassapa’s rebuttal of Pāyāsi (DN 23) with Dharmakīrti’s refutation of mind-from-elements emergence.',
  },
  {
    targetSuiteId: 'ambedkar-navayana-liberation',
    targetSuiteTitle: 'Ambedkar, Navayāna & Anti-Caste Liberation',
    bridgeConcept: 'Deconstruction of Puruṣa Sūkta Varṇa & Brahminical Karman',
    structuralParallel:
      'Dr. B. R. Ambedkar’s 20th-century liberation hermeneutics directly retrieves the pre-Buddhist anti-varṇa polemics of Assalāyana (MN 93), Vāseṭṭha (MN 98), and Aggañña (DN 27) against Vedic Puruṣa-birth hierarchy.',
    keyContrast:
      'Early Nikāyas primarily combated cosmic-birth arrogance while maintaining monastic neutrality toward lay politics; Ambedkar turns early Buddhist egalitarianism into an explicit modern constitutional and anti-caste revolution.',
    teachingBridge:
      'Compare Ambedkar’s "The Buddha and His Dhamma" Book III on caste and karma with MN 93 and AN 6.63.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-rta-equals-niyati',
    trapName: 'Conflating Vedic Ṛta with Ājīvika Niyati',
    subfield: 'vedic-yajna-rta',
    severity: 'Subtle',
    confusedPair: 'Vedic Ṛta vs. Makkhali Gosāla’s Niyati',
    whySmartLearnersFallForIt:
      'Both translate roughly as "cosmic law/order" predating human individual choice.',
    exactDistinction:
      'Ṛta is cooperative cosmic-ritual order sustained by truthful speech and yajña offerings; Niyati is blind, unalterable fatalism that makes all ritual, speech, and moral striving completely futile.',
    primarySourceDisproof: 'Ṛgveda 4.23 vs. Sāmaññaphala Sutta (DN 2.20).',
    quickDiagnosticTest: 'Does ritual or moral truthfulness sustain the order? Yes = ṛta; No = niyati.',
    argueToExposeIt:
      'Show that a Vedic priest could violate ṛta (falling into anṛta) and repair it via yajña, whereas nothing can ever violate or alter Gosāla’s niyati.',
  },
  {
    id: 'dist-punarmrtyu-not-eternal-hell',
    trapName: 'Misreading Punarmṛtyu as Moral Retribution in Hell',
    subfield: 'vedic-yajna-rta',
    severity: 'Subtle',
    confusedPair: 'Late Brāhmaṇa Punarmṛtyu vs. Post-Upaniṣadic Moral Saṃsāra',
    whySmartLearnersFallForIt:
      'Both involve dying repeatedly after leaving the earthly body.',
    exactDistinction:
      'Punarmṛtyu in Śatapatha Brāhmaṇa initially meant the dread that even *meritorious* ritualists who reached heaven would eventually die again once sacrificial potency ran out—a ritual depletion problem, before moralized earthly rebirth took shape.',
    primarySourceDisproof: 'Śatapatha Brāhmaṇa 10.4.3.10.',
    quickDiagnosticTest: 'Ask: Is the subject dying again *inside the heavenly world* because finite yajña-merit expired? Yes = punarmṛtyu.',
    argueToExposeIt:
      'Trace the three steps: fear of dying in heaven (punarmṛtyu) → return via moon/rain (pitṛyāṇa) → universal moral cycle of saṃsāra.',
  },
  {
    id: 'dist-buddha-as-vedic-reformer',
    trapName: 'The "Buddhism as Reformed Hinduism / Upaniṣad" Myth',
    subfield: 'sramana-second-urbanization',
    severity: 'Classic',
    confusedPair: 'Autonomous Greater Magadha Śramaṇa Tradition vs. Internal Upaniṣadic Reform',
    whySmartLearnersFallForIt:
      'Both criticize animal sacrifice and ritual externalities, and share terms like ātman/attā, dharma/dhamma, and karma/kamma.',
    exactDistinction:
      'Geographically (Greater Magadha vs. Kuru–Pañcāla) and doctrinally (anattā vs. ātman–Brahman, rejection of Vedic śruti vs. reinterpretation of Veda), early Buddhism emerged alongside Jainism and Ājīvikism in an independent eastern renouncer matrix.',
    primarySourceDisproof: 'DN 2 (Sāmaññaphala), MN 22 (Alagaddūpama), Patañjali Mahābhāṣya 2.4.9.',
    quickDiagnosticTest: 'Check whether the text accepts Vedic revelation (Upaniṣads still honor Veda as aparā vidyā or om) or flatly rejects it (Buddhism/Jainism).',
    argueToExposeIt:
      'Cite MN 22’s explicit condemnation of Upaniṣadic-style World-Self identity as "total folly" and Patañjali’s "snake and mongoose" hostility.',
  },
  {
    id: 'dist-neti-neti-equals-sunyata',
    trapName: 'Equating Yājñavalkya’s Neti-Neti with Anattā or Śūnyatā',
    subfield: 'upanisadic-atman-brahman',
    severity: 'Lethal',
    confusedPair: 'Upaniṣadic Apophatic Monism (Neti-Neti) vs. Buddhist Non-Self (Anattā)',
    whySmartLearnersFallForIt:
      'Both vigorously deny that any finite object, body part, or thought is the Ultimate.',
    exactDistinction:
      'Neti-neti strips away finite predicates in order to uncover an eternal, absolute, self-luminous Witness-Substrate ("truth of truth"); anattā denies that any such permanent Witness-Substrate exists anywhere inside or beyond the aggregates.',
    primarySourceDisproof: 'Bṛhadāraṇyaka Upaniṣad 2.3.6 ("satyasya satyam") vs. MN 22 & SN 22.59.',
    quickDiagnosticTest: 'After negating all objects, does an eternal Seer/Knower remain? Yes = Yājñavalkya; No = Gotama.',
    argueToExposeIt:
      'Quote BṛhU 2.4.14 ("by what would one know the Knower?") against MN 38 ("consciousness arises strictly from conditions").',
  },
  {
    id: 'dist-buddha-kept-secret-atman',
    trapName: 'The "True Big Self (Ātman) vs. Little Ego" Projection',
    subfield: 'upanisadic-atman-brahman',
    severity: 'Lethal',
    confusedPair: 'Neo-Vedāntic Perennialist Reading vs. Canonical Nikāya Anattā',
    whySmartLearnersFallForIt:
      'In Dhammapada 160 ("attā hi attano nātho," "oneself is one’s own refuge"), Pāli "attā" translates colloquially as reflexive "oneself," tempting readers to import metaphysical Ātman.',
    exactDistinction:
      'Conventional reflexive pronoun usage ("take responsibility for yourself," Dhp 160) is explicitly separated from metaphysical Self-doctrine (attavāda); MN 22 and SN 22.59 sweep away *both* small bodily egos *and* cosmic Upaniṣadic Self-candidates.',
    primarySourceDisproof: 'Alagaddūpama Sutta (MN 22.25); Sabbe dhammā anattā (Dhp 279).',
    quickDiagnosticTest: 'Ask: Does the text distinguish an impermanent ego from a permanent transcendent Ātman, or does it state "all dhammas—conditioned AND unconditioned (nibbāna)—are non-self"? (Dhp 279 uses *dhammā*, not just *saṅkhārā*!).',
    argueToExposeIt:
      'Point directly to Dhammapada 277–279: 277–278 say all *saṅkhārā* (conditioned things) are impermanent and dukkha, while 279 deliberately widens to "sabbe *dhammā* anattā" (including the unconditioned nibbāna)!',
  },
  {
    id: 'dist-samkhya-buddhi-is-purusa',
    trapName: 'Placing Intellect (Buddhi) & Ego (Ahaṃkāra) Inside Puruṣa',
    subfield: 'samkhya-yoga-proto-dualism',
    severity: 'Subtle',
    confusedPair: 'Sāṃkhya Material Mind (Buddhi/Manas ∈ Prakṛti) vs. Cartesian Immaterial Mind',
    whySmartLearnersFallForIt:
      'Western philosophy equates all mental cognition (intellect, ego, thought) with immaterial soul/mind opposed to physical body.',
    exactDistinction:
      'In Kaṭha Upaniṣad and Sāṃkhya dualism, intellect (buddhi), ego-sense (ahaṃkāra), and mind (manas) are subtle *material evolutes of prakṛti*—the charioteer and reins—whereas puruṣa is pure contentless witnessing consciousness.',
    primarySourceDisproof: 'Kaṭha Upaniṣad 1.3.3–11; Sāṃkhyakārikā 22–24.',
    quickDiagnosticTest: 'In Sāṃkhya, when you think "I am smart," is that occurring in puruṣa or prakṛti? Prakṛti (buddhi/ahaṃkāra)!',
    argueToExposeIt:
      'Remind students that Sāṃkhya’s dualism splits *pure witness* from *mind-plus-body*, NOT *mind* from *body*.',
  },
  {
    id: 'dist-classical-samkhya-anachronism',
    trapName: 'Reading Classical Īśvarakṛṣṇa Sāṃkhya Back Into 5th c. BCE',
    subfield: 'samkhya-yoga-proto-dualism',
    severity: 'Subtle',
    confusedPair: 'Proto-Sāṃkhya Yoga Strata vs. Classical Atheistic 25-Tattva Sāṃkhya',
    whySmartLearnersFallForIt:
      'Textbooks summarize Sāṃkhya as a neat 25-tattva system and retroactively assign it to Kapila before the Buddha.',
    exactDistinction:
      'Pre-Buddhist and early Upaniṣadic strata (Kaṭha, Śvetāśvatara, MN 26) show fluid, often panentheistic or yogic-absorption hierarchies without the rigid 25-tattva atheism formalized centuries later in Īśvarakṛṣṇa’s Sāṃkhyakārikā.',
    primarySourceDisproof: 'Kaṭha Upaniṣad 1.3.10–11 (lists mahān ātmā & avyakta without classical ahaṃkāra slot); Śvetāśvatara 4.5 (retains Īśvara).',
    quickDiagnosticTest: 'Check whether Īśvara/Brahmā is still present or whether the 25-tattva list is incomplete/fluid.',
    argueToExposeIt:
      'Compare Kaṭha 1.3.10’s 7-step ladder against classical Sāṃkhya’s 25 tattvas to expose the historical evolution.',
  },
  {
    id: 'dist-alara-uddaka-as-nihilists',
    trapName: 'Reading Āḷāra’s "Sphere of Nothingness" as Nihilism',
    subfield: 'samkhya-yoga-proto-dualism',
    severity: 'Classic',
    confusedPair: 'Ākiñcaññāyatana (7th Formless Samāpatti) vs. Metaphysical Nihilism / Ucchedavāda',
    whySmartLearnersFallForIt:
      'English "nothingness" sounds identical to Ajita’s "nothing exists after death."',
    exactDistinction:
      'Ākiñcaññāyatana is an elevated yogic meditative absorption ("there is nothing whatever" as perceptual focus) believed by Āḷāra Kālāma to yield sublime rebirth/liberation, NOT physicalist annihilation.',
    primarySourceDisproof: 'Ariyapariyesanā Sutta (MN 26.15); Āneñjasappāya Sutta (MN 106).',
    quickDiagnosticTest: 'Does the teacher prescribe celibate meditation leading to celestial survival for eons? Yes = Āḷāra; No = Ajita.',
    argueToExposeIt:
      'Point out that in MN 26 Gotama explicitly realizes Āḷāra’s path leads to *rebirth* in the Sphere of Nothingness—not extinction!',
  },
  {
    id: 'dist-ajita-as-hedonist',
    trapName: 'Projecting Medieval Cārvāka Wine-and-Ghee Hedonism onto Ajita',
    subfield: 'six-teachers-samannaphala',
    severity: 'Subtle',
    confusedPair: 'Ajita Kesakambalī (Ascetic Śramaṇa Materialist) vs. Later Cārvāka Bon-Vivant Caricatures',
    whySmartLearnersFallForIt:
      'All Indian materialists get lumped under Mādhava’s 14th-century verse "borrow money and drink ghee."',
    exactDistinction:
      'Ajita Kesakambalī ("wearer of the coarse hair-blanket") lived as an austere wandering śramaṇa even while teaching four-element annihilationism and denying karmic merit—no sensual hedonism is attributed to him in DN 2.',
    primarySourceDisproof: 'Sāmaññaphala Sutta (DN 2.23).',
    quickDiagnosticTest: 'Check DN 2.23: does Ajita urge orgies and ghee-drinking, or simply assert that charity, sacrifice, and asceticism yield no post-mortem fruit?',
    argueToExposeIt:
      'Explain that wearing a scratchy kesakambala cloak was an extreme ascetic hardship, showing Ajita practiced austere non-attachment despite rejecting rebirth.',
  },
  {
    id: 'dist-pakudha-only-4-elements',
    trapName: 'Forgetting Sukha, Dukkha & Jīva in Pakudha’s Ontology',
    subfield: 'six-teachers-samannaphala',
    severity: 'Classic',
    confusedPair: 'Pakudha’s Seven Substances vs. Ajita’s Four Elements',
    whySmartLearnersFallForIt:
      'Both begin with earth, water, fire, and air, and both deny killing carries moral guilt.',
    exactDistinction:
      'Pakudha explicitly adds pleasure (sukha), pain (dukkha), and eternal life-soul (jīva) as uncreated, indestructible substances—making him a pluralist eternalist, not a physicalist.',
    primarySourceDisproof: 'DN 2.26.',
    quickDiagnosticTest: 'Count to seven: 4 elements + 2 feelings + 1 jīva = Pakudha.',
    argueToExposeIt:
      'Ask: "Can a materialist annihilationist posit an uncreated eternal jīva?" No—that belongs exclusively to Pakudha.',
  },
  {
    id: 'dist-nigantha-bodily-only-caricature',
    trapName: 'Claiming Early Jains Completely Ignored Mental Karma',
    subfield: 'six-teachers-samannaphala',
    severity: 'Lethal',
    confusedPair: 'Jain Ranking (Kāyadaṇḍa > Manodaṇḍa) vs. Complete Denial of Mental Action',
    whySmartLearnersFallForIt:
      'MN 56 dramatically pits Buddhist mental primacy against Jain bodily primacy, tempting students into an all-or-nothing binary.',
    exactDistinction:
      'In MN 56 itself, Dīghatapassī explicitly affirms *three* rods of action (kāyadaṇḍa, vacīdaṇḍa, manodaṇḍa), merely ranking *bodily* action as the most reprehensible for karmic influx—not denying mental action altogether.',
    primarySourceDisproof: 'Upāli Sutta (MN 56.4: "tīṇi daṇḍāni... kāyadaṇḍaṃ mahāsāvajjataraṃ").',
    quickDiagnosticTest: 'Did the Nigaṇṭhas deny manodaṇḍa exists, or only rank kāyadaṇḍa *higher* than manodaṇḍa?',
    argueToExposeIt:
      'Quote MN 56 directly: Tapassī calls bodily, verbal, and mental actions distinct and mutually independent, ranking bodily daṇḍa highest—which is why the Buddha’s intentional-action counterexamples sting so effectively.',
  },
  {
    id: 'dist-brahmajala-all-62-wrong-by-logic',
    trapName: 'Assuming All 62 Brahmajāla Views Were Simply Bad Logic',
    subfield: 'brahmajala-sixty-two-views',
    severity: 'Subtle',
    confusedPair: 'Bookish Metaphysics vs. Contemplative-Memory Overgeneralization',
    whySmartLearnersFallForIt:
      'Modern readers approach a "62-view taxonomy" like a history of academic philosophical syllogisms.',
    exactDistinction:
      'In DN 1, the majority of eternalist, partial-eternalist, spatial, and counterfeit-nibbāna views originate from *genuine, hard-won meditative absorptions and past-life recall* whose finite horizons get ontologized—only a minority stem from pure reasoning (takka).',
    primarySourceDisproof: 'Brahmajāla Sutta (DN 1.1.30–35, 1.2.2–12, 1.3.19–25).',
    quickDiagnosticTest: 'Check how often DN 1 says "by ardor, exertion, application, and right attention he attains such mental concentration..." before making the metaphysical leap!',
    argueToExposeIt:
      'Point out the irony: the Buddha grants the rival yogins extraordinary psychic concentration, then pinpoints the exact epistemic step where they jump beyond their data.',
  },
  {
    id: 'dist-ditthadhammanibbana-means-buddhism-rejects-jhana',
    trapName: 'Thinking DN 1’s Critique of Diṭṭhadhammanibbāna Rejects Jhāna',
    subfield: 'brahmajala-sixty-two-views',
    severity: 'Lethal',
    confusedPair: 'Rejecting Jhāna as Final Liberation vs. Rejecting Jhāna as Practice',
    whySmartLearnersFallForIt:
      'DN 1 lists the four rūpa-jhānas as views 59–62 inside the Net of Wrong Views!',
    exactDistinction:
      'DN 1 condemns mistaking any of the four jhānas *for supreme final nibbāna itself* (thereby stopping short while latent craving persists); in the very next sutta (DN 2), the Buddha praises and teaches all four jhānas as indispensable training steps before wisdom-knowledge.',
    primarySourceDisproof: 'DN 1.3.20–25 vs. Sāmaññaphala Sutta (DN 2.75–82).',
    quickDiagnosticTest: 'Is the jhāna treated as a stepping-stone to āsavakkhaya (DN 2) or worshiped as finished nibbāna (DN 1)?',
    argueToExposeIt:
      'Compare DN 1 (views 59–62) side-by-side with DN 2.75–82: the exact same jhāna formula shifts from trap to vehicle depending on whether clinging terminates.',
  },
  {
    id: 'dist-brahmajala-uccheda-only-physical',
    trapName: 'Restricting Ucchedavāda in DN 1 to Gross Physical Materialism',
    subfield: 'brahmajala-sixty-two-views',
    severity: 'Subtle',
    confusedPair: 'Gross Four-Element Annihilationism vs. Seven-Stratum Ucchedavāda',
    whySmartLearnersFallForIt:
      'Ajita Kesakambalī is the most famous annihilationist, so readers assume all ucchedavāda reduces to gross body-elements.',
    exactDistinction:
      'DN 1.3.9–16 lists *seven* strata of ucchedavāda, escalating from the gross physical self through divine sensual, mind-made, and all four formless selves—every level becomes ucchedavāda if one asserts that subtle self gets annihilated at death.',
    primarySourceDisproof: 'Brahmajāla Sutta (DN 1.3.9–16).',
    quickDiagnosticTest: 'Can someone believe in a non-physical mind-made self right now and still be an annihilationist? Yes, in DN 1!',
    argueToExposeIt:
      'Walk through levels 2–7 in DN 1.3.10–15 to show the Buddha’s astonishing precision in anticipating "spiritual annihilationists."',
  },
  {
    id: 'dist-brahma-is-upani-brahman',
    trapName: 'Conflating DN 1’s Deluded Mahā Brahmā with Neuter Brahman',
    subfield: 'brahmajala-sixty-two-views',
    severity: 'Classic',
    confusedPair: 'Personal Masculine Creator-Deva (Mahā Brahmā) vs. Impersonal Neuter Absolute (Brahman)',
    whySmartLearnersFallForIt:
      'Careless translations spell both "Brahma" without diacritics or grammatical context.',
    exactDistinction:
      'Mahā Brahmā in DN 1 & DN 11 is a localized, masculine, lonely cosmic ruler residing in a palace who mistakes priority for omnipotence; Upaniṣadic Brahman (neuter) is attributeless non-dual ground of being.',
    primarySourceDisproof: 'DN 1.2.2–6; Kevaddha Sutta (DN 11) vs. Bṛhadāraṇyaka 3.8.8.',
    quickDiagnosticTest: 'Does the figure speak from a throne in a heavenly palace ("I am Maker and Father")? Masculine Brahmā.',
    argueToExposeIt:
      'Explain that DN 1 critiques theistic creationism via Brahmā, whereas MN 22 and SN 22.59 critique Upaniṣadic substance-monism via anattā.',
  },
  {
    id: 'dist-karma-is-everything-fatalism',
    trapName: 'Believing "Everything You Experience Is 100% Past Karma"',
    subfield: 'sramana-karma-epistemology',
    severity: 'Lethal',
    confusedPair: 'Popular Karma-Fatalism (Pubbekatahetuvāda) vs. Early Buddhist Multi-Conditionality',
    whySmartLearnersFallForIt:
      'Popular culture treats "karma" as total cosmic justice explaining every stubbed toe and pandemic.',
    exactDistinction:
      'Both AN 3.61 and MN 101 explicitly reject "all pleasure/pain is caused by past deeds" (pubbekatahetu) as an ethical-crippling non-Buddhist view (associated with Jains), and SN 36.21 specifies seven non-karmic causes of feeling (bile, phlegm, wind, imbalance, climate, stress, external violence) alongside kamma.',
    primarySourceDisproof: 'Titthāyatana Sutta (AN 3.61); Devadaha Sutta (MN 101); Sīvaka Sutta (SN 36.21).',
    quickDiagnosticTest: 'Ask: Does the Buddha say a headache or storm injury can arise purely from weather/phlegm/external assault without past kamma? Yes (SN 36.21)!',
    argueToExposeIt:
      'Cite SN 36.21 directly to dismantle victim-blaming karma clichés.',
  },
  {
    id: 'dist-vedic-varna-unchanged-in-early-rgveda',
    trapName: 'Assuming Rigid Four-Varṇa Hierarchy Appears Throughout All Ṛgveda Books',
    subfield: 'vedic-yajna-rta',
    severity: 'Subtle',
    confusedPair: 'Late 10th-Maṇḍala Puruṣa Sūkta vs. Earlier Family Books (RV 2–7)',
    whySmartLearnersFallForIt:
      'The four varṇas are treated as timeless features of Vedic society from day one.',
    exactDistinction:
      'The Puruṣa Sūkta (RV 10.90) is the sole passage in the entire Ṛgveda mentioning the four varṇas (including śūdra), belonging to the late tenth maṇḍala rather than the older pastoral family books (2–7).',
    primarySourceDisproof: 'Ṛgveda 10.90.12 (comparative philological stratification).',
    quickDiagnosticTest: 'Check which maṇḍala of the Ṛgveda contains Puruṣa Sūkta: Book 10 (late).',
    argueToExposeIt:
      'Highlight how even inside Vedic literature, rigid hereditary varṇa mythology is a late historical development—making the Buddhist critique in DN 27 even sharper.',
  },
  {
    id: 'dist-ganasangha-modern-democracy',
    trapName: 'Equating Vajjian Gaṇasaṅghas with Universal Modern Democracy',
    subfield: 'sramana-second-urbanization',
    severity: 'Subtle',
    confusedPair: 'Oligarchic Clan Republics (Gaṇasaṅghas) vs. Universal Suffrage Democracy',
    whySmartLearnersFallForIt:
      'Translating "gaṇasaṅgha" as "republic" invites projecting modern egalitarian voting onto ancient Magadha.',
    exactDistinction:
      'Vajjian and Śākyan gaṇasaṅghas were *aristocratic kṣatriya clan oligarchies* where ruling elders assembled without a king—not universal-franchise states. It was the Buddhist *Saṅgha* that extended assembly equality to former Brahmins, merchants, and outcastes.',
    primarySourceDisproof: 'Mahāparinibbāna Sutta (DN 16.1); Vinaya Cullavagga 4.',
    quickDiagnosticTest: 'Distinguish clan-oligarchy politics (Vajji) from cross-caste monastic constitutionalism (Buddhist Saṅgha).',
    argueToExposeIt:
      'Credit gaṇasaṅghas for parliamentary assembly form, and credit the early Saṅgha for universalizing membership across castes.',
  },
  {
    id: 'dist-lokayata-always-materialism',
    trapName: 'Assuming "Lokāyata" in Every Nikāya Passage Means Physicalist Materialism',
    subfield: 'six-teachers-samannaphala',
    severity: 'Lethal',
    confusedPair: 'Early Nikāya "Lokāyata" (Brahmin Sophistry/Casuistry) vs. Later Cārvāka Materialism',
    whySmartLearnersFallForIt:
      'In classical Indian philosophy, Lokāyata and Cārvāka are strict synonyms for anti-Vedic materialism.',
    exactDistinction:
      'In early Pāli suttas (e.g., DN 5, AN 3.58), "lokāyata" appears inside standard lists of *learned Brahmin curriculum* alongside grammar and etymology—denoting clever worldly debate/casuistry before later centuries specialized the term for physicalist materialism.',
    primarySourceDisproof: 'Kūṭadanta Sutta (DN 5); Assalāyana Sutta (MN 93); SN 12.48 (Lokāyatika Brāhmaṇa).',
    quickDiagnosticTest: 'When a Brahmin is described as "a master of the Three Vedas, etymology, and lokāyata," is he an atheist physicalist? No—he is trained in Brahmin disputation!',
    argueToExposeIt:
      'Cite MN 93 / DN 5’s list of Brahmin sciences to show why philological context prevents misreading early "lokāyata."',
  },
];
