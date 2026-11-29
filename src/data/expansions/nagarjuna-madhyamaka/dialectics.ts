import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mmk1-causation-dissolution',
    title: 'From Abhidharma Causal Realism to Empty Dependent Conditions',
    subfield: 'svabhava-critique-mmk',
    arcSummary:
      'Traces how Nāgārjuna begins with the fourfold negation of intrinsic production (MMK 1.1), narrows in on the four Sarvāstivāda conditions (MMK 1.2–14), and pivots to emptiness as the sole rescue of causation (MMK 24.18–19).',
    synthesisTakeaway:
      'Emptiness does not abolish causation; intrinsic svabhāva would abolish causation by freezing entities out of relational interaction.',
    linkedConceptIds: ['mmk1-fourfold-causation', 'hetu-vs-pratyaya-mmk1', 'pratityasamutpada-sunyata-equation'],
    steps: [
      {
        stepNumber: 1,
        label: 'Four-Corner Exhaustion',
        thinkerOrText: 'Nāgārjuna, MMK 1.1',
        claim: 'No entity anywhere arises intrinsically from itself, another, both, or without a cause.',
        transitionWhy: 'An Abhidharma realist concedes svataḥ and ahetutaḥ fail, yet insists things arise from other conditions (parataḥ) via four pratyayas.',
      },
      {
        stepNumber: 2,
        label: 'Dissolving Parabhāva',
        thinkerOrText: 'Nāgārjuna, MMK 1.3',
        claim: 'Since svabhāva is absent in conditions, parabhāva ("other-essence") cannot exist either—there is no independent "other."',
        transitionWhy: 'The realist then appeals to causal activity (kriyā) inherent in conditions.',
      },
      {
        stepNumber: 3,
        label: 'Activity & Effect Dilemma',
        thinkerOrText: 'Nāgārjuna, MMK 1.4–10',
        claim: 'Neither an already-existent effect nor a non-existent effect needs conditions; causal power cannot sit inside or outside conditions.',
        transitionWhy: 'At this juncture, an opponent panics that Nāgārjuna has destroyed the Four Noble Truths and dependent origination.',
      },
      {
        stepNumber: 4,
        label: 'The Grand Reversal',
        thinkerOrText: 'Nāgārjuna, MMK 24.14 & 24.18',
        claim: 'Only because everything is empty of svabhāva can dependent origination, change, and the Path work at all.',
        transitionWhy: 'Causation is rescued as conventional upādāya prajñapti rather than metaphysical production of essences.',
      },
    ],
  },
  {
    id: 'chain-vigraha-epistemic-collapse',
    title: 'The Vigrahavyāvartanī Epistemic Arc: Self-Refutation to Pramāṇa Anti-Foundationalism',
    subfield: 'vigrahavyavartani-epistemology',
    arcSummary:
      'Follows Nāgārjuna from deflecting the Nyāya charge of self-refutation (VV 1–29) to turning the tables and dismantling Nyāya’s own pramāṇa foundationalism (VV 31–51).',
    synthesisTakeaway:
      'Once an opponent demands intrinsic grounding for speech and knowledge, their own foundational pramāṇas shatter into infinite regress or circular mutual dependence.',
    linkedConceptIds: ['svavacanavirodha-self-refutation', 'vigraha-no-thesis', 'pramana-infinite-regress', 'pramana-prameya-mutual-dependence'],
    steps: [
      {
        stepNumber: 1,
        label: 'Realist Self-Refutation Trap',
        thinkerOrText: 'Nyāya / Realist Opponent, VV 1–4',
        claim: 'If your assertion lacks svabhāva, it is powerless to refute svabhāva; if it has power, universal emptiness fails.',
        transitionWhy: 'Nāgārjuna exposes the hidden premise that only intrinsically real words can produce effects.',
      },
      {
        stepNumber: 2,
        label: 'Illusory Efficacy & No Thesis',
        thinkerOrText: 'Nāgārjuna, VV 22–29',
        claim: 'Empty words refute illusions like a conjured phantom halting another phantom; moreover, "I have no svabhāva-positing thesis (pratijñā)."',
        transitionWhy: 'Instead of staying purely defensive, Nāgārjuna attacks the opponent’s own epistemic standard in VV 30–31.',
      },
      {
        stepNumber: 3,
        label: 'Pramāṇa Regress & Lamp Failure',
        thinkerOrText: 'Nāgārjuna, VV 31–41',
        claim: 'Pramāṇas cannot be certified by endless meta-pramāṇas, arbitrary exemption, or self-illumination (a lamp cannot dispel darkness within itself).',
        transitionWhy: 'The opponent retreats to reciprocal validation between epistemic tools and known objects.',
      },
      {
        stepNumber: 4,
        label: 'Father–Son Co-Dependence',
        thinkerOrText: 'Nāgārjuna, VV 46–51',
        claim: 'Because pramāṇa and prameya depend mutually like father and son, neither possesses self-standing svabhāva; knowing is conventional.',
        transitionWhy: 'Prepares the path for Candrakīrti’s anti-foundationalist adoption of four worldly pramāṇas.',
      },
    ],
  },
  {
    id: 'chain-two-truths-ethics-bridge',
    title: 'From Ontological Emptiness to Ratnāvalī Governance & Bodhisattva Merit',
    subfield: 'two-truths-ethics',
    arcSummary:
      'Demonstrates how Madhyamaka moves seamlessly from the Two Truths (MMK 24.8–10) to Candrakīrti’s threefold saṃvṛti and Nāgārjuna’s concrete royal welfare ethics.',
    synthesisTakeaway:
      'Realizing that persons and kingdoms lack fixed svabhāva destroys possessiveness and cruelty while magnifying conventional responsiveness to suffering.',
    linkedConceptIds: ['two-truths-samvrti-paramartha', 'candrakirti-three-samvrtis', 'abhyudaya-vs-nihsreyasa', 'ratnavali-royal-ethics'],
    steps: [
      {
        stepNumber: 1,
        label: 'Pedagogical Necessity of Convention',
        thinkerOrText: 'Nāgārjuna, MMK 24.10',
        claim: 'Without relying on worldly convention (vyavahāra), ultimate truth cannot be taught; without ultimate truth, nirvāṇa is unattained.',
        transitionWhy: 'Requires clarifying how saṃvṛti can be both "concealing" and epistemically workable.',
      },
      {
        stepNumber: 2,
        label: 'Stratifying Saṃvṛti',
        thinkerOrText: 'Candrakīrti, Prasannapadā 24.8 & MA 6.24–26',
        claim: 'Saṃvṛti means concealment, interdependence, and convention—and divides into reliable tathyasaṃvṛti and illusory mithyāsaṃvṛti.',
        transitionWhy: 'With empirical error vs. truth secured conventionally, ethical praxis gains a non-nihilistic footing.',
      },
      {
        stepNumber: 3,
        label: 'Dual Soteriological Telos',
        thinkerOrText: 'Nāgārjuna, Ratnāvalī 1.3–5',
        claim: 'Ethical action rooted in faith secures high rebirth (abhyudaya), while wisdom realizing emptiness secures liberation (niḥśreyasa).',
        transitionWhy: 'When applied by a ruler or bodhisattva, these two aims reshape law and political economy.',
      },
      {
        stepNumber: 4,
        label: 'Compassionate Statecraft',
        thinkerOrText: 'Nāgārjuna, Ratnāvalī Ch. 4',
        claim: 'A king realizing emptiness replaces retributive execution and hoarding with hospitals, schools, debt relief, and prisoner rehabilitation.',
        transitionWhy: 'Completes the ethical arc later deepened by Śāntideva’s parātma-parivartana.',
      },
    ],
  },
  {
    id: 'chain-negation-catuskoti-arc',
    title: 'How Prasajya Negation Prevents Emptiness From Becoming a Fifth View',
    subfield: 'catuskoti-negation-logic',
    arcSummary:
      'Explains the semantic mechanics connecting the fourfold tetralemma, non-implicative negation (prasajya), the emptiness of emptiness, and prapañcopaśama.',
    synthesisTakeaway:
      'Only non-implicative negation keeps the denial of four metaphysical lemmas from secretly smuggling in a fifth ineffable substance.',
    linkedConceptIds: ['catuskoti-tetralemma', 'prasajya-vs-paryudasa', 'sunyata-of-sunyata', 'prapancopasama'],
    steps: [
      {
        stepNumber: 1,
        label: 'Four Exhaustive Lemmas',
        thinkerOrText: 'MMK 22.11 / 25.17–18',
        claim: 'Neither "empty," nor "non-empty," nor both, nor neither should be asserted as an intrinsic description.',
        transitionWhy: 'Critics ask why negating P does not force ¬P by excluded middle.',
      },
      {
        stepNumber: 2,
        label: 'Prasajya Cancellation',
        thinkerOrText: 'Candrakīrti, Prasannapadā Ch. 1',
        claim: 'Madhyamaka employs prasajya-pratiṣedha (pure cancellation without implicative residue), rejecting false presuppositions externally.',
        transitionWhy: 'Even after rejecting all four, the mind tries to cling to "emptiness itself" as a meta-entity.',
      },
      {
        stepNumber: 3,
        label: 'Self-Dissolving Antidote',
        thinkerOrText: 'Nāgārjuna, MMK 13.7–8',
        claim: 'Emptiness is itself empty (śūnyatāśūnyatā)—a purgative medicine meant to expel all views and then exit.',
        transitionWhy: 'When even the cure is not clung to as a dogma, conceptual proliferation collapses.',
      },
      {
        stepNumber: 4,
        label: 'Silencing Prapañca',
        thinkerOrText: 'Nāgārjuna, MMK 18.5 & 25.24',
        claim: 'Exhausting conceptual fabrication (prapañcopaśama) ends grasping and delivers soteriological peace.',
        transitionWhy: 'Provides the methodological core of Candrakīrti’s Prāsaṅgika stance.',
      },
    ],
  },
  {
    id: 'chain-prasangika-svatantrika-genesis',
    title: 'Genesis of the Prāsaṅgika–Svātantrika Methodological Split',
    subfield: 'aryadeva-prasangika-svatantrika',
    arcSummary:
      'Traces the 5th–7th century commentarial trajectory from Āryadeva and Buddhapālita to Bhāviveka’s Dignāgan syllogisms and Candrakīrti’s defense of pure prasaṅga.',
    synthesisTakeaway:
      'The Prāsaṅgika–Svātantrika divide is not a dispute over whether things are empty ultimately, but over whether formal Dignāgan logic can share an uncontested subject across metaphysical divides.',
    linkedConceptIds: ['aryadeva-catuhsataka-critique', 'buddhapalita-prasanga-method', 'bhaviveka-svatantra-anumana', 'paramarthatah-qualification'],
    steps: [
      {
        stepNumber: 1,
        label: 'Bare Reductio Commentary',
        thinkerOrText: 'Buddhapālita, Buddhapālitavṛtti on MMK 1.1',
        claim: 'Exposes internal absurdity in Sāṃkhya self-production ("arising would be redundant and infinite") without constructing a formal syllogism.',
        transitionWhy: 'Bhāviveka objects that bare reductios breach Dignāgan debate rules.',
      },
      {
        stepNumber: 2,
        label: 'Autonomous Syllogism Demand',
        thinkerOrText: 'Bhāviveka, Prajñāpradīpa Ch. 1',
        claim: 'Mādhyamikas must formulate svatantra-anumāna with trairūpya reason and example, inserting "ultimately" (paramārthataḥ) to preserve convention.',
        transitionWhy: 'A century later, Candrakīrti scrutinizes Bhāviveka’s syllogism under Dignāga’s own rules.',
      },
      {
        stepNumber: 3,
        label: 'Unestablished Subject Razor',
        thinkerOrText: 'Candrakīrti, Prasannapadā Ch. 1',
        claim: 'Because realist and Mādhyamika disagree on whether the subject has svalakṣaṇa, Bhāviveka’s syllogism suffers āśrayāsiddha ("unestablished locus").',
        transitionWhy: 'Later Tibetan thinkers systematize this methodological clash into two distinct sub-schools.',
      },
      {
        stepNumber: 4,
        label: 'Tibetan Retroactive Taxonomy',
        thinkerOrText: 'Patsab Nyima Drak / Tsongkhapa',
        claim: 'Coined Thal ’gyur ba (Prāsaṅgika) vs. Rang rgyud pa (Svātantrika), debating whether Svātantrikas subtly retain conventional svalakṣaṇa.',
        transitionWhy: 'Establishes the defining architectural axis of Tibetan Madhyamaka.',
      },
    ],
  },
  {
    id: 'chain-candrakirti-anti-foundationalism',
    title: 'Candrakīrti’s Triple Critique: Bhāviveka, Dignāga & Yogācāra',
    subfield: 'candrakirti-prasannapada-avatara',
    arcSummary:
      'Connects Candrakīrti’s rejection of Svātantrika syllogisms, Dignāgan pramāṇa foundationalism, and Yogācāra paratantra/svasaṃvedana into one unified commitment to unanalyzed lokaprasiddha.',
    synthesisTakeaway:
      'All three of Candrakīrti’s rivals—Bhāviveka, Dignāga, and Vasubandhu’s Yogācāra—smuggle intrinsic nature back into conventional reality under the guise of svalakṣaṇa or paratantra.',
    linkedConceptIds: ['lokaprasiddha-worldly-convention', 'candrakirti-four-pramanas', 'candrakirti-critique-svasamvedana', 'candrakirti-critique-paratantra'],
    steps: [
      {
        stepNumber: 1,
        label: 'Rejecting Shared Svalakṣaṇa',
        thinkerOrText: 'Candrakīrti, Prasannapadā Ch. 1',
        claim: 'Refutes Bhāviveka’s svatantra inference because no subject possesses an intrinsically established characteristic shared across ontologies.',
        transitionWhy: 'This forces Candrakīrti to confront Dignāga’s underlying epistemology directly.',
      },
      {
        stepNumber: 2,
        label: 'Replacing Dignāga’s Two Pramāṇas',
        thinkerOrText: 'Candrakīrti, Prasannapadā Ch. 1 (end)',
        claim: 'Abandons Dignāga’s svalakṣaṇa/sāmānyalakṣaṇa dichotomy in favor of the four worldly pramāṇas as ungrounded conventions.',
        transitionWhy: 'Turned next against Yogācāra’s attempt to privilege consciousness over external objects.',
      },
      {
        stepNumber: 3,
        label: 'Leveling Mind & Matter',
        thinkerOrText: 'Candrakīrti, Madhyamakāvatāra 6.45–97',
        claim: 'Denies intrinsic paratantra-svabhāva and svasaṃvedana: neither consciousness nor external form exists ultimately, and both exist equally conventionally.',
        transitionWhy: 'Leaves only ordinary worldly convention as the legitimate sphere of everyday truth.',
      },
      {
        stepNumber: 4,
        label: 'Sevenfold Chariot Imputation',
        thinkerOrText: 'Candrakīrti, Madhyamakāvatāra 6.150–165',
        claim: 'Person and chariot vanish under sevenfold search yet operate effortlessly as unanalyzed dependent designations (lokaprasiddha).',
        transitionWhy: 'Directly sets the stage for Śāntideva’s ownerless-suffering ethics.',
      },
    ],
  },
  {
    id: 'chain-santideva-wisdom-to-compassion',
    title: 'From Ownerless Pain to Universal Altruism in Śāntideva',
    subfield: 'santideva-ethical-madhyamaka',
    arcSummary:
      'Maps the exact logical bridge between Chapter 8’s ethical revolution (parātma-samatā and parātma-parivartana) and Chapter 9’s Prāsaṅgika deconstruction of self and svasaṃvedana.',
    synthesisTakeaway:
      'In Śāntideva, altruism is not an arbitrary moral sentiment added onto metaphysics; egoism is literally an ontological error about the boundaries of pain.',
    linkedConceptIds: ['paratma-samata-argument', 'santideva-paratma-parivartana', 'santideva-two-truths-buddhi', 'santideva-refutation-svasamvedana'],
    steps: [
      {
        stepNumber: 1,
        label: 'Deconstructing Temporal Self-Bias',
        thinkerOrText: 'Śāntideva, BCA 8.95–98',
        claim: 'My future elderly self is as causally distinct from my present self as another person is; yet I protect my future self out of habit.',
        transitionWhy: 'If "future me" warrants protection despite aggregate difference, "other person" cannot be excluded on metaphysical grounds.',
      },
      {
        stepNumber: 2,
        label: 'Pain Without an Owner',
        thinkerOrText: 'Śāntideva, BCA 8.101–103',
        claim: 'Suffering belongs to no intrinsic owner (svāmī nāsti); it must be prevented simply because it hurts, just as a hand aids an injured foot.',
        transitionWhy: 'Emotional habituation requires actively reversing centuries of self-cherishing.',
      },
      {
        stepNumber: 3,
        label: 'Exchange of Self & Other',
        thinkerOrText: 'Śāntideva, BCA 8.110–140',
        claim: 'Meditatively placing others’ suffering in the center of one’s protective care dismantles ātmasneha (ego-grasping).',
        transitionWhy: 'To stabilize compassion irreversibly, conceptual reification of mind and world must be uprooted in Ch. 9.',
      },
      {
        stepNumber: 4,
        label: 'Prajñā Disarms Subtle Ego',
        thinkerOrText: 'Śāntideva, BCA 9.2 & 9.17–26',
        claim: 'Refuting Yogācāra svasaṃvedana, Īśvara, and Prakṛti cuts off the last metaphysical sanctuaries where a subtle self-subject could hide.',
        transitionWhy: 'Unites non-dual wisdom with tireless conventional bodhisattva activity.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-mmk15-svabhava-freeze',
    title: 'The Ontological Freeze Argument Against Svabhāva (MMK 15.8–9)',
    subfield: 'svabhava-critique-mmk',
    proponent: 'Nāgārjuna',
    sourceWork: 'Mūlamadhyamakakārikā 15.1–9',
    premises: [
      'P1: By definition (MMK 15.2), svabhāva is unfabricated (akṛtrima) and independent of other things (nirapekṣa).',
      'P2: Whatever is unfabricated and independent cannot undergo alteration (anyathābhāva), for alteration requires causal dependence.',
      'P3: If entities possessed svabhāva, they could neither arise, change, nor cease—leaving a frozen, eternalist universe (śāśvatavāda) devoid of karma, suffering, and liberation.',
      'P4: Empirical and soteriological change manifestly occur conventionally.',
    ],
    bridgeRule: 'Modus tollens from the impossibility of causal change in svabhāva-possessing entities.',
    conclusion: 'Therefore, no conditioned or unconditioned entity possesses svabhāva.',
    steelmanVersion:
      'Even if an Abhidharma defender weakens svabhāva to "momentary specific characteristic (svalakṣaṇa)," Nāgārjuna counters that a momentary dharma still depends on prior causes to arise—making it fabricated (kṛtaka) and relational, hence not an intrinsic essence.',
    classicObjection:
      'Sarvāstivāda: "Svabhāva only means each dharma has its own defining mark (e.g., heat for fire) across past, present, and future—not that it is causally inert!"',
    counterReply:
      'Nāgārjuna (MMK 15.1–2, 24.20–36): If fire’s heat is genuinely its intrinsic nature independent of fuel, fire should burn without fuel and never cool; if it depends on fuel, "intrinsic nature" is a contradiction in terms.',
    seminarDebateMove:
      'Force the opponent to choose: either svabhāva depends on causes (contradicting MMK 15.2) or it does not (contradicting causal change and the Four Noble Truths).',
    teachingAnalogy:
      'A photograph carved into granite cannot become a film; intrinsic essences freeze reality into unchangeable statues.',
  },
  {
    id: 'arg-mmk2-motion-regress',
    title: 'The Double-Motion Dilemma (MMK 2.1–6)',
    subfield: 'svabhava-critique-mmk',
    proponent: 'Nāgārjuna',
    sourceWork: 'Mūlamadhyamakakārikā 2.1–6',
    premises: [
      'P1: Motion cannot exist on the already-traversed path (gata, where motion has ceased) nor on the not-yet-traversed path (agata, where motion has not begun).',
      'P2: The "currently-being-traversed" path (gamyamāna) is only identifiable insofar as motion is occurring upon it.',
      'P3: If motion belongs to gamyamāna, either gamyamāna lacks motion (contradiction) or two distinct motions exist simultaneously—one qualifying the path as "being traversed" and a second constituting the act of moving (MMK 2.5).',
      'P4: Two motions entail two movers (MMK 2.6), generating an absurdity.',
    ],
    bridgeRule: 'Exhaustive temporal partition + reductio of property-locus reification.',
    conclusion: 'Neither motion, mover, nor moved path exists with intrinsic svabhāva.',
    steelmanVersion:
      'Nāgārjuna targets the grammatical-ontological assumption (common to Nyāya–Vaiśeṣika kriyā realism) that every verb ("goes") requires an independently existing substance ("goer") joined to an independent action-property ("going").',
    classicObjection:
      'Zeno-style skeptic or Newtonian physicist: "Motion is simply occupying different spatial coordinates at successive instants t1, t2 (Russell’s at-at theory), not a spooky fluid called going!"',
    counterReply:
      'Nāgārjuna would applaud the rejection of spooky "going" fluids—yet he extends the same critique to static instants and spatial points (MMK 2.15–17): "resting" at t1 cannot be intrinsically isolated from relational time-spans either.',
    seminarDebateMove:
      'Ask the class whether "the rain is raining" needs two things (rain + raining), showing Nāgārjuna exposes how Sanskrit/English grammar tricks us into doubling reality.',
    teachingAnalogy:
      'Trying to separate "the lightning" from "the flashing"—two words for one dependently designated event.',
  },
  {
    id: 'arg-vigraha-lamp-refutation',
    title: 'Refutation of Self-Illuminating Pramāṇas (VV 33–39)',
    subfield: 'vigrahavyavartani-epistemology',
    proponent: 'Nāgārjuna',
    sourceWork: 'Vigrahavyāvartanī 33–39 & Svavṛtti',
    premises: [
      'P1: Illumination (prakāśana) consists in dispelling darkness where darkness previously obscured an object (VV 34).',
      'P2: There is no darkness inside a lit lamp for the lamp to dispel (VV 34–35).',
      'P3: If a lamp could illuminate itself without contacting darkness, it would also destroy darkness at any distance without touching it (VV 37).',
      'P4: Moreover, if a lamp self-illuminates, by parity darkness should self-obscure—making darkness utterly invisible (VV 38).',
    ],
    bridgeRule: 'Analogical dismantlement of reflexive action (svakriyā-virodha).',
    conclusion: 'The lamp analogy fails to rescue self-certifying pramāṇas from infinite regress or dogmatism.',
    steelmanVersion:
      'Even if the Naiyāyika weakens "illumination" to "non-obstructed manifestation," Nāgārjuna notes that manifestation is inherently relational (between light, eye, and pot)—not a self-contained intrinsic property of light alone.',
    classicObjection:
      'Naiyāyika / Dignāgan defender: "The lamp analogy just means no second lamp is needed to see a lamp—you are taking illumination too literally as fighting darkness!"',
    counterReply:
      'Nāgārjuna (VV 35–36): Even in ordinary vision, a lamp is perceived only in dependence upon eyes, space, and contrast with non-lit objects—not autonomously by itself.',
    seminarDebateMove:
      'Show how this exact lamp refutation recurs word-for-word in Candrakīrti (MA 6.72) and Śāntideva (BCA 9.19–21) against Yogācāra svasaṃvedana.',
    teachingAnalogy:
      'A flashlight does not need to shine on its own bulb, nor could it see itself without an external mirror or observer.',
  },
  {
    id: 'arg-vigraha-father-son',
    title: 'Mutual Dependence of Pramāṇa and Prameya (VV 46–51)',
    subfield: 'vigrahavyavartani-epistemology',
    proponent: 'Nāgārjuna',
    sourceWork: 'Vigrahavyāvartanī 46–51',
    premises: [
      'P1: If pramāṇas establish prameyas (objects of knowledge), pramāṇas depend on prameyas for their status as valid instruments (just as a measure requires something measurable).',
      'P2: Conversely, prameyas depend on pramāṇas to be established as known objects.',
      'P3: If A depends on B to be established and B depends on A to be established, neither can possess prior intrinsic self-establishment (svataḥ siddhi), like a father and son each claiming to beget the other.',
    ],
    bridgeRule: 'Epistemic circularity entails mutual dependence, which excludes svabhāva.',
    conclusion: 'Neither epistemic warrants nor known objects are intrinsically founded; both exist conventionally in interdependence.',
    steelmanVersion:
      'Nāgārjuna distinguishes vicious circularity (for an essentialist claiming foundational svataḥ siddhi) from benign mutual co-constitution (for a conventionalist accepting practical knowing without ultimate foundations).',
    classicObjection:
      'Foundationalist: "Without a self-evident starting point, your own mutual-dependence critique collapses into total skepticism where truth cannot be distinguished from error!"',
    counterReply:
      'Candrakīrti (Prasannapadā Ch. 1) & Nāgārjuna: Distinguishing a real water-pot from a mirage requires only reliable worldly convention (tathyasaṃvṛti), not metaphysical foundationalism.',
    seminarDebateMove:
      'Compare Nāgārjuna’s father-son paradox to Quine’s web of belief or Sellars’ critique of the Myth of the Given.',
    teachingAnalogy:
      'Like "left" and "right" or "parent" and "child"—perfectly real and usable in daily navigation, yet absurd if you try to crown one as an independent absolute foundation.',
  },
  {
    id: 'arg-ratnavali-merit-emptiness',
    title: 'Compatibility of Emptiness, Merit & Royal Welfare (Ratnāvalī 1–4)',
    subfield: 'two-truths-ethics',
    proponent: 'Nāgārjuna',
    sourceWork: 'Ratnāvalī 1.3–5, 1.42–58, 4.19–40',
    premises: [
      'P1: Suffering and greed arise from grasping at "I" and "mine" (ahaṃkāra/mamakāra), which presupposes intrinsic selfhood.',
      'P2: Realizing emptiness eliminates ego-grasping while preserving conventional karma, cause, and effect (MMK 24.18; Ratnāvalī 1.45).',
      'P3: A ruler free of ego-greed recognizes subjects’ suffering as conventionally real and preventable through material and restorative care.',
    ],
    bridgeRule: 'Deconstruction of ego-ownership + preservation of conventional causality entails impartial social compassion.',
    conclusion: 'Emptiness logically motivates rather than undermines compassionate governance and bodhisattva generosity.',
    steelmanVersion:
      'Even if a king has not yet attained direct non-conceptual realization of emptiness, practicing Ratnāvalī’s public welfare (abhyudaya) weakens self-centeredness and ripens the mind for wisdom (niḥśreyasa).',
    classicObjection:
      'Conservative Brahmin or nihilistic critic: "If both king and beggar are empty of svabhāva, why bother building hospitals or reforming prisons?"',
    counterReply:
      'Ratnāvalī 1.60–65 & MMK 24: Because they are empty, poverty and pain are alterable! If poverty had svabhāva, no welfare policy could ever alleviate it.',
    seminarDebateMove:
      'Contrast Buddhist emptiness as anti-fatalism ("mutable because empty") with caste/karma essentialism.',
    teachingAnalogy:
      'Only because a wound is not made of permanent stone can medicine actually heal it.',
  },
  {
    id: 'arg-prasajya-barren-woman',
    title: 'External Prasajya Negation & Presupposition Failure',
    subfield: 'catuskoti-negation-logic',
    proponent: 'Candrakīrti (following Nāgārjuna)',
    sourceWork: 'Prasannapadā Ch. 1 & Ch. 25',
    premises: [
      'P1: In paryudāsa (implicative) negation, denying F(x) affirms ¬F(x) while preserving x’s existential presupposition (e.g., "this cloth is not white" implies it has another color).',
      'P2: When the subject term x ("an entity with svabhāva" / "the son of a barren woman") fails to refer, all four lemmas—F(x), ¬F(x), F(x)∧¬F(x), ¬(F(x)∨¬F(x))—carry a false existential presupposition if read internally.',
      'P3: Madhyamaka negations use prasajya-pratiṣedha (pure external cancellation: "It is not the case that x has F"), leaving zero ontological remainder.',
    ],
    bridgeRule: 'Distinguishing external illocutionary cancellation from internal predicate negation.',
    conclusion: 'Negating all four corners of the catuṣkoṭi violates neither non-contradiction nor excluded middle when applied to non-existent svabhāva.',
    steelmanVersion:
      'This reconstruction explains why Nāgārjuna freely uses reductio ad absurdum (which depends on classical inconsistency rejection) in MMK 7.30 and 8.7 while simultaneously negating all four tetralemma options of metaphysical predicates.',
    classicObjection:
      'Dialetheist critic (Priest/Garfield): "What about the statement ‘All things lack svabhāva’ itself? Doesn’t that express an ultimate truth that collapses into self-referential paradox at the limits of thought?"',
    counterReply:
      'Prasannapadā & Tsongkhapa: "All things lack svabhāva" is a conventional linguistic negation (prasajya) whose ultimate significance is the absence of essence—not an essence-bearing claim about an ineffable Reality-Object.',
    seminarDebateMove:
      'Write both formulas explicitly: internal ¬(P) vs. external prasajya rejection of the svabhāva-domain.',
    teachingAnalogy:
      'Refusing to answer "Did you stop stealing cars?" with yes or no—canceling the presupposition itself.',
  },
  {
    id: 'arg-bhaviveka-reverse-prasanga',
    title: 'Bhāviveka’s Reversal Objection Against Buddhapālita',
    subfield: 'aryadeva-prasangika-svatantrika',
    proponent: 'Bhāviveka',
    sourceWork: 'Prajñāpradīpa Ch. 1 (preserved in Prasannapadā Ch. 1)',
    premises: [
      'P1: Buddhapālita argues against self-production solely by stating an unwanted consequence ("arising would be redundant and infinite") without specifying a formal reason (hetu) and example (dṛṣṭānta).',
      'P2: Any pure prasaṅga lacking a stated reason/example invites mechanical reversal (prasaṅga-viparyaya): "Because things are NOT already existent, arising IS fruitful and finite—hence things arise from other!"',
      'P3: A Mādhyamika who avoids autonomous Dignāgan syllogisms fails to establish the Madhyamaka thesis and appears logically incompetent.',
    ],
    bridgeRule: 'Dignāgan debate norms require positive inferential structure (trairūpya) to block prasaṅga reversal.',
    conclusion: 'Madhyamaka must deploy svatantra-anumāna qualified by "ultimately" (paramārthataḥ).',
    steelmanVersion:
      'Bhāviveka is not abandoning emptiness; he is trying to prevent a dialectical stalemate where Sāṃkhya vs. Abhidharma bounce ungrounded reductios off each other.',
    classicObjection:
      'Candrakīrti (Prasannapadā Ch. 1): "Wait—does a Mādhyamika WANT to flip a reductio of self-production into proving other-production? No! The opponent who holds svabhāva must already accept the reversal’s consequences—and a Mādhyamika has no svabhāva thesis to prove!"',
    counterReply:
      'Svātantrika reply (Avalokitavrata / Jñānagarbha): Even without ultimate svabhāva, debaters share a conventional appearance-subject (dharmin) sufficiently stable to carry valid formal inference.',
    seminarDebateMove:
      'Ask students: "Who actually sounds more reasonable in a public Indian royal debate hall—Bhāviveka or Candrakīrti?" before testing Bhāviveka’s shared-subject premise.',
    teachingAnalogy:
      'A lawyer insisting you cannot win a case merely by mocking the plaintiff’s brief—you must file an affirmative motion with admissible evidence.',
  },
  {
    id: 'arg-candrakirti-asrayasiddha',
    title: 'Candrakīrti’s Āśrayāsiddha Razor Against Bhāviveka',
    subfield: 'aryadeva-prasangika-svatantrika',
    proponent: 'Candrakīrti',
    sourceWork: 'Prasannapadā Ch. 1',
    premises: [
      'P1: Under Dignāga’s trairūpya logic, the subject (pakṣa/dharmin) and reason (hetu) of a valid autonomous syllogism must be commonly established (ubhayasiddha) for both proponent and opponent.',
      'P2: In Bhāviveka’s syllogism ("Ultimately, internal sense-bases do not arise from themselves, because they exist, like consciousness"), the subject "internal sense-bases" must be taken either with svabhāva or as empty.',
      'P3: If taken with svabhāva, the Mādhyamika rejects the subject (svāśrayāsiddha); if taken as empty of svabhāva, the realist opponent rejects the subject (parāśrayāsiddha).',
    ],
    bridgeRule: 'Violation of Dignāga’s ubhayasiddha requirement invalidates any svatantra-anumāna across ontological divides.',
    conclusion: 'Bhāviveka’s autonomous syllogism fails by the very Dignāgan logical rules he insists upon.',
    steelmanVersion:
      'Even if Bhāviveka pleads that both parties agree on a "generic unanalyzed eye" (sāmānya-dharmin), Candrakīrti shows that an unanalyzed eye belongs to ordinary convention (lokaprasiddha), not Dignāga’s svalakṣaṇa-defined epistemic apparatus.',
    classicObjection:
      'Later Svātantrika (Śāntarakṣita / Jñānagarbha): "A bare phenomenal appearance (snang ba tsam) prior to philosophical imputation IS shared by both parties!"',
    counterReply:
      'Candrakīrti & Tsongkhapa: An unanalyzed appearance is not an intrinsically characterized dharmin; treating it as an independent substratum for Dignāgan logic quietly reifies conventional appearances.',
    seminarDebateMove:
      'Show that Candrakīrti beats Bhāviveka at Bhāviveka’s OWN Dignāgan game without needing to endorse Dignāga.',
    teachingAnalogy:
      'Two scientists cannot share a "neutral sample" if one defines the sample as an indivisible atom and the other defines it as a mirage.',
  },
  {
    id: 'arg-candrakirti-sevenfold-chariot',
    title: 'The Sevenfold Chariot Analysis of Selflessness (MA 6.150–165)',
    subfield: 'candrakirti-prasannapada-avatara',
    proponent: 'Candrakīrti',
    sourceWork: 'Madhyamakāvatāra 6.150–165',
    premises: [
      'P1: If a chariot (or self) existed intrinsically, it would have to be findable under analysis in one of seven exhaustive relations to its parts (aggregates): (1) identical to parts, (2) different from parts, (3) possessor of parts, (4) locus of parts, (5) located in parts, (6) mere collection of parts, or (7) spatial shape/arrangement of parts.',
      'P2: (1) fails because many parts ≠ one chariot; (2) fails because no chariot appears apart from wheels/axle; (3–5) presuppose genuine difference between whole and parts (already refuted in 2); (6) fails because a pile of disassembled parts is not a chariot; (7) fails because shape belongs only to physical parts (and fails altogether for formless mental aggregates of a self).',
      'P3: Yet in ordinary unanalyzed convention, chariots carry passengers and persons perform karma.',
    ],
    bridgeRule: 'Exhaustive sevenfold elimination of intrinsic existence + preservation of unanalyzed dependent designation.',
    conclusion: 'Self and chariot do not exist intrinsically in any of the seven ways, yet exist conventionally as upādāya prajñapti.',
    steelmanVersion:
      'Adding (6) mere collection and (7) configuration closes the loopholes used by Buddhist reductionists (who said "self = aggregate bundle") and Naiyāyika-like holists (who said "chariot = arranged form").',
    classicObjection:
      'Abhidharma / Sautrāntika reductionist: "Okay, the chariot is just a useful label for a functional arrangement of parts—why doesn’t that leave the ultimate parts (dharmas/atoms) intact?"',
    counterReply:
      'Candrakīrti (MA 6.160–165): Because the exact same sevenfold analysis applies to each wheel, spoke, and indivisible atom—there is no bottom floor of intrinsic parts!',
    seminarDebateMove:
      'Run the seven steps live on a smartphone or laptop in class, then ask why we still call it a laptop.',
    teachingAnalogy:
      'Disassemble a bicycle on the floor: every screw is there (6), or arrange them into a triangle (7)—you never find a "bicycle-essence," yet you can ride it to campus.',
  },
  {
    id: 'arg-santideva-paratma-samata',
    title: 'Deductive Ethics of Ownerless Suffering (BCA 8.90–103)',
    subfield: 'santideva-ethical-madhyamaka',
    proponent: 'Śāntideva',
    sourceWork: 'Bodhicaryāvatāra 8.90–103',
    premises: [
      'P1: All beings are equal in wanting happiness and wishing to avoid suffering (8.95–96).',
      'P2: The "self" (I) is a mere conceptual continuum; my future self (e.g., tomorrow or in old age) is strictly speaking another moment-bundle than my present self (8.97–98).',
      'P3: Nevertheless, we prevent our future self’s pain (and our hand aids our foot, 8.99) because pain hurts regardless of which part of the continuum feels it.',
      'P4: Ultimately, suffering has no intrinsic owner (duḥkhasya svāmī nāsti, 8.102).',
    ],
    bridgeRule: 'Parity of reason: if aggregate-difference does not justify neglecting future-self pain, it cannot justify neglecting other-person pain.',
    conclusion: 'All suffering anywhere ought to be alleviated simply because it is suffering, without ego-boundary partiality.',
    steelmanVersion:
      'Śāntideva anticipates Derek Parfit’s Reductionism: weakening personal identity across time does not make morality impossible—it removes the irrational metaphysical fence that restricts care to one biography.',
    classicObjection:
      'Egoist (BCA 8.99): "Wait—when my foot hurts, I feel it; when my neighbor’s foot hurts, I don’t feel it! That asymmetry justifies caring more for myself!"',
    counterReply:
      'Śāntideva (BCA 8.100–101): You do not presently feel your future old-age pain either, yet you save medicine for it now! The feeling of "ownership" is merely mental habituation (abhyāsa), which can be re-trained toward all beings.',
    seminarDebateMove:
      'Pinpoint 8.97–101 as the cleanest cross-cultural bridge between Buddhist metaphysics and analytic moral philosophy.',
    teachingAnalogy:
      'If a fire breaks out in a building, you put out the fire because it burns—not only when it reaches "your" favorite armchair.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'proto-mmk-four-corner-diagnostic',
    title: 'Four-Corner Causation & Svabhāva Diagnostic Protocol',
    subfield: 'svabhava-critique-mmk',
    purpose: 'Test any metaphysical entity, causal claim, or dharma-theory against Nāgārjuna’s MMK 1 & 15 criteria to expose hidden svabhāva commitments.',
    steps: [
      {
        phase: '1. Isolate the Putative Essence',
        operation: 'Identify what the claim asserts as intrinsically real (e.g., soul, creator, irreducible dharma, consciousness, physical particle).',
        edgeCaseFailure: 'Confusing conventional utility ("we use money") with intrinsic essence ("money has inherent value apart from society").',
      },
      {
        phase: '2. Run the MMK 15.2 Independence Test',
        operation: 'Ask whether the entity is unfabricated (akṛtrima) and non-dependent (nirapekṣa). If it relies on parts, causes, or concepts, svabhāva fails immediately.',
        edgeCaseFailure: 'Claiming something is "dependently arisen svabhāva" (an Abhidharma contradiction in terms).',
      },
      {
        phase: '3. Apply the MMK 1.1 Production Tetralemma',
        operation: 'Ask whether it arises from itself (redundant), from an intrinsically separate other (arbitrary), both (double flaw), or causelessly (chaos).',
        edgeCaseFailure: 'Misreading "not from other" as denying ordinary causal conditions (pratyaya) conventionally.',
      },
      {
        phase: '4. Re-Ground as Upādāya Prajñapti',
        operation: 'Restore the phenomenon strictly as dependently designated convention (MMK 24.18) capable of causal function precisely because it is empty.',
        edgeCaseFailure: 'Dropping into nihilism ("so nothing causes anything") instead of conventional interdependence.',
      },
    ],
    workedCase: {
      scenario: 'A student asserts: "Quantum fields are the ultimate intrinsic svabhāva of the universe; everything else is empty, but the quantum field is independently real."',
      diagnosis: 'Apply Step 2: Do quantum fields depend on spatial/temporal parameters, boundary conditions, mathematical formalisms, and measurement interactions? Yes—hence kṛtaka and mutually dependent. Apply Step 3: Can an unchanging self-sufficient field generate changing particles without depending on relational perturbations? No (MMK 15.8). Step 4: Quantum fields remain powerful conventional models (tathyasaṃvṛti) without ultimate svabhāva.',
    },
    applyInDebateOrTeaching:
      'Works on any contemporary physicalist, panpsychist, or Advaitic essence claim in under three minutes.',
  },
  {
    id: 'proto-two-truths-sorting',
    title: 'Two Truths Sorting & Anti-Relativism Protocol',
    subfield: 'two-truths-ethics',
    purpose: 'Prevent level-confusion between ultimate analysis (paramārtha) and empirical/ethical convention (tathyasaṃvṛti vs. mithyāsaṃvṛti).',
    steps: [
      {
        phase: '1. Identify the Analytical Context',
        operation: 'Determine whether the claim is made under ultimate ontological search ("Does a self exist intrinsically?") or conventional empirical discourse ("Did Maya promise to repay the loan?").',
        edgeCaseFailure: 'Mixing contexts: using ultimate emptiness to excuse breaking a conventional promise.',
      },
      {
        phase: '2. Apply the Tathya vs. Mithyā Filter',
        operation: 'Inside saṃvṛti, test whether the perception/claim tracks undamaged faculties and shared worldly criteria (tathya) or delusion/error (mithyā).',
        edgeCaseFailure: 'Claiming "since both mirage water and bottled water are empty ultimately, both quench thirst equally."',
      },
      {
        phase: '3. Check for Reification of Paramārtha',
        operation: 'Verify that ultimate truth is treated strictly as the emptiness of conventions (prasajya), never as a second mystical realm sitting behind appearances.',
        edgeCaseFailure: 'Two-world Platonism ("saṃvṛti is fake shadows; paramārtha is a luminous cosmic substance").',
      },
    ],
    workedCase: {
      scenario: 'A debate opponent says: "If Madhyamaka says the self is empty, then murder has no victim and criminal justice is meaningless."',
      diagnosis: 'Step 1 separates ultimate search (no intrinsic Ātman) from conventional reality (a suffering person exists as upādāya prajñapti). Step 2 confirms pain and harm are tathyasaṃvṛti, not hallucinations. Step 3 invokes Ratnāvalī Ch. 4: emptiness demands compassionate, non-cruel prevention of real conventional harm.',
    },
    applyInDebateOrTeaching:
      'Keep a two-column board ("Ultimate Search" vs. "Conventional Efficacy") and force every objection to declare which column it sits in.',
  },
  {
    id: 'proto-prasajya-negation-check',
    title: 'Prasajya vs. Paryudāsa Negation Audit',
    subfield: 'catuskoti-negation-logic',
    purpose: 'Diagnose whether a negative Madhyamaka statement leaves an unintended positive essence (paryudāsa) or performs pure cancellation (prasajya).',
    steps: [
      {
        phase: '1. Inspect the Scope of "Not"',
        operation: 'Determine whether "not" negates a property while affirming an alternative property of the same subject (paryudāsa), or cancels the entire proposition/presupposition (prasajya).',
        edgeCaseFailure: 'Reading "not existent" as affirming a spooky realm called "Pure Non-Existence."',
      },
      {
        phase: '2. Test All Four Tetralemma Corners',
        operation: 'Confirm that rejecting P does not compel ¬P, and rejecting both does not establish an ineffable Fourth State ("neither P nor ¬P" as a positive mystical entity).',
        edgeCaseFailure: 'Treating the 4th koṭi ("neither existent nor non-existent") as a secret positive description of Ultimate Reality.',
      },
      {
        phase: '3. Apply Śūnyatāśūnyatā Self-Check',
        operation: 'Ensure the negation itself ("things are empty") is treated as a dependently arisen antidote (MMK 13.8) rather than a new intrinsic truth.',
        edgeCaseFailure: 'Making "Emptiness" the single unconditioned Absolute.',
      },
    ],
    workedCase: {
      scenario: 'A reader interprets MMK 25.17 ("The Buddha after death is neither existent, non-existent, both, nor neither") as teaching a transcendent mystical state called "The Neither-Nor."',
      diagnosis: 'Step 1 exposes an illegal slide into paryudāsa on the 4th lemma. Step 2 applies prasajya negation to all four: the predicate-frame of intrinsic post-mortem existence is canceled altogether—just as asking the marital status of a square circle fails across all four corners.',
    },
    applyInDebateOrTeaching:
      'The quickest cure for "Madhyamaka teaches a mystical fourth state beyond logic."',
  },
  {
    id: 'proto-prasangika-svatantrika-arbiter',
    title: 'Prāsaṅgika–Svātantrika Debate Arbitration Protocol',
    subfield: 'aryadeva-prasangika-svatantrika',
    purpose: 'Adjudicate whether an argument operates as an opponent-driven prasaṅga or a Dignāgan svatantra-anumāna, and spot āśrayāsiddha vulnerabilities.',
    steps: [
      {
        phase: '1. Check Ontological Commitment on the Subject (Dharmin)',
        operation: 'Ask whether the proponent requires the opponent and themselves to agree on the ontological mode of the subject prior to the inference.',
        edgeCaseFailure: 'Assuming a realist and a Prāsaṅgika mean the same thing by "this sprout" under ultimate scrutiny.',
      },
      {
        phase: '2. Test for Dignāgan Trairūpya vs. Paraprasiddha',
        operation: 'If the argument uses trairūpya with "ultimately" (paramārthataḥ), flag it as Svātantrika and test for āśrayāsiddha; if it derives contradiction strictly from the opponent’s own rules, classify as Prāsaṅgika.',
        edgeCaseFailure: 'Assuming Prāsaṅgikas reject all logic and never use syllogisms even conventionally or for opponents (paraprasiddha-anumāna).',
      },
      {
        phase: '3. Assess Conventional Svalakṣaṇa Residue',
        operation: 'Examine whether the argument leaves conventional phenomena with minimal intrinsic defining traits (Svātantrika) or treats them as purely imputed by convention (Prāsaṅgika).',
        edgeCaseFailure: 'Caricaturing Bhāviveka as believing in *ultimate* svabhāva.',
      },
    ],
    workedCase: {
      scenario: 'A speaker says: "All conditioned things are empty because they dependently arise, like a reflection—and both you (Buddhist realist) and I agree reflections exist conventionally."',
      diagnosis: 'Step 1 & 2 identify this as Svātantrika-style shared-subject reasoning. Under Candrakīrti’s Prasannapadā Ch. 1 test, ask: "What does ‘exist’ in the reason mean? If intrinsically existent, the Mādhyamika rejects the reason; if empty, the realist rejects it unless persuaded via prior prasaṅga."',
    },
    applyInDebateOrTeaching:
      'Turns an abstract Tibetan label war into a razor-sharp logical diagnostic.',
  },
  {
    id: 'proto-chariot-svasamvedana-audit',
    title: 'Chariot & Reflexive-Awareness Deconstruction Protocol',
    subfield: 'candrakirti-prasannapada-avatara',
    purpose: 'Execute Candrakīrti’s Sevenfold Chariot search and Śāntideva’s anti-svasaṃvedana test against subtle theories of mind and personal identity.',
    steps: [
      {
        phase: '1. Run the Sevenfold Search on the Self/Object',
        operation: 'Test identity, difference, possession, locus, location, collection, and shape against the putative whole (self, mind, chariot, nation).',
        edgeCaseFailure: 'Stopping at Nāgārjuna’s fivefold list and letting "functional shape/structure" sneak back in as an essence.',
      },
      {
        phase: '2. Test First-Person Awareness for Svasaṃvedana Reification',
        operation: 'If a proponent claims consciousness self-certifies reflexively (like a lamp), apply VV 34–39 (darkness/lamp) and BCA 9.18–24 (sword & rat-bite memory).',
        edgeCaseFailure: 'Confusing ordinary conventional self-reflection ("I notice I am angry") with instantaneous non-relational metaphysical svasaṃvedana.',
      },
      {
        phase: '3. Channel Dissolution into BCA 8 Ethics',
        operation: 'Once "owner of suffering" collapses under Step 1 & 2, apply BCA 8.102–103: treat all pain symmetrically across streams.',
        edgeCaseFailure: 'Ending in detached intellectual skepticism without compassion.',
      },
    ],
    workedCase: {
      scenario: 'A philosopher of mind claims: "Even if the physical brain is an empty aggregate, phenomenal consciousness knows itself immediately by svasaṃvedana, proving an irreducible subjective core."',
      diagnosis: 'Step 1 checks if "awareness" is identical to its fleeting moments or a separate possessor. Step 2 deploys Candrakīrti (MA 6.72–78) and Śāntideva (BCA 9.24): retrospective memory of experience arises relationally via remembered object-context, not from a self-splitting luminous monad. Step 3 links ownerless experience to ethical impartiality.',
    },
    applyInDebateOrTeaching:
      'Ideal for bridging Madhyamaka directly into contemporary analytic philosophy of mind and self-consciousness.',
  },
];

export const addedWisdom: string[] = [
  'Nāgārjuna does not destroy causation with emptiness; he shows that only empty things can ever cause or change.',
  'Svabhāva is a self-canceling concept in a causal universe: "fabricated intrinsic essence" is as incoherent as "a dry ocean."',
  'In Vigrahavyāvartanī, an empty word refutes illusion just as an echo warns a hiker—efficacy belongs to relations, not essences.',
  'Nāgārjuna’s "I have no thesis" (pratijñā) is a refusal to stake an intrinsic ground, not a refusal to argue brilliantly.',
  'Mutual dependence (parasparāpekṣā) is the Madhyamaka scalpel: whenever knower and known lean on each other like father and son, foundationalism collapses.',
  'Saṃvṛti is not mere error; it is the indispensable conventional raft without which ultimate truth can never be communicated.',
  'Distinguishing tathyasaṃvṛti from mithyāsaṃvṛti preserves empirical sanity and moral responsibility without surrendering a millimeter of emptiness.',
  'Ratnāvalī proves Madhyamaka was never quietist: realizing emptiness translates directly into hospitals, debt relief, and rehabilitative justice.',
  'Prasajya negation is the guardrail of the Middle Way: it sweeps the table clean without hiding a secret fifth dogma under the cloth.',
  'Emptiness is medicine, not a trophy; clinging to śūnyatā as a metaphysical view (dṛṣṭi) is the one illness Buddhas call incurable (MMK 13.8).',
  'Buddhapālita fights with judo (prasaṅga); Bhāviveka fights with formal court pleadings (svatantra-anumāna); Candrakīrti shows the court rules themselves presuppose essences.',
  'Lokaprasiddha respects the cowherd’s bucket of water far more than the metaphysician’s "indivisible atom"—provided the cowherd stops theorizing.',
  'Candrakīrti’s Sevenfold Chariot analysis proves that you can ride a conventional chariot across India without ever finding an ultimate chariot inside its bolts.',
  'In Madhyamakāvatāra 6, mind and matter share identical ontological fate: both empty ultimately, both workable conventionally.',
  'Śāntideva turns metaphysics into ethics in three words: duḥkhasya svāmī nāsti—"suffering has no owner."',
  'The winter rat-bite in Bodhicaryāvatāra 9.24 shows that memory of experience requires relational continuity, not a consciousness-spotlight shining on itself.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-mmk-svabhava-causation',
    topic: 'Why Emptiness Enables Rather Than Destroys Causation (MMK 24.18–19)',
    subfield: 'svabhava-critique-mmk',
    noviceExplanation:
      'People hear "things are empty" and think Nāgārjuna means "nothing exists, seeds don’t grow into trees." Actually, Nāgārjuna says the exact opposite: if a seed had a rigid, self-contained essence (svabhāva), it could never crack open, absorb water, or become a sprout. Things change precisely because they are empty of fixed essence and depend on everything around them.',
    expertDefense:
      'Combining MMK 15.2 (svabhāva as akṛtrima and nirapekṣa) with MMK 24.14–20, Nāgārjuna demonstrates that Abhidharma dharma-realism (assigning svabhāva to conditioned moments) collapses internally: any conditioned item is fabricated (kṛtaka) and relational, whereas an unfabricated non-dependent item would be frozen out of causal efficacy (MMK 15.8). Thus śūnyatā and pratītyasamutpāda are co-extensive (MMK 24.18).',
    socraticSequence: [
      'If an acorn possessed an unchangeable, completely independent "acorn-essence," could soil and rain ever alter it into an oak?',
      'Wait—if soil and rain DO change it, was that essence ever independent (nirapekṣa) and unfabricated (akṛtrima)?',
      'Then when Nāgārjuna says the acorn is "empty," what exactly is it empty of—its oak-making life, or an imaginary frozen self-sufficiency?',
    ],
    memorableAnalogy:
      'A clay bowl can hold soup only because it is "empty" of solid clay inside and malleable rather than frozen diamond.',
    commonAudienceTrap:
      'Thinking "empty" means "blank vacuum" instead of "empty of independent self-existence (svabhāva)."',
  },
  {
    id: 'ts-vigraha-no-thesis',
    topic: 'Defeating the Self-Refutation Charge & "I Have No Thesis" (VV 22–51)',
    subfield: 'vigrahavyavartani-epistemology',
    noviceExplanation:
      'Critics told Nāgārjuna: "If everything is empty, your own sentence ‘everything is empty’ must be empty too—so it can’t refute us!" Nāgārjuna smiled and replied: "Yes, my words are empty too! Just as a conjured illusion or an echo can still warn you off a cliff, empty words arising from breath and grammar can still expose your illusions—and I’m not claiming a metaphysical dogma of my own."',
    expertDefense:
      'In VV 22–29, Nāgārjuna decouples conventional causal-linguistic efficacy (vyavahāra) from essentialist ontology (svabhāva). His disclaimer nāsti ca mama pratijñā rejects any svabhāva-positing philosophical thesis that would violate MMK’s prasajya discipline. He then pivots offensively (VV 31–51) to show that the realist’s demand for intrinsic pramāṇas collapses into anavasthā, broken self-illumination (lamp), or circular co-dependence (father and son).',
    socraticSequence: [
      'Suppose a critic says "Your statement can’t work unless it has intrinsic essence"—must a mirror be made of flesh to reveal smudges on your face?',
      'If you insist every statement needs an independent epistemic guarantee (pramāṇa), what guarantees that pramāṇa?',
      'If pramāṇas and known objects depend on each other like "father" and "son," which one stands alone as the absolute foundation?',
    ],
    memorableAnalogy:
      'A dream-alarm clock still wakes the sleeper; an empty sentence still dissolves an essentialist confusion.',
    commonAudienceTrap:
      'Reading VV 29 ("I have no thesis") as anti-intellectual quietism ("Nāgārjuna refused to make arguments") rather than refusal to posit an intrinsic ontology.',
  },
  {
    id: 'ts-two-truths-ratnavali',
    topic: 'Two Truths Without Two Worlds & Ratnāvalī Ethics',
    subfield: 'two-truths-ethics',
    noviceExplanation:
      'The Two Truths do not mean there is a fake downstairs world ("convention") and a secret upstairs heaven ("ultimate"). There is just one world seen in two ways: practically in daily life (water quenches thirst, kindness heals suffering) and analytically under ultimate scrutiny (none of those things has an isolated permanent core). That is why Nāgārjuna wrote practical advice to a king on building hospitals and reforming prisons!',
    expertDefense:
      'In MMK 24.8–10 and Candrakīrti’s Prasannapadā 24.8, paramārtha is the non-dual emptiness of saṃvṛti itself—not an ontologically separate substratum. Within saṃvṛti, MA 6.24–26 safeguards empirical and moral discrimination via tathyasaṃvṛti vs. mithyāsaṃvṛti. Consequently, Ratnāvalī 1.4 and Ch. 4 anchor social welfare, equitable taxation, and rehabilitative justice directly in emptiness and non-appropriation.',
    socraticSequence: [
      'If both a mirage and a bottle of spring water lack intrinsic svabhāva, does Madhyamaka say drinking a mirage will hydrate you?',
      'Once we distinguish reliable convention (tathyasaṃvṛti) from illusion (mithyāsaṃvṛti), why does realizing emptiness make a king MORE attentive to prisoners and the sick?',
      'Why does Nāgārjuna say in MMK 24.10 that you cannot even teach ultimate truth without relying on ordinary worldly convention?',
    ],
    memorableAnalogy:
      'Two prescriptions on one pair of eyes: street-navigation truth keeps you from stepping into traffic; ultimate truth keeps you from mistaking the street for an eternal monument.',
    commonAudienceTrap:
      'Treating saṃvṛti and paramārtha as two separate ontological realms (Platonism) or concluding ethics is merely "illusory."',
  },
  {
    id: 'ts-catuskoti-prasajya',
    topic: 'Demystifying the Catuṣkoṭi & Prasajya Negation',
    subfield: 'catuskoti-negation-logic',
    noviceExplanation:
      'When Nāgārjuna says a thing is "not existent, not non-existent, not both, and not neither," he isn’t trying to break your brain with mystical nonsense. Imagine someone asks: "Is the King of France wearing a red hat, not wearing a red hat, both, or neither?" You reject all four—not because logic broke, but because there IS no King of France! Madhyamaka clears away all four corners using "non-implicative negation" (prasajya) so emptiness doesn’t become a new dogma.',
    expertDefense:
      'Distinguishing prasajya-pratiṣedha (external illocutionary cancellation) from paryudāsa-pratiṣedha (predicate negation preserving existential presupposition) resolves the apparent violation of classical bivalence in negative catuṣkoṭis (MMK 1.1, 22.11, 25.17), while preserving Nāgārjuna’s own use of reductio and non-contradiction (MMK 8.7). Meanwhile, positive tetralemmas like MMK 18.8 are explained by Candrakīrti as graded pedagogical upāya, and MMK 13.8 guards against turning śūnyatā into a fifth dṛṣṭi.',
    socraticSequence: [
      'If I say "That stone is not white," what do you assume about the stone? Now compare: "The square circle is not white"—does that imply it is black?',
      'If someone rejects all four options for an unborn Buddha-essence, are they defending a secret fifth mystery state?',
      'Why does Nāgārjuna call clinging to emptiness an "incurable illness" in MMK 13.8?',
    ],
    memorableAnalogy:
      'A fire-extinguisher foam that puts out the blaze and evaporates—if the foam stayed behind like concrete, it would become the next fire hazard.',
    commonAudienceTrap:
      'Assuming the fourth lemma ("neither P nor ¬P") or emptiness itself names a transcendent mystical Absolute.',
  },
  {
    id: 'ts-prasangika-svatantrika',
    topic: 'Why Candrakīrti Rejected Bhāviveka’s Syllogisms',
    subfield: 'aryadeva-prasangika-svatantrika',
    noviceExplanation:
      'Buddhapālita argued purely by showing opponents their own contradictions ("your theory defeats itself"). Bhāviveka worried this looked sloppy in formal Indian debate halls, so he rewrote Madhyamaka into neat Dignāgan syllogisms qualified by "ultimately." A century later, Candrakīrti pointed out the catch: under Dignāga’s rules, both debaters must agree on what the subject of the sentence is—and a realist and a Mādhyamika fundamentally disagree on whether objects have intrinsic nature!',
    expertDefense:
      'In Prasannapadā Ch. 1, Bhāviveka accuses Buddhapālita of lacking hetu/dṛṣṭānta and inviting prasaṅga-viparyaya. Candrakīrti counters that a Mādhyamika cannot adopt svatantra-anumāna because Dignāga’s trairūpya requires an ubhayasiddha dharmin: if the subject is taken with svabhāva, the Mādhyamika commits svāśrayāsiddha; if empty, the opponent commits parāśrayāsiddha. Even Bhāviveka’s paramārthataḥ qualifier cannot salvage an intrinsically characterized common subject.',
    socraticSequence: [
      'Why did Bhāviveka feel compelled to translate Buddhapālita’s reductios into Dignāgan syllogisms?',
      'In a formal syllogism ("All X are Y"), what happens if Debater A defines X as an irreducible essence and Debater B defines X as empty of essence?',
      'Does Candrakīrti reject Bhāviveka’s conclusion (things are empty), or Bhāviveka’s shared-subject logical machinery?',
    ],
    memorableAnalogy:
      'Trying to play chess when one player thinks pawns are solid ivory sovereigns and the other thinks pawns are hollow placeholders—you can only test the other player’s moves inside their own rulebook (prasaṅga).',
    commonAudienceTrap:
      'Thinking Bhāviveka believed in ultimate svabhāva, or thinking Candrakīrti rejected ordinary valid reasoning.',
  },
  {
    id: 'ts-candrakirti-chariot-convention',
    topic: 'Candrakīrti’s Sevenfold Chariot & Unanalyzed Worldly Convention',
    subfield: 'candrakirti-prasannapada-avatara',
    noviceExplanation:
      'Take a car apart in your head: is the car identical to its wheels? No. Separate from its parts? No. Just a heap of disassembled parts? No. Just its outer silhouette? No. Under strict philosophical search, no independent "car-essence" exists anywhere—yet you can still drive it to the grocery store! Candrakīrti calls this "delightful when unanalyzed" (lokaprasiddha).',
    expertDefense:
      'In Madhyamakāvatāra 6.150–165, Candrakīrti expands Nāgārjuna’s fivefold search into the Sevenfold Chariot Analysis (saptākāravicāra) by adding mere collection (6) and shape/configuration (7), dismantling both Buddhist aggregate-reductionism and holism. Combined with MA 6.45–97’s critique of Yogācāra paratantra and Prasannapadā Ch. 1’s replacement of Dignāga’s two pramāṇas with four worldly pramāṇas, Candrakīrti establishes an uncompromising anti-foundationalist conventionalism.',
    socraticSequence: [
      'If a chariot is neither identical to its parts nor separate from them, why isn’t "the pile of parts in the garage" already a chariot?',
      'If "the arrangement/shape" makes it a chariot, does a formless mind or person have a physical spatial shape?',
      'Why does Candrakīrti say Dignāga’s theory of perception actually harms ordinary conventional truth?',
    ],
    memorableAnalogy:
      'A rainbow: search inside each raindrop and you find zero "rainbow-stuff," yet everyone in the park agrees where the rainbow is.',
    commonAudienceTrap:
      'Thinking Candrakīrti endorses every naive folk superstition under lokaprasiddha—he explicitly rejects philosophical posits like Ātman and Īśvara even conventionally.',
  },
  {
    id: 'ts-santideva-altruism-ratbite',
    topic: 'From Ownerless Pain (BCA 8) to Refuting Svasaṃvedana (BCA 9)',
    subfield: 'santideva-ethical-madhyamaka',
    noviceExplanation:
      'In Chapter 8, Śāntideva asks a brilliant question: "You save money for your 80-year-old self even though your 80-year-old body and mind are totally different from today’s—so why draw a wall between helping future-you and helping your neighbor?" Pain has no owner; it just hurts! And in Chapter 9, he shuts down the idea that awareness is a private self-illuminating bubble by telling the story of a winter rat-bite noticed only when spring thunder wakes the poison.',
    expertDefense:
      'Śāntideva’s Bodhicaryāvatāra unites Prāsaṅgika soteriology with deductive altruism: BCA 8.90–103 grounds parātma-samatā in temporal-aggregate reductionism and ownerless suffering (duḥkhasya svāmī nāsti), operationalized through parātma-parivartana (8.110–173). BCA 9.2 frames intellect (buddhi) as conventional, while 9.17–26 dismantles Yogācāra svasaṃvedana—showing in 9.24 that retrospective memory of seeing blue arises via relational association with the remembered object, not prior reflexive cognition.',
    socraticSequence: [
      'Why do you protect your own body ten years from now even though none of today’s cells or thoughts will remain intact?',
      'If "pain has no owner," what remains as the sole rational reason to stop pain—whose pain it is, or simply that it hurts?',
      'How does the winter rat-bite analogy defeat Dignāga’s claim that remembering "I saw blue" proves consciousness must have watched itself at t1?',
    ],
    memorableAnalogy:
      'Hand and foot belong to one suffering-avoiding field; meanwhile, waking up in spring to a swollen winter rat-bite proves you don’t need a live internal security camera to infer what happened.',
    commonAudienceTrap:
      'Treating BCA Ch. 8 as sentimental poetry disconnected from Ch. 9’s austere refutation of Yogācāra and Sāṃkhya.',
  },
];
