import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-deconstructing-person-to-paramattha',
    title: 'Analytical Deconstruction: From "Person" (Paññatti) to Four Paramatthas',
    subfield: 'paramattha-vs-pannatti',
    arcSummary:
      'Traces how Vibhajjavāda dissolves an ordinary self-narrative ("I am angry at this table") through Puggalapaññatti and Dhammasaṅgaṇī into four irreducible ultimate categories.',
    synthesisTakeaway:
      'Deconstruction removes the imaginary owner without denying lived experience or moral responsibility.',
    linkedConceptIds: ['citta-ultimate', 'cetasika-52', 'rupa-28', 'pannatti-twofold'],
    steps: [
      {
        stepNumber: 1,
        label: 'Isolate Nāma-Paññatti & Attha-Paññatti',
        thinkerOrText: 'Puggalapaññatti; Abhidhammatthasaṅgaha VIII.29–32',
        claim: 'Terms like "I," "you," and "table" are linguistic pointers (nāma-paññatti) referring to composite conceptual constructs (attha-paññatti) lacking intrinsic causal efficacy.',
        transitionWhy: 'Stripping conventional labels exposes the raw experiential stream underneath.',
      },
      {
        stepNumber: 2,
        label: 'Split Experience into Nāma and Rūpa',
        thinkerOrText: 'Dhammasaṅgaṇī; Visuddhimagga XVIII',
        claim: 'What resists/deforms (heat, hardness, visual form) is rūpa; what inclines toward an object (knowing and feeling) is nāma.',
        transitionWhy: 'Even "mind" (nāma) is still too coarse—knowing is distinct from feeling or hating.',
      },
      {
        stepNumber: 3,
        label: 'Factor Nāma into Citta and 52 Cetasikas',
        thinkerOrText: 'Abhidhammatthasaṅgaha Ch. I–II',
        claim: 'The bare act of cognizing is citta; accompanying displeasure (domanassa), aversion (dosa), contact, and volition are distinct co-arisen cetasikas.',
        transitionWhy: 'Having isolated conditioned phenomena, we must distinguish them from the unconditioned goal.',
      },
      {
        stepNumber: 4,
        label: 'Identify Nibbāna as Fourth Asaṅkhata Paramattha',
        thinkerOrText: 'Dhammasaṅgaṇī §1409; Visuddhimagga XVI',
        claim: 'All citta, cetasika, and rūpa undergo uppāda-ṭhiti-bhaṅga, leaving Nibbāna as the sole unconditioned ultimate reality realized at the Noble Path.',
        transitionWhy: 'Only by contrasting conditioned paramatthas with unconditioned Nibbāna does analytical deconstruction serve liberation.',
      },
    ],
  },
  {
    id: 'chain-kalapa-to-vipassana-ghana',
    title: 'From Physical Kalāpa Bundles to Shattering Fourfold Compactness',
    subfield: 'sabhava-momentary-ontology',
    arcSummary:
      'Follows Theravāda physical ontology from the minimal 8-fold material cluster (suddhaṭṭhaka) through 17-moment lifespans to the dissolution of fourfold compactness (ghana).',
    synthesisTakeaway:
      'Matter in Theravāda is not dead static stuff, but rhythmic, 17-moment micro-clusters bound by four causal origins.',
    linkedConceptIds: ['rupa-kalapa', 'khanavada-1-to-17-ratio', 'ghana-fourfold-compactness'],
    steps: [
      {
        stepNumber: 1,
        label: 'Four Primaries Always Co-Arise',
        thinkerOrText: 'Visuddhimagga XI.87–108',
        claim: 'Hardness (paṭhavī), cohesion (āpo), heat (tejo), and oscillation (vāyo) never exist in isolation; they support one another via aññamañña-paccaya.',
        transitionWhy: 'With derived properties added, they crystallize into minimal functional packets.',
      },
      {
        stepNumber: 2,
        label: 'Formation of 21 Kalāpa Bundles',
        thinkerOrText: 'Abhidhammatthasaṅgaha VI.16–22',
        claim: 'Depending on kamma, citta, utu, or āhāra, 8 to 13 rūpas co-arise in microscopic kalāpas separated by space-element (ākāsa-dhātu).',
        transitionWhy: 'These clusters persist just long enough to anchor sensory interaction.',
      },
      {
        stepNumber: 3,
        label: 'The 17-Mind-Moment Lifespan',
        thinkerOrText: 'Abhidhammatthasaṅgaha IV.7; Visuddhimagga XX.24',
        claim: 'Each kalāpa spans 17 cittakkhaṇas (51 sub-moments), enabling eye-sensitivity and visible color to endure across a full sense-door cognitive process.',
        transitionWhy: 'Because new kalāpas replace old ones seamlessly every moment, everyday perception hallucinates permanence.',
      },
      {
        stepNumber: 4,
        label: 'Dissecting Ghana in Insight',
        thinkerOrText: 'Paramatthamañjūsā; Visuddhimagga XX',
        claim: 'Vipassanā pierces samūha-ghana (splitting kalāpas into 4 primaries) and santati-ghana (seeing rapid replacement), collapsing the illusion of bodily solidity.',
        transitionWhy: 'Ontology becomes direct phenomenological disenchantment.',
      },
    ],
  },
  {
    id: 'chain-maranasanna-rebirth-bridge',
    title: 'Death-Proximate Process (Maraṇāsanna-vīthi) to Next-Life Bhavaṅga',
    subfield: 'cittavithi-bhavanga',
    arcSummary:
      'Maps the exact Abhidhamma causal chain connecting a dying person’s final five javanas through cuti-citta instantaneously into the next existence without an intermediate bardo.',
    synthesisTakeaway:
      'Rebirth continuity requires neither an enduring soul nor a traveling astral ghost—only anantara-paccaya and nānākkhaṇika-kamma.',
    linkedConceptIds: ['patisandhi-bhavanga-cuti', 'no-antarabhava-argument', 'bhavanga-continuum'],
    steps: [
      {
        stepNumber: 1,
        label: 'Final Five Weakened Javanas',
        thinkerOrText: 'Abhidhammatthasaṅgaha V.30–32; Visuddhimagga XVII',
        claim: 'As kammaja-rūpa stops originating 17 moments before death, the dying mind runs only 5 javanas taking a kamma, kammanimitta, or gatinimitta object.',
        transitionWhy: 'The final javana or registration passes into the last moment of the current life.',
      },
      {
        stepNumber: 2,
        label: 'Dissolution of Cuti-Citta',
        thinkerOrText: 'Abhidhammatthasaṅgaha V.32',
        claim: 'Cuti-citta arises once, echoing the dying life’s original paṭisandhi-bhavaṅga type and object, and dissolves at its bhaṅga sub-moment.',
        transitionWhy: 'Anantara-paccaya tolerates zero mental gap (except in Nirodha-samāpatti or parinibbāna).',
      },
      {
        stepNumber: 3,
        label: 'Instantaneous Paṭisandhi-Citta',
        thinkerOrText: 'Kathāvatthu VIII.2; Visuddhimagga XVII.163',
        claim: 'Impelled by craving and propelled by the matured kamma via nānākkhaṇika-kamma-paccaya, paṭisandhi arises in the very next mind-moment seizing the dying javanas’ object.',
        transitionWhy: 'Conception immediately establishes the baseline stream for the whole new lifespan.',
      },
      {
        stepNumber: 4,
        label: 'Stabilization into New Bhavaṅga',
        thinkerOrText: 'Abhidhammatthasaṅgaha V.33',
        claim: 'Following paṭisandhi, 16 moments of identical bhavaṅga flow before the first subtle craving-for-existence mind-door process (bhava-nikanti) arises in the new womb or plane.',
        transitionWhy: 'The cycle of paṭisandhi → bhavaṅga → vīthi → cuti begins anew.',
      },
    ],
  },
  {
    id: 'chain-patthana-to-master-four',
    title: 'Synthesizing the 24 Paṭṭhāna Paccayas into Anuruddha’s Four Master Relations',
    subfield: 'patthana-24-conditions',
    arcSummary:
      'Demonstrates how the labyrinthine 24 conditions of the canonical Paṭṭhāna compress elegantly into four master headings in Abhidhammatthasaṅgaha Ch. VIII.',
    synthesisTakeaway:
      'Every causal relationship in the Theravāda universe reduces to object, decisive habit/contiguity, volition, or present co-support.',
    linkedConceptIds: ['patthana-24-overview', 'upanissaya-threefold', 'sahajata-annamanna'],
    steps: [
      {
        stepNumber: 1,
        label: 'Ārammaṇa Cluster (Object Relations)',
        thinkerOrText: 'Abhidhammatthasaṅgaha VIII.28',
        claim: 'Subsumes ārammaṇa, ārammaṇādhipati, ārammaṇūpanissaya, and ārammaṇa-purejāta under cognitive-object conditioning.',
        transitionWhy: 'Consciousness is irreducibly intentional—it always requires an object.',
      },
      {
        stepNumber: 2,
        label: 'Upanissaya Cluster (Contiguity & Habit)',
        thinkerOrText: 'Abhidhammatthasaṅgaha VIII.28',
        claim: 'Subsumes anantara, samanantara, natthi, vigata, āsevana, and pakatūpanissaya under sequential/habitual decisive inducement.',
        transitionWhy: 'Explains unbroken mental succession and psychological character formation over time.',
      },
      {
        stepNumber: 3,
        label: 'Kamma Cluster (Volitional Shaping)',
        thinkerOrText: 'Abhidhammatthasaṅgaha VIII.28',
        claim: 'Retains both synchronous sahajāta-kamma and asynchronous nānākkhaṇika-kamma as the unique bridge between moral action and future maturation.',
        transitionWhy: 'Distinguishes physical/sequential laws from ethical karmic causation.',
      },
      {
        stepNumber: 4,
        label: 'Atthi Cluster (Present Co-Presence)',
        thinkerOrText: 'Abhidhammatthasaṅgaha VIII.28',
        claim: 'Subsumes hetu, sahajāta, aññamañña, nissaya, purejāta, pacchājāta, vipāka, āhāra, indriya, jhāna, magga, sampayutta, vippayutta, and avigata under present supportive existence.',
        transitionWhy: 'Reveals that contemporary mutual/nested presence drives most moment-to-moment functioning.',
      },
    ],
  },
  {
    id: 'chain-kathavatthu-polemic-evolution',
    title: 'From Third Council Orthodoxy to Pan-Sectarian Polemics in Kathāvatthu',
    subfield: 'kathavatthu-logic',
    arcSummary:
      'Traces how Kathāvatthu deploys a single core Vibhajjavāda ontology (presentism + non-substantialism + path irreversibility) across disparate opponents.',
    synthesisTakeaway:
      'All major Kathāvatthu refutations flow from one consistent rule: reject hidden metaphysical substrates and preserve causal directness.',
    linkedConceptIds: ['kathavatthu-atthamukha', 'kv-puggalakatha-critique', 'kv-sarvam-asti-critique'],
    steps: [
      {
        stepNumber: 1,
        label: 'Eliminate the Ineffable Person (Kv I.1)',
        thinkerOrText: 'Moggaliputta Tissa vs. Vātsīputrīya–Sammatīya',
        claim: 'Exposes the puggala as neither identical with nor distinct from the aggregates, demoting it to paññatti.',
        transitionWhy: 'Once the person-substrate is cleared away, temporal and soteriological substrates must also be audited.',
      },
      {
        stepNumber: 2,
        label: 'Eliminate Pan-Temporal Existence (Kv I.6)',
        thinkerOrText: 'Sakavādin vs. Sarvāstivāda',
        claim: 'Refutes sarvam asti by showing past/future cannot exist now without erasing temporal distinction or multiplying eternal essences.',
        transitionWhy: 'With past/future gone, continuity across death must be immediate.',
      },
      {
        stepNumber: 3,
        label: 'Eliminate Gap-Vehicles & Mind-Dissociated Forces (Kv VIII.2, IX.4)',
        thinkerOrText: 'Sakavādin vs. Pubbaseliya, Mahāsāṃghika & Sarvāstivāda',
        claim: 'Rejects antarābhava and citta-vippayutta anusayas in favor of direct anantara mental succession.',
        transitionWhy: 'Ensures that defilements reside purely in mind and can be cleanly uprooted by mind.',
      },
      {
        stepNumber: 4,
        label: 'Guarantee Irreversible Arahantship & Historical Buddha (Kv I.2, XVIII.1)',
        thinkerOrText: 'Sakavādin vs. Sammatīya & Vetulyaka',
        claim: 'Defends the permanent eradication of fetters at Arahatta-magga and the conditioned historicity of Gotama’s body and speech.',
        transitionWhy: 'Completes the Vibhajjavāda synthesis of rigorous analytic realism and soteriological certainty.',
      },
    ],
  },
  {
    id: 'chain-commentarial-lineage',
    title: 'From Sīhala Aṭṭhakathā to Buddhaghosa, Anuruddha & Ledi Sayadaw',
    subfield: 'commentarial-visuddhimagga',
    arcSummary:
      'Charts the 1,500-year institutional evolution of Theravāda Abhidhamma exegesis from ancient Sri Lankan commentaries through medieval compendia to modern Burmese critical revival.',
    synthesisTakeaway:
      'Theravāda Abhidhamma remained intellectually alive through continuous commentarial self-correction.',
    linkedConceptIds: ['visuddhimagga-structure', 'abhidhammatthasangaha-synthesis', 'ledi-paramatthadipani'],
    steps: [
      {
        stepNumber: 1,
        label: 'Mahāvihāra Sīhala Commentaries & Buddhaghosa (5th c. CE)',
        thinkerOrText: 'Buddhaghosa (Visuddhimagga, Aṭṭhasālinī, Sammohavinodanī)',
        claim: 'Synthesizes lost Old Sinhala (Mahā-aṭṭhakathā) exegesis into authoritative Pāli commentaries and the Visuddhimagga blueprint.',
        transitionWhy: 'Huge commentaries required systematic condensation and sub-commentarial precision.',
      },
      {
        stepNumber: 2,
        label: 'Topical Manuals & Sub-Commentaries (5th–8th c. CE)',
        thinkerOrText: 'Buddhadatta (Abhidhammāvatāra) & Dhammapāla (Paramatthamañjūsā)',
        claim: 'Buddhadatta reorganizes Abhidhamma around the 4 paramatthas; Dhammapāla and Ānanda compose Mahāṭīkā and Mūlaṭīkā clarifying ontological edges.',
        transitionWhy: 'Created the scholastic vocabulary ready for ultimate pedagogical compression.',
      },
      {
        stepNumber: 3,
        label: 'Compendium Synthesis & Medieval Ṭīkā (11th–12th c. CE)',
        thinkerOrText: 'Ācariya Anuruddha (Abhidhammatthasaṅgaha) & Sumaṅgala (Vibhāvinī)',
        claim: 'Anuruddha distills the entire Abhidhamma into 9 chapters; Sumaṅgala’s ṭīkā becomes the standard monastic curriculum textbook.',
        transitionWhy: 'Centuries of textbook memorization risked turning fluid process-terms into rigid nominal definitions.',
      },
      {
        stepNumber: 4,
        label: 'Critical De-Reification & Lay Democratization (1897–20th c.)',
        thinkerOrText: 'Ledi Sayadaw (Paramatthadīpanī) & Burmese Vipassanā Revival',
        claim: 'Ledi Sayadaw audits Sumaṅgala’s ṭīkā on sabhāva and ṭhiti using canonical Paṭṭhāna, while opening Abhidhamma and dry-insight practice to laypeople.',
        transitionWhy: 'Reconnected 20th-century global vipassanā directly to canonical Abhidhamma rigor.',
      },
    ],
  },
  {
    id: 'chain-nirodha-anantara-edge',
    title: 'Nirodha-samāpatti: Stress-Testing Cittaniyāma & Anantara-paccaya',
    subfield: 'commentarial-visuddhimagga',
    arcSummary:
      'Follows the step-by-step entry, up-to-7-day suspension of mind, and emergence from Nirodha-samāpatti to reveal how Abhidhamma defines mental contiguity.',
    synthesisTakeaway:
      'Anantara-paccaya means "zero intervening cittas," not "zero intervening physical clock-time."',
    linkedConceptIds: ['nirodha-samapatti', 'anantara-natthi-vigata'],
    steps: [
      {
        stepNumber: 1,
        label: 'Dual Mastery Prerequisites',
        thinkerOrText: 'Visuddhimagga XXIII.18–30',
        claim: 'Only Anāgāmins or Arahants possessing all 8 mundane samāpattis can enter by alternating jhāna absorption with vipassanā on each level’s formations.',
        transitionWhy: 'Reaching the 8th absorption (nevasaññānāsaññāyatana) prepares total cessation.',
      },
      {
        stepNumber: 2,
        label: 'Cessation of Citta & Cittaja-rūpa',
        thinkerOrText: 'Visuddhimagga XXIII.31–42',
        claim: 'After 2 moments of 4th arūpa javana, citta, cetasika, and cittaja-rūpa cease completely for a pre-determined duration (up to 7 days), leaving kamma/utu/āhāra-born rūpa intact.',
        transitionWhy: 'Poses a unique structural puzzle: what bridges the mind before cessation to the mind after?',
      },
      {
        stepNumber: 3,
        label: 'Emergence via Single Phala-Citta',
        thinkerOrText: 'Visuddhimagga XXIII.43–52; Abhidhammatthasaṅgaha IV.25',
        claim: 'When pre-set time expires, Anāgāmi-phala or Arahatta-phala arises once taking Nibbāna as object before sinking into bhavaṅga.',
        transitionWhy: 'The final pre-cessation javana directly conditions this emergence phala via anantara-paccaya across the gap.',
      },
      {
        stepNumber: 4,
        label: 'Philosophical Resolution of Contiguity',
        thinkerOrText: 'Paṭṭhāna commentaries; Abhidhammatthavibhāvinī',
        claim: 'Because zero other mental moments occurred during the gap, the two cittas remain strictly contiguous in mental sequence.',
        transitionWhy: 'Reveals that mental time in Abhidhamma is measured ordinally by citta-succession, not Newtonian seconds.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-nibbana-not-abhava',
    title: 'Buddhaghosa’s Proof That Nibbāna Is a Positive Paramattha, Not Mere Absence',
    subfield: 'paramattha-vs-pannatti',
    proponent: 'Buddhaghosa (Theravāda Aṭṭhakathā)',
    sourceWork: 'Visuddhimagga XVI.67–74',
    premises: [
      'P1: In supramundane path consciousness (magga-citta), the mind directly apprehends Nibbāna as its object-condition (ārammaṇa-paccaya) and thereby irreversibly cuts fetters.',
      'P2: Mere non-existence or absence of defilements (abhāva-mātra / khaya-mātra) is a conceptual negation (paññatti) without intrinsic nature (sabhāva), incapable of exerting positive causal efficacy as an object-predominance condition (ārammaṇādhipati) that transforms consciousness.',
      'P3: Canonical texts explicitly affirm an unborn, unmade, unconditioned element ("atthi bhikkhave ajātaṃ abhūtaṃ akataṃ asaṅkhataṃ," Udāna 8.3) rather than a mere linguistic zero.',
    ],
    bridgeRule:
      'Object-Efficacy Principle: Whatever serves as the transforming ārammaṇādhipati-paccaya of lokuttara magga-phala must be an irreducible ultimate reality (paramattha), not a conceptual absence.',
    conclusion:
      'Therefore, Nibbāna is a genuine, unconditioned ultimate reality (asaṅkhata-dhātu), not merely the non-existence of defilements or suffering.',
    steelmanVersion:
      'The Sautrāntika / Abhāva-vādin argues that Nibbāna is simply the permanent non-arising of future suffering once craving stops—just as the "extinction of a lamp" is not a spooky fourth substance sitting somewhere after the flame goes out.',
    classicObjection:
      'Opponent Objection: If Nibbāna is a real existent entity (paramattha), does it not become either an eternal cosmic Ātman or a caused phenomenon produced by the Noble Eightfold Path?',
    counterReply:
      'Buddhaghosa’s Reply: First, Nibbāna is NOT produced by the Path—the Path is merely the *attainment/access condition* (pāpuṇana) removing blindness, just as walking up a mountain reveals an already-unborn peak without creating it! Second, it is not Ātman because it is utterly non-personal, non-agentive, and devoid of mental/material aggregates.',
    seminarDebateMove:
      'Highlight Buddhaghosa’s distinction between *uppādaka-hetu* (producing a thing—false for Nibbāna) and *pāpuṇana-hetu* (reaching/realizing an unconditioned reality—true for Magga).',
    teachingAnalogy:
      'Sunlight isn’t manufactured by opening the curtains (the Path)—opening the curtains removes the obstacle so the mind directly meets what was never conditioned.',
  },
  {
    id: 'arg-bhavanga-vs-alaya',
    title: 'Why Theravāda Bhavaṅga Cannot Be Collapsed into Yogācāra Ālayavijñāna',
    subfield: 'cittavithi-bhavanga',
    proponent: 'Theravāda Abhidhamma Tradition',
    sourceWork: 'Abhidhammatthasaṅgaha IV.2–8; Visuddhimagga XIV.115',
    premises: [
      'P1: By the Theravāda axiom of sequential singularity (ekacittakkhaṇika), only ONE citta can arise in a given mind-moment.',
      'P2: Bhavaṅga must be arrested (bhavaṅgupaccheda) before any active sense-door or mind-door cognitive process (cittavīthi) can occur, and it takes only the fixed prior death-proximate object.',
      'P3: Yogācāra ālayavijñāna operates simultaneously alongside active sensory/mental consciousnesses, cognizing an evolving subtle universe while storing karmic seeds (bīja) perfumed by every new action.',
    ],
    bridgeRule:
      'Structural Incompatibility Rule: Two consciousness-models differing on simultaneous co-occurrence and seed-storage cannot be functionally identical.',
    conclusion:
      'Therefore, bhavaṅga is fundamentally distinct from ālayavijñāna and cannot serve as a Theravāda "storehouse of seeds."',
    steelmanVersion:
      'Comparative scholars (like Waldron and Collins) rightly note that historically both bhavaṅga and ālayavijñāna evolved to solve the exact same post-Nikāya puzzle: how karmic identity persists during dreamless sleep, fainting, and unconscious absorptions.',
    classicObjection:
      'Comparative Objection: If bhavaṅga stops during every active thought and stores zero bījas, how does a person remember a phone number learned at 9:00 AM after daydreaming at 9:05 AM?',
    counterReply:
      'Theravāda Reply: Memory and character continuity operate via pakatūpanissaya-paccaya (habitual decisive-support across the citta-santati) and manodvāra-vīthi reactivation—not by depositing physical or quasi-mental bījas inside bhavaṅga! Bhavaṅga merely keeps the existential thread unbroken across idle gaps.',
    seminarDebateMove:
      'Show that Theravāda splits the two jobs Yogācāra merges into ālayavijñāna: bhavaṅga handles existential continuity (life-stream), while pakatūpanissaya + nānākkhaṇika-kamma handle habit and karmic storage.',
    teachingAnalogy:
      'Bhavaṅga is the continuous electrical carrier wave keeping the radio powered on between songs; it is NOT the hard drive recording new MP3 files.',
  },
  {
    id: 'arg-ekacittakkhanika-causality',
    title: 'How Simultaneous Co-Arising Solves Dependent Origination Within One Moment',
    subfield: 'patthana-24-conditions',
    proponent: 'Vibhaṅga & Buddhaghosa',
    sourceWork: 'Vibhaṅga Ch. 6; Sammohavinodanī 130–160',
    premises: [
      'P1: If dependent origination (paṭiccasamuppāda) required strict diachronic delay across three separate lifetimes, an unawakened person could never directly observe the entire causal mechanism within present mindfulness.',
      'P2: In the Paṭṭhāna, sahajāta-paccaya and aññamañña-paccaya establish genuine asymmetric and mutual conditioning among co-arisen mental factors within a single cittakkhaṇa.',
      'P3: Every unwholesome citta simultaneously instantiates moha (avijjā), cetanā (saṅkhāra), citta (viññāṇa), associated cetasikas (nāma), manāyatana, phassa, vedanā, lobha (taṇhā/upādāna), and uppāda/bhaṅga (jāti/jarāmaraṇa).',
    ],
    bridgeRule:
      'Isomorphism of Conditional Dependence: Where X cannot arise without Y at the exact same instant (like flame and light), synchronic dependence is as valid a species of idappaccayatā as diachronic succession.',
    conclusion:
      'Therefore, the twelvefold paṭiccasamuppāda operates both macroscopically across rebirths and microscopically inside every single mind-moment.',
    steelmanVersion:
      'Historical critics argue that the Nikāyas primarily taught paṭiccasamuppāda to explain rebirth without a self, and that cramming all twelve links into one micro-moment stretches terms like "birth" and "old-age-and-death" metaphorically.',
    classicObjection:
      'Opponent Objection: Calling the arising sub-moment (uppāda) of a thought "birth" (jāti) and its dissolution (bhaṅga) "aging-and-death" (jarāmaraṇa) turns concrete human existential suffering into scholastic wordplay.',
    counterReply:
      'Theravāda Reply: Far from diluting suffering, seeing every moment of clinging pass instantly through birth, decay, and death reveals WHY macroscopic aging and death are inevitable—and shows the meditator exactly where craving can be severed *right now* rather than waiting for future rebirth.',
    seminarDebateMove:
      'Contrast this with Nāgārjuna’s critique of linear causation in MMK I: simultaneous sahajāta/aññamañña dependence anticipates relational non-self while keeping epistemic clarity.',
    teachingAnalogy:
      'Like seeing the water cycle both across seasons (rain → ocean → clouds) and inside one boiling kettle on the stove.',
  },
  {
    id: 'arg-sabhava-not-eternalism',
    title: 'Why Theravāda Sabhāva Survives the Madhyamaka Critique of Svabhāva',
    subfield: 'sabhava-momentary-ontology',
    proponent: 'Buddhaghosa, Dhammapāla & Ledi Sayadaw',
    sourceWork: 'Aṭṭhasālinī 39; Visuddhimagga VIII.246; Paramatthadīpanī',
    premises: [
      'P1: The svabhāva refuted by Nāgārjuna (MMK XV) is independent, non-contingent, immutable self-existence (niḥsvabhāva as lack of parabhāva-independence and eternal stasis).',
      'P2: Theravāda commentaries explicitly define a dhamma’s sabhāva as strictly condition-dependent (paccayāyatta-vutti), empty of enduring substance (parabhāva-suñña), and perishing instantaneously upon arising.',
      'P3: Without an epistemic/functional marker (salakkhaṇa) distinguishing hardness from feeling or hatred from wisdom, neither conventional ethics nor vipassanā discernment of nāma-rūpa would be intelligible.',
    ],
    bridgeRule:
      'Equivocation Disambiguation: Refuting X under definition D1 (independent eternal essence) does not refute X under definition D2 (ephemeral, condition-dependent functional specificity).',
    conclusion:
      'Therefore, Theravāda sabhāva is logically compatible with conditional emptiness and escapes Nāgārjuna’s refutation of intrinsic substance.',
    steelmanVersion:
      'A sharp Prāsaṅgika Mādhyamika counters that even a momentary, conditioned "ultimate" (paramattha) still cheats emptiness if you claim its salakkhaṇa is inherently given prior to conceptual imputation (prajñapti).',
    classicObjection:
      'Prāsaṅgika Objection: If hardness belongs intrinsically to earth-element independently of mental imputation, isn’t that still a subtle foundationalism?',
    counterReply:
      'Theravāda Rejoinder: Hardness is not an extra metaphysical peg underneath sensations; "earth-element" IS just the conditioned tactile event of resistance/hardness occurring via paccayas! Denying any functional distinction between hardness and joy altogether collapses practical discernment into conceptual blur.',
    seminarDebateMove:
      'Point out how both sides are guarding against opposite errors: Madhyamaka guards against metaphysical reification of dharmas; Theravāda guards against dissolving phenomenal discrimination (e.g., mistaking greed for wisdom).',
    teachingAnalogy:
      'Recognizing that salt tastes salty and lemon tastes sour doesn’t make salt eternal or uncaused—it just prevents you from salting your tea with lemon juice.',
  },
  {
    id: 'arg-pacchajata-retroactive',
    title: 'How Mind Sustains Pre-Existing Matter via Pacchājāta-paccaya',
    subfield: 'patthana-24-conditions',
    proponent: 'Paṭṭhāna & Buddhaghosa',
    sourceWork: 'Paṭṭhāna I.11; Visuddhimagga XVII.80; Abhidhammatthasaṅgaha VIII.19',
    premises: [
      'P1: Material kalāpas last 17 mind-moments, whereas individual cittas last only 1 mind-moment.',
      'P2: A living physical body generated at moment T1 (by kamma, utu, or āhāra) requires ongoing conscious vitality throughout moments T2–T17 to avoid immediate corpse-like stagnation.',
      'P3: Therefore, newly arisen citta and cetasikas at T2–T17 condition the earlier-arisen, still-present material kalāpas (born at T1) by preserving and supporting them.',
    ],
    bridgeRule:
      'Co-Presence Supporting Principle: Conditioning does not mean initial *production* (janaka); a later event can exercise sustaining efficacy (upatthambhaka) over an already-present, slower-perishing phenomenon.',
    conclusion:
      'Therefore, later consciousness genuinely conditions earlier-arisen bodily materiality via pacchājāta-paccaya without reversing physical origination.',
    steelmanVersion:
      'A skeptic asks whether "later causing earlier" violates temporal causality (retrocausality).',
    classicObjection:
      'Physicalist Objection: If the matter was already born at T1 before the thought at T2 existed, how can T2 retroactively cause T1? That sounds like backward time-travel!',
    counterReply:
      'Paṭṭhāna Reply: Pacchājāta does NOT cause T1’s *arising* (uppāda)—it sustains T1’s *persistence* during T2–T17 (while T1 is still present in its ṭhiti phase!). Because both are co-present at T2, there is zero backward time-travel—only a younger mental event holding up an older, still-standing material structure.',
    seminarDebateMove:
      'Emphasize the crucial restriction: pacchājāta NEVER operates on already-ceased matter, only on older matter *still standing in its 17-moment lifespan*.',
    teachingAnalogy:
      'Rain falling today did not plant last month’s seedlings, yet today’s rain sustains those older seedlings so they don’t wither right now.',
  },
  {
    id: 'arg-kv-anusaya-not-vippayutta',
    title: 'Kathāvatthu Refutation of Mind-Dissociated Latent Defilements (Anusaya)',
    subfield: 'kathavatthu-logic',
    proponent: 'Sakavādin (Theravāda)',
    sourceWork: 'Kathāvatthu IX.4 & XI.1 (Anusayakathā)',
    premises: [
      'P1: Mahāsāṃghikas and certain Sarvāstivādins classify anusayas (latent tendencies) as citta-vippayutta (dissociated from consciousness) and avyākata (ethically indeterminate) entities lurking continuously even during virtuous meditation.',
      'P2: In Theravāda Abhidhamma, defilements such as sensual lust (rāga) or ignorance (avijjā) are exclusively mental factors (cetasikas) defined by associating with unwholesome consciousness (akusala-citta-sampayutta).',
      'P3: Calling a defilement "ethically neutral and dissociated from mind" implies an unwholesome tendency can exist peacefully inside wholesome consciousness or independently like a physical stone.',
    ],
    bridgeRule:
      'Psychological Coherence Rule: A cognitive/affective defilement cannot be simultaneously akusala by nature and avyākata/mind-dissociated in ontology.',
    conclusion:
      'Therefore, there are no separate citta-vippayutta anusaya entities; "latency" simply means the non-eradication of proneness to future akusala cittas.',
    steelmanVersion:
      'The Sarvāstivādin insists that unless *something* dormant persists during deep wholesome meditation or sleep, we cannot explain why a meditator who isn’t feeling anger right now still isn’t an Arahant.',
    classicObjection:
      'Opponent Objection: If an ordinary person experiences a purely wholesome thought of generosity (containing zero akusala cetasikas), what makes them still bound by anusayas if nothing latent resides in their mind?',
    counterReply:
      'Theravāda Reply: What distinguishes the ordinary generous person from an Arahant is NOT a hidden neutral microbe sitting in the mind, but the fact that their mental stream has NOT undergone supramundane samuccheda (path eradication), leaving past habit-conditioning (pakatūpanissaya) intact whenever future conditions trigger unwholesome javanas.',
    seminarDebateMove:
      'Show how this single Kathāvatthu move eliminates the entire Sarvāstivāda category of 14 citta-viprayukta-saṃskāras in one stroke.',
    teachingAnalogy:
      'A piano that hasn’t had its strings cut doesn’t need a tiny "ghostly music-atom" hiding inside the keys while silent—it simply remains *playable* whenever struck.',
  },
  {
    id: 'arg-four-javana-kamma-timing',
    title: 'Why the 1st, Middle Five, and 7th Javanas Ripen on Different Lifespan Schedules',
    subfield: 'cittavithi-bhavanga',
    proponent: 'Buddhaghosa & Abhidhamma Commentaries',
    sourceWork: 'Visuddhimagga XIX.14–16; Abhidhammatthasaṅgaha V.18–22',
    premises: [
      'P1: In a full cognitive series, seven homogeneous javana moments arise sequentially, conditioned forward by āsevana-paccaya (repetition condition).',
      'P2: The 1st javana receives zero prior āsevana amplification, making it too weak to carry karmic potential across future lifetimes (so it ripens only in this life or lapses as ahosi).',
      'P3: The 7th javana delivers no further āsevana to an 8th javana, limiting it to the immediately next existence; only javanas 2–6 both receive and transmit āsevana amplification, gaining boundless multi-life durability (aparāpariyavedanīya).',
    ],
    bridgeRule:
      'Bidirectional Āsevana Potency Rule: Only mental volitions both strengthened from behind and amplified forward in the same javana stream acquire trans-lifetime momentum.',
    conclusion:
      'Therefore, the three temporal classes of kamma maturation (this-life, next-life, indefinite-future) map structurally onto javana position 1, 7, and 2–6.',
    steelmanVersion:
      'Skeptics ask whether assigning fixed cosmic timetables to sub-millisecond mental moments turns subtle psychology into rigid numerology.',
    classicObjection:
      'Objection: How could anyone empirically observe whether a painful consequence came from their 1st javana versus their 4th javana?',
    counterReply:
      'Theravāda Reply: The teaching is explanatory rather than an invitation to guess which millisecond harmed you—it explains *mechanistically* why some deeds bear quick visible fruit (diṭṭhadhammavedanīya), why Arahants still experience lingering fruits of ancient deeds (aparāpariyavedanīya), and why an impulse cut short before reaching momentum (e.g., interrupted after 1–2 moments) carries dramatically lighter karmic weight than sustained deliberate rumination!',
    seminarDebateMove:
      'Highlight the ethical payoff: interrupting an angry or greedy reaction early literally prevents full āsevana compounding across the middle javanas.',
    teachingAnalogy:
      'Like pushing a swing: the first push barely moves it (stops right away); sustained rhythmic pushes in the middle build momentum that carries far beyond the room.',
  },
  {
    id: 'arg-sukkhavipassaka-jhana',
    title: 'How a "Dry-Insight" (Sukkhavipassaka) Practitioner Fulfills Right Concentration at Awakening',
    subfield: 'commentarial-visuddhimagga',
    proponent: 'Buddhaghosa & Dhammapāla',
    sourceWork: 'Visuddhimagga XVIII.1–5, XXI.111; Paramatthamañjūsā',
    premises: [
      'P1: Canonical suttas require all eight Noble Path factors—including Right Concentration (sammā-samādhi, defined as jhāna)—to be unified for Awakening.',
      'P2: Yet canonical and commentarial accounts confirm that certain practitioners (sukkhavipassaka) attain Path and Fruition directly through vipassanā without previously mastering mundane rūpa/arūpa jhānas.',
      'P3: At the single moment of lokuttara magga-citta (arisen via khaṇika/upacāra concentration), the supramundane mind itself automatically contains all five first-jhāna factors (vitakka, vicāra, pīti, sukha, ekaggatā) unified on Nibbāna.',
    ],
    bridgeRule:
      'Supramundane Fulfillment Rule: Lokuttara Path consciousness supplies first-jhāna-grade sammā-samādhi intrinsically at the moment of liberation even without prior mundane absorption.',
    conclusion:
      'Therefore, dry-insight liberation satisfies the canonical requirement of sammā-samādhi without forcing every practitioner to attain mundane jhānas beforehand.',
    steelmanVersion:
      'Pro-jhāna Theravādins (e.g., Ajahn Brahm / Pa-Auk lineage) argue from suttas like AN 9.36 and MN 64 that at least mundane first jhāna is normally essential to steady the mind enough to pierce deep formations.',
    classicObjection:
      'Samathayānika Objection: If someone has never experienced mundane appanā-samādhi, how could their unpracticed mind suddenly sustain lokuttara first-jhāna factors during magga?',
    counterReply:
      'Commentarial Reply: Through sustained momentary/access concentration (khaṇika / upacāra-samādhi) suppressing the five hindrances during intense insight, the mind reaches functional stability equivalent to access concentration—sufficient for Anuloma and Gotrabhū to launch a single-moment lokuttara first-jhāna magga (though a sukkhavipassaka Arahant still lacks mundane jhāna mastery afterward unless cultivated).',
    seminarDebateMove:
      'Show how Abhidhamma’s 40-fold lokuttara citta table (8 × 5 jhānas) solves the sutta tension cleanly: every dry-insight path is specifically a *paṭhamajjhāna-magga-citta*.',
    teachingAnalogy:
      'You don’t have to live in zero gravity beforehand to cross Earth’s atmosphere once the rocket reaches escape velocity—though without training in orbit, you don’t get the extra spacewalk skills (mundane abhiññā).',
  },
  {
    id: 'arg-yamaka-quantifier-precision',
    title: 'Yamaka’s Logical Refutation of Slippery Equivocation Between Roots and Dhammas',
    subfield: 'seven-canonical-books',
    proponent: 'Canonical Abhidhamma Tradition',
    sourceWork: 'Yamaka Ch. 1 (Mūla-yamaka)',
    premises: [
      'P1: Ordinary philosophical language freely equates "being a wholesome root" (kusala-mūla) with "being a wholesome state" (kusala-dhamma).',
      'P2: On the one hand, wholesome faith (saddhā), mindfulness (sati), and feeling (vedanā) inside a generous thought are kusala-dhammas, yet they are NOT kusala-mūlas (only alobha, adosa, amoha are roots).',
      'P3: On the other hand, alobha, adosa, and amoha also arise in resultant (sobhana-vipāka) and Arahant functional (sobhana-kiriya) consciousness—where they are technically classed as *avyākata* (indeterminate), NOT kusala!',
    ],
    bridgeRule:
      'Bidirectional Quantifier Test: Neither "All A are B" nor "All B are A" holds when non-overlapping subsets exist on both sides.',
    conclusion:
      'Therefore, the Yamaka proves both "All kusala-dhammas are kusala-mūlas" and "All kusala-mūlas are kusala-dhammas" are FALSE unless qualified by functional context.',
    steelmanVersion:
      'A casual student asks why anyone bothers memorizing hundreds of apparent tautologies in the Yamaka.',
    classicObjection:
      'Objection: Isn’t distinguishing alobha in a kusala citta from alobha in a vipāka citta pedantic hair-splitting?',
    counterReply:
      'Abhidhamma Reply: Not at all! Confusing alobha in an ethically neutral vipāka moment (say, pleasant rebirth-consciousness) with active karmic kusala destroys the entire distinction between reaping past kamma and forging new kamma.',
    seminarDebateMove:
      'Draw the Venn diagram of kusala-dhammas and (alobha/adosa/amoha) overlapping strictly in mundane kusala + lokuttara magga—students will never forget Yamaka’s logical purpose.',
    teachingAnalogy:
      'Like asking: "Are all medical doctors surgeons? Are all surgeons currently operating?" Overlapping Venn circles protect analytical rigor.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-patthana-24-audit',
    title: 'Paṭṭhāna 24-Condition Multi-Vector Mapping Protocol',
    subfield: 'patthana-24-conditions',
    purpose:
      'To replace monocausal explanations of psychological or meditative events with an accurate multi-directional Paṭṭhāna conditional profile.',
    steps: [
      {
        phase: '1. Define Paccaya vs. Paccayuppanna',
        operation: 'Pinpoint the exact conditioned phenomenon to explain (e.g., an arising moment of mindful insight) and list candidate conditioning phenomena.',
        edgeCaseFailure: 'Mixing conventional stories ("my childhood") directly into paramattha slots without translating them into pakatūpanissaya or memories.',
      },
      {
        phase: '2. Sort by Temporal Alignment',
        operation: 'Divide active conditions into Prior (anantara, purejāta, pakatūpanissaya, nānākkhaṇika-kamma), Simultaneous (hetu, sahajāta, aññamañña, sampayutta, indriya, magga), and Postnascent (pacchājāta for bodily rūpa).',
        edgeCaseFailure: 'Forgetting that citta and cetasikas condition each other simultaneously, not sequentially.',
      },
      {
        phase: '3. Check Mind–Matter Boundary Rules',
        operation: 'Assign sampayutta strictly to nāma–nāma links and vippayutta strictly to nāma–rūpa links (e.g., hadayavatthu → citta).',
        edgeCaseFailure: 'Applying vippayutta inside an arūpa-bhūmi meditation where no rūpa exists.',
      },
      {
        phase: '4. Collapse to Anuruddha’s 4 Master Relations',
        operation: 'Summarize the audit under Ārammaṇa, Upanissaya, Kamma, and Atthi to identify which single lever is most actionable for practice.',
        edgeCaseFailure: 'Treating all 24 conditions as equally alterable right now—when only javana cetanā and object-selection (yoniso manasikāra) are immediately modifiable.',
      },
    ],
    workedCase: {
      scenario:
        'A meditator sits quietly, hears a bell, notices subtle irritation, and deliberately shifts attention to the sensation of breathing.',
      diagnosis:
        'The bell-sound (ārammaṇa-purejāta) and ear-base (vatthu-purejāta) condition ear-consciousness via vippayutta/atthi; irritation (dosa-mūla javana) is fueled by pakatūpanissaya and amplified across javanas via āsevana; shifting to breath deploys adhipati (viriya/vīmaṃsā), amoha/sati (hetu + magga-paccaya), and pacchājāta sustaining the sitting posture.',
    },
    applyInDebateOrTeaching:
      'Demonstrates why Theravāda calls conditionality a *web* (paṭṭhāna) rather than a domino line—freeing the meditator to intervene at attention (manasikāra) and javana.',
  },
  {
    id: 'protocol-kathavatthu-reductio',
    title: 'Kathāvatthu Aṭṭhamukha Formal Reductio Protocol',
    subfield: 'kathavatthu-logic',
    purpose:
      'To test any metaphysical postulate (self, timeless essence, astral limbo, infallible/fallible soul) using Moggaliputta Tissa’s symmetry-checked conditional logic.',
    steps: [
      {
        phase: '1. Demand Exhaustive Classification (Paramattha Grid)',
        operation: 'Ask whether the posited entity X is identical to or different from the known paramatthas, and whether it is conditioned or unconditioned.',
        edgeCaseFailure: 'Allowing the opponent to hide behind vague poetic metaphors ("like fire and fuel") without testing logical implications.',
      },
      {
        phase: '2. Execute Anuloma (Forward Conditional Trap)',
        operation: 'Derive the entailed consequence: "If X exists ultimately just as form/feeling exists, then X must be apprehendable or conditioned just as they are."',
        edgeCaseFailure: 'Prematurely quoting a sectarian commentary the opponent rejects before establishing internal contradiction.',
      },
      {
        phase: '3. Weather Paṭikamma (Symmetrical Rejoinder)',
        operation: 'Let the opponent reverse the conditional against your own denial ("If X is not apprehended like form, is form also not apprehended?"), proving your denial respects logical symmetry.',
        edgeCaseFailure: 'Applying an asymmetric standard to your own favorite concepts.',
      },
      {
        phase: '4. Deliver Niggaha & Relocate to Paññatti',
        operation: 'Pinpoint the exact contradiction (Niggaha), then show how Sutta passages citing X function validly as conventional designation (sammuti/paññatti).',
        edgeCaseFailure: 'Leaving the opponent feeling their legitimate ethical concerns (e.g., moral responsibility) were dismissed rather than re-grounded in causal continuity.',
      },
    ],
    workedCase: {
      scenario:
        'A debater claims "A true unchanging Witness behind consciousness must exist, otherwise who remembers yesterday’s lecture?"',
      diagnosis:
        'Ask: Is this Witness conditioned (impermanent) or unconditioned (like Nibbāna)? If conditioned, it arises and passes every moment—not unchanging! If unconditioned, it never interacts with temporal lectures or memory updates (which require changing ārammaṇas and saññā). Thus "the rememberer" is a conventional designation (paññatti) for a causally linked stream of saññā and pakatūpanissaya.',
    },
    applyInDebateOrTeaching:
      'Train philosophy students to run this exact 4-step Kathāvatthu check on modern notions like "Cartesian ego" or "subconscious homunculus."',
  },
  {
    id: 'protocol-visuddhi-diagnostic',
    title: 'Visuddhimagga Insight-Stage & Pseudo-Path Triage Protocol',
    subfield: 'commentarial-visuddhimagga',
    purpose:
      'To diagnose where an insight practitioner stands along the Seven Purifications and prevent spiritual stagnation inside the ten vipassanūpakkilesas.',
    steps: [
      {
        phase: '1. Verify Nāma–Rūpa & Condition Separation (Visuddhis 3–4)',
        operation: 'Check whether the practitioner experiences thoughts/sensations as impersonal nāma and rūpa conditioned by contact/intention rather than "my mind watching my body."',
        edgeCaseFailure: 'Jumping to "everything is dissolving" conceptually before the ego-witness illusion has been parsed into nāma and rūpa.',
      },
      {
        phase: '2. Audit Udayabbaya Experiences Against Nikanti (Visuddhi 5)',
        operation: 'If brilliant light (obhāsa), intense rapture (pīti), or effortless stillness arise, explicitly tag the subtle pride/relishing ("I’m enlightened!") as nikanti.',
        edgeCaseFailure: 'Either indulging in the bliss as final attainment OR suppressing wholesome pīti harshly instead of contemplating it as anicca.',
      },
      {
        phase: '3. Track Transition from Bhaṅga to Saṅkhārupekkhā (Visuddhi 6)',
        operation: 'Observe the shift from tracking rise-and-fall to pure dissolution (bhaṅga), natural disenchantment (nibbidā), and balanced impartiality (saṅkhārupekkhā).',
        edgeCaseFailure: 'Mistaking clinical dispassion/terror (bhaya/nibbidā) for clinical depression or "failure of practice."',
      },
      {
        phase: '4. Confirm Supramundane Cut via Fetters, Not Fireworks (Visuddhi 7)',
        operation: 'Evaluate any purported magga-phala experience strictly by permanent reduction of the ten fetters (e.g., irreversible collapse of sakkāyadiṭṭhi and vicikicchā) during paccavekkhaṇa.',
        edgeCaseFailure: 'Validating awakening solely by dramatic subjective lights or bliss.',
      },
    ],
    workedCase: {
      scenario:
        'A retreatant reports seeing dazzling golden light, feeling boundless bliss, and feeling convinced "all my defilements are gone—there is nothing left to practice."',
      diagnosis:
        'Classic Visuddhi 5 (Maggāmagga) crisis at tender Udayabbaya-ñāṇa: obhāsa (cittaja-rūpa) + pīti + sukha + nikanti (subtle relishing). Prescription: apply the Three Marks directly to the light and the subtle satisfaction itself, revealing their arising and passing so insight matures cleanly into Bhaṅga-ñāṇa.',
    },
    applyInDebateOrTeaching:
      'Provides an ancient, psychologically astute safeguard against premature "enlightenment claims" in contemporary meditation retreats.',
  },
  {
    id: 'protocol-kalapa-ghana-dissection',
    title: 'Rūpa-Kalāpa & Fourfold Ghana Analytical Protocol',
    subfield: 'sabhava-momentary-ontology',
    purpose:
      'To dismantle commonsense physical and mental solidity in both philosophical analysis and somatic contemplation.',
    steps: [
      {
        phase: '1. Break Macroscopic Body into Kalāpa Origins',
        operation: 'Sort bodily sensations into kamma-born (sense organs), citta-born (postural tension/breath changes), utu-born (temperature), and āhāra-born (nutritive energy).',
        edgeCaseFailure: 'Treating "the physical body" as one monolithic biological lump.',
      },
      {
        phase: '2. Dissect Samūha-Ghana (Cluster Compactness)',
        operation: 'Separate each tactile spot into the four mahābhūtas: resistance/softness (paṭhavī), cohesion (āpo), warmth/coolness (tejo), and pushing/vibration (vāyo).',
        edgeCaseFailure: 'Confusing the mental image of an anatomical limb (paññatti) with direct element-characteristics.',
      },
      {
        phase: '3. Dissect Santati-Ghana (Temporal Continuity)',
        operation: 'Watch individual kalāpas (lasting 17 mind-moments) and mental states (1 mind-moment) flicker and replace rather than "endure."',
        edgeCaseFailure: 'Assuming slow rhythmic breathing means static unchanging solidity.',
      },
      {
        phase: '4. Dissect Kicca & Ārammaṇa Ghana',
        operation: 'Notice that seeing, feeling, intending, and knowing occur as distinct cooperative functions rather than acts of one central "Self-Controller."',
        edgeCaseFailure: 'Re-attaching a subtle "observer" behind the functions.',
      },
    ],
    workedCase: {
      scenario:
        'Contemplating chronic knee pain during meditation as "my solid broken knee hurting endlessly."',
      diagnosis:
        'Deconstructs "my knee" (samūha-paññatti) into intense hardness/pressure (paṭhavī/vāyo), burning heat (tejo), rapid unpleasant bodily contact (dukkha kāya-viññāṇa, strictly vipāka), and separate mental aversion (domanassa + dosa in javana). Seeing the momentary flicker of each element breaks the monolithic solidity of "pain."',
    },
    applyInDebateOrTeaching:
      'Connects dry scholastic kalāpa lists directly to tangible somatic pain transformation.',
  },
  {
    id: 'protocol-vibhanga-threefold-lens',
    title: 'Vibhaṅga Three-Lens Exegetical Protocol (Sutta–Abhidhamma–Pañhā)',
    subfield: 'seven-canonical-books',
    purpose:
      'To read any Buddhist doctrine across both Nikāya narrative pedagogy and Abhidhamma ultimate precision without forcing false contradictions.',
    steps: [
      {
        phase: '1. Map the Suttanta-bhājanīya Context',
        operation: 'Identify the narrative audience, conventional metaphors, and multi-life soteriological framing used in the Nikāyas.',
        edgeCaseFailure: 'Reading Sutta conventional language ("the person takes up the burden") as Abhidhamma ontology.',
      },
      {
        phase: '2. Translate into Abhidhamma-bhājanīya Paramatthas',
        operation: 'Restate the exact same phenomenon strictly in terms of citta, cetasika, rūpa, nibbāna, and momentary paccayas.',
        edgeCaseFailure: 'Dismissing Sutta teachings as inferior rather than recognizing Abhidhamma as a finer resolution of the identical Dhamma.',
      },
      {
        phase: '3. Stress-Test via Pañhāpucchaka & Yamaka',
        operation: 'Ask the ethical/causal matrix questions (Is it kusala, akusala, or avyākata? Does every instance entail the converse?).',
        edgeCaseFailure: 'Overgeneralizing a property of kusala javanas onto vipāka or kiriya states.',
      },
      {
        phase: '4. Reconcile Both Levels Pedagogically',
        operation: 'State clearly when conventional speech (vohāra) is appropriate for ethics/teaching and when ultimate precision (paramattha) is needed for insight/debate.',
        edgeCaseFailure: 'Confusing listeners by speaking pure paramattha jargon when ethical clarity is needed.',
      },
    ],
    workedCase: {
      scenario:
        'Reconciling the Sutta claim "Consciousness descends into the mother’s womb" (DN 15) with Abhidhamma non-substantialism.',
      diagnosis:
        'Suttanta lens uses spatial-narrative language ("descends") to teach karmic continuity across rebirth. Abhidhamma-bhājanīya translates this cleanly: nothing physically flies from body A to body B (no antarābhava); rather, the final cuti-citta conditions the new paṭisandhi-citta via anantara-paccaya at the fertilized site where kammaja-rūpa (kalāpas) simultaneously originates.',
    },
    applyInDebateOrTeaching:
      'Equips students to resolve apparent contradictions between Nikāya suttas and Abhidhamma treatises effortlessly.',
  },
];

export const addedWisdom: string[] = [
  'In Theravāda Abhidhamma, "ultimate" (paramattha) never means eternal: three of the four ultimates arise and vanish faster than lightning.',
  'Wrong view (diṭṭhi) never arises with hatred—it arises exclusively in greed-rooted (lobha-mūla) consciousness, because we cling to opinions that flatter or shield us.',
  'Bare seeing and hearing carry neutral feeling (upekkhā); only bodily touch (kāya-viññāṇa) carries physical pleasure or pain directly.',
  'Every ahetuka consciousness still carries volition (cetanā)—proving volition is universal coordination, while karmic creation belongs exclusively to javana.',
  'Theravāda Nibbāna is unproduced by the Path; the Path merely removes the cataract so consciousness meets what was never conditioned.',
  'The Dhammasaṅgaṇī begins with "wholesome, unwholesome, indeterminate" because Abhidhamma is moral psychology before it is metaphysics.',
  'In the Vibhaṅga, twelve-link dependent origination fits inside a single heartbeat of thought—making liberation an immediate present possibility.',
  'Dhātukathā proves Nibbāna is outside all five aggregates yet inside dhammāyatana: it can be directly known without being conditioned.',
  'Yamaka teaches the cure for sloppy philosophy: never assume "All A are B" implies "All B are A."',
  'Moggaliputta Tissa did not need royal edicts to defeat rival sects—pure contraposition in Kathāvatthu exposed every hidden substrate.',
  'Denying an intermediate state (antarābhava) forces Theravāda to make mental contiguity (anantara-paccaya) razor-sharp across death.',
  'Because physical matter lasts 17 mind-moments while consciousness lasts 1, our thoughts literally outrun our sense organs seventeen to one.',
  'A kalāpa is not a miniature brick; it is a shimmering dance of eight inseparable physical behaviors holding together for fifty-one sub-moments.',
  'Deconstructing fourfold compactness (ghana) is how analytical philosophy turns into somatic liberation.',
  'At conception (paṭisandhi), heart-base and consciousness condition each other mutually like two poles leaning together; every moment thereafter, matter precedes and consciousness follows.',
  'Through pacchājāta-paccaya, today’s mind actively sustains the older physical body—proving causality in Paṭṭhāna is never merely push-from-behind.',
  'Maggāmagga-ñāṇadassana warns every mystic: even radiant light and rapture become chains the instant "I attained it" (nikanti) touches them.',
  'Gotrabhū sights the far shore of Nibbāna; Magga steps onto it for a single irreversible flash; Phala rests in the peace that follows.',
  'Nirodha-samāpatti shows that mental contiguity (anantara) counts consciousnesses, not clock ticks—even across seven silent days.',
  'Ledi Sayadaw proved that returning to canonical Paṭṭhāna and Yamaka cures late scholasticism of its own hidden reifications.',
  'Between Suttanta storytelling and Abhidhamma micro-analysis there is no rivalry—only wide-angle compassion and microscopic clarity.',
  'Even an Arahant’s smile has its own pure category (hasituppāda-citta): spontaneous joy without a trace of grasping or future rebirth.',
  'If you want to change your habits, Paṭṭhāna points straight to āsevana and pakatūpanissaya: what you repeat in javana becomes the gravity of your tomorrow.',
  'When the Buddha declared himself a Vibhajjavādin, he made analytical distinction—not dogmatic absolutism—the heart of orthodoxy.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'ts-paramattha-pannatti',
    topic: 'Paramattha vs. Paññatti Without Nihilism or Essentialism',
    subfield: 'paramattha-vs-pannatti',
    noviceExplanation:
      'Think of a smartphone screen showing a smiling face. Conventionally (paññatti), we rightly say "that’s my friend"—it works for everyday life. Ultimately (paramattha), there is no tiny friend inside the glass, just glowing red-green-blue pixels flashing rapidly. Abhidhamma breaks our "self-story" into four basic pixels: knowing (citta), mental flavors (cetasika), physical behaviors (rūpa), and unconditioned peace (nibbāna).',
    expertDefense:
      'Unlike Sarvāstivāda dravya-svabhāva, Theravāda paramattha does not posit eternal substrates persisting across trikāla. Citta, cetasika, and rūpa are ultimate solely in the analytical-epistemic sense (nibbattita-sabhāva irreducible to smaller conventional parts) while remaining strictly momentary and condition-dependent; meanwhile, Nibbāna is a positive unconditioned paramattha precisely because it serves as ārammaṇādhipati for lokuttara magga-phala.',
    socraticSequence: [
      'When you say "I felt angry at the traffic jam," which parts of that sentence are concepts/stories (paññatti) and which are raw immediate experiences?',
      'If anger is a cetasika (dosa) co-arising with unpleasant feeling (domanassa) and heat in the chest (tejo-rūpa), where is the separate "I" doing the anger?',
      'Does calling "traffic jam" a paññatti mean cars can’t hit you, or does it mean concepts don’t possess their own independent causal essence outside paramatthas?',
    ],
    memorableAnalogy:
      'Constellations vs. Stars: "Orion" (paññatti) helps sailors navigate the sea, yet only the individual stars (paramatthas) actually emit light.',
    commonAudienceTrap:
      'Assuming "ultimate" (paramattha) means "permanent" or assuming "conventional" (paññatti) means "false lie."',
  },
  {
    id: 'ts-seven-books',
    topic: 'How the Seven Canonical Abhidhamma Books Fit Together',
    subfield: 'seven-canonical-books',
    noviceExplanation:
      'Many people think Abhidhamma is one dusty dictionary. Actually, the seven books tell a clear progression: first name the building blocks (Dhammasaṅgaṇī), explain eighteen core teachings with them (Vibhaṅga), cross-check every category (Dhātukathā), separate out everyday talk about "persons" (Puggalapaññatti), debate rival Buddhist schools (Kathāvatthu), test your definitions with trick logic-pairs (Yamaka), and finally show how everything weaves together through 24 living conditions (Paṭṭhāna).',
    expertDefense:
      'Far from representing a dry, disconnected scholastic departure from the Nikāyas, the Sattappakaraṇa systematizes the early mātikās (e.g., DN 33, MN 111). Vibhaṅga explicitly bridges Suttanta-bhājanīya and Abhidhamma-bhājanīya, Puggalapaññatti preserves soteriological pedagogy as convention, Kathāvatthu formalizes Third Council Vibhajjavāda polemics, and Paṭṭhāna dissolves any static atomism left by Dhammasaṅgaṇī into dynamic conditional interdependence.',
    socraticSequence: [
      'If Dhammasaṅgaṇī lists hundreds of separate mental and material factors, what danger would arise if the Abhidhammapiṭaka stopped right there?',
      'Why would the compilers put Puggalapaññatti ("Designation of Persons") right BEFORE Kathāvatthu ("Points of Controversy")?',
      'How does Paṭṭhāna at the end of the Pitaka reverse the impression of isolated "building blocks"?',
    ],
    memorableAnalogy:
      'Taking apart a clock into gears (Dhammasaṅgaṇī), labeling each gear’s tolerance (Yamaka), and then watching the whole live timepiece tick together (Paṭṭhāna).',
    commonAudienceTrap:
      'Confusing the 7 Pāli Abhidhamma books with the 7 Sarvāstivāda Abhidharma books, or thinking Abhidhamma abandoned Sutta teachings.',
  },
  {
    id: 'ts-sabhava-momentariness',
    topic: 'Sabhāva, Kalāpas, and the 1:17 Mind–Matter Ratio',
    subfield: 'sabhava-momentary-ontology',
    noviceExplanation:
      'Why can you watch a single coffee cup sit steadily on a desk while your thoughts race past? Theravāda Abhidhamma says physical matter comes in tiny clusters (kalāpas) that last 17 mind-moments each, whereas a single thought-moment (citta) flashes by in 1 mind-moment—17 times faster! Each thing has a distinct functional mark (sabhāva—like heat vs. hardness), yet vanishes so fast that solidity (ghana) is an optical illusion like a spinning sparkler.',
    expertDefense:
      'Theravāda’s khaṇavāda (3 sub-moments for nāma; 51 sub-moments / 17 cittakkhaṇas for rūpa-kalāpas) solves the perceptual problem that plagued Sautrāntika radical momentariness: because sensory rūpa outlasts 16 subsequent mind-moments, eye-consciousness and javana directly apprehend a still-present object via ārammaṇa-purejāta rather than purely inferred past replicas. Meanwhile, sabhāva (salakkhaṇa) remains paccayāyatta and free of Sarvāstivāda trikāla substance.',
    socraticSequence: [
      'If a physical visible object vanished completely in 1 mind-moment alongside bhavaṅga-calana, how could eye-consciousness ever see it at moment 5?',
      'Why does Theravāda define sabhāva by what a dhamma *does* (hardness, feeling) rather than an invisible essence *underneath* it?',
      'Which of the four "compactnesses" (ghana) tricks us into thinking a river or a flame is a single enduring object?',
    ],
    memorableAnalogy:
      'A spinning bicycle wheel: each spoke flashes past rapidly (kalāpas and moments), yet at speed your eyes hallucinate a solid blurred disc (ghana).',
    commonAudienceTrap:
      'Assuming Theravāda sabhāva equals Nāgārjuna’s target svabhāva, or assuming matter and mind have identical momentary lifespans.',
  },
  {
    id: 'ts-cittavithi-bhavanga',
    topic: 'Cittavīthi, Bhavaṅga & Where Kamma Actually Happens',
    subfield: 'cittavithi-bhavanga',
    noviceExplanation:
      'Most people blame themselves the instant they see something unpleasant or feel physical pain. Abhidhamma splits a single perception into 17 lightning-fast steps: your sleeping life-continuum (bhavaṅga) gets nudged, eyes passively receive raw data (vipāka—old kamma paying out, zero new kamma!), an inner gatekeeper identifies it (voṭṭhapana), and ONLY THEN do 7 active reaction-moments (javana) fire. That’s where mindfulness steps in—right between passive seeing and active javana!',
    expertDefense:
      'The pañcadvāra-vīthi architecture cleanly separates resultant reception (pañca-viññāṇa, sampaṭicchana, santīraṇa, tadārammaṇa—all vipāka), neutral steering (āvajjana, voṭṭhapana—kiriya), and ethically generative volition (javana—kusala/akusala, or kiriya in Arahants). Simultaneously, bhavaṅga maintains existential continuity on the fixed paṭisandhi object without violating ekacittakkhaṇika singularity or collapsing into an enduring Ātman or co-present ālayavijñāna.',
    socraticSequence: [
      'If cetanā (volition) is present in EVERY citta—including painful touch—why doesn’t feeling pain automatically create bad kamma?',
      'Why can’t a single 17-moment eye-door process understand the English word "danger" on a road sign?',
      'How does bhavaṅga differ from an eternal soul in the Upaniṣads or a storehouse consciousness in Yogācāra?',
    ],
    memorableAnalogy:
      'The Aṭṭhasālinī Mango Simile: waking up (āvajjana) and picking up the fallen mango (sampaṭicchana) are automatic; only choosing whether to eat it greedily or mindfully (7 javanas) creates kamma.',
    commonAudienceTrap:
      'Thinking pañca-viññāṇa creates kamma, or confusing bhavaṅga with a co-present unconscious storage tank.',
  },
  {
    id: 'ts-patthana-24',
    topic: 'Navigating the 24 Paṭṭhāna Conditions Without Overwhelm',
    subfield: 'patthana-24-conditions',
    noviceExplanation:
      'We usually think of cause-and-effect like billiard balls: A hits B, done. The Paṭṭhāna says real life is more like an orchestra: 24 different kinds of support act at the same time—your mental roots (hetu), what you’re looking at (ārammaṇa), your deep habits (upanissaya), repeating a thought seven times (āsevana), and even your present mind keeping your older body alive (pacchājāta).',
    expertDefense:
      'By mapping non-linear simultaneous relations (sahajāta, aññamañña, sampayutta), mind–matter bridges (vippayutta, purejāta, pacchājāta), asynchronous karmic causation (nānākkhaṇika-kamma), and cognitive continuity (anantara, natthi, vigata), the Paṭṭhāna constructs a rigorous presentist conditionalism—later distilled by Anuruddha into four master categories (ārammaṇa, upanissaya, kamma, atthi).',
    socraticSequence: [
      'Give an example from daily life where two things cause each other *simultaneously* rather than A preceding B.',
      'How can a later mental state condition an earlier physical body (pacchājāta-paccaya) without backward time-travel?',
      'Why did Theravāda need nānākkhaṇika-kamma-paccaya when Sarvāstivāda invented prāpti instead?',
    ],
    memorableAnalogy:
      'Three bamboo poles leaning together in a tripod (aññamañña): neither "came first," yet pull one out and all three collapse.',
    commonAudienceTrap:
      'Assuming every Paṭṭhāna condition must precede its effect in time, or confusing sampayutta/vippayutta with moral harmony/conflict.',
  },
  {
    id: 'ts-kathavatthu-logic',
    topic: 'Moggaliputta Tissa’s Logic Engine in the Kathāvatthu',
    subfield: 'kathavatthu-logic',
    noviceExplanation:
      'At first glance, Kathāvatthu looks like repetitive chanting. Look closer and it’s actually a razor-sharp courtroom cross-examination! Moggaliputta Tissa doesn’t just say "you’re wrong because our book says so." He uses pure "if-then" logic to get rival thinkers to admit a contradiction in their own premises—whether about a hidden "person" (puggala), existing past/future objects, or an astral limbo between lives.',
    expertDefense:
      'Pre-dating Dignāga’s hetucakra by centuries, Kathāvatthu I.1’s aṭṭhamukha operationalizes strict propositional contraposition and disjunctive elimination across Anuloma and Paṭikamma, enforcing logical symmetry on both Sakavādin and Paravādin. Its refutations of pudgala (I.1), fallen Arahant (I.2), sarvam asti (I.6), antarābhava (VIII.2), and citta-vippayutta anusayas (IX.4) cohere around one principle: reject superfluous substrates in favor of direct present conditionalism.',
    socraticSequence: [
      'Why does the Sakavādin let the opponent run the exact same question backward during Paṭikamma?',
      'If the Pudgalavādin denies the puggala is an eternal soul, why does Theravāda still refuse their "ineffable" middle ground?',
      'Why did rejecting sarvam asti and antarābhava go hand-in-hand in Vibhajjavāda philosophy?',
    ],
    memorableAnalogy:
      'A double-entry accounting audit: both columns must balance under the exact same rules, exposing phantom assets like "ineffable person" or "stored past atoms."',
    commonAudienceTrap:
      'Mistaking the opponent’s (Paravādin’s) thesis quoted at the start of a Kathāvatthu section for the Theravāda position!',
  },
  {
    id: 'ts-visuddhimagga-ledi',
    topic: 'Visuddhimagga Progress of Insight & Ledi Sayadaw’s Critique',
    subfield: 'commentarial-visuddhimagga',
    noviceExplanation:
      'The Visuddhimagga turns Abhidhamma from abstract theory into a step-by-step road map for meditation—from ethics and deep calm through witnessing every sensation rise and vanish, navigating sneaky spiritual pride traps ("I saw a bright light, I must be enlightened!"), all the way to Path and Fruition. Centuries later, Burmese master Ledi Sayadaw reminded scholars never to freeze those map labels into rigid metaphysical things.',
    expertDefense:
      'Buddhaghosa synthesizes MN 24’s Satta Visuddhi with Abhidhamma paramatthas (Ch. XIV–XVII) and Paṭisambhidāmagga insight knowledges (Ch. XVIII–XXIII), solving the dry-insight paradox via lokuttara paṭhamajjhāna-magga and analyzing Nirodha-samāpatti’s anantara edge case. Ledi Sayadaw’s 1897 Paramatthadīpanī then audited Sumaṅgala’s medieval Vibhāvinī-ṭīkā, purging reified readings of sabhāva and ṭhiti to launch modern lay Abhidhamma-grounded vipassanā.',
    socraticSequence: [
      'Why does Buddhaghosa place 4 chapters of dense Abhidhamma theory (XIV–XVII) right before the insight chapters (XVIII–XXIII)?',
      'Why are 9 of the 10 vipassanūpakkilesas actually good qualities—and what turns them into traps?',
      'How can Ledi Sayadaw criticize a famous medieval Abhidhamma commentary while remaining fiercely loyal to canonical Abhidhamma?',
    ],
    memorableAnalogy:
      'Seven relay chariots (Rathavinīta Sutta): you must step out of each chariot—even luminous insight bliss—to reach the final palace gate.',
    commonAudienceTrap:
      'Treating the 10 vipassanūpakkilesas as ordinary gross defilements, or assuming dry-insight awakening bypasses Right Concentration.',
  },
];
