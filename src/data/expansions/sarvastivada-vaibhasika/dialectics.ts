import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-four-masters-time',
    title: 'The Four Vaibhāṣika Masters Dialectic on Temporality',
    subfield: 'four-masters-time',
    arcSummary:
      'Traces the four successive attempts within the Mahāvibhāṣā to distinguish past, present, and future dharmas without corrupting immutable svabhāva, showing why Vasumitra prevailed over Dharmatrāta, Ghoṣaka, and Buddhadeva.',
    synthesisTakeaway:
      'Only Vasumitra’s functional kāritra model separates temporal status from essential nature without collapsing into Sāṃkhya transformation or B-series conflation.',
    linkedConceptIds: [
      'dharmatrata-bhavanyathatva',
      'ghosaka-laksananyathatva',
      'vasumitra-avasthanyathatva',
      'buddhadeva-anyonyathatva',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Dharmatrāta’s Modal Transformation (Bhāvānyathātva)',
        thinkerOrText: 'Bhadanta Dharmatrāta (AKBh V.25)',
        claim:
          'A dharma’s substance (dravya) endures while its existential mode (bhāva) changes from future to present to past, like gold cast into a bowl or bracelet.',
        transitionWhy:
          'Rejected by Vaibhāṣikas because real changing modes on a permanent substrate duplicate Sāṃkhya pariṇāmavāda.',
      },
      {
        stepNumber: 2,
        label: 'Ghoṣaka’s Simultaneous Temporal Marks (Lakṣaṇānyathātva)',
        thinkerOrText: 'Bhadanta Ghoṣaka (AKBh V.25)',
        claim:
          'Every dharma retains all three temporal marks simultaneously while foregrounding one, like a man attached to one woman yet un-detached from others.',
        transitionWhy:
          'Rejected because co-presence of past, present, and future marks inside every moment collapses temporal distinctness (adhva-sāṃkarya).',
      },
      {
        stepNumber: 3,
        label: 'Buddhadeva’s Pure Relationalism (Anyonyathātva)',
        thinkerOrText: 'Bhadanta Buddhadeva (AKBh V.25)',
        claim:
          'Temporal labels are purely relative to preceding and succeeding dharmas, like one woman being both daughter and mother.',
        transitionWhy:
          'Rejected because relationality within a single time-period makes past, present, and future co-present inside one era.',
      },
      {
        stepNumber: 4,
        label: 'Vasumitra’s Kāritra Standard (Avasthānyathātva)',
        thinkerOrText: 'Vasumitra (AKBh V.25–26)',
        claim:
          'A dharma changes only its causal-efficacy condition (avasthā)—future prior to kāritra, present while exercising kāritra, past after kāritra—like a counter token in units, hundreds, or thousands.',
        transitionWhy:
          'Canonized as Vaibhāṣika orthodoxy, setting the exact target for Vasubandhu’s regress critique and Saṃghabhadra’s kāritra/sāmarthya rescue.',
      },
    ],
  },
  {
    id: 'chain-one-citta-to-viprayuktas',
    title: 'How the "One Citta Per Moment" Rule Generates the Viprayuktas',
    subfield: 'viprayukta-samskaras',
    arcSummary:
      'Demonstrates the internal systematic pressure forcing Vaibhāṣikas from single-thread consciousness to real disjoined forces (prāpti, samāpattis, jīvitendriya).',
    synthesisTakeaway:
      'The 14 viprayukta-saṃskāras are not arbitrary inventions—they are the structural price of rejecting both subconscious layers and ātman-substrates.',
    linkedConceptIds: ['citta-single-category', 'prapti-and-aprapti', 'asamjnika-and-samapattis'],
    steps: [
      {
        stepNumber: 1,
        label: 'Strict Single-Stream Consciousness',
        thinkerOrText: 'Abhidharmakośabhāṣya II.34',
        claim:
          'Only one citta can occur per instant in one continuum, and wholesome/unwholesome caittas cannot coexist in the same mind.',
        transitionWhy:
          'Creates an immediate puzzle: where do latent defilements or vows reside during unrelated or unconscious moments?',
      },
      {
        stepNumber: 2,
        label: 'Offloading Ownership onto Prāpti & Avijñapti',
        thinkerOrText: 'Abhidharmakośabhāṣya II.36, IV.4',
        claim:
          'Latent defilements and Nirvāṇa-disjunctions tether to the stream via prāpti/aprāpti, while moral vows endure physically via avijñapti-rūpa.',
        transitionWhy:
          'Solves waking moral transitions, but what happens when ALL consciousness stops in deep meditation or formless life?',
      },
      {
        stepNumber: 3,
        label: 'Vital Continuity & Mind-Stopping Samāpattis',
        thinkerOrText: 'Abhidharmakośabhāṣya II.42–45',
        claim:
          'Jīvitendriya sustains life without citta (in nirodha-samāpatti) and without rūpa (in ārūpya), while samāpatti forces actively hold the mind paused.',
        transitionWhy:
          'Extends disjoined realism across biology and contemplative cessation.',
      },
      {
        stepNumber: 4,
        label: 'Cosmic Grammar & Temporality',
        thinkerOrText: 'Abhidharmakośabhāṣya II.45–47',
        claim:
          'Finally, the 4 saṃskṛta-lakṣaṇas govern single-moment arising/ceasing and the 3 linguistic kāyas anchor objective meaning beyond fleeting sounds.',
        transitionWhy:
          'Completes the 14-item viprayukta architecture later challenged wholesale by Sautrāntika.',
      },
    ],
  },
  {
    id: 'chain-perception-evolution',
    title: 'From Simultaneous Causation to Direct Realism and Its Epistemic Critics',
    subfield: 'causation-epistemology',
    arcSummary:
      'Traces how Vaibhāṣika simultaneous causality supports image-less direct realism (nirākāra-pratyakṣa), how Sautrāntika attacks it, and how Saṃghabhadra and Dignāga respond.',
    synthesisTakeaway:
      'Epistemology in Indian Buddhism follows ontology: simultaneous causation yields direct realism; strict sequential causation yields representationalism.',
    linkedConceptIds: ['sahabhu-hetu-simultaneous', 'nirakara-direct-realism', 'samghabhadra-samcaya-perception'],
    steps: [
      {
        stepNumber: 1,
        label: 'Simultaneous Cooperation (Sahabhū-hetu)',
        thinkerOrText: 'Abhidharmamahāvibhāṣā ch. 16; AKBh II.50',
        claim:
          'Sense-faculty, present material object, and sensory consciousness cooperate synchronously at the same instant.',
        transitionWhy:
          'Allows present sensory contact without temporal lag.',
      },
      {
        stepNumber: 2,
        label: 'Image-Less Direct Realism (Nirākāra-pratyakṣa)',
        thinkerOrText: 'Abhidharmakośabhāṣya I.42',
        claim:
          'The translucent eye-faculty (supported by eye-consciousness) directly apprehends external material clusters without needing an internal mental copy (ākāra).',
        transitionWhy:
          'Sautrāntika counters that a cause must precede its effect, so the object has already perished before consciousness arises.',
      },
      {
        stepNumber: 3,
        label: 'Saṃghabhadra’s Saṃcaya Counter-Defense',
        thinkerOrText: 'Saṃghabhadra, Nyāyānusāra ch. 4',
        claim:
          'Imperceptible atoms assembled in a cooperative spatial array (saṃcaya) act synchronously as a genuine direct ālambana for perception.',
        transitionWhy:
          'Triggers Dignāga’s Ālambanaparīkṣā critique of both single atoms and collections, pivoting the tradition toward Yogācāra–Pramāṇa.',
      },
    ],
  },
  {
    id: 'chain-karma-from-cetana-to-vipaka',
    title: 'The Mechanics of Moral Action: Cetanā, Vijñapti, Avijñapti & Vipāka',
    subfield: 'seventy-five-dharmas',
    arcSummary:
      'Maps how a moral intention translates into manifest speech/deed, imprints unmanifest matter (avijñapti-rūpa), attaches via prāpti, and matures into avyākṛta vipāka-phala.',
    synthesisTakeaway:
      'Vaibhāṣika ethics uniquely bridges mental intentionality (cetanā) and physical inscription (avijñapti-rūpa) while keeping karmic fruits strictly morally neutral.',
    linkedConceptIds: ['avijnapti-rupa-karma', 'vipaka-hetu-concept', 'prapti-and-aprapti'],
    steps: [
      {
        stepNumber: 1,
        label: 'Mental Volition (Cetanā)',
        thinkerOrText: 'Abhidharmakośabhāṣya IV.1',
        claim:
          'Every moral act originates in cetanā (mental karma), which motivates bodily or vocal execution.',
        transitionWhy:
          'By itself, bare mental volition is purely momentary and cannot explain enduring ritual vows.',
      },
      {
        stepNumber: 2,
        label: 'Manifest Bodily & Vocal Action (Vijñapti-rūpa)',
        thinkerOrText: 'Abhidharmakośabhāṣya IV.2–3',
        claim:
          'Body-motion (shape-configuration, saṃsthāna) and speech (śabda) manifest the moral resolve publicly.',
        transitionWhy:
          'Once the spoken vow ends, how does monastic discipline continue during sleep?',
      },
      {
        stepNumber: 3,
        label: 'Unmanifest Imprint (Avijñapti-rūpa) & Prāpti',
        thinkerOrText: 'Abhidharmakośabhāṣya IV.4–12',
        claim:
          'Strong vijñapti generates an enduring, non-obstructive physical stream (avijñapti-rūpa) supported by the four elements and linked via prāpti.',
        transitionWhy:
          'Preserves karmic/vow accumulation independently of fluctuating waking thoughts.',
      },
      {
        stepNumber: 4,
        label: 'Heterogeneous Maturation (Vipāka-phala)',
        thinkerOrText: 'Abhidharmakośabhāṣya II.54b–57',
        claim:
          'Across lifetimes, morally active karma ripens via vipāka-hetu into morally indeterminate (avyākṛta) sentient rebirth conditions (body, sense-organs, lifespan), while external worlds arise as collective adhipati-phala.',
        transitionWhy:
          'Ensures moral justice without making suffering itself a moral sin or pleasure itself a moral virtue.',
      },
    ],
  },
  {
    id: 'chain-atom-to-macro-world',
    title: 'Atomic Mereology: From Partless Paramāṇu to Conventional Macro-Objects',
    subfield: 'causation-epistemology',
    arcSummary:
      'Tracks Vaibhāṣika physicalism from the minimal 8-dravya molecular octad and 7-atom non-contact clustering up to macro-objects dismissed as prajñapti-sat.',
    synthesisTakeaway:
      'Macro-objects are conventional aggregations (prajñapti-sat), yet their real building blocks are structured, non-touching atomic clusters held together by wind-element.',
    linkedConceptIds: ['paramanu-atomism', 'dravya-vs-prajnapti', 'rupa-eleven-taxonomy'],
    steps: [
      {
        stepNumber: 1,
        label: 'Partless Elemental Real (Dravya-paramāṇu)',
        thinkerOrText: 'Abhidharmakośabhāṣya I.43, II.22',
        claim:
          'Physical division terminates at the partless paramāṇu, possessing a single irreducible svalakṣaṇa (earth-solidity, color, etc.).',
        transitionWhy:
          'Yet no isolated single-element atom ever exists alone in nature.',
      },
      {
        stepNumber: 2,
        label: 'The Minimal Eight-Dravya Octad (Saṃghāta-paramāṇu)',
        thinkerOrText: 'Abhidharmakośabhāṣya II.22',
        claim:
          'In kāma-dhātu, the smallest physical unit inseparably fuses 4 mahābhūtas + 4 derived qualities (color, odor, taste, touch), expanding to 9 or 10 in sense organs.',
        transitionWhy:
          'Still invisible singly, these units must aggregate spatially to form tangible objects.',
      },
      {
        stepNumber: 3,
        label: 'Seven-Atom Non-Contact Spatial Array (Aṇu)',
        thinkerOrText: 'Abhidharmamahāvibhāṣā ch. 132; AKBh I.43',
        claim:
          'Six atoms cluster symmetrically around one central atom without touching (asparśana), bound by vāyu-dhātu.',
        transitionWhy:
          'Avoids spatial collapse while grounding perceived solidity and shape.',
      },
      {
        stepNumber: 4,
        label: 'Conventional Macro-Objects (Prajñapti-sat)',
        thinkerOrText: 'Abhidharmakośabhāṣya VI.4',
        claim:
          'Chariots, jars, and mountains are nominal designations (prajñapti-sat) superimposed upon massive dynamic arrays of atomic dravyas.',
        transitionWhy:
          'Resolves everyday physical perception without reifying macro-wholes.',
      },
    ],
  },
  {
    id: 'chain-defilement-to-visamyoga',
    title: 'Soteriological Architecture: From 98 Anuśayas to Plural Pratisaṃkhyā-nirodha',
    subfield: 'seventy-five-dharmas',
    arcSummary:
      'Follows the complete Vaibhāṣika liberation sequence from universal latent defilements (sarvatraga-hetu) through the 16-moment darśana-mārga to prāpti of Nirvāṇa.',
    synthesisTakeaway:
      'Liberation is not an ontological erasure of dharmas, nor merging into a single One—it is the permanent severance of defilement-prāptis and acquisition of plural disjunctions.',
    linkedConceptIds: ['klesa-ninety-eight-anusayas', 'darshana-marga-sixteen-moments', 'three-asamskrtas'],
    steps: [
      {
        stepNumber: 1,
        label: 'Pervasive Web of 98 Anuśayas & Sarvatraga-hetu',
        thinkerOrText: 'Abhidharmakośabhāṣya V.1–12',
        claim:
          'Ninety-eight fundamental defilements remain tethered to the worldling’s continuum via prāpti, cross-fertilizing each other via sarvatraga-hetu.',
        transitionWhy:
          'Ordinary virtue suppresses manifest kleśas temporarily without cutting their prāpti.',
      },
      {
        stepNumber: 2,
        label: 'Sixteen-Moment Path of Seeing (Darśana-mārga)',
        thinkerOrText: 'Abhidharmakośabhāṣya VI.25–30',
        claim:
          'Pure wisdom progressively penetrates the Four Noble Truths across 8 kṣāntis and 8 jñānas, severing the prāptis of 88 vision-abandoned anuśayas.',
        transitionWhy:
          'The remaining 10 emotional anuśayas require sustained meditative cultivation.',
      },
      {
        stepNumber: 3,
        label: 'Path of Cultivation (Bhāvanā-mārga) & Vajropama-samādhi',
        thinkerOrText: 'Abhidharmakośabhāṣya VI.44–45',
        claim:
          'Through the diamond-like concentration, the practitioner permanently severs the final prāptis of subtle attachment and ignorance.',
        transitionWhy:
          'Completes total disjunction from all impure bonds.',
      },
      {
        stepNumber: 4,
        label: 'Acquisition of Pratisaṃkhyā-nirodha (Visaṃyoga-phala)',
        thinkerOrText: 'Abhidharmakośabhāṣya I.6, II.55',
        claim:
          'At each severance step, the practitioner acquires prāpti of the corresponding unconditioned pratisaṃkhyā-nirodha, culminating in Arhatship and kṣayajñāna.',
        transitionWhy:
          'Explains graded spiritual progress without turning unconditioned Nirvāṇa into a created product.',
      },
    ],
  },
  {
    id: 'chain-samghabhadra-rescue-arc',
    title: 'Saṃghabhadra’s Five-Pronged Counter-Offensive Against Vasubandhu',
    subfield: 'samghabhadra-defense',
    arcSummary:
      'Organizes Saṃghabhadra’s interlocking responses in the Nyāyānusāra rescuing kāritra, prāpti, avijñapti, objectless-cognition defense, and atomic perception.',
    synthesisTakeaway:
      'Saṃghabhadra rescues Vaibhāṣika realism by replacing coarse Mahāvibhāṣā assertions with razor-sharp relational distinctions (kāritra/sāmarthya, saṃcaya, nāma-kāya referents).',
    linkedConceptIds: [
      'samghabhadra-nyayanusara-project',
      'samghabhadra-karitra-no-regress',
      'samghabhadra-bija-critique',
      'samghabhadra-samcaya-perception',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Splitting Kāritra from Sāmarthya',
        thinkerOrText: 'Nyāyānusāra ch. 52',
        claim:
          'Presentness equals fruit-projecting kāritra alone; auxiliary conditioning (sāmarthya) operates across past and future.',
        transitionWhy:
          'Defuses Vasubandhu’s objection that past/future dharmas are causally dead.',
      },
      {
        stepNumber: 2,
        label: 'De-Substantializing Meta-Kāritra',
        thinkerOrText: 'Nyāyānusāra ch. 52',
        claim:
          'Kāritra is the dharma itself in relational fruit-projection, not a 76th entity requiring a second kāritra.',
        transitionWhy:
          'Blocks Vasubandhu’s infinite regress argument.',
      },
      {
        stepNumber: 3,
        label: 'The Bīja Trilemma Against Sautrāntika',
        thinkerOrText: 'Nyāyānusāra ch. 12, 18',
        claim:
          'Mental seeds are either contradictory (inside wholesome mind), redundant (disguised prāpti), or causally impotent (mere prajñapti).',
        transitionWhy:
          'Turns Ockham’s razor back against Vasubandhu and Śrīlāta.',
      },
      {
        stepNumber: 4,
        label: 'Saṃcaya & Nāma-kāya Semantics',
        thinkerOrText: 'Nyāyānusāra ch. 4, 50–51',
        claim:
          'Real atomic arrays ground direct perception, while real nāma-kāyas and constituent dravyas ground apparent cognitions of non-existents.',
        transitionWhy:
          'Restores seamless epistemological consistency to Vaibhāṣika direct realism.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-past-karma-vipaka',
    title: 'The Karmic-Maturation Argument for Past Existence',
    subfield: 'sarvam-asti',
    proponent: 'Kaśmīra Vaibhāṣika',
    sourceWork: 'Abhidharmakośabhāṣya V.25; Vijñānakāya ch. 1',
    premises: [
      'P1: Moral actions (karma) performed in the past produce pleasant or painful maturation fruits (vipāka-phala) long after the moment of action has passed.',
      'P2: A non-existent entity (atyanta-asat) possesses zero causal power and cannot generate an actual present effect.',
      'P3: Vaibhāṣika rejects both an eternal ātman and unacknowledged covert mental repositories outside the six consciousnesses.',
    ],
    bridgeRule:
      'If a past deed causes a future maturation without an eternal self or present seed-substance, the past deed itself must remain substantively real.',
    conclusion:
      'Therefore, past karmic dharmas exist substantially (asti) across time.',
    steelmanVersion:
      'Causation across temporal distance demands an ontologically real truthmaker/bearer; denying past reality leaves presentists invoking mysterious "potencies" (bīja) that carry karmic specificity without any distinct material or mental substrate.',
    classicObjection:
      'Sautrāntika replies (AKBh V.25) that the past deed does not directly leap across time; it initiates a distinctive continuous transformation in the mental stream (santati-pariṇāma-viśeṣa) culminating in the present fruit.',
    counterReply:
      'Saṃghabhadra responds that "distinctive transformation of a continuum" is either a mere conventional label (prajñapti)—which cannot explain specific karmic efficacy—or a hidden real quality attached to the stream, collapsing back into prāpti and sarvam asti.',
    seminarDebateMove:
      'Challenge presentists to explain how a morally neutral mind-moment at t₅₀₀ physically or mentally encodes the moral valence of a deed at t₁ without smuggling in an enduring entity.',
    teachingAnalogy:
      'Like a mortgage contract signed ten years ago: the ink dried a decade ago, yet the legal obligation must still hold reality today if the bank can lawfully foreclose.',
  },
  {
    id: 'arg-jivitendriya-viprayukta',
    title: 'Proof that Vital Life-Force (Jīvitendriya) Is a Viprayukta-saṃskāra',
    subfield: 'viprayukta-samskaras',
    proponent: 'Vaibhāṣika School',
    sourceWork: 'Abhidharmakośabhāṣya II.45a; Nyāyānusāra ch. 13',
    premises: [
      'P1: Sentient life-duration (āyus / jīvitendriya) persists uninterruptedly in beings reborn in the formless realm (ārūpya-dhātu), where physical rūpa is completely absent.',
      'P2: Sentient life-duration also persists uninterruptedly in an Ārya absorbed in cessation attainment (nirodha-samāpatti), where all citta and caittas have ceased.',
      'P3: Every conditioned real must be either rūpa, citta/caitta, or cittaviprayukta-saṃskāra.',
    ],
    bridgeRule:
      'Whatever endures in the absence of both matter (ārūpya) and mind (nirodha-samāpatti) cannot be identical with either matter or mind.',
    conclusion:
      'Therefore, jīvitendriya is a real conditioned dharma disjoined from mind and matter (cittaviprayukta-saṃskāra).',
    steelmanVersion:
      'Biological/karmic lifespan cannot reduce exclusively to physical homeostasis (since ārūpya beings lack bodies) nor exclusively to active consciousness (since deep cessation suspends consciousness without killing the yogi).',
    classicObjection:
      'Sautrāntika argues (AKBh II.45a) that life-span is merely the karmically projected duration-limit (sthiti-kāla) of the skandha-continuum in each realm—requiring no extra substance beyond the skandhas’ own momentum.',
    counterReply:
      'Saṃghabhadra asks what prevents that momentum from expiring instantly at any single kṣaṇa during nirodha-samāpatti, when consciousness is absent and physical heat depends on karmic upkeep—insisting a real regulatory factor (āyus) sustains warmth and consciousness-reentry.',
    seminarDebateMove:
      'Ask students: "In a coma or deep meditative cessation where cortical awareness stops, what makes the body a living continuum rather than a warm corpse?"',
    teachingAnalogy:
      'Like the preset timer on a circuit that keeps running even while both the display screen (mind) and speaker hardware (rūpa in ārūpya) are unplugged.',
  },
  {
    id: 'arg-plural-pratisan-nirodha',
    title: 'Proof that Pratisaṃkhyā-nirodha (Nirvāṇa) Is Plural, Not One',
    subfield: 'seventy-five-dharmas',
    proponent: 'Kaśmīra Vaibhāṣika',
    sourceWork: 'Abhidharmakośabhāṣya I.6, II.55',
    premises: [
      'P1: Pratisaṃkhyā-nirodha is defined as disjunction (visaṃyoga) from impure dharmas achieved via discriminative insight.',
      'P2: Practitioners abandon defilements gradually in distinct stages (first vision-abandoned defilements of suffering, then origin, etc., and later cultivation-abandoned defilements).',
      'P3: If there existed only one single undivided pratisaṃkhyā-nirodha for all impure dharmas, attaining that one disjunction at the first moment of Stream-Entry would mean possessing disjunction from all defilements simultaneously.',
    ],
    bridgeRule:
      'Gradual, non-simultaneous attainment of disjunctions entails a real plurality of disjunction-realities corresponding to distinct severed bonds.',
    conclusion:
      'Therefore, there are as many pratisaṃkhyā-nirodha dharmas as there are distinct defilement-bonds (saṃyoga-vastu).',
    steelmanVersion:
      'Vaibhāṣika prevents "unconditioned" from turning into an undifferentiated Vedāntic monism: liberation is precision-targeted freedom-from-specific-suffering-causes, preserving real soteriological differentiation between a Stream-Winner and an Arhat.',
    classicObjection:
      'Critics (and Mahāyāna/Theravāda monists) object that an unconditioned dharma lacking parts or causes should be unitary, and that what comes in stages is merely the practitioner’s progressive realization, not multiple Nirvāṇas.',
    counterReply:
      'Vaibhāṣikas distinguish the unconditioned dravya from its prāpti: precisely because pratisaṃkhyā-nirodha is literally the disjunction-of-bond-X, a disjunction from greed cannot be numerically identical with a disjunction from ignorance—otherwise one prāpti would unlock both.',
    seminarDebateMove:
      'Contrast "One monolithic Nirvāṇa" (Theravāda Nibbāna) with "Many precision Nirvāṇas" (Vaibhāṣika pratisaṃkhyā-nirodhas)—showing how analytical pluralism governs even the unconditioned.',
    teachingAnalogy:
      'Like handcuffs on ten prisoners: unlocking the left cuff (greed) is a distinct release from unlocking the right cuff (delusion), even though freedom itself is unconditioned.',
  },
  {
    id: 'arg-sautrantika-no-avijnapti',
    title: 'Debate Over Unmanifest Moral Matter (Avijñapti-rūpa)',
    subfield: 'seventy-five-dharmas',
    proponent: 'Vaibhāṣika vs. Vasubandhu (Sautrāntika)',
    sourceWork: 'Abhidharmakośabhāṣya IV.4–12; Nyāyānusāra ch. 35–36',
    premises: [
      'P1 (Vaibhāṣika): The sūtras teach that a monastic’s moral merit grows even while asleep or distracted, and speak of non-material/invisible yet bodily/vocal karmic streams (avijñapti).',
      'P2 (Vaibhāṣika): During deep distraction or sleep, wholesome cetanā is not consciously present; hence an ongoing non-mental physical-moral dharma (avijñapti-rūpa) must endure in dependence on the four elements.',
      'P3 (Sautrāntika Reply): Matter (rūpa) is defined by spatial obstruction (pratighāta) and is inherently morally indeterminate; calling something both "non-obstructive" and "morally wholesome matter" is self-contradictory.',
    ],
    bridgeRule:
      'Either moral vows persist as subtle non-obstructive matter (Vaibhāṣika), or they persist as subtle non-forgetting mental seeds/dispositions (Sautrāntika).',
    conclusion:
      'Vaibhāṣika affirms avijñapti-rūpa as the 11th rūpa, whereas Sautrāntika reduces it to a mental vow-seed (cetanā-vāsanā).',
    steelmanVersion:
      'Vaibhāṣika anticipates embodied habit/disposition ethics: a deeply taken vow physically alters the organism’s embodied trajectory independently of moment-to-moment conscious deliberation.',
    classicObjection:
      'Vasubandhu asks (AKBh IV.4): if avijñapti-rūpa depends on the four great elements of the body, how can a meditative avijñapti arise in anāsrava-samādhi or persist when elements shift moment by moment without new manifest action?',
    counterReply:
      'Saṃghabhadra answers that the initial intense bodily/vocal vijñapti acts as an unprecedented generative cause establishing an ongoing sabhāga-hetu stream of subtle elemental derivatives—just as a struck bell keeps vibrating silently in its molecular lattice.',
    seminarDebateMove:
      'Ask: "If you make a solemn vow and fall asleep, is your vow physical/embodied (Vaibhāṣika) or purely a subconscious cognitive trace (Sautrāntika)?"',
    teachingAnalogy:
      'A signed legal contract sealed in wax (avijñapti-rūpa) vs. an ongoing mental memory of having promised (Sautrāntika).',
  },
  {
    id: 'arg-linguistic-kayas-vs-sound',
    title: 'Argument for Nāma-Pada-Vyañjana-kāyas as Non-Acoustic Reals',
    subfield: 'viprayukta-samskaras',
    proponent: 'Kaśmīra Vaibhāṣika',
    sourceWork: 'Abhidharmakośabhāṣya II.47; Nyāyānusāra ch. 14',
    premises: [
      'P1: Spoken sound (śabda) consists of momentary vibrations arising and vanishing phoneme by phoneme; no two syllables of the word "dharma" coexist simultaneously as sound.',
      'P2: Yet listeners grasp unified words (nāma-kāya) and complete sentences (pada-kāya) conveying stable, shared semantic meanings—above all, the Buddha’s Dharma.',
      'P3: Mere fleeting meaningless noises (like wind or thunder) possess śabda without conveying semantic nāma-pada-vyañjana.',
    ],
    bridgeRule:
      'If semantic wholes cannot be assembled out of vanished sounds alone and are absent from non-linguistic noise, semantic structures must be distinct non-acoustic realities manifested by sound.',
    conclusion:
      'Therefore, nāma-kāya, pada-kāya, and vyañjana-kāya are real cittaviprayukta-saṃskāras.',
    steelmanVersion:
      'Vaibhāṣika distinguishes physical acoustic tokens from abstract semantic propositions/lexemes—avoiding naive behaviorist reduction of meaning to mere air pressure waves.',
    classicObjection:
      'Sautrāntika argues (AKBh II.47) that meaning arises strictly from human linguistic convention (saṃketa) associating sequential sound-memories in the listener’s mind, needing no floating metaphysical word-entities.',
    counterReply:
      'Saṃghabhadra replies that convention itself requires already-individuated linguistic units (vyañjana/nāma) to be agreed upon—and without real nāma-kāyas, even "Buddhavacana" would dissolve into transient physical sound.',
    seminarDebateMove:
      'Compare this directly to modern analytic debates between semantic Platonists (Fregean propositions) and nominalists/pragmatists!',
    teachingAnalogy:
      'Sheet music notes (nāma-pada-vyañjana) manifested by transient piano air-vibrations (śabda).',
  },
  {
    id: 'arg-caksuh-pasyati',
    title: 'The "Eye Sees" (Cakṣuḥ Paśyati) vs. "Consciousness Sees" Argument',
    subfield: 'causation-epistemology',
    proponent: 'Kaśmīra Vaibhāṣika vs. Vijñānavādin (Dharmatrāta) / Sautrāntika',
    sourceWork: 'Abhidharmakośabhāṣya I.42',
    premises: [
      'P1 (Vaibhāṣika): Consciousness (vijñāna) is non-obstructive (apratigha) and cannot be physically blocked by opaque walls or eyelids.',
      'P2 (Vaibhāṣika): Yet closing one’s eyelids or placing a brick wall in front of the face immediately prevents seeing external forms.',
      'P3 (Vaibhāṣika): Furthermore, canonical sūtras explicitly declare: "Seeing visible forms with the eye (cakṣuṣā rūpāṇi dṛṣṭvā)."',
    ],
    bridgeRule:
      'Whatever is physically obstructed by opaque barriers in vision—and named instrumentally by Scripture—must be the actual physical locus of seeing.',
    conclusion:
      'Therefore, the translucent physical eye-faculty (cakṣur-indriya), supported by eye-consciousness, is what sees.',
    steelmanVersion:
      'Vaibhāṣika highlights the irreducible embodiment of perception: seeing is not a disembodied mental projection happening inside consciousness, because physical occlusion directly governs sensory access.',
    classicObjection:
      'Dharmatrāta objects that consciousness sees because an eye in a dead body or distracted moment does not see; Vasubandhu (Sautrāntika) objects that both sides are trapped in grammatical reification—nobody "sees" as an agent; visual consciousness simply arises dependent on eye and form.',
    counterReply:
      'Vaibhāṣikas answer Dharmatrāta by conceding the eye sees ONLY when accompanied by eye-consciousness (just as a lamp burns only with oil and wick), while rejecting Vasubandhu’s reductionism as eroding the distinct causal roles of the six sense-faculties.',
    seminarDebateMove:
      'Use Vasubandhu’s punchline ("Who eats space?") to illustrate the transition from substance/faculty Abhidharma to pure process-Buddhism.',
    teachingAnalogy:
      'A telescope lens blocked by a lens cap: the cap blocks the physical glass (eye), not the astronomer’s attention (consciousness).',
  },
  {
    id: 'arg-samghabhadra-bija-trilemma',
    title: 'Saṃghabhadra’s Trilemma Against Sautrāntika Mental Seeds (Bīja)',
    subfield: 'samghabhadra-defense',
    proponent: 'Saṃghabhadra',
    sourceWork: 'Abhidharmanyāyānusāra (T 1562, ch. 12, 18, 50)',
    premises: [
      'P1: Suppose an unliberated person’s mind is currently wholesome (kuśala) while possessing the latent "seed" (bīja / anudhātu) of greed.',
      'P2: Either this bīja is (a) identical with the wholesome citta, (b) a real entity distinct from the wholesome citta, or (c) a sheer conceptual fiction (prajñapti-sat).',
      'P3: Option (a) makes a wholesome mind simultaneously unwholesome; Option (b) merely renames prāpti; Option (c) renders karmic seeds causally impotent.',
    ],
    bridgeRule:
      'Every exhaustive ontological interpretation of Sautrāntika bīja yields either contradiction, hidden Vaibhāṣika realism, or causal impotence.',
    conclusion:
      'Therefore, Sautrāntika bīja/anudhātu fails as an alternative to Vaibhāṣika prāpti and sarvam asti.',
    steelmanVersion:
      'Saṃghabhadra exposes the fatal ontological ambiguity of early Sautrāntika nominalism: you cannot invoke "potentialities" to explain real future effects while denying those potentialities any real ontological status.',
    classicObjection:
      'Sautrāntikas protest that a seed is neither a separate substance nor an inherent contradiction—it is simply the present wholesome mind’s causal lineage-capacity (śakti) conditioned by prior defiled acts.',
    counterReply:
      'Saṃghabhadra presses: if that "lineage-capacity" is real and distinct from the wholesome quality, give it its proper dharma classification (viprayukta-saṃskāra); calling it a mere metaphor leaves you unable to explain how an Arhat’s stream differs from a worldling’s.',
    seminarDebateMove:
      'Point out that Yogācāra essentially conceded Saṃghabhadra’s point against Sautrāntika—solving horn (a) by moving seeds out of wholesome citta into a morally neutral eighth consciousness (ālayavijñāna)!',
    teachingAnalogy:
      'Refusing to admit an invisible tether (prāpti) while insisting an invisible "potentiality-footprint" sits inside your shoe.',
  },
  {
    id: 'arg-vasumitra-vs-other-three',
    title: 'Why Vasumitra’s Kāritra Prevails Over the Other Three Temporal Models',
    subfield: 'four-masters-time',
    proponent: 'Kaśmīra Vaibhāṣika Orthodoxy',
    sourceWork: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25–26',
    premises: [
      'P1: Any viable Sarvāstivāda account of time must keep dravya/svabhāva constant while keeping past, present, and future mutually distinct.',
      'P2: Dharmatrāta alters qualitative bhāva (collapsing into Sāṃkhya transformation); Ghoṣaka keeps all three lakṣaṇas present (conflating the three times); Buddhadeva makes time purely relative (making all three times co-present).',
      'P3: Vasumitra defines presentness solely by active kāritra (like a counter token’s column position), leaving svabhāva untouched and keeping the three times strictly non-overlapping.',
    ],
    bridgeRule:
      'Only a non-qualitative, non-relative functional criterion (kāritra) avoids both substantial alteration and temporal conflation.',
    conclusion:
      'Therefore, Vasumitra’s avasthānyathātva is the coherent standard among the four Vaibhāṣika temporal theories.',
    steelmanVersion:
      'Even Vasubandhu—before launching his Sautrāntika demolition—acknowledges Vasumitra’s model as philosophically the cleanest formulation inside the pan-temporalist paradigm.',
    classicObjection:
      'Vasubandhu objects (AKBh V.26–27) that kāritra itself must be either identical with svabhāva (making everything eternally present) or distinct (generating infinite regress of kāritras).',
    counterReply:
      'Saṃghabhadra replies (Nyāyānusāra ch. 52) that kāritra is the dharma’s relational moment of fruit-projection (phalākṣepa) when conditions assemble—neither a separate dravya nor an eternal property.',
    seminarDebateMove:
      'Have students roleplay the four masters in a round-table debate to see how each master avoids the previous master’s mistake yet triggers a new one.',
    teachingAnalogy:
      'Four watchmakers trying to make a constant gear tell past, present, and future: only Vasumitra focuses on when the gear is actively engaged in the escapement.',
  },
  {
    id: 'arg-nirakara-vs-sakara',
    title: 'Direct Realism (Nirākāra) vs. Representationalism (Sākāra)',
    subfield: 'causation-epistemology',
    proponent: 'Vaibhāṣika / Saṃghabhadra vs. Sautrāntika',
    sourceWork: 'Abhidharmakośabhāṣya I.42, IX; Nyāyānusāra ch. 4',
    premises: [
      'P1 (Vaibhāṣika): Genuine perceptual knowledge (pratyakṣa) must directly apprehend external physical realities as its immediate ālambana.',
      'P2 (Sautrāntika): Cause always precedes effect; thus external matter at t₁ perishes before visual consciousness arises at t₂, leaving only a mental likeness (ākāra) directly apprehended.',
      'P3 (Vaibhāṣika Reply): Because sahabhū-hetu allows synchronous causal cooperation at t₁, external object-aggregates and sense-consciousness co-occur directly without any intervening ākāra.',
    ],
    bridgeRule:
      'If synchronous cooperation grounds direct objecthood, representationalism is both unnecessary and epistemically fatal (trapping the mind behind an inner veil).',
    conclusion:
      'Therefore, external perception is direct and image-less (nirākāra-pratyakṣa).',
    steelmanVersion:
      'Vaibhāṣika articulates the classic philosophical objection to Lockean/Sautrāntika veil-of-perception representationalism: if you only ever experience inner ākāras, you can never non-circularly prove that external atoms resemble them—opening the floodgates straight to Yogācāra idealism!',
    classicObjection:
      'Sautrāntikas press the perceptual illusion and dream objection: in dreams or double-moon illusions, a mental ākāra clearly appears even with no present external object, proving cognition’s immediate object is always internal.',
    counterReply:
      'Saṃghabhadra replies that dreams belong to non-sensory manovijñāna recombining real past sensory dharmas, whereas waking sensory pratyakṣa remains directly anchored in real present saṃcaya aggregates.',
    seminarDebateMove:
      'Note the prophetic irony: Vaibhāṣika warned that Sautrāntika sākāra representationalism leads straight to idealism—and historically Vasubandhu walked that exact bridge from AKBh (Sautrāntika) to Viṃśatikā (Yogācāra)!',
    teachingAnalogy:
      'Looking through clean glass directly at a tree (Vaibhāṣika) vs. inferring a vanished tree from a Polaroid photo developed a second later (Sautrāntika).',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-temporal-diagnosis',
    title: 'Protocol for Diagnosing Temporal Arguments in Sarvāstivāda Debates',
    subfield: 'sarvam-asti',
    purpose:
      'To distinguish orthodox Vasumitra/Saṃghabhadra positions from Dharmatrāta, Ghoṣaka, Buddhadeva, and Sautrāntika presentism when analyzing any Buddhist text on time.',
    steps: [
      {
        phase: '1. Check Ontology of Past & Future',
        operation:
          'Ask whether past and future dharmas exist substantially (dravya-sat). If NO → Sautrāntika/Vibhajyavāda/Theravāda presentism. If YES → Sarvāstivāda.',
        edgeCaseFailure:
          'Assuming "past exists" means past composite pots or persons exist—only ultimate dharmas exist pan-temporally.',
      },
      {
        phase: '2. Identify the Temporal Differentiator',
        operation:
          'Check what distinguishes the three times: changing quality (bhāva → Dharmatrāta), co-present marks (lakṣaṇa → Ghoṣaka), pure relativity (anyonya → Buddhadeva), or causal efficacy (kāritra/avasthā → Vasumitra).',
        edgeCaseFailure:
          'Confusing Dharmatrāta’s modal alteration with Vasumitra’s functional condition.',
      },
      {
        phase: '3. Apply the Asaṃskṛta Filter',
        operation:
          'Verify whether the dharma in question is conditioned (72 saṃskṛtas) or unconditioned (3 asaṃskṛtas). Unconditioned dharmas never enter the three times or exercise kāritra.',
        edgeCaseFailure:
          'Treating Nirvāṇa (pratisaṃkhyā-nirodha) as "present" when someone attains it—only its prāpti enters time.',
      },
      {
        phase: '4. Apply Saṃghabhadra’s Kāritra/Sāmarthya Split',
        operation:
          'If a past or future dharma acts as an ālambana of memory or assists karma, classify that non-present conditioning as sāmarthya (capacity), reserving kāritra strictly for present fruit-projection.',
        edgeCaseFailure:
          'Assuming Saṃghabhadra denies past dharmas any conditioning role whatsoever.',
      },
    ],
    workedCase: {
      scenario:
        'A passage claims: "Yesterday’s wholesome offering has no present kāritra, yet it still exists as a real dharma and exerts sāmarthya toward today’s recollection."',
      diagnosis:
        'This is strictly Neo-Vaibhāṣika (Saṃghabhadra’s Nyāyānusāra): it preserves Vasumitra’s criterion (past = ceased kāritra) while deploying Saṃghabhadra’s distinction (sāmarthya still allows a past dharma to function as an ālambana of memory).',
    },
    applyInDebateOrTeaching:
      'Use this 4-step lens whenever grading seminar papers or reading Mahāvibhāṣā/Kośa passages on temporality.',
  },
  {
    id: 'protocol-six-hetu-mapper',
    title: 'Protocol for Mapping Any Causal Episode onto Six Hetus & Four Pratyayas',
    subfield: 'causation-epistemology',
    purpose:
      'To accurately assign all applicable causes (ṣaḍ-hetu), conditions (catvāraḥ pratyayāḥ), and fruits (pañca-phala) for physical, mental, and karmic events.',
    steps: [
      {
        phase: '1. Determine Synchronous vs. Diachronic Axis',
        operation:
          'Check co-arising items at the exact same kṣaṇa: assign sahabhū-hetu (plus saṃprayuktaka-hetu if citta and caittas share 5 equalities), yielding puruṣakāra-phala.',
        edgeCaseFailure:
          'Marking the 4 mahābhūtas as saṃprayuktaka-hetu—physical elements are sahabhū only, never saṃprayuktaka.',
      },
      {
        phase: '2. Trace Homogeneous Continuity',
        operation:
          'Check immediately preceding or past dharmas of the same moral species and realm (bhūmi): assign sabhāga-hetu (and sarvatraga-hetu if among the 11 universal anuśayas), yielding niṣyanda-phala.',
        edgeCaseFailure:
          'Forgetting that anāsrava (supramundane) dharmas transcend bhūmi limits in sabhāga-hetu.',
      },
      {
        phase: '3. Check Moral-Retributive Asymmetry',
        operation:
          'If an akuśala or sāsrava kuśala dharma produces a morally neutral (avyākṛta) sentient rebirth trait or sensation, assign vipāka-hetu → vipāka-phala.',
        edgeCaseFailure:
          'Assigning vipāka-phala to external rocks/environments (which are adhipati-phala) or treating avyākṛta minds as vipāka-hetu.',
      },
      {
        phase: '4. Assign the Four Pratyayas & Kāraṇa-hetu',
        operation:
          'Add kāraṇa-hetu (all other dharmas → adhipati-pratyaya → adhipati-phala). Then check condition counts: 4 pratyayas for citta/caittas; 3 for the 2 samāpattis (no ālambana); 2 for rūpa/other viprayuktas.',
        edgeCaseFailure:
          'Including the effect dharma X itself inside X’s kāraṇa-hetu ("svato ’nye" excludes self-causation).',
      },
    ],
    workedCase: {
      scenario:
        'A moment of painful bodily feeling (duḥkha-vedanā) arises in eye-consciousness upon seeing an unpleasant form, conditioned by past unwholesome karma.',
      diagnosis:
        'Synchronously, duḥkha-vedanā and cakṣur-vijñāna share sahabhū-hetu and saṃprayuktaka-hetu (5 equalities → puruṣakāra-phala). Diachronically, past unpleasant-maturation karma acts as vipāka-hetu (if the feeling is avyākṛta vipāka → vipāka-phala), while prior similar neutral feelings act as sabhāga-hetu (niṣyanda-phala). All 4 pratyayas operate: 5 hetus (hetu-pratyaya), prior citta (samanantara), visible form (ālambana), and eye-faculty + everything non-obstructing (adhipati / kāraṇa-hetu).',
    },
    applyInDebateOrTeaching:
      'Have students work through one sensory perception episode step by step to see how all six causes and four conditions converge on a single kṣaṇa.',
  },
  {
    id: 'protocol-caitta-builder',
    title: 'Protocol for Assembling a Valid Vaibhāṣika Mind-Moment (Citta-Caitta Cluster)',
    subfield: 'seventy-five-dharmas',
    purpose:
      'To verify which of the 46 caittas can and must co-exist in any specific moral or meditative mental state without violating Vaibhāṣika exclusion rules.',
    steps: [
      {
        phase: '1. Lock in the Base 11 (1 Citta + 10 Mahābhūmika)',
        operation:
          'Always begin with 1 citta and all 10 universal mahābhūmikas (vedanā, cetanā, saṃjñā, chanda, sparśa, mati/prajñā, smṛti, manaskāra, adhimokṣa, samādhi).',
        edgeCaseFailure:
          'Omitting smṛti, samādhi, or prajñā from unwholesome minds—in Sarvāstivāda, all three are neutral universals.',
      },
      {
        phase: '2. Add Moral-Class Mahābhūmikas',
        operation:
          'If wholesome, add all 10 kuśala-mahābhūmikas. If defiled-neutral (nivṛtāvyākṛta), add the 6 kleśa-mahābhūmikas. If unwholesome (akuśala), add the 6 kleśa-mahābhūmikas PLUS the 2 akuśala-mahābhūmikas.',
        edgeCaseFailure:
          'Adding the 2 akuśala-mahābhūmikas (āhrīkya, anapatrāpya) to upper-realm defiled-neutral states, or forgetting that kuśala and kleśa factors never mix.',
      },
      {
        phase: '3. Filter Realm-Specific & Variable Factors (Aniyata & Parītta)',
        operation:
          'In kāma-dhātu / 1st dhyāna, include vitarka and vicāra (which co-exist in Vaibhāṣika). Check whether any single parītta-kleśa-bhūmika (anger, envy, etc.) applies—strictly in manovijñāna and never two parīttas simultaneously.',
        edgeCaseFailure:
          'Allowing rāga and pratigha—or two parītta-kleśas like anger and envy—to co-occur in the same single kṣaṇa.',
      },
      {
        phase: '4. Attach Co-Arising Viprayukta Frame',
        operation:
          'Remember that every conditioned mental dharma arises accompanied by its 4 primary + 4 secondary saṃskṛta-lakṣaṇas (and appropriate prāptis).',
        edgeCaseFailure:
          'Confusing caittas (which share ālambana with citta) with viprayuktas (which are non-intentional).',
      },
    ],
    workedCase: {
      scenario:
        'A practitioner in kāma-dhātu experiences a pure wholesome moment of compassion free from sloth or regret.',
      diagnosis:
        'The cluster contains 23 intentional mental items: 1 citta + 10 mahābhūmikas + 10 kuśala-mahābhūmikas (including avihiṃsā, adveṣa, alobha) + vitarka + vicāra (optional/standard in kāma-dhātu wholesome mind, totaling 22 caittas + 1 citta = 23). Zero kleśa/akuśala/parītta factors appear.',
    },
    applyInDebateOrTeaching:
      'Compare this 23-item minimal kāma-dhātu wholesome cluster directly with Theravāda’s minimal kāma-sobhana cluster to highlight taxonomic precision.',
  },
  {
    id: 'protocol-viprayukta-necessity-test',
    title: 'Protocol for Adjudicating Vaibhāṣika Viprayuktas vs. Sautrāntika Reductions',
    subfield: 'viprayukta-samskaras',
    purpose:
      'To test why Vaibhāṣikas posit each of the 14 viprayukta-saṃskāras as a real dravya and how Sautrāntikas attempt to deflate it into prajñapti.',
    steps: [
      {
        phase: '1. Identify the Explanatory Deficit',
        operation:
          'Ask why neither rūpa nor citta/caitta suffices (e.g., latent kleśa during virtue → prāpti; species similarity → nikāya-sabhāgatā; life in nirodha-samāpatti → jīvitendriya; word meaning → nāma-kāya).',
        edgeCaseFailure:
          'Treating viprayuktas as mysterious mystical forces instead of targeted solutions to mind/matter boundary problems.',
      },
      {
        phase: '2. Apply the Sautrāntika Parsimony Razor',
        operation:
          'Formulate Vasubandhu’s deflation: reduce prāpti to bīja, nikāya-sabhāgatā to mere resemblance of skandhas, 4 lakṣaṇas to sequential phases of a stream, and nāma-kāya to conventional acoustic sequences.',
        edgeCaseFailure:
          'Assuming Sautrāntika reductionism is automatically free of metaphysical costs.',
      },
      {
        phase: '3. Deploy Saṃghabhadra’s Counter-Test',
        operation:
          'Check whether the Sautrāntika substitute (like bīja or santati-pariṇāma) is causally real or purely nominal. Press the Nyāyānusāra dilemma: if real, where does it reside? If nominal, how does it cause real effects?',
        edgeCaseFailure:
          'Letting Sautrāntika treat prajñapti as causally active without noticing the contradiction.',
      },
    ],
    workedCase: {
      scenario:
        'Debating whether "birth/origination" (jāti) is a distinct entity (Vaibhāṣika) or just the first moment of a dharma’s existence (Sautrāntika).',
      diagnosis:
        'Vaibhāṣika argues: if a dharma caused its own arising, everything would arise endlessly or never; hence a distinct jāti (with jātijāti) must originate it. Sautrāntika replies: "origination" just names "existing now after not having existed before"—adding jāti merely doubles the mystery and forces an artificial 8+1 regress-stopper.',
    },
    applyInDebateOrTeaching:
      'Use this 3-step adversarial protocol in graduate seminars to model fair steelmanning on both realist and nominalist sides.',
  },
  {
    id: 'protocol-subschool-attribution',
    title: 'Protocol for Attributing Disputed Doctrines Across Kaśmīra, Gandhāra & Sautrāntika',
    subfield: 'canon-vibhasa',
    purpose:
      'To avoid misattributing minority Gandhāran/Dārṣṭāntika or Neo-Vaibhāṣika positions to generic "Sarvāstivāda" when reading the Mahāvibhāṣā, Kośabhāṣya, and Nyāyānusāra.',
    steps: [
      {
        phase: '1. Check the Citation Tag',
        operation:
          'Notice whether a text attributes a view to "Vaibhāṣikāḥ / Kāśmīrāḥ" (Kaśmīra orthodoxy), "Pāścātyāḥ / Bāhyakāḥ" (Gandhāran Westerners), "Dārṣṭāntikāḥ," "Sautrāntikāḥ / Sthavira" (Śrīlāta), or "Bhadanta" (Dharmatrāta/Ghoṣaka/Buddhadeva).',
        edgeCaseFailure:
          'Treating Vasubandhu’s prose Kośabhāṣya critiques as if they were Vaibhāṣika doctrine—the kārikās summarize Vaibhāṣika, while the bhāṣya often speaks for Sautrāntika!',
      },
      {
        phase: '2. Cross-Check the Four Benchmarks',
        operation:
          'Test the position against four diagnostic litmus questions: (a) Do past/future exist? (b) Are viprayuktas real dravyas? (c) Is avijñapti physical rūpa? (d) Is kāritra distinguished from sāmarthya?',
        edgeCaseFailure:
          'Missing that Dārṣṭāntikas and Buddhadeva sit inside the Mahāvibhāṣā yet differ starkly from Kaśmīra Vaibhāṣikas.',
      },
      {
        phase: '3. Place on the Chronological Arc',
        operation:
          'Locate the thesis in the historical sequence: Ṣaṭpādābhidharma → Mahāvibhāṣā → Hṛdaya digests → Kośakārikā/Bhāṣya → Nyāyānusāra / Abhidharmadīpa.',
        edgeCaseFailure:
          'Reading Saṃghabhadra’s 5th-century kāritra/sāmarthya refinement back into the 2nd-century Mahāvibhāṣā.',
      },
    ],
    workedCase: {
      scenario:
        'A reader sees Vasubandhu argue in the Abhidharmakośabhāṣya that "there is no prāpti; only a seed (bīja) in the mental continuum" and cites this as "the Sarvāstivāda view of bīja."',
      diagnosis:
        'Fatal attribution error! Vasubandhu’s prose Bhāṣya is here refuting the Vaibhāṣika doctrine of prāpti from a Sautrāntika perspective. Orthodox Sarvāstivāda–Vaibhāṣika explicitly rejects bīja and defends prāpti (reaffirmed fiercely by Saṃghabhadra).',
    },
    applyInDebateOrTeaching:
      'Always ask students reading the Abhidharmakośabhāṣya: "Whose voice is speaking in this paragraph—the Vaibhāṣika exponent or Vasubandhu’s Sautrāntika critic?"',
  },
];

export const addedWisdom: string[] = [
  'Read the Abhidharmakośabhāṣya with two highlighters: one for the Vaibhāṣika thesis (mostly in the verses) and one for Vasubandhu’s Sautrāntika cross-examination (mostly in the prose).',
  'Sarvāstivāda is pan-temporal realism about ultimate dharmas, paired with strict anti-realism (prajñapti-sat) about macro-objects and selves.',
  'In Vaibhāṣika, "svabhāva" means irreducible typological identity (svalakṣaṇa), not uncaused independence—missing that distinction distorts both Sarvāstivāda and Nāgārjuna.',
  'Remember the four masters’ analogies by heart: Dharmatrāta’s gold-vessel (mode), Ghoṣaka’s attached man (marks), Vasumitra’s abacus token (condition/kāritra), Buddhadeva’s mother-daughter (relation).',
  'Unconditioned dharmas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha) are real dravyas that stand completely outside the three times and never exercise kāritra.',
  'Do not confuse ākāśa (unconditioned non-obstruction) with ākāśa-dhātu (conditioned visible cavity/aperture made of light and darkness).',
  'Every single moment of consciousness carries at least ten universal mental factors—including baseline smṛti, samādhi, and mati/prajñā even in unwholesome states.',
  'Avijñapti-rūpa is the sole material dharma capable of moral quality (kuśala or akuśala), acting as Vaibhāṣika’s physicalist keeper of vows during sleep and distraction.',
  'Pṛthagjanatva (ordinary worldling status) is not a 15th viprayukta in Vaibhāṣika—it is simply the aprāpti (non-acquisition) of noble dharmas.',
  'Every conditioned dharma arises in a nine-piece package: itself + 4 primary saṃskṛta-lakṣaṇas + 4 secondary anulakṣaṇas, closing the regress loop.',
  'Within the fivefold mental equality of saṃprayuktaka-hetu, "same dravya" means strictly one token per mental type—never identical svabhāva.',
  'Vipāka-hetu must be morally active (akuśala or sāsrava kuśala), whereas vipāka-phala is always morally neutral (avyākṛta) and strictly confined to sentient organisms.',
  'External landscapes and shared climates are collective adhipati-phala, never personal vipāka-phala.',
  'Simultaneous causation (sahabhū-hetu) is the metaphysical foundation of Vaibhāṣika direct perception (nirākāra-pratyakṣa).',
  'Vaibhāṣika rejects reflexive self-awareness (svasaṃvedana): a knife cannot cut itself, and a mind needs a second moment to know the first.',
  'Saṃghabhadra’s Nyāyānusāra proves that Abhidharma realism evolved dynamically—splitting kāritra from sāmarthya and weaponizing the bīja trilemma against Sautrāntika.',
  'Sarvāstivāda’s defense of antarābhava in the Kośa directly shaped centuries of Indo-Tibetan bardo philosophy.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-canon-vibhasa',
    topic: 'Navigating the Ṣaṭpādābhidharma, Mahāvibhāṣā & Kośa–Nyāyānusāra Arc',
    subfield: 'canon-vibhasa',
    noviceExplanation:
      'Think of Sarvāstivāda literature in four acts: first came seven foundational scriptures (one main body, the Jñānaprasthāna, and six supporting "feet"). Next, Kaśmīra scholars compiled a massive 200-part commentary called the Mahāvibhāṣā, earning them the name "Vaibhāṣikas." Later, Gandhāran masters wrote compact verse summaries culminating in Vasubandhu’s Abhidharmakośa—whose prose commentary actually critiqued Vaibhāṣika—provoking Saṃghabhadra to write the Nyāyānusāra in defense of orthodoxy.',
    expertDefense:
      'Internal citations across the Mahāvibhāṣā and Kośabhāṣya show that "Sarvāstivāda" encompassed competing regional exegetes: Kaśmīra orthodoxy, Gandhāran Pāścātyas (aligned with Dharmaśrī’s Hṛdaya lineage), and Dārṣṭāntika skeptics. Reading Vasubandhu without Saṃghabhadra’s Nyāyānusāra and the Sanskrit Abhidharmadīpa gives a distorted one-sided picture of a debate that remained fiercely contested into the 5th–6th centuries.',
    socraticSequence: [
      'Why is the early Sarvāstivāda canon called the "Six-Footed Abhidharma" if it contains seven texts?',
      'If Vasubandhu’s Abhidharmakośa is the most famous textbook of Vaibhāṣika doctrine, why does Saṃghabhadra attack it across eighty fascicles?',
      'How do the Gandhāran "Western Masters" (Pāścātyas) complicate the stereotype of a monolithic Vaibhāṣika school?',
    ],
    memorableAnalogy:
      'The Jñānaprasthāna is the constitution, the six pādas are its pillars, the Mahāvibhāṣā is the 200-volume Supreme Court reporter, Vasubandhu’s Kośabhāṣya is the brilliant dissenting textbook, and Saṃghabhadra’s Nyāyānusāra is the orthodoxy’s point-by-point appellate brief.',
    commonAudienceTrap:
      'Assuming every statement in Vasubandhu’s Abhidharmakośabhāṣya expresses Vaibhāṣika doctrine, rather than distinguishing Vaibhāṣika kārikās from Sautrāntika prose rebuttals.',
  },
  {
    id: 'script-seventy-five-dharmas',
    topic: 'The 75-Dharma Architecture & Dravya vs. Prajñapti Reduction',
    subfield: 'seventy-five-dharmas',
    noviceExplanation:
      'Vaibhāṣikas ask: what is actually real once you strip away labels? A "forest" is just trees, a "tree" is wood, and "wood" reduces to color, smell, taste, and touch. Anything that vanishes when broken or analyzed is merely conventional (prajñapti-sat). What refuses to vanish—75 irreducible building blocks across matter (11), mind (1), mental factors (46), non-mental/non-physical forces (14), and unconditioned realities (3)—is ultimately real (dravya-sat).',
    expertDefense:
      'The 75-dharma taxonomy operationalizes Vasumitra’s Pañcavastuka schema to preserve strict typological individuation (svalakṣaṇa-dhāraṇāt dharmaḥ) while accommodating non-intentional conditioning forces and plural unconditioned cessations. Crucially, Vaibhāṣika svabhāva denotes essential kind-irreducibility compatible with dependent origination, while specific boundary choices—such as subsuming amoha under prajñā, including smṛti/samādhi among the 10 universals, and making avijñapti the sole moral rūpa—sharply distinguish it from Theravāda’s 82-dhamma system.',
    socraticSequence: [
      'Apply Vasubandhu’s pot-and-water test to "your body" and to "blue color": which vanishes under analysis, and why?',
      'Why does Vaibhāṣika count three unconditioned dharmas (including space and plural pratisaṃkhyā-nirodhas) whereas Theravāda counts only one?',
      'How can a conditioned dharma possess an immutable svabhāva and yet still be dependently originated?',
    ],
    memorableAnalogy:
      'A mosaic made of 75 types of irreducible tiles: the depicted chariot (prajñapti-sat) is real only as a conventional pattern, whereas each elemental glass tile (dravya-sat) keeps its own irreducible nature.',
    commonAudienceTrap:
      'Equating Vaibhāṣika svabhāva with Nāgārjuna’s definition ("uncaused self-existence"), or placing the 3 asaṃskṛtas inside past, present, and future.',
  },
  {
    id: 'script-sarvam-asti',
    topic: 'Why Sarvāstivādins Defend Pan-Temporal Existence (Sarvam Asti)',
    subfield: 'sarvam-asti',
    noviceExplanation:
      'At first, saying "the past and future still exist" sounds bizarre. Why would Buddhists say that? Because of four practical puzzles: the Buddha himself spoke of "past and future matter"; you cannot think about or remember absolute nothingness; consciousness always needs an existing object; and yesterday’s good or bad deed still produces rebirth decades later. So Vaibhāṣikas say the ultimate dharmas of past and future exist in essence, even though only present dharmas are actively operating right now.',
    expertDefense:
      'Sarvam asti is an intentionality-and-causation realism grounded in the Vijñānakāya and AKBh V.25: rejecting both creation ex nihilo (abhūtvā bhāva) and absolute annihilation, Vaibhāṣikas preserve an objective truthmaker for historical memory, prophetic knowledge, and karmic maturation without smuggling in an ātman or Yogācāra storehouse. The crucial metaphysical hinge is separating timeless svabhāva from momentary kāritra.',
    socraticSequence: [
      'If yesterday’s bad deed became literally total nothingness the instant it ended, how could it ripen into a future rebirth?',
      'When you vividly remember yesterday’s fire, what is your consciousness actually grasping if the past is zero?',
      'Why is saying "ultimate dharmas exist across all three times" completely different from saying "my chair or body exists eternally"?',
    ],
    memorableAnalogy:
      'A theatre actor stepping into the spotlight: backstage (future) and green room (past) do not turn the actor into a non-entity—only the active performance on stage (kāritra) is present.',
    commonAudienceTrap:
      'Caricaturing sarvam asti as eternalism regarding composite everyday objects (chariots, selves) rather than ultimate dravya-dharmas.',
  },
  {
    id: 'script-four-masters-time',
    topic: 'Teaching the Four Vaibhāṣika Masters on Time',
    subfield: 'four-masters-time',
    noviceExplanation:
      'Once you say a dharma exists in past, present, and future, you face a riddle: what makes "now" different from "last year"? Four great Vaibhāṣika teachers gave four famous answers. Dharmatrāta said the dharma changes its form like gold shaped into a bowl; Ghoṣaka said all three time-marks are always there, like a man noticing one love among others; Buddhadeva said it’s all relative, like one woman being both mother and daughter; and Vasumitra—the winner—said only its active job (kāritra) changes, like a single abacus bead meaning 1, 100, or 1,000 depending on its column.',
    expertDefense:
      'The AKBh V.25–26 quartet maps virtually every major metaphysical strategy for reconciling enduring identity with temporal passage: qualitative alteration (Dharmatrāta → rejected as Sāṃkhya pariṇāmavāda), co-present tensed properties (Ghoṣaka → rejected for adhva-sāṃkarya), pure B-series ordering relations (Buddhadeva → rejected for dissolving objective presentness), and A-series functional efficacy (Vasumitra → endorsed, yet exposed by Vasubandhu to a McTaggart-style kāritra regress).',
    socraticSequence: [
      'Why did Vaibhāṣikas fear Dharmatrāta’s gold-and-bowl analogy as a slip back into non-Buddhist Sāṃkhya philosophy?',
      'In Buddhadeva’s mother-daughter analogy, why does pure relativity erase the objective difference between past and future?',
      'Once Vasumitra introduces kāritra to define the present, what trap does Vasubandhu immediately spring on kāritra itself?',
    ],
    memorableAnalogy:
      'One wooden counting token sliding across an abacus: the wood never mutates (no Sāṃkhya change), yet its value flips from 1 to 100 to 1,000 purely by positional activity (kāritra).',
    commonAudienceTrap:
      'Mixing up Dharmatrāta (bhāva/gold) and Vasumitra (avasthā/abacus token), or forgetting that Vasubandhu praises Vasumitra only as "best of the four" before refuting him too.',
  },
  {
    id: 'script-viprayukta-samskaras',
    topic: 'Making Sense of the 14 Viprayukta-saṃskāras (Especially Prāpti & Jāti)',
    subfield: 'viprayukta-samskaras',
    noviceExplanation:
      'Suppose a worldly person feels genuine compassion for five minutes. Does she instantly become an enlightened Arhat just because no greed is active in her mind right then? Obviously not! So where is her lingering tendency toward greed while she feels compassionate? Vaibhāṣikas refuse to put unwholesome greed inside a wholesome mind, so they say an invisible "possession-tether" (prāpti) still connects greed to her stream—one of 14 real forces that are neither physical matter nor conscious mind.',
    expertDefense:
      'The 14 cittaviprayukta-saṃskāras function as Vaibhāṣika’s structural bridge across four metaphysical gaps: personal moral ownership without an ātman or ālayavijñāna (prāpti/aprāpti), realist universals (nikāya-sabhāgatā), biological/meditative survival across suspended consciousness (jīvitendriya, āsaṃjñika, the two samāpattis), synchronous intra-moment origination-and-cessation (4 lakṣaṇas + 4 anulakṣaṇas), and non-acoustic linguistic objectivity (nāma-pada-vyañjana).',
    socraticSequence: [
      'If a monk is in nirodha-samāpatti with zero mental consciousness, why doesn’t his body die—what keeps life going if life were just mind?',
      'Why do Vaibhāṣikas add four secondary marks (jātijāti, etc.) to the four primary marks of origination, duration, decay, and impermanence?',
      'If audible sounds vanish syllable by syllable, how can the listener grasp a complete word or sentence?',
    ],
    memorableAnalogy:
      'An invisible title deed (prāpti) in your safety deposit box: even while you are far away thinking about something else, the deed still legally ties the asset—or debt—to your personal account.',
    commonAudienceTrap:
      'Thinking prāpti applies to external property (like owning a house) or forgets to add pṛthagjanatva under aprāpti rather than as a 15th item.',
  },
  {
    id: 'script-causation-epistemology',
    topic: 'Simultaneous Causation (Sahabhū-hetu), Paramāṇus & Direct Realism',
    subfield: 'causation-epistemology',
    noviceExplanation:
      'Most of us think a cause always happens BEFORE its effect, like a billiard ball hitting another ball. Vaibhāṣikas say: not always! Think of three bamboo poles leaning together in a tripod—they hold each other up at the exact same instant. In the same way, matter’s four elements, mind and feelings, and even your eye and the apple you see cooperate simultaneously, letting you perceive the external apple directly rather than guessing from a mental snapshot.',
    expertDefense:
      'The six-hetu, four-pratyaya, five-phala matrix integrates synchronous mutual grounding (sahabhū/saṃprayuktaka → puruṣakāra-phala) with diachronic homogeneity (sabhāga/sarvatraga → niṣyanda-phala), ethical asymmetry (vipāka → avyākṛta sentient vipāka-phala), and cosmic non-obstruction (kāraṇa/adhipati). Critically, synchronous cooperation underpins nirākāra-pratyakṣa against Sautrāntika representationalism, while the non-contact 7-atom paramāṇu geometry preserves partlessness at the cost of exposing Vaibhāṣika to Vasubandhu’s six-sided spatial critique.',
    socraticSequence: [
      'Why do the two horns of a cow NOT count as sahabhū-hetu even though they grow at the same time, whereas the four great elements DO?',
      'Why can external rocks and weather never be classified as vipāka-phala in strict Vaibhāṣika Abhidharma?',
      'How does denying simultaneous causation force Sautrāntika into representationalism (seeing an internal ākāra rather than the external object)?',
    ],
    memorableAnalogy:
      'Three playing cards leaning into a pyramid (sahabhū-hetu) and looking straight through clear glass at a garden (nirākāra-pratyakṣa) rather than at a delayed Polaroid photo (sākāra).',
    commonAudienceTrap:
      'Confusing Vaibhāṣika direct perception (nirākāra) with Sautrāntika representationalism (sākāra), or thinking "same dravya" in saṃprayuktaka-hetu means shared svabhāva.',
  },
  {
    id: 'script-samghabhadra-defense',
    topic: 'Saṃghabhadra’s Neo-Vaibhāṣika Counter-Offensive in the Nyāyānusāra',
    subfield: 'samghabhadra-defense',
    noviceExplanation:
      'Many histories end Abhidharma with Vasubandhu’s brilliant criticisms, making Vaibhāṣika look defeated. Not so! A generation later, Master Saṃghabhadra wrote an 80-volume masterpiece, the Nyāyānusāra, taking on Vasubandhu line by line. He sharpened the theory of time by separating present "fruit-projecting action" (kāritra) from subtle cross-time "capacity" (sāmarthya), and turned Vasubandhu’s own logic against Sautrāntika "seeds" by asking where an unwholesome seed could possibly hide inside a wholesome mind.',
    expertDefense:
      'Saṃghabhadra represents a genuine philosophical maturation of Kaśmīra realism: (1) defining kāritra non-substantially as relational phalākṣepa-śakti blocks Vasubandhu’s meta-kāritra regress; (2) splitting sāmarthya from kāritra rescues past/future ālambanas and vipāka; (3) the bīja trilemma exposes presentism’s truthmaker gap; (4) saṃcaya cooperative realism defends direct perception of atomic arrays; and (5) deploying nāma-kāya referents defeats objectless-cognition counterexamples.',
    socraticSequence: [
      'How does splitting "kāritra" (fruit-projection) from "sāmarthya" (auxiliary capacity) let a past dharma condition a present memory without becoming present?',
      'In Saṃghabhadra’s trilemma against Sautrāntika bīja, why did his attack inadvertently motivate Yogācāra’s invention of ālayavijñāna?',
      'How does Saṃghabhadra explain thinking about "a thirteenth āyatana" or "non-existence" without conceding objectless cognition?',
    ],
    memorableAnalogy:
      'Vasubandhu thought he sank the Vaibhāṣika flagship; Saṃghabhadra rebuilt the hull with precision compartments (kāritra vs. sāmarthya, saṃcaya vs. isolated atom) and fired back straight into the Sautrāntika engine room (bīja).',
    commonAudienceTrap:
      'Assuming Saṃghabhadra merely repeated old Mahāvibhāṣā dogmas mechanically rather than introducing original Neo-Vaibhāṣika analytical distinctions.',
  },
];
