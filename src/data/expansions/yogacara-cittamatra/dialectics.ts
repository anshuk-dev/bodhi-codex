import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'yc-chain-hermeneutic-turn',
    title: 'From Abhidharma Realism to the Third Turning Hermeneutic',
    subfield: 'samdhinirmocana-three-turnings',
    arcSummary:
      'Traces how apparent scriptural clashes between Āgama/Abhidharma affirmation of dharmas and Prajñāpāramitā universal negation forced the *Saṃdhinirmocana Sūtra* to invent the Three Turnings and Three Non-Natures.',
    synthesisTakeaway:
      'Yogācāra’s *nītārtha* claim is fundamentally exegetical: it reconciles causal dharma-analysis with radical emptiness without succumbing to nihilism.',
    linkedConceptIds: ['yc-three-turnings', 'yc-neyartha-nitartha-yogacara', 'yc-trividha-nihsvabhavata'],
    steps: [
      {
        stepNumber: 1,
        label: 'First Turning: Sūtra/Abhidharma Pluralism',
        thinkerOrText: 'Āgamas & Sarvāstivāda Abhidharma',
        claim: 'Dharmas (skandhas, āyatanas, dhātus) genuinely possess own-characteristic (*svalakṣaṇa*) and arise through four conditions.',
        transitionWhy: 'Prevents annihilationism and grounds moral causality, yet leads Ābhidharmikas to reify dharmas as real substantial essences (*dravyas*).',
      },
      {
        stepNumber: 2,
        label: 'Second Turning: Undifferentiated Negation',
        thinkerOrText: 'Prajñāpāramitā Sūtras & Nāgārjuna',
        claim: 'All dharmas are empty (*śūnya*), unarisen, unceased, and devoid of own-being (*niḥsvabhāva*).',
        transitionWhy: 'Shatters Abhidharma *svabhāva*-realism, yet when read flatly without qualification, tempts hearers toward *durgrhīta-śūnyatā* (nihilistic denial of dependent appearances).',
      },
      {
        stepNumber: 3,
        label: 'Third Turning: Hermeneutical Disambiguation',
        thinkerOrText: 'Saṃdhinirmocana Sūtra Ch. 7',
        claim: 'The Buddha taught *niḥsvabhāvatā* with hidden intent (*abhisandhi*) toward three distinct modes of absence of own-being.',
        transitionWhy: 'Resolves the clash by showing *what* completely lacks being (*parikalpita*) versus *what* depends on conditions (*paratantra*) and *what* is ultimate (*pariniṣpanna*).',
      },
      {
        stepNumber: 4,
        label: 'Yogācāra Nītārtha Settlement',
        thinkerOrText: 'Asaṅga (Mahāyānasaṃgraha) & Vasubandhu (Triṃśikā)',
        claim: 'Only the explicit Three-Nature analysis is *niravakāśa* (closed to dispute) and *nītārtha* (definitive).',
        transitionWhy: 'Establishes the doctrinal platform for *abhūta-parikalpa* and *vijñaptimātra*, even while later Mādhyamikas contest this ranking.',
      },
    ],
  },
  {
    id: 'yc-chain-sautrantika-to-alaya',
    title: 'From Sautrāntika Bīja to Ālayavijñāna',
    subfield: 'eight-consciousnesses',
    arcSummary:
      'Follows the internal Abhidharma pressure that forced Vasubandhu from Sautrāntika *citta-santāna* seeds in *Abhidharmakośa* to full *ālayavijñāna* in *Karmasiddhiprakaraṇa* and *Triṃśikā*.',
    synthesisTakeaway:
      '*Ālayavijñāna* was not an arbitrary mystical postulate; it was engineered to solve rigorous causal-continuity crises left open by Sautrāntika nominalism.',
    linkedConceptIds: ['yc-alayavijnana', 'yc-bija-six-characteristics', 'yc-nirodhasamapatti-continuity'],
    steps: [
      {
        stepNumber: 1,
        label: 'Critique of Vaibhāṣika Tri-Temporal Realism',
        thinkerOrText: 'Sautrāntika / Vasubandhu (AKBh Ch. 2 & 5)',
        claim: 'Past karma cannot exist eternally to produce future fruit; nor is there a real *prāpti* entity gluing actions to a person.',
        transitionWhy: 'Forces Sautrāntika to place karmic potency inside the present mental continuum as *bīja* / *santati-pariṇāma-viśeṣa*.',
      },
      {
        stepNumber: 2,
        label: 'Crisis of Discontinuity in Cessation',
        thinkerOrText: 'Vasubandhu, Karmasiddhiprakaraṇa',
        claim: 'In *nirodhasamāpatti*, deep sleep, and rebirth across realms, all six *pravṛtti-vijñānas* (including *manovijñāna*) completely halt.',
        transitionWhy: 'If *bījas* reside only in the intermittent sixth consciousness, mental continuity snaps during cessation or relies on physical body-seeds (risking materialism).',
      },
      {
        stepNumber: 3,
        label: 'Postulation of Uninterrupted Root Stream',
        thinkerOrText: 'Yogācārabhūmi & Saṃdhinirmocana Ch. 5',
        claim: 'There must be a continuous, morally neutral (*anivṛtāvyākṛta*) eighth consciousness (*ālaya* / *ādāna*) never ceasing until Arhatship.',
        transitionWhy: 'Secures *nirodhasamāpatti* emergence, somatic appropriation (*ādāna*), and simultaneous coexistence of opposite karmic potencies.',
      },
      {
        stepNumber: 4,
        label: 'Triadic Mutual Perfuming Model',
        thinkerOrText: 'Asaṅga, Mahāyānasaṃgraha 1.23–27',
        claim: 'Momentary seeds in *ālaya* generate *pravṛtti-vijñānas*, which simultaneously perfume new *vāsanās* back into *ālaya*.',
        transitionWhy: 'Replaces static substance with an unbroken, non-eternal cybernetic feedback loop (*srotasaughavat*).',
      },
    ],
  },
  {
    id: 'yc-chain-atom-to-vijnapti',
    title: 'From Anti-Atomist Mereology to Karmic Consensus',
    subfield: 'vasubandhu-vijnaptimatra',
    arcSummary:
      'Traces Vasubandhu’s two-pronged demolition of external realism in *Viṃśatikā*: first showing physical matter is mereologically incoherent, then rebuilding shared objectivity on karmic consensus.',
    synthesisTakeaway:
      'Vasubandhu does not destroy scientific regularity; he relocates spatial, temporal, and intersubjective order from impossible indivisible atoms into synchronized mental maturation.',
    linkedConceptIds: ['yc-paramanu-mereological-refutation', 'yc-four-realist-objections', 'yc-karmic-consensus-preta-river'],
    steps: [
      {
        stepNumber: 1,
        label: 'Epistemic Opening: Appearance Without Objects',
        thinkerOrText: 'Vasubandhu, Viṃśatikā v. 1',
        claim: 'Optical floaters (*keśoṇḍuka*) and dreams prove vivid spatial appearance requires no mind-independent external referent.',
        transitionWhy: 'Immediately provokes the four realist challenges: space, time, intersubjectivity, and causal efficacy.',
      },
      {
        stepNumber: 2,
        label: 'Internalist Reply via Karmic Maturation',
        thinkerOrText: 'Viṃśatikā vv. 3–7',
        claim: 'Dreams resolve spatio-temporal rules; shared *preta* visions resolve intersubjectivity; wet dreams and hell-guards resolve causal efficacy.',
        transitionWhy: 'Shows external objects are *explanatory surplus*—even before attacking their metaphysical coherence.',
      },
      {
        stepNumber: 3,
        label: 'Lethal Mereological Attack on Paramāṇu',
        thinkerOrText: 'Viṃśatikā vv. 11–15',
        claim: 'Macro-wholes fail part/whole perception; indivisible *paramāṇus* either gain six spatial parts when joined or collapse to zero size if co-located.',
        transitionWhy: 'Proves external physical matter is not merely redundant, but *logically impossible*.',
      },
      {
        stepNumber: 4,
        label: 'Intersubjective Mutual Conditioning',
        thinkerOrText: 'Viṃśatikā vv. 18–21',
        claim: 'Plural mind-streams interact directly via *parasparādhipatitva* (mutual governing conditions), grounding ethics without physical swords.',
        transitionWhy: 'Closes the door on solipsism while preserving full karmic responsibility.',
      },
    ],
  },
  {
    id: 'yc-chain-trisvabhava-nonduality',
    title: 'The Non-Dual Pivot of Trisvabhāva',
    subfield: 'trisvabhava-three-natures',
    arcSummary:
      'Demonstrates how the Three Natures avoid both dualistic realism and flat nihilism by folding *pariniṣpanna* right back into *paratantra* as the absence of *parikalpita*.',
    synthesisTakeaway:
      'Liberation does not relocate consciousness to a transcendent heaven; it removes the hallucinated *parikalpita* overlay from the ongoing *paratantra* flow.',
    linkedConceptIds: ['yc-trisvabhava', 'yc-parinispanna-svabhava', 'yc-tsn-magical-elephant'],
    steps: [
      {
        stepNumber: 1,
        label: 'Exposure of Dualistic Imputation',
        thinkerOrText: 'Triṃśikā v. 20 / Trisvabhāvanirdeśa v. 2',
        claim: 'The subject-object split (*grāhya-grāhaka*) imputed onto experience is *parikalpita*—utterly non-existent (*asad*).',
        transitionWhy: 'Identifies exactly *what* must be abandoned in awakening.',
      },
      {
        stepNumber: 2,
        label: 'Recognition of Dependent Flow',
        thinkerOrText: 'Triṃśikā v. 21 / Mahāyānasaṃgraha 2.29',
        claim: 'The sheer appearance-stream arising from seeds/conditions (*paratantra*) exists conventionally as relational process, neither self-born nor nothing.',
        transitionWhy: 'Supplies the living locus (*āśraya*) where delusion and insight both take place.',
      },
      {
        stepNumber: 3,
        label: 'Discovery of Consummate Absence',
        thinkerOrText: 'Triṃśikā vv. 21–22 / Madhyāntavibhāga 1.1',
        claim: '*Pariniṣpanna* is *paratantra*’s eternal emptiness of *parikalpita*—neither identical to nor separate from *paratantra*.',
        transitionWhy: 'Dissolves any boundary between *saṃsāra* and *nirvāṇa* as two rival worlds.',
      },
      {
        stepNumber: 4,
        label: 'Dissolution of Mind-Only Reification',
        thinkerOrText: 'Triṃśikā vv. 26–28',
        claim: 'When even "this is representation-only" ceases to be grasped as an object, non-conceptual gnosis (*nirvikalpa-jñāna*) abides in *dharmatā*.',
        transitionWhy: 'Completes the transition from epistemological critique to soteriological *āśraya-parāvṛtti*.',
      },
    ],
  },
  {
    id: 'yc-chain-five-stages-transformation',
    title: 'The Five-Stage Path to Āśraya-parāvṛtti & Four Wisdoms',
    subfield: 'asraya-paravrtti-wisdoms',
    arcSummary:
      'Maps Vasubandhu’s soteriological trajectory in *Triṃśikā* vv. 26–30 from conceptual *vijñaptimātra* study to complete Revolution of the Basis and the Four Awakened Wisdoms.',
    synthesisTakeaway:
      'Every pathological mechanism of the eight consciousnesses has a precise, structural counterpart in awakened Buddhahood.',
    linkedConceptIds: ['yc-asraya-paravrtti', 'yc-dvidha-avarana', 'yc-adarsa-jnana', 'yc-samata-jnana'],
    steps: [
      {
        stepNumber: 1,
        label: 'Accumulation & Preparation (Sambhāra & Prayoga)',
        thinkerOrText: 'Triṃśikā v. 26–27 / Cheng Weishi Lun Ch. 9',
        claim: 'Practitioners cultivate *bodhicitta* and infer *vijñaptimātra*, systematically loosening external object-clinging (*grāhya*) via four-fold investigation (*paryeṣaṇā*).',
        transitionWhy: 'Clears gross realism, though subtle dualistic *grasping* at the idea of "mind-only" persists.',
      },
      {
        stepNumber: 2,
        label: 'Path of Seeing (Darśana-mārga / 1st Bhūmi)',
        thinkerOrText: 'Triṃśikā v. 28',
        claim: 'Object-and-subject apprehension collapses in direct *nirvikalpa-jñāna*; innate *kleśāvaraṇa* views are severed and *samatā*/*pratyavekṣaṇa* first dawn.',
        transitionWhy: 'Establishes irreversible insight into *tathatā*, yet deep *bhāvanā-mārga* habits (*dauṣṭhulya*) remain in *ālaya*.',
      },
      {
        stepNumber: 3,
        label: 'Path of Cultivation (Bhāvanā-mārga / Bhūmis 2–10)',
        thinkerOrText: 'Cheng Weishi Lun Ch. 9–10',
        claim: 'Alternating between non-conceptual equipoise (*samāhita*) and post-meditative wisdom (*pṛṣṭhalabdha*), the Bodhisattva progressively burns off subtle *jñeyāvaraṇa* seeds.',
        transitionWhy: 'Prepares the final shattering of *ālayavijñāna*’s contaminated seed-matrix at the Diamond-like Samādhi.',
      },
      {
        stepNumber: 4,
        label: 'Fulfillment (Niṣṭhā-mārga): Four Wisdoms & Trikāya',
        thinkerOrText: 'Triṃśikā vv. 29–30 / Mahāyānasūtrālaṅkāra Ch. 9',
        claim: 'Abandoning both *dauṣṭhulyas*, *ālaya* transforms into *Ādarśa-jñāna*, *kliṣṭamanas* into *Samatā*, *manovijñāna* into *Pratyavekṣaṇa*, and five senses into *Kṛtyānuṣṭhāna*.',
        transitionWhy: 'Manifests *apratisṭhita-nirvāṇa*: eternal, unstained responsiveness (*anāsravo dhātuḥ*) without reifying a personal soul.',
      },
    ],
  },
  {
    id: 'yc-chain-sakara-nirakara-split',
    title: 'Evolution of the Sākāra–Nirākāra Fracture Across India & China',
    subfield: 'sakara-vs-nirakara',
    arcSummary:
      'Charts how an ambiguity in *Triṃśikā* v. 17 split classical Indian commentaries, crossed into China via Paramārtha vs. Xuanzang, and culminated in late Indian *Satyākāra* vs. *Alīkākāra* debates.',
    synthesisTakeaway:
      'What appears as a scholastic footnote about "parts of consciousness" determines whether ultimate awakening retains pure forms (*Sākāra*) or transcends all phenomenal imagery (*Nirākāra*).',
    linkedConceptIds: ['yc-catur-bhaga-dharmapala', 'yc-sthiramati-ekabhaga', 'yc-paramartha-amalavijnana', 'yc-satyakara-vs-alikakara'],
    steps: [
      {
        stepNumber: 1,
        label: 'Exegetical Ambiguity in Triṃśikā v. 17',
        thinkerOrText: 'Vasubandhu, Triṃśikā v. 17',
        claim: '"This transformation of consciousness is discrimination (*vikalpa*); what is discriminated by it does not exist."',
        transitionWhy: 'Leaves open whether the *internal image* (*nimitta-bhāga* / *ākāra*) belongs to real dependent *vikalpa* or unreal *parikalpita*.',
      },
      {
        stepNumber: 2,
        label: '6th-Century Indian & Chinese Fork',
        thinkerOrText: 'Sthiramati & Paramārtha vs. Dharmapāla & Xuanzang',
        claim: 'Sthiramati (*ekabhāga*) and Paramārtha (*amalavijñāna*) strip duality out of ultimate awareness; Dharmapāla (*catur-bhāga*) retains pure *nimitta* and *darśana* in *paratantra*.',
        transitionWhy: 'Creates distinct institutional schools in China (Shelun/Tathāgatagarbha vs. Faxiang) and competing readings in India.',
      },
      {
        stepNumber: 3,
        label: 'Epistemological Radicalization in Pramāṇa',
        thinkerOrText: 'Dignāga, Dharmakīrti, Jñānaśrīmitra',
        claim: '*Satyākāravāda* integrates Yogācāra with *pramāṇa* logic: phenomenal *ākāras* are genuine non-dual manifestations of reflexive cognition (*citra-advaita*).',
        transitionWhy: 'Invites a devastating mereological counterattack from *Nirākāra* advocates using Vasubandhu’s own one-vs.-many test.',
      },
      {
        stepNumber: 4,
        label: 'Late Pāla Alīkākāravāda Counter-Revolution',
        thinkerOrText: 'Ratnākaraśānti (Prajñāpāramitopadeśa)',
        claim: 'Variegated *ākāras* cannot belong to an indivisible awareness; all *ākāras* are false (*alīka*) karmic smudges on pure *prakāśa-mātra*.',
        transitionWhy: 'Pushes Yogācāra into direct dialogue with *Tathāgatagarbha*, Madhyamaka, and Tibetan *Shentong* vs. *Rangtong* disputes.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'yc-arg-three-turnings-nitartha',
    title: 'Hermeneutical Argument for the Third Turning as Nītārtha',
    subfield: 'samdhinirmocana-three-turnings',
    proponent: 'Saṃdhinirmocana Sūtra (Paramārthasamudgata) / Asaṅga',
    sourceWork: 'Saṃdhinirmocana Sūtra Ch. 7',
    premises: [
      'A teaching is definitive (*nītārtha*) and unsurpassable (*niravakāśa*) only if taking its statements as presented generates neither contradiction with causal reality nor nihilistic error.',
      'The Second Turning (*Prajñāpāramitā*) declares unqualifiedly that "all dharmas lack own-being, are unarisen and unceased," which taken literally threatens moral causality and appears to contradict the First Turning’s dharma-analysis.',
      'The Third Turning resolves this tension by distinguishing Three Absences of Own-Being (*trividha-niḥsvabhāvatā*) across *parikalpita*, *paratantra*, and *pariniṣpanna*.',
    ],
    bridgeRule: 'Any doctrine that resolves apparent scriptural contradictions by explicitly specifying the intended referent (*abhisandhi*) of earlier blanket negations holds higher hermeneutical finality.',
    conclusion: 'Therefore, the Third Turning’s Three-Nature framework is *nītārtha*, whereas the unqualified Second Turning is *neyārtha*.',
    steelmanVersion:
      'Even if *Prajñāpāramitā* implicitly aims at non-duality, it leaves naive readers vulnerable to annihilationism (*nāstitā*); only the explicit *trisvabhāva* disambiguation secures the Middle Way analytically.',
    classicObjection:
      'Candrakīrti and Tsongkhapa (*Prāsaṅgika Madhyamaka*): The *Saṃdhinirmocana*’s distinction between non-existent *parikalpita* and existent *paratantra* itself requires interpretation (*neyārtha*)—designed gently for beginners terrified of universal emptiness—whereas *Prajñāpāramitā*’s uncompromising emptiness of all *svabhāva* is the true *nītārtha*.',
    counterReply:
      'Asaṅga (*Bodhisattvabhūmi*): Without an existing dependent locus (*paratantra*) empty of *parikalpita*, "emptiness" itself lacks a subject (*yatra śūnyaṃ tad sad*), collapsing into the very nihilism Nāgārjuna claimed to reject.',
    seminarDebateMove:
      'Ask both sides: "Who decides the *criterion* of *nītārtha*—coherence with ordinary causal appearance (Yogācāra) or uncompromising deconstruction of every ontological remainder (Prāsaṅgika)?"',
    teachingAnalogy:
      'Compare a general warning "No drugs are safe!" (*Prajñāpāramitā* shock therapy against substance-abuse) with a pharmacist’s chart sorting poisons (*parikalpita*), conditional medicines (*paratantra*), and health itself (*pariniṣpanna*).',
  },
  {
    id: 'yc-arg-abhuta-parikalpa-middle',
    title: 'Maitreya’s Middle Way Proof of Abhūta-parikalpa',
    subfield: 'maitreya-asanga-corpus',
    proponent: 'Maitreya–Asaṅga / Vasubandhu',
    sourceWork: 'Madhyāntavibhāga 1.1–2 & Bhāṣya',
    premises: [
      'Unreal imagination (*abhūta-parikalpa*, the mistaken construction of duality) exists as a dependent experiential process (*asti*).',
      'The subject-object duality (*dvaya*) projected within it is completely non-existent (*tatra na vidyate*).',
      'Emptiness (*śūnyatā*, the absence of duality) exists in *abhūta-parikalpa*, and *abhūta-parikalpa* exists within that emptiness (neither totally real as dualistic nor totally non-existent).',
    ],
    bridgeRule: 'By Madhyāntavibhāga 1.2 ("neither empty nor non-empty"), avoiding eternalism requires denying the duality-content, while avoiding nihilism requires affirming the dependent cognitive process and its emptiness.',
    conclusion: 'Therefore, reality is neither flatly existent (*sat*) nor flatly non-existent (*asat*), establishing the Yogācāra Middle Way.',
    steelmanVersion:
      'To explain *illusion* itself—why suffering and awakening genuinely occur—there must be a dependent site of misconstrual (*abhūta-parikalpa*), even while the dualistic entities it construes are completely false.',
    classicObjection:
      'Madhyamaka critique (Bhāviveka / Candrakīrti): Calling *abhūta-parikalpa* "existent (*asti*)" grants inherent own-being (*svabhāva*) to mind/dependent awareness, violating universal dependent emptiness.',
    counterReply:
      'Sthiramati (*Madhyāntavibhāgaṭīkā*): "*Asti*" here means only *pratītyasamutpanna* (conventionally arising from seeds/conditions), never *svabhāvataḥ sat*; it ceases completely upon awakening (*āśraya-parāvṛtti*), proving it has no eternal essence.',
    seminarDebateMove:
      'Focus the seminar on the double locative in MAV 1.1 (*tatra* / *tasyām api*): how can emptiness be *in* unreal imagination while unreal imagination is simultaneously *in* emptiness?',
    teachingAnalogy:
      'Like a mirage shimmer in the desert: the water does not exist (anti-eternalism), the optical shimmer and its lack of water do occur (anti-nihilism).',
  },
  {
    id: 'yc-arg-paramanu-refutation',
    title: 'Mereological Destruction of Indivisible Atoms (Viṃśatikā vv. 11–15)',
    subfield: 'vasubandhu-vijnaptimatra',
    proponent: 'Vasubandhu',
    sourceWork: 'Viṃśatikākārikā & Vṛtti vv. 11–15',
    premises: [
      'If external physical objects existed, they would have to be either (a) single extended wholes (*avayavin*), (b) uncombined plural indivisible atoms (*paramāṇu*), or (c) spatial aggregates (*saṃhata*) of indivisible atoms.',
      'Extended wholes fail perception tests (seeing one side of a wall doesn’t see the back, contradicting true unity); single *paramāṇus* are imperceptible and cannot explain macroscopic bulk.',
      'For *paramāṇus* to aggregate spatially, a central atom must connect simultaneously with six neighbors from six directions (*ṣaṭkena yugapad yogāt*)—meaning either (i) it has six spatial facets (*ṣaḍaṃśatā*), contradicting indivisibility, or (ii) all six neighbors occupy the exact same locus (*samāna-deśatva*), yielding a pile no larger than one dimensionless atom.',
    ],
    bridgeRule: 'Exhaustive Elimination (Disjunctive Syllogism): If every logically possible mereological composition of mind-independent extended matter entails contradiction, mind-independent matter cannot exist.',
    conclusion: 'Therefore, apparent extended physical objects are *vijñaptimātra* (cognitive representations without external atomic substrata).',
    steelmanVersion:
      'Vasubandhu turns classical Indian atomists’ own geometry against them: spatial extension requires distinguishable directional sides, which strictly contradicts true partlessness (*niravayava*).',
    classicObjection:
      'Vaibhāṣika (Saṅghabhadra) / Nyāya: Atoms don’t physically *touch* in aggregate; they stand separated by infinitesimal gaps (*nirantara* / *sāntara*) or combine into a *saṃghāta-paramāṇu* molecule with emergent spatiality.',
    counterReply:
      'Vasubandhu (*Viṃśatikā* v. 14): Even with gaps or without touching, an atom facing an eastern neighbor and a western neighbor must still have distinct directional sides—otherwise how could one side cast a shadow (*chāyā*) or block light (*āvṛti*) from the east while remaining illuminated from the west?',
    seminarDebateMove:
      'Compare Vasubandhu’s six-facet dilemma with Leibniz’s critique of extended material atoms and modern quantum field rejections of tiny billiard-ball corpuscles.',
    teachingAnalogy:
      'Try gluing seven dimensionless geometric points together into a 3D die: either each point has a top, bottom, left, right, front, and back (so it’s a cube, not a point!), or all seven collapse onto the exact same coordinate (0,0,0) and vanish.',
  },
  {
    id: 'yc-arg-preta-karmic-consensus',
    title: 'Intersubjective Regularity Without Matter (Preta River Proof)',
    subfield: 'vasubandhu-vijnaptimatra',
    proponent: 'Vasubandhu & Asaṅga',
    sourceWork: 'Viṃśatikā vv. 2–5; Mahāyānasaṃgraha 2.14',
    premises: [
      'Realists claim external physical objects are required to explain why multiple observers agree on place, time, and shared perceptual content (*santānāniyama*).',
      'Scriptural and phenomenological cases show groups of hungry ghosts (*pretas*) simultaneously perceive the very same river-locus as pus, excrement, and guarded blood, whereas humans perceive cool water, fish perceive a home, and gods perceive lapis lazuli.',
      'One single external substance cannot simultaneously possess mutually contradictory intrinsic natures (both potable water and burning pus), whereas synchronized karmic maturation (*sādhāraṇa-vipāka*) across similar mind-streams explains all four shared worlds coherently.',
    ],
    bridgeRule: 'Inference to the Best Explanation: Where karmic consensus explains intersubjective agreement *plus* species-relative divergence without ontological contradiction, external physical realism loses its explanatory necessity.',
    conclusion: 'Therefore, shared objectivity (*santānāniyama*) proves coordinated karmic *vijñaptis*, not mind-independent matter.',
    steelmanVersion:
      'Even granting stable empirical laws, stability proves *shared karmic calibration* across observers rather than a single pre-experiential "substance" wearing conflicting sensory masks.',
    classicObjection:
      'Realist (Kumārila / Nyāya): The external river is really water; *pretas* merely suffer a collective visual hallucination distorting real water into pus.',
    counterReply:
      'Asaṅga / Vasubandhu: By what neutral standard is the human sensory apparatus (*māṃsa-cakṣus*) privileged over a *deva*’s or *preta*’s? Privileging human optics as "the real thing" is pure species-centric dogmatism (*sva-vipāka* bias).',
    seminarDebateMove:
      'Connect this directly to modern evolutionary/enactive cognitive science (e.g., Donald Hoffman’s interface theory or Jakob von Uexküll’s *Umwelt*): different nervous systems render species-specific adaptive worlds.',
    teachingAnalogy:
      'Four VR headsets running the same multiplayer engine with four different species-skins (*preta*, human, fish, *deva*) render pus, water, shelter, or nectar at the same coordinates—none of those textures exists inside the server’s raw math.',
  },
  {
    id: 'yc-arg-alayavijnana-nirodha',
    title: 'Karmic & Cessation Proof of Ālayavijñāna',
    subfield: 'eight-consciousnesses',
    proponent: 'Asaṅga & Vasubandhu',
    sourceWork: 'Mahāyānasaṃgraha Ch. 1; Karmasiddhiprakaraṇa',
    premises: [
      'In *nirodhasamāpatti* (attainment of cessation) and *asaṃjñisamāpatti*, all six surface consciousnesses (*pravṛtti-vijñānas*) cease completely, yet the meditator remains alive (warm, with intact faculties) and later emerges with intact memory and karmic continuity.',
      'A dead corpse possesses the exact same gross material aggregate without warmth or emergence; hence biological life and emergence require an uninterrupted mental appropriator (*ādāna*).',
      'If Vaibhāṣikas posit a subtle *manovijñāna* during cessation, they contradict sūtra; if Sautrāntikas claim consciousness regenerates solely from physical organs (*rūpa-bīja*), they violate mental-causal homogeneity and invite materialism.',
    ],
    bridgeRule: 'Any condition necessary for both somatic life-maintenance and post-cessation mental continuity across complete *pravṛtti* suspension must be an uninterrupted subliminal consciousness (*ālayavijñāna*).',
    conclusion: 'Therefore, an eighth, subliminal storehouse consciousness (*ālayavijñāna*) must continuously operate beneath the six active consciousnesses.',
    steelmanVersion:
      'Even if one dislikes the term "storehouse," some continuous, non-reflective, non-sensory process must bridge deep unconsciousness and waking memory without reducing mind to dead matter.',
    classicObjection:
      'Sautrāntika / Madhyamaka (Candrakīrti): Calling that subtle bridge a separate eighth *ālayavijñāna* merely resurrects a disguised *Ātman* (*upādātṛ*); why not simply say a later *manovijñāna* arises conditioned by prior *cetanā* and intact sense organs (*bhavāṅga* or causal gap-bridging)?',
    counterReply:
      'Vasubandhu (*Triṃśikā* v. 4): Unlike *Ātman*, *ālayavijñāna* is strictly momentary, transforms every instant like a torrent (*srotasaughavat*), depends on conditions, and *ceases* at Arhatship—satisfying every criterion of *anātman*.',
    seminarDebateMove:
      'Compare *ālayavijñāna* side-by-side with Theravāda *bhavaṅga-citta* (Suite 06) and Sautrāntika *santati-pariṇāma-viśeṣa* (Suite 08) to show all three traditions converged on solving the same continuity gap.',
    teachingAnalogy:
      'When your phone enters airplane/sleep mode and the screen goes black, the background OS clock and memory bus keep running—otherwise the alarm could never wake you up.',
  },
  {
    id: 'yc-arg-klistamanas-ego',
    title: 'Transcendental Deduction of Kliṣṭamanas (7th Consciousness)',
    subfield: 'eight-consciousnesses',
    proponent: 'Asaṅga & Vasubandhu',
    sourceWork: 'Mahāyānasaṃgraha 1.7; Triṃśikā vv. 5–7; Cheng Weishi Lun Ch. 4–5',
    premises: [
      'Even when an unawakened being’s sixth consciousness (*manovijñāna*) performs selfless charity, enters deep *ārūpya* meditation, or reflects philosophically on *anātman*, an unbroken undercurrent of ego-reference ("I am doing this / my meditation") persists.',
      'The six *pravṛtti-vijñānas* are intermittent and shift moral valences (wholesome, unwholesome, neutral), while the eighth *ālayavijñāna* is morally unobscured-neutral (*anivṛtāvyākṛta*) and non-egoistic.',
      'For the sixth *manovijñāna* to function, it also requires an immediate mental support (*samantaram-pratyaya* / *manas-āyatana*) distinct from the physical sense organs of the five senses.',
    ],
    bridgeRule: 'A pervasive, subtle, obscured-neutral (*nivṛtāvyākṛta*) ego-mentation continuously taking *ālayavijñāna* as "Self" is required to explain persistent *ahaṃkāra* alongside wholesome surface deeds.',
    conclusion: 'Therefore, a seventh consciousness (*kliṣṭamanas*) operates constantly beneath wholesome and unwholesome thoughts until temporarily suspended in *nirodhasamāpatti* / *darśana-mārga* and eradicated in Arhatship.',
    steelmanVersion:
      'Phenomenologically, "I-ness" (*ahaṃkāra*) is not an episodic reflective thought; it is a pre-reflective background framing mechanism that subtly colors even altruistic states.',
    classicObjection:
      'Early Abhidharma / Theravāda: Why multiply faculties? Subtle ego-conceit (*asmimāna*) is simply a recurring *cetasika* (*māna*) co-arising intermittently with *manovijñāna*, not a separate 7th *vijñāna*!',
    counterReply:
      'Asaṅga (*Mahāyānasaṃgraha* 1.7): If *asmimāna* belonged only intermittently to the 6th consciousness, then during wholesome charity or *anātman* study—when unwholesome *kleśas* cannot co-arise with wholesome *manovijñāna*—a beginner would temporarily be as egoless as an Arhat, which contradicts experience!',
    seminarDebateMove:
      'Note how *Triṃśikā* v. 5–7 turns *kliṣṭamanas* into a masterstroke of moral psychology: it explains *spiritual materialism*—how you can sincerely practice Buddhism while still silently reinforcing ego!',
    teachingAnalogy:
      'Think of a subtle watermark stamped in the background of every photograph your camera takes (*kliṣṭamanas* stamping "MINE" onto the *ālaya*-stream), even when the photo itself depicts selfless generosity.',
  },
  {
    id: 'yc-arg-nondual-vijnapti',
    title: 'Collapse of Dualistic Grāhaka Once Grāhya Is Negated (Triṃśikā vv. 26–28)',
    subfield: 'trisvabhava-three-natures',
    proponent: 'Vasubandhu',
    sourceWork: 'Triṃśikā vv. 26–28; Madhyāntavibhāga 1.6',
    premises: [
      'A "subject" or "grasper" (*grāhaka*) is strictly correlative to an "object" or "grasped" (*grāhya*); neither pole has meaning or function in isolation.',
      'As long as a practitioner thinks "All this is representation-only (*vijñaptimātra*)" and holds that concept before the mind, *vijñaptimātra* itself functions as an object (*ālambana*) facing a subtle apprehending subject.',
      'When wisdom ceases to apprehend *any* object whatsoever (*yadā tv ālambanaṃ jñānaṃ naivopalabhate*), the correlative grasping subject simultaneously collapses (*grāhyābhāve tad-agrahāt*).',
    ],
    bridgeRule: 'Correlative Elimination: Removing one pole of an inherently dyadic relation (*grāhya*/*grāhaka*) necessarily dissolves its opposite pole.',
    conclusion: 'Therefore, genuine *vijñaptimātratā* is *acitta* (free of dualistic mind) and *anupalambha* (non-apprehension), never reified subjective idealism.',
    steelmanVersion:
      'Vasubandhu’s own climax self-subverts "idealism": *vijñaptimātra* is a raft to dismantle external objects, which then dissolves internal subjecthood as well.',
    classicObjection:
      'Advaita / Critic: If *acitta* means both object and subject vanish, doesn’t awakening collapse into an unconscious stone or blank void (*nirodha*)?',
    counterReply:
      'Vasubandhu (*Triṃśikā* v. 29–30): It is *acitta* only in the sense of lacking dualistic conceptualizing *citta*; positively, it is *lokottara-jñāna* (supramundane gnosis), *anāsrava-dhātu* (undefiled expanse), and *sukha* (blissful liberation).',
    seminarDebateMove:
      'Force opponents who accuse Vasubandhu of being "subjective idealist" to read *Triṃśikā* vv. 27–29 aloud—those three verses explicitly refute holding onto "mind-only" as an object!',
    teachingAnalogy:
      'Like stepping onto a raft to cross from the "External Object" shore; once mid-stream, you don’t hoist the "Mind-Only" raft onto your shoulders—you step off into non-dual clarity.',
  },
  {
    id: 'yc-arg-catur-bhaga-regress',
    title: 'Dharmapāla’s Four-Part Proof Halting Epistemic Regress',
    subfield: 'sakara-vs-nirakara',
    proponent: 'Dharmapāla / Xuanzang',
    sourceWork: 'Cheng Weishi Lun Ch. 2',
    premises: [
      'Every cognition requires both a phenomenal object-image (*nimitta-bhāga*) and an apprehending gaze (*darśana-bhāga*), because without an image cognition is blind and without a gaze nothing is known.',
      'Following Dignāga, the seeing-part (*darśana*) cannot know itself directly as object; hence a third self-witnessing part (*svasaṃvitti-bhāga*) is needed as the epistemic result (*pramāṇa-phala*) confirming that cognition occurred (enabling memory).',
      'By symmetry, *svasaṃvitti* itself requires a confirming witness (*svasaṃvitti-saṃvitti-bhāga*); yet if a 5th part were needed, infinite regress (*anavasthā*) would ensue.',
    ],
    bridgeRule: 'The 3rd part (*svasaṃvitti*) and 4th part (*svasaṃvitti-saṃvitti*) verify each other reciprocally (*anyonyapramāṇa*) inside the same momentary awareness, whereas the 2nd part (*darśana*) looks outward at the 1st (*nimitta*) and cannot verify inward.',
    conclusion: 'Therefore, consciousness comprises exactly four mutually supporting divisions (*catur-bhāga*)—neither fewer (Nanda/Dignāga) nor infinitely many.',
    steelmanVersion:
      'Dharmapāla preserves full epistemological accountability (every knowing act is known) without triggering infinite regress, grounding *sākāra* realism inside *paratantra*.',
    classicObjection:
      'Sthiramati (*Ekabhāga*) & Prāsaṅgika Madhyamaka (Candrakīrti, *Madhyamakāvatāra* 6.72–76): Splitting one momentary consciousness into four parts either makes it composite (*sāṃśa*, violating unity) or treats reflexive awareness as a sword cutting itself.',
    counterReply:
      'Dharmapāla / Xuanzang: The four *bhāgas* are *analytical aspects of one single substance* (*tattvato ’bhinna*), not four spatially separated sub-brains; *svasaṃvitti* illuminates itself like a lamp, not like a knife cutting itself.',
    seminarDebateMove:
      'Contrast Dharmapāla’s four-part *citta* with Sthiramati’s one-part *ekabhāga*: notice how Dharmapāla prioritizes *epistemic architecture and Buddhahood omniscience*, while Sthiramati prioritizes *radical non-duality*.',
    teachingAnalogy:
      'Measuring a bolt of silk: the silk-pattern (*nimitta*), the yardstick (*darśana*), the tailor reading the yardstick (*svasaṃvitti*), and the tailor’s instant certainty of reading it right (*svasaṃvitti-saṃvitti*)—one person, four functional roles, no fifth inspector needed.',
  },
  {
    id: 'yc-arg-alikakara-mereology',
    title: 'Ratnākaraśānti’s Mereological Critique of Satyākāravāda',
    subfield: 'sakara-vs-nirakara',
    proponent: 'Ratnākaraśānti (Alīkākāravāda / Nirākāravāda)',
    sourceWork: 'Prajñāpāramitopadeśa',
    premises: [
      'A single momentary visual awareness can display a variegated mosaic (*citra*, e.g., a butterfly wing with blue on the left and yellow on the right).',
      '*Satyākāravādins* (*citra-advaita*) claim this variegated *ākāra* is a *real* intrinsic modification of one unified, non-dual consciousness.',
      'If blue and yellow are genuinely real features of one consciousness, then either (a) consciousness splits into spatially distinct blue and yellow parts (destroying its non-dual unity via Vasubandhu’s own *one-vs.-many* test), or (b) one unitary awareness is simultaneously both blue and non-blue (contradiction).',
    ],
    bridgeRule: 'The *anekānta* / *ekānekaviyoga* (neither one nor many) razor applies to real mental qualities just as fatally as to external atoms.',
    conclusion: 'Therefore, all phenomenal *ākāras* are false, illusory appearances (*alīka* / *parikalpita*), whereas true consciousness is strictly *nirākāra* (aspectless luminosity, *prakāśa-mātra*).',
    steelmanVersion:
      'Ratnākaraśānti turns Vasubandhu’s and Dharmakīrti’s own anti-atomist razor inward against *Satyākāravāda*: you cannot reject spatial plurality in physical matter and then smuggle spatial mosaic-realness back into mind!',
    classicObjection:
      'Jñānaśrīmitra (*Sākārasiddhiśāstra*): If *ākāras* are totally *alīka* (unreal), then how does a non-conceptual perception (*pratyakṣa*) present vivid blue rather than yellow—and what is *prakāśa-mātra* illuminating when completely devoid of content?',
    counterReply:
      'Ratnākaraśānti: An illusion’s *appearance* (*pratibhāsa*) needs no *real* blue property inside consciousness, any more than a mirror needs to turn physically red to reflect a red flower; beginningless *avidyā-vāsanā* accounts for conventional diversity, while *prakāśa-mātra* abides stainless.',
    seminarDebateMove:
      'Show how this late Pāla clash sets the exact stage for Tibetan *Rangtong* vs. *Shentong*: Śāntarakṣita and Prāsaṅgikas reject *both* *Satyākāra* and *Alīkākāra* for preserving ultimate *prakāśa*, while Dolpopa embraces *Alīkākāra*’s luminous *nirākāra* awareness.',
    teachingAnalogy:
      'A kaleidoscope image: Satyākāravādins say the shifting colored triangles are real paintings on the mirror itself; Alīkākāravādins say the mirror remains completely clear (*nirākāra*) and the colored triangles are strictly illusory optical plays.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'yc-proto-trisvabhava-diagnosis',
    title: 'Trisvabhāva Three-Step Phenomenological Disambiguation',
    subfield: 'trisvabhava-three-natures',
    purpose:
      'To prevent both ontological reification (*parikalpita* absolutism) and reckless nihilism (*paratantra* denial) when analyzing any contested experiential phenomenon.',
    steps: [
      {
        phase: '1. Isolate the Imputed Overlay (Parikalpita Check)',
        operation:
          'Identify what the mind treats as an independent external object, permanent essence, or autonomous "I" standing apart from awareness, and mark it as *lakṣaṇa-niḥsvabhāva* (non-existent projection).',
        edgeCaseFailure:
          'Confusing the *phenomenal appearance* itself with the *reified essence*—leading to absurd claims like "nothing appears at all."',
      },
      {
        phase: '2. Trace the Dependent Stream (Paratantra Check)',
        operation:
          'Locate the remaining sensory/affective display as a causally conditioned event (*vijñāna-pariṇāma*) arising from *bījas* and auxiliary conditions, acknowledging its conventional efficacy without *svabhāva* (*utpatti-niḥsvabhāva*).',
        edgeCaseFailure:
          'Turning *paratantra* into a new static substratum or ignoring shared karmic constraints (*karmic consensus*).',
      },
      {
        phase: '3. Realize Non-Dual Absence (Pariniṣpanna Check)',
        operation:
          'Recognize that the sheer *absence* of the Step 1 subject-object duality *right inside* the Step 2 dependent stream IS *pariniṣpanna* (*tathatā*), requiring no exit to another metaphysical realm.',
        edgeCaseFailure:
          'Treating *pariniṣpanna* as a distant eternal cosmic substance separate from *paratantra* (violating *Triṃśikā* v. 22).',
      },
    ],
    workedCase: {
      scenario:
        'A meditator feels intense anger at an insulting coworker and claims: "Since Yogācāra teaches *vijñaptimātra*, the coworker doesn’t exist, so my anger doesn’t matter."',
      diagnosis:
        'Fails Step 1 & Step 2 simultaneously: (1) *Parikalpita* is the reified "inherently evil coworker" vs. "offended real Me"; (2) *Paratantra* is the real, causally potent stream of angry *vāsanā*, harsh speech, and *parasparādhipatitva* harming the other’s mind-stream—denying *paratantra* efficacy is nihilism; (3) Seeing the absence of a real offended ego inside the dependent anger (*Pariniṣpanna*) dissolves the fuel of rage without pretending karmic consequences vanish.',
    },
    applyInDebateOrTeaching:
      'Whenever a debate stalls between "Everything is an illusion!" and "Pain is real!", run this 3-step protocol to show how Yogācāra holds both truths simultaneously without contradiction.',
  },
  {
    id: 'yc-proto-nitartha-audit',
    title: 'Saṃdhinirmocana Nītārtha–Abhisandhi Sūtra Audit',
    subfield: 'samdhinirmocana-three-turnings',
    purpose:
      'To adjudicate apparent contradictions across Buddhist canonical texts using the Third Turning *abhisandhi* (pedagogical allusion) and *trividha-niḥsvabhāvatā* rules.',
    steps: [
      {
        phase: '1. Identify the Doctrinal Clash',
        operation:
          'Contrast the literal surface claim of the passage (e.g., "all dharmas are unarisen" or "there is a self-identical Buddha-nature") against core *pratītyasamutpāda* or *anātman*.',
        edgeCaseFailure:
          'Dismissing one canon outright as fake rather than diagnosing its pedagogical audience.',
      },
      {
        phase: '2. Classify Turning & Hidden Intent (Abhisandhi)',
        operation:
          'Determine whether the text belongs to First Turning (countering nihilism/self-eternalism), Second Turning (*lakṣaṇābhisandhi* / shocking conceptual fixation), or Third Turning (*niravakāśa* analytical resolution).',
        edgeCaseFailure:
          'Treating Second Turning *niḥsvabhāvatā* as a literal flat negation of *paratantra* causation.',
      },
      {
        phase: '3. Map to Three Non-Natures',
        operation:
          'Assign "non-existent/unarisen" strictly to *parikalpita* (*lakṣaṇa-niḥsvabhāva*) or unconditioned *pariniṣpanna* (*paramārtha-niḥsvabhāva*), while preserving dependent *paratantra* (*utpatti-niḥsvabhāva*).',
        edgeCaseFailure:
          'Forgetting that Prāsaṅgika Mādhyamikas reject Step 2–3 and invert the *nītārtha* ranking.',
      },
    ],
    workedCase: {
      scenario:
        'A student asks how *Heart Sūtra* ("no eye, ear, nose... no suffering, no origin") can be reconciled with the Buddha’s First Sermon teaching the Four Noble Truths and Six Sense-Bases.',
      diagnosis:
        'Under *Saṃdhinirmocana* Ch. 7: First Sermon addresses Śrāvakas via provisional dharma-categories (*neyārtha*); *Heart Sūtra* negates *parikalpita* intrinsic essences of eyes and suffering (*lakṣaṇa-niḥsvabhāvatā*) without specifying *paratantra* causal conditions—hence *neyārtha* unless interpreted via the Third Turning’s Three Non-Natures.',
    },
    applyInDebateOrTeaching:
      'Always state explicitly *which school’s* hermeneutic you are running—Yogācāra (*Saṃdhinirmocana*) vs. Madhyamaka (*Akṣayamatinirdeśa*)—so students see that *nītārtha* itself is a contested doctrinal battleground.',
  },
  {
    id: 'yc-proto-eight-to-four',
    title: 'Eight Consciousnesses → Four Wisdoms Diagnostic Protocol',
    subfield: 'asraya-paravrtti-wisdoms',
    purpose:
      'To trace any samsaric cognitive dysfunction back to its specific consciousness layer (1–8) and identify the exact *āśraya-parāvṛtti* wisdom that replaces it.',
    steps: [
      {
        phase: '1. Pinpoint the Active Consciousness Layer',
        operation:
          'Diagnose whether the error is sensory confusion (1–5), conceptual proliferation/doubt (6th *manovijñāna*), subtle ego-appropriation (7th *kliṣṭamanas*), or latent karmic inertia/biological clinging (8th *ālayavijñāna*).',
        edgeCaseFailure:
          'Blaming *manovijñāna* alone for persistent *ahaṃkāra* while overlooking subliminal *kliṣṭamanas* operating even during wholesome acts.',
      },
      {
        phase: '2. Specify the Obscuration & Dauṣṭhulya',
        operation:
          'Determine whether the habit involves *kleśāvaraṇa* (self-clinging blocking *nirvāṇa*) or *jñeyāvaraṇa* (subject-object reification blocking omniscience).',
        edgeCaseFailure:
          'Assuming Arhatship’s eradication of *kleśāvaraṇa* automatically clears subtle *jñeyāvaraṇa* seeds.',
      },
      {
        phase: '3. Map the Transformed Wisdom & Buddha-Body',
        operation:
          'Project the exact transformation: 8th → *Ādarśa* (*Dharmakāya*/*Svābhāvika*), 7th → *Samatā* (*Saṃbhogakāya* foundation), 6th → *Pratyavekṣaṇa* (*Saṃbhogakāya* teaching), 1st–5th → *Kṛtyānuṣṭhāna* (*Nirmāṇakāya* action).',
        edgeCaseFailure:
          'Thinking *āśraya-parāvṛtti* destroys the eight faculties into blank unconsciousness rather than purifying their mode of operation.',
      },
    ],
    workedCase: {
      scenario:
        'A generous volunteer diligently serves the poor, yet secretly feels superior to fellow volunteers and deeply wounded when her efforts go unpraised.',
      diagnosis:
        'Her 6th *manovijñāna* holds wholesome intention (*kuśala-cetanā*), yet her 7th *kliṣṭamanas* simultaneously saturates the act with *ātma-māna* (ego-pride) and *ātma-sneha* (ego-attachment) anchored on *ālaya*. Transformation requires *darśana-mārga* insight dismantling *kliṣṭamanas* into *Samatā-jñāna* (Wisdom of Equality).',
    },
    applyInDebateOrTeaching:
      'Use this diagnostic map to demonstrate that Yogācāra psychology is both clinically sharp for everyday spiritual bypass and architecturally rigorous for Buddhology.',
  },
  {
    id: 'yc-proto-sakara-nirakara-classifier',
    title: 'Sākāra vs. Nirākāra Position Classifier (India, China, Tibet)',
    subfield: 'sakara-vs-nirakara',
    purpose:
      'To distinguish accurately between the three overlapping historical debates that all get lumped lazily under "Sākāra vs. Nirākāra."',
    steps: [
      {
        phase: '1. Identify the Ontological Premise (External Matter?)',
        operation:
          'First check whether the thinker affirms external objects (Vaibhāṣika = direct *nirākāra*; Sautrāntika = representational *sākāra*) or denies external objects (Yogācāra = internalist *sākāra* vs. *nirākāra*).',
        edgeCaseFailure:
          'Conflating Sautrāntika *sākāra* (mental image representing an external physical cause) with Yogācāra *Satyākāravāda* (real mental image with *no* external cause).',
      },
      {
        phase: '2. Check the Triṃśikā Part-Count (Cheng Weishi Lun)',
        operation:
          'In 6th–7th c. commentary, ask how many *bhāgas* belong to *paratantra*: Dharmapāla (4 parts—both *nimitta* and *darśana* are dependent real) vs. Sthiramati (1 part—only *svasaṃvitti* is dependent, *nimitta/darśana* are *parikalpita*).',
        edgeCaseFailure:
          'Forgetting that Dignāga held 3 parts (*nimitta, darśana, svasaṃvitti*) and Nanda held 2 parts.',
      },
      {
        phase: '3. Check Awakened Status of Ākāras (India/Tibet) & 9th Consciousness (China)',
        operation:
          'In late India/Tibet, check whether Buddha-gnosis retains pure phenomenal *ākāras* (*Satyākāra* / Jñānaśrīmitra) or drops all *ākāras* as *alīka* (*Alīkākāra* / Ratnākaraśānti). In China, check 8 consciousnesses (Xuanzang) vs. 9th *amalavijñāna* (Paramārtha).',
        edgeCaseFailure:
          'Equating Paramārtha’s *amalavijñāna* with Dharmapāla’s *ādarśa-jñāna* without noting Paramārtha’s *tathāgatagarbha* ontology.',
      },
    ],
    workedCase: {
      scenario:
        'An exam prompt states: "Since Vaibhāṣikas and Ratnākaraśānti are both *Nirākāravādins*, they hold the exact same theory of perception."',
      diagnosis:
        'Catastrophic category confusion caught at Step 1: Vaibhāṣika is *externalist* direct realism (mind has no internal image because it touches real external matter directly); Ratnākaraśānti is *idealist/non-dual* *Alīkākāravāda* (there is zero external matter, and even internal phenomenal *ākāras* are false illusions upon pure luminous mind).',
    },
    applyInDebateOrTeaching:
      'Draw the 2×2 matrix (*Externalist vs. Idealist* × *Sākāra vs. Nirākāra*) at the start of any seminar on Buddhist epistemology—it saves hours of terminological confusion.',
  },
];

export const addedWisdom: string[] = [
  'The Third Turning does not invent an Ātman behind emptiness; it disambiguates *what* lacks own-being (*parikalpita*) from *what* depends on conditions (*paratantra*).',
  'Vijñaptimātra is not "mind-stuff is the sole substance"; it is "every apparent object is cognitive intimation—stop reifying external substrata."',
  'Madhyāntavibhāga 1.1’s double locative is the Yogācāra Middle Way: unreal imagination exists, duality is absent there; emptiness exists there, and unreal imagination exists within emptiness.',
  'In *Bodhisattvabhūmi*, emptiness without a dependent locus (*vastu*) is *durgrhīta-śūnyatā*—a room cannot be "empty of elephants" if there is no room.',
  'Vasubandhu does not say waking life is a chaotic private dream; he says waking life shares dreams’ *epistemic inability* to verify mind-independent matter—until awakening.',
  'An indivisible atom touching six neighbors from six directions either has six parts (self-contradiction) or collapses Mount Everest to a dimensionless point.',
  'Shared reality needs no cosmic God or material substance: synchronized karmic seeds (*sādhāraṇa-vipāka*) make *pretas* see pus where humans see water.',
  'Because *Viṃśatikā* v. 18 affirms mutual mental conditioning (*parasparādhipatitva*) across plural mind-streams, Yogācāra is explicitly *anti-solipsistic*.',
  'Without *ālayavijñāna*, *nirodhasamāpatti* (cessation) would either kill the meditator or snap mental continuity; *ālaya* solves Abhidharma causality without eternalism.',
  'Ālayavijñāna must be *anivṛtāvyākṛta* (unobscured-neutral) and accompanied only by *upekṣā* (neutral feeling)—otherwise it could never store both wholesome and unwholesome seeds.',
  'Kliṣṭamanas is the hidden architect of spiritual egoism: even while *manovijñāna* practices charity, *kliṣṭamanas* whispers "I am the generous one."',
  'Six characteristics keep *bījas* from turning into tiny souls: momentary, simultaneous with fruit, continuous, morally fixed, condition-dependent, and fruit-specific.',
  'Pariniṣpanna is not a transcendent heaven behind appearances; it is *paratantra*’s eternal emptiness of *parikalpita*—as impermanence relates to a clay pot.',
  'In *Trisvabhāvanirdeśa*, the magician’s illusion-shape is *paratantra*, the real elephant imagined there is *parikalpita*, and the elephant’s absence is *pariniṣpanna*.',
  '*Triṃśikā* v. 27–28 executes Yogācāra’s ultimate self-transcendence: clinging to "all this is mind-only" as an object proves you have *not yet* entered *vijñaptimātratā*.',
  'Āśraya-parāvṛtti does not annihilate consciousness; it turns the very cognitive machinery of *saṃsāra* into the Four Wisdoms and Three Bodies of Buddhahood.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'yc-script-three-turnings',
    topic: 'Why Yogācāra Calls Prajñāpāramitā "Provisional" (Neyārtha)',
    subfield: 'samdhinirmocana-three-turnings',
    noviceExplanation:
      'Imagine a doctor first prescribing strict portion lists (First Turning), then telling a bloated patient "Eat nothing!" (Second Turning), and finally explaining *which* foods are toxic, which are raw fuel, and what health actually is (Third Turning). *Saṃdhinirmocana* doesn’t reject emptiness—it clarifies *how* things are empty so students don’t fall into nihilism.',
    expertDefense:
      'In Ch. 7, *Paramārthasamudgata* confronts the Buddha with an apparent contradiction between Abhidharma dharma-classifications and *Prajñāpāramitā*’s unqualified *sarvadharma-niḥsvabhāvatā*. The Buddha resolves it via *abhisandhi* (pedagogical intent) and *trividha-niḥsvabhāvatā*, rendering the Third Turning *niravakāśa* (not open to further dispute)—a hermeneutical ranking later inverted by Candrakīrti and Tsongkhapa.',
    socraticSequence: [
      'If a sūtra says "all phenomena lack own-being and are unarisen," how could a listener misread that as destroying karma and rebirth?',
      'Does distinguishing *how* a mirage-water lacks own-being versus *how* refracted light lacks own-being reject emptiness, or prevent nihilism?',
      'Why would a Prāsaṅgika Mādhyamika still insist the Third Turning is provisional rather than definitive?',
    ],
    memorableAnalogy:
      'A traffic sign saying "STOP" at an intersection (*Prajñāpāramitā*) vs. a full traffic code explaining red, yellow, and green lights (*Saṃdhinirmocana*).',
    commonAudienceTrap:
      'Thinking Yogācāra rejects *Prajñāpāramitā* or claims *paratantra* has inherent independent *svabhāva*.',
  },
  {
    id: 'yc-script-abhuta-parikalpa',
    topic: 'Abhūta-parikalpa & Maitreya’s Middle Way',
    subfield: 'maitreya-asanga-corpus',
    noviceExplanation:
      'When you see a mirage in the desert, the "cool drinking water" isn’t real—yet *the optical mistake itself* really happens in your experience. *Abhūta-parikalpa* is that real process of mistakenly fabricating unreal duality, and *emptiness* is the fact that the duality inside it isn’t really there.',
    expertDefense:
      '*Madhyāntavibhāga* 1.1–2 establishes Yogācāra’s middle path against both Sarvāstivāda/Nyāya realism and *durgrhīta-śūnyatā* nihilism: *abhūta-parikalpa* exists conventionally as dependent mental flow (*paratantra*), duality (*grāhya-grāhaka*) is strictly absent (*parikalpita*), and emptiness (*pariniṣpanna*) abides reciprocally within it (*tatra* / *tasyām api*).',
    socraticSequence: [
      'If absolutely nothing existed—not even the mistaken experience of dreaming—could anyone suffer or wake up?',
      'When *Madhyāntavibhāga* 1.1 says "unreal imagination exists," is it saying the imagined *object* exists or the *imagining event* occurs?',
      'Why does Sthiramati stress that *abhūta-parikalpa* is *pratītyasamutpanna* rather than *svabhāva-sat*?',
    ],
    memorableAnalogy:
      'A counterfeit painting of a unicorn: the unicorn does not exist, yet the canvas-and-paint mistake (*abhūta-parikalpa*) exists and is empty of any real unicorn.',
    commonAudienceTrap:
      'Translating *abhūta-parikalpa* as "non-existent imagination" (missing that the compound is *karmadhāraya*: "imagination *of what is unreal*," which itself exists conditionally!).',
  },
  {
    id: 'yc-script-vimsatika',
    topic: 'Vasubandhu’s Anti-Atomist & Karmic Consensus Proofs',
    subfield: 'vasubandhu-vijnaptimatra',
    noviceExplanation:
      'If I say "no physical atoms exist outside awareness," you’ll immediately ask: "Why can’t I walk through that brick wall, and why do we both see the same wall?" Vasubandhu answers in two steps: first, he shows "indivisible spatial atoms" are mathematically self-contradictory; second, he explains shared walls as synchronized *karmic consensus*—like two players seeing the same castle in a multiplayer simulation.',
    expertDefense:
      '*Viṃśatikā* vv. 2–15 deploys a double assault: (1) explanatory redundancy—dreams (*deśa/kāla-niyama*), *pretas* (*santānāniyama*), and nocturnal emissions/hell-guards (*kṛtyakriyā*) already reproduce the realist’s four constraints internalistically; (2) mereological impossibility—*paramāṇus* facing six directions either split into six parts (*ṣaḍaṃśatā*) or collapse into zero macroscopic extension (*samāna-deśatva*).',
    socraticSequence: [
      'If two atoms touch on the left and right, can a truly *partless* entity have a left side and a right side?',
      'If two people share a lucid dream or a collective *preta* hallucination, does shared agreement prove external matter?',
      'How does *Viṃśatikā* v. 18 (*parasparādhipatitva*) keep Yogācāra from collapsing into one-person solipsism?',
    ],
    memorableAnalogy:
      'Seven dimensionless points arranged as a central dot plus six neighbors: either the center dot has six faces (so it’s a cube, not indivisible), or all seven share one point (so Mount Everest shrinks to nothing).',
    commonAudienceTrap:
      'Caricaturing Vasubandhu as claiming "I am dreaming you up alone" (solipsism) rather than plural *santānas* synchronized by *sādhāraṇa-karma*.',
  },
  {
    id: 'yc-script-eight-consciousnesses',
    topic: 'Why Eight Consciousnesses—and Why Ālaya Isn’t an Ātman',
    subfield: 'eight-consciousnesses',
    noviceExplanation:
      'Your six ordinary senses and thinking mind turn off in deep dreamless sleep or fainting—yet you wake up remembering your name and keeping your bodily life intact. Yogācāra identifies two hidden background layers: the 8th (*ālaya*), a flowing hard drive storing karmic habits, and the 7th (*kliṣṭamanas*), an ego-process silently whispering "this hard drive is ME." Neither is a permanent soul; both are streams that transform at awakening.',
    expertDefense:
      'Asaṅga (*Mahāyānasaṃgraha* Ch. 1) and Vasubandhu (*Karmasiddhi*, *Triṃśikā* vv. 2–7) distinguish *ālayavijñāna* from *Ātman* via five structural safeguards: momentariness (*kṣaṇikatva*), torrent-like flux (*srotasaughavat*), moral neutrality (*anivṛtāvyākṛta*), dependence on the five *sarvatraga* factors + *upekṣā*, and ultimate cessation/reversal at Arhatship (*arhattve tad-vyāvṛttiḥ*).',
    socraticSequence: [
      'In *nirodhasamāpatti* (meditative cessation), all six active consciousnesses stop. Why doesn’t the body rot like a corpse?',
      'Why couldn’t *ālayavijñāna* hold both wholesome and unwholesome seeds if it were itself wholesome or unwholesome?',
      'If *ālayavijñāna* changes every instant like a river and ceases in Arhatship, in what exact way does it differ from a Hindu *Ātman*?',
    ],
    memorableAnalogy:
      'The 8th consciousness is a constantly updating cloud-backup stream; the 7th consciousness is the insecure background process constantly stamping "MY ACCOUNT" on every file.',
    commonAudienceTrap:
      'Equating *ālayavijñāna* with pure *Tathāgatagarbha* (Buddha-nature) or Jung’s timeless collective unconscious.',
  },
  {
    id: 'yc-script-trisvabhava',
    topic: 'Teaching the Three Natures Without Turning Them Into Three Realms',
    subfield: 'trisvabhava-three-natures',
    noviceExplanation:
      'Think of a magician making a piece of wood look like a charging elephant. The *real elephant* you panic about is *parikalpita* (pure imagination). The *shimmering visual trick* itself caused by the spell is *paratantra* (dependent process). And the *fact that there is no real elephant inside that shimmer* is *pariniṣpanna* (ultimate truth). Notice there aren’t three separate rooms—just three ways of understanding one event!',
    expertDefense:
      'In *Triṃśikā* vv. 20–22 and *Trisvabhāvanirdeśa* vv. 27–33, *pariniṣpanna* is formally defined as *paratantra*’s eternal emptiness of *parikalpita* (*sadā rahitatā*)—hence neither identical with nor different from *paratantra* (*anityatādivat*, like impermanence and a pot). Awakening occurs simultaneously (*yugapad*) by knowing *paratantra*, abandoning *parikalpita*, and realizing *pariniṣpanna*.',
    socraticSequence: [
      'In the *Trisvabhāvanirdeśa* illusion, if you destroy the shimmering appearance, what happens to the real elephant? Wait—was there ever a real elephant to destroy?',
      'Why does Vasubandhu compare *pariniṣpanna*’s relation to *paratantra* to "impermanence and a clay pot"?',
      'According to *Triṃśikā* v. 27, what happens if you treat "mind-only" itself as a grasped object?',
    ],
    memorableAnalogy:
      'A 3D hologram of a tiger: the real biological tiger (*parikalpita*) isn’t there; the laser-projected light field (*paratantra*) is really occurring; the empty-of-tiger nature of that light field (*pariniṣpanna*) frees you from fear instantly.',
    commonAudienceTrap:
      'Reifying *pariniṣpanna* as a higher transcendent realm separate from *paratantra* (which collapses into Vedāntic dualism).',
  },
  {
    id: 'yc-script-asraya-paravrtti',
    topic: 'How Eight Consciousnesses Become Four Wisdoms',
    subfield: 'asraya-paravrtti-wisdoms',
    noviceExplanation:
      'Awakening in Yogācāra doesn’t lobotomize the mind—it upgrades every deluded module into an awakened superpower. The storehouse hard drive (8th) becomes a spotless mirror (*ādarśa*); the ego-clinger (7th) flips into universal equality and compassion (*samatā*); the chatterbox thinker (6th) turns into crystal-clear discernment (*pratyavekṣaṇa*); and your five senses become effortless skillful action (*kṛtyānuṣṭhāna*).',
    expertDefense:
      'Per *Triṃśikā* vv. 29–30 and *Cheng Weishi Lun* Ch. 10, eliminating the two *dauṣṭhulyas* (*kleśāvaraṇa* and *jñeyāvaraṇa*) triggers *āśraya-parāvṛtti*. While *samatā* and *pratyavekṣaṇa* partially manifest from *darśana-mārga* (1st *bhūmi*), *ādarśa* and *kṛtyānuṣṭhāna* consummate only at the *vajropama-samādhi* of Buddhahood, grounding the *Trikāya* and *apratisṭhita-nirvāṇa*.',
    socraticSequence: [
      'Why does Compassion (*Samatā-jñāna*) emerge specifically from transforming the 7th consciousness rather than the 6th?',
      'Why do *Ādarśa-jñāna* and *Kṛtyānuṣṭhāna-jñāna* wait until full Buddhahood while *Samatā* and *Pratyavekṣaṇa* flicker earlier on the *bhūmis*?',
      'Does *acitta* in *Triṃśikā* v. 29 mean a Buddha has zero cognition, or zero *dualistic* cognition?',
    ],
    memorableAnalogy:
      'Reprogramming malware rather than smashing the computer: the exact bandwidth that ran self-obsession (7th) now runs unconditional empathy (*Samatā*).',
    commonAudienceTrap:
      'Thinking *nirvāṇa* extinguishes all consciousness into blank unconsciousness (missing *lokottara-jñāna* and the Four Wisdoms).',
  },
  {
    id: 'yc-script-sakara-nirakara',
    topic: 'Dharmapāla–Xuanzang vs. Sthiramati, Paramārtha & Ratnākaraśānti',
    subfield: 'sakara-vs-nirakara',
    noviceExplanation:
      'Once Yogācāra agreed there are no external physical objects, a fierce family argument broke out: when you dream of a blue elephant, is "blueness" really a shape inside your awakened mind (*Sākāra* / Dharmapāla), or is even "blueness" an illusion that vanishes completely when the mirror-mind shines clear (*Nirākāra* / Sthiramati & Ratnākaraśānti)? And in China, Paramārtha added a pure 9th consciousness while Xuanzang insisted on 8.',
    expertDefense:
      'Two interwoven divides shape classical Yogācāra: (1) *Cheng Weishi Lun*’s split between Dharmapāla’s 4-part (*catur-bhāga*) *Sākāra* model + innate/perfumed *bījas* + 5 *gotras* vs. Sthiramati’s 1-part (*ekabhāga*) *Nirākāra* model + Paramārtha’s 9th *amalavijñāna*; (2) late Indian *Satyākāravāda* (Jñānaśrīmitra’s *citra-advaita*) vs. *Alīkākāravāda* (Ratnākaraśānti’s *prakāśa-mātra* critique applying Vasubandhu’s mereological razor against real variegated *ākāras*).',
    socraticSequence: [
      'If *nimitta-bhāga* (the perceived image) is completely *parikalpita* (Sthiramati), how can an enlightened Buddha still see and teach suffering beings?',
      'Conversely, if variegated blue-and-yellow *ākāras* are *real* features of one non-dual consciousness (Jñānaśrīmitra), doesn’t that split consciousness into parts just like Vasubandhu’s atoms?',
      'Why did Xuanzang reject Paramārtha’s 9th *amalavijñāna* even though both revered *Mahāyānasaṃgraha*?',
    ],
    memorableAnalogy:
      'A painter’s white canvas (*Nirākāra* / *Alīkākāra*) where all shapes are temporary smudges vs. a living crystal hologram (*Sākāra* / *Satyākāra*) whose purified luminosity naturally displays pure forms.',
    commonAudienceTrap:
      'Treating "Yogācāra" as one uniform doctrine or confusing Sautrāntika externalist *sākāra* with Yogācāra idealist *Satyākāravāda*.',
  },
];
