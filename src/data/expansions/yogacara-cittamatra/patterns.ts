import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Explanatory Redundancy Before Ontological Refutation',
    subfield: 'vasubandhu-vijnaptimatra',
    mechanics:
      'Vasubandhu first shows that internal mental mechanisms (dreams, *vipāka*, *parasparādhipatitva*) already explain all empirical regularities, stripping external matter of explanatory necessity before delivering the lethal mereological *paramāṇu* refutation.',
    canonicalExamples: ['Viṃśatikā vv. 2–7 (4 objections) before vv. 11–15 (atoms)'],
    recognitionCue: 'Look for the move: "Even without X, Y already accounts for the data—and furthermore X is incoherent."',
    teachingHook: 'Ask students why Vasubandhu didn’t open *Viṃśatikā* with atoms on verse 1.',
    linkedConceptIds: ['yc-four-realist-objections', 'yc-paramanu-mereological-refutation'],
  },
  {
    name: 'Sublation via Hermeneutical Intent (Abhisandhi)',
    subfield: 'samdhinirmocana-three-turnings',
    mechanics:
      'Instead of rejecting earlier scriptures as false, Yogācāra preserves total canonical authority by asserting earlier blanket claims were spoken with *pedagogical hidden intent* (*abhisandhi*) toward specific aspects of the Three Natures.',
    canonicalExamples: [
      'Saṃdhinirmocana Ch. 7 (Trividha-niḥsvabhāvatā)',
      'Mahāyānasaṃgraha 2.28–30 (Four Intentions & Four Indirect Teachings)',
    ],
    recognitionCue: 'Whenever a Yogācārin explains away a paradox in Āgama or Prajñāpāramitā using "spoken with reference to..."',
    teachingHook: 'Contrast *abhisandhi* reconciliation with Sautrāntika outright rejection of Abhidharma śāstras.',
    linkedConceptIds: ['yc-neyartha-nitartha-yogacara', 'yc-paramarthasamudgata-hermeneutic'],
  },
  {
    name: 'Anti-Substantialist Safeguards on Deep Continuity',
    subfield: 'eight-consciousnesses',
    mechanics:
      'Every time Yogācāra introduces a unifying concept (*ālayavijñāna*, *bīja*, *gotra*), it immediately attaches strict Abhidharma constraints (*kṣaṇikatva*, *srotasaughavat*, *anivṛtāvyākṛta*, cessation at Arhatship) to prevent *Ātman* smuggling.',
    canonicalExamples: [
      'Triṃśikā v. 4 (srotasaughavat & arhattve tad vyāvṛttiḥ)',
      'Mahāyānasaṃgraha 1.23 (Six characteristics of Bīja)',
    ],
    recognitionCue: 'Spot the "flux + cessation" clauses paired right after continuity assertions.',
    teachingHook: 'Have learners list the exact five traits separating *ālayavijñāna* from Hindu *Ātman*.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-bija-six-characteristics'],
  },
  {
    name: 'Locative Grammar of Emptiness (Yena vs. Yatra)',
    subfield: 'maitreya-asanga-corpus',
    mechanics:
      'Early Maitreya–Asaṅga texts consistently formulate emptiness as a relational absence inside an existing dependent locus: "empty OF X (duality/labels) IN Y (dependent *vastu* / *abhūta-parikalpa*)."',
    canonicalExamples: [
      'Bodhisattvabhūmi Tattvārtha-paṭala (yena śūnyaṃ tad asad, yatra śūnyaṃ tad sad)',
      'Madhyāntavibhāga 1.1 (dvayaṃ tatra na vidyate / śūnyatā vidyate tv atra)',
    ],
    recognitionCue: 'Look for instrumental/ablative ("of what") paired with locative ("in what").',
    teachingHook: 'Contrast Yogācāra’s *other-emptiness* grammar with Prāsaṅgika’s *intrinsic-emptiness* grammar.',
    linkedConceptIds: ['yc-bodhisattvabhumi-tattvartha', 'yc-abhuta-parikalpa'],
  },
  {
    name: 'Correlative Collapse of Dyadic Poles',
    subfield: 'trisvabhava-three-natures',
    mechanics:
      'Yogācāra repeatedly dismantles subjective idealism by showing *grāhaka* (subject) and *grāhya* (object) are mutually dependent poles: eliminating external objects automatically undercuts internal subject-grasping.',
    canonicalExamples: [
      'Triṃśikā vv. 26–28 (grāhyābhāve tad-agrahāt)',
      'Madhyāntavibhāga 1.6 (upalabdhi → anupalabdhi → double non-apprehension)',
    ],
    recognitionCue: 'Look for the two-step move: mind-only refutes matter, then non-object refutes mind-clinging.',
    teachingHook: 'Use the "raft" or "thorn removing thorn" metaphor to show *vijñaptimātra* self-subverts.',
    linkedConceptIds: ['yc-grhya-grahaka-dvaya', 'yc-vijnaptimatra'],
  },
  {
    name: 'Neither Identical Nor Different (Ananyatva-Abheda Pivot)',
    subfield: 'trisvabhava-three-natures',
    mechanics:
      'Whenever defining how *pariniṣpanna* relates to *paratantra* (or *dharmatā* to *dharma*, or waves to ocean), Yogācāra deploys the *na ekatvaṃ na pṛthaktvam* ("neither one nor separate") formula exemplified by impermanence and a pot.',
    canonicalExamples: [
      'Triṃśikā v. 22 (naivānyo nānanyaḥ paratantrataḥ / anityatādivat)',
      'Saṃdhinirmocana Ch. 8 (samādhi-pratibimba ananya from citta)',
    ],
    recognitionCue: 'Spot the "impermanence and pot" simile resolving ontological dualism without monistic collapse.',
    teachingHook: 'Ask: "Is fragility a second material object hiding inside a glass cup?"',
    linkedConceptIds: ['yc-parinispanna-svabhava', 'yc-dharmadharmata-distinction'],
  },
  {
    name: 'Two-Sided Hinge Function of Paratantra',
    subfield: 'trisvabhava-three-natures',
    mechanics:
      'Unlike static dualisms, *paratantra* is structurally Janus-faced: oriented toward *parikalpita* it spins *saṃsāra*; oriented toward *pariniṣpanna* it realizes *nirvāṇa*.',
    canonicalExamples: [
      'Mahāyānasaṃgraha 2.29 (Paratantra as gold-bearing ore)',
      'Trisvabhāvanirdeśa vv. 22–26 (entry and non-apprehension)',
    ],
    recognitionCue: 'Look for metaphors of ore/gold, crystal/color, or rope/snake where one substrate yields two outcomes.',
    teachingHook: 'Explain how *paratantra* bridges ordinary phenomenology and awakening without positing two universes.',
    linkedConceptIds: ['yc-paratantra-svabhava', 'yc-trisvabhava'],
  },
  {
    name: 'Simultaneous Mutual Causality (Sahabhū / Anyonyaphala)',
    subfield: 'eight-consciousnesses',
    mechanics:
      'To explain karma without Vaibhāṣika eternal past dharmas, Yogācāra grounds *bīja* activation and *vāsanā* imprinting in *simultaneous* reciprocal conditioning like a bundle of leaning reeds.',
    canonicalExamples: [
      'Mahāyānasaṃgraha 1.24–27 (naḍakalāpika / candle flame & wick)',
      'Cheng Weishi Lun Ch. 2 (Bīja criterion #2: sahabhūtva)',
    ],
    recognitionCue: 'Distinguish longitudinal *bīja → bīja* series (sequential) from transverse *bīja ↔ dharma* generation (simultaneous).',
    teachingHook: 'Draw the horizontal vs. vertical causal axes in *Cheng Weishi Lun* Ch. 2.',
    linkedConceptIds: ['yc-bija-six-characteristics', 'yc-vasana-mutual-perfuming'],
  },
  {
    name: 'Pathological-to-Awakened Structural Inversion (1-to-1 Mirror)',
    subfield: 'asraya-paravrtti-wisdoms',
    mechanics:
      'Yogācāra soteriology never discards psychic functions; every samsaric consciousness layer inverts directly into a corresponding Buddha-wisdom and *Kāya* function.',
    canonicalExamples: [
      'Mahāyānasūtrālaṅkāra 9.67–76 (8 consciousnesses → 4 wisdoms)',
      'Cheng Weishi Lun Ch. 10 (Mapping Wisdoms to Trikāya)',
    ],
    recognitionCue: 'Trace how *ātma-māna* (7th) flips precisely into *samatā* (equality), not random bliss.',
    teachingHook: 'Present the 8 → 4 → 3 table as a "homeopathic transformation" of human cognition.',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-adarsa-jnana', 'yc-samata-jnana'],
  },
  {
    name: 'Dual-Obscuration Stratification (Arhat vs. Buddha)',
    subfield: 'asraya-paravrtti-wisdoms',
    mechanics:
      'Maintains Mahāyāna superiority while honoring Śrāvaka liberation by separating *kleśāvaraṇa* (ego-clinging blocking *nirvāṇa*) from *jñeyāvaraṇa* (duality-clinging blocking omniscience).',
    canonicalExamples: [
      'Triṃśikā v. 29 (dvidhā dauṣṭhulya-hānitaḥ)',
      'Cheng Weishi Lun Ch. 9–10',
    ],
    recognitionCue: 'Watch for *pudgala-nairātmya* paired with Arhatship and *dharma-nairātmya* paired with Buddhahood.',
    teachingHook: 'Ask why an Arhat is free from rebirth yet still lacks a Buddha’s *jñeyāvaraṇa*-free omniscience.',
    linkedConceptIds: ['yc-dvidha-avarana', 'yc-klistamanas'],
  },
  {
    name: 'Epistemic Asymmetry Solved by Retrospective Waking',
    subfield: 'vasubandhu-vijnaptimatra',
    mechanics:
      'Answers common-sense objections ("waking feels unmistakably external!") by noting that inside a dream, dream-pinches also feel unmistakably external—only awakening reveals the mistake.',
    canonicalExamples: ['Viṃśatikā vv. 16–17 (vāsanā-nidrā vs. middha)'],
    recognitionCue: 'Look for the distinction between biological sleep-torpor and existential habit-slumber.',
    teachingHook: 'Contrast Vasubandhu’s retrospective awakening with Cartesian foundationalism.',
    linkedConceptIds: ['yc-dream-waking-epistemic-asymmetry', 'yc-four-realist-objections'],
  },
  {
    name: 'Reflexive Closure Against Infinite Epistemic Regress',
    subfield: 'sakara-vs-nirakara',
    mechanics:
      'Dharmapāla halts regress in self-cognition (*svasaṃvitti*) not by denying reflexivity, but by pairing the 3rd and 4th divisions as mutual contemporaneous verifiers (*anyonyapramāṇa*).',
    canonicalExamples: ['Cheng Weishi Lun Ch. 2 (Catur-bhāga theory)'],
    recognitionCue: 'Notice why 1→2→3 needs 4, yet 3↔4 closes the loop without needing 5.',
    teachingHook: 'Compare Dharmapāla’s mutual closure against Madhyamaka’s critique of *svasaṃvedana*.',
    linkedConceptIds: ['yc-catur-bhaga-dharmapala', 'yc-sakara-vs-nirakara'],
  },
  {
    name: 'Boomerang Mereology Against Internal Realities',
    subfield: 'sakara-vs-nirakara',
    mechanics:
      'Late *Alīkākāravādins* turn Vasubandhu’s anti-atomist *one-vs.-many* dilemma inward against *Satyākāravāda* mental mosaics (*citra-advaita*): real variegated *ākāras* would fracture the unity of consciousness.',
    canonicalExamples: ['Ratnākaraśānti, Prajñāpāramitopadeśa'],
    recognitionCue: 'Watch Vasubandhu’s atom-argument reapplied to "blue-and-yellow mental images."',
    teachingHook: 'Show how philosophical weapons invented against realists eventually get turned inward in scholastic debates.',
    linkedConceptIds: ['yc-satyakara-vs-alikakara', 'yc-paramanu-mereological-refutation'],
  },
  {
    name: 'Gotra Pluralism Clashing With East Asian Ekayāna',
    subfield: 'sakara-vs-nirakara',
    mechanics:
      'Indian Yogācāra’s causal rigor around innate vs. perfumed seeds (*pañca-gotra*) collides head-on with Chinese *Tathāgatagarbha* / *Lotus Sūtra* universalism (*Ekayāna*), determining Xuanzang vs. Paramārtha/Tiantai trajectories.',
    canonicalExamples: [
      'Mahāyānasūtrālaṅkāra 3.11; Cheng Weishi Lun Ch. 2',
      'Saichō vs. Tokuitsu debate (Japan); Fazang vs. Kuiji context (China)',
    ],
    recognitionCue: 'Spot the fault line between "innate uncontaminated *bīja* determinism" and "universal *buddha-dhātu*."',
    teachingHook: 'Explain why Xuanzang’s rigorous Faxiang lost political-cultural ground to Huayan/Chan in Tang China.',
    linkedConceptIds: ['yc-panca-gotra-schism', 'yc-gotra-and-bija-potency', 'yc-paramartha-amalavijnana'],
  },
  {
    name: 'Meditation-Born Ontology Formalized into Polemical Proof',
    subfield: 'maitreya-asanga-corpus',
    mechanics:
      'Concepts originally arising as contemplative phenomenology in *Yogācārabhūmi* and *Saṃdhinirmocana* Ch. 8 (*pratibimba* in *samādhi*) are systematically recast by Asaṅga and Vasubandhu into logical treatises (*Viṃśatikā*) answering Nyāya and Abhidharma.',
    canonicalExamples: [
      'Saṃdhinirmocana Ch. 8 → Mahāyānasaṃgraha Ch. 2 → Viṃśatikā vv. 1–22',
    ],
    recognitionCue: 'Trace how *yoga* (*Yogācāra*) precedes and motivates *vijñaptimātra* epistemology.',
    teachingHook: 'Remind students that "Yogācāra" literally means "Practitioners of Yoga," not "Idealist Academicians."',
    linkedConceptIds: ['yc-samatha-vipasyana-images', 'yc-vijnaptimatra'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Trividha-niḥsvabhāvatā & Trikāya Synthesis',
    structuralParallel:
      'Yogācāra adopts Prajñāpāramitā’s six *pāramitās*, Bodhisattva *bhūmis*, and *Trikāya* Buddhology while re-framing *Prajñāpāramitā* emptiness within the Three Turnings.',
    keyContrast:
      'Prajñāpāramitā deploys paradox and blanket negation ("form is emptiness"); *Saṃdhinirmocana* insists blanket negation is *neyārtha* unless sorted into the Three Natures.',
    teachingBridge:
      'Show how *Triṃśikā* vv. 29–30 and *Mahāyānasaṃgraha* Ch. 10 provide the systematic technical engine behind *Prajñāpāramitā*’s Trikāya.',
  },
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Ālambanaparīkṣā, Svasaṃvedana & Sākāravāda',
    structuralParallel:
      'Dignāga and Dharmakīrti adopt Vasubandhu’s *paramāṇu* critique (*Ālambanaparīkṣā*) and elevate *svasaṃvedana* (reflexive awareness) as the ultimate non-dual standpoint (*Satyākāravāda* level).',
    keyContrast:
      'Dignāga–Dharmakīrti operate via *sliding scales of analysis* (using Sautrāntika externalism provisionally before ascending to Yogācāra), and drop *ālayavijñāna* in favor of pure inferential *pramāṇa* epistemology.',
    teachingBridge:
      'Trace *Triṃśikā* → Dharmapāla’s 4 parts → Dignāga’s 3 parts (*Ālambanaparīkṣā* / *Pramāṇasamuccaya* Ch. 1).',
  },
  {
    targetSuiteId: 'sarvastivada-vaibhasika',
    targetSuiteTitle: 'Sarvāstivāda–Vaibhāṣika Realism',
    bridgeConcept: 'Dharma Taxonomy (75 → 100) & Simultaneous Causation',
    structuralParallel:
      'Yogācāra preserves Abhidharma analytical precision (*Abhidharmasamuccaya*, *Śatadharma*) and addresses the exact karmic-continuity problems Vaibhāṣikas solved with *prāpti* and *sarvam asti*.',
    keyContrast:
      'Vaibhāṣika posits external atoms, tri-temporal eternal *dravyas*, and direct *nirākāra* realism; Yogācāra replaces *prāpti* with *ālaya-bījas* and collapses external atoms.',
    teachingBridge:
      'Compare Vasubandhu’s *Abhidharmakośa* (Vaibhāṣika–Sautrāntika) with his *Triṃśikā* (Yogācāra) as an evolving Abhidharma reformer.',
  },
  {
    targetSuiteId: 'theravada-abhidhamma',
    targetSuiteTitle: 'Theravāda Abhidhamma & Vibhajjavāda',
    bridgeConcept: 'Bhavaṅga-citta vs. Ālayavijñāna',
    structuralParallel:
      'Both *bhavaṅga* (Theravāda life-continuum during dreamless sleep) and *ālayavijñāna* bridge gaps between active sensory/mental episodes (*cittavīthi* vs. *pravṛtti-vijñāna*).',
    keyContrast:
      'Theravāda insists *bhavaṅga* is a *passive* result (*vipāka*) that ceases completely even during active waking cognition and in *nirodhasamāpatti*, whereas *ālayavijñāna* runs *continuously and simultaneously* alongside active consciousnesses and persists during *nirodhasamāpatti*.',
    teachingBridge:
      'Use a side-by-side diagram of *bhavaṅga* (interrupted underground stream) vs. *ālaya* (uninterrupted ocean beneath simultaneous waves).',
  },
  {
    targetSuiteId: 'chinese-buddhist-schools',
    targetSuiteTitle: 'Chinese Sinification: Tiantai, Huayan & Pure Land',
    bridgeConcept: 'Faxiang vs. Shelun, Huayan’s Three Natures & Mind-Only',
    structuralParallel:
      'Fazang’s Huayan (*Treatise on the Five Teachings*) builds its entire relational ontology directly atop Yogācāra’s *Trisvabhāva* (static/dynamic aspects of *pariniṣpanna* and *paratantra*), while Pure Land draws on *karmic* pure-land mental projection.',
    keyContrast:
      'Xuanzang–Kuiji’s Faxiang rigidly upheld *pañca-gotra* and eight consciousnesses, whereas Huayan and Tiantai absorbed Paramārtha’s *amalavijñāna* / *Awakening of Faith* universal *Ekayāna*.',
    teachingBridge:
      'Show how Fazang’s *Golden Lion* and *Three Natures* synthesis explicitly revises Xuanzang’s Yogācāra to unify *pariniṣpanna* and *paratantra* dynamically.',
  },
  {
    targetSuiteId: 'tibetan-scholasticism',
    targetSuiteTitle: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
    bridgeConcept: 'Sems tsam Doxography, Alīkākāra & Shentong',
    structuralParallel:
      'Tibetan *Grub mtha’* doxographies canonized the four-school ladder (*Vaibhāṣika → Sautrāntika → Cittamātra → Madhyamaka*), preserving *Satyākāra* (*rnam bden*) vs. *Alīkākāra* (*rnam rdzun*) in exhaustive detail.',
    keyContrast:
      'Geluk Prāsaṅgika (*Tsongkhapa*) treats Cittamātra as *neyārtha* for reifying *paratantra* and *ālayavijñāna*; Jonang (*Dolpopa*) elevates *Alīkākāra* and *Shentong* (empty of *parikalpita*, not empty of Buddha-qualities) to the supreme Third Turning.',
    teachingBridge:
      'Connect *Bodhisattvabhūmi*’s locative rule ("empty *of* X *in* Y") directly to Tibetan *Shentong* ("other-emptiness") debates!',
  },
  {
    targetSuiteId: 'vajrayana-tantra',
    targetSuiteTitle: 'Vajrayāna, Tantra & Sahajayāna Philosophy',
    bridgeConcept: 'Āśraya-parāvṛtti & Five Buddha-Wisdoms Mandala',
    structuralParallel:
      'Buddhist Tantra expands Yogācāra’s *Four Wisdoms* (*ādarśa, samatā, pratyavekṣaṇa, kṛtyānuṣṭhāna*) by adding *Dharmadhātu-svabhāva-jñāna* to form the Five Dhyāni Buddhas and transforms afflicted passions into awakened gnosis.',
    keyContrast:
      'Classical Yogācāra transforms consciousness gradually over three incalculable eons via *pāramitā* cultivation; Vajrayāna deploys subtle-body *prāṇa* yogas and deity-mandala *kāya* visualization for rapid *parāvṛtti*.',
    teachingBridge:
      'Map Vairocana, Akṣobhya, Ratnasambhava, Amitābha, and Amoghasiddhi straight back to the Yogācāra Four Wisdoms + Dharmadhātu!',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic Buddhist Philosophy & Comparative Metaphysics',
    bridgeConcept: 'Phenomenalism, Idealism, Mereology & Hard Problem of Consciousness',
    structuralParallel:
      'Contemporary analytic interpreters (Jay Garfield, Dan Lusthaus, Jonathan Gold, Jan Westerhoff) debate whether Vasubandhu’s *vijñaptimātra* is metaphysical idealism, Kantian/Husserlian phenomenology, or epistemic anti-realism.',
    keyContrast:
      'Berkeleyan idealism retains a permanent immaterial mental substance (*soul* + God); Vasubandhu dissolves both external matter *and* an eternal mental substance into momentary causal *vijñapti*-streams.',
    teachingBridge:
      'Use *Viṃśatikā* vv. 11–18 to contrast Vasubandhu’s anti-solipsistic, anti-substantialist model with George Berkeley and modern analytic panpsychism/idealism.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'yc-dist-berkeley-idealism',
    trapName: 'The "Buddhist Berkeley" Substance Idealism Trap',
    subfield: 'vasubandhu-vijnaptimatra',
    severity: 'Classic',
    confusedPair: 'Vasubandhu’s *vijñaptimātra* vs. Berkeleyan immaterial substance-idealism',
    whySmartLearnersFallForIt:
      'Both deny mind-independent physical matter and appeal to sensory appearances (*esse est percipi* vs. *vijñaptimātra*).',
    exactDistinction:
      'Berkeley preserves permanent spiritual substances (souls) and relies on an eternal God to guarantee intersubjective continuity; Vasubandhu rejects *Ātman* and God completely, explaining continuity via momentary *ālaya-bījas* and *karmic consensus*, and ultimately deconstructs *grāhaka* subjectivity itself (*Triṃśikā* v. 28).',
    primarySourceDisproof: 'Triṃśikā vv. 4, 27–29; Viṃśatikā vv. 3–4, 18',
    quickDiagnosticTest: 'Ask: Does Vasubandhu keep a permanent mental knower or cosmic God? No—both dissolve.',
    argueToExposeIt:
      'Cite *Triṃśikā* v. 27–28: anyone clinging to "mind-only" as an enduring mental subject hasn’t even grasped *vijñaptimātratā* yet!',
  },
  {
    id: 'yc-dist-solipsism',
    trapName: 'The Yogācāra Solipsism Caricature',
    subfield: 'vasubandhu-vijnaptimatra',
    severity: 'Classic',
    confusedPair: 'Intersubjective *karmic consensus* vs. single-mind solipsism',
    whySmartLearnersFallForIt:
      'Hearing "all objects are mental representations" sounds as if only *my* mind exists and everyone else is my private dream character.',
    exactDistinction:
      'Vasubandhu explicitly affirms a plurality of distinct mind-streams (*santānāntara*) interacting causally via *parasparādhipatitva* (mutual governing conditions, *Viṃśatikā* v. 18) and sharing common environments via *sādhāraṇa-vipāka* (*pretas* seeing the pus river).',
    primarySourceDisproof: 'Vasubandhu, Viṃśatikā vv. 3–4, 18–21',
    quickDiagnosticTest: 'Check whether teacher–student causation and murder require other real mind-streams in *Viṃśatikā* v. 18: Yes!',
    argueToExposeIt:
      'Point out *Viṃśatikā* v. 18: if solipsism were true, Dharmakīrti would never have needed to write *Santānāntarasiddhi* ("Proof of Other Mind-Streams") within the Yogācāra framework.',
  },
  {
    id: 'yc-dist-alaya-tathagatagarbha',
    trapName: 'Equating Classical Ālayavijñāna With Pure Tathāgatagarbha',
    subfield: 'eight-consciousnesses',
    severity: 'Lethal',
    confusedPair: 'Classical Indian *ālayavijñāna* (*Triṃśikā*) vs. *Tathāgatagarbha* / *Amalavijñāna*',
    whySmartLearnersFallForIt:
      'Later East Asian texts (*Laṅkāvatāra*, *Awakening of Faith*, Paramārtha) fuse *ālayavijñāna* with Buddha-nature, making the conflation seem standard everywhere.',
    exactDistinction:
      'In classical Indian Yogācāra (*Saṃdhinirmocana*, *Mahāyānasaṃgraha*, *Triṃśikā*, *Cheng Weishi Lun*), *ālayavijñāna* is strictly *conditioned*, *karmically stained* (*sa-āsrava*), *momentary*, and *ceases/transforms* at Arhatship (*arhattve tad-vyāvṛttiḥ*)—never an intrinsically pure eternal Buddha-nature.',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 2–4; Cheng Weishi Lun Ch. 3',
    quickDiagnosticTest: 'Ask: Does *ālayavijñāna* cease at Arhatship in *Triṃśikā* v. 4? Yes—whereas *Tathāgatagarbha* is permanent/unconditioned.',
    argueToExposeIt:
      'Distinguish historical strata: *Triṃśikā* (conditioned *ālaya*) vs. *Laṅkāvatāra* / *Awakening of Faith* (pure-impure synthesis).',
  },
  {
    id: 'yc-dist-alaya-atman',
    trapName: 'Mistaking Ālayavijñāna for a Disguised Ātman',
    subfield: 'eight-consciousnesses',
    severity: 'Classic',
    confusedPair: 'Subliminal *ālayavijñāna* vs. permanent Vedāntic/Sāṃkhya *Ātman*/*Puruṣa*',
    whySmartLearnersFallForIt:
      'Even *Saṃdhinirmocana* Ch. 5 warns fools will mistake *ādāna-vijñāna* for an *Ātman* because both ground rebirth continuity.',
    exactDistinction:
      '*Ālayavijñāna* arises and perishes every single instant (*srotasaughavat*, like a rushing torrent), depends on five *sarvatraga* mental factors, carries changing karmic seeds, and ceases as *ālaya* in Arhatship—whereas *Ātman* is eternal, unitary, and unchanging. Ironically, it is *kliṣṭamanas* (7th consciousness) that *falsely mistakes* *ālaya* for an *Ātman*!',
    primarySourceDisproof: 'Saṃdhinirmocana Sūtra Ch. 5; Triṃśikā vv. 4–5',
    quickDiagnosticTest: 'Remember the Yogācāra irony: mistaking *ālaya* for *Ātman* is literally the pathological job of *kliṣṭamanas*!',
    argueToExposeIt:
      'Quote *Triṃśikā* v. 4 ("it flows like a torrent and ceases in Arhatship")—no *Ātman* can flow moment-to-moment or cease.',
  },
  {
    id: 'yc-dist-parinispanna-heaven',
    trapName: 'Reifying Pariniṣpanna as a Transcendent Realm Apart From Paratantra',
    subfield: 'trisvabhava-three-natures',
    severity: 'Lethal',
    confusedPair: 'Relational *pariniṣpanna* (absence of duality in *paratantra*) vs. Platonic/Vedāntic transcendent realm',
    whySmartLearnersFallForIt:
      'Translations like "Absolute Nature" or "Perfected Reality" make *pariniṣpanna* sound like a higher metaphysical substance standing above the illusory world.',
    exactDistinction:
      '*Triṃśikā* vv. 21–22 defines *pariniṣpanna* strictly as *paratantra*’s perpetual state of being devoid of *parikalpita* (*sadā rahitatā*)—explicitly "neither different from nor identical with *paratantra*, like impermanence and a pot."',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 21–22; Trisvabhāvanirdeśa v. 4, 29',
    quickDiagnosticTest: 'Apply the pot/impermanence test: is impermanence a separate ethereal heaven hovering above clay pots?',
    argueToExposeIt:
      'Read *Triṃśikā* v. 22 verbatim: *ata eva sa naivānyo nānanyaḥ paratantrataḥ / anityatādivad vācyaḥ*.',
  },
  {
    id: 'yc-dist-paratantra-unreal',
    trapName: 'Collapsing Paratantra Into Parikalpita Non-Existence',
    subfield: 'trisvabhava-three-natures',
    severity: 'Subtle',
    confusedPair: 'Dependently originated *paratantra* vs. utterly non-existent *parikalpita*',
    whySmartLearnersFallForIt:
      'Because *paratantra* is *utpatti-niḥsvabhāva* (lacks self-origination) and compared to a magician’s illusion, learners assume *paratantra* does not exist at all.',
    exactDistinction:
      '*Parikalpita* is utterly non-existent (*atyantāsattā*, like a sky-flower or real elephant inside a trick); *paratantra* *does* arise conventionally as dependent cognitive appearance (*abhūta-parikalpo ’sti*, MAV 1.1; *yakṣa/māyākṛta-ākāra*, TSN v. 28). Denying *paratantra* destroys karma and liberation.',
    primarySourceDisproof: 'Madhyāntavibhāga 1.1; Bodhisattvabhūmi Ch. 4; Trisvabhāvanirdeśa vv. 27–30',
    quickDiagnosticTest: 'In the magician’s trick, if the *visual appearance* (*paratantra*) didn’t occur at all, what would spectators mistake for an elephant?',
    argueToExposeIt:
      'Cite *Bodhisattvabhūmi*’s anti-nihilist rule: if you erase *paratantra*, there is no *locus* (*yatra*) left to be empty of *parikalpita*!',
  },
  {
    id: 'yc-dist-abhuta-mistranslation',
    trapName: 'Mistranslating Abhūta-parikalpa as "Non-Existent Imagination"',
    subfield: 'maitreya-asanga-corpus',
    severity: 'Lethal',
    confusedPair: '*Abhūta-parikalpa* ("imagination *of* the unreal" — which exists) vs. "non-existent imagination"',
    whySmartLearnersFallForIt:
      'Grammatically, *abhūta* means "not-become / unreal," tempting readers to apply *abhūta* to *parikalpa* itself as an adjective rather than as a *tatpuruṣa* object ("construction of what is unreal").',
    exactDistinction:
      '*Madhyāntavibhāga* 1.1 immediately says *abhūta-parikalpo ’sti* ("*abhūta-parikalpa* EXISTS")! Vasubandhu’s *Bhāṣya* explicitly defines it as the dependent construction *of* the unreal subject-object duality (*grāhya-grāhaka-vikalpa*).',
    primarySourceDisproof: 'Maitreya–Vasubandhu, Madhyāntavibhāga & Bhāṣya 1.1',
    quickDiagnosticTest: 'If *abhūta-parikalpa* meant "imagination that doesn’t exist," how could MAV 1.1 literally start with "*abhūta-parikalpo ’sti*" ("it exists")?',
    argueToExposeIt:
      'Show the Sanskrit compound grammar: *abhūtasya parikalpaḥ* (constructing what is unreal), *not* an oxymoronic "unreal thing that exists."',
  },
  {
    id: 'yc-dist-dream-waking-literal',
    trapName: 'Equating Vasubandhu’s Dream Argument With Literal Dream Chaos',
    subfield: 'vasubandhu-vijnaptimatra',
    severity: 'Subtle',
    confusedPair: 'Epistemic/spatio-temporal analogy (*Viṃśatikā* vv. 3, 17) vs. claiming waking life has no karmic stability',
    whySmartLearnersFallForIt:
      'The dream simile is famous, so readers assume Vasubandhu thinks hitting your thumb with a hammer is as capricious and private as a nightly dream.',
    exactDistinction:
      'Vasubandhu invokes dreams specifically to refute the realist claim that *place/time restriction* requires external matter (v. 3) and to explain why ordinary minds fail to detect *vijñaptimātra* prior to awakening (v. 17). Waking coherence rests on far deeper, shared *sādhāraṇa-vipāka* karmic seeds than nightly torpor-dreams (*middha*).',
    primarySourceDisproof: 'Vasubandhu, Viṃśatikā vv. 3–4, 17',
    quickDiagnosticTest: 'Why did Vasubandhu need *pretas* (v. 3) and *hell-guards* (v. 4) *in addition* to dreams? Because dreams alone don’t explain intersubjectivity!',
    argueToExposeIt:
      'Note that *Viṃśatikā* uses *four distinct analogies* for four objections—dreams aren’t meant to carry all four alone.',
  },
  {
    id: 'yc-dist-klistamanas-6th',
    trapName: 'Confusing Kliṣṭamanas (7th) With Manovijñāna (6th)',
    subfield: 'eight-consciousnesses',
    severity: 'Classic',
    confusedPair: 'Subliminal ego-mentation (*kliṣṭamanas*, 7th) vs. discursive thought (*manovijñāna*, 6th)',
    whySmartLearnersFallForIt:
      'Both involve the root *manas* ("mind") and both are non-sensory mental consciousnesses.',
    exactDistinction:
      'The 6th *manovijñāna* is intermittent (halts in sleep, fainting, cessation), processes all six sense-objects plus mental dharmas, and shifts between wholesome, unwholesome, and neutral states. The 7th *kliṣṭamanas* operates *uninterruptedly* (except in *nirodhasamāpatti*, *darśana-mārga*, and Arhatship), takes *only ālayavijñāna* as its object, is permanently *nivṛtāvyākṛta* (obscured-neutral), and carries the four self-afflictions.',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 5–7, 16; Mahāyānasaṃgraha 1.7',
    quickDiagnosticTest: 'Ask: Which *manas* keeps projecting "I/mine" *even while* the thinking mind is performing selfless charity? Only the 7th (*kliṣṭamanas*).',
    argueToExposeIt:
      'Contrast *Triṃśikā* v. 5–7 (7th) against v. 16 (6th halting in 5 states).',
  },
  {
    id: 'yc-dist-bhavanga-alaya',
    trapName: 'Equating Theravāda Bhavaṅga With Yogācāra Ālayavijñāna',
    subfield: 'eight-consciousnesses',
    severity: 'Subtle',
    confusedPair: 'Theravāda *bhavaṅga-citta* vs. Yogācāra *ālayavijñāna*',
    whySmartLearnersFallForIt:
      'Both are subliminal life-continuum mental factors explaining rebirth linking and waking continuity across dreamless sleep.',
    exactDistinction:
      '*Bhavaṅga* is a *passive* resultant state that *stops* whenever any active cognitive process (*cittavīthi*) runs and stops in *nirodhasamāpatti*; *ālayavijñāna* runs *simultaneously underneath* active consciousnesses (*pravṛtti-vijñānas*), persists during *nirodhasamāpatti*, and stores karmic *bījas* via mutual perfuming.',
    primarySourceDisproof: 'Asaṅga, Mahāyānasaṃgraha Ch. 1; Vasubandhu, Triṃśikā vv. 2–4, 15',
    quickDiagnosticTest: 'Can *bhavaṅga* run *simultaneously* alongside eye-consciousness? No (Theravāda allows one *citta* per moment). Can *ālaya*? Yes!',
    argueToExposeIt:
      'Highlight *Triṃśikā* v. 15’s ocean-wave simultaneity—completely impossible under Theravāda single-citta *cittavīthi* rules.',
  },
  {
    id: 'yc-dist-nitartha-inversion',
    trapName: 'Assuming All Mahāyāna Agrees the Third Turning Is Nītārtha',
    subfield: 'samdhinirmocana-three-turnings',
    severity: 'Classic',
    confusedPair: 'Yogācāra *nītārtha* ranking (*Saṃdhinirmocana*) vs. Madhyamaka *nītārtha* ranking (*Akṣayamatinirdeśa*)',
    whySmartLearnersFallForIt:
      'The "Three Turnings" schema is so famous that students treat it as an objective consensus across all Mahāyāna schools.',
    exactDistinction:
      'Yogācāra ranks Third Turning (*Saṃdhinirmocana*) as *nītārtha* and Second Turning (*Prajñāpāramitā*) as *neyārtha*; Prāsaṅgika Madhyamaka (Candrakīrti, Tsongkhapa) completely reverses this, declaring Second Turning *nītārtha* and Third Turning *neyārtha* accommodation.',
    primarySourceDisproof: 'Saṃdhinirmocana Ch. 7 vs. Candrakīrti, Madhyamakāvatāra 6.94–97',
    quickDiagnosticTest: 'Ask: According to *whom* is the Third Turning *nītārtha*? Only Yogācāra (and some Shentongpas), never Prāsaṅgika!',
    argueToExposeIt:
      'Place *Saṃdhinirmocana* Ch. 7 side-by-side with *Madhyamakāvatāra* 6.95 to show the mutual polemical inversion.',
  },
  {
    id: 'yc-dist-sakara-external-vs-internal',
    trapName: 'Conflating Sautrāntika Sākāravāda With Yogācāra Satyākāravāda',
    subfield: 'sakara-vs-nirakara',
    severity: 'Lethal',
    confusedPair: 'Externalist representationalism (Sautrāntika *sākārajñānavāda*) vs. Idealist *Satyākāravāda* (Dharmapāla / Jñānaśrīmitra)',
    whySmartLearnersFallForIt:
      'Both use the exact term *sākārajñāna* ("cognition with an aspect/image") and both critique Vaibhāṣika direct realism.',
    exactDistinction:
      'Sautrāntika *sākāra* claims the mental *ākāra* is caused by and represents an *external physical object* one instant prior; Yogācāra *Satyākāravāda* denies external objects altogether and debates whether the *ākāra* is a real dependent property of *consciousness alone* (*paratantra*) or an illusion (*alīka*).',
    primarySourceDisproof: 'AKBh / Nyāyānusāra vs. Cheng Weishi Lun Ch. 2 & Sākārasiddhiśāstra',
    quickDiagnosticTest: 'First question to ask any *sākāra* thinker: "What threw that *ākāra*—external atoms or internal *ālaya-bījas*?"',
    argueToExposeIt:
      'Similarly, never lump Vaibhāṣika *nirākāra* (direct contact with external matter) together with Ratnākaraśānti’s *Nirākāra/Alīkākāra* (pure non-dual luminous mind)!',
  },
  {
    id: 'yc-dist-paramartha-vs-xuanzang',
    trapName: 'Flattening Paramārtha’s Shelun Yogācāra Into Xuanzang’s Faxiang',
    subfield: 'sakara-vs-nirakara',
    severity: 'Subtle',
    confusedPair: 'Paramārtha (9th *amalavijñāna*, *tathāgatagarbha* synthesis) vs. Xuanzang (8 consciousnesses, *pañca-gotra*, *catur-bhāga*)',
    whySmartLearnersFallForIt:
      'Both translated Asaṅga’s *Mahāyānasaṃgraha* and belong to Chinese Yogācāra history.',
    exactDistinction:
      'Paramārtha treated *ālaya* as a pure-impure mixture that ceases to unveil a ninth immaculate consciousness (*amalavijñāna*), aligned with universal Buddhahood; Xuanzang rejected any 9th consciousness, kept *ālaya* strictly conditioned (transforming into *ādarśa-jñāna*), championed Dharmapāla’s 4-part mind, and defended *pañca-gotra* (*icchantikas*).',
    primarySourceDisproof: 'Paramārtha, Jueding zang lun (T1584) vs. Xuanzang, Cheng Weishi Lun (T1585)',
    quickDiagnosticTest: 'Ask: Why did Xuanzang risk illegal border-crossing to India in 629 CE? Largely to settle the Shelun–Dilun doctrinal conflicts!',
    argueToExposeIt:
      'Point out how Xuanzang’s own *Cheng Weishi Lun* explicitly critiques the "9th consciousness" hypothesis.',
  },
  {
    id: 'yc-dist-sthiramati-dharmapala',
    trapName: 'Assuming Dharmapāla and Sthiramati Agreed on Triṃśikā v. 17',
    subfield: 'sakara-vs-nirakara',
    severity: 'Lethal',
    confusedPair: 'Dharmapāla’s 4-part (*sākāra*) reading vs. Sthiramati’s 1-part (*ekabhāga* / *nirākāra*) reading of *Triṃśikā*',
    whySmartLearnersFallForIt:
      'Both are major 6th-century Indian Yogācāra commentators on the exact same 30 verses of Vasubandhu.',
    exactDistinction:
      'Dharmapāla (*Cheng Weishi Lun*) holds both *nimitta-bhāga* (image) and *darśana-bhāga* (seeing) are real dependent transformations (*paratantra*) alongside *svasaṃvitti* and *svasaṃvitti-saṃvitti*; Sthiramati (*Triṃśikābhāṣya*) holds the *nimitta/darśana* bifurcation is wholly *parikalpita* (false), leaving only unified *svasaṃvitti* (*ekabhāga*) in *paratantra*.',
    primarySourceDisproof: 'Sthiramati, Triṃśikābhāṣya on vv. 1, 17 vs. Cheng Weishi Lun Ch. 2',
    quickDiagnosticTest: 'Ask: In *Triṃśikā* v. 17, is *parikalpita* merely the *externalized* essence, or the *entire* subject-object image-seeing split? Dharmapāla says the former; Sthiramati says the latter!',
    argueToExposeIt:
      'Show how this single exegetical fork gave birth to *Sākāra* vs. *Nirākāra* Yogācāra across India and East Asia.',
  },
  {
    id: 'yc-dist-nirvana-annihilation',
    trapName: 'Reading Triṃśikā v. 29 "Acitta" as Mental Annihilation',
    subfield: 'asraya-paravrtti-wisdoms',
    severity: 'Classic',
    confusedPair: '*Acitta* (absence of dualistic conceptualizing mind) vs. unconscious blankness/extinction',
    whySmartLearnersFallForIt:
      'Literally *a-citta* means "no-mind / thoughtless," sounding like deep coma or Sāṃkhya *kaivalya* unconsciousness.',
    exactDistinction:
      'Right after calling awakening *acitto ’nupalambho ’sau*, *Triṃśikā* vv. 29–30 defines it positively as *jñānaṃ lokottaraṃ* (supramundane gnosis), *anāsravo dhātuḥ* (undefiled expanse), *sukha* (bliss), and *vimukti-kāya*—and *Cheng Weishi Lun* Ch. 10 unfolds it into the Four Active Wisdoms.',
    primarySourceDisproof: 'Vasubandhu, Triṃśikā vv. 29–30; Cheng Weishi Lun Ch. 10',
    quickDiagnosticTest: 'Read v. 29 to the end of the line: "*acitto ’nupalambho ’sau **jñānaṃ lokottaraṃ ca tat**.*" It is literally called *jñāna* (gnosis)!',
    argueToExposeIt:
      'Contrast *acitta* (free of *grāhya-grāhaka* mind) with *asaṃjñika* (blank unconscious trance).',
  },
  {
    id: 'yc-dist-four-wisdoms-timeline',
    trapName: 'Assuming All Four Wisdoms Arise Simultaneously at the First Bhūmi',
    subfield: 'asraya-paravrtti-wisdoms',
    severity: 'Lethal',
    confusedPair: 'Partial onset of *Samatā*/*Pratyavekṣaṇa* (1st *bhūmi*) vs. Buddhahood consummation of *Ādarśa*/*Kṛtyānuṣṭhāna* (10th *bhūmi*)',
    whySmartLearnersFallForIt:
      'The 8 → 4 chart looks symmetrical, tempting students to think all four wisdoms turn on together at awakening.',
    exactDistinction:
      'In Dharmapāla–Xuanzang (*Cheng Weishi Lun* Ch. 10), *Pratyavekṣaṇa* (6th) and *Samatā* (7th) begin manifesting intermittently from *darśana-mārga* (1st *bhūmi*) whenever *manovijñāna* and *kliṣṭamanas* enter non-conceptual insight; however, *Ādarśa-jñāna* (8th) and *Kṛtyānuṣṭhāna-jñāna* (1st–5th) arise *only* at the *vajropama-samādhi* of full Buddhahood because *ālaya* and the physical sense-bases remain karmically conditioned until then.',
    primarySourceDisproof: 'Xuanzang, Cheng Weishi Lun Ch. 10',
    quickDiagnosticTest: 'Check which two wisdoms require purifying the *8th* consciousness and *five physical sense-bases*: *Ādarśa* and *Kṛtyānuṣṭhāna*—both wait for Buddhahood!',
    argueToExposeIt:
      'Note the sharp detail that on the 1st–7th *bhūmis*, *kliṣṭamanas* only pauses during non-conceptual equipoise; only from the 8th *bhūmi* onward are *kleśāvaraṇa* active outflows fully quelled.',
  },
  {
    id: 'yc-dist-bija-innate-only',
    trapName: 'Thinking All Bījas Are Newly Perfumed (or All Are Innate)',
    subfield: 'eight-consciousnesses',
    severity: 'Lethal',
    confusedPair: 'Single-origin *bīja* theories (Candrapāla innate-only vs. Nanda perfumed-only) vs. Dharmapāla’s synthesis',
    whySmartLearnersFallForIt:
      'Students learn *vāsanā* ("perfuming creates seeds") and assume *all* seeds are newly created—forgetting where uncontaminated *anāsrava* seeds could possibly come from!',
    exactDistinction:
      '*Cheng Weishi Lun* Ch. 2 records three positions: Candrapāla (all seeds are beginninglessly innate, *benyou*, merely nourished by *vāsanā*); Nanda/Śrīlāta (all seeds are newly perfumed, *xinxun*); and Dharmapāla’s authoritative synthesis (both innate *benyou* seeds—crucial for uncontaminated *anāsrava-bījas* since contaminated thoughts cannot create pure seeds—*and* newly perfumed *xinxun* seeds).',
    primarySourceDisproof: 'Xuanzang, Cheng Weishi Lun Ch. 2 (Three Theories of Bīja Origin)',
    quickDiagnosticTest: 'Ask Nanda’s view: "If *all* seeds come from contaminated *pravṛtti-vijñāna* perfuming, how could an ordinary being ever generate an *uncontaminated* (*anāsrava*) seed?"',
    argueToExposeIt:
      'Explain how Dharmapāla needed *innate uncontaminated seeds* (*benyou wulou zhongzi*) precisely to solve the paradox of how defiled minds can awaken—while still honoring *vāsanā* novelty!',
  },
  {
    id: 'yc-dist-one-vasubandhu-blindspot',
    trapName: 'Ignoring the Frauwallner "Two Vasubandhus" Historiographical Debate',
    subfield: 'vasubandhu-vijnaptimatra',
    severity: 'Subtle',
    confusedPair: 'Single-Vasubandhu traditional biography vs. Frauwallner’s chronological Two-Vasubandhus thesis',
    whySmartLearnersFallForIt:
      'Traditional biographies (Paramārtha, Xuanzang) seamlessly connect Asaṅga’s brother Vasubandhu of *Kośa* with the *Triṃśikā* master, so learners treat it as undisputed fact.',
    exactDistinction:
      'In 1951, Erich Frauwallner argued for an "Older Vasubandhu" (Asaṅga’s brother, 4th c.) and a "Younger Vasubandhu" (5th c. author of *Abhidharmakośa*); later scholars (Schmithausen, Anacker, Mejor, Gold) largely defended a single master’s doctrinal evolution (*Kośa* → *Karmasiddhi* → *Viṃśatikā/Triṃśikā*) or nuanced layered redactions.',
    primarySourceDisproof: 'Paramārtha’s Life of Vasubandhu (T2049) vs. E. Frauwallner (1951) & J. Gold (2015)',
    quickDiagnosticTest: 'Be ready to recognize *both* the traditional conversion arc (Asaṅga converting Vasubandhu from Sarvāstivāda/Sautrāntika) and modern chronological scrutiny.',
    argueToExposeIt:
      'Show how *Karmasiddhiprakaraṇa* acts as the philosophical bridge between *Abhidharmakośa* Ch. 9 and *Triṃśikā*.',
  },
  {
    id: 'yc-dist-vijnana-vs-jnana',
    trapName: 'Confusing Vijñāna (Dualistic Consciousness) With Jñāna (Non-Dual Gnosis)',
    subfield: 'asraya-paravrtti-wisdoms',
    severity: 'Subtle',
    confusedPair: '*Vijñāna* (discriminative *grāhya-grāhaka* consciousness) vs. *Jñāna* (non-conceptual Buddha-wisdom)',
    whySmartLearnersFallForIt:
      'Both derive from √*jñā* ("to know") and both are loosely translated into English as "awareness" or "cognition."',
    exactDistinction:
      'In Yogācāra, *vi-jñāna* (*vi-* = dividing/separating) denotes dualistic, conditioned consciousness operating within *saṃsāra* (including *ālaya* and *kliṣṭamanas*); *jñāna* (*nirvikalpa-jñāna* and the Four *Jñānas*) denotes awakened, non-dual direct knowing produced by *āśraya-parāvṛtti* (*轉識成智*, "turning consciousness into wisdom").',
    primarySourceDisproof: 'Triṃśikā v. 29 (jñānaṃ lokottaraṃ); Mahāyānasūtrālaṅkāra Ch. 9; Cheng Weishi Lun Ch. 10',
    quickDiagnosticTest: 'Remember the Chinese Yogācāra maxim: *zhuanshi chengzhi* 轉識成智 ("transform *vijñāna* into *jñāna*")!',
    argueToExposeIt:
      'Highlight the prefix *vi-* in *vi-jñāna* (split/dualistic knowing) vs. unprefixed *jñāna* (direct gnosis).',
  },
];
