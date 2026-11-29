import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Triadic Structural Lists Anchoring Oral Memory',
    subfield: 'buddhavacana-mahapadesa',
    mechanics:
      'Nikāya–Āgama teachings pack doctrinal depth into symmetrical threes (*taṇhā*: kāma/bhava/vibhava; *dukkhatā*: dukkha/vipariṇāma/saṅkhāra; *tilakkhaṇa*: anicca/dukkha/anattā; *tiparivaṭṭa*: sacca/kicca/kata; *netaṃ mama / neso ham asmi / na meso attā*) to resist distortion across *bhāṇaka* chanting.',
    canonicalExamples: ['SN 56.11', 'SN 45.165', 'SN 22.59', 'AN 3.136'],
    recognitionCue: 'Watch for rhythmic triads where each term hits a distinct psychological or ontological register.',
    teachingHook: 'Triads are not poetic filler; they are compressed philosophical distinctions designed for ear-to-memory fidelity.',
    linkedConceptIds: ['bhavanga-oral-bhanaka', 'dukkha-threefold', 'tiparivatta-dvadasakara'],
  },
  {
    name: 'Psychological Redefinition of Brahmanical Ritual Vocabulary',
    subfield: 'ayatanas-dhatus',
    mechanics:
      'The Buddha repeatedly takes sacred Vedic objects or institutions—the three sacrificial fires (SN 35.28), cosmic creation (*loka*, AN 4.45), brahmanical lineage (*MN 98*), or purification bathing (*MN 7*)—and re-signifies them internally around ethical intention and cognitive cooling.',
    canonicalExamples: ['SN 35.28 (Ādittapariyāya)', 'DN 1 (Brahmajāla)', 'AN 4.45 (Rohitassa)'],
    recognitionCue: 'A brahmanical ritual term appears at the opening of a sutta, then gets mapped directly onto sense doors, defilements, or aggregates.',
    teachingHook: 'Notice the pedagogical judo: rather than merely mocking Vedic fire-worshippers, SN 35.28 turns their own sacred fires into a map of *rāga, dosa, moha*.',
    linkedConceptIds: ['adittapariyaya-fire', 'loka-phenomenological-world', 'sat-cit-ananda-contrast'],
  },
  {
    name: 'Asymmetric Task Assignment Over Flat Propositional Belief',
    subfield: 'four-noble-truths',
    mechanics:
      'Early Buddhism resists treating liberation as assenting to four propositions; SN 56.11 binds each Noble Truth to a distinct cognitive-behavioral verb (*pariññeyya, pahātabba, sacchikātabba, bhāvetabba*), and AN 4.42 binds questions to four operational strategies.',
    canonicalExamples: ['SN 56.11', 'MN 141', 'AN 4.42'],
    recognitionCue: 'Gerundives ("to be understood," "to be abandoned," "to be realized," "to be cultivated") rather than static copula assertions.',
    teachingHook: 'Ask students: "Which verb goes with which truth?" If they say "abandon suffering," they’ve misread Truth 1 and Truth 2.',
    linkedConceptIds: ['cattari-ariyasaccani', 'tiparivatta-dvadasakara', 'vibhajjavada-analytical-method'],
  },
  {
    name: 'Presupposition-Failure Diagnosis (Na Upeti) Over Binary Debate',
    subfield: 'avyakata-middle-way',
    mechanics:
      'When opponents force a rigged binary (*eternal/non-eternal*, *self-made/other-made*, *reborn/not-reborn*, *self exists/doesn’t exist*), the Buddha diagnoses a shared false premise inside both horns and steps outside the frame.',
    canonicalExamples: ['MN 72', 'SN 12.17', 'SN 44.10', 'SN 22.85'],
    recognitionCue: 'Phrases like *na upeti* ("does not apply"), *ubho ante anupagamma* ("not approaching either extreme"), or silence.',
    teachingHook: 'Look for the shared hidden assumption linking bitter philosophical rivals (eternalists and annihilationists both assume a real *attā*-entity).',
    linkedConceptIds: ['aggivacchagotta-fire-simile', 'ananda-silence-hermeneutics', 'middle-way-ontology'],
  },
  {
    name: 'Grammatical Subject-to-Process Inversion',
    subfield: 'dependent-co-arising',
    mechanics:
      'Instead of "I see, I feel, I suffer," Nikāya formulations strip away the noun-agent ("in dependence on eye and form, eye-consciousness arises") until craving and *papañca* illegally insert an ego-subject backward into the process (MN 18, DN 15, SN 12.15).',
    canonicalExamples: ['MN 18', 'SN 12.12 (Phagguna)', 'SN 12.35 (Avijjāpaccayā)', 'SN 22.85'],
    recognitionCue: 'Notice in SN 12.12 when Phagguna asks "Who feeds? Who feels?", the Buddha refuses *"ko nu kho"* ("who?") and substitutes *"kissa"* ("conditioned by what?").',
    teachingHook: 'Switching the interrogative pronoun from *"Who?"* to *"Conditioned by what?"* encapsulates the entire Buddhist revolution.',
    linkedConceptIds: ['madhupindika-papanca', 'paticcasamuppada-nidanas', 'idappaccayata-formula'],
  },
  {
    name: 'Soteriological Pragmatism Guarded by Analytical Rigor',
    subfield: 'buddhavacana-mahapadesa',
    mechanics:
      'Urgent therapeutic triage (MN 63’s arrow; AN 8.53’s dispassion test) never degenerates into anti-intellectualism because it always pairs with rigorous analytical discrimination (*vibhajjavāda*, MN 99; *tiparivaṭṭa*, SN 56.11; *pañcakkhandha*, SN 22.59).',
    canonicalExamples: ['MN 63', 'MN 99', 'MN 22', 'AN 8.53'],
    recognitionCue: 'Pragmatic parables immediately followed by systematic enumeration of the Four Noble Truths or conditioned processes.',
    teachingHook: 'The Buddha is neither a dry metaphysician nor an anti-philosophical mystic; analysis is the scalpel used to extract the arrow.',
    linkedConceptIds: ['avyakata-pragmatism', 'vibhajjavada-analytical-method', 'sanditthika-ehipassika'],
  },
  {
    name: 'Multi-Lens Deconstruction Without Ontological Reductionism',
    subfield: 'five-aggregates',
    mechanics:
      'Rather than declaring one ultimate micro-substance, the Nikāyas dissect lived experience through shifting functional lenses: 5 aggregates (temporal/processual), 12 sense bases (relational), 18 elements (cognitive circuitry), and 6 elements (cosmic-somatic).',
    canonicalExamples: ['SN 22.59', 'SN 35.23', 'MN 115', 'MN 140'],
    recognitionCue: 'The exact same non-self refrain (*netaṃ mama...*) gets applied across wildly different inventories in different suttas.',
    teachingHook: 'Different maps for different terrains—none of the maps claims to isolate eternal building-block atoms.',
    linkedConceptIds: ['pancakkhandha', 'eighteen-dhatus-taxonomy', 'sabba-sutta-empiricism'],
  },
  {
    name: 'Dual Conditioning Models: Linear Sequence + Mutual Loop',
    subfield: 'dependent-co-arising',
    mechanics:
      'Alongside the standard 12-link pedagogical sequence (SN 12.1–2), the canon deploys reciprocal looping (DN 15’s *viññāṇa ↔ nāmarūpa*, SN 12.67’s two reeds) and upward liberative spirals (SN 12.23), proving conditionality is a flexible analytical principle rather than a mechanical dogma.',
    canonicalExamples: ['SN 12.2', 'DN 15', 'SN 12.67', 'SN 12.23'],
    recognitionCue: 'Variations in link count (9, 10, 12, or extended 23) across major suttas.',
    teachingHook: 'When someone insists there is only one fixed textbook diagram of *paṭiccasamuppāda*, open DN 15 and SN 12.23 side-by-side.',
    linkedConceptIds: ['mahanidana-mutual-loop', 'upanisa-spiral-conditioning', 'paticcasamuppada-nidanas'],
  },
  {
    name: 'Layered Dismantling of Ego: View → Conceit → Latent Tendency',
    subfield: 'five-aggregates',
    mechanics:
      'The Nikāyas distinguish explicit speculative belief (*sakkāyadiṭṭhi*, dropped early), visceral self-referencing (*asmīti māna*, lingering like soap scent in SN 22.89), and pre-conscious hedonic inclinations (*anusayas*, SN 36.6), matching cognitive therapy to meditative deepening.',
    canonicalExamples: ['MN 44', 'SN 22.89', 'SN 36.6', 'MN 18'],
    recognitionCue: 'Texts differentiating stream-enterers (who dropped *diṭṭhi*) from arahants (who uprooted *māna* and *anusaya*).',
    teachingHook: 'Philosophy heals *diṭṭhi*; deep mindfulness over *vedanā* and rise-and-fall heals *māna* and *anusaya*.',
    linkedConceptIds: ['sakkayaditthi-twenty', 'asmi-mana-conceit', 'sallatha-two-arrows'],
  },
  {
    name: 'Conventional Language Retained Without Metaphysical Commitment',
    subfield: 'avyakata-middle-way',
    mechanics:
      'Instead of inventing an artificial ego-free grammar, early Buddhism uses ordinary terms ("person," "burden-carrier," "milk/curds," "self-refuge") as *loka-sāmaññā* while warning practitioners never to mistake grammatical nouns for substances (*aparāmasaṃ*).',
    canonicalExamples: ['DN 9', 'SN 22.22', 'SN 5.10', 'SN 1.25'],
    recognitionCue: 'Explicit disclaimers noting *"these are worldly usages that the Tathāgata uses without grasping."* ',
    teachingHook: 'An arahant still says "Pass me my bowl"—because *aparāmasaṃ* frees speech from ontological delusion.',
    linkedConceptIds: ['pottapada-linguistic-convention', 'bhara-sutta-puggala', 'anatta-not-annihilation'],
  },
  {
    name: 'Hedonic Pivot: Separating Unavoidable Vedanā from Optional Taṇhā',
    subfield: 'ayatanas-dhatus',
    mechanics:
      'Both SN 12.2 (Links 7→8) and SN 36.6 (Two Arrows) isolate the razor-thin boundary between bare pleasant/painful/neutral feeling (*vedanā*) and reactive thirst/aversion (*taṇhā / paṭigha*). Liberation turns on interrupting this exact transition.',
    canonicalExamples: ['SN 36.6', 'SN 12.2', 'Ud 1.10', 'MN 18'],
    recognitionCue: 'Contrasts between bodily *kāyikā vedanā* (experienced even by arahants) and mental *cetasikā domanassa / taṇhā*.',
    teachingHook: 'Never promise meditation eliminates physical pain; promise it extracts the second arrow of mental rebellion.',
    linkedConceptIds: ['sallatha-two-arrows', 'bahiya-bare-cognition', 'paticcasamuppada-nidanas'],
  },
  {
    name: 'Pre-Emptive Blocking of Spiritual Materialism & Subtle Eternalism',
    subfield: 'three-marks',
    mechanics:
      'Whenever seekers abandon coarse physical egoism, they instinctively relocate "Self" into consciousness (MN 38; SN 12.61), meditative *jhāna* bliss (DN 1 Views 58–62), or unconditioned *nibbāna* (AN 3.136). The canon systematically seals every one of those spiritualized retreats.',
    canonicalExamples: ['MN 38', 'SN 12.61', 'DN 1', 'AN 3.136', 'MN 22'],
    recognitionCue: 'Passages explicitly refuting subtle mental witnesses, bliss-states, or unconditioned *ātman* substitutes.',
    teachingHook: 'The hardest ego traps aren’t greed for money—they are subtle claims of "my eternal witnessing awareness."',
    linkedConceptIds: ['assutava-mind-body-flux', 'tilakkhana-asymmetry', 'sat-cit-ananda-contrast'],
  },
  {
    name: 'Positive Liberative Counterparts Mirrors of Defilement',
    subfield: 'four-noble-truths',
    mechanics:
      'For every binding psychological dynamic, the canon supplies a liberating functional twin: *taṇhā* vs. *chanda* (SN 51.15); *upādāna*-fuel vs. un-fueled cooling (MN 72); *anusaya* vs. *vipassanā* on rise/fall; *anuloma* bondage vs. *upanisā* freedom (SN 12.23).',
    canonicalExamples: ['SN 51.15', 'SN 12.23', 'MN 72', 'MN 139'],
    recognitionCue: 'Matched conceptual pairs distinguishing unwholesome craving/grasping from wholesome aspiration/equanimity.',
    teachingHook: 'Buddhism does not lobotomize motivation or emotion; it swaps toxic fuel (*taṇhā*) for clean fuel (*chanda/saddhā/pīti*).',
    linkedConceptIds: ['tanha-triad', 'upanisa-spiral-conditioning', 'nirodha-asankhata'],
  },
  {
    name: 'Parallel Convergence as Historical Checksum Across Nikāya–Āgama',
    subfield: 'buddhavacana-mahapadesa',
    mechanics:
      'Doctrinal formulas recurring across Pāli Nikāyas and Chinese Āgamas (SN 12.15/SĀ 301; SN 56.11/SĀ 379; MN 63/MĀ 221; MN 18/MĀ 115) form an empirical firewall against claiming core doctrines like *anattā* or *paṭiccasamuppāda* were late Sri Lankan inventions.',
    canonicalExamples: ['SN 12.15 / SĀ 301', 'SN 56.11 / SĀ 379', 'MN 63 / MĀ 221', 'DN 16 / DĀ 2'],
    recognitionCue: 'Shared pericope sequences attested in both Pāli and Taishō Āgama translations despite distinct sectarian transmission.',
    teachingHook: 'Cross-tradition parallels turn historical skepticism into disciplined comparative philology.',
    linkedConceptIds: ['nikaya-agama-stratigraphy', 'buddhavacana-mahapadesa', 'bhavanga-oral-bhanaka'],
  },
  {
    name: 'Anti-Dogmatism Regarding Even Liberating Views (Raft & Water-Snake)',
    subfield: 'buddhavacana-mahapadesa',
    mechanics:
      'MN 22 balances fierce hermeneutical fidelity (Water-Snake: misgrasping or twisting Dhamma destroys the practitioner) with ultimate non-clinging (Raft: even true Dhamma is for crossing, not hoarding as an ideological identity).',
    canonicalExamples: ['MN 22 (Alagaddūpama Sutta)', 'Snp 4.8 (Pasūra Sutta)'],
    recognitionCue: 'Warnings against *"idaṃ eva saccaṃ, mogham aññaṃ"* ("only this is true, all else worthless") even when defending orthodoxy.',
    teachingHook: 'Hold the Dhamma carefully like a venomous snake-handler, then set it down gracefully like a landed raft.',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'upadana-fourfold', 'vibhajjavada-analytical-method'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'early-buddhist-praxis',
    targetSuiteTitle: 'Early Buddhist Path, Ethics & Epistemology',
    bridgeConcept: 'Cetanā as Kamma, Satipaṭṭhāna & Right View',
    structuralParallel:
      'Suite 02’s diagnostic doctrines (Four Noble Truths, Aggregates, Sense Spheres) supply the exact theoretical objects observed in Suite 03’s *Satipaṭṭhāna* contemplation (body, feelings, mind, dhammas) and *Kālāma* empirical testing.',
    keyContrast:
      'Suite 02 focuses on ontological, phenomenological, and canonical analysis (what dukkha, khandhas, and paṭiccasamuppāda are), whereas Suite 03 focuses on contemplative praxis, jhānic absorption, and ethical epistemology.',
    teachingBridge:
      'Notice how DN 22 embeds the entire Four Noble Truths and Five Aggregates directly inside *dhammānupassanā* (fourth foundation of mindfulness).',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Mahāpadesa (DN 16), Bhāṇaka Guilds & Nītārtha/Neyyārtha',
    structuralParallel:
      'DN 16’s Four Mahāpadesas and AN 4.42’s question-classification system directly underpin the Rājagaha and Vesālī council deliberations and later *nītārtha/neyyārtha* (definitive vs. interpretable) hermeneutics.',
    keyContrast:
      'Suite 02 establishes the internal criteria inside the suttas themselves, while Suite 04 tracks how the post-parinibbāna institutional *saṅgha* operationalized those rules across councils and Aśokan missions.',
    teachingBridge:
      'Ask students how the First Council could preserve the canon orally without writing: the *bhāṇaka* pericope architecture of Suite 02 meets the institutional history of Suite 04.',
  },
  {
    targetSuiteId: 'early-sectarianism',
    targetSuiteTitle: 'Eighteen Nikāya Schools & Schisms',
    bridgeConcept: 'Bhāra Sutta (SN 22.22) & Vibhajjavāda Self-Identity',
    structuralParallel:
      'Early sectarian disputes—especially Vātsīputrīya *Pudgalavāda* citing SN 22.22’s "burden-carrier" and Theravādins claiming MN 99’s *Vibhajjavāda*—erupt directly from competing exegeses of ambiguous Nikāya pericopes.',
    keyContrast:
      'In the Nikāyas, *puggala* (SN 22.22) and *vibhajjavāda* (MN 99) remain fluid pedagogical idioms; in Suite 05, schools harden them into rival scholastic theses.',
    teachingBridge:
      'Every major sectarian schism in Suite 05 claims fidelity to a specific Nikāya–Āgama proof-text from Suite 02.',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Saṃyukta Āgama Heritage & Sabba Sutta (SN 35.23 / SĀ 319)',
    structuralParallel:
      'Sarvāstivāda Abhidharma explicitly anchors its "everything exists" (*sarvam asti*) polemic in a literalist reading of *Sabba Sutta* (SĀ 319 / SN 35.23) and the temporal triad (*past/present/future* aggregates in SN 22.59).',
    keyContrast:
      'Whereas SN 35.23 uses "the All" as an epistemological boundary closing speculative metaphysics, Vaibhāṣikas reinterpret it ontologically to argue past and future *dharmas* possess enduring *svabhāva*.',
    teachingBridge:
      'Show how one famous sutta (SN 35.23) gets pulled from anti-metaphysical empiricism in Suite 02 to tri-temporal realism in Suite 07.',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Sūtra-Authority Against Abhidharma Innovation & Instantaneous Flux',
    structuralParallel:
      'The *Sautrāntikas* ("followers of the Sūtras") appeal directly back to the Nikāya–Āgama corpus (such as AN 3.47’s impermanence, MN 38’s fire-fuel continuity, and SN 22.95) to dismantle Vaibhāṣika eternal *svabhāva* and *prāpti*.',
    keyContrast:
      'While Nikāyas teach observable change while standing (*ṭhitassa aññathatta*), Sautrāntikas sharpen this into strict mathematical momentariness (*kṣaṇabhaṅga*) and mental seeds (*bīja*).',
    teachingBridge:
      'Sautrāntika represents an early "Back to the Sūtras/Nikāyas" reform movement wielding Suite 02 weapons against Suite 07 scholasticism.',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'MN 18 Perceptual Construction (Papañca) & SN 12.61 Mental Flux',
    structuralParallel:
      'Yogācāra’s analysis of cognitive construction (*vikalpa* / *abhūtaparikalpa*) and subliminal continuity extends MN 18’s *phassa → saññā → vitakka → papañca* cascade and resolves how *viññāṇa* (SN 12.61 / DN 15) sustains karmic seeds across deep sleep or cessation.',
    keyContrast:
      'Nikāyas maintain symmetrical six-sense contact between physical *rūpa* and consciousness (SN 35.23; MN 18) without reducing external matter to *vijñaptimātra* (representation-only), whereas Yogācāra collapses the subject-object duality.',
    teachingBridge:
      'Trace *papañca* in MN 18 and *nāmarūpa* in DN 15 straight into Yogācāra’s *manas* and *ālayavijñāna* innovations.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Sabba Sutta (SN 35.23) Empiricism & Bāhiya Bare Cognition (Ud 1.10)',
    structuralParallel:
      'Dignāga’s sharp boundary between non-conceptual perception (*pratyakṣa*) and conceptual elaboration (*kalpanā*) echoes Ud 1.10’s *"in the seen, just the seen"* and MN 18’s boundary between *phassa/vedanā* and *vitakka/papañca*.',
    keyContrast:
      'The Nikāyas express cognitive hygiene phenomenologically for liberation without formal syllogistic logic (*trairūpya*) or *apoha* semantics, which Pramāṇa philosophers forge in formal debate against Nyāya-Mīmāṃsā realists.',
    teachingBridge:
      'Ud 1.10 (*diṭṭhe diṭṭhamattaṃ*) is the meditative embryo of Dignāga’s *kalpanāpoḍha pratyakṣa* (perception free of conceptualization).',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Reductionism vs. Eliminativism (SN 22.22 / SN 5.10) & Catuṣkoṭi (MN 72)',
    structuralParallel:
      'Mark Siderits’ "non-self reductionism" (conventional persons as aggregates in chariot-like arrangement) and Jay Garfield / Graham Priest’s work on the *catuṣkoṭi* draw directly on SN 22.22 (*Bhāra*), DN 9 (*loka-sāmaññā*), MN 72, and SN 44.10.',
    keyContrast:
      'Analytic Buddhist philosophers formalize early Nikāya arguments in Parfitian personal-identity theory and paraconsistent/non-classical logics, whereas the Nikāyas embed those moves inside soteriological dialogues.',
    teachingBridge:
      'Show contemporary philosophy majors that Parfit’s Reductionism and presupposition-failure semantics already exist in crisp dialogue form inside SN 22.22 and MN 72.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-mahapadesa-vinaya-only',
    trapName: 'Conflating Doctrinal Mahāpadesas (DN 16) with Vinaya Requisite Rules',
    subfield: 'buddhavacana-mahapadesa',
    severity: 'Subtle',
    confusedPair: 'DN 16 Four Great References for authenticating teachings vs. Vinaya Mahāvagga rules for unmentioned monastic items',
    whySmartLearnersFallForIt:
      'Both lists share the exact title *cattāro mahāpadesā* ("Four Great Authorities/References").',
    exactDistinction:
      'DN 16’s four *mahāpadesas* audit claimed *teachings* ("I heard this from the Buddha / saṅgha / elders / single elder") against Sutta and Vinaya, whereas the Vinaya Mahāvagga’s four *mahāpadesas* evaluate unlisted physical objects/behaviors (e.g., whether an unnamed medicine is allowable by analogy to what is permitted or prohibited).',
    primarySourceDisproof: 'DN 16 (Mahāparinibbāna Sutta, Ch. 4) vs. Vinaya Mahāvagga VI.40',
    quickDiagnosticTest:
      'Ask: "Are the four items sources of *teaching* (Buddha, saṅgha, elders, elder) or criteria for *monastic allowances*?"',
    argueToExposeIt:
      'Name the four authorities of DN 16 aloud—none of them mention allowable food or robes.',
  },
  {
    id: 'dist-agamas-translated-from-pali',
    trapName: 'Assuming the Chinese Āgamas Were Translated from the Pāli Nikāyas',
    subfield: 'buddhavacana-mahapadesa',
    severity: 'Classic',
    confusedPair: 'Parallel descent from common early Indic oral strata vs. linear translation from Sri Lankan Pāli',
    whySmartLearnersFallForIt:
      'Because Pāli is the most famous early canon in English, novices presume all Asian early sūtras descend from Pāli.',
    exactDistinction:
      'The four Chinese Āgamas (*Dīrgha T 1, Madhyama T 26, Saṃyukta T 99, Ekottarika T 125*) were translated from mainland Indian Sanskrit/Prakrit recensions (chiefly Dharmaguptaka, Sarvāstivāda, and Mahāsāṃghika), making them independent collateral witnesses alongside Pāli.',
    primarySourceDisproof: 'Taishō Tripiṭaka T 1, T 26, T 99, T 125 colophons & linguistic Prakritisms',
    quickDiagnosticTest:
      'Check the sectarian lineage of T 1 (Dharmaguptaka) or T 26/T 99 (Sarvāstivāda)—neither is Theravāda Pāli.',
    argueToExposeIt:
      'Point out why comparative scholars value Āgama parallels *precisely* because they are *not* copies of Pāli: independent agreement proves antiquity.',
  },
  {
    id: 'dist-attadipa-means-atman',
    trapName: 'Reading DN 16’s "Attadīpa" as Endorsing an Upaniṣadic Ātman',
    subfield: 'buddhavacana-mahapadesa',
    severity: 'Subtle',
    confusedPair: 'Reflexive pronoun *atta* ("oneself") enacted via *satipaṭṭhāna* vs. metaphysical *ātman* ("eternal Soul")',
    whySmartLearnersFallForIt:
      'Sanskrit *ātman* and Pāli *atta* are the same etymological word, and "be a lamp/island unto yourself" sounds wonderfully mystical.',
    exactDistinction:
      'In Pāli grammar, *atta* frequently serves as the ordinary reflexive pronoun ("yourself"). DN 16 immediately pairs *attadīpā* with *dhammadīpā* and explicitly defines how one practices it: via the four foundations of mindfulness (*satipaṭṭhāna*) contemplating impermanent body, feelings, mind, and dhammas.',
    primarySourceDisproof: 'DN 16 (Mahāparinibbāna Sutta); SN 47.9 (Gilāna Sutta); SN 22.43',
    quickDiagnosticTest:
      'Read the sentence right after *"attadīpā viharatha"* in DN 16: how does the Buddha himself define it?',
    argueToExposeIt:
      'Quote DN 16’s immediate gloss: "And how, Ānanda, does a monk dwell with himself as an island? By contemplating body as body..."—pure *satipaṭṭhāna*, zero *ātman*.',
  },
  {
    id: 'dist-first-truth-abandon-dukkha',
    trapName: 'Trying to "Abandon Dukkha" Instead of "Understanding Dukkha" and "Abandoning Taṇhā"',
    subfield: 'four-noble-truths',
    severity: 'Classic',
    confusedPair: 'Pariññeyya (Truth 1: thoroughly understand dukkha) vs. Pahātabba (Truth 2: abandon craving)',
    whySmartLearnersFallForIt:
      'Everyday instinct wants to get rid of suffering directly ("abandon suffering!").',
    exactDistinction:
      'SN 56.11 carefully assigns *pariññeyya* (full comprehension) to *dukkha* and *pahātabba* (abandonment) to *samudaya/taṇhā*. Fighting pain directly generates aversion (*paṭigha*), shooting the second arrow (SN 36.6) instead of pulling out craving.',
    primarySourceDisproof: 'SN 56.11 (Dhammacakkappavattana Sutta); SN 36.6',
    quickDiagnosticTest:
      'Check the four gerundives in SN 56.11: does *pahātabba* attach to Truth 1 or Truth 2?',
    argueToExposeIt:
      'Point out the irony: hating pain (*"I must abandon this dukkha right now!"*) is *vibhava-taṇhā* / *paṭigha*, which deepens the Second Noble Truth.',
  },
  {
    id: 'dist-vibhava-tanha-is-wholesome',
    trapName: 'Confusing Vibhava-taṇhā (Craving for Non-Existence) with Liberation (Nibbāna)',
    subfield: 'four-noble-truths',
    severity: 'Subtle',
    confusedPair: 'Vibhava-taṇhā (aversion-driven craving for extinction/annihilation) vs. Nibbāna (wisdom-driven cessation of all craving)',
    whySmartLearnersFallForIt:
      'Because *nibbāna* means extinguishment of rebirth, beginners mistake longing for total nothingness at death as spiritual detachment.',
    exactDistinction:
      'In SN 56.11, *vibhava-taṇhā* is explicitly the *third form of craving* causing suffering (Truth 2), tied to annihilationism (*ucchedavāda*). Nibbāna is the cessation of *all three* forms of craving—including the desperate wish to be wiped out.',
    primarySourceDisproof: 'SN 56.11; Iti 49 (Diṭṭhigata Sutta)',
    quickDiagnosticTest:
      'Is a suicidal or nihilistic wish "let me cease to exist completely" free of *taṇhā*, or is it explicitly named in SN 56.11?',
    argueToExposeIt:
      'Cite SN 56.11 directly: *kāma-taṇhā, bhava-taṇhā, vibhava-taṇhā*—wanting extinction out of exhaustion is still *taṇhā*.',
  },
  {
    id: 'dist-silabbata-means-dropping-ethics',
    trapName: 'Misreading Sīlabbatupādāna as Rejecting Ethical Precepts (Sīla)',
    subfield: 'four-noble-truths',
    severity: 'Subtle',
    confusedPair: 'Sīlabbata-parāmāsa / upādāna (superstitious attachment to rites/vows as inherently purifying) vs. Sīla (Right Speech, Action, Livelihood)',
    whySmartLearnersFallForIt:
      'Since *sīla* ("virtue/precepts") appears inside the compound *sīlabbatupādāna*, antinomians claim enlightenment requires abandoning morality.',
    exactDistinction:
      'In MN 11, DN 1, and MN 57 (*Kukkuravatika Sutta*), *sīlabbata* ("precepts and vows/observances," e.g., dog-vows, cow-vows, ritual bathing) refers to clinging to external behavioral/ascetic rules as self-sufficient purification (*visuddhi*) divorced from uprooting greed, hatred, and delusion. Arahants naturally uphold *sīla* effortlessly without superstitious *parāmāsa*.',
    primarySourceDisproof: 'MN 11; MN 57 (Kukkuravatika Sutta); MN 78 (Samaṇamaṇḍika Sutta)',
    quickDiagnosticTest:
      'Does a stream-enterer drop ethical morality when dropping the third fetter (*sīlabbataparāmāsa*), or do they gain unbreakable noble *sīla* (*ariyakanta-sīla*)?',
    argueToExposeIt:
      'Point out the canonical irony: in SN 55.1, the exact same stream-enterer who abandons *sīlabbataparāmāsa* is simultaneously endowed with unshakable *ariyakanta-sīla* (virtues dear to the Noble Ones).',
  },
  {
    id: 'dist-khandhas-are-sequential-stages',
    trapName: 'Treating the Five Aggregates as Five Sequential Steps of One Thought',
    subfield: 'five-aggregates',
    severity: 'Subtle',
    confusedPair: 'Co-arising analytical facets of experience vs. temporal step-by-step causal chain',
    whySmartLearnersFallForIt:
      'In English, "form → feeling → perception → formations → consciousness" reads nicely like a five-step perceptual pipeline.',
    exactDistinction:
      'Unlike the *nidāna* chain (SN 12.2) or MN 18’s perceptual sequence, the five *khandhas* are NOT a chronological progression where *rūpa* causes *vedanā* which causes *saññā* which finally spits out *viññāṇa* at step 5! Rather, MN 43 notes that *vedanā, saññā,* and *viññāṇa* are conjoined (*saṃsaṭṭhā*), not disjoined—and *phassa* already requires *viññāṇa* to produce *vedanā*!',
    primarySourceDisproof: 'MN 43 (Mahāvedalla Sutta); MN 18 (Madhupiṇḍika Sutta)',
    quickDiagnosticTest:
      'Check MN 18: does *cakkhu-viññāṇa* appear *last* after *saññā*, or at the very beginning before *phassa* and *vedanā*?',
    argueToExposeIt:
      'Quote MN 43 verbatim: Sāriputta declares *"feeling, perception, and consciousness are conjoined, not disjoined; it is impossible to separate them and point out their difference."* ',
  },
  {
    id: 'dist-sakkayaditthi-equals-asmimana',
    trapName: 'Equating Intellectual Sakkāyadiṭṭhi with Pre-Conceptual Asmīti Māna',
    subfield: 'five-aggregates',
    severity: 'Lethal',
    confusedPair: 'Sakkāyadiṭṭhi (theoretical identity view, fetter #1) vs. Asmīti māna (visceral "I am" conceit, fetter #8)',
    whySmartLearnersFallForIt:
      'Both involve treating aggregates as "self/I," so readers assume dropping self-belief in philosophy means ego is gone.',
    exactDistinction:
      '*Sakkāyadiṭṭhi* is uprooted permanently at stream-entry (*sotāpatti*), whereas *asmīti māna* persists across once-returners and non-returners until arahantship (SN 22.89 *Khemaka Sutta*).',
    primarySourceDisproof: 'SN 22.89 (Khemaka Sutta); Ud 4.1',
    quickDiagnosticTest:
      'Can a noble disciple who no longer sees any aggregate as "self" still feel "I am" (*asmīti*)?',
    argueToExposeIt:
      'Recall Khemaka’s washed-linen analogy: the dirt (*sakkāyadiṭṭhi*) is gone, yet the detergent scent (*asmīti*) remains.',
  },
  {
    id: 'dist-witness-consciousness-exempt',
    trapName: 'Exempting "Pure Witness Consciousness" (Viññāṇa) from Anattā',
    subfield: 'five-aggregates',
    severity: 'Lethal',
    confusedPair: 'Conditional *viññāṇakkhandha* (fifth aggregate) vs. Advaita/Sāṅkhya immutable witness (*sākṣin / puruṣa*)',
    whySmartLearnersFallForIt:
      'Meditation reveals thoughts and bodily feelings passing before an apparently quiet backdrop of knowing, tempting practitioners to identify that backdrop as True Self.',
    exactDistinction:
      'SN 22.59 explicitly puts *viññāṇa* through the identical *anicca → dukkha → anattā* gauntlet; MN 38 refutes Sāti’s unchanging witness-consciousness; and SN 12.61 declares mind/consciousness changes *even faster* than the physical body.',
    primarySourceDisproof: 'MN 38 (Mahātaṇhāsaṅkhaya Sutta); SN 12.61; SN 22.59; MN 140',
    quickDiagnosticTest:
      'Does any sutta exempt the fifth aggregate (*viññāṇa*) from *netaṃ mama, neso ham asmi, na meso attā*?',
    argueToExposeIt:
      'Point to MN 38’s fire-fuel simile: consciousness is never an autonomous witness standing behind the senses; it arises strictly from sense-organ + sense-object.',
  },
  {
    id: 'dist-anatta-denies-nibbana-reality',
    trapName: 'Concluding from "Sabbe Dhammā Anattā" That Nibbāna Is Non-Existent',
    subfield: 'three-marks',
    severity: 'Lethal',
    confusedPair: 'Lacking intrinsic ego-essence (*anattā*) vs. utter non-existence (*natthitā* / annihilation)',
    whySmartLearnersFallForIt:
      'Essentialist habits equate "being real" with "possessing an enduring self-substance (*attā*)," so denying *attā* across *all dhammas* sounds like declaring *nibbāna* empty nothingness.',
    exactDistinction:
      'In AN 3.136 and Ud 8.3, *nibbāna* is *asaṅkhata* (the real unconditioned escape from suffering) AND *anattā* (devoid of self/ownership). Non-self denies egoic essence, not soteriological reality.',
    primarySourceDisproof: 'AN 3.136; Ud 8.3; SN 43.1–44',
    quickDiagnosticTest:
      'Does Ud 8.3 say "there is nothing unconditioned," or *"atthi bhikkhave ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ"*?',
    argueToExposeIt:
      'Put Ud 8.3 ("there IS that unborn, unconditioned") directly next to AN 3.136 (*sabbe dhammā anattā*)—both are canonical bedrock.',
  },
  {
    id: 'dist-anicca-only-macro-decay',
    trapName: 'Reducing Nikāya Anicca to Slow Aging While Assuming Momentary Stability',
    subfield: 'three-marks',
    severity: 'Classic',
    confusedPair: 'Macro-decay only at the end of a lifespan vs. continuous threefold conditioned alteration (*ṭhitassa aññathatta*)',
    whySmartLearnersFallForIt:
      'Bodies and buildings look stable between construction and collapse, masking ongoing flux.',
    exactDistinction:
      'AN 3.47 explicitly defines conditioned marks as arising, passing away, *and* alteration while persisting (*ṭhitassa aññathatta*), while SN 12.61 highlights constant moment-to-moment mental turnover.',
    primarySourceDisproof: 'AN 3.47 (Saṅkhata Sutta); SN 12.61',
    quickDiagnosticTest:
      'What is the *middle* mark between *uppāda* (arising) and *vaya* (passing away) in AN 3.47?',
    argueToExposeIt:
      'Cite *ṭhitassa aññathatta* directly: even while a thing "stands," it is changing into something other.',
  },
  {
    id: 'dist-avijja-is-first-cause',
    trapName: 'Treating Ignorance (Avijjā) as a Cosmological Uncaused First Cause',
    subfield: 'dependent-co-arising',
    severity: 'Subtle',
    confusedPair: 'Pedagogical starting point of the 12-link teaching formula vs. ontological uncaused *archē*',
    whySmartLearnersFallForIt:
      'Because SN 12.1 opens with *"avijjāpaccayā saṅkhārā"*, readers assume *avijjā* sits uncaused at the beginning of time like Genesis.',
    exactDistinction:
      'In MN 9 (*Sammādiṭṭhi Sutta*), Sāriputta explicitly states *avijjā* itself has a condition—arising conditioned by the *āsavas* (*āsavasamudayā avijjāsamudayo*), while *āsavas* arise conditioned by *avijjā* (another mutual loop!); AN 10.61 likewise gives nutriments (*āhāra*) for *avijjā* (the five hindrances); and DN 15 omits *avijjā* altogether.',
    primarySourceDisproof: 'MN 9 (Sammādiṭṭhi Sutta); AN 10.61 (Avijjā Sutta); DN 15; SN 15.3',
    quickDiagnosticTest:
      'Does MN 9 or AN 10.61 leave *avijjā* uncaused, or explicitly name its conditions (*āsavas* / five hindrances)?',
    argueToExposeIt:
      'Cite AN 10.61 verbatim: "I say ignorance too has a nutriment; it is not without a nutriment (*sāhāraṃ avijjaṃ vadāmi, no anāhāraṃ*)."',
  },
  {
    id: 'dist-patiloma-means-time-reversal',
    trapName: 'Misunderstanding Paṭiloma as Reversing Causality Backward in Time',
    subfield: 'dependent-co-arising',
    severity: 'Classic',
    confusedPair: 'Conditional cessation order (*avijjā-nirodhā saṅkhāra-nirodho...*) vs. aging-death causing birth backward',
    whySmartLearnersFallForIt:
      '*Paṭiloma* translates literally as "reverse / against the hair," tempting students to think the arrows flip backward from Link 12 to Link 1.',
    exactDistinction:
      'In SN 12.1, *paṭiloma* runs from Link 1’s cessation (*avijjā-nirodhā*) to Link 2’s cessation (*saṅkhāra-nirodho*) down to Link 12’s cessation (*jarāmaraṇa-nirodho*). What reverses is *polarity* (cessation replacing arising), not temporal cause-and-effect direction!',
    primarySourceDisproof: 'SN 12.1 (Paṭiccasamuppāda Sutta); Ud 1.2',
    quickDiagnosticTest:
      'In SN 12.1’s *paṭiloma* section, which link’s cessation is stated *first*—*jarāmaraṇa* or *avijjā*?',
    argueToExposeIt:
      'Read the opening line of Ud 1.2: *"avijjāya tveva asesavirāganirodhā saṅkhāranirodho..."*—it still begins with *avijjā*!',
  },
  {
    id: 'dist-paticca-means-cosmic-oneness',
    trapName: 'Equating Paṭiccasamuppāda with Mystical "Cosmic Oneness" (Everything Is One)',
    subfield: 'dependent-co-arising',
    severity: 'Subtle',
    confusedPair: 'Specific conditionality (*idappaccayatā*: X depends on specific Y) vs. undifferentiated monistic Whole',
    whySmartLearnersFallForIt:
      'Popular slogans like "interdependence means we are all one single giant self" feel warm and ecological.',
    exactDistinction:
      'The Nikāyas emphasize *specific* conditionality (*idappaccayatā*, SN 12.20): *this* specific condition produces *that* specific result, and *cessation* of unwholesome conditions ceases *dukkha* without erasing distinct ethical/causal responsibility (MN 109) or collapsing into DN 1/MN 22’s rejected *"so loko so attā"* monism.',
    primarySourceDisproof: 'MN 22; SN 12.20; DN 1; SN 12.48 (Lokāyatika Sutta)',
    quickDiagnosticTest:
      'In SN 12.48 (*Lokāyatika Sutta*), how does the Buddha respond to *"sabbaṃ ekattaṃ"* ("all is a unity/oneness")?',
    argueToExposeIt:
      'Cite SN 12.48 directly: the Buddha explicitly rejects *"all is one"* (*ekattaṃ*) AND *"all is plurality"* (*puthuttaṃ*) as speculative extremes, teaching *paṭiccasamuppāda* in the middle.',
  },
  {
    id: 'dist-sabba-sutta-excludes-mind',
    trapName: 'Assuming SN 35.23 ("The All") Restricts Knowledge to Five Physical Senses',
    subfield: 'ayatanas-dhatus',
    severity: 'Classic',
    confusedPair: 'Sixfold Buddhist *āyatana* empiricism (including *mano* & *dhammā*) vs. Western five-sense materialism',
    whySmartLearnersFallForIt:
      'Modern secularists quote "The All is the senses" as if the Buddha were a 19th-century physicalist.',
    exactDistinction:
      'SN 35.23 explicitly lists *six* sense doors—including *mano* (mind-organ) and *dhammā* (thoughts, mental phenomena, and meditative insights)—allowing introspective, ethical, and meditative cognition while blocking unverified metaphysical entities outside all six cognitive channels.',
    primarySourceDisproof: 'SN 35.23 (Sabba Sutta); MN 115',
    quickDiagnosticTest:
      'Count the pairs in SN 35.23: are there 10 items (5 physical senses + objects) or 12 items (including *mano* + *dhammā*)?',
    argueToExposeIt:
      'Read the 6th pair of SN 35.23 verbatim: *"manañca dhamme ca"*—early Buddhist empiricism explicitly embraces introspective mental cognition.',
  },
  {
    id: 'dist-bahiya-means-closing-senses',
    trapName: 'Interpreting Bāhiya’s "Diṭṭhe Diṭṭhamattaṃ" as Sensory Deprivation',
    subfield: 'ayatanas-dhatus',
    severity: 'Subtle',
    confusedPair: 'Non-proliferative clarity *while* seeing/hearing (Ud 1.10; MN 152) vs. shutting off eyes and ears',
    whySmartLearnersFallForIt:
      'Confuses "stop adding conceptual stories to seeing" with "stop seeing."',
    exactDistinction:
      'In MN 152 (*Indriyabhāvanā Sutta*), when Uttara says his teacher Pārāsariya develops sense-cultivation by not seeing forms with the eye and not hearing sounds with the ear, the Buddha jokes that on that logic a blind and deaf person would be the most enlightened sage! True sense-development means seeing/hearing clearly with equanimity free of liking/disliking (*diṭṭhe diṭṭhamattaṃ*).',
    primarySourceDisproof: 'MN 152 (Indriyabhāvanā Sutta); Ud 1.10; SN 35.95',
    quickDiagnosticTest:
      'If not seeing forms were awakening, wouldn’t a blind person automatically be an arahant (MN 152)?',
    argueToExposeIt:
      'Use the Buddha’s own witty counterargument from MN 152 alongside Ud 1.10’s *"in the seen, just the seen."* ',
  },
  {
    id: 'dist-khema-ocean-is-brahman',
    trapName: 'Reading Khemā’s "Deep Like the Great Ocean" (SN 44.1) as Merging into Brahman',
    subfield: 'avyakata-middle-way',
    severity: 'Lethal',
    confusedPair: 'Incalculability due to freedom from aggregate-reckoning (*saṅkhāvimutta*) vs. Upaniṣadic drop-merging-into-ocean monism',
    whySmartLearnersFallForIt:
      'In the *Muṇḍaka* and *Chāndogya Upaniṣads*, rivers flowing into the ocean explicitly symbolize individual souls dissolving into Cosmic Brahman.',
    exactDistinction:
      'Khemā introduces the ocean explicitly right next to counting grains of sand in the Ganges: nobody can *count* the ocean’s buckets. Likewise, because the Tathāgata has severed all five aggregates by which one defines or counts a being (*rūpasaṅkhāvimutto*), predicating "exists / does not exist" loses its measuring unit—zero mention of a cosmic Ocean-Self.',
    primarySourceDisproof: 'SN 44.1 (Khemā Sutta); MN 72',
    quickDiagnosticTest:
      'Why does Khemā ask Pasenadi if any accountant can *count* (*gaṇetuṃ*) the buckets of water in the ocean?',
    argueToExposeIt:
      'Point to the exact technical word in SN 44.1: *saṅkhāvimutto* ("freed from aggregate-reckoning/counting"), not *brahmabhūta-ekatta* ("merged into cosmic one").',
  },
  {
    id: 'dist-avyakata-means-buddha-was-silent-on-everything',
    trapName: 'Treating Avyākata Silence as Total Skepticism (Amarāvikkhepa)',
    subfield: 'avyakata-middle-way',
    severity: 'Classic',
    confusedPair: 'Targeted setting aside of 10 ill-formed metaphysical questions vs. Sañjaya’s universal eel-wriggling (*amarāvikkhepa*, DN 1)',
    whySmartLearnersFallForIt:
      'Both refuse to endorse fourfold alternatives ("is, is not, both, neither").',
    exactDistinction:
      'In DN 1, *amarāvikkhepikas* (like Sañjaya Belaṭṭhaputta in DN 2) refuse to answer *any* ethical or doctrinal question out of fear of error or ignorance. By sharp contrast, the Buddha gives crystal-clear categorical answers (*ekaṃsa*) on the Four Noble Truths, ethics, *paṭiccasamuppāda*, and *anattā* (MN 63; AN 4.42), setting aside *only* the ten *avyākata* presupposition traps.',
    primarySourceDisproof: 'DN 1 (Brahmajāla Sutta); MN 63; AN 4.42',
    quickDiagnosticTest:
      'Does the Buddha refuse to declare the Four Noble Truths, or specifically contrast what he *has* declared (*vyākata*) with the 10 *avyākata*?',
    argueToExposeIt:
      'Quote MN 63’s closing declaration: "And what have I declared? ‘This is dukkha... this is the origin... this is the cessation... this is the path.’" ',
  },
  {
    id: 'dist-fourteen-vs-ten-avyakata',
    trapName: 'Assuming the 14 Avyākata List Introduces Brand-New Topics Absent from the 10 List',
    subfield: 'avyakata-middle-way',
    severity: 'Subtle',
    confusedPair: 'Pāli 10 *avyākata* vs. Sanskrit/Mahāyāna 14 *avyākṛtavastūni*',
    whySmartLearnersFallForIt:
      'Seeing two different counts (10 vs. 14) leads students to hunt for four completely new philosophical topics like karma or creation.',
    exactDistinction:
      'The Pāli Nikāyas list 10 propositions: 2 on world-eternity (eternal / non-eternal), 2 on world-finitude (finite / infinite), 2 on soul-body (same / different), and 4 on Tathāgata post-mortem (exists / not / both / neither). The Sanskrit/Sarvāstivāda/Madhyamaka 14-item list simply expands the first two pairs (eternity and finitude) into full fourfold *catuṣkoṭi* sets (adding "both" and "neither" to eternity and finitude: 4 + 4 + 2 + 4 = 14) without adding any new topics!',
    primarySourceDisproof: 'MN 63 / MN 72 (10 items) vs. Mahāvyutpatti / Madhyamakaśāstra / Cūḷamāluṅkya parallels',
    quickDiagnosticTest:
      'Compute 4 (eternity tetralemma) + 4 (finitude tetralemma) + 2 (soul/body) + 4 (Tathāgata post-mortem) = ?',
    argueToExposeIt:
      'Show the simple arithmetic (2+2+2+4 = 10 vs. 4+4+2+4 = 14): identical four subject domains, differing only in whether eternity and spatial finitude receive two-valued or four-valued phrasing.',
  },
];
