import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mahavastu-proto-mahayana',
    title: 'From Nikāya Vinaya Avadāna to Cosmic Buddhology: The Mahāvastu Trajectory',
    subfield: 'mahasanghika-lokottaravada',
    arcSummary: 'Traces how Lokottaravāda reimagined Śākyamuni’s career inside a Vinaya text, generating proto-Mahāyāna doctrines without breaking from Nikāya ordination.',
    synthesisTakeaway: 'Supramundane Buddhology and the Bodhisattva ten-ground path evolved organically inside Mahāsāṃghika Vinaya literature.',
    linkedConceptIds: ['lokottaravada-supramundane-buddha', 'mahavastu-nirmanakaya-docetism', 'mahavastu-dasabhumi-proto-bodhisattva'],
    steps: [
      {
        stepNumber: 1,
        label: 'Mahāsāṃghika Luminous Mind Base',
        thinkerOrText: 'Samayabhedoparacanacakra (T.2031)',
        claim: 'Consciousness is intrinsically radiant (prabhāsvaracitta) and defilements are merely adventitious.',
        transitionWhy: 'Provides the psychological possibility of a completely undefiled, limitless mind.',
      },
      {
        stepNumber: 2,
        label: 'Eka-Kṣaṇa Transcendent Wisdom',
        thinkerOrText: 'Ekavyāvahārika & Mahāsāṃghika Abhidharma',
        claim: 'Awakening grasps the Four Truths in one instantaneous flash; the Buddha speaks in one transcendent expression.',
        transitionWhy: 'Elevates Buddhahood qualitatively far beyond gradual Śrāvaka attainment.',
      },
      {
        stepNumber: 3,
        label: 'Lokānuvartana Display',
        thinkerOrText: 'Mahāvastu I.159–170',
        claim: 'The Buddha’s hunger, bathing, medicine, and aging are compassionate displays conforming to worldly expectations.',
        transitionWhy: 'Separates transcendent Tathāgata nature from visible earthly form (nirmāṇakāya).',
      },
      {
        stepNumber: 4,
        label: 'Ten Bodhisattva Bhūmis',
        thinkerOrText: 'Mahāvastu Daśabhūmika Section',
        claim: 'Maps four modes of Bodhisattva practice across ten grounds from Durārohā to Abhiṣeka.',
        transitionWhy: 'Delivers a systematic path to Buddhahood inside a Lokottaravāda Vinaya Piṭaka.',
      },
    ],
  },
  {
    id: 'chain-kasyapiya-time-bridge',
    title: 'From Pan-Temporal Realism to Mental Seeds: The Kāśyapīya–Mahīśāsaka Bridge',
    subfield: 'dharmaguptaka-mahisasaka-kasyapiya',
    arcSummary: 'Maps how intermediate Sthavira schools struggled with the problem of how past karma produces present/future fruit.',
    synthesisTakeaway: 'Kāśyapīya’s avipakva-atīta and Later Mahīśāsaka’s mūlāntika-skandhas mark the exact transitional steps between Sarvāstivāda and Sautrāntika/Yogācāra.',
    linkedConceptIds: ['kasyapiya-unripened-past-karma', 'purva-vs-uttara-mahisasaka', 'antarabhava-intermediate-state-schism'],
    steps: [
      {
        stepNumber: 1,
        label: 'Sarvāstivāda Tri-Temporal Baseline',
        thinkerOrText: 'Vijñānakāya / Samayabhedoparacanacakra',
        claim: 'All past, present, and future dharmas exist substantially (sarvam asti) so past karma can serve as an object/cause.',
        transitionWhy: 'Solves karmic efficacy across time, yet risks eternalism by making unarisen future and spent past equally existent.',
      },
      {
        stepNumber: 2,
        label: 'Vibhajyavāda / Earlier Mahīśāsaka Presentism',
        thinkerOrText: 'Kathāvatthu I.6 & T.2031',
        claim: 'Only present dharmas exist; past and future dharmas do not exist at all.',
        transitionWhy: 'Restores impermanence, yet leaves a puzzle: how does a vanished deed from ten lifetimes ago yield fruit today?',
      },
      {
        stepNumber: 3,
        label: 'Kāśyapīya Selective Past Existence',
        thinkerOrText: 'Samayabhedoparacanacakra (Kāśyapīya) & KV I.8',
        claim: 'Only *unripened* past karma (avipakva-atīta) continues to exist; ripened past and future do not.',
        transitionWhy: 'Targeted ontological survival preserves karmic justice, yet triggers critique over how "ripening" annihilates an existing past dharma.',
      },
      {
        stepNumber: 4,
        label: 'Later Mahīśāsaka Persistent Subtle Skandhas',
        thinkerOrText: 'T.2031 (Uttara-Mahīśāsaka) & Mahāyānasaṃgraha I.11',
        claim: 'Shifts karmic latency into subtle present seeds (bīja) and *mūlāntika-skandhas* coextensive with saṃsāra.',
        transitionWhy: 'Prepares directly for Sautrāntika bīja-santāna and Yogācāra ālayavijñāna.',
      },
    ],
  },
  {
    id: 'chain-kukkutika-to-harivarman',
    title: 'Proto-Śūnyatā Evolution: Kukkuṭika → Prajñaptivāda → Bahuśrutīya → Tattvasiddhi',
    subfield: 'bahusrutiya-prajnaptivada',
    arcSummary: 'Follows the internal dialectics of the Kukkuṭika lineage as radical suffering-pessimism matured into conceptual nominalism and Two-Truths emptiness.',
    synthesisTakeaway: 'Emptiness of dharmas (dharma-śūnyatā) was forged inside Mahāsāṃghika sub-schools alongside early Prajñāpāramitā.',
    linkedConceptIds: ['kukkutika-gokulika-duhkha-absolutism', 'prajnaptivada-nominal-conditioned', 'bahusrutiya-lokottara-teachings', 'harivarman-tattvasiddhi-bridge'],
    steps: [
      {
        stepNumber: 1,
        label: 'Kukkuṭika Duḥkha-Absolutism',
        thinkerOrText: 'Paramārtha (T.2033) & Kathāvatthu II.6',
        claim: 'All conditioned existence is burning suffering ("embers"), and only Abhidharma speaks ultimate truth.',
        transitionWhy: 'Over-reifies conditioned skandhas as intrinsically burning pain, threatening to make liberation impossible.',
      },
      {
        stepNumber: 2,
        label: 'Prajñaptivāda Conceptual Deconstruction',
        thinkerOrText: 'Samayabhedoparacanacakra (T.2031)',
        claim: 'Conditioned dharmas, āyatanas, and skandhas are nominal designations (prajñapti); bare skandhas are not identically duḥkha.',
        transitionWhy: 'Breaks substantialist Abhidharma reification by declaring conditioned entities dependent concepts.',
      },
      {
        stepNumber: 3,
        label: 'Bahuśrutīya Five Lokottara Seals',
        thinkerOrText: 'Samayabhedoparacanacakra (T.2031)',
        claim: 'Separates mundane Sūtra/Vinaya accommodations from five supramundane liberating truths, placing śūnyatā directly alongside anitya, duḥkha, anātman, and nirvāṇa.',
        transitionWhy: 'Gives śūnyatā formal canonical primacy within a respected Nikāya curriculum.',
      },
      {
        stepNumber: 4,
        label: 'Harivarman’s Dual-Emptiness Treatise',
        thinkerOrText: 'Tattvasiddhi Śāstra (T.1646)',
        claim: 'Uses Two Truths to dissolve substantial dharmas into emptiness of both persons and dharmas.',
        transitionWhy: 'Delivers a complete Nikāya-rooted bridge to Mahāyāna Madhyamaka.',
      },
    ],
  },
  {
    id: 'chain-dana-economics-splits',
    title: 'How One Sutta Generated Rival Monastic Economies: MN 142 in Mahīśāsaka vs. Dharmaguptaka',
    subfield: 'dharmaguptaka-mahisasaka-kasyapiya',
    arcSummary: 'Illustrates how divergent readings of the Dakkhinā-vibhaṅga Sutta shaped stūpa endowments, relic cults, and East Asian Vinaya.',
    synthesisTakeaway: 'Exegetical disagreements over merit-fields directly translated into stone architecture, relic shrines, and missionary survival.',
    linkedConceptIds: ['mahisasaka-sangha-dana-priority', 'dharmaguptaka-buddha-dana', 'gandhara-kharosthi-dharmaguptaka'],
    steps: [
      {
        stepNumber: 1,
        label: 'Canonical Ambivalence in MN 142',
        thinkerOrText: 'Dakkhinā-vibhaṅga Sutta (MN 142)',
        claim: 'Ranks personal offerings to a Tathāgata highest among individuals, yet instructs Mahāpajāpatī to give to the Saṅgha so both Buddha and Saṅgha are honored.',
        transitionWhy: 'Leaves open whether "whole Saṅgha" or "transcendent Buddha" is the supreme institutional merit-field.',
      },
      {
        stepNumber: 2,
        label: 'Mahīśāsaka Communal Institutionalism',
        thinkerOrText: 'Samayabhedoparacanacakra (Mahīśāsaka)',
        claim: 'Since the Buddha is included within the Saṅgha, gifts to the collective Saṅgha produce greater fruit than gifts to the Buddha alone.',
        transitionWhy: 'Prioritizes living monastic communities over independent relic shrines.',
      },
      {
        stepNumber: 3,
        label: 'Dharmaguptaka Stūpa & Buddha-Dāna Primacy',
        thinkerOrText: 'Samayabhedoparacanacakra (Dharmaguptaka) & T.1428',
        claim: 'Reverses Mahīśāsaka: the Buddha’s realization infinitely surpasses the Saṅgha, so offerings to the Buddha and his stūpas yield maximal merit.',
        transitionWhy: 'Fuels explosive stūpa-cult patronage and relic dedication across Gandhāra.',
      },
      {
        stepNumber: 4,
        label: 'Silk Road & East Asian Expansion',
        thinkerOrText: 'Kharōṣṭhī Scrolls & Caturvarga Vinaya (Sifen lü)',
        claim: 'Dharmaguptaka carries its stūpa-friendly Vinaya through Gandhāra into China, becoming East Asia’s universal ordination code.',
        transitionWhy: 'Institutional strategy on dāna and stūpas helped propel Dharmaguptaka across Central Asia.',
      },
    ],
  },
  {
    id: 'chain-pudgala-epistemic-escalation',
    title: 'Escalation of the Pudgalavāda Debate: From Sutta Proof-Texts to Perceptual Causality',
    subfield: 'pudgalavada-person-debates',
    arcSummary: 'Shows how debates over the pudgala evolved from quoting SN 22.22 to technical epistemology in AKBh Chapter 9.',
    synthesisTakeaway: 'When sutta quotes proved inconclusive, Abhidharma combatants moved to criteria of cognitive causality (ālambana-pratyaya).',
    linkedConceptIds: ['bharahara-sutta-burden-bearer', 'kathavatthu-puggalakatha-tetralemma', 'panca-jneyavastu-epistemology', 'vasubandhu-pudgalaviniscaya'],
    steps: [
      {
        stepNumber: 1,
        label: 'Exegetical Impasse',
        thinkerOrText: 'Bhārahāra Sutta (SN 22.22) vs. Vajirā Sutta (SN 5.10)',
        claim: 'Pudgalavādins cite "burden-bearer"; anti-Pudgalavādins cite "chariot = convention."',
        transitionWhy: 'Both sides accuse the other of misreading conventional vs. definitive scriptural intent (neyārtha vs. nītārtha).',
      },
      {
        stepNumber: 2,
        label: 'Ontological Categorization Trap',
        thinkerOrText: 'Kathāvatthu I.1 & Sāṃmitīyanikāya Śāstra',
        claim: 'Theravādins demand "conditioned or unconditioned?"; Pudgalavādins answer with a fifth category: avaktavya (inexpressible).',
        transitionWhy: 'Shifts the debate to how an avaktavya entity can possibly be *known* by minds.',
      },
      {
        stepNumber: 3,
        label: 'Six-Vijñāna Dependent Cognition',
        thinkerOrText: 'Vātsīputrīya Argument in AKBh IX',
        claim: 'Pudgala is cognized incidentally by all six consciousnesses whenever their own sensory/mental objects appear.',
        transitionWhy: 'Forces Vasubandhu to test whether "dependent cognition" meets causal-object rules.',
      },
      {
        stepNumber: 4,
        label: 'Ālambana-Pratyaya Refutation',
        thinkerOrText: 'Vasubandhu, Pudgalaviniścaya (AKBh IX)',
        claim: 'If pudgala exerts causal efficacy on consciousness, it is a distinct dravya; if not, it is purely conceptual (prajñapti-sat) like milk.',
        transitionWhy: 'Sets the standard Pramāṇa-era benchmark equating real existence with causal efficacy (arthakriyā).',
      },
    ],
  },
  {
    id: 'chain-andhra-sri-lanka-dialogue',
    title: 'Maritime & Overland Corridors: How Andhra Caitikas Reshaped Theravāda Polemics',
    subfield: 'regional-transmission-maps',
    arcSummary: 'Connects regional epigraphy in Andhra and Sri Lanka with the literary strata of the Kathāvatthu and Buddhaghosa’s commentary.',
    synthesisTakeaway: 'The Kathāvatthu is not an abstract museum of ideas; it records live cross-sea intellectual battles between Anurādhapura and Śrīparvata.',
    linkedConceptIds: ['andhaka-sriparvata-caitikas', 'sri-lanka-mahavihara-abhayagiri-jetavana', 'vacibheda-vocal-utterance'],
    steps: [
      {
        stepNumber: 1,
        label: 'Caitika Genesis in the Krishna Valley',
        thinkerOrText: 'Vasumitra (T.2031) & Amarāvatī Inscriptions',
        claim: 'A later Mahādeva (~200 AN) sparks the Caitika movement at Amarāvatī/Śrīparvata, radiating into Pūrvaśaila, Aparaśaila, Rājagirika, and Siddhārthika.',
        transitionWhy: 'Establishes a dense coastal network of Mahāsāṃghika monasteries in Andhra.',
      },
      {
        stepNumber: 2,
        label: 'Cross-Bay Monastic Traffic',
        thinkerOrText: 'Nāgārjunakoṇḍa Ikṣvāku Inscriptions',
        claim: 'Sri Lankan Tambapaṇṇaka monks maintain a monastery at Nāgārjunakoṇḍa right alongside Aparamahāvinaseliya and Bahuśrutīya vihāras.',
        transitionWhy: 'Direct physical contact makes Andhra theses intimately familiar to Sri Lankan Theravādins.',
      },
      {
        stepNumber: 3,
        label: 'Kathāvatthu Middle & Late Strata',
        thinkerOrText: 'Kathāvatthu II.1–5, XVII, XVIII',
        claim: 'Debates Mahādeva’s Five Points, Buddha-excrement purity, and non-untimely death against southern interlocutors.',
        transitionWhy: 'Documents how Sri Lankan Abhidhamma sharpened its orthodox boundaries in response to Andhra.',
      },
      {
        stepNumber: 4,
        label: 'Buddhaghosa’s 5th-Century Retrospect',
        thinkerOrText: 'Kathāvatthuppakaraṇa-aṭṭhakathā',
        claim: 'Buddhaghosa groups the four Śrīparvata/Andhra Mahāsāṃghika branches under the umbrella label "Andhakas."',
        transitionWhy: 'Preserves detailed attribution of Andhra doctrines even after those Indian monasteries waned.',
      },
    ],
  },
  {
    id: 'chain-mahadeva-two-figures-unraveling',
    title: 'Unraveling the Two-Mahādevas Knot: How Polemical Doxography Was Reconstructed',
    subfield: 'mahadeva-five-points',
    arcSummary: 'Demonstrates step-by-step how critical philology separates Pāṭaliputra root-schism lore from Andhra Caitika history.',
    synthesisTakeaway: 'Cross-checking Vasumitra against Kuiji, Paramārtha, and Kathāvatthu exposes one of the most consequential chronological conflations in Buddhist history.',
    linkedConceptIds: ['mahadeva-pancavastu', 'vacibheda-vocal-utterance', 'vasumitra-samayabhedoparacanacakra'],
    steps: [
      {
        stepNumber: 1,
        label: 'The Anomaly Inside Vasumitra',
        thinkerOrText: 'Samayabhedoparacanacakra (T.2031)',
        claim: 'Attributes the Pāṭaliputra root split (100+ AN) to Mahādeva’s Five Points AND attributes the Caitika split (~200 AN) to a Mahādeva preaching the exact same Five Points.',
        transitionWhy: 'A single human career cannot normally initiate two splits separated by a full century.',
      },
      {
        stepNumber: 2,
        label: 'The Mahāvibhāṣā Character Assassination',
        thinkerOrText: 'Abhidharmamahāvibhāṣā juan 99 (T.1545)',
        claim: 'Supplies a lurid biography accusing Mahādeva of parricide, matricide, and murder of an Arhat, claiming he fabricated the Five Points to cover up his nocturnal emission.',
        transitionWhy: 'Reads like classic sectarian defamation rather than sober Vinaya history.',
      },
      {
        stepNumber: 3,
        label: 'Commentarial Clues in Kuiji & Paramārtha',
        thinkerOrText: 'Kuiji (Yibuzonglun lun shuji) & Paramārtha',
        claim: 'Explicitly distinguishes the earlier wicked/controversial Mahādeva from a later virtuous ascetic Mahādeva who founded Caitika.',
        transitionWhy: 'Indicates even traditional commentators noticed the chronological impossibility of a single Mahādeva.',
      },
      {
        stepNumber: 4,
        label: 'Modern Historical Synthesis',
        thinkerOrText: 'Nattier & Prebish (1977); Cousins (1991)',
        claim: 'Root schism was originally Vinaya-based (Śāriputraparipṛcchā); Mahādeva’s Five Points arose later (c. 200 AN) in the Caitika/Andhra debate (confirmed by Kathāvatthu II.1–5) and were retroactively projected back onto Pāṭaliputra.',
        transitionWhy: 'Reconciles Vinaya philology, Kathāvatthu attributions, and Chinese chronological anomalies in one coherent hypothesis.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-sariputrapariprccha-vinaya-conservatism',
    title: 'The Śāriputraparipṛcchā Case for Mahāsāṃghika Vinaya Conservatism',
    subfield: 'root-schism-historiography',
    proponent: 'Mahāsāṃghika Historians & Modern Comparative Vinaya Scholars',
    sourceWork: 'Śāriputraparipṛcchā Sūtra (T.1465); Mahāsāṃghika Vinaya (T.1425)',
    premises: [
      'P1: Across world textual traditions, older legal codes are typically shorter and simpler, whereas later redactions interpolate explanatory clauses and extra minor rules.',
      'P2: Comparative philology across all surviving Prātimokṣa recensions shows the Mahāsāṃghika Vinaya has fewer śaikṣa training rules (~66–67) than Theravāda (75), Dharmaguptaka (100), or Sarvāstivāda (113), and preserves archaic organizational structures.',
      'P3: The Śāriputraparipṛcchā explicitly reports that the root split happened because an elder faction attempted to add rules to the original concise Prātimokṣa while the majority ("Mahāsāṃghika") refused.',
    ],
    bridgeRule: 'Where independent structural philology confirms an internal chronicle’s account of textual conservatism, that chronicle merits greater historical weight than polemical heresy stories.',
    conclusion: 'Therefore, the root Sthavira–Mahāsāṃghika split most likely stemmed from Mahāsāṃghika refusal to accept Sthavira Vinaya expansions rather than Mahāsāṃghika laxity or Mahādeva’s Five Points.',
    steelmanVersion: 'Far from being lax rebels of Vaiśālī, the Mahāsāṃghikas held the originalist line on the Prātimokṣa, while the Sthaviras ("Elders") were the procedural innovators adding protective sub-rules.',
    classicObjection: 'Theravāda (Dīpavaṃsa V) & Sarvāstivāda (Vasumitra): The Mahāsāṃghikas altered the canon at the Mahāsaṅgīti or split over laxity/Five Points; a shorter śaikṣa list could reflect *omission* rather than archaic preservation.',
    counterReply: 'While deliberate omission of major Pārājika rules would be scandalous, śaikṣa etiquette rules (how to fold robes or eat neatly) show clear historical accretion across northern Vinayas (growing from ~66 to 113), making expansion far more plausible than coordinated pruning.',
    seminarDebateMove: 'Compare the Pārājika and Saṅghādisesa lists (virtually identical across all nikāyas!) with the fluctuating Śaikṣa rules to pinpoint *where* Vinaya divergence actually occurred.',
    teachingAnalogy: 'Comparing an original 1787 constitution with a 1950 annotated edition: the shorter text isn’t "lax" — it simply predates the legislative amendments.',
  },
  {
    id: 'arg-parupahara-no-internal-raga',
    title: 'Defense of Point 1 (Parūpahāra): Physiological Event Without Mental Craving',
    subfield: 'mahadeva-five-points',
    proponent: 'Pubbaseliya / Caitika Defenders of Mahādeva',
    sourceWork: 'Kathāvatthu II.1; Samayabhedoparacanacakra (T.2031)',
    premises: [
      'P1: Moral defilement (kāmarāga) consists strictly in voluntary or latent psychological craving/attachment, which an Arhat has completely uprooted.',
      'P2: The Vinaya (Saṅghādisesa 1) itself distinguishes culpable intentional emission from involuntary nocturnal occurrences, treating the latter as non-offenses.',
      'P3: Envious deities of Māra’s realm possess the power to disturb physical elements externally (parūpahāra) during sleep without generating mental lust in the Arhat.',
    ],
    bridgeRule: 'External bodily agitation without internal mental assent leaves moral purity (āsravakṣaya) completely intact.',
    conclusion: 'Therefore, an Arhat can experience nocturnal emission provoked by Māra’s devas without contradicting the eradication of sensual lust.',
    steelmanVersion: 'Separating involuntary autonomic/external physiology from voluntary ethical psychology protects genuine saints from impossible biological perfectionism.',
    classicObjection: 'Theravāda (Kathāvatthu II.1): Seminal emission is physiologically triggered either by passionate dream-imagination (which an Arhat lacks) or purely material humoral excess; attributing it to Māra’s "gifts/harassment" admits an unwholesome bodily vulnerability incompatible with mastery over sense-desire.',
    counterReply: 'A defender replies that Māra can manipulate physical wind/fluid elements externally just as Māra threw boulders or cast shadows at the Buddha — an external assault proves Māra’s malice, not the victim’s lust.',
    seminarDebateMove: 'Ask students why *both* sides agree an Arhat lacks conscious lust, yet quarrel fiercely over whether "deva-provocation" is an acceptable category.',
    teachingAnalogy: 'A person who has zero desire for alcohol having wine forcefully poured over their robe while asleep — the stain on the cloth does not prove thirst in the mind.',
  },
  {
    id: 'arg-vacibheda-path-trigger',
    title: 'Defense of Point 5 (Vacībheda): Audible Speech as Insight Catalyst',
    subfield: 'mahadeva-five-points',
    proponent: 'Pubbaseliya / Mahāsāṃghika Proponents',
    sourceWork: 'Kathāvatthu II.5; Samayabhedoparacanacakra (T.2031)',
    premises: [
      'P1: Deep visceral recognition of the First Noble Truth ("Everything conditioned is suffering!") can strike a meditator with overwhelming emotional and existential clarity.',
      'P2: In that peak moment of insight, vocalizing "Oh, suffering!" (duḥkham vata!) focuses attention and helps precipitate direct entry into the noble path.',
      'P3: First jhāna — which early suttas recognize as sufficient basis for stream-entry and Arhatship — still contains vitakka and vicāra (initial and sustained thought/vocal formation).',
    ],
    bridgeRule: 'Coarse vocal-attentional formation (vacīsaṅkhāra) in first jhāna is compatible with supramundane path-consciousness.',
    conclusion: 'Therefore, vocal utterance (vacībheda) can legitimately serve as an immediate condition or accompaniment for entering the noble path.',
    steelmanVersion: 'Awakening is not confined to rigid catatonic silence; intense embodied existential crying-out can crystallize insight, just as later Zen shouts or sudden realizations show.',
    classicObjection: 'Theravāda (Kathāvatthu II.5): Lokuttara path-cognition (maggacitta) is exclusively focused on nibbāna as its object, whereas uttering "duḥkha" takes conditioned suffering as its discursive concept-object; two opposite objects cannot occupy the same single mental moment.',
    counterReply: 'Mahāsāṃghikas answer that the vocal utterance either precedes the path-moment immediately as its proximate trigger (ānantarya-pratyaya) or occurs alongside simultaneous four-truth insight where duḥkha and nirodha are realized together.',
    seminarDebateMove: 'Contrast Kathāvatthu’s strict single-object-per-moment rule (ekacitta-ekārammaṇa) with Mahāsāṃghika’s holistic four-truth insight.',
    teachingAnalogy: 'A diver shouting "Aha!" at the exact threshold of hitting the water — the shout belongs to the leap that lands in the pool.',
  },
  {
    id: 'arg-lokottara-no-karma-pain',
    title: 'The Lokottaravāda Argument Against Karmic Imperfection in a Buddha',
    subfield: 'mahasanghika-lokottaravada',
    proponent: 'Lokottaravāda Masters',
    sourceWork: 'Mahāvastu I.159–170; Lokānuvartanā Sūtra (T.807)',
    premises: [
      'P1: A Samyaksaṃbuddha has perfected merit and wisdom over countless eons, utterly exhausting all unwholesome karmic seeds (akuśala-karma-bīja).',
      'P2: Genuine hunger, filth, exhaustion, disease, and painful backaches are karmic fruits (vipāka) of past unwholesome deeds or biological frailty.',
      'P3: Yet the sūtras undeniably depict Śākyamuni bathing, eating alms, taking Jīvaka’s medicine, and resting his aching back.',
    ],
    bridgeRule: 'If genuine karmic suffering is impossible in a completely purified Buddha, visible human limitations must be skillful world-conforming displays (lokānuvartana).',
    conclusion: 'Therefore, the Buddha’s bodily nature is wholly lokottara, and his apparent human frailties are compassionate pedagogical enactments (nirmāṇakāya).',
    steelmanVersion: 'Ascribing headache or dysentery to the Buddha’s "bad past karma" (as Apadāna pubbakamma tales do) undermines his complete liberation from karma; lokānuvartana preserves total purity while keeping his human teaching relatable.',
    classicObjection: 'Theravāda & Sarvāstivāda: Turning the Buddha’s tears, hunger, and aging into mere stage-acting (lokānuvartana) erodes the historical reality of his human struggle, making him an unapproachable phantom rather than a human who conquered real human dukkha.',
    counterReply: 'Lokottaravādins reply that the Bodhisattva *did* genuinely struggle through real karmic trials during his countless past lives and six years of austerity prior to Buddhahood — only *after* Bodhi is he wholly lokottara.',
    seminarDebateMove: 'Compare the *Pubbakamma-piloti* (Theravāda Apadāna: Buddha’s backache = past-life wrestling sin) vs. *Lokānuvartana* (Lokottaravāda: zero bad karma left, pure pedagogical display) — ask students which is more philosophically coherent!',
    teachingAnalogy: 'A retired Olympic swimmer paddling slowly alongside beginners to teach stroke mechanics — not out of weak muscles, but to pace the students.',
  },
  {
    id: 'arg-eka-ksana-vs-sixteen-moments',
    title: 'Mahāsāṃghika Argument for Single-Instant Penetration (Eka-Kṣaṇa-Abhisamaya)',
    subfield: 'mahasanghika-lokottaravada',
    proponent: 'Mahāsāṃghika & Mahīśāsaka vs. Sarvāstivāda',
    sourceWork: 'Samayabhedoparacanacakra (T.2031); Abhidharmakośabhāṣya VI; Kathāvatthu II.9',
    premises: [
      'P1: Suffering (duḥkha), its origin (samudaya), its cessation (nirodha), and the path (mārga) are not four spatially separated objects, but four aspects of one conditioned predicament and its release.',
      'P2: To truly know "this is suffering" in direct non-conceptual insight is already to see its craving-origin, the possibility of cessation, and the liberating path.',
      'P3: Splitting direct insight into 15–16 separate sequential moments (Sarvāstivāda anupūrva-abhisamaya) implies that for moments 1–4 a person sees suffering completely without yet seeing cessation or path.',
    ],
    bridgeRule: 'Mutual logical-experiential entailment of the Four Noble Truths demands simultaneous realization in one flash of insight.',
    conclusion: 'Therefore, transformative path-penetration occurs in a single instant (eka-kṣaṇa-abhisamaya), not sixteen graded moments.',
    steelmanVersion: 'You cannot deeply understand an illness *as curable disease* without grasping pathology, etiology, health, and therapy as one unified gestalt.',
    classicObjection: 'Sarvāstivāda (AKBh VI): Single-object cognition is fundamental to Abhidharma psychology — one mental moment cannot simultaneously perform four contradictory cognitive functions (comprehending duḥkha, abandoning samudaya, realizing nirodha, cultivating mārga).',
    counterReply: 'Mahāsāṃghikas reply that a single beam of light simultaneously illuminates objects, dispels darkness, reveals the exit, and guides the foot — four functional effects of *one* indivisible act of prajñā.',
    seminarDebateMove: 'Highlight the ironic cross-school alliance: on *eka-abhisamaya*, Theravāda and Mahīśāsaka side *with* Mahāsāṃghika *against* Sarvāstivāda and Dharmaguptaka!',
    teachingAnalogy: 'One strike of a match simultaneously burns fuel, emits light, dispels dark, and warms the room — four descriptions of one instantaneous event.',
  },
  {
    id: 'arg-vasubandhu-alambana-pudgala',
    title: 'Vasubandhu’s Ālambana-Pratyaya Refutation of Pudgalavāda Cognition',
    subfield: 'pudgalavada-person-debates',
    proponent: 'Vasubandhu (Sautrāntika-Abhidharma)',
    sourceWork: 'Abhidharmakośabhāṣya IX (Pudgalaviniścaya)',
    premises: [
      'P1: By shared Abhidharma consensus, perceptual cognition requires an objective causal condition (ālambana-pratyaya) that actually causes consciousness to arise with its perceptual form.',
      'P2: Vātsīputrīyas claim eye-consciousness cognizes the pudgala *when* it sees visible form (rūpa), without the pudgala being identical to rūpa or a distinct sense-object.',
      'P3: Either the pudgala exerts causal efficacy in generating eye-consciousness (in which case it is a distinct substantial entity, dravya, alongside rūpa), or it exerts zero causal efficacy (in which case it is never perceived at all and is a mere conceptual label, prajñapti-sat).',
    ],
    bridgeRule: 'Causal efficacy in cognition (ālambana-pratyayatva) leaves no room for an "inexpressible" middle status between real dravya and nominal prajñapti.',
    conclusion: 'Therefore, the Vātsīputrīya claim that the pudgala is perceived across all six consciousnesses fails, and "person" is strictly prajñapti-sat.',
    steelmanVersion: 'Explanatory parsimony plus causal perception theory: if visible form and eye-faculty already explain 100% of visual cognition, adding an unobservable "person" perched behind visible form does zero causal work.',
    classicObjection: 'Vātsīputrīya: Just as milk is cognized *when* we perceive white color, sweetness, and fluidity without "milk" being a separate 5th color, the pudgala is cognized *upon* the skandhas without being a 6th skandha.',
    counterReply: 'Vasubandhu springs the trap: "Precisely! *Milk* IS purely a conventional name (prajñapti-sat) for color, taste, and touch — it has NO irreducible reality apart from those elements! If pudgala is like milk, you’ve just conceded my Reductionist thesis!"',
    seminarDebateMove: 'Reenact the "milk" (kṣīra) counter-example from AKBh IX — it is one of the sharpest philosophical trap-doors in all Indian philosophy.',
    teachingAnalogy: 'Saying you see a "constellation" when you look at seven stars: the constellation isn’t an eighth invisible glowing object — it is just a human name for the seven stars.',
  },
  {
    id: 'arg-kasyapiya-unripened-karma-dilemma',
    title: 'Theravāda & Sarvāstivāda Critique of Kāśyapīya’s Unripened Past',
    subfield: 'dharmaguptaka-mahisasaka-kasyapiya',
    proponent: 'Kāśyapīya vs. Theravāda (KV I.8) & Sarvāstivāda',
    sourceWork: 'Kathāvatthu I.8 (Kassapika-vāda); Samayabhedoparacanacakra (T.2031)',
    premises: [
      'P1 (Kāśyapīya): If past unwholesome karma ceased completely upon performance, how could a deed committed eons ago still possess the causal power to produce suffering today?',
      'P2 (Kāśyapīya): Conversely, if *ripened* past karma still existed, it would keep ripening endlessly over and over.',
      'P3 (Kāśyapīya): Therefore, past karma exists *until* it fruits (avipakva-atīta = existent) and ceases *upon* fruiting (vipakva-atīta = non-existent).',
    ],
    bridgeRule: 'Karmic efficacy across temporal gaps requires ontological persistence strictly bounded by non-fruition.',
    conclusion: 'Kāśyapīyas conclude that only unripened past dharmas exist alongside the present.',
    steelmanVersion: 'Selectively retaining unripened past karma avoids Sarvāstivāda’s bloated eternalism of spent moments while solving presentism’s action-at-a-temporal-distance puzzle.',
    classicObjection: 'Theravāda (Kathāvatthu I.8) & Sarvāstivāda: Splitting "the past" into existent-unripened vs. non-existent-ripened violates the uniformity of time-impermanence: an *existing* past dharma would have to undergo a *second* death/cessation later when it ripens — which means past dharmas are still changing and impermanent in the past!',
    counterReply: 'Kāśyapīya would reply that "existence" for avipakva-atīta means remaining functionally open/unsettled in the causal ledger, whereas later Sautrāntikas realized they could relocate that "open ledger" into present *bīja* (mental seeds) and avoid past existence altogether.',
    seminarDebateMove: 'Show how the Kāśyapīya dilemma directly motivated Sautrāntika bīja theory: instead of keeping yesterday’s action alive in the past, store its imprint in today’s continuum.',
    teachingAnalogy: 'Keeping an unpaid check active on the bank’s books until cashed — critics ask how a check written last year can physically "die a second time" today when cleared.',
  },
  {
    id: 'arg-harivarman-xikong-dissolution',
    title: 'Harivarman’s Tattvasiddhi Argument for Dharma-Śūnyatā via Two Truths',
    subfield: 'bahusrutiya-prajnaptivada',
    proponent: 'Harivarman (Bahuśrutīya–Sautrāntika Tradition)',
    sourceWork: 'Tattvasiddhi Śāstra (Chengshi lun, T.1646)',
    premises: [
      'P1: Ordinary composite objects (jars, chariots, persons) dissolve upon spatial and temporal division into constituent elements (dharmas), proving pudgala-śūnyatā.',
      'P2: Those putative constituent dharmas (color-atoms, mental instants) themselves only appear conditionally, have no self-subsisting duration across moments, and depend mutually on causes and concepts.',
      'P3: Whatever lacks independent duration and arises solely in dependence lacks ultimate own-being (niḥsvabhāva).',
    ],
    bridgeRule: 'Consistent application of analytical deconstruction across both Two Truths (saṃvṛti vs. paramārtha) leaves no substantial dharmas untouched.',
    conclusion: 'Therefore, both persons and dharmas are ultimately empty (dharma-śūnyatā), and ultimate truth is the cessation/emptiness of fabricated entities.',
    steelmanVersion: 'If you allow "jar" to be empty because it reduces to atoms, consistency demands applying the exact same dependency-razor to the atoms and moments themselves.',
    classicObjection: 'Sarvāstivāda Realist: If even basic dharmas are empty and dissolve into nothingness, what grounds karmic causality and moral distinction? And from the *other* side, Sanlun/Tiantai Madhyamaka objected that Harivarman reaches emptiness merely by breaking wholes into nothing (xikong) rather than seeing forms *themselves* as empty (tikong).',
    counterReply: 'Harivarman answers the realist via Two Truths: karma operates flawlessly at the *saṃvṛti* level of 84 conditioned factors, while *paramārtha* emptiness eradicates the subtle clinging to dharmas that blocks full liberation.',
    seminarDebateMove: 'Compare Harivarman’s two-front vulnerability (too radical for Sarvāstivāda; too analytical/reductive for Tiantai) to situate Tattvasiddhi accurately.',
    teachingAnalogy: 'Zooming in on a digital photograph until every pixel dissolves — Sarvāstivāda stops at the pixels as real bricks; Harivarman zooms past the pixels into empty screen space.',
  },
  {
    id: 'arg-bhaviveka-historiographical-pluralism',
    title: 'The Multi-Stemma Argument Against a Single Nikāya Family Tree',
    subfield: 'regional-transmission-maps',
    proponent: 'Bhāviveka & Modern Historiography (Bareau, Cousins, Frauwallner)',
    sourceWork: 'Bhāviveka, Nikāyabhedavibhaṅgavyākhyāna; Bareau (1955)',
    premises: [
      'P1: Vasumitra (Sarvāstivāda), Dīpavaṃsa (Theravāda), Śāriputraparipṛcchā (Mahāsāṃghika), and Bhāviveka’s three lists disagree fundamentally on both the *date* and *branching order* of the eighteen nikāyas (e.g., whether Vātsīputrīya branched off before or after Sarvāstivāda, or whether Sthavira split into two or three primary trunks).',
      'P2: Epigraphic charters from Gandhāra, Nāgārjunakoṇḍa, and Mathurā attest regional monastic groups (e.g., Aparamahāvinaseliya, Vibhajyavāda, Dharmaguptaka) coexisting in complex non-linear contact across trade routes.',
      'P3: Monastic Vinaya lineages (nikāyas) split locally through sīmā boundary divisions and missionary migration rather than one neat top-down philosophical schism tree.',
    ],
    bridgeRule: 'Conflicting sectarian stemmata plus messy epigraphic geography indicate independent regional lineages retroactively forced into a single "18" schema.',
    conclusion: 'Therefore, any single sectarian genealogy (such as Vasumitra’s alone) must be treated as a localized pedagogical diagram rather than neutral pan-Buddhist history.',
    steelmanVersion: 'Treating sectarian lists as *historical arguments by interested parties* (rather than neutral censuses) unlocks real geography and prevents false chronological anchors.',
    classicObjection: 'Traditional Harmonizers: All 18 schools really did descend cleanly in two centuries from one Pāṭaliputra split; small discrepancies are minor scribal errors.',
    counterReply: 'Discrepancies aren’t minor typos: Dīpavaṃsa makes Sarvāstivāda a late splinter of Mahīśāsaka, whereas Vasumitra places Sarvāstivāda as the direct main stem and Mahīśāsaka as a later branch! Each school places itself closest to the trunk.',
    seminarDebateMove: 'Put Dīpavaṃsa’s stemma and Vasumitra’s stemma side-by-side on screen — ask students to notice how *both* put their own lineage nearest the root.',
    teachingAnalogy: 'Three rival royal dynasties each drawing a family tree that puts their own house on the main trunk and cousins on side twigs.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'op-five-points-classifier',
    title: 'Protocol: Diagnosing Arhat Fallibility Claims (Mahādeva’s Five Points vs. Orthodox Distinctions)',
    subfield: 'mahadeva-five-points',
    purpose: 'Prevent learners from confusing Mahādeva’s specific Five Points with either Vaiśālī Vinaya violations or general Mahāyāna critiques of Śrāvakas.',
    steps: [
      {
        phase: 'Step 1 — Verify Domain (Vinaya vs. Arhat Psychology)',
        operation: 'Check whether the disputed list concerns monastic commodities/eating/money (Vaiśālī Ten Points) or Arhat psychological/physiological limits (Mahādeva’s Five Points).',
        edgeCaseFailure: 'Mixing "accepting gold and silver" into Mahādeva’s Five Points.',
      },
      {
        phase: 'Step 2 — Separate Afflicted (Kliṣṭa) from Non-Afflicted (Akliṣṭa)',
        operation: 'Test whether the claimed flaw entails greed/hatred/delusion (which would refute Arhatship outright) or non-afflicted limitation (mundane ignorance, Māra’s external provocation, conventional uncertainty).',
        edgeCaseFailure: 'Claiming Mahādeva taught Arhats are still lustful or greedy worldlings.',
      },
      {
        phase: 'Step 3 — Trace Sectarian Stance Across Sources',
        operation: 'Cross-check Vasumitra (Mahāsāṃghika/Caitika affirmation) with Kathāvatthu II.1–5 (Pubbaseliya/Aparaseliya vs. Theravāda) and Mahāvibhāṣā juan 99 (Sarvāstivāda rebuttal).',
        edgeCaseFailure: 'Ignoring that Sarvāstivāda itself later conceded non-afflicted ignorance under different terminology.',
      },
    ],
    workedCase: {
      scenario: 'A text states: "An Arhat who does not know the name of a particular medicinal tree still possesses ajñāna, proving Arhats are incomplete compared to Buddhas."',
      diagnosis: 'This directly maps to Point 2 (akliṣṭa-ajñāna) of Mahādeva’s Pañcavastu. In Kathāvatthu II.2, Theravāda concedes the empirical fact (not knowing tree names) while refusing the loaded label "ajñāna" lest it be confused with the fetter of avijjā.',
    },
    applyInDebateOrTeaching: 'Use the kliṣṭa/akliṣṭa filter to show how much of the Five Points dispute was lexical boundary policing alongside a real Buddhological status shift.',
  },
  {
    id: 'op-pudgala-test',
    title: 'Protocol: Evaluating Non-Reductionist Person Claims Against Vasubandhu & Kathāvatthu',
    subfield: 'pudgalavada-person-debates',
    purpose: 'Analyze any argument for a "person" (pudgala) without falling into either a Vedic ātman caricature or blind Abhidharma dismissal.',
    steps: [
      {
        phase: 'Step 1 — Locate the Middle-Way Motivation',
        operation: 'Identify which dual error the Pudgalavādin is escaping: eternalism (separate ātman) vs. annihilationism (no continuity of karmic agency/memory).',
        edgeCaseFailure: 'Treating Vātsīputrīya–Saṃmitīya as covert Vedāntins.',
      },
      {
        phase: 'Step 2 — Check the Relational Formula (Upādāya Prajñapti)',
        operation: 'Verify the "neither identical nor different" (na ca anyo na ca ananyaḥ) status and the fivefold avaktavya taxonomy (T.1649).',
        edgeCaseFailure: 'Confusing Pudgalavāda *upādāya prajñapti* (real dependent entity) with Madhyamaka *upādāya prajñapti* (empty convention).',
      },
      {
        phase: 'Step 3 — Deploy the Two-Front Critique',
        operation: 'Apply Kathāvatthu I.1 (ultimate vs. conventional dichotomy) and Vasubandhu’s AKBh IX ālambana-pratyaya / milk-analogy fork.',
        edgeCaseFailure: 'Using Mahāyāna emptiness scriptures that Vātsīputrīyas did not accept as authoritative.',
      },
    ],
    workedCase: {
      scenario: 'An interlocutor argues: "Just as a melody depends on musical notes yet isn’t identical to one note or separate from notes, the person is an avaktavya emergent reality."',
      diagnosis: 'Classic Pudgalavāda structure (analogous to fire-and-fuel). A Vasubandhu-style response asks: "Does the melody exert causal power *over and above* the sequence of sound-waves hitting the ear?" If not, "melody" is purely prajñapti-sat (like milk); if yes, it acts like an independent dravya.',
    },
    applyInDebateOrTeaching: 'Always steelman the Pudgalavādin’s problem of diachronic moral agency before deploying Vasubandhu’s Reductionist razor.',
  },
  {
    id: 'op-time-and-karma-matrix',
    title: 'Protocol: Mapping Time Ontologies Across Early Nikāya Schools',
    subfield: 'dharmaguptaka-mahisasaka-kasyapiya',
    purpose: 'Rapidly classify any Nikāya school’s position on past, present, future existence and karmic bridging without conflating sister Sthavira schools.',
    steps: [
      {
        phase: 'Step 1 — Check All-Three-Times vs. Presentism vs. Split-Past',
        operation: 'Classify the school into: (A) All 3 times exist (Sarvāstivāda, Later Mahīśāsaka); (B) Present-only exists (Theravāda, Mahāsāṃghika, Earlier Mahīśāsaka); (C) Present + unripened past only (Kāśyapīya).',
        edgeCaseFailure: 'Assuming all Mahīśāsakas held the same view across early and late periods.',
      },
      {
        phase: 'Step 2 — Check the Karmic Bridge Mechanism',
        operation: 'Identify how the school solves delayed karmic ripening: substantial past dharma (Sarvāstivāda), existing avipakva-atīta (Kāśyapīya), subtle mūlāntika-skandhas/bīja (Later Mahīśāsaka/Sautrāntika), or conditional succession (Theravāda).',
        edgeCaseFailure: 'Assuming presentists ignore karmic delayed fruition.',
      },
      {
        phase: 'Step 3 — Cross-Check Antarābhava Alignment',
        operation: 'Test whether the school affirms antarābhava (Sarvāstivāda, Saṃmitīya, Later Mahīśāsaka) or immediate rebirth (Theravāda, Mahāsāṃghika, Earlier Mahīśāsaka).',
        edgeCaseFailure: 'Forgetting that Saṃmitīyas accepted antarābhava while denying sarvam asti.',
      },
    ],
    workedCase: {
      scenario: 'A treatise asserts: "Future dharmas do not exist, ripened past deeds are gone forever, yet an unpaid evil deed from a past life remains existent until its fruit matures."',
      diagnosis: 'Unmistakably Kāśyapīya (avipakva-atīta). Neither Sarvāstivāda (which includes future and ripened past) nor Theravāda (which denies any existing past dharmas).',
    },
    applyInDebateOrTeaching: 'Draw a 3-column timeline (Past | Present | Future) and shade the "existent" cells differently for Sarvāstivāda, Theravāda, Kāśyapīya, and Later Mahīśāsaka.',
  },
  {
    id: 'op-proto-mahayana-locator',
    title: 'Protocol: Distinguishing Proto-Mahāyāna Nikāya Texts from Full Mahāyāna Sūtras',
    subfield: 'bahusrutiya-prajnaptivada',
    purpose: 'Prevent misclassifying Nikāya proto-Mahāyāna works (Mahāvastu, Tattvasiddhi, Prajñaptivāda fragments) as canonical Mahāyāna texts, and vice versa.',
    steps: [
      {
        phase: 'Step 1 — Check Vinaya & Piṭaka Self-Identification',
        operation: 'Verify whether the text explicitly affiliates with one of the 18 Nikāyas (e.g., Mahāvastu = Lokottaravāda Vinaya Avadāna; Tattvasiddhi = Bahuśrutīya-rooted Abhidharma).',
        edgeCaseFailure: 'Calling the Mahāvastu a "Mahāyāna Sūtra" merely because it teaches ten Bodhisattva bhūmis.',
      },
      {
        phase: 'Step 2 — Test the Universalization of the Bodhisattva Vow',
        operation: 'Check whether Arhatship is still honored as a valid terminal liberation for Śrāvakas (typical of Nikāya proto-Mahāyāna) or subordinated/reinterpreted as provisional (Ekayāna Mahāyāna).',
        edgeCaseFailure: 'Conflating Lokottaravāda elevation of the Buddha with Lotus Sūtra rejection of the three vehicles.',
      },
      {
        phase: 'Step 3 — Evaluate How Śūnyatā Is Argued',
        operation: 'Determine whether emptiness is derived analytically via Two-Truths disintegration (Bahuśrutīya/Tattvasiddhi xikong) or dialectically via non-arising svabhāva-emptiness (Prajñāpāramitā/Nāgārjuna).',
        edgeCaseFailure: 'Treating Prajñaptivāda nominalism as fully identical to Candrakīrti’s Prāsaṅgika Madhyamaka.',
      },
    ],
    workedCase: {
      scenario: 'A text elevates a supramundane Buddha whose bodily fatigue is lokānuvartana and outlines ten Bodhisattva grounds (Durārohā to Abhiṣeka), yet opens as part of the Vinaya Piṭaka.',
      diagnosis: 'Lokottaravāda Mahāvastu — a proto-Mahāyāna Nikāya work, NOT a Mahāyāna sūtra.',
    },
    applyInDebateOrTeaching: 'Use a spectrum model (Conservative Sthavira → Proto-Mahāyāna Nikāyas → Early Mahāyāna Sūtras) rather than a binary wall.',
  },
  {
    id: 'op-epigraphic-doxographic-triangulation',
    title: 'Protocol: Triangulating Nikāya History Across Text, Inscription, and Pilgrim Reports',
    subfield: 'regional-transmission-maps',
    purpose: 'Correct survival bias in Buddhist historiography by cross-checking doctrinal treatises against stone epigraphy and Chinese pilgrimage records.',
    steps: [
      {
        phase: 'Step 1 — Identify Authorial Bias of the Doxography',
        operation: 'Note the home school of the text (Vasumitra = Sarvāstivāda; Dīpavaṃsa = Theravāda Mahāvihāra; Śāriputraparipṛcchā = Mahāsāṃghika).',
        edgeCaseFailure: 'Treating Vasumitra or Dīpavaṃsa as neutral journalism.',
      },
      {
        phase: 'Step 2 — Anchor in Contemporary Epigraphy & Manuscripts',
        operation: 'Check Kharōṣṭhī scrolls (Gandhāra), Brāhmī cave inscriptions (Karle, Nāsik, Mathurā, Sārnāth), and Ikṣvāku inscriptions (Nāgārjunakoṇḍa).',
        edgeCaseFailure: 'Overlooking that "Andhaka" never appears as a self-title in Andhra inscriptions.',
      },
      {
        phase: 'Step 3 — Adjust for Geographic Demographics (Faxian, Xuanzang, Yijing)',
        operation: 'Weight demographic claims using 5th–7th century pilgrim monastery/monk counts across regions.',
        edgeCaseFailure: 'Assuming Theravāda was the majority mainland school because Pāli survived intact.',
      },
    ],
    workedCase: {
      scenario: 'A student writes: "By the 6th century CE, Pudgalavāda had died out as a minor discredited sect refuting Vasubandhu, while Theravāda dominated northern India."',
      diagnosis: 'Reversed by triangulation: Sārnāth Gupta inscriptions and Xuanzang’s 7th-century Da Tang Xiyu Ji prove Saṃmitīya (Pudgalavāda) was the single most populous nikāya in Sindh, Valabhī, and the Gangetic plain, whereas Theravāda was centered in Sri Lanka and South India.',
    },
    applyInDebateOrTeaching: 'Always pair doctrinal study with a geographic map of inscriptions so ideas stay anchored in real monasteries.',
  },
];

export const addedWisdom: string[] = [
  'A Buddhist nikāya is born when two groups stop chanting the Prātimokṣa together inside one sīmā — not when two scholars disagree in an Abhidharma commentary.',
  'Read the Śāriputraparipṛcchā alongside the Dīpavaṃsa to cure heresiological gullibility: the "rebel" Mahāsāṃghikas may well have been the Vinaya textual originalists.',
  'Aśoka’s Schism Edicts dress schismatics in white lay robes to enforce monastic unity, without once mentioning Mahādeva, Abhidharma, or a philosophical heresy.',
  'Separate the Ten Vaiśālī Indulgences (salt in a horn, money, afternoon eating) from Mahādeva’s Five Points (Arhat limits) — collapsing them erases a century of history.',
  'Mahādeva’s Five Points did not slander awakening; they drew an honest boundary between moral liberation (kleśa-destruction) and Buddha-omniscience.',
  'The "Two Mahādevas" puzzle reveals how northern polemicists retrofitted an Andhra Caitika debate backward onto the root split at Pāṭaliputra.',
  'Lokānuvartana turns the Buddha’s human infirmities from karmic leftovers (pubbakamma) into compassionate theater (nirmāṇakāya) — without denying his past Bodhisattva struggles.',
  'Mahāsāṃghika single-instant insight (eka-kṣaṇa-abhisamaya) anticipates Chan sudden awakening inside early Indian Abhidharma.',
  'Mahāsāṃghika prabhāsvaracitta kept AN I.49’s luminous mind alive across centuries until Tathāgatagarbha treatises built an entire soteriology upon it.',
  'Pudgalavāda asked the hardest question in Buddhist metaphysics: if everything perishes in a single flash, what binds *this* past deed to *this* future responsibility?',
  'The Vātsīputrīya fire-and-fuel analogy failed Vasubandhu’s elemental physics (fire atoms vs. wood atoms), yet its underlying defense of non-reductive emergence still challenges reductionists today.',
  'Kathāvatthu I.1 and Vasubandhu’s AKBh IX wield the exact same weapon against Pudgalavāda: force the middle category (avaktavya) to collapse into either real substance (dravya) or mere label (prajñapti).',
  'Buddhism’s global ordination map still runs on early sectarianism: East Asian monks and nuns take Dharmaguptaka vows even when studying Madhyamaka, Chan, or Pure Land.',
  'One Sutta (MN 142) launched two opposing institutions: Mahīśāsaka communal Saṅgha endowments vs. Dharmaguptaka stūpa and relic devotion.',
  'Prajñaptivāda and Bahuśrutīya prove that "emptiness of dharmas" did not drop out of the sky with Nāgārjuna — its conceptual laboratory stood inside the Mahāsāṃghika nikāyas.',
  'Inscriptions at Nāgārjunakoṇḍa and Karle show rival nikāyas sharing royal benefactors and rock-cut valleys in peaceful neighborhood proximity, refuting myths of perpetual sectarian war.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-root-schism',
    topic: 'Why Doctrine Didn’t Cause the First Buddhist Schism',
    subfield: 'root-schism-historiography',
    noviceExplanation:
      'People often assume Buddhism split into eighteen schools the way Christianity split over theology. In early Buddhism, two monks could disagree completely on metaphysics and still live peacefully in the same monastery as long as they followed the same Vinaya rules and chanted the Prātimokṣa together inside one boundary (sīmā). A formal split (saṅghabheda) happened only when they refused to perform rituals together.',
    expertDefense:
      'Comparative Vinaya analysis (Bechert, Cousins, Sasaki) shows Cullavagga VII.5 and Mahāvagga X.5 define saṅghabheda strictly in procedural kammavācā/uposatha terms, corroborated by Aśoka’s Schism Edicts and the Mahāsāṃghika Śāriputraparipṛcchā (T.1465), whereas doctrinal etiologies like Mahādeva’s Five Points appear only in later Abhidharma doxographies.',
    socraticSequence: [
      'If two philosophers in our monastery disagree on whether past karma exists, what happens on full-moon uposatha night according to the Vinaya?',
      'Since they still chant the same Prātimokṣa together, has a formal saṅghabheda occurred?',
      'Then why do Vasumitra and the Dīpavaṃsa blame later splits on doctrines or Vaiśālī heresies instead of mundane Prātimokṣa expansions?',
    ],
    memorableAnalogy:
      'Two judges with opposing legal philosophies still sitting on the same Supreme Court bench (pluralism) vs. setting up two rival courthouses in the same city and ignoring each other’s rulings (saṅghabheda).',
    commonAudienceTrap:
      'Assuming "eighteen nikāyas" means eighteen mutually incompatible creedal denominations with separate philosophical catechisms.',
  },
  {
    id: 'ts-mahadeva-five-points',
    topic: 'Mahādeva’s Five Points: Demoting the Arhat Without Destroying Liberation',
    subfield: 'mahadeva-five-points',
    noviceExplanation:
      'Mahādeva’s Five Points didn’t say Arhats were frauds! They said an Arhat has ended greed, hatred, and delusion, yet isn’t an omniscient superhero: an Arhat can still forget a road name, have an involuntary wet dream triggered by Māra, ask directions, or need a teacher to confirm their attainment.',
    expertDefense:
      'By separating moral defilement-obstruction (kleśāvaraṇa, severed by Arhats via āsravakṣaya) from non-afflicted cognitive limitation (akliṣṭa-ajñāna, severed only by Buddhas via daśabala), Mahādeva’s Pañcavastu opened the conceptual wedge between Śrāvakas and Buddhas — a debate preserved historically in Kathāvatthu II.1–5 against Andhra Pubbaseliyas and Aparaseliyas.',
    socraticSequence: [
      'When an Arhat eliminates greed, hatred, and delusion, does that automatically give them knowledge of every botanical name in India?',
      'If an Arhat has to ask a villager which road leads to Rājagaha, should we call that "ignorance" or "fetter-level delusion"?',
      'Why might elevating the Buddha above such limitations lead a community to look down on Arhatship as an incomplete goal?',
    ],
    memorableAnalogy:
      'A Nobel-winning cardiologist who has cured every trace of heart disease in herself yet still asks a taxi driver for directions and catches a seasonal sneeze.',
    commonAudienceTrap:
      'Confusing Mahādeva’s Five Points (Arhat fallibility) with the Ten Vinaya Indulgences of Vaiśālī (carrying salt in a horn, accepting money).',
  },
  {
    id: 'ts-lokottaravada',
    topic: 'Lokottaravāda Supramundane Buddha & Lokānuvartana',
    subfield: 'mahasanghika-lokottaravada',
    noviceExplanation:
      'In the Lokottaravāda school, once the Buddha awakened, he was completely beyond ordinary worldly karma and frailty. When scriptures show him bathing, eating, or getting a backache, he isn’t really sick or tired — he is kindly acting human (lokānuvartana) so ordinary people feel inspired and don’t think awakening is impossible for mortals.',
    expertDefense:
      'In Mahāvastu I.159–170, Lokottaravāda preserves the historical Śākyamuni’s narrative while transferring real karmic struggle exclusively to his past Bodhisattva careers (framed in ten daśabhūmis). Post-Bodhi physical infirmities are reinterpreted as nirmāṇakāya lokānuvartana rather than Theravāda-Apadāna pubbakamma remnants, bridging Nikāya Buddhology and Mahāyāna Trikāya.',
    socraticSequence: [
      'If a Buddha has burned up 100% of unwholesome karma, how can he suffer a painful backache at age eighty?',
      'Compare two answers: "old karma leftover" (Theravāda Apadāna) vs. "compassionate stage-play" (Lokottaravāda lokānuvartana) — which protects Buddha-purity better?',
      'What risk does lokānuvartana introduce regarding the Buddha’s real human relatability?',
    ],
    memorableAnalogy:
      'A fluent bilingual professor speaking simple, halting words on the first day of class — not out of ignorance, but to meet beginners where they stand.',
    commonAudienceTrap:
      'Declaring Lokottaravāda a "Mahāyāna sect" when in fact it was a Śrāvaka Vinaya nikāya whose Bhikṣuṇī Vinaya and Mahāvastu belong squarely to Nikāya literature.',
  },
  {
    id: 'ts-pudgalavada',
    topic: 'Pudgalavāda: Why Smart Buddhists Posited an "Inexpressible" Person',
    subfield: 'pudgalavada-person-debates',
    noviceExplanation:
      'Don’t dismiss Pudgalavādins as clumsy heretics who secretly believed in a Hindu soul! They rejected an eternal soul completely. Instead, they asked a razor-sharp question: "If there is no person at all beyond fleeting moments, who carries the karmic burden from childhood to old age, or remembers yesterday?" Their answer was the person (pudgala) — like fire to wood, neither the same as the wood nor floating without it.',
    expertDefense:
      'Pudgalavāda (Sāṃmitīyanikāya Śāstra T.1649; AKBh IX) formulated upādāya prajñapti within a fivefold knowable taxonomy (pañca-jñeyavastu) anchored in the Bhārahāra Sutta (SN 22.22), positioning the avaktavya pudgala between eternalism and annihilationism. Its systematic collapse under Kathāvatthu I.1’s binary and Vasubandhu’s ālambana-pratyaya / milk-fork catalyzed Sautrāntika bīja theory and analytic Buddhist philosophy.',
    socraticSequence: [
      'Read SN 22.22: if the five aggregates are "the burden," can a burden carry itself?',
      'Why does the Vātsīputrīya refuse to say the person is *identical* to the skandhas, yet equally refuse to say it is *separate* from them?',
      'How does Vasubandhu spring the trap on their "fire-and-fuel" and "milk" analogies using dravya vs. prajñapti?',
    ],
    memorableAnalogy:
      'Fire and fuel (Vātsīputrīya) vs. a constellation of stars (Vasubandhu): is the "Big Dipper" a real eighth entity hovering over seven stars, or just a handy label?',
    commonAudienceTrap:
      'Assuming Pudgalavādins were a tiny, defeated fringe sect, when Xuanzang’s 7th-century census shows Saṃmitīyas were arguably the largest single nikāya in India.',
  },
  {
    id: 'ts-dharmaguptaka-mahisasaka-kasyapiya',
    topic: 'Merit Economics & Unripened Past: Dharmaguptaka, Mahīśāsaka & Kāśyapīya',
    subfield: 'dharmaguptaka-mahisasaka-kasyapiya',
    noviceExplanation:
      'Three sister schools in the Sthavira family give us vivid snapshots of Buddhism in motion: Dharmaguptakas championed stūpa donations to the Buddha (and gave East Asia its monastic vows); Mahīśāsakas countered that giving to the living Saṅgha is even better; and Kāśyapīyas solved time-travel puzzles by saying past karma stays real *only* until its check is cashed (avipakva-atīta).',
    expertDefense:
      'Each school occupied an instructive doctrinal midpoint: Dharmaguptaka combined Buddha-dāna devotion with gradual 16-moment abhisamaya; Mahīśāsaka shifted chronologically from Vibhajyavāda presentism and anti-antarābhava toward Sarvāstivāda-adjacent time/seeds (mūlāntika-skandha) and nine asaṃskṛtas; Kāśyapīya’s avipakva-atīta exposed the exact instability that propelled Sautrāntika mental seeds.',
    socraticSequence: [
      'In MN 142, why did the Buddha tell his stepmother to give the robe to the Saṅgha rather than to him personally?',
      'If you reverse that into Dharmaguptaka stūpa-merit, how does your monastery’s fundraising and architecture change?',
      'If past karma disappears immediately, how does a deed from ten years ago ripen today — and why does Kāśyapīya’s "unripened past exists" fix half the problem while creating another?',
    ],
    memorableAnalogy:
      'Kāśyapīya’s unripened past is an unpaid IOU sitting in the active drawer until settled; once paid, it’s shredded.',
    commonAudienceTrap:
      'Swapping Dharmaguptaka (Buddha > Saṅgha) with Mahīśāsaka (Saṅgha > Buddha), or treating Earlier and Later Mahīśāsakas as unchanging.',
  },
  {
    id: 'ts-bahusrutiya-prajnaptivada',
    topic: 'Proto-Mahāyāna Inside the Nikāyas: Bahuśrutīya & Prajñaptivāda',
    subfield: 'bahusrutiya-prajnaptivada',
    noviceExplanation:
      'Before Nāgārjuna wrote a single Madhyamaka verse, two Mahāsāṃghika sub-schools — the Bahuśrutīyas and Prajñaptivādins — were already arguing that emptiness (śūnyatā) belongs to the highest supramundane teaching and that ordinary conditioned elements are just conceptual labels (prajñapti), not solid bricks.',
    expertDefense:
      'Emerging as internal correctives to Kukkuṭika hyper-pessimism, Prajñaptivāda severed simple identity between bare skandhas and duḥkha while demoting saṃskṛta-dharmas and āyatanas to prajñapti, and Bahuśrutīya canonized five lokottara seals culminating in Harivarman’s Tattvasiddhi Śāstra (T.1646) proving both pudgala- and dharma-śūnyatā via Two Truths.',
    socraticSequence: [
      'Why would Kukkuṭika’s claim that "every conditioned element is pure burning misery" eventually provoke an internal pushback?',
      'What happens to Abhidharma realism once Prajñaptivāda calls conditioned dharmas themselves mere *prajñapti*?',
      'Compare how *prajñapti* functions in Pudgalavāda versus Prajñaptivāda — why do identical technical terms point in opposite directions?',
    ],
    memorableAnalogy:
      'Early Abhidharma treats elements like solid LEGO bricks; Prajñaptivāda points out that even the "bricks" are relational shapes of interdependence.',
    commonAudienceTrap:
      'Jumping straight from Pāli Nikāyas to Nāgārjuna without noticing the intermediate nominalist workshops of Prajñaptivāda and Bahuśrutīya.',
  },
  {
    id: 'ts-regional-geography',
    topic: 'Reading the Map: Why Survival Bias Hides India’s Real Buddhist Demographics',
    subfield: 'regional-transmission-maps',
    noviceExplanation:
      'Because Theravāda’s Pāli canon survived intact in Sri Lanka and Southeast Asia, people imagine ancient India was mostly Theravāda. In reality, stone inscriptions and Chinese travelers reveal that mainland India was dominated by Sarvāstivādins in the northwest, Dharmaguptakas along the Silk Road gate, Saṃmitīyas across western/central India, and Caitika Mahāsāṃghikas in Andhra.',
    expertDefense:
      'Triangulating Kharōṣṭhī manuscripts (Gandhāra Dharmaguptaka), Mathurā–Kaśmīra Sarvāstivāda centers, Karle/Nāsik Western Deccan cave charters, Ikṣvāku Nāgārjunakoṇḍa inscriptions (Aparaśaila, Bahuśrutīya, Mahīśāsaka, Tambapaṇṇaka side-by-side), and Xuanzang’s ~66,000 Saṃmitīya count corrects insular survival bias and illuminates Buddhaghosa’s "Andhaka" umbrella.',
    socraticSequence: [
      'Why is Pāli the only complete Indian-language Nikāya canon surviving today — does that prove Theravāda had the most monks in Gupta India?',
      'What does the coexistence of Aparaśaila, Bahuśrutīya, Mahīśāsaka, and Sri Lankan monks at Nāgārjunakoṇḍa tell us about sectarian hostility?',
      'Why do East Asian monks follow a Vinaya from Gandhāra (Dharmaguptaka) rather than from Sri Lanka or Sindh?',
    ],
    memorableAnalogy:
      'Mistaking the one library building that survived a coastal hurricane (Sri Lanka) for the largest publishing house on the continent.',
    commonAudienceTrap:
      'Treating Buddhaghosa’s "Andhaka" as a single self-proclaimed ancient sect rather than a 5th-century geographical catch-all for four Śrīparvata Caitika branches.',
  },
];
