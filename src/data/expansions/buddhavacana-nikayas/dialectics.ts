import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mahapadesa-triangulation',
    title: 'From Oral Recitation to Pre-Sectarian Core: How Buddhavacana Authenticates Itself',
    subfield: 'buddhavacana-mahapadesa',
    arcSummary:
      'Traces how internal canonical rules (DN 16, AN 8.53, MN 99) and external comparative philology (Pāli Nikāyas vs. Chinese Āgamas) converge to isolate authentic early Buddhist teaching.',
    synthesisTakeaway:
      'Early Buddhism avoided dogmatic papal authority by building self-auditing criteria directly into its oral architecture.',
    linkedConceptIds: ['buddhavacana-mahapadesa', 'nikaya-agama-stratigraphy', 'atta-dipa-dhamma-dipa'],
    steps: [
      {
        stepNumber: 1,
        label: 'Open-Hand Public Teaching',
        thinkerOrText: 'DN 16 (Ācariyamuṭṭhi Refusal)',
        claim: 'The Buddha refuses any esoteric/exoteric split, leaving the complete teaching openly accessible without a "closed fist."',
        transitionWhy: 'Prevents secret lineage claims from overriding the public Dhamma.',
      },
      {
        stepNumber: 2,
        label: 'Four Mahāpadesas Filter',
        thinkerOrText: 'DN 16; AN 4.180',
        claim: 'Every purported statement—even invoking the Buddha or senior elders—is checked for concordance with extant Sutta and Vinaya.',
        transitionWhy: 'Replaces personal prestige with intersubjective textual verification.',
      },
      {
        stepNumber: 3,
        label: 'Soteriological Pragmatic Check',
        thinkerOrText: 'AN 8.53 (Gotamī Sutta)',
        claim: 'What conduces to dispassion, detachment, frugality, contentment, and energy—not passion, bondage, or accumulation—is recognized as Dhamma-Vinaya.',
        transitionWhy: 'Prevents mechanical legalism by grounding authenticity in liberation from greed, hatred, and delusion.',
      },
      {
        stepNumber: 4,
        label: 'Cross-Branch Triangulation',
        thinkerOrText: 'Pāli Nikāyas & Chinese Āgamas (T 1, T 26, T 99, T 125)',
        claim: 'Shared frameworks across independent Sri Lankan Pāli and mainland Indian/Central Asian Āgama branches confirm a pre-sectarian early stratum.',
        transitionWhy: 'Provides modern historical-critical validation mirroring the ancient Mahāpadesas.',
      },
    ],
  },
  {
    id: 'chain-tilakkhana-nibbana-firewall',
    title: 'How the Three Marks Protect Nibbāna from Eternalism and Nihilism',
    subfield: 'three-marks',
    arcSummary:
      'Demonstrates the conceptual logic connecting AN 3.47 (three conditioned marks), AN 3.136 (saṅkhārā vs. dhammā asymmetry), and Ud 8.3 (the unconditioned).',
    synthesisTakeaway:
      'Keeping anicca/dukkha scoped to saṅkhārā while scoping anattā to all dhammā creates a razor-thin firewall against both Vedāntic absolutism and materialist nihilism.',
    linkedConceptIds: ['tilakkhana-asymmetry', 'anicca-moment-flux', 'nirodha-asankhata', 'sat-cit-ananda-contrast'],
    steps: [
      {
        stepNumber: 1,
        label: 'Three Marks of Conditioned Things',
        thinkerOrText: 'AN 3.47 (Saṅkhata Sutta)',
        claim: 'Every conditioned formation (*saṅkhāra*) exhibits arising, alteration while standing, and passing away.',
        transitionWhy: 'Establishes universal instability inside the conditioned domain.',
      },
      {
        stepNumber: 2,
        label: 'Conditioned → Dukkha',
        thinkerOrText: 'AN 3.136; Dhp 277–278',
        claim: 'Because all *saṅkhārā* are impermanent and non-autonomous, all *saṅkhārā* are inherently unsatisfactory (*dukkha*).',
        transitionWhy: 'Shows why no conditioned experience—not even sublime *jhāna*—can serve as final refuge.',
      },
      {
        stepNumber: 3,
        label: 'Scope Expansion to All Dhammas',
        thinkerOrText: 'AN 3.136; Dhp 279',
        claim: 'The third seal expands deliberately from *sabbe saṅkhārā* to *sabbe dhammā anattā*—including unconditioned *nibbāna*.',
        transitionWhy: 'Blocks reifying nibbāna into an eternal cosmic Self (*ātman*).',
      },
      {
        stepNumber: 4,
        label: 'The Unconditioned Refuge',
        thinkerOrText: 'Ud 8.1–3; SN 43',
        claim: 'Since conditioned suffering admits an escape, there is the unborn, unconditioned *asaṅkhata*—neither subject to *anicca* nor owned by an *attā*.',
        transitionWhy: 'Secures positive soteriological liberation without breaching universal *anattā*.',
      },
    ],
  },
  {
    id: 'chain-madhupindika-to-bahiya',
    title: 'Escalation and Reversal of Perceptual Papañca (MN 18 ↔ Ud 1.10)',
    subfield: 'ayatanas-dhatus',
    arcSummary:
      'Pairs Mahākaccāna’s perceptual cascade in MN 18 with Bāhiya’s bare cognition instruction in Ud 1.10 and SN 35.95 to reveal exact cognitive mechanics.',
    synthesisTakeaway:
      'Bondage builds upward from sense contact into narrative self-obsession; liberation slices that cascade right before craving and conceit seize the wheel.',
    linkedConceptIds: ['madhupindika-papanca', 'bahiya-bare-cognition', 'sallatha-two-arrows'],
    steps: [
      {
        stepNumber: 1,
        label: 'Triadic Sense Contact',
        thinkerOrText: 'MN 18 (Madhupiṇḍika Sutta)',
        claim: 'Sense organ + sense object + resultant consciousness meet to generate *phassa* (contact).',
        transitionWhy: 'Contact is neutral and relational, not yet an egoic narrative.',
      },
      {
        stepNumber: 2,
        label: 'Affective & Discriminative Registration',
        thinkerOrText: 'MN 18; SN 36.6',
        claim: 'Contact conditions feeling (*vedanā*), which conditions recognition (*saññā*), leading into deliberate thought (*vitakka*).',
        transitionWhy: 'At the hinge of *vedanā/saññā*, mindfulness can observe bare phenomena cleanly.',
      },
      {
        stepNumber: 3,
        label: 'Proliferative Hijack',
        thinkerOrText: 'MN 18; Snp 4.14',
        claim: 'Driven by latent tendencies and the "I am" conceit, *vitakka* erupts into *papañca-saññā-saṅkhā*, assaulting the person across past, present, and future.',
        transitionWhy: 'Exposes the exact point where bare perception hardens into existential suffering.',
      },
      {
        stepNumber: 4,
        label: 'Bāhiya’s Interception',
        thinkerOrText: 'Ud 1.10; SN 35.95',
        claim: 'Stopping at "in the seen, just the seen" severs proliferation, leaving no reified subject ("you") "therein" (*na tattha*) and ending *dukkha*.',
        transitionWhy: 'Demonstrates practical cognitive liberation right at the six sense doors.',
      },
    ],
  },
  {
    id: 'chain-paticca-bondage-to-spiral',
    title: 'From Cyclic Bondage (SN 12.1) to Transcendental Spiral (SN 12.23)',
    subfield: 'dependent-co-arising',
    arcSummary:
      'Unifies the twelvefold saṃsāric loop (SN 12.1), its reverse cessation (paṭiloma), and its positive liberative extension (SN 12.23 Upanisā Sutta).',
    synthesisTakeaway:
      'Conditionality is the same universal grammar in bondage and freedom; only the fuel changes from ignorance to wisdom.',
    linkedConceptIds: ['paticcasamuppada-nidanas', 'anuloma-patiloma-symmetry', 'upanisa-spiral-conditioning'],
    steps: [
      {
        stepNumber: 1,
        label: 'Saṃsāric Origination (Anuloma)',
        thinkerOrText: 'SN 12.1–2',
        claim: 'Ignorance (*avijjā*) conditions volitions, consciousness, name-and-form, six sense spheres, contact, feeling, craving, clinging, becoming, birth, and *dukkha*.',
        transitionWhy: 'Diagnostically accounts for recurring suffering without a creator deity or fate.',
      },
      {
        stepNumber: 2,
        label: 'Critical Pivot at Dukkha',
        thinkerOrText: 'SN 12.23 (Upanisā Sutta)',
        claim: 'Instead of looping blindly back into despair and craving, honest confrontation with *dukkha* serves as supporting condition (*upanisā*) for *saddhā* (trust/confidence).',
        transitionWhy: 'Suffering itself becomes the existential catalyst for inquiry.',
      },
      {
        stepNumber: 3,
        label: 'Affective & Samādhi Cascade',
        thinkerOrText: 'SN 12.23',
        claim: 'Confidence nurtures gladness → rapture → tranquility → bliss → meditative concentration (*samādhi*).',
        transitionWhy: 'Steadies the mind so insight can penetrate deeply without agitation.',
      },
      {
        stepNumber: 4,
        label: 'Liberating Insight & Extinction of Āsavas',
        thinkerOrText: 'SN 12.23; SN 12.1 (Paṭiloma)',
        claim: 'Concentration yields knowledge of things as they are → disenchantment → dispassion → liberation → destruction of taints, completing *paṭiloma* cessation.',
        transitionWhy: 'Severs *avijjā* at the root, collapsing the entire *saṃsāric* chain.',
      },
    ],
  },
  {
    id: 'chain-khandha-to-asmimana',
    title: 'Peeling the Onion of Ego: From Sakkāyadiṭṭhi to Asmīti Māna',
    subfield: 'five-aggregates',
    arcSummary:
      'Traces the progressive dismantling of self-grasping from gross doctrinal error (20 modes of sakkāyadiṭṭhi) through subtle residual conceit (SN 22.89).',
    synthesisTakeaway:
      'Rejecting an eternal soul intellectually clears only the outermost layer; residual felt egoity requires sustained meditative deconstruction.',
    linkedConceptIds: ['sakkayaditthi-twenty', 'asmi-mana-conceit', 'anattalakkhana-argument'],
    steps: [
      {
        stepNumber: 1,
        label: 'Twenty-Mode Identity View',
        thinkerOrText: 'MN 44; SN 22.1',
        claim: 'Worldlings reify the five aggregates as self, possessed by self, inside self, or containing self across twenty variations.',
        transitionWhy: 'Locks beings into defensive attachment and existential terror.',
      },
      {
        stepNumber: 2,
        label: 'Stream-Entry Breakthrough',
        thinkerOrText: 'SN 56.11; SN 22.59',
        claim: 'Seeing the arising and passing of phenomena (*dhammacakkhu*) uproots *sakkāyadiṭṭhi* permanently—no aggregate is ever again theorized as self.',
        transitionWhy: 'Solves the theoretical view-fetter, yet leaves subtle habits alive.',
      },
      {
        stepNumber: 3,
        label: 'Residual "I Am" Scent',
        thinkerOrText: 'SN 22.89 (Khemaka Sutta)',
        claim: 'A noble disciple still feels a diffuse sense "I am" (*asmīti*) across the five aggregates like soap scent clinging to freshly washed linen.',
        transitionWhy: 'Explains why stream-enterers still experience subtle pride, comparison, and distress.',
      },
      {
        stepNumber: 4,
        label: 'Arahantship via Rise-and-Fall Contemplation',
        thinkerOrText: 'SN 22.89; AN 6.104',
        claim: 'Abiding contemplating the rise and fall of the five clinging aggregates exhausts even the faint scent of *asmīti māna*, yielding final liberation.',
        transitionWhy: 'Completes the psychological journey from non-self theory to lived freedom.',
      },
    ],
  },
  {
    id: 'chain-avyakata-progression',
    title: 'Four-Sutta Progression on the Unanswered Questions (MN 63 → MN 72 → SN 44.1 → SN 44.10)',
    subfield: 'avyakata-middle-way',
    arcSummary:
      'Synthesizes the four flagship Nikāya dialogues on the avyākata to move from pragmatic urgency to semantic category-failure to pedagogical middle-way silence.',
    synthesisTakeaway:
      'Each sutta answers a deeper layer of why the Buddha refuses speculative binaries—none of which imply ignorance or secret eternalism.',
    linkedConceptIds: ['avyakata-pragmatism', 'aggivacchagotta-fire-simile', 'khema-immeasurable-ocean', 'ananda-silence-hermeneutics'],
    steps: [
      {
        stepNumber: 1,
        label: 'Soteriological Urgency',
        thinkerOrText: 'MN 63 (Poisoned Arrow)',
        claim: 'Speculating about cosmic eternity or post-mortem states does not extract the arrow of craving and suffering.',
        transitionWhy: 'Establishes practical priority, yet leaves open *whether* one answer might secretly be true.',
      },
      {
        stepNumber: 2,
        label: 'Semantic & Fuel Presupposition Failure',
        thinkerOrText: 'MN 72 (Extinguished Fire)',
        claim: 'Asking where a fire went after fuel ends commits a category mistake; *na upeti* applies to all four post-mortem predicates.',
        transitionWhy: 'Demonstrates that the questions themselves are logically malformed.',
      },
      {
        stepNumber: 3,
        label: 'Aggregate-Reckoning Exhaustion',
        thinkerOrText: 'SN 44.1 (Khemā’s Ocean)',
        claim: 'Once the five aggregates used to count or designate a Tathāgata are severed, the liberated sage is beyond conceptual measurement (*saṅkhāvimutta*).',
        transitionWhy: 'Grounds MN 72’s fire simile explicitly in the *pañcakkhandha* framework.',
      },
      {
        stepNumber: 4,
        label: 'Pedagogical Middle Way Silence',
        thinkerOrText: 'SN 44.10 (Ānanda Sutta)',
        claim: 'Even on "self vs. no-self," affirming "self" contradicts *sabbe dhammā anattā* while saying "no self" misleads an essentialist into annihilationism.',
        transitionWhy: 'Completes the hermeneutical circle by showing compassion and ontological precision dictate silence.',
      },
    ],
  },
  {
    id: 'chain-four-upadanas-to-brahmajala',
    title: 'From Sensory Fuel to Speculative Net: How Clinging Generates Metaphysics',
    subfield: 'four-noble-truths',
    arcSummary:
      'Connects the Second Noble Truth (taṇhā), the fourfold clinging taxonomy (upādāna, MN 11), and the sixty-two philosophical systems of DN 1 (Brahmajāla Sutta).',
    synthesisTakeaway:
      'In early Buddhism, rival metaphysical systems are not neutral intellectual puzzles; they are crystallized expressions of contact, feeling, and clinging.',
    linkedConceptIds: ['tanha-triad', 'upadana-fourfold', 'brahmajala-ditthigata'],
    steps: [
      {
        stepNumber: 1,
        label: 'Contact and Feeling',
        thinkerOrText: 'DN 1 (Brahmajāla Refrain); SN 12.2',
        claim: 'All experience begins with sense-contact (*phassa*) conditioning pleasant, painful, or neutral *vedanā*.',
        transitionWhy: 'Grounds even lofty abstract philosophy in embodied affective reactivity.',
      },
      {
        stepNumber: 2,
        label: 'Craving Solidifies into Four Clingings',
        thinkerOrText: 'MN 11; SN 12.2',
        claim: 'Craving hardens into clinging to pleasures (*kāma*), dogmatic views (*diṭṭhi*), ritual rules (*sīlabbata*), and self-doctrines (*attavāda*).',
        transitionWhy: 'Shows how attachment weaponizes concepts and religious practices alike.',
      },
      {
        stepNumber: 3,
        label: 'Proliferation into 62 Views',
        thinkerOrText: 'DN 1 (Brahmajāla Sutta)',
        claim: 'Misinterpreted meditative states and speculative reasoning proliferate into 18 past-oriented and 44 future-oriented metaphysical systems.',
        transitionWhy: 'Exposes the psychological unity beneath wildly opposed philosophies.',
      },
      {
        stepNumber: 4,
        label: 'Transcending the Net',
        thinkerOrText: 'DN 1; MN 11',
        claim: 'Understanding the origin, cessation, gratification, danger, and escape from contact—and severing *attavādupādāna*—frees one completely from the net of views.',
        transitionWhy: 'Completes the diagnostic arc of the Four Noble Truths.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-dn15-no-first-cause',
    title: 'The Mutual-Dependence Argument Against a First Cause (DN 15 & SN 12.67)',
    subfield: 'dependent-co-arising',
    proponent: 'Gotama Buddha & Sāriputta',
    sourceWork: 'DN 15 (Mahānidāna Sutta); SN 12.67 (Naḷakalāpī Sutta)',
    premises: [
      'P1 (Developmental Dependence of Form): Without consciousness (*viññāṇa*) conditioning and sustaining embryonic/sentient organization, name-and-form (*nāmarūpa*) cannot coalesce or develop.',
      'P2 (Support Dependence of Consciousness): Without name-and-form providing experiential footing and sensory-bodily matrix, consciousness cannot manifest, grow, or gain foothold.',
    ],
    bridgeRule:
      'Bidirectional Conditional Symmetry: If A requires B to arise and B requires A to arise, neither A nor B can serve as an uncaused absolute foundation (*archē*) or self-subsistent substance.',
    conclusion:
      'Sentient existence operates as a reciprocal feedback loop (*viññāṇa ↔ nāmarūpa*) rather than a linear pyramid anchored in a First Cause, Creator, or autonomous Soul.',
    steelmanVersion:
      'Even if one asks "Well, what started the first iteration of the loop?", SN 15.3 notes that saṃsāra has no discernible beginning point (*anamatagga*), while every observable instance of conscious life displays bidirectional mind-body co-dependence.',
    classicObjection:
      'The Vicious-Circularity Objection: "If A causes B and B causes A simultaneously, isn’t that a logical circle where neither can ever begin?"',
    counterReply:
      'Sāriputta’s leaning-reeds simile (SN 12.67) dissolves the objection: two sheaves leaning against each other do not require one sheaf to precede the other chronologically from empty air; they co-sustain one another dynamically in continuous relational equilibrium, and removing either collapses both.',
    seminarDebateMove:
      'Contrast Aristotle’s Unmoved Mover / Vedic Brahmā with DN 15’s closed-loop ceiling: *paṭiccasamuppāda* does not stop at an uncaused deity—it turns back cleanly upon itself.',
    teachingAnalogy:
      'Two bamboo poles propped into an A-frame tent: neither pole stands solo as the "First Pole," yet together they hold steady until you kick one aside.',
  },
  {
    id: 'arg-sn1215-kaccanagotta-dialectic',
    title: 'The Kaccānagotta Argument Against Substantialist & Nihilist Binaries',
    subfield: 'dependent-co-arising',
    proponent: 'Gotama Buddha (to Kaccānagotta)',
    sourceWork: 'SN 12.15 (Kaccānagotta Sutta); SĀ 301',
    premises: [
      'P1 (Empirical Observation of Arising): Observing the conditioned arising (*samudaya*) of phenomena with right wisdom demonstrates that causal events genuinely occur.',
      'P2 (Empirical Observation of Cessation): Observing the conditioned cessation (*nirodha*) of phenomena with right wisdom demonstrates that no phenomenon possesses permanent intrinsic essence (*svabhāva* / eternal *atthitā*).',
    ],
    bridgeRule:
      'Conjoint Rejection of Polar Metaphysics: Genuine arising falsifies "nothing exists" (*natthitā*), while genuine cessation falsifies "everything exists inherently/permanently" (*atthitā*).',
    conclusion:
      'Right view abandons both existence-absolutism and non-existence-nihilism, understanding *paṭiccasamuppāda*: "Only dukkha arises; only dukkha ceases."',
    steelmanVersion:
      'This argument targets ontological *atthitā* (intrinsic, unconditioned endurance), not everyday empirical occurrence—explaining why later Madhyamaka adopts SN 12.15 verbatim to critique *svabhāva*.',
    classicObjection:
      'The Law of Excluded Middle Objection: "Surely either a thing exists or it does not exist! Rejecting both *atthitā* and *natthitā* violates logic."',
    counterReply:
      'The excluded middle fails to catch *atthitā* and *natthitā* here because they are not logical contradictories ("occurs vs. doesn’t occur"), but two contrary metaphysical extremes (eternal self-existent substance vs. sheer nihilistic void). Dependent arising occupies the excluded *middle* between *permanent substance* and *utter nothingness*.',
    seminarDebateMove:
      'Point out the exact Pali phrasing: *atthitā* and *natthitā* track *sassata* and *uccheda*—not simple existential quantification ("there is a cup on the table").',
    teachingAnalogy:
      'Ask whether a whirlpool "permanently exists" like a marble statue or "utterly doesn’t exist" like a square circle: neither fits—it dependently swirls while river currents converge.',
  },
  {
    id: 'arg-an3136-dhammas-scope',
    title: 'The Lexical Asymmetry Argument for Universal Non-Self Including Nibbāna',
    subfield: 'three-marks',
    proponent: 'Canonical Tilakkhaṇa Architecture',
    sourceWork: 'AN 3.136 (Uppādā Sutta); Dhp 277–279; Ud 8.3',
    premises: [
      'P1 (Conditioned Domain): Only *saṅkhārā* (conditioned phenomena) undergo arising, alteration, and passing away (AN 3.47); thus *sabbe saṅkhārā* are impermanent and unsatisfactory (AN 3.136; Dhp 277–278).',
      'P2 (Unconditioned Contrast): *Nibbāna* is *asaṅkhata* (unconditioned, unborn, unmade, Ud 8.3), hence *not* a *saṅkhāra* and *not* subject to impermanence or suffering.',
      'P3 (Universal Non-Self Seal): The third seal deliberately shifts noun class from *saṅkhārā* to *dhammā*: *sabbe dhammā anattā* (AN 3.136; Dhp 279), where *dhammā* spans both conditioned *saṅkhata* and unconditioned *asaṅkhata*.',
    ],
    bridgeRule:
      'Set-Inclusion Deduction: Since unconditioned *nibbāna* is a *dhamma* (though not a *saṅkhāra*), every predicate holding of *sabbe dhammā* holds of *nibbāna*, while predicates scoped strictly to *sabbe saṅkhārā* do not.',
    conclusion:
      'Unconditioned *nibbāna* is neither impermanent/suffering nor an eternal personal/cosmic Self (*attā*); universal *anattā* leaves zero room for covert Upaniṣadic absolutism.',
    steelmanVersion:
      'Even a sympathetic Vedāntin arguing "The Buddha denied self only of impermanent phenomena, leaving an eternal Ātman unmentioned" is blocked directly by *sabbe dhammā anattā* in AN 3.136 and Dhp 279.',
    classicObjection:
      'The Perennialist Objection: "Wait—if nibbāna is unconditioned and supreme bliss, isn’t that functionally identical to Advaita Brahman/Ātman by another name?"',
    counterReply:
      'No: Brahman/Ātman in Upaniṣadic-Vedāntic systems is *sat–cit–ānanda*—eternal conscious subjecthood—whereas Nikāya *nibbāna* is devoid of conscious subjecthood (*viññāṇa* is conditioned and ceases fuel), devoid of *attā* (*sabbe dhammā anattā*), and explicitly contrasts with MN 22’s *"so loko so attā"*.',
    seminarDebateMove:
      'Write Dhp 277, 278, and 279 vertically on a board and circle the sudden switch from *saṅkhārā* to *dhammā*—it ends the "secret Ātman" debate in thirty seconds.',
    teachingAnalogy:
      'Rule 1 & 2: "All rented apartments leak and expire." Rule 3: "All properties—rented or unrented open sky—have no king." Open sky doesn’t leak, yet still has no king.',
  },
  {
    id: 'arg-sn4410-silence-dilemma',
    title: 'The Pragmatic-Ontological Dilemma Explaining the Buddha’s Silence in SN 44.10',
    subfield: 'avyakata-middle-way',
    proponent: 'Gotama Buddha (to Ānanda)',
    sourceWork: 'SN 44.10 (Ānanda Sutta)',
    premises: [
      'P1 (Horn 1 — Affirming Self): Answering Vacchagotta’s "Does a self exist?" with "Yes" aligns with eternalism (*sassatavāda*) and directly violates awakening knowledge that *sabbe dhammā anattā*.',
      'P2 (Horn 2 — Denying Self Barely): Answering "Does a self not exist?" with a flat "No" causes the bewildered, essentialist-minded Vacchagotta to conclude "Then the self I used to possess has been annihilated!" (*ucchedavāda*).',
    ],
    bridgeRule:
      'Constructive Pedagogical Dilemma: When both binary answers ("Yes" / "No") entail either doctrinal falsehood (Horn 1) or catastrophic soteriological misinterpretation by the listener (Horn 2), withholding binary endorsement is rationally optimal.',
    conclusion:
      'The Buddha’s silence in SN 44.10 neither conceals an unspoken *ātman* nor retreats from *anattā*; it protects *sabbe dhammā anattā* from being misheard as annihilationism.',
    steelmanVersion:
      'This shows early Buddhism possessed an advanced *audience-indexed pragmatics of assertion*: truth-telling requires ensuring the listener’s conceptual vocabulary will not invert the proposition’s meaning.',
    classicObjection:
      'The Crypto-Eternalist Objection: "Why didn’t the Buddha just say ‘There is no self’ if he truly held anattā? His silence proves he thought some transcendental Self exists!"',
    counterReply:
      'Read the very next sentence of SN 44.10: the Buddha explicitly states to Ānanda that saying "there is a self" would NOT be consonant with his knowledge that *"all phenomena are non-self"* (*sabbe dhammā anattā*). That single clause destroys the crypto-eternalist reading outright.',
    seminarDebateMove:
      'Never quote the Buddha’s silence to Vacchagotta without quoting his subsequent explanation to Ānanda in the very same sutta.',
    teachingAnalogy:
      'If a terrified friend asks, "Did my imaginary twin brother die in the crash?", shouting "No, you have no brother!" in the hallway might make him think his brother died; better to pause until you can explain there never was a twin.',
  },
  {
    id: 'arg-sn2285-yamaka-anti-annihilation',
    title: 'Sāriputta’s Present-Moment Non-Findability Proof Against Annihilationism',
    subfield: 'three-marks',
    proponent: 'Venerable Sāriputta',
    sourceWork: 'SN 22.85 (Yamaka Sutta)',
    premises: [
      'P1 (Exhaustive Location Check): Yamaka concedes that an awakened Tathāgata is neither identical to any single aggregate, nor located inside them, nor existing apart from them, nor all five aggregates taken collectively as an essence.',
      'P2 (Present Non-Findability): Therefore, even right here in this very life, a Tathāgata is unfindable in truth and reality (*diṭṭheva dhamme saccato thetato anupalabbhiyamāno*).',
    ],
    bridgeRule:
      'Presupposition of Destruction: An entity X can be "annihilated at death" only if X existed as a real identifiable substance prior to death.',
    conclusion:
      'Claiming "an arahant is annihilated at the breakup of the body" is incoherent; what occurs is simply conditioned suffering arising and conditioned suffering ceasing.',
    steelmanVersion:
      'Sāriputta anticipates Nāgārjuna’s *Mūlamadhyamakakārikā* Chapter 25 by five centuries: you do not need to speculate about post-mortem metaphysics once you inspect whether a substantial "person-thing" is findable even while alive.',
    classicObjection:
      'The Linguistic-Subject Objection: "If the Tathāgata isn’t findable in this life, doesn’t that mean Sāriputta himself isn’t talking to a living monk Yamaka right now?"',
    counterReply:
      'Sāriputta is denying a *substantial, essential Tathāgata* (*saccato thetato*) hidden behind or identical with the shifting aggregates—not denying the conventional, dependently arisen flow of aggregates engaged in dialogue.',
    seminarDebateMove:
      'Pair SN 22.85 with SN 5.10 (Vajirā’s chariot simile): "Just as the word *chariot* applies when parts assemble, so *being* is a convention when aggregates exist."',
    teachingAnalogy:
      'You cannot assassinate Santa Claus on December 26th: once you check the North Pole on December 24th and find no literal figure there, talk of his "death" loses its target.',
  },
  {
    id: 'arg-sn5115-chanda-not-tanha',
    title: 'Ānanda’s Park-Journey Argument Resolving the Paradox of "Desiring No-Desire"',
    subfield: 'four-noble-truths',
    proponent: 'Venerable Ānanda (to Uṇṇābha)',
    sourceWork: 'SN 51.15 (Brāhmaṇa Sutta)',
    premises: [
      'P1 (Skeptic’s Regress): Brahmin Uṇṇābha objects that trying to abandon desire (*chanda*) using desire (*chanda*) is impossible and self-refuting.',
      'P2 (Empirical Counterexample): Prior to walking to the park, Uṇṇābha held a desire/intention (*chanda*) to reach the park; once he walked there and arrived, that very desire subsided naturally.',
    ],
    bridgeRule:
      'Self-Extinguishing Instrumental Volition: A goal-directed volition aimed at overcoming compulsive craving extinguishes itself upon attainment of its goal, rather than fueling infinite regress.',
    conclusion:
      'Cultivating wholesome aspiration (*chanda*) on the Eightfold Path to abandon unwholesome *taṇhā* is entirely coherent and self-terminating at arahantship.',
    steelmanVersion:
      'Distinguishing wholesome *chanda* (functional intention toward liberation) from *taṇhā* (ignorance-rooted clinging) preserves human agency without contradicting the Second Noble Truth.',
    classicObjection:
      'The Spiritual-Ambition Trap: "What if someone turns the desire for enlightenment into greedy ego-competition and spiritual materialism?"',
    counterReply:
      'That happens when *taṇhā* and *māna* ("I want to become an impressive saint") masquerade as *chanda*—which is precisely why Right View, Right Effort, and *vipassanā* monitor intention continuously to keep *chanda* aligned with relinquishment rather than ego-accumulation.',
    seminarDebateMove:
      'Whenever an intro student proudly announces they found a fatal paradox in Buddhism ("You can’t desire not to desire!"), hand them SN 51.15.',
    teachingAnalogy:
      'Using soap to wash off grease: the goal isn’t to leave thick soap crusted on your hands forever; once the grease lifts, the soap rinses away too.',
  },
  {
    id: 'arg-mn22-raft-and-snake',
    title: 'The Raft Simile (Kullūpama) Against Dogmatic Reification of Dhamma',
    subfield: 'buddhavacana-mahapadesa',
    proponent: 'Gotama Buddha',
    sourceWork: 'MN 22 (Alagaddūpama Sutta)',
    premises: [
      'P1 (Instrumental Function): A traveler stranded on a dangerous shore lashes grass and branches into a raft to cross safely to the far shore.',
      'P2 (Folly of Hoisting the Raft): Carrying the heavy raft permanently on one’s shoulders afterward turns an instrument of crossing into a useless burden.',
    ],
    bridgeRule:
      'Anti-Reification Principle for Teachings: Even true, liberating teachings (*dhammā*) are pragmatic vessels for crossing the flood of craving, not trophies for dogmatic clinging (*diṭṭhupādāna*).',
    conclusion:
      'If even true Dhamma must ultimately be relinquished rather than clung to defensively, a fortiori false or unwholesome doctrines (*adhammā*) must be abandoned.',
    steelmanVersion:
      'Notice the critical qualifier: one lets go of the raft *after* crossing to the far shore (*nittiṇṇo*), NOT by throwing the raft away in the middle of crocodile-infested water!',
    classicObjection:
      'The Antinomian Misuse Objection: "Doesn’t the Raft Simile license beginners to discard ethics, Suttas, and meditation whenever they feel like it?"',
    counterReply:
      'That falls directly into MN 22’s *first* simile—the Water-Snake (*alagadda*): seizing Dhamma carelessly or only for debate/exemption bites the handler fatally. You abandon clinging to the raft *upon landing*, not while drowning mid-river.',
    seminarDebateMove:
      'Always teach MN 22’s two similes as a pair: Water-Snake (don’t misgrasp Dhamma out of arrogance or carelessness) + Raft (don’t hoard Dhamma as a dogmatic fetish).',
    teachingAnalogy:
      'A ladder gets you onto the roof; you don’t climb with no ladder (recklessness), nor do you strap the heavy aluminum ladder to your back for the rest of your life once you’re upstairs.',
  },
  {
    id: 'arg-dn1-contact-root-views',
    title: 'The Contact-Conditioned Diagnosis of All Sixty-Two Metaphysical Views',
    subfield: 'avyakata-middle-way',
    proponent: 'Gotama Buddha',
    sourceWork: 'DN 1 (Brahmajāla Sutta)',
    premises: [
      'P1 (Exhaustive Taxonomy): Every speculative position regarding ultimate origins or future destiny (eternalism, partial eternalism, finitism, skepticism, fortuitousness, post-mortem survival, annihilationism, present-life nibbāna) falls within the 62 *diṭṭhigatāni*.',
      'P2 (Causal Reduction): Every proponent holds such a view conditioned by sense-contact (*phassapaccayā*), which evokes feeling (*vedanā*), fueling craving (*taṇhā*) and conceptual agitation.',
    ],
    bridgeRule:
      'Genetic-Therapeutic Critique: Exposing the affective-cognitive generator (*phassa → vedanā → taṇhā*) of metaphysical systems dissolves their compulsive grip more effectively than endless counter-speculation.',
    conclusion:
      'True transcendence lies not in picking the cleverest of the 62 views, nor in agnostic indifference, but in understanding contact’s arising, cessation, gratification, danger, and escape.',
    steelmanVersion:
      'Unlike modern genetic fallacies (dismissing a claim solely by its psychology), DN 1 pairs its genetic diagnosis with concrete epistemological critique (e.g., showing how meditators confuse finite cosmic memory with eternalism).',
    classicObjection:
      'The Self-Application Objection: "Isn’t the Buddha’s own teaching of Dependent Co-Arising just a 63rd speculative view produced by contact?"',
    counterReply:
      'No—because *paṭiccasamuppāda* is not a speculative claim about unobservable cosmic eternities or hidden souls; it is the direct observation (*yathābhūtaṃ*) of how contact, feeling, and craving produce the 62 speculative castles in the first place, verified by their cessation.',
    seminarDebateMove:
      'Point out Views 58–62 (*diṭṭhadhammanibbānavāda*): DN 1 even flags mistaking pleasant *jhāna* for ultimate liberation as a trap inside the Net.',
    teachingAnalogy:
      'Instead of arguing which of sixty-two cloud-shapes is the real dragon, point out the rising steam and wind creating all sixty-two shapes.',
  },
  {
    id: 'arg-mn109-moral-continuity',
    title: 'Causal Moral Accountability Without a Substantial Karmic Owner',
    subfield: 'five-aggregates',
    proponent: 'Gotama Buddha (with Anāgāmī/Monk Inquiry)',
    sourceWork: 'MN 109 (Mahāpuṇṇama Sutta); AN 6.63; SN 12.17',
    premises: [
      'P1 (Volitional Locus): Action (*kamma*) is defined fundamentally as intention/volition (*cetanā*, AN 6.63), which belongs functionally within *saṅkhārakkhandha*.',
      'P2 (Conditional Inheritance): Intentional actions condition subsequent mental-physical states and future aggregate arising through *idappaccayatā* / *paṭiccasamuppāda*.',
      'P3 (Rejection of Extremes): Positing an identical immutable soul to bear consequences collapses into eternalism (*sassata*), while denying continuity collapses into annihilationism (*uccheda*, SN 12.17).',
    ],
    bridgeRule:
      'Process-Continuity Principle: Moral responsibility requires unbroken causal connection between volitional act and experienced consequence, not numerical identity of an unchanging substance.',
    conclusion:
      'Non-self (*anattā*) fully preserves ethical responsibility and karmic efficacy without requiring an *attā* to "own" or "be touched by" deeds.',
    steelmanVersion:
      'In modern analytic terms (anticipating Parfit/Siderits in Suite 22), Relation R (psychological/karmic causal connectedness) does all the normative work of accountability without a Cartesian Ego.',
    classicObjection:
      'The Desert Objection (MN 109): "If the future aggregate continuum is not an identical self, isn’t punishing or rewarding a later state like punishing an innocent bystander?"',
    counterReply:
      'That objection assumes "either numerically identical substance or total stranger"—precisely the *sayaṃkata/paraṅkata* false dichotomy refuted in SN 12.17. A fire at hour 3 is neither the same flame-substance as hour 1 nor an unrelated bystander; it is the direct causal inheritor of hour 1’s fuel and combustion.',
    seminarDebateMove:
      'Use DN 9’s milk-curds-butter-ghee simile: if the milk spoils on Monday, you don’t say "the curds on Tuesday are innocent of Monday’s spoilage"; causal continuity connects them seamlessly.',
    teachingAnalogy:
      'A neglected roof leak in January rots the wooden beam in June: the wood molecules aren’t an eternal "Roof-Soul," yet the causal chain links winter neglect directly to summer collapse.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-mahapadesa-parallel-check',
    title: 'Nikāya–Āgama Textual & Doctrinal Verification Protocol',
    subfield: 'buddhavacana-mahapadesa',
    purpose:
      'Combines DN 16’s Mahāpadesas, AN 8.53’s soteriological filter, and modern comparative Pāli–Chinese Āgama triangulation to evaluate whether a claimed "original teaching of the Buddha" belongs to the early canonical stratum.',
    steps: [
      {
        phase: '1. Parallel Attestation Scan',
        operation:
          'Check whether the teaching appears across independent canonical branches (Pāli Nikāyas + Chinese Āgamas such as SĀ/MĀ/DĀ/EĀ) or only in late apocryphal/commentarial layers.',
        edgeCaseFailure:
          'Treating a 19th-century meme quote ("Everything is an illusion created by your mind") or late commentarial gloss as verbatim Nikāya Buddhavacana.',
      },
      {
        phase: '2. Sutta & Vinaya Concordance (DN 16)',
        operation:
          'Test consistency with core Nikāya frameworks (Four Noble Truths, Five Aggregates, Three Marks, Dependent Co-Arising) and ethical discipline.',
        edgeCaseFailure:
          'Accepting a dramatic isolated passage that contradicts *sabbe dhammā anattā* or promotes *sassatavāda* because a famous elder endorsed it.',
      },
      {
        phase: '3. Soteriological Fruit Filter (AN 8.53)',
        operation:
          'Assess whether the teaching promotes dispassion, non-clinging, frugality, and diminishing greed/hatred/delusion rather than ego-inflation or tribalism.',
        edgeCaseFailure:
          'Endorsing doctrines that justify spiritual elitism, ritual fanaticism (*sīlabbatupādāna*), or sensual indulgence.',
      },
    ],
    workedCase: {
      scenario:
        'A viral article quotes "The Buddha said: ‘You are the eternal witness watching thoughts pass; realize your True Self and all karma vanishes instantly.’"',
      diagnosis:
        'Fails Step 1 (no Pāli Nikāya or Chinese Āgama parallel exists), fails Step 2 (contradicts SN 12.61, MN 38, and AN 3.136’s *sabbe dhammā anattā*), and fails Step 3 (reinforces *attavādupādāna*). Clearly non-canonical Neo-Advaita misattribution.',
    },
    applyInDebateOrTeaching:
      'Never argue authority by vibes; run any contested "Buddha quote" through Parallel Attestation → Sutta Concordance → Gotamī Soteriological Filter.',
  },
  {
    id: 'protocol-khandha-deappropriation',
    title: 'SN 22.59 Analytical De-Appropriation Protocol (Five Aggregates Audit)',
    subfield: 'five-aggregates',
    purpose:
      'Operationalizes the Anattalakkhaṇa Sutta (SN 22.59), MN 44’s 20 modes of sakkāyadiṭṭhi, and SN 22.89 (Khemaka) to diagnose subtle forms of self-clinging in theory and contemplative experience.',
    steps: [
      {
        phase: '1. Aggregate Mapping',
        operation:
          'Classify the distressing or clung-to phenomenon into its exact functional aggregate(s): *rūpa* (bodily form), *vedanā* (pleasant/painful/neutral tone), *saññā* (recognition/label), *saṅkhārā* (volition/habit), or *viññāṇa* (bare cognizance).',
        edgeCaseFailure:
          'Lumping feeling, perception, and reactive intention into one vague blob called "my ego," missing where craving actually hooks in.',
      },
      {
        phase: '2. Sovereignty & Impermanence Cross-Exam (SN 22.59)',
        operation:
          'Test whether you hold absolute command ("let it stay joyful forever") and observe its conditioned arising and passing across past/present/future.',
        edgeCaseFailure:
          'Exempting subtle meditative stillness or witness-awareness (*viññāṇa*) from impermanence testing.',
      },
      {
        phase: '3. Four-Mode Sakkāyadiṭṭhi & Triadic Negation',
        operation:
          'Check for subtle possession ("I own this mind") or containment ("I sit inside awareness") and apply *netaṃ mama* (craving), *neso ham asmi* (conceit), *na meso attā* (view).',
        edgeCaseFailure:
          'Dropping only "I am the body" while quietly relocating "I" into "the owner of awareness."',
      },
    ],
    workedCase: {
      scenario:
        'A meditator says: "I know my body and thoughts aren’t me, yet I feel there is a quiet observer inside consciousness who watches everything and owns my meditative progress."',
      diagnosis:
        'Step 1 locates this in *viññāṇa* + *saṅkhārā*; Step 2 shows that "observer" depends on sense-contact and shifts whenever attention drops (MN 38 / SN 12.61); Step 3 exposes Mode 2/4 *sakkāyadiṭṭhi* ("self inside/possessing consciousness") plus subtle *asmīti māna* (SN 22.89).',
    },
    applyInDebateOrTeaching:
      'Use the 4-relation check (is / possesses / contains / sits inside) whenever spiritualized egoism retreats behind subtle awareness.',
  },
  {
    id: 'protocol-paticca-intervention',
    title: 'Conditionality Interception Protocol (SN 12.2 + MN 18 + SN 36.6)',
    subfield: 'dependent-co-arising',
    purpose:
      'Translates twelve-link Dependent Co-Arising and MN 18 perceptual genesis into a diagnostic map showing where reactive suffering escalates and where meditative intervention breaks the chain.',
    steps: [
      {
        phase: '1. Trace Contact & First Arrow (Phassa → Vedanā)',
        operation:
          'Identify the triadic sense-contact (organ + object + consciousness) and separate the raw hedonic tone (*vedanā*: pleasant, painful, neutral) from subsequent commentary.',
        edgeCaseFailure:
          'Trying to suppress *vedanā* itself or blaming external sense objects (SN 35.232) instead of observing contact cleanly.',
      },
      {
        phase: '2. Spot the Vedanā → Taṇhā / Papañca Hinge',
        operation:
          'Detect the exact micro-moment where bare feeling or perception triggers craving (*taṇhā*), resistance (*paṭigha* — the second arrow of SN 36.6), or narrative proliferation (*vitakka → papañca*, MN 18).',
        edgeCaseFailure:
          'Intervening too late—arguing inside a thirty-minute *papañca* storyline rather than noticing the initial hedonic pull.',
      },
      {
        phase: '3. Pivot to Paṭiloma / Upanisā Release',
        operation:
          'Apply *diṭṭhe diṭṭhamattaṃ* (Ud 1.10) and contemplate the arising/passing of the feeling (*samudaya–vaya*), pivoting from *taṇhā* toward equanimity and *paṭiloma* cessation.',
        edgeCaseFailure:
          'Turning mindfulness into harsh self-hatred ("I failed again by proliferating!"), which merely shoots another second arrow.',
      },
    ],
    workedCase: {
      scenario:
        'A colleague makes a curt remark; within seconds, chest tightness escalates into rehearsing angry replies and fearing career ruin.',
      diagnosis:
        'Ear + sound + ear-consciousness = *phassa*; unpleasant tone = *vedanā* (First Arrow, unavoidable); aversion + "he insulted ME!" = *taṇhā/paṭigha* + *vitakka → papañca-saññā-saṅkhā* (MN 18, Second Arrow). Interception at "heard, just the heard" + bodily tightness (*vedanā*) halts *upādāna* and *bhava* immediately.',
    },
    applyInDebateOrTeaching:
      'Show that *paṭiccasamuppāda* is an actionable moment-to-moment clinical tool, not merely a cosmology diagram.',
  },
  {
    id: 'protocol-avyakata-logical-triage',
    title: 'Fourfold Question-Response & Avyākata Triage Protocol (AN 4.42 + MN 72)',
    subfield: 'avyakata-middle-way',
    purpose:
      'Applies AN 4.42’s four response modes alongside MN 63, MN 72, and SN 44.10 to resolve paradoxical binary questions in Buddhist philosophy without falling into eternalism, annihilationism, or evasion.',
    steps: [
      {
        phase: '1. Classify Under AN 4.42',
        operation:
          'Determine whether the question is categorical (*ekaṃsa*, e.g., "Are conditioned things impermanent?"), analytical (*vibhajja*, e.g., MN 99), needing clarification (*paṭipucchā*), or set aside (*ṭhapanīya* / *avyākata*).',
        edgeCaseFailure:
          'Giving a flat yes/no (*ekaṃsa*) to a question requiring distinction (*vibhajja*) or presupposition rejection (*ṭhapanīya*).',
      },
      {
        phase: '2. Audit Hidden Presuppositions (MN 72 / SN 44.10)',
        operation:
          'Inspect whether the question covertly assumes a permanent *attā*, a substantial "world," or a fuel-bound liberated sage.',
        edgeCaseFailure:
          'Accepting the questioner’s false ontology ("Yes, no self exists" to an essentialist like Vacchagotta) and triggering *ucchedavāda*.',
      },
      {
        phase: '3. Redirect to Observable Four Truths / Conditionality',
        operation:
          'Reframe the inquiry onto empirically inspectable *idappaccayatā*, *pañcakkhandha*, or *loka-sāmaññā* (DN 9).',
        edgeCaseFailure:
          'Leaving the listener in mystical fog ("It’s beyond all words!") without pointing to concrete conditioned phenomena.',
      },
    ],
    workedCase: {
      scenario:
        'A student asks: "After an enlightened person dies, do they merge into cosmic consciousness or get permanently erased into zero?"',
      diagnosis:
        'Step 1 flags this as *ṭhapanīya / avyākata*; Step 2 exposes the presupposition error (treating the liberated sage as either a migrating soul-fire or an entity waiting to be destroyed, MN 72 / SN 22.85); Step 3 applies *na upeti* and redirects to how craving/fuel ceases right now (SN 44.1 / SN 44.2).',
    },
    applyInDebateOrTeaching:
      'Never accept a rigged binary framed around *sassata* vs. *uccheda*; use AN 4.42 + MN 72 to dismantle the question’s hidden premise first.',
  },
  {
    id: 'protocol-truths-task-audit',
    title: 'Four Noble Truths Task-Alignment Audit (SN 56.11)',
    subfield: 'four-noble-truths',
    purpose:
      'Diagnoses theoretical and contemplative errors by checking whether each of the Four Noble Truths is paired with its exact canonical task (*kicca-ñāṇa*) across the three turnings.',
    steps: [
      {
        phase: '1. Verify Scope of Truth 1 (*Pariññeyya*)',
        operation:
          'Confirm that *dukkha* is understood across all three tiers (*dukkha-dukkhatā, vipariṇāma, saṅkhāra*) and scoped specifically to *pañcupādānakkhandha*.',
        edgeCaseFailure:
          'Trying to "abandon" painful feelings through aversion or denying genuine joy exists.',
      },
      {
        phase: '2. Isolate Craving vs. Aspiration (*Pahātabba*)',
        operation:
          'Distinguish *taṇhā* (*kāma, bhava, vibhava*) to be relinquished from wholesome *chanda* (SN 51.15) to be harnessed.',
        edgeCaseFailure:
          'Condemning compassionate or ethical motivation as "attachment."',
      },
      {
        phase: '3. Align Cessation & Path (*Sacchikātabba* & *Bhāvetabba*)',
        operation:
          'Treat cessation (*nirodha*) as direct realization when fuel ends (not an external paradise to conquer) and the Eightfold Path as active cultivation.',
        edgeCaseFailure:
          'Confusing passive belief in the Four Noble Truths (*sacca-ñāṇa*) with completed liberation (*kata-ñāṇa*).',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner complains: "I keep trying to abandon my anxiety and pain (*Truth 1*), and I feel guilty for desiring enlightenment (*Truth 2*), so I just sit passively waiting for Nirvāṇa to descend (*Truth 4*)."',
      diagnosis:
        'Every task is scrambled: trying to "abandon" Truth 1 breeds resistance (second arrow); attacking wholesome *chanda* confuses it with *taṇhā*; and skipping *bhāvetabba* leaves Truth 4 uncultivated.',
    },
    applyInDebateOrTeaching:
      'Check every practice confusion against the four verbs: *Understand* (1), *Abandon* (2), *Realize* (3), *Cultivate* (4).',
  },
];

export const addedWisdom: string[] = [
  'The Mahāpadesas (DN 16) prove early Buddhism feared unchecked guru-charisma far more than scholarly cross-examination.',
  'Where the Sri Lankan Pāli Nikāyas and Central Asian/Chinese Āgamas converge, we hear the pre-sectarian bedrock of Buddhavacana.',
  'Calling Buddhism "pessimistic" mistakes a thorough clinical diagnosis (Truth 1) for a terminal prognosis—ignoring Truth 3’s complete cure.',
  'Three dukkhatās explain why even a blissed-out millionaire or jhāna-adept remains vulnerable: pleasure decays (*vipariṇāma*) and all constructions depend on shifting conditions (*saṅkhāra*).',
  'The First Noble Truth does not say "living is suffering"; it says *appropriated* experience (*pañcupādānakkhandha*) is suffering.',
  'The Five Aggregates are not five tiny boxes inside your chest; they are five verbs—mattering, feeling, recognizing, intending, cognizing—grouped for inspection.',
  'SN 22.59’s sovereignty test is devastatingly simple: if it won’t obey you and breaks over time, stop calling it "me."',
  'Intellectual *anattā* drops *sakkāyadiṭṭhi* at stream-entry; patient observation of rise and fall washes out the lingering laundry-scent of *asmīti māna* (SN 22.89).',
  'Anicca in AN 3.47 is not merely waiting to die—it is *ṭhitassa aññathatta*, changing even while apparently standing still.',
  'Keep *saṅkhārā* and *dhammā* straight in Dhp 277–279: conditioned things are impermanent and dukkha, while *all* things—including nibbāna—are non-self.',
  'Twelve-link *paṭiccasamuppāda* is not a cosmic jail sentence; *paṭiloma* proves the whole wildfire collapses the moment *avijjā* and *taṇhā* lose oxygen.',
  'In DN 15, *viññāṇa* and *nāmarūpa* lean against each other like two sheaves of reeds—killing the hunt for an uncaused First Link.',
  'In MN 18, suffering escalates cleanly from impersonal sense-contact until *papañca* flips grammar and turns *us* into the prey of our own concepts.',
  'SN 12.23 (*Upanisā Sutta*) turns the wheel of causality upward: honest contact with *dukkha* sparks confidence, joy, stillness, insight, and freedom.',
  'SN 35.23 (*Sabba Sutta*) makes the six sense spheres the frontier of sanity: claims outside all six cognitive doors are empty noise (*vācāvatthuka*).',
  'In SN 36.6, mindfulness cannot always dodge the first physical arrow, yet wisdom permanently disarms the second arrow of mental rebellion.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-buddhavacana',
    topic: 'How We Know Early Buddhist Teachings Without Written Originals',
    subfield: 'buddhavacana-mahapadesa',
    noviceExplanation:
      'Think of the early monks like dedicated choral guilds (*bhāṇakas*) chanting in synchronized groups—and imagine two branches traveling separately to Sri Lanka and Central Asia/China. When both independent branches preserve the same Four Noble Truths and Dependent Co-Arising—plus internal rules in DN 16 telling monks never to accept a claim blindly even from a famous elder—we have strong historical proof of an early shared core.',
    expertDefense:
      'While late narrative frames and sectarian elaborations exist in both corpora, comparative Nikāya–Āgama philology triangulates across Theravāda Pāli and mainland Sarvāstivāda/Dharmaguptaka/Mahāsāṃghika parallels (T 1, T 26, T 99, T 125). Combined with internal auditing protocols (*Mahāpadesa* DN 16; *Gotamī* AN 8.53; *Vibhajjavāda* MN 99), the early doctrinal matrix exhibits exceptional structural stability.',
    socraticSequence: [
      'If two estranged branches of one family separated for 500 years independently sing the exact same chorus, did one copy from the other yesterday or did both inherit it before splitting?',
      'Suppose a revered senior monk announces a brand-new doctrine claiming "I heard this personally from the Buddha"—what does DN 16 command the community to do before accepting or rejecting it?',
      'Why does AN 8.53 add a pragmatic dispassion-test alongside Sutta–Vinaya textual checking?',
    ],
    memorableAnalogy:
      'An open-source codebase backed up across independent continents with a built-in checksum script (*Sutta + Vinaya concordance*).',
    commonAudienceTrap:
      'Assuming either "every word of the Pāli canon was tape-recorded verbatim" or "because writing came centuries later, we can’t know anything about early Buddhism."',
  },
  {
    id: 'script-four-noble-truths',
    topic: 'Why the Four Noble Truths Are Clinical Liberation, Not Pessimism',
    subfield: 'four-noble-truths',
    noviceExplanation:
      'Imagine a doctor telling you: (1) you have a treatable fever (*dukkha*), (2) here is the exact virus causing it (*taṇhā*), (3) complete recovery is 100% possible (*nirodha*), and (4) take this daily prescription (*magga*). Calling the Four Noble Truths "pessimistic" is like calling an oncologist pessimistic for refusing to lie about a curable illness.',
    expertDefense:
      'SN 56.11 operates as an asymmetric fourfold praxis (*pariññeyya, pahātabba, sacchikātabba, bhāvetabba*) certified across three turnings and twelve modes (*tiparivaṭṭa dvādasākāra*). It locates suffering specifically in *upādānakkhandha* across three tiers (*dukkha-dukkhatā, vipariṇāma, saṅkhāra*), distinguishes *taṇhā* from wholesome *chanda* (SN 51.15), and anchors *nirodha* in the unconditioned *asaṅkhata* (Ud 8.3).',
    socraticSequence: [
      'When you feel thrilled at a birthday party, is that *dukkha-dukkhatā*—and if not, why does the canon still detect *vipariṇāma-dukkhatā* there?',
      'If craving (*taṇhā*) causes suffering, why isn’t walking toward a park or aspiring for liberation (*chanda*) self-defeating according to Ānanda in SN 51.15?',
      'What goes wrong in meditation if someone tries to "abandon" Truth 1 instead of thoroughly understanding it?',
    ],
    memorableAnalogy:
      'A physician’s four-part diagnostic chart—symptoms, pathogen, guaranteed cure, and daily treatment plan.',
    commonAudienceTrap:
      'Translating *dukkha* flatly as "misery" and *taṇhā* flatly as "all desire," making Buddhism look gloomy and self-contradictory.',
  },
  {
    id: 'script-five-aggregates',
    topic: 'Anattā and the Five Aggregates Without Nihilism',
    subfield: 'five-aggregates',
    noviceExplanation:
      'When you look closely at a "car," you find wheels, engine, steering column, frame, and transmission—never a sixth magical ghost-part called "the Car-Soul." Similarly, the Buddha looks at a living person and finds physical form, feeling, perception, habits/intentions, and sensory awareness—five interacting processes with no hidden inner boss calling the shots.',
    expertDefense:
      'SN 22.59 deploys an immanent critique of sovereign essentialism (non-mastery + impermanence → *netaṃ mama, neso ham asmi, na meso attā*). Crucially, SN 22.48 separates bare *khandhas* from *upādānakkhandhas*, SN 22.22 (*Bhāra Sutta*) preserves conventional person-language (*puggala*), MN 44 maps twenty modes of *sakkāyadiṭṭhi*, and SN 22.89 (*Khemaka*) distinguishes theoretical view from residual *asmīti māna*.',
    socraticSequence: [
      'Pick any bodily sensation, memory, or thought: can you command it to stay pleasant forever—and if not, does it meet the criterion of an autonomous *attā*?',
      'If an arahant is free of suffering, how can a living Buddha still have body, feelings, and perceptions according to SN 22.48?',
      'Even after someone agrees intellectually there is no eternal soul (*sakkāyadiṭṭhi* dropped), what subtle feeling did Khemaka say still lingered like soap scent in clean linen?',
    ],
    memorableAnalogy:
      'Peeling an onion or a plantain trunk (SN 22.95): layer after layer of functional activity with no solid wooden core inside.',
    commonAudienceTrap:
      'Thinking *anattā* means "you don’t exist, nothing matters, and nobody is morally responsible" (explicitly refuted in MN 109 and SN 44.10).',
  },
  {
    id: 'script-three-marks',
    topic: 'The Subtle Asymmetry in the Three Marks (Saṅkhārā vs. Dhammā)',
    subfield: 'three-marks',
    noviceExplanation:
      'All constructed things—clouds, bodies, moods, galaxies—change constantly (*anicca*) and can’t guarantee lasting security (*dukkha*). Yet even when you reach the unconstructed peace of *nibbāna*, you don’t suddenly discover an eternal cosmic "Me"—because *everything*, conditioned or unconditioned, is non-self (*sabbe dhammā anattā*).',
    expertDefense:
      'In AN 3.136 and Dhp 277–279, the canonical switch from *sabbe saṅkhārā* (Marks 1–2) to *sabbe dhammā* (Mark 3) preserves consistency with AN 3.47 (*saṅkhata* vs. *asaṅkhata*) and Ud 8.1–3 while sealing off Upaniṣadic *sat–cit–ānanda* projections (MN 22). Simultaneously, SN 22.85 (*Yamaka*) demonstrates that non-self refutes death-annihilationism because no essence exists to be destroyed.',
    socraticSequence: [
      'Why would chanting "All *dhammas* are impermanent" create a logical contradiction with Ud 8.3’s definition of *nibbāna* as unborn and unconditioned?',
      'Conversely, why would chanting "All *saṅkhārā* are non-self" leave a dangerous loophole for a Vedāntic eternal Self?',
      'Why does AN 4.49 treat *vipallāsa* (distortion) at three levels—perception, thought, and view—rather than just wrong philosophy?',
    ],
    memorableAnalogy:
      'Every sandcastle melts in the tide (*saṅkhārā* = *anicca/dukkha*); yet neither sandcastles nor the sky above them belong to an invisible landowner (*dhammā* = *anattā*).',
    commonAudienceTrap:
      'Smoothly reciting "All things are impermanent, suffering, and non-self" without realizing *nibbāna* is *anattā* yet neither *anicca* nor *dukkha*.',
  },
  {
    id: 'script-paticcasamuppada',
    topic: 'Dependent Co-Arising: Dynamic Feedback Loops vs. Cosmic Fate',
    subfield: 'dependent-co-arising',
    noviceExplanation:
      'Imagine a campfire: wood, oxygen, heat, and flame sustain each other right now—no cosmic deity lit it from outside, and if you pull away oxygen or fuel, the fire stops instantly. Dependent co-arising shows that suffering isn’t a curse from God or blind luck; it is a conditioned wildfire fed by craving and confusion—which means we can starve it.',
    expertDefense:
      'Grounded in *idappaccayatā* (SN 12.20), *paṭiccasamuppāda* navigates between *atthitā* and *natthitā* (SN 12.15) and between *sayaṃkata* and *paraṅkata* (SN 12.17). Far from a single rigid three-life clockwork, DN 15 and SN 12.67 reveal bidirectional *viññāṇa ↔ nāmarūpa* loops, MN 18 traces real-time perceptual escalation into *papañca*, and SN 12.23 (*Upanisā*) reverses the chain into an upward spiral of awakening.',
    socraticSequence: [
      'If *avijjā* is Link 1 of the twelve links, does DN 15 treat *avijjā* as an uncaused First Cause—or what happens when DN 15 reaches *viññāṇa* and *nāmarūpa*?',
      'In the twelvefold chain, why is the gap between *vedanā* (Link 7) and *taṇhā* (Link 8) the decisive hinge for mindfulness?',
      'How does seeing arising eliminate nihilism (*natthitā*) while seeing cessation eliminates substantialism (*atthitā*) in SN 12.15?',
    ],
    memorableAnalogy:
      'Two bamboo sheaves leaning against one another (SN 12.67): neither stands as an absolute foundation, yet pulling either one drops the whole pair.',
    commonAudienceTrap:
      'Mistaking dependent co-arising for fatalistic determinism ("everything was already caused, so I have no choice") or mystical monism ("everything is One Big Cosmic Self").',
  },
  {
    id: 'script-ayatanas',
    topic: 'The Sabba Sutta & Living Inside the Six Sense Spheres',
    subfield: 'ayatanas-dhatus',
    noviceExplanation:
      'Ask yourself: has anything ever entered your awareness except sight, sound, smell, taste, bodily touch, or a thought/mental impression? In SN 35.23, the Buddha calls those six pairs "The All." Instead of hunting for an invisible reality outside all possible experience, liberation happens right here—learning not to shoot the second arrow (SN 36.6) when sensory contact hits.',
    expertDefense:
      'The *āyatana/dhātu* framework (SN 35.23; MN 115; MN 140) establishes an internal phenomenological empiricism that avoids physicalist reductionism by including *mano* and *dhammā*, while dismissing non-cognitive metaphysical posits as *vācāvatthuka*. Phenomenologically, SN 35.82 and AN 4.45 relocate *loka* inside the fathom-long body, SN 35.28 maps *rāga–dosa–moha* combustion across all 18/36 sensory circuits, and Ud 1.10 stops proliferation at *diṭṭhe diṭṭhamattaṃ*.',
    socraticSequence: [
      'Why does including *mano* (mind) and *dhammā* (mental objects) inside "The All" prevent SN 35.23 from collapsing into crude materialism?',
      'When someone insists they know an eternal cosmic reality wholly outside all six sense spheres, what exact diagnosis does SN 35.23 apply?',
      'In SN 36.6, why does the Buddha say an instructed noble disciple still feels the *first* arrow?',
    ],
    memorableAnalogy:
      'A six-channel mixing console (eye, ear, nose, tongue, body, mind): every lived world happens across those six faders, never behind the drywall.',
    commonAudienceTrap:
      'Assuming Buddhist non-self or *Sabba Sutta* means either external physical objects don’t exist (solipsism) or physical senses are evil.',
  },
  {
    id: 'script-avyakata',
    topic: 'Why the Buddha Refused to Answer the Ten Speculative Questions',
    subfield: 'avyakata-middle-way',
    noviceExplanation:
      'Sometimes a question is just irrelevant in an emergency—like asking what wood the arrow is made of while bleeding out (MN 63). Even deeper, sometimes the question itself makes no sense—like asking whether the flame from a blown-out candle flew north, south, east, or west (MN 72). Neither "yes" nor "no" works when the question assumes a thing that isn’t there.',
    expertDefense:
      'The *avyākata* corpus integrates pragmatic triage (MN 63), semantic presupposition-failure (*na upeti*, MN 72), aggregate-deconstruction (*saṅkhāvimutta*, SN 44.1), contact-genetic critique (DN 1), and pedagogical middle-way silence (SN 44.10). Together, these refute both eternalism (*sassata*) and annihilationism (*uccheda*) without lapsing into skeptical ignorance (*amarāvikkhepa*, DN 1) or linguistic anti-realism (DN 9 *loka-sāmaññā*).',
    socraticSequence: [
      'If MN 63 only says the ten questions are unhelpful, why does MN 72 add the extinguished-fire simile—what does MN 72 prove that MN 63 didn’t?',
      'In SN 44.1, when Khemā calls the Tathāgata "immeasurable like the great ocean," how do we know she isn’t teaching union with Cosmic Brahmā?',
      'Why did the Buddha stay silent in SN 44.10 even when Vacchagotta asked directly "Is there no self?"',
    ],
    memorableAnalogy:
      'Asking "Where did your fist go when you relaxed your fingers open?"—neither north, south, vanished into cosmic void, nor surviving in fist-heaven.',
    commonAudienceTrap:
      'Either claiming "the Buddha didn’t know the answers" (naive agnosticism) or "his silence proves an ineffable cosmic Ātman" (crypto-eternalism).',
  },
];
