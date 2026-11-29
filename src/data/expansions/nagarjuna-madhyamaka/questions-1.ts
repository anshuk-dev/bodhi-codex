import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'madh-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Maṅgalaśloka (Eight Negations)',
    sourceAnchor: 'Nāgārjuna, MMK Dedication (Maṅgalaśloka)',
    stem: 'Which famous set of eight negations opens the dedicatory verses (Maṅgalaśloka) of the Mūlamadhyamakakārikā as attributes of dependent co-origination?',
    options: [
      'Neither earth nor water, neither fire nor wind, neither space nor mind, neither self nor other.',
      'Neither virtuous nor unvirtuous, neither monastic nor lay, neither silent nor spoken, neither past nor future.',
      'Neither ceasing nor arising, neither annihilation nor permanence, neither unity nor plurality, neither coming nor going.',
      'Neither perception nor inference, neither testimony nor analogy, neither subject nor object, neither true nor false.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK’s opening Maṅgalaśloka pays homage to the Buddha who taught pratītyasamutpāda characterized by the Eight Negations (aṣṭau niṣedhāḥ): anirodham anutpādam anucchedam aśāśvatam / anekārtham anānārtham anāgamam anirgamam.',
    teachingTakeaway:
      'The Eight Negations immediately signal that dependent origination cannot be captured by essentialist pairs.',
    distractorAnalysis: {
      0: {
        trapName: 'Mahābhūta Elements Distractor',
        whyTempting: 'Four/six elements appear in early Abhidharma lists.',
        refutation: 'MMK’s opening dedication does not list material elements.',
      },
1: {
        trapName: 'Ethical/Social Dichotomy Distractor',
        whyTempting: 'Sounds Mahāyāna non-dual in style.',
        refutation: 'Not the Sanskrit Eight Negations of MMK’s Maṅgalaśloka.',
      },
      3: {
        trapName: 'Epistemic Pramāṇa Mix-Up',
        whyTempting: 'Four pramāṇas appear in Candrakīrti’s Prasannapadā Ch. 1.',
        refutation: 'Nāgārjuna’s opening homage lists ontological-causal pairs, not pramāṇas.',
      },
    },
  },
  {
    id: 'madh-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 7 Conditioned Marks Regress',
    sourceAnchor: 'Nāgārjuna, MMK 7.1–3',
    stem: 'In MMK Chapter 7 (Saṃskṛtaparīkṣā), how does Nāgārjuna dismantle the Abhidharma claim that "arising" (utpāda), "endurance" (sthiti), and "cessation" (bhaṅga) are themselves real conditioned dharmas?',
    options: [
      'By accepting them as unconditioned eternal substances.',
      'By asserting that endurance lasts for three cosmic eons.',
      'By confining them strictly to physical matter while exempting consciousness.',
      'By posing a dilemma: if arising is conditioned, it requires its own arising-of-arising ad infinitum; if unconditioned, it cannot characterize conditioned things.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 7.1–3 applies an infinite-regress fork against Sarvāstivāda saṃskṛtalakṣaṇas: if "arising" is conditioned, it needs another set of conditioned marks to arise (regress); if unconditioned, how can an unconditioned mark belong to conditioned phenomena?',
    teachingTakeaway:
      'Any secondary metaphysical glue invoked to explain conditioned change falls into either regress or category mismatch.',
    distractorAnalysis: {
      0: {
        trapName: 'Asaṃskṛta Concession Error',
        whyTempting: 'One horn of Nāgārjuna’s dilemma is "if arising were unconditioned."',
        refutation: 'Nāgārjuna uses that horn as a reductio, not an endorsement.',
      },
1: {
        trapName: 'Temporal Magnitude Invention',
        whyTempting: 'Kalpas occur in Buddhist cosmology.',
        refutation: 'Irrelevant to MMK 7’s structural regress.',
      },
      2: {
        trapName: 'Rūpa/Citta Split',
        whyTempting: 'Abhidharma distinguishes rūpa from citta.',
        refutation: 'MMK 7 critiques saṃskṛta-dharmas across both matter and mind.',
      },
    },
  },
  {
    id: 'madh-q053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 10 Fire and Fuel Mutual Dependence',
    sourceAnchor: 'Nāgārjuna, MMK 10.1–15',
    stem: 'In MMK Chapter 10 (Agnīndhanaparīkṣā), why does Nāgārjuna examine fire and fuel—and how does this serve as a paradigm for self and aggregates?',
    options: [
      'To prove fire is an eternal element residing invisibly inside wood.',
      'To show fire and fuel are neither identical (else agent and patient collapse) nor wholly independent (else fire could burn without fuel)—modeling the mutual dependence of appropriator (upādātṛ) and appropriated aggregates (upādāna).',
      'To defend the Vedic Agni fire sacrifice as ultimate truth.',
      'To demonstrate that fuel exists permanently even after burning.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 10.1–14 refutes identity and intrinsic separation between fire and fuel, and 10.15 explicitly extends the exact analysis to the self (ātman / appropriator) and the aggregates (upādāna).',
    teachingTakeaway:
      'MMK 10.15 makes fire/fuel the structural twin of self/aggregates: mutual dependence replaces both monism and dualism.',
    distractorAnalysis: {
      0: {
        trapName: 'Sāṃkhya Pre-Existence Trap',
        whyTempting: 'Satkāryavāda claims oil pre-exists in sesame and fire in wood.',
        refutation: 'MMK 10.1–7 refutes latent pre-existent fire.',
      },
      2: {
        trapName: 'Vedic Ritual Appropriation',
        whyTempting: 'Agni is central in Vedic texts.',
        refutation: 'Nāgārjuna uses fire/fuel strictly as a philosophical foil for Pudgalavāda and Ātman theories.',
      },
      3: {
        trapName: 'Permanence Distractor',
        whyTempting: 'Tests basic comprehension.',
        refutation: 'MMK 10 undermines permanence of both fire and fuel.',
      },
    },
  },
  {
    id: 'madh-q054',
    number: 54,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 19 Three Times Deconstruction',
    sourceAnchor: 'Nāgārjuna, MMK 19.1–6',
    stem: 'In MMK Chapter 19 (Kālaparīkṣā), how does Nāgārjuna refute the Sarvāstivāda claim that past, present, and future possess intrinsic substantial existence?',
    options: [
      'By arguing only the present instant possesses svabhāva while past and future are unreal.',
      'By asserting time is a circular wheel rotating inside Ātman.',
      'By showing present and future depend on the past—if they existed *in* the past, they would be past; if independent of the past, there would be no ground to establish them as present or future—reducing intrinsic time to incoherence.',
      'By adopting Vaiśeṣika absolute time (kāla) as a ninth substance.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 19.1–6 proves that temporal divisions (past, present, future) are purely mutually dependent relations (like long and short, 19.4–6) with zero intrinsic essence—contradicting both Sarvāstivāda pan-temporalism and reified presentism.',
    teachingTakeaway:
      'Time in MMK 19 is an experiential/relational convention, never a container or intrinsic trio of substances.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Presentism Confusion',
        whyTempting: 'Sautrāntika critiques Sarvāstivāda by restricting existence to the present moment.',
        refutation: 'Nāgārjuna goes further than Sautrāntika: he denies svabhāva to the present too.',
      },
1: {
        trapName: 'Upaniṣadic/Cyclic Projection',
        whyTempting: 'Cyclic time appears in Indian cosmology.',
        refutation: 'MMK 19.1–6 uses relational dependency logic, not cosmological wheel imagery.',
      },
      3: {
        trapName: 'Vaiśeṣika Dravya Error',
        whyTempting: 'Vaiśeṣika lists kāla as an eternal dravya.',
        refutation: 'MMK 19.6 explicitly rejects static substance-time ("an unmoving time cannot be apprehended").',
      },
    },
  },
  {
    id: 'madh-q055',
    number: 55,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 8.12 Mutual Dependence of Agent & Action',
    sourceAnchor: 'Nāgārjuna, MMK 8.1–13',
    stem: 'What concluding diagnosis does Nāgārjuna reach in MMK 8.12 after examining real vs. unreal agents (kāraka) performing real vs. unreal actions (karma)?',
    options: [
      'An intrinsically real agent performs actions without depending on any action.',
      'Moral responsibility is an illusion invented by kings.',
      'Actions exist intrinsically as karma-atoms even when no agent ever existed.',
      'Agent occurs in dependence upon action, and action occurs in dependence upon agent; no other basis for establishing them exists.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Having shown in MMK 8.1–11 that neither an intrinsically existent agent nor a non-existent one can coherently initiate action, MMK 8.12 concludes: "karmāpekṣyaḥ kārakaḥ kārakāpekṣyaṃ ca karma"—they exist solely in mutual dependence (upādāya), as does appropriator and appropriated (8.13).',
    teachingTakeaway:
      'Agency and action are mutually co-constituted conventions, never pre-existing independent substances.',
    distractorAnalysis: {
      0: {
        trapName: 'Substantialist Agent Trap',
        whyTempting: 'Intuitive grammar puts the actor prior to the deed.',
        refutation: 'MMK 8 refutes an actor independent of action.',
      },
1: {
        trapName: 'Cārvāka Cynicism Distractor',
        whyTempting: 'Cārvākas mocked moral karma.',
        refutation: 'MMK 8.12–13 preserves conventional karmic accountability via dependent co-arising.',
      },
      2: {
        trapName: 'Sautrāntika/Jain Karma-Matter Confusion',
        whyTempting: 'Jainism treats karma as fine physical particles.',
        refutation: 'Nāgārjuna denies independent karma-atoms.',
      },
    },
  },
  {
    id: 'madh-q056',
    number: 56,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 17 Critique of Avipraṇāśa & Seed Metaphors',
    sourceAnchor: 'Nāgārjuna, MMK 17.1–33 (esp. 17.14–33)',
    stem: 'In MMK Chapter 17 (Karmaphalaparīkṣā), after reviewing Sarvāstivāda/Sautrāntika mechanisms for karmic continuity (such as the "imperishable promissory note," avipraṇāśa, and seed-stream metaphors), what is Nāgārjuna’s ultimate verdict?',
    options: [
      'He compares karma, agent, and fruit to a magical city of gandharvas, a mirage, and a dream—showing karmic continuity works conventionally precisely because defilements, actions, and bodies lack svabhāva.',
      'He canonizes avipraṇāśa as the ultimate svabhāva-link of rebirth.',
      'He adopts Yogācāra ālayavijñāna as the sole literal warehouse of karmic seeds.',
      'He concludes that past actions never produce future results even conventionally.',
    ],
    correctIndex: 0,
    correctExplanation:
      'After fairly summarizing Abhidharma continuity devices (17.6–20), Nāgārjuna turns in 17.21–33 to demonstrate that karma itself does not arise with svabhāva; rather, agent, action, and fruit operate like magical projections (gandharvanagara / svapna) conventionally without intrinsic essence.',
    teachingTakeaway:
      'MMK 17 shows Nāgārjuna knew technical Abhidharma karmic mechanics intimately yet refused to absolutize any mechanism.',
    distractorAnalysis: {
1: {
        trapName: 'Pūrvapakṣa Mistake',
        whyTempting: 'MMK 17.14–19 describes avipraṇāśa sympathetically before critiquing it!',
        refutation: 'Scholars note 17.14–20 states an Abhidharma interlocutor’s/conventional model that 17.21–33 immediately empties of svabhāva.',
      },
      2: {
        trapName: 'Yogācāra Anachronism',
        whyTempting: 'Ālayavijñāna later solved this exact Abhidharma problem.',
        refutation: 'Ālayavijñāna is absent from MMK 17.',
      },
      3: {
        trapName: 'Nihilist Karma Denial',
        whyTempting: 'Misreads "karma is unarisen ultimately."',
        refutation: 'MMK 24 and Ratnāvalī strictly affirm conventional karmic results.',
      },
    },
  },
  {
    id: 'madh-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'Yuktiṣaṣṭikā & Śūnyatāsaptati Synthesis',
    sourceAnchor: 'Nāgārjuna, Yuktiṣaṣṭikā 1–5; Śūnyatāsaptati 1–3',
    stem: 'What consistent philosophical theme unites Nāgārjuna’s shorter reasoning treatises—Yuktiṣaṣṭikā ("Sixty Stanzas on Reasoning") and Śūnyatāsaptati ("Seventy Stanzas on Emptiness")—with MMK?',
    options: [
      'Both treatises abandon emptiness in favor of Tathāgatagarbha.',
      'Both are commentaries on the Lotus Sūtra.',
      'Both argue that whatever arises in dependence is in truth unarisen intrinsically, and that clinging to either "is" or "is not" perpetuates duḥkha whereas knowing emptiness yields peace.',
      'Both restrict emptiness exclusively to external material pots while exempting mental awareness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Yuktiṣaṣṭikā (e.g., vv. 1, 19, 48) and Śūnyatāsaptati (vv. 1–3) condense MMK’s core insight: dependently arisen things lack intrinsic origination, freeing the practitioner from existence/non-existence extremes without negating conventional worldly order (ŚS 1).',
    teachingTakeaway:
      'MMK, VV, YṢ, ŚS, Vaidalya, and Ratnāvalī form Nāgārjuna’s integrated Yukti corpus (Rigs tshogs).',
    distractorAnalysis: {
      0: {
        trapName: 'Tathāgatagarbha Attribution Error',
        whyTempting: 'Some devotional hymns (Dharmadhātustava) are attributed to Nāgārjuna.',
        refutation: 'Yuktiṣaṣṭikā and Śūnyatāsaptati remain strictly non-essentialist Madhyamaka.',
      },
1: {
        trapName: 'Genre Confusion',
        whyTempting: 'A commentary on Daśabhūmika (Daśabhūmikavibhāṣā) is attributed in Chinese to Nāgārjuna.',
        refutation: 'YṢ and ŚS are independent logical kārikā treatises.',
      },
      3: {
        trapName: 'Mind-Only Projection',
        whyTempting: 'Yogācāra sometimes invokes YṢ 34.',
        refutation: 'YṢ treats mind and matter symmetrically as empty of svabhāva.',
      },
    },
  },
  {
    id: 'madh-q058',
    number: 58,
    tier: 'Basic',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Opponent’s Core Charge in VV 1–4',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 1–4',
    stem: 'In Vigrahavyāvartanī 1–4, why does the realist opponent think Nāgārjuna is trapped in an inescapable contradiction?',
    options: [
      'Because Nāgārjuna refuses to speak Sanskrit in debate.',
      'Because Nāgārjuna relies on dreams to prove external atoms exist.',
      'Because Nāgārjuna affirms both Brahman and Ātman simultaneously.',
      'Because if all things—including Nāgārjuna’s denial—lack svabhāva, his denial supposedly lacks intrinsic force to negate svabhāva; yet if his denial has force, at least one thing is non-empty.',
    ],
    correctIndex: 3,
    correctExplanation:
      'VV 1–4 presents a classic horned dilemma: either Nāgārjuna’s negation belongs to "all empty things" (allegedly rendering it impotent like non-existent fire), or it stands outside "all things" with svabhāva (refuting universal emptiness).',
    teachingTakeaway:
      'The entire dilemma rests on one hidden premise: "Causal/logical force requires svabhāva"—which Nāgārjuna dismantles in VV 21–28.',
    distractorAnalysis: {
      0: {
        trapName: 'Linguistic Distractor',
        whyTempting: 'Buddhist/Brahmanical texts debated Prakrit vs. Sanskrit.',
        refutation: 'VV is written in polished Sanskrit kārikās and prose.',
      },
1: {
        trapName: 'Argument Reversal',
        whyTempting: 'Dream analogies appear in VV and MA.',
        refutation: 'Nāgārjuna never uses dreams to prove intrinsic atoms.',
      },
      2: {
        trapName: 'Vedānta Mix-Up',
        whyTempting: 'Obviously wrong for Nāgārjuna.',
        refutation: 'Nāgārjuna denies intrinsic Ātman/Brahman.',
      },
    },
  },
  {
    id: 'madh-q059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Nāgārjuna’s Causal Analogy in VV 22–27',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 22–27',
    stem: 'In Vigrahavyāvartanī 23 and 27, what two concrete analogies does Nāgārjuna invoke to illustrate how empty words dispel essentialist delusion?',
    options: [
      'A magically created phantom (nirmāṇa) halting another phantom, and a conjured man dispelling another man’s infatuation with an illusory woman.',
      'A blazing iron rod melting ice, and a king taxing peasants.',
      'An eternal soul leaving a worn garment, and milk turning into curds.',
      'A blind turtle surfacing into a yoke, and sparks flying from a forge.',
    ],
    correctIndex: 0,
    correctExplanation:
      'VV 23 compares empty speech to a magically created person (nirmāṇa) preventing another phantom from acting; VV 27 adds a conjured person revealing to a deluded bystander that the "woman" he desires is an illusion.',
    teachingTakeaway:
      'Both analogies show that conventional corrective action succeeds inside interdependence without needing intrinsic svabhāva.',
    distractorAnalysis: {
1: {
        trapName: 'Invented Physical Metaphor',
        whyTempting: 'Sounds vivid and classical.',
        refutation: 'Not the metaphors in VV 23/27.',
      },
      2: {
        trapName: 'Gītā / Sāṃkhya Metaphor Mix-Up',
        whyTempting: 'Gītā 2.22 uses worn garments; Sāṃkhya uses milk-to-curds.',
        refutation: 'Those are Brahmanical substance analogies, foreign to VV 23/27.',
      },
      3: {
        trapName: 'Nikāya Simile Substitution',
        whyTempting: 'The blind turtle is a famous Nikāya simile (SN 56.48) for rare human rebirth.',
        refutation: 'Not the illusion-stopping-illusion analogies of VV 23 and 27.',
      },
    },
  },
  {
    id: 'madh-q060',
    number: 60,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Infinite Regress of Pramāṇa Certification (VV 31–32)',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 31–32',
    stem: 'Before attacking the Nyāya lamp analogy in VV 33–39, what structural dilemma does Nāgārjuna pose in VV 31–32 to an opponent claiming all objects are established only via pramāṇas?',
    options: [
      'Pramāṇas are valid only on lunar eclipses.',
      'Pramāṇas require either further certifying pramāṇas (causing an infinite regress, anavasthā) or no certifying pramāṇa at all (abandoning the opponent’s universal rule and leaving them arbitrary).',
      'Pramāṇas work only for Vedic hymns, not sensory perception.',
      'Pramāṇas must be physically weighed on a scale before debate.',
    ],
    correctIndex: 1,
    correctExplanation:
      'VV 31–32 traps the foundationalist: if every real thing requires establishment by a pramāṇa, then pramāṇas themselves either need further pramāṇas ad infinitum (never completing justification) or are established without pramāṇas (violating the foundationalist’s own rule).',
    teachingTakeaway:
      'VV 31–32 is the classic Agrippan regress/arbitrariness challenge applied to Indian pramāṇa theory.',
    distractorAnalysis: {
0: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'Clearly bogus.',
        refutation: 'Irrelevant to VV 31–32.',
      },
      2: {
        trapName: 'Mīmāṃsā Narrowing',
        whyTempting: 'Mīmāṃsā focuses on Vedic śabda.',
        refutation: 'VV 30–31 explicitly lists the four Nyāya pramāṇas (perception, inference, analogy, testimony).',
      },
      3: {
        trapName: 'Materialist Caricature',
        whyTempting: 'None.',
        refutation: 'Irrelevant to Nāgārjuna’s logical dilemma.',
      },
    },
  },
  {
    id: 'madh-q061',
    number: 61,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Non-Action-at-a-Distance in Lamp Refutation (VV 37)',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 37',
    stem: 'In Vigrahavyāvartanī 37, why does Nāgārjuna bring up "destroying darkness across the entire world without contacting it" while refuting the self-illuminating lamp?',
    options: [
      'To praise the Buddha’s miraculous cosmic radiance.',
      'To prove that darkness is a physical substance heavier than fire.',
      'To endorse Vaiśeṣika action-at-a-distance gravity.',
      'To block the Naiyāyika excuse that a lamp illuminates itself without containing/contacting darkness: if light could dispel darkness without contact, a lamp in a room would extinguish darkness everywhere in the universe.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In VV 35–37, when the opponent suggests a lamp does not need to encounter darkness inside itself to illuminate itself, Nāgārjuna replies that illuminating/dispelling without contact (aprāpya) entails destroying all darkness everywhere instantaneously—absurd.',
    teachingTakeaway:
      'VV 37 shuts down the last escape hatch of the lamp analogy via the aprāpyakāritva ("acting without contact") reductio.',
    distractorAnalysis: {
      0: {
        trapName: 'Devotional Misreading',
        whyTempting: 'Radiance metaphors abound in Mahāyāna sūtras.',
        refutation: 'VV 37 is strict dialectical epistemology.',
      },
1: {
        trapName: 'Substance-Darkness Confusion',
        whyTempting: 'In VV 38 Nāgārjuna turns to darkness itself.',
        refutation: 'VV 38 argues that if light self-illuminates, darkness would self-obscure—not that darkness is heavy matter.',
      },
      2: {
        trapName: 'Anachronistic Physics Trap',
        whyTempting: 'Action-at-a-distance sounds scientific.',
        refutation: 'Nāgārjuna uses non-contact as an absurd consequence, not a physical law.',
      },
    },
  },
  {
    id: 'madh-q062',
    number: 62,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Intrinsic vs. Extrinsic Establishment of Pramāṇas (VV 40–51)',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 40–51',
    stem: 'In VV 40–51, after refuting self-establishment (svataḥ siddhi) of pramāṇas, what two remaining options does Nāgārjuna eliminate to prove epistemic instruments lack svabhāva?',
    options: [
      'Establishment by objects/prameyas (parataḥ—creating circularity like father and son) and ungrounded mutual/accidental establishment.',
      'Establishment by divine grace and establishment by royal decree.',
      'Establishment by Yogācāra svasaṃvedana and establishment by Theravāda bhavaṅga.',
      'Establishment by dreams and establishment by illusions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following VV 33–41 (no self-establishment), VV 42–51 examines establishment via prameyas or other pramāṇas, showing that mutual dependence (father/son) destroys priority and independence—eliminating all three foundationalist routes.',
    teachingTakeaway:
      'VV 31–51 systematically closes self-grounding, regress, and foundational circularity.',
    distractorAnalysis: {
1: {
        trapName: 'Theistic/Political Distractor',
        whyTempting: 'None in VV.',
        refutation: 'VV stays strictly within pramāṇa–prameya epistemology.',
      },
      2: {
        trapName: 'Later School Anachronism',
        whyTempting: 'Both terms belong to Buddhist philosophy of mind.',
        refutation: 'Neither appears in VV 40–51.',
      },
      3: {
        trapName: 'Analogy-Target Swap',
        whyTempting: 'Illusions are Nāgārjuna’s *own* examples in VV 23–27.',
        refutation: 'Not the opponent’s foundationalist options in VV 40–51.',
      },
    },
  },
  {
    id: 'madh-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 57–64 Linguistic Meaning & Negation',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 57–64',
    stem: 'When the opponent in VV 9–12 argues that even the *name* "svabhāva" proves svabhāva exists (just as "pot" names a real pot), how does Nāgārjuna respond in VV 57–64?',
    options: [
      'He admits every Sanskrit noun corresponds to an eternal intrinsic substance.',
      'He replies that names themselves are empty conventions (like calling a mirage "water") and do not create or prove intrinsic natures; even "absence of svabhāva" merely informs us of that absence without creating a real entity.',
      'He argues only proper names refer while common nouns do not.',
      'He adopts Mīmāṃsā eternal word-meaning relations (autpattika).',
    ],
    correctIndex: 1,
    correctExplanation:
      'In VV 57–64, Nāgārjuna refutes naive referential essentialism: words do not manufacture intrinsic essences; saying "there is no svabhāva" no more creates a positive entity than saying "Devadatta is not in the house" creates an invisible "non-Devadatta" inside the house.',
    teachingTakeaway:
      'Nāgārjuna separates conventional linguistic reference from ontological essentialism.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent’s Thesis Confusion',
        whyTempting: 'That is literally the pūrvapakṣa in VV 9–12!',
        refutation: 'Nāgārjuna refutes it in VV 57–64.',
      },
      2: {
        trapName: 'Millian Semantics Anachronism',
        whyTempting: 'Modern philosophy of language splits proper vs. common names.',
        refutation: 'Not Nāgārjuna’s distinction in VV 57–64.',
      },
      3: {
        trapName: 'Mīmāṃsā Essentialism Error',
        whyTempting: 'Mīmāṃsā treats Sanskrit words as eternally linked to archetypes.',
        refutation: 'Nāgārjuna treats words as conventional, empty, and non-eternal.',
      },
    },
  },
  {
    id: 'madh-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 70 Concluding Synthesis',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 70',
    stem: 'Which closing verse of the Vigrahavyāvartanī (v. 70) directly echoes MMK 24.14 as Nāgārjuna’s final triumph over the charge of nihilistic self-refutation?',
    options: [
      '"Nothing works for anyone, whether emptiness is held or rejected."',
      '"Only logic prevails; ethics and liberation are empty dreams."',
      '"Everything prevails/prospers for whom emptiness prevails; nothing prevails for whom emptiness does not prevail."',
      '"All words must cease before truth can begin."',
    ],
    correctIndex: 2,
    correctExplanation:
      'VV 70 concludes verbatim in parallel with MMK 24.14: "prabhavati ca śūnyateyaṃ yasya prabhavanti tasya sarvārthāḥ / prabhavati na tasya kiṃcin na prabhavati śūnyatā yasya"—emptiness is the enabling condition of all worldly and soteriological success.',
    teachingTakeaway:
      'VV 70 and MMK 24.14 form the twin triumphal bookends of Nāgārjuna’s positive defense of emptiness.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Reverses the first clause of VV 70.',
        refutation: 'VV 70 explicitly celebrates *sarvārthāḥ prabhavanti* ("all aims succeed").',
      },
1: {
        trapName: 'Anti-Soteriological Distortion',
        whyTempting: 'Splits logic from liberation.',
        refutation: 'Sarvārthāḥ explicitly encompasses both worldly convention and liberation.',
      },
      3: {
        trapName: 'Silent Mysticism Stereotype',
        whyTempting: 'Sounds Zen-like.',
        refutation: 'Not VV 70.',
      },
    },
  },
  {
    id: 'madh-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    topic: 'Suhṛllekha ("Letter to a Friend") Core Counsel',
    sourceAnchor: 'Nāgārjuna, Suhṛllekha (Letter to a Friend)',
    stem: 'How does Nāgārjuna’s Suhṛllekha ("Letter to a Friend," also addressed to a Sātavāhana king) relate to his more technical Madhyamaka works?',
    options: [
      'It integrates foundational Buddhist ethics—six recollections, generosity, non-anger, moderation, and contemplation of impermanence/dependent origination—into practical royal and lay life.',
      'It rejects the Four Noble Truths and eightfold path as inferior.',
      'It focuses exclusively on Sanskrit logical fallacies (hetvābhāsa).',
      'It teaches tantric deity yoga exclusively.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suhṛllekha (123 verses) offers clear, accessible Dharma counsel to King Gautamīputra/Sātavāhana on śīla, dāna, patience, renouncing sensory obsession, and dependent origination—showing how Madhyamaka masters built on the complete early Dharma foundation.',
    teachingTakeaway:
      'Nāgārjuna’s epistolary works (Ratnāvalī, Suhṛllekha) refute the myth that Madhyamaka neglected everyday ethical cultivation.',
    distractorAnalysis: {
1: {
        trapName: 'Mahāyāna Supremacist Myth',
        whyTempting: 'Assumes Mahāyāna discarded Śrāvakayāna foundations.',
        refutation: 'Suhṛllekha teaches the Eightfold Path, five hindrances, and dependent origination directly.',
      },
      2: {
        trapName: 'Text Confusion with Vaidalya',
        whyTempting: 'Vaidalya treats hetvābhāsa.',
        refutation: 'Suhṛllekha is an ethical and soteriological epistle.',
      },
      3: {
        trapName: 'Tantric Anachronism',
        whyTempting: 'Later Siddha Nāgārjuna authored tantric texts.',
        refutation: 'The philosophical Nāgārjuna’s Suhṛllekha contains no tantric deity yoga.',
      },
    },
  },
  {
    id: 'madh-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Nāgārjuna’s Public Welfare Proposals in Ratnāvalī',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 3.31–45 & 4.19–29',
    stem: 'Which combination of concrete state policies does Nāgārjuna recommend to the king in Ratnāvalī Chapters 3–4?',
    options: [
      'Building monumental pyramids and raising grain taxes during famine.',
      'Establishing free medical clinics, guest-houses, public food/water distributions, seed-loans to farmers, and fair low-taxation relief for the vulnerable.',
      'Confiscating monastic donations to fund foreign conquests.',
      'Abolishing all courts and medical practitioners on the ground that illness is empty.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ratnāvalī 3.31–45 and 4.19–29 lay out detailed compassionate statecraft: public hospitals with physicians and medicines, rest-houses and wells along roads, waiving burdensome taxes, assisting poor farmers with seed, and prioritizing citizens’ welfare over royal luxury.',
    teachingTakeaway:
      'Ratnāvalī offers one of the earliest systematic Buddhist blueprints for a compassionate welfare state.',
    distractorAnalysis: {
      0: {
        trapName: 'Imperial Vanity Contrast',
        whyTempting: 'Opposite of Nāgārjuna’s advice.',
        refutation: 'Ratnāvalī 4 condemns wasteful royal vanity and exploitation.',
      },
      2: {
        trapName: 'Anti-Saṅgha Fabrication',
        whyTempting: 'Tests historical awareness.',
        refutation: 'Ratnāvalī urges honoring and supporting Dharma teachers and institutions.',
      },
      3: {
        trapName: 'Nihilist Policy Caricature',
        whyTempting: 'Applies "illness is empty" nihilistically.',
        refutation: 'Nāgārjuna specifically tells the king to fund physicians and hospitals.',
      },
    },
  },
  {
    id: 'madh-q067',
    number: 67,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Paramārtha as Non-Dual Mode vs. Separate Object',
    sourceAnchor: 'MMK 24.8–10, 25.19; Candrakīrti, MA 6.23',
    stem: 'In Madhyamakāvatāra 6.23, Candrakīrti says "Every phenomenon bears two natures (dve rūpe)" found by right seeing and false seeing. What prevents this from turning into two-world Platonism?',
    options: [
      'The pot’s two natures are its physical clay and its invisible Ātman.',
      'Conventional reality does not exist at all, leaving only one Platonic world.',
      'Ultimate nature (dharmatā) is not a second object sitting behind the pot; it is simply the pot’s own absence of svabhāva realized by non-deluded wisdom.',
      'Platonism and Madhyamaka hold identical doctrines of eternal Forms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MA 6.23 defines the two "natures" epistemically: undamaged ordinary convention finds conventional entities, whereas noble wisdom analyzing for essence finds their emptiness—which is the *lack of svabhāva of those very entities*, not a separate cosmic realm.',
    teachingTakeaway:
      'One phenomenon, two epistemic registers: conventional functioning vs. ultimate essence-lessness.',
    distractorAnalysis: {
0: {
        trapName: 'Upaniṣadic Dualism',
        whyTempting: 'Conflates clay/pot with body/Ātman.',
        refutation: 'Candrakīrti rejects Ātman in every form.',
      },
      1: {
        trapName: 'One-Truth Nihilism',
        whyTempting: 'Erases saṃvṛti to avoid dualism.',
        refutation: 'MA 6.23 explicitly affirms *two* truths/natures.',
      },
      3: {
        trapName: 'False Comparative Equivalence',
        whyTempting: 'Superficial "appearance vs. reality" parallel.',
        refutation: 'Plato’s Forms are unchanging self-existent essences—the exact opposite of śūnyatā.',
      },
    },
  },
  {
    id: 'madh-q068',
    number: 68,
    tier: 'Expert',
    subfield: 'two-truths-ethics',
    topic: 'Jñānagarbha’s Satyadvayavibhaṅga Definition of Saṃvṛti',
    sourceAnchor: 'Jñānagarbha, Satyadvayavibhaṅga vv. 3–12',
    stem: 'How did the 8th-century Svātantrika master Jñānagarbha refine the distinction between true conventional (tathyasaṃvṛti) and false conventional (mithyāsaṃvṛti) in the Satyadvayavibhaṅga?',
    options: [
      'By claiming tathyasaṃvṛti is eternal while mithyāsaṃvṛti is momentary.',
      'By rejecting Dignāga and Dharmakīrti completely.',
      'By declaring all verbal statements belong to mithyāsaṃvṛti.',
      'By defining tathyasaṃvṛti by causal efficacy ("that which accords with appearance and performs causal work, arthakriyā-samartha"), while mithyāsaṃvṛti lacks such reliable efficacy—still denying ultimate reality to both.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Synthesizing Madhyamaka Two Truths with Dharmakīrti’s pragmatic epistemology, Jñānagarbha’s Satyadvayavibhaṅga (v. 12) distinguishes tathyasaṃvṛti (conventionally causally efficacious as it appears, e.g., water quenching thirst) from mithyāsaṃvṛti (inefficacious illusions like mirages), while upholding ultimate emptiness for both.',
    teachingTakeaway:
      'Jñānagarbha shows how Dharmakīrti’s arthakriyā was integrated into Svātantrika Two-Truths theory.',
    distractorAnalysis: {
      0: {
        trapName: 'Permanence Slip',
        whyTempting: 'Tests Dharmakīrtian background.',
        refutation: 'Everything conventional in Madhyamaka is impermanent and dependently arisen.',
      },
1: {
        trapName: 'School-Camp Flip',
        whyTempting: 'Confuses Jñānagarbha with Candrakīrti.',
        refutation: 'Jñānagarbha is a towering Svātantrika logician bridging Bhāviveka and Śāntarakṣita.',
      },
      2: {
        trapName: 'Anti-Linguistic Overreach',
        whyTempting: 'Some extreme views equate words with delusion.',
        refutation: 'Jñānagarbha explicitly validates conventional reasoning and language.',
      },
    },
  },
  {
    id: 'madh-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'MMK 22.11 Negative Tetralemma on the Tathāgata',
    sourceAnchor: 'Nāgārjuna, MMK 22.11–12',
    stem: 'In MMK 22.11 ("‘Empty’ should not be said, nor ‘non-empty,’ nor both, nor neither; these are spoken solely for the purpose of instruction"), what is Nāgārjuna denying?',
    options: [
      'That the Buddha ever taught anything conventionally.',
      'Reifying any of the four tetralemma labels—"empty," "non-empty," "both," or "neither"—as intrinsic descriptors of the Tathāgata, while preserving their conventional pedagogical utility.',
      'That emptiness applies to the Tathāgata.',
      'That nirvāṇa differs from saṃsāra even conventionally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 22.11 negates holding even "empty" (śūnyam) as an intrinsic predicate of the Tathāgata alongside "non-empty," "both," and "neither," immediately adding "prajñaptyartham tu kathyate" ("they are spoken merely as provisional designations/for instruction").',
    teachingTakeaway:
      'Even the word "empty" must not be fossilized into a metaphysical predicate of Buddhahood.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Pedagogical Misreading',
        whyTempting: 'Focuses on "should not be said" and skips the last line.',
        refutation: 'The verse itself concludes: "spoken for the purpose of designation/teaching" (prajñaptyartham).',
      },
      2: {
        trapName: 'Buddha-Svabhāva Exception',
        whyTempting: 'Sounds like Tathāgatagarbha non-empty Buddha-essence.',
        refutation: 'MMK 22.1–10 spends ten verses proving the Tathāgata is utterly empty of svabhāva.',
      },
      3: {
        trapName: 'MMK 25 Confusion',
        whyTempting: 'MMK 25 discusses saṃsāra/nirvāṇa.',
        refutation: 'MMK 22.11 specifically addresses ontological predicates applied to the Tathāgata.',
      },
    },
  },
  {
    id: 'madh-q070',
    number: 70,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'Classical Logic & Prasajya Negation',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 & 25; Ruegg (1977)',
    stem: 'Why does the "son of a barren woman" example in Candrakīrti’s Prasannapadā clarify how Madhyamaka rejects all four corners of the catuṣkoṭi without violating the Law of Excluded Middle?',
    options: [
      'Because "son of a barren woman" names a hidden divine child who transcends logic.',
      'Because barren women can have children in conventional truth.',
      'Because when a subject-term ("an entity with svabhāva" / "barren woman’s son") lacks reference, all four internal predications ("is dark," "is pale," "both," "neither") fail their existential presupposition and are rejected externally via prasajya.',
      'Because Candrakīrti accepts P ∧ ¬P as literally true of barren women.',
    ],
    correctIndex: 2,
    correctExplanation:
      'With an empty subject term, internal predicate affirmations or negations ("x is pale" vs. "x is non-pale") presuppose x exists. External prasajya negation ("it is not the case that x is pale...") rejects all four corners cleanly due to presupposition failure.',
    teachingTakeaway:
      'Presupposition failure + prasajya negation reconciles negative catuṣkoṭis with classical non-contradiction.',
    distractorAnalysis: {
      0: {
        trapName: 'Mystical Literalism',
        whyTempting: 'Inverts a standard Indian logic example for non-existence (asat).',
        refutation: '"Son of a barren woman" (vandhyāputra) is the universal Sanskrit stock example of a vacuous/impossible term.',
      },
1: {
        trapName: 'Factual Misreading',
        whyTempting: 'None.',
        refutation: '"Barren woman’s son" is logically self-contradictory by definition.',
      },
      3: {
        trapName: 'Dialetheic Misapplication',
        whyTempting: 'Dialetheism reads certain limit claims as true contradictions.',
        refutation: 'Not even dialetheists claim a barren woman’s son literally exists and does not exist.',
      },
    },
  },
  {
    id: 'madh-q071',
    number: 71,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Garfield & Priest’s Limit-Paradox Argument',
    sourceAnchor: 'Garfield & Priest (2003), "Nāgārjuna and the Limits of Thought"',
    stem: 'What specific structural argument do Jay Garfield and Graham Priest advance to defend a dialetheic (paraconsistent) interpretation of Nāgārjuna?',
    options: [
      'Nāgārjuna was ignorant of classical reductio ad absurdum.',
      'Dialetheism proves Sarvāstivāda eternalism is true simultaneously with emptiness.',
      'Nāgārjuna taught only two truth values, True and Neither, rejecting False altogether.',
      'Madhyamaka runs into an unavoidable inclosure/limit paradox: ultimate truth is said to be "beyond all essences/concepts," yet stating that ultimate truth has the nature of lacking an essence gives it an essence—yielding a true contradiction handled by paraconsistent logic.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Garfield and Priest apply Priest’s "Inclosure Schema" to Madhyamaka: asserting that all phenomena lack ultimate svabhāva while identifying ultimate reality with emptiness itself places emptiness both inside and outside the domain of intrinsic characterization—generating a dialetheia (both true and false) at the limits of thought.',
    teachingTakeaway:
      'Even critics who reject dialetheism (like Siderits and Westerhoff) recognize how sharply Garfield & Priest expose the tension around expressing ultimate truth.',
    distractorAnalysis: {
      0: {
        trapName: 'Incompetence Caricature',
        whyTempting: 'Assumes dialetheists think Nāgārjuna didn’t know standard logic.',
        refutation: 'Garfield & Priest explicitly recognize Nāgārjuna’s mastery of reductio, arguing non-classical logic captures the limit-phenomenon specifically.',
      },
1: {
        trapName: 'Essentialist Abuse of Dialetheism',
        whyTempting: 'Assumes paraconsistent logic allows any arbitrary claim (explosion).',
        refutation: 'The entire point of paraconsistent logic is rejecting explosion (ex contradictione quodlibet), so Sarvāstivāda remains rejected.',
      },
      2: {
        trapName: 'Four-Valued Logic Distortion',
        whyTempting: 'FDE/LP have 3 or 4 values.',
        refutation: 'Priest’s LP/FDE includes True, False, Both (dialetheia), and (in FDE) Neither—never omitting False.',
      },
    },
  },
  {
    id: 'madh-q072',
    number: 72,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Textual Counter-Evidence Against Dialetheism in MMK',
    sourceAnchor: 'MMK 7.30, 8.7; Westerhoff (2009); Siderits (2007)',
    stem: 'Which direct textual evidence in MMK do anti-dialetheist scholars (such as Mark Siderits and Jan Westerhoff) cite to argue Nāgārjuna upheld the Law of Non-Contradiction?',
    options: [
      'MMK 8.7 ("Existence and non-existence are mutually contradictory like light and darkness—how can they occur in one locus?") and Nāgārjuna’s pervasive use of contradiction as decisive refutation.',
      'MMK 18.8 read literally as a celebration of contradictions.',
      'Vigrahavyāvartanī 29 taken as rejecting all truth.',
      'Bhāviveka’s Tarkajvālā Ch. 5.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MMK 8.7 (and 7.30, 25.14), Nāgārjuna explicitly declares that existence and non-existence cannot coexist in one place any more than light and darkness—using logical contradiction throughout MMK as an infallible mark of falsehood, not truth.',
    teachingTakeaway:
      'MMK 8.7 and 25.14 are the strongest primary-source anchors for classical non-contradiction in Nāgārjuna.',
    distractorAnalysis: {
      1: {
        trapName: 'Evidence Inversion',
        whyTempting: 'MMK 18.8 is cited by *pro*-dialetheists or non-classical readers, not anti-dialetheists!',
        refutation: 'Anti-dialetheists read 18.8 via Candrakīrti’s pedagogical tiers, and cite 8.7 / 7.30 to prove non-contradiction.',
      },
      2: {
        trapName: 'Skeptical Misalignment',
        whyTempting: 'VV 29 disclaims pratijñā.',
        refutation: 'Disclaiming pratijñā is not a proof of the Law of Non-Contradiction.',
      },
      3: {
        trapName: 'Wrong Author & Topic',
        whyTempting: 'Tarkajvālā 5 critiques Yogācāra.',
        refutation: 'Not Nāgārjuna’s own MMK verse on non-contradiction.',
      },
    },
  },
  {
    id: 'madh-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Atom Critique in Catuḥśataka',
    sourceAnchor: 'Āryadeva, Catuḥśataka Ch. 9 (esp. 9.12–16)',
    stem: 'How does Āryadeva dismantle Vaiśeṣika eternal partless atoms (paramāṇu) in Catuḥśataka Chapter 9?',
    options: [
      'By claiming atoms exist only inside ālayavijñāna.',
      'By accepting eternal atoms conventionally while assigning them karma.',
      'By arguing that if an atom joins with another atom to form gross matter, it must have directional sides (front/back/top/bottom) and therefore parts—refuting its alleged indivisibility and eternity.',
      'By relying solely on Prajñāpāramitā sūtra quotes without logical argument.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Catuḥśataka 9.12–16, Āryadeva presses the mereological spatial-contact dilemma later echoed by Vasubandhu’s Viṃśatikā: a partless atom either has distinct spatial faces to combine with neighboring atoms (meaning it has parts and is non-eternal) or fuses completely into one dimensionless point.',
    teachingTakeaway:
      'Āryadeva pioneered the anti-atomist spatial-face critique within Madhyamaka long before Vasubandhu’s Viṃśatikā.',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Projection',
        whyTempting: 'Vasubandhu uses a similar atom critique to argue for vijñaptimātra.',
        refutation: 'Āryadeva uses it for universal emptiness, never ālayavijñāna.',
      },
1: {
        trapName: 'Sautrāntika/Vaiśeṣika Compromise',
        whyTempting: 'Tests whether Madhyamaka keeps atoms.',
        refutation: 'Madhyamaka rejects eternal partless atoms both ultimately and as metaphysical posits.',
      },
      3: {
        trapName: 'Anti-Reason Stereotype',
        whyTempting: 'Forgets Āryadeva’s dialectical rigor.',
        refutation: 'Catuḥśataka 9–16 is packed with tight analytical arguments.',
      },
    },
  },
  {
    id: 'madh-q074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Graduated Path Formula (CŚ 8.15–16)',
    sourceAnchor: 'Āryadeva, Catuḥśataka 8.15–16',
    stem: 'Which graduated three-stage sequence of spiritual abandonment does Āryadeva famously prescribe in Catuḥśataka 8.15?',
    options: [
      'First abandon logic, next abandon morality, then embrace nihilism.',
      'First realize emptiness of emptiness, then cultivate generosity.',
      'First worship Īśvara, next study Vaiśeṣika, finally take monastic vows.',
      'First ward off unwholesome demerit (apuṇya), in the middle ward off clinging to self (ātman), and finally ward off all metaphysical views (sarva-dṛṣṭi).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Catuḥśataka 8.15 states: "First prevent non-merit; in the middle prevent self; afterward prevent all views—he who knows this is wise." It encapsulates the graduated ethics → non-self → universal emptiness progression.',
    teachingTakeaway:
      'CŚ 8.15 mirrors Ratnāvalī’s ethics-before-emptiness pedagogy in a single unforgettable triplet.',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Inversion',
        whyTempting: 'Reverses stage one.',
        refutation: 'Demerit/unethical action is abandoned *first*, never morality.',
      },
1: {
        trapName: 'Order Inversion',
        whyTempting: 'Includes authentic concepts in reverse pedagogical order.',
        refutation: 'Generosity/merit comes first; abandoning all views comes last.',
      },
      2: {
        trapName: 'Brahmanical Curriculum',
        whyTempting: 'Foreign to Āryadeva.',
        refutation: 'Āryadeva refutes Īśvara and Vaiśeṣika.',
      },
    },
  },
  {
    id: 'madh-q075',
    number: 75,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Positive Syllogism Form',
    sourceAnchor: 'Bhāviveka, Prajñāpradīpa Ch. 1; Candrakīrti, Prasannapadā Ch. 1',
    stem: 'How does Bhāviveka formally construct his autonomous Dignāgan syllogism on MMK 1.1 to refute Sāṃkhya self-production?',
    options: [
      '"Ultimately (paramārthataḥ), internal sense-bases do not arise from themselves, because they exist (sattvāt), like consciousness (caitanyavat)."',
      '"Internal sense-bases arise from themselves, because they are eternal, like space."',
      '"Conventionally, pots do not exist, because they are empty, like a sky-flower."',
      '"Ultimately, emptiness possesses svabhāva, because it is unconditioned, like nirvāṇa."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bhāviveka’s textbook autonomous syllogism in Prajñāpradīpa Ch. 1 (quoted verbatim in Prasannapadā Ch. 1) runs: Thesis: "Ultimately, internal sense-bases (ādhyātmikāny āyatanāni) do not arise from themselves"; Reason: "because they exist (vidyamānatvāt / sattvāt)"; Example: "like consciousness (caitanyavat)."',
    teachingTakeaway:
      'Knowing Bhāviveka’s exact syllogism makes Candrakīrti’s āśrayāsiddha counterattack immediately transparent.',
    distractorAnalysis: {
1: {
        trapName: 'Thesis Reversal',
        whyTempting: 'Uses similar terms.',
        refutation: 'Bhāviveka proves things do *not* arise from themselves.',
      },
      2: {
        trapName: 'Conventional Denial Error',
        whyTempting: 'Sounds Madhyamaka to beginners.',
        refutation: 'Bhāviveka denies arising *ultimately* (paramārthataḥ), never conventionally.',
      },
      3: {
        trapName: 'Essentialist Emptiness Error',
        whyTempting: 'Turns emptiness into an unconditioned substance.',
        refutation: 'Bhāviveka rejects ultimate svabhāva completely.',
      },
    },
  },
  {
    id: 'madh-q076',
    number: 76,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Candrakīrti on Prasaṅga-Viparyaya (Reversal)',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'How does Candrakīrti defend Buddhapālita against Bhāviveka’s charge that bare prasaṅgas invite "reversal" (prasaṅga-viparyaya, flipping "not from self" into "therefore from other")?',
    options: [
      'Candrakīrti concedes Buddhapālita’s commentary was logically defective and rewrites it into Dignāgan syllogisms.',
      'Candrakīrti replies that reversal threatens only someone who holds an intrinsic positive counter-thesis—whereas a Mādhyamika uses prasaṅga purely to demolish the opponent’s view, and any forced reversal falls back on the opponent’s own essentialist premises.',
      'Candrakīrti argues that prasaṅga-viparyaya proves Sāṃkhya is actually right.',
      'Candrakīrti accepts "arising from other" as the ultimate truth of MMK 1.1.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Prasannapadā Ch. 1, Candrakīrti points out that Bhāviveka misconstrues prasaṅga as a disguised svatantra argument: Buddhapālita is not trying to establish an independent counter-proposition, so "reversing" the reductio produces nothing the Mādhyamika holds, while the opponent already cannot affirm the absurd consequences.',
    teachingTakeaway:
      'A prasaṅga is an internal mirror held up to the opponent—you cannot "reverse" a mirror onto someone who holds no essentialist thesis.',
    distractorAnalysis: {
      0: {
        trapName: 'Capitulation Error',
        whyTempting: 'Assumes Candrakīrti agreed with Bhāviveka’s diagnosis.',
        refutation: 'Candrakīrti mounts a fierce defense of Buddhapālita across pages of Prasannapadā Ch. 1.',
      },
      2: {
        trapName: 'Opponent Victory Error',
        whyTempting: 'Obviously false.',
        refutation: 'Candrakīrti refutes Sāṃkhya completely.',
      },
      3: {
        trapName: 'Paryudāsa Trap',
        whyTempting: 'The exact consequence Bhāviveka warns of.',
        refutation: 'Candrakīrti rejects "arising from other" just as firmly via prasajya.',
      },
    },
  },
  {
    id: 'madh-q077',
    number: 77,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Critique of Yogācāra in Tarkajvālā 5',
    sourceAnchor: 'Bhāviveka, Madhyamakahṛdayakārikā & Tarkajvālā Ch. 5',
    stem: 'In Chapter 5 (Yogācāratattvaviniścayāvatāra) of Madhyamakahṛdayakārikā and Tarkajvālā, what sharp critique does Bhāviveka level against the Yogācāra Three-Natures (trisvabhāva) doctrine?',
    options: [
      'He accuses Yogācāra of denying the Buddha’s historical existence.',
      'He praises pariniṣpanna as an eternal Brahman.',
      'He faults Yogācāra for not embracing Vaiśeṣika permanent atoms.',
      'He argues that denying all external objects while affirming non-dual dependent consciousness (paratantra) as intrinsically existent contradicts Madhyamaka universal emptiness and misreads Mahāyāna sūtras.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Tarkajvālā Ch. 5 executes one of the earliest systematic Madhyamaka critiques of Yogācāra: Bhāviveka defends conventional external objects and charges Yogācāra with reifying paratantra-svabhāva and distorting Prajñāpāramitā emptiness.',
    teachingTakeaway:
      'The Madhyamaka critique of Yogācāra paratantra-realism begins rigorously with Bhāviveka in Tarkajvālā 5 before Candrakīrti.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Fabrication',
        whyTempting: 'Tests knowledge of Tarkajvālā Ch. 5.',
        refutation: 'Yogācāra affirms Śākyamuni; the clash is ontological and hermeneutical.',
      },
1: {
        trapName: 'Vedānta Merge',
        whyTempting: 'None.',
        refutation: 'Bhāviveka critiques Vedānta separately in Tarkajvālā Ch. 8.',
      },
      2: {
        trapName: 'Atomist Misattribution',
        whyTempting: 'Bhāviveka accepts conventional external objects.',
        refutation: 'He adopts Sautrāntika-style conventional aggregates, never Vaiśeṣika eternal atoms.',
      },
    },
  },
  {
    id: 'madh-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Etymology of Prasannapadā',
    sourceAnchor: 'Candrakīrti, Prasannapadā (Introduction & Ch. 1)',
    stem: 'Why is Candrakīrti’s commentary on the Mūlamadhyamakakārikā titled Prasannapadā ("Clear Words")?',
    options: [
      'Because Candrakīrti aims to make Nāgārjuna’s verses lucid and free of the logical tangles and Dignāgan technical distortions he attributes to Bhāviveka’s Prajñāpradīpa.',
      'Because it abandons all Sanskrit technical terminology in favor of folk songs.',
      'Because it was composed as an introductory primer for children.',
      'Because it translates MMK out of Tibetan back into Sanskrit.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his opening verses, Candrakīrti explains that he writes Prasannapadā ("Clear-Worded") to illuminate Nāgārjuna’s treatise cleanly—free from the convoluted Dignāgan syllogistic apparatus Bhāviveka imposed in Prajñāpradīpa.',
    teachingTakeaway:
      'Prasannapadā is the sole complete Sanskrit commentary on MMK surviving today—making it philologically priceless.',
    distractorAnalysis: {
1: {
        trapName: 'Anti-Technical Myth',
        whyTempting: '"Clear Words" sounds simple.',
        refutation: 'Prasannapadā is a tour de force of Sanskrit grammatical, Nyāya, and Abhidharma erudition.',
      },
      2: {
        trapName: 'Primer Misconception',
        whyTempting: 'Same "simple title" trap.',
        refutation: 'Prasannapadā Ch. 1 is among the most demanding philosophical texts in Indian history.',
      },
      3: {
        trapName: 'Linguistic Inversion',
        whyTempting: 'Other Madhyamaka texts survive only in Tibetan.',
        refutation: 'Candrakīrti wrote Prasannapadā directly in 7th-century Indian Sanskrit.',
      },
    },
  },
  {
    id: 'madh-q079',
    number: 79,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Critique of Dignāga’s Svalakṣaṇa/Sāmānyalakṣaṇa Split',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'What objection does Candrakīrti raise in Prasannapadā Ch. 1 against Dignāga’s strict dichotomy between perceptual particulars (svalakṣaṇa) and conceptual universals (sāmānyalakṣaṇa)?',
    options: [
      'He argues svalakṣaṇas are eternal Platonic Ideas.',
      'He points out that Dignāga’s definition treats svalakṣaṇa as an unconceptualizable intrinsic real, distorting ordinary usage (where people say "a pot is directly perceived") and smuggling svabhāva back into epistemology.',
      'He accepts svalakṣaṇas as ultimate truth while rejecting sāmānyalakṣaṇas.',
      'He argues perception grasps only universals while inference grasps particulars.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Candrakīrti targets Dignāga’s etymology of pratyakṣa (insisting pratyakṣa in ordinary Sanskrit covers composite conventional objects like pots, not just ineffable momentary svalakṣaṇas) and exposes svalakṣaṇa as an essentialist relic incompatible with emptiness.',
    teachingTakeaway:
      'Candrakīrti defends ordinary language ("I perceive this pot") against Dignāga’s revisionist nominalist epistemology.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Flip',
        whyTempting: 'Confuses particulars and universals.',
        refutation: 'Dignāga’s svalakṣaṇa is a momentary bare particular, not a Platonic Form.',
      },
      2: {
        trapName: 'Dignāga Capitulation',
        whyTempting: 'That is literally Dignāga’s own view (plus Sautrāntika)!',
        refutation: 'Candrakīrti explicitly refutes Dignāga’s view in Prasannapadā Ch. 1.',
      },
      3: {
        trapName: 'Epistemic Inversion',
        whyTempting: 'Reverses Dignāga’s two objects.',
        refutation: 'Neither Dignāga nor Candrakīrti holds that perception grasps universals while inference grasps bare particulars.',
      },
    },
  },
  {
    id: 'madh-q080',
    number: 80,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Why Candrakīrti Rejects Shape (7th) for the Self',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.150–165',
    stem: 'In the Sevenfold Chariot Analysis (Madhyamakāvatāra 6.150–157), why does Candrakīrti say item #7 (spatial shape/arrangement, saṃsthāna) fails especially decisively when applied to the personal self?',
    options: [
      'Because a physical chariot has no spatial shape either.',
      'Because shape is an eternal unconditioned dharma in Theravāda.',
      'Because shape belongs solely to physical form (rūpa), whereas a person comprises four formless mental aggregates (feeling, perception, volitions, consciousness) that possess no physical shape—and even a chariot’s shape vanishes when disassembled.',
      'Because shape proves the self is identical to the brain.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Candrakīrti refutes shape (#7) on two fronts: for a chariot, shape is merely a property of physical parts already present (and fails to explain why parts arranged differently aren’t a chariot); for a person, four of the five skandhas are non-physical (arūpin) and possess zero spatial shape.',
    teachingTakeaway:
      'Item #7 (saṃsthāna) closes the door to "functional pattern/gestalt realism" for both physical artifacts and persons.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventional Denial Error',
        whyTempting: 'Sounds Madhyamaka.',
        refutation: 'Conventionally, physical bodies/chariots have shape; Candrakīrti’s point is that *the self* cannot be identified with physical shape.',
      },
1: {
        trapName: 'Abhidharma Confusion',
        whyTempting: 'Vaibhāṣika lists saṃsthāna-rūpa under form, not unconditioned dharmas.',
        refutation: 'Shape is conditioned rūpa, never unconditioned.',
      },
      3: {
        trapName: 'Neuro-Reductionist Interpolation',
        whyTempting: 'Modern mind-brain talk.',
        refutation: 'Anachronistic and false to MA 6.',
      },
    },
  },
  {
    id: 'madh-q081',
    number: 81,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Hermeneutics of Cittamātra Sūtras (MA 6.84–97)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.84–97',
    stem: 'How does Candrakīrti reinterpret the Daśabhūmika and Laṅkāvatāra Sūtra declarations that "the triple world is mind-only (cittamātra)" without accepting Yogācāra idealism?',
    options: [
      'He classifies those passages as provisional/interpretable (neyārtha) teachings designed to refute a non-Buddhist creator-agent (Īśvara/Ātman) by highlighting mind’s karmic primacy—not to assert mind exists intrinsically without external objects.',
      'He rejects the Daśabhūmika and Laṅkāvatāra Sūtras as non-authentic forgeries.',
      'He admits ālayavijñāna is ultimate truth in the Laṅkāvatāra.',
      'He argues "mind-only" actually means "matter-only."',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MA 6.84–97, Candrakīrti cites the Laṅkāvatāra’s own simile of a skilled physician tailoring medicine to patients and argues "cittamātra" negates an eternal creator/self while teaching karmic responsibility—it is neyārtha, subordinated to Prajñāpāramitā nītārtha emptiness.',
    teachingTakeaway:
      'MA 6.84–97 is the gold standard of Prāsaṅgika sūtra-hermeneutics (nītārtha vs. neyārtha).',
    distractorAnalysis: {
1: {
        trapName: 'Canon-Rejection Myth',
        whyTempting: 'Some schools reject rival sūtras.',
        refutation: 'Madhyamakāvatāra is literally structured on the Daśabhūmika Sūtra!',
      },
      2: {
        trapName: 'Yogācāra Capitulation',
        whyTempting: 'Laṅkāvatāra discusses ālayavijñāna heavily.',
        refutation: 'Candrakīrti explicitly reads those ālayavijñāna passages as skillful neyārtha pedagogy.',
      },
      3: {
        trapName: 'Materialist Flip',
        whyTempting: 'Obviously wrong.',
        refutation: 'Madhyamaka rejects physicalism as firmly as idealism.',
      },
    },
  },
  {
    id: 'madh-q082',
    number: 82,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Hand and Foot Analogy in BCA 8.99',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.99',
    stem: 'In Bodhicaryāvatāra 8.99, why does Śāntideva invoke the example of a hand removing pain from a foot?',
    options: [
      'To prove the physical body is an eternal spiritual temple.',
      'To show that different parts do not refuse to help one another merely because pain in the foot is not directly felt inside the hand—demolishing the egoist’s claim that I need only relieve pain I personally feel.',
      'To teach yogic posture for seated meditation.',
      'To defend the Vedic Puruṣasūkta hierarchy of head, arms, thighs, and feet.',
    ],
    correctIndex: 1,
    correctExplanation:
      'When an egoist objects "My neighbor’s pain doesn’t hurt me, so why should I relieve it?", BCA 8.99 replies that your hand does not feel the foot’s pain either, yet rushes to relieve it—showing care follows the bare fact of suffering, not localized sensation.',
    teachingTakeaway:
      'The hand-and-foot analogy breaks the link between "feeling a pain directly" and "having reason to stop it."',
    distractorAnalysis: {
      0: {
        trapName: 'Body-Valorization Misreading',
        whyTempting: 'BCA Ch. 5–8 emphasizes caring for the body.',
        refutation: 'BCA 8–9 consistently treats the body as impermanent and empty, useful solely as an instrument of awakening.',
      },
      2: {
        trapName: 'Posture Distractor',
        whyTempting: 'Ch. 8 is titled Dhyāna (Meditative Concentration).',
        refutation: 'BCA 8.99 is an ethical-dialectical argument, not posture instruction.',
      },
      3: {
        trapName: 'Vedic Caste Inversion',
        whyTempting: 'Puruṣasūkta uses body parts for caste hierarchy.',
        refutation: 'Śāntideva uses hand/foot for *egalitarian* solidarity, the exact opposite of caste hierarchy.',
      },
    },
  },
  {
    id: 'madh-q083',
    number: 83,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Role-Reversal Meditations in BCA 8.140–154',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.140–154',
    stem: 'In the second half of Bodhicaryāvatāra Chapter 8 (vv. 140–154), how does Śāntideva use the psychological emotions of envy, rivalry, and pride during parātma-parivartana meditation?',
    options: [
      'He encourages monks to defeat rivals in royal debate for fame.',
      'He declares envy and pride are permanent innate svabhāvas of the mind.',
      'He instructs the meditator to step imaginatively into the shoes of an inferior, equal, and superior person, viewing one’s own habitual ego from outside to expose and dissolve self-cherishing’s pettiness.',
      'He advises suppressing all reflection on interpersonal comparisons.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In a remarkable psychological exercise (8.140–154), Śāntideva invites the practitioner to look back at "oneself" from the vantage of an inferior, equal, or superior person—redirecting competitive/proud energy to dismantle ego-partiality from within.',
    teachingTakeaway:
      'Śāntideva uses vivid first-person perspective-shifting as cognitive therapy against ātmasneha.',
    distractorAnalysis: {
      0: {
        trapName: 'Debate-Trophy Error',
        whyTempting: 'Indian monastic history involved debates.',
        refutation: 'BCA 8 relentlessly condemns craving fame and defeating others for ego.',
      },
1: {
        trapName: 'Kleśa Essentialism',
        whyTempting: 'Envy and pride are discussed at length.',
        refutation: 'They are treated as adventitious habits to be uprooted, never permanent svabhāvas.',
      },
      3: {
        trapName: 'Blank-Mind Quietism',
        whyTempting: 'Assumes meditation forbids active comparison.',
        refutation: 'BCA 8.140–154 uses active analytical imagination skillfully.',
      },
    },
  },
  {
    id: 'madh-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Yogācāra Illusion-Mind Asymmetry (BCA 9.11–16)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.11–16',
    stem: 'When the Yogācāra interlocutor in BCA 9.11–16 argues that "illusions must be seen by a real, non-illusory mind (citta) itself," how does Śāntideva counter?',
    options: [
      'He concedes that mind is ultimate while objects are illusory.',
      'He claims illusions do not appear even conventionally.',
      'He replies that only physical atoms can see illusions.',
      'He asks: "If mind itself is the illusion, what is seen by what?"—arguing that a mind arising dependent on illusory conditions has the exact same illusory/empty status as its object.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In BCA 9.11–16, Śāntideva dismantles Yogācāra’s refuge in pure consciousness: if mind is supposedly the creator/substratum of illusory appearances, either mind is separate from illusion (making relation impossible) or subject and object share identical empty, illusion-like dependence.',
    teachingTakeaway:
      'BCA 9.11–16 mirrors Candrakīrti’s parity argument: you cannot keep a non-empty dreamer inside an empty dream.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent’s Premise Trap',
        whyTempting: 'BCA 9.11 opens with the Yogācārin’s voice!',
        refutation: 'Readers must separate pūrvapakṣa (9.11) from Śāntideva’s reply (9.12–16).',
      },
1: {
        trapName: 'Conventional Denial',
        whyTempting: 'Confuses empty with non-appearing.',
        refutation: 'BCA 9.2–5 explicitly preserves conventional appearances.',
      },
      2: {
        trapName: 'Physicalist Flip',
        whyTempting: 'None.',
        refutation: 'Śāntideva refutes physical atomism right alongside idealism.',
      },
    },
  },
  {
    id: 'madh-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.32–34 Emptiness-Habit Cessation',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.32–34',
    stem: 'What culmination of meditative wisdom does Śāntideva articulate in the famous sequence Bodhicaryāvatāra 9.32–34?',
    options: [
      'Having negated real entities, the mind settles eternally onto a real entity called "Non-Existence" (abhāva).',
      'Once the entity sought is unfound, its correlative "non-existence" lacks any basis either; when neither existence nor non-existence stands before the intellect, conceptual activity ceases and peace ensues.',
      'The meditator attains permanent omniscient awareness via svasaṃvedana.',
      'The meditator converts to Sāṃkhya kaivalya isolation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'BCA 9.33–34 states: without an existent entity (bhāva) as anchor, non-existence (abhāva) cannot stand before the mind either; when neither existent nor non-existent remains before intellect (buddhi), there being no other alternative, grasping without object comes to peace (praśāmyati).',
    teachingTakeaway:
      'BCA 9.33–34 is the meditative/experiential counterpart to MMK 13.8 and 25.24 (prapañcopaśama).',
    distractorAnalysis: {
      0: {
        trapName: 'Abhāva Reification Trap',
        whyTempting: 'BCA 9.32 mentions meditating on non-existence/emptiness as an antidote first.',
        refutation: '9.33–34 explicitly transcends *even* non-existence (abhāva) once bhāva dissolves.',
      },
      2: {
        trapName: 'Svasaṃvedana Relapse',
        whyTempting: 'Already refuted in 9.17–26.',
        refutation: 'Śāntideva never rehabilitates svasaṃvedana at 9.34.',
      },
      3: {
        trapName: 'Sāṃkhya Kaivalya Confusion',
        whyTempting: 'Peaceful isolation sounds similar.',
        refutation: 'BCA 9.35–36 immediately connects peace to effortless wish-fulfilling bodhisattva compassion for beings!',
      },
    },
  },
  {
    id: 'madh-q086',
    number: 86,
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 12 Suffering & Agency',
    sourceAnchor: 'Nāgārjuna, MMK 12.1–10 (Duḥkhaparīkṣā)',
    stem: 'In MMK Chapter 12 ("Examination of Suffering"), how does Nāgārjuna apply the fourfold schema to duḥkha?',
    options: [
      'He teaches that suffering is created solely by an external creator-god.',
      'He asserts that enlightened beings experience physical suffering more intensely due to svabhāva.',
      'He shows that suffering is not made by oneself, not made by another, not made by both, and not arisen without cause—since any such maker presupposes an unfindable intrinsic agent.',
      'He denies the First Noble Truth conventionally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Echoing the Acela Kassapa Sutta (SN 12.17), MMK 12.1–10 refutes intrinsic self-made, other-made, jointly-made, and causeless suffering—leaving duḥkha as dependently arisen (pratītyasamutpanna) and therefore extinguishable.',
    teachingTakeaway:
      'MMK 12 translates SN 12.17’s early Buddhist middle-way formula on suffering into strict Madhyamaka dialectic.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Cause Error',
        whyTempting: 'External maker is one of the 4 rejected views.',
        refutation: 'MMK 12.9 explicitly rejects other-made suffering.',
      },
1: {
        trapName: 'Invented Doctrine',
        whyTempting: 'Sounds sacrificial.',
        refutation: 'Foreign to MMK 12.',
      },
      3: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Denying intrinsic making of duḥkha ≠ denying duḥkha conventionally.',
        refutation: 'MMK 24 explicitly affirms the Four Noble Truths conventionally.',
      },
    },
  },
  {
    id: 'madh-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 24.20–36 Impact of Svabhāva on the Four Noble Truths',
    sourceAnchor: 'Nāgārjuna, MMK 24.20–36',
    stem: 'According to MMK 24.20–24, what happens to the Four Noble Truths if everything actually possessed intrinsic essence (aśūnya / svabhāva)?',
    options: [
      'They become doubly secure and easy to practice.',
      'The Saṅgha would gain permanent political sovereignty.',
      'Only the Third Noble Truth (Nirodha) would survive.',
      'Suffering would never arise from conditions; if unconditioned/intrinsic, it could never cease; the Eightfold Path could never be cultivated, nor could realization ever transform ignorance.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In a devastating reversal (MMK 24.20–36), Nāgārjuna proves that if dharmas were non-empty (possessed fixed svabhāva), nothing could arise or cease—so suffering could not be extinguished, kleśas could not be abandoned, and the Path could not produce awakening.',
    teachingTakeaway:
      'If afflictions had svabhāva, enlightenment would be metaphysically impossible.',
    distractorAnalysis: {
      0: {
        trapName: 'Opponent’s Intuition Trap',
        whyTempting: 'The Abhidharmika assumed svabhāva makes the Four Truths solid.',
        refutation: 'Nāgārjuna proves the exact opposite: svabhāva petrifies bondage forever.',
      },
1: {
        trapName: 'Political Distractor',
        whyTempting: 'None.',
        refutation: 'MMK 24.20–36 is strictly soteriological/ontological.',
      },
      2: {
        trapName: 'Selective Survival Error',
        whyTempting: 'Nirvāṇa is unconditioned.',
        refutation: 'MMK 24.22–24 explicitly shows nirodha and mārga collapse too if svabhāva holds.',
      },
    },
  },
  {
    id: 'madh-q088',
    number: 88,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 27 Critique of Speculative Views on Past & Future Self',
    sourceAnchor: 'Nāgārjuna, MMK 27.1–30 (Dṛṣṭiparīkṣā)',
    stem: 'What classical set of early Buddhist questions does the final chapter of MMK (Chapter 27, Dṛṣṭiparīkṣā) systematically dissolve via emptiness?',
    options: [
      'The speculative views (avyākata / Brahmajāla-style questions) on whether the self existed or did not exist in the past/future, and whether the world is eternal, non-eternal, finite, or infinite.',
      'The 24 Paṭṭhāna conditions of the Theravāda Abhidhamma.',
      'The 108 mantra syllables of Guhyasamāja Tantra.',
      'The monastic boundary rules of the Vinaya.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 27 closes the treatise by taking up the Buddha’s unanswered questions (avyākṛtavastūni)—past/future existence of the self, eternity/finitude of the cosmos—showing all four corners of each question dissolve once aggregates and self are seen as empty.',
    teachingTakeaway:
      'MMK ends by tying Mahāyāna śūnyatā directly back to the Buddha’s silent rejection of the speculative avyākata views in the Nikāyas.',
    distractorAnalysis: {
1: {
        trapName: 'Abhidhamma Text Mix-Up',
        whyTempting: 'Paṭṭhāna is Theravāda causal relations.',
        refutation: 'MMK 1 addresses four pratyayas, and MMK 27 addresses speculative dṛṣṭis.',
      },
      2: {
        trapName: 'Tantric Anachronism',
        whyTempting: 'Later Vajrayāna.',
        refutation: 'Absent in MMK 27.',
      },
      3: {
        trapName: 'Vinaya Diversion',
        whyTempting: 'None.',
        refutation: 'MMK 27 is purely philosophical.',
      },
    },
  },
  {
    id: 'madh-q089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 5–6 Six-Pramāṇa / Four-Pramāṇa Opponent',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 5–6, 30–31',
    stem: 'In Vigrahavyāvartanī 5–6, why does the realist opponent invoke the four epistemic warrants (pratyakṣa, anumāna, āgama, upamāna)?',
    options: [
      'To reject verbal testimony altogether.',
      'To convert Nāgārjuna to Sautrāntika representationalism.',
      'To prove that Nāgārjuna’s own negation lacks a valid pramāṇa and to assert that real entities are directly apprehended by perception before being negated.',
      'To demonstrate that emptiness is directly perceived by the eye.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In VV 5–6, the opponent asks: if all things lack svabhāva, what pramāṇa apprehends them so you can negate them? If perception apprehends real things, their svabhāva is established; if no pramāṇa apprehends them, you cannot negate what you haven’t apprehended.',
    teachingTakeaway:
      'This exact challenge triggers Nāgārjuna’s devastating counter-assault on pramāṇas in VV 30–51.',
    distractorAnalysis: {
0: {
        trapName: 'Testimony Rejection Error',
        whyTempting: 'Vaiśeṣika subsumes testimony under inference.',
        refutation: 'The VV 5–6 opponent explicitly includes āgama among the four pramāṇas.',
      },
      1: {
        trapName: 'School Misidentification',
        whyTempting: 'Sautrāntika uses perception and inference.',
        refutation: 'The four-pramāṇa framework (including upamāna and āgama) points to Nyāya interlocutors.',
      },
      3: {
        trapName: 'Direct-Perception-of-Emptiness Misplacement',
        whyTempting: 'Buddhist yogic direct perception realizes emptiness.',
        refutation: 'In VV 5–6, the *opponent* uses ordinary perception to attack emptiness.',
      },
    },
  },
  {
    id: 'madh-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Vaidalyaprakaraṇa Argument on Hetu & Sādhya',
    sourceAnchor: 'Nāgārjuna, Vaidalyaprakaraṇa (sections on avayava / hetu)',
    stem: 'How does Nāgārjuna’s Vaidalyaprakaraṇa critique the Nyāya inferential reason (hetu) and probandum (sādhya)?',
    options: [
      'By claiming inference is valid only when mediated by Vedic mantras.',
      'By asserting that smoke proves fire intrinsically through eternal substance.',
      'By adopting Dignāga’s trairūpya verbatim.',
      'By showing that a "reason" (hetu) cannot exist prior to what it proves (since nothing is a "reason" without a probandum), nor after what is already proven (redundant), nor simultaneously without mutual dependence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Applying tri-temporal mutual dependence, Vaidalyaprakaraṇa argues that hetu and sādhya are reciprocally constituted: if the probandum already exists, the reason is pointless; if it does not exist, of what is it a reason? Thus Nyāya’s logical members lack svabhāva.',
    teachingTakeaway:
      'Vaidalya treats Nyāya’s logical apparatus with the exact relational scalpel MMK applies to fire and fuel.',
    distractorAnalysis: {
      0: {
        trapName: 'Vedic Interpolation',
        whyTempting: 'Foreign to Nāgārjuna.',
        refutation: 'Nāgārjuna rejects Vedic authority.',
      },
1: {
        trapName: 'Essentialist Smoke Error',
        whyTempting: 'Smoke-fire is a standard Indian example.',
        refutation: 'Nāgārjuna denies intrinsic essence to smoke-fire relations.',
      },
      2: {
        trapName: '300-Year Anachronism',
        whyTempting: 'Bhāviveka later adopted trairūpya.',
        refutation: 'Nāgārjuna predated Dignāga by centuries.',
      },
    },
  },
  {
    id: 'madh-q091',
    number: 91,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Status of Nirvāṇa in the Two Truths',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 24–25; MMK 25.19',
    stem: 'Within Madhyamaka’s Two Truths, how is nirvāṇa classified—and why does this surprise Abhidharma realists?',
    options: [
      'Ultimate truth is nirvāṇa’s empty nature (the cessation of clinging and reification), while even "nirvāṇa" as a conceptual soteriological goal/designation depends on saṃsāra and is itself empty of svabhāva.',
      'Nirvāṇa is an eternal unconditioned bhāva-entity possessing svabhāva.',
      'Nirvāṇa is mithyāsaṃvṛti (a mere optical illusion).',
      'Nirvāṇa exists exclusively in saṃvṛti while saṃsāra exists in paramārtha.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Vaibhāṣika realism (which reifies pratisaṅkhyānirodha as an unconditioned substance) or Sautrāntika (which defines it as sheer absence), MMK 25 shows nirvāṇa is neither a bhāva nor an abhāva; its reality is emptiness/prapañcopaśama, and as a conceptual object of attainment it too is empty.',
    teachingTakeaway:
      'Madhyamaka refuses to make nirvāṇa an exception to universal śūnyatā.',
    distractorAnalysis: {
1: {
        trapName: 'Vaibhāṣika Reification Trap',
        whyTempting: 'Sarvāstivāda treats nirvāṇa as an unconditioned real dravya.',
        refutation: 'MMK 25.4–6 explicitly refutes nirvāṇa as a real bhāva.',
      },
      2: {
        trapName: 'Mithyāsaṃvṛti Confusion',
        whyTempting: 'Assumes anything empty is a false hallucination.',
        refutation: 'Mithyāsaṃvṛti denotes damaged-organ error like mirages, never awakening.',
      },
      3: {
        trapName: 'Polar Inversion',
        whyTempting: 'Swaps the two terms.',
        refutation: 'Obviously inverted.',
      },
    },
  },
  {
    id: 'madh-q092',
    number: 92,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī Critique of Ātman and Caste Pride',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 1.28–42 & Ch. 2',
    stem: 'In Ratnāvalī Chapters 1–2, how does Nāgārjuna link the refutation of an intrinsic "I" (ahaṃkāra) directly to royal humility and ethical universality?',
    options: [
      'He advises the king to enforce strict varṇa-purity laws to protect royal merit.',
      'He shows that the aggregates (earth, water, fire, wind, space, consciousness) are not the "I," so clinging to "I" and "mine" is the sole root of arrogance, greed, and conflict—freeing the king to care for all beings impartially.',
      'He argues royal wealth has permanent svabhāva gifted by Brahma.',
      'He tells the king to abdicate immediately before practicing generosity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ratnāvalī 1.28–42 and 1.99–100 deconstruct the person into six elements lacking any intrinsic ego, diagnosing ahaṃkāra/mamakāra as the driver of grasping and urging the monarch to practice impartiality toward all subjects.',
    teachingTakeaway:
      'Six-element ego-dissolution in Ratnāvalī 1 directly powers the compassionate policies of Ratnāvalī 4.',
    distractorAnalysis: {
      0: {
        trapName: 'Dharmaśāstra Interpolation',
        whyTempting: 'Hindu royal treatises (Manusmṛti) mandate varṇa hierarchy.',
        refutation: 'Ratnāvalī grounds kingship in universal Dharma and generosity, not Brahmanical varṇa.',
      },
      2: {
        trapName: 'Eternalist Wealth Error',
        whyTempting: 'Foreign to Nāgārjuna.',
        refutation: 'Ratnāvalī repeatedly stresses wealth’s impermanence and empty utility for dāna.',
      },
      3: {
        trapName: 'Abdication Assumption',
        whyTempting: 'Ratnāvalī 4.99–100 notes if royal rule cannot be kept ethically, abdication is better—Wait: Nāgārjuna mainly counsels *ruling* as a bodhisattva first!',
        refutation: 'Chapters 3–4 give extensive instructions on *governing* compassionately before noting abdication only as a last resort if governance proves impossible.',
      },
    },
  },
  {
    id: 'madh-q093',
    number: 93,
    tier: 'Basic',
    subfield: 'catuskoti-negation-logic',
    topic: 'Catuṣkoṭi vs. Binary Excluded Middle',
    sourceAnchor: 'MMK 1.1, 25.17; Early Buddhist Avyākata parallels',
    stem: 'In classical Indian logic and Madhyamaka, how does the catuṣkoṭi differ from simple Aristotelian binary logic (P or ¬P)?',
    options: [
      'Catuṣkoṭi applies solely to mathematical geometry.',
      'Catuṣkoṭi replaces truth and falsity with four astronomical seasons.',
      'Catuṣkoṭi affirms that P and ¬P are always simultaneously true for every empirical object.',
      'Catuṣkoṭi adds two further positions—both P and ¬P, and neither P nor ¬P—so Madhyamaka can systematically reject all four conceptual options regarding intrinsic predicates.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Derived from pre-Buddhist and early Nikāya fourfold disjunctions (e.g., on the Tathāgata after death), the catuṣkoṭi lays out P, ¬P, both, and neither so Madhyamaka can close off every possible essentialist stance—including syncretism and mystery-agnosticism.',
    teachingTakeaway:
      'Even someone trying to escape binary logic via "both" or "neither" finds those escapes explicitly cataloged and negated.',
    distractorAnalysis: {
0: {
        trapName: 'Geometry Confusion',
        whyTempting: 'Koṭi can mean "point/edge."',
        refutation: 'In philosophical dialectic, catuṣkoṭi means four logical alternatives/lemmas.',
      },
      1: {
        trapName: 'Calendar Distractor',
        whyTempting: 'Fourfold motifs.',
        refutation: 'Irrelevant to logic.',
      },
      2: {
        trapName: 'Crude Relativist Distortion',
        whyTempting: 'Misreads the third corner as universally affirmed.',
        refutation: 'Nāgārjuna routinely *negates* the third corner as well.',
      },
    },
  },
  {
    id: 'madh-q094',
    number: 94,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'Candrakīrti on Emptiness Depending on Empty Things',
    sourceAnchor: 'MMK 13.7; Prasannapadā Ch. 13; MA 6.185–186',
    stem: 'How does Candrakīrti explain the sixteenth emptiness—śūnyatāśūnyatā ("emptiness of emptiness")—in Madhyamakāvatāra 6.185–186?',
    options: [
      'Lest practitioners reify the very absence of svabhāva into a solid metaphysical entity, the Buddhas taught emptiness of emptiness: emptiness itself lacks svabhāva and is conceptually imputed upon empty phenomena.',
      'Emptiness is an eternal unconditioned cosmic container holding empty things inside it.',
      'Emptiness is empty only for novices, while Buddhas perceive emptiness as an intrinsic substance.',
      'Śūnyatāśūnyatā means two negatives make a positive svabhāva.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MA 6.185–186 (and MMK 13.7–8), śūnyatāśūnyatā explicitly guards against reifying emptiness itself into a new essence: because emptiness is solely the lack of svabhāva *of* phenomena (eye, pot, mind), it depends on them and has no independent essence of its own.',
    teachingTakeaway:
      'Two negations in Madhyamaka do NOT double-negate back into svabhāva; śūnyatāśūnyatā keeps the critique open and non-essentialist.',
    distractorAnalysis: {
1: {
        trapName: 'Container Absolutism',
        whyTempting: 'Visualizes emptiness as cosmic space.',
        refutation: 'Space/container imagery reifies emptiness into a vast substratum.',
      },
      2: {
        trapName: 'Shentong Reversal',
        whyTempting: 'Resembles later non-empty buddha-nature doctrines.',
        refutation: 'Candrakīrti holds even Buddhahood’s dharmatā is empty of svabhāva.',
      },
      3: {
        trapName: 'Classical Double-Negation Fallacy',
        whyTempting: 'In grammar, "not non-existent" can suggest existent.',
        refutation: 'Emptiness of emptiness means emptiness *lacks svabhāva*, not that things *have svabhāva*!',
      },
    },
  },
  {
    id: 'madh-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Illocutionary Rejection vs. Internal Negation',
    sourceAnchor: 'Siderits (2007); Matilal (1986); Prasannapadā Ch. 25',
    stem: 'In modern logical reconstructions of the negative catuṣkoṭi, how does distinguishing *illocutionary rejection* (denying assertibility) from *internal negation* clarify MMK 25.17–18?',
    options: [
      'It proves Nāgārjuna affirmed that the Buddha after death is simultaneously alive and dead.',
      'It shows that saying "I reject the assertion ‘the Buddha exists after death’" and "I reject ‘the Buddha does not exist after death’" does not entail asserting a contradiction—because the rejection cancels the false essentialist predicate-frame altogether.',
      'It proves Sanskrit has no word for "not."',
      'It forces Nāgārjuna to accept Sāṃkhya satkāryavāda.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In speech-act / illocutionary terms (matching prasajya-pratiṣedha), refusing to assert P and refusing to assert ¬P (e.g., because the category of intrinsic existence fails to apply to the liberated Tathāgata) is wholly consistent and avoids violating non-contradiction.',
    teachingTakeaway:
      'Refusing to assert P is not the same as asserting ¬P inside an essentialist frame.',
    distractorAnalysis: {
      0: {
        trapName: 'Dialetheic Conflation',
        whyTempting: 'Confuses illocutionary rejection with dialetheism.',
        refutation: 'Illocutionary rejection is specifically designed to *avoid* asserting P ∧ ¬P.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'Obviously false.',
        refutation: 'Sanskrit has rich negation particles (na, a-, mā).',
      },
      3: {
        trapName: 'Irrelevant School',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
    },
  },
  {
    id: 'madh-q096',
    number: 96,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s "See One, See All" Principle (CŚ 8.16)',
    sourceAnchor: 'Āryadeva, Catuḥśataka 8.16',
    stem: 'What transformative epistemological claim does Āryadeva make in Catuḥśataka 8.16 regarding the universality of emptiness?',
    options: [
      'Each of the 75 dharmas requires a separate mystical initiation to understand its emptiness.',
      'Only mental phenomena can be known to be empty; rocks remain solid.',
      'Whoever genuinely perceives the emptiness of even a single phenomenon perceives the emptiness of all phenomena—because the absence of svabhāva is structurally identical everywhere.',
      'Emptiness differs radically in substance between pots and persons.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Catuḥśataka 8.16 declares: "He who sees one thing sees all; the emptiness of one is the emptiness of all." Because svabhāva is equally impossible across all dependent phenomena, realizing emptiness in one breaks essentialism across the board.',
    teachingTakeaway:
      'Realizing the emptiness of a single pot or self yields the universal key to dharma-nairātmya.',
    distractorAnalysis: {
      0: {
        trapName: 'Taxonomic Exhaustion Myth',
        whyTempting: 'Abhidharma catalogs endless lists.',
        refutation: 'Āryadeva’s verse specifically liberates the yogi from thinking every single item in the universe must be checked one by one.',
      },
1: {
        trapName: 'Mind/Matter Split',
        whyTempting: 'Tests universality of dharma-nairātmya.',
        refutation: 'CŚ 8.16 makes no exception for rocks or external matter.',
      },
      3: {
        trapName: 'Substantialist Pluralism',
        whyTempting: 'Treats "emptiness" as different stuff inside different things.',
        refutation: 'Emptiness is pure absence of svabhāva—uniform across pots and persons.',
      },
    },
  },
  {
    id: 'madh-q097',
    number: 97,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Twofold Stratification of Ultimate Truth',
    sourceAnchor: 'Bhāviveka, Tarkajvālā 3.26; Jñānagarbha, Satyadvayavibhaṅga',
    stem: 'In Svātantrika Madhyamaka (beginning with Bhāviveka in Tarkajvālā 3.26), why do thinkers distinguish between a "figurative/conceptual ultimate" (paryāya-paramārtha) and the "non-figurative ultimate" (aparyāya-paramārtha)?',
    options: [
      'To explain how rational Dignāgan inferences negating intrinsic arising can operate meaningfully as an *approximated* conceptual ultimate (paryāya-paramārtha), guiding the mind toward the non-dual, non-conceptual ultimate (aparyāya-paramārtha).',
      'To claim the conceptual ultimate has svabhāva while the non-conceptual ultimate does not.',
      'To endorse Vedic revelation as the highest ultimate truth.',
      'To reject all conceptual reasoning as useless.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bhāviveka (followed by Jñānagarbha and Śāntarakṣita) distinguishes aparyāya-paramārtha (transcending all conceptual fabrication) from paryāya-paramārtha (reasoned negations like "not arisen ultimately" formulated inside conceptual inference)—justifying Svātantrika syllogisms without reducing ultimate truth to concepts.',
    teachingTakeaway:
      'The paryāya vs. aparyāya distinction is Svātantrika’s subtle answer to how conceptual logic can point beyond concepts.',
    distractorAnalysis: {
1: {
        trapName: 'Svabhāva Projection',
        whyTempting: 'Misreads "figurative ultimate."',
        refutation: 'Neither paryāya nor aparyāya paramārtha has svabhāva.',
      },
      2: {
        trapName: 'Brahmanical Interpolation',
        whyTempting: 'None.',
        refutation: 'Bhāviveka refutes Vedānta and Mīmāṃsā in Tarkajvālā.',
      },
      3: {
        trapName: 'Anti-Reason Error',
        whyTempting: 'Opposite of Svātantrika’s motive.',
        refutation: 'The distinction explicitly *validates* conceptual inferential reasoning as a pedagogical bridge.',
      },
    },
  },
  {
    id: 'madh-q098',
    number: 98,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Avalokitavrata’s Preservation of the Debate',
    sourceAnchor: 'Avalokitavrata, Prajñāpradīpaṭīkā',
    stem: 'Why is Avalokitavrata’s subcommentary (Prajñāpradīpaṭīkā, surviving in Tibetan) historically invaluable for reconstructing the Buddhapālita–Bhāviveka–Candrakīrti debate?',
    options: [
      'Because it proves Candrakīrti wrote the Mūlamadhyamakakārikā.',
      'Because it provides detailed Svātantrika defenses of Bhāviveka against early Prāsaṅgika critiques and preserves extensive verbatim passages of Buddhapālita’s and Bhāviveka’s arguments.',
      'Because it translates Nāgārjuna into Classical Chinese.',
      'Because it is the primary text of Yogācāra ālayavijñāna.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Avalokitavrata (c. 700 CE), an important Svātantrika commentator on Bhāviveka’s Prajñāpradīpa, supplies vital historical context, exact quotations from Buddhapālita, and sophisticated Svātantrika replies showing the debate was genuinely two-sided in India.',
    teachingTakeaway:
      'Reading Avalokitavrata alongside Prasannapadā Ch. 1 prevents one-sided reading of the Svātantrika–Prāsaṅgika debate.',
    distractorAnalysis: {
      0: {
        trapName: 'Authorship Absurdity',
        whyTempting: 'Clearly wrong.',
        refutation: 'Nāgārjuna wrote MMK.',
      },
      2: {
        trapName: 'Chinese Translation Confusion',
        whyTempting: 'Prabhākaramitra translated Prajñāpradīpa into Chinese.',
        refutation: 'Avalokitavrata wrote an Indian Sanskrit ṭīkā preserved in the Tibetan Tengyur.',
      },
      3: {
        trapName: 'School Misalignment',
        whyTempting: 'None.',
        refutation: 'Avalokitavrata is a Svātantrika Mādhyamika.',
      },
    },
  },
  {
    id: 'madh-q099',
    number: 99,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of "Other-Production" (MA 6.14–30)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.14–30',
    stem: 'In Madhyamakāvatāra 6.14–30, why does Candrakīrti reject the Abhidharma claim that things arise "from other conditions" (parataḥ) even conventionally if understood strictly?',
    options: [
      'Because sprouts grow out of thin air without seeds.',
      'Because Candrakīrti accepts Sāṃkhya self-production instead.',
      'Because if seed and sprout were intrinsically distinct "others" (parabhāva), darkness could equally arise from a flame—and even the world does not analyze seed-to-sprout causality as "arising from an intrinsically independent other."',
      'Because Candrakīrti affirms Dharmakīrti’s momentariness as ultimate truth.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In MA 6.14–30, Candrakīrti shows that "arising from other" fails *both* ultimately (anything could produce anything if utterly other) and as an accurate description of worldly convention (where a farmer simply plants a seed and gets a sprout without positing metaphysical *otherness* / parabhāva).',
    teachingTakeaway:
      'Prāsaṅgika rejects all four modes of production—even conventionally—once those four are understood as intrinsic-production theories.',
    distractorAnalysis: {
      0: {
        trapName: 'Causeless Nihilism',
        whyTempting: 'Denying parataḥ sounds like denying seeds cause sprouts.',
        refutation: 'MA 6.32 affirms seeds cause sprouts conventionally as dependent co-arising, not parata utpāda.',
      },
1: {
        trapName: 'Self-Production Relapse',
        whyTempting: 'None.',
        refutation: 'MA 6.8–13 refutes self-production first.',
      },
      3: {
        trapName: 'Pramāṇa Anachronism',
        whyTempting: 'Dharmakīrti was roughly contemporary/slightly later.',
        refutation: 'Candrakīrti rejects intrinsic momentariness as svabhāva.',
      },
    },
  },
  {
    id: 'madh-q100',
    number: 100,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Madhyamakāvatāra 6.34–35 Four Absurdities of Intrinsic Production',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.34–35',
    stem: 'Which three devastating consequences (often summarized as the Prāsaṅgika "three/four absurdities") does Candrakīrti argue in MA 6.34–35 would follow if phenomena possessed intrinsic essence (svabhāva / svalakṣaṇa) even conventionally?',
    options: [
      'Svasaṃvedana would become permanent; ālayavijñāna would split into twelve; and space would harden.',
      'Monks could not eat almsfood; rivers would flow uphill; and logic would become mathematical.',
      'Chariots would gain eight wheels; karma would vanish instantly; and Sanskrit grammar would fail.',
      'Noble meditative equipoise would be the destroyer of real entities; conventional reality would survive ultimate analysis; and ultimate arising could not be denied (plus the Buddha’s declaration "phenomena are empty" would fail).',
    ],
    correctIndex: 3,
    correctExplanation:
      'In MA 6.34–35, Candrakīrti delivers his famous reductio against conventional svalakṣaṇa: if phenomena were intrinsically established even conventionally, then (1) a noble being’s wisdom of emptiness would act like a hammer destroying real things, (2) things would withstand ultimate analysis, and (3) ultimate arising could never be refuted.',
    teachingTakeaway:
      'MA 6.34–35 is Tsongkhapa’s favorite proof text distinguishing Prāsaṅgika (no conventional svalakṣaṇa) from Svātantrika.',
    distractorAnalysis: {
0: {
        trapName: 'Yogācāra Jargon Mix',
        whyTempting: 'Yogācāra terms appear nearby in MA 6.',
        refutation: 'MA 6.34–35 precedes the Yogācāra critique and targets intrinsic svalakṣaṇas generally.',
      },
      1: {
        trapName: 'Invented Hyperbole',
        whyTempting: 'None.',
        refutation: 'Not Candrakīrti’s three specific technical absurdities in MA 6.34–35.',
      },
      2: {
        trapName: 'Mixed Motifs Distractor',
        whyTempting: 'Borrows chariot and karma vocabulary.',
        refutation: 'Not the exact logic of MA 6.34–35.',
      },
    },
  },
  {
    id: 'madh-q101',
    number: 101,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Critique of Yogācāra "No Object, Only Mind" via Dream Analogy',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.48–55',
    stem: 'In Madhyamakāvatāra 6.48–55, how does Candrakīrti refute the Yogācāra claim that dreams prove cognition can arise with full vividness without any external object?',
    options: [
      'By insisting that dream-elephants exist as external physical atoms.',
      'By turning the dream analogy into a parity argument: in a dream, both the dream-object and the dream-cognition are equally unreal upon waking—so dreams no more establish real mind without objects than real objects without mind.',
      'By claiming human beings never dream unless they are bodhisattvas.',
      'By adopting Nyāya direct realism for waking life and dreams alike.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MA 6.48–55 notes that when you wake up, neither the dream-eye nor the dream-elephant remains as intrinsically real; thus dream-awareness has no epistemic privilege over dream-objects (and if past waking seeds caused the dream, why not acknowledge conventional external objects too?).',
    teachingTakeaway:
      'Candrakīrti refuses Yogācāra’s asymmetric use of illusion/dream analogies: subject and object rise and fall together.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Atomism Error',
        whyTempting: 'Tests whether Candrakīrti reifies dream objects.',
        refutation: 'Candrakīrti agrees dream objects are false—he denies dream *cognition* is intrinsically real!',
      },
      2: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'Obviously false.',
        refutation: 'Irrelevant.',
      },
      3: {
        trapName: 'Nyāya Misattribution',
        whyTempting: 'Nyāya defends external realism.',
        refutation: 'Candrakīrti rejects Nyāya’s foundationalist svabhāva realism completely.',
      },
    },
  },
  {
    id: 'madh-q102',
    number: 102,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Bodhicaryāvatāra Overall Arc (Chs. 1–10)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra Chs. 1–10',
    stem: 'How does Śāntideva’s Bodhicaryāvatāra situate Chapter 9 (Prajñāpāramitā) within the entire ten-chapter treatise?',
    options: [
      'Chapter 9 rejects Chapters 1–8 as irrelevant for wise people.',
      'Chapter 9 is a later Hindu interpolation added after Śāntideva.',
      'Chapters 1–8 cultivate bodhicitta, ethical vigilance, patience, vigor, and meditative altruism (parātma-parivartana) explicitly as preparation for Chapter 9’s wisdom realizing emptiness—ending in Chapter 10’s universal dedication of merit.',
      'Chapters 1–8 are Svātantrika while Chapter 9 is Yogācāra.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BCA 9.1 declares: "All these branches [Chs. 1–8] were taught by the Sage for the sake of wisdom (prajñā)." Far from negating ethics and bodhicitta, Ch. 9’s Prāsaṅgika wisdom uproots ego-clinging so compassion becomes effortless and universal (Ch. 10).',
    teachingTakeaway:
      'BCA 9.1 ("All these branches were taught for the sake of wisdom") bridges the ethical and metaphysical halves of the poem.',
    distractorAnalysis: {
      0: {
        trapName: 'Wisdom vs. Method Split',
        whyTempting: 'Early chapters look devotional while Ch. 9 looks fiercely scholastic.',
        refutation: 'BCA 9.1 integrates Chs. 1–8 teleologically with Ch. 9.',
      },
1: {
        trapName: 'False Text-Critical Claim',
        whyTempting: 'None.',
        refutation: 'Ch. 9 is thoroughly Buddhist Prāsaṅgika Madhyamaka and authentic to Śāntideva.',
      },
      3: {
        trapName: 'School Misalignment',
        whyTempting: 'Uses real school names.',
        refutation: 'Śāntideva is Prāsaṅgika throughout and explicitly refutes Yogācāra in Ch. 9.',
      },
    },
  },
  {
    id: 'madh-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 8.107–109 Reply to "If No One Exists, Who Feels Compassion?"',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.107–109 (also 9.75–77)',
    stem: 'When an objector asks in Bodhicaryāvatāra 9.75–77: "If there are no sentient beings ultimately, toward whom do we practice compassion?" how does Śāntideva answer?',
    options: [
      'He admits compassion is pointless and urges abandoning the bodhisattva vow.',
      'He restricts compassion solely to awakened Buddhas.',
      'He concedes sentient beings possess eternal Ātman after all.',
      'He replies that beings exist conventionally through delusion/imputation, and compassion is cultivated toward suffering conventionally—for the sake of liberating beings from illusory suffering without needing an intrinsically real soul.',
    ],
    correctIndex: 3,
    correctExplanation:
      'BCA 9.75–77 explains that even though beings lack intrinsic essence, suffering and confusion still occur conventionally under karmic ignorance; the bodhisattva’s vow operates inside conventional reality precisely to relieve conventional pain without reifying beings.',
    teachingTakeaway:
      'Compassion aims at relieving experienced pain, not worshipping an eternal soul.',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Trap',
        whyTempting: 'Literally the opponent’s objection in 9.75!',
        refutation: 'Śāntideva refutes it in 9.76–77.',
      },
1: {
        trapName: 'Scope Inversion',
        whyTempting: 'Buddhas have already ended suffering.',
        refutation: 'Compassion targets suffering sentient beings conventionally.',
      },
      2: {
        trapName: 'Ātman Concession Error',
        whyTempting: 'Tests doctrinal consistency.',
        refutation: 'Śāntideva continues refuting Ātman throughout Ch. 9.',
      },
    },
  },
  {
    id: 'madh-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Vaibhāṣika & Sautrāntika Realism (BCA 9.40–105)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.40–105',
    stem: 'In BCA 9.40–55, when a Śrāvaka/Abhidharma realist argues that liberation is possible solely by realizing Four Noble Truths and pudgala-nairātmya without dharma-nairātmya, how does Śāntideva respond?',
    options: [
      'He argues that clinging to real dharmas (aggregates/atoms) leaves subtle cognitive reification intact, whereas universal dharma-emptiness cuts all grasping at the root—and defends Mahāyāna sūtras as authentic Buddhavacana.',
      'He concedes Mahāyāna sūtras are merely poetic and unnecessary for nirvāṇa.',
      'He agrees that Abhidharma arhats attain a permanent svabhāva-nirvāṇa.',
      'He abandons the Four Noble Truths completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In BCA 9.40–55, Śāntideva conducts a sustained defense of Mahāyāna emptiness against Abhidharma realists, arguing that as long as one clings to intrinsic reality in aggregates or moments, subtle grasping remains; true liberation requires seeing both person and dharmas as empty.',
    teachingTakeaway:
      'BCA 9.40–55 shows Madhyamaka insisting on *both* pudgala-nairātmya and dharma-nairātmya for full liberation.',
    distractorAnalysis: {
1: {
        trapName: 'Opponent’s View Trap',
        whyTempting: 'BCA 9.41–44 voices the Śrāvaka challenge to Mahāyāna authenticity.',
        refutation: 'Śāntideva vigorously defends Mahāyāna sūtras in 9.42–53.',
      },
      2: {
        trapName: 'Realist Nirvāṇa Concession',
        whyTempting: 'Vaibhāṣikas hold nirvāṇa as an unconditioned real.',
        refutation: 'Śāntideva rejects intrinsic nirvāṇa.',
      },
      3: {
        trapName: 'Four Truths Denial',
        whyTempting: 'None.',
        refutation: 'Like Nāgārjuna in MMK 24, Śāntideva affirms the Four Truths inside emptiness.',
      },
    },
  },
  {
    id: 'madh-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Prajñākaramati’s Pañjikā on BCA 9.17–26',
    sourceAnchor: 'Prajñākaramati, Bodhicaryāvatārapañjikā on BCA 9.17–26',
    stem: 'What role does Prajñākaramati’s Sanskrit commentary (Bodhicaryāvatārapañjikā) play in understanding Śāntideva’s terse arguments in Chapter 9?',
    options: [
      'It rewrites BCA Ch. 9 to promote Dignāgan svasaṃvedana.',
      'It rejects Candrakīrti’s Prasannapadā completely.',
      'It unpacks Śāntideva’s dense kārikās by identifying exact Yogācāra (Dignāga/Dharmakīrti), Sāṃkhya, Nyāya, and Vaibhāṣika opponents, spelling out the logical steps of the sword, lamp, and rat-bite arguments.',
      'It omits Chapter 9 altogether as too difficult.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because BCA Ch. 9 compresses intricate philosophical debates into ultra-terse ślokas, Prajñākaramati’s 10th-century Sanskrit Pañjikā is indispensable—identifying Dignāga’s Pramāṇasamuccaya, Dharmakīrti’s sahopalambhaniyama, and Brahmanical arguments explicitly.',
    teachingTakeaway:
      'Without Prajñākaramati’s Pañjikā, many elliptical references in BCA 9 would be nearly impossible to decode accurately.',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrinal Reversal',
        whyTempting: 'Pañjikā quotes Dignāga and Dharmakīrti extensively.',
        refutation: 'Prajñākaramati quotes them strictly as *pūrvapakṣins* to show how Śāntideva refutes them!',
      },
1: {
        trapName: 'Anti-Candrakīrti Invention',
        whyTempting: 'None.',
        refutation: 'Prajñākaramati draws heavily on Candrakīrti’s Prasannapadā and Madhyamakāvatāra.',
      },
      3: {
        trapName: 'Scope Fabrication',
        whyTempting: 'None.',
        refutation: 'The Pañjikā’s commentary on Ch. 9 is by far its longest and richest philosophical section.',
      },
    },
  },
  {
    id: 'madh-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    topic: 'Meaning of "Madhyamaka"',
    sourceAnchor: 'MMK 24.18; SN 12.15',
    stem: 'Why is Nāgārjuna’s school named "Madhyamaka" (Middle Way)?',
    options: [
      'Because it compromises halfway between materialism and theism by accepting half an Ātman.',
      'Because it permits moderate indulgence in sensory craving.',
      'Because it was founded in central India midway between Taxila and Sri Lanka.',
      'Because it avoids the two metaphysical extremes of eternalism (intrinsic existence, astitva) and nihilism (sheer non-existence, nāstitva) by realizing dependent origination as emptiness.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Madhyamaka ("of the Middle") signifies the ontological Middle Way articulated in SN 12.15 and MMK 15.7/24.18: steering clear of both reifying intrinsic essence (śāśvatavāda/astitva) and denying conventional dependent existence (ucchedavāda/nāstitva).',
    teachingTakeaway:
      'The Middle Way in Madhyamaka is not a tepid compromise—it transcends the false dichotomy of intrinsic being vs. nothingness.',
    distractorAnalysis: {
      0: {
        trapName: 'Half-Essence Compromise Trap',
        whyTempting: 'Sounds like a literal "middle."',
        refutation: 'Madhyamaka rejects intrinsic essence 100%, not 50%.',
      },
1: {
        trapName: 'Behavioral Moderation Confusion',
        whyTempting: 'The first sermon’s Middle Way avoids self-indulgence and self-mortification.',
        refutation: 'Nāgārjuna’s specific philosophical sense of Madhyamaka extends the ontological Middle Way of SN 12.15.',
      },
      2: {
        trapName: 'Geographical Myth',
        whyTempting: 'Madhyadeśa was a real region in India.',
        refutation: 'Madhyamaka comes from madhyamā pratipad ("Middle Way"), not geography.',
      },
    },
  },
  {
    id: 'madh-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 5 Space & Elements Critique',
    sourceAnchor: 'Nāgārjuna, MMK 5.1–8 (Dhātuparīkṣā)',
    stem: 'In MMK Chapter 5 ("Examination of Elements," focusing on space/ākāśa), how does Nāgārjuna show that space cannot exist prior to or independent of its defining characteristic (lakṣaṇa)?',
    options: [
      'By posing a dilemma between locus (lakṣya) and characteristic (lakṣaṇa): without its mark (non-obstruction), space cannot exist prior to it; yet if the mark occurs where space does not yet exist, what does the mark characterize?',
      'By showing space exists prior to its characteristic as a pure unconditioned substance.',
      'By proving space is made of blue light particles.',
      'By accepting space as the sole permanent bhāva in Madhyamaka.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 5.1–5 attacks the Sarvāstivāda/Vaiśeṣika split between an essence-bearing locus (lakṣya, space) and its defining characteristic (lakṣaṇa, non-obstruction): neither can pre-exist the other, dissolving both into mutual dependence—a move MMK 5.8 links directly to rejecting existence and non-existence.',
    teachingTakeaway:
      'Notice how MMK 5 foreshadows the later critique of Dignāga’s svalakṣaṇa via the lakṣya–lakṣaṇa dilemma.',
    distractorAnalysis: {
1: {
        trapName: 'Vaibhāṣika Ākāśa Trap',
        whyTempting: 'Vaibhāṣika counts space as a real unconditioned dharma.',
        refutation: 'MMK 5 explicitly refutes space as an unconditioned intrinsic substance.',
      },
      2: {
        trapName: 'Materialist Fabrication',
        whyTempting: 'None.',
        refutation: 'Irrelevant to MMK 5.',
      },
      3: {
        trapName: 'Permanence Slip',
        whyTempting: 'Space is famously permanent in Abhidharma.',
        refutation: 'MMK 5.6–7 denies both bhāva and abhāva to space.',
      },
    },
  },
  {
    id: 'madh-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 11 & 26 Cyclic Existence Without a First Beginning',
    sourceAnchor: 'Nāgārjuna, MMK 11.1–8 & 26.1–12',
    stem: 'How does Nāgārjuna handle the twelvefold dependent origination (pratītyasamutpāda) in MMK Chapter 26 alongside his critique of intrinsic beginnings in Chapter 11?',
    options: [
      'He rejects the twelve nidānas as a non-Buddhist invention.',
      'In Ch. 11 he dissolves intrinsic "first point," "middle," and "end" of saṃsāra (birth and aging/death co-depend); in Ch. 26 he affirms the conventional twelvefold causal chain of ignorance → suffering as the exact mechanism to be severed via wisdom.',
      'He identifies avidyā (ignorance) as an eternal creator-substance.',
      'He restricts the twelve links solely to animals.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 11 denies any intrinsic absolute beginning (pūrvā koṭi) of birth/death, while MMK 26 straightforwardly summarizes the classical twelve nidānas from ignorance to aging-and-death—proving Nāgārjuna fully accepts conventional twelve-link causality once stripped of svabhāva.',
    teachingTakeaway:
      'MMK 26 reminds readers that Nāgārjuna’s positive soteriology remains classic Buddhist dependent origination.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Nikāya Myth',
        whyTempting: 'Assumes MMK throws out classic Buddhist doctrines.',
        refutation: 'MMK 26 is literally a verse exposition of the twelve nidānas.',
      },
      2: {
        trapName: 'Avidyā Reification',
        whyTempting: 'Avidyā sits at the head of the twelve links.',
        refutation: 'MMK 23 (Viparyāsaparīkṣā) proves avidyā and kleśas are also empty and therefore extinguishable.',
      },
      3: {
        trapName: 'Scope Absurdity',
        whyTempting: 'None.',
        refutation: 'Applies to all conditioned saṃsāric beings.',
      },
    },
  },
  {
    id: 'madh-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 4.8–9 Debate Circularity Using Emptiness',
    sourceAnchor: 'Nāgārjuna, MMK 4.8–9',
    stem: 'In MMK 4.8–9, what subtle dialectical rule does Nāgārjuna lay down for arguing with an opponent about emptiness?',
    options: [
      'A Mādhyamika should appeal to authority whenever logic becomes difficult.',
      'Emptiness applies to physical matter (rūpa) in Ch. 4, not to the other four skandhas.',
      'Only debates held in Sanskrit verse count as valid.',
      'When someone attempts a rejoinder *based on emptiness* against an opponent arguing via emptiness, everything they say begs the question (sādhyasama)—because their own counter-example equally lacks svabhāva and shares the very emptiness under dispute.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 4.8–9 states that in a debate conducted via emptiness, whatever counter-move an opponent makes (trying to refute emptiness using an allegedly real dharma/example) fails as *sādhyasama* ("equal to what is to be proved"), since their cited counter-example is itself unproven and empty.',
    teachingTakeaway:
      'MMK 4.8–9 lays the logical seed later expanded in Vigrahavyāvartanī and Prasannapadā’s āśrayāsiddha analysis.',
    distractorAnalysis: {
      0: {
        trapName: 'Authoritarian Escape',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna relies on dialectical parity, not authoritarian dismissal.',
      },
1: {
        trapName: 'Skandha Scope Trap',
        whyTempting: 'MMK 4 examines the five skandhas starting with rūpa.',
        refutation: 'MMK 4.7 explicitly extends the exact critique of rūpa to feeling, perception, formations, and consciousness.',
      },
      2: {
        trapName: 'Formalistic Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant to MMK 4.8–9.',
      },
    },
  },
  {
    id: 'madh-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 11–16 The Realist’s "Pot & Fire" Refutation Analogy',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 11–16 & 24–28',
    stem: 'In Vigrahavyāvartanī, when the opponent insists "Just as a real pot is broken by a real hammer or darkness by real fire, a real negation is needed—an empty sentence cannot negate anything!", how does Nāgārjuna reply?',
    options: [
      'He notes that neither his words nor the svabhāva being "negated" are intrinsically real things smashing each other; rather, his words *make known* (jñāpaka) that svabhāva is already absent, like telling someone "there is no Devadatta in the house."',
      'He claims sentences are sharper than physical hammers.',
      'He concedes hammers possess svabhāva while words do not.',
      'He asserts fire burns only conventionally while pots have ultimate essence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In VV 21–28 and 63–68, Nāgārjuna clarifies that negation is informative/communicative (jñāpaka), not a metaphysical hammer destroying a real substance called "svabhāva": just as saying "there is no water in the mirage" does not destroy real water, empty speech reveals a pre-existing absence of intrinsic nature.',
    teachingTakeaway:
      'Madhyamaka negation does not *annihilate* an existing svabhāva; it *discloses* that svabhāva was never there (jñāpaka, not kāraka).',
    distractorAnalysis: {
1: {
        trapName: 'Literal Force Comparison',
        whyTempting: 'Playful misreading.',
        refutation: 'Misses the jñāpaka vs. kāraka distinction.',
      },
      2: {
        trapName: 'Half-Realism Concession',
        whyTempting: 'None.',
        refutation: 'Hammers are just as empty as words.',
      },
      3: {
        trapName: 'Arbitrary Asymmetry',
        whyTempting: 'None.',
        refutation: 'Both fire and pot lack svabhāva.',
      },
    },
  },
  {
    id: 'madh-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 52–56 Good vs. Bad Dharmas Without Svabhāva',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 7–8, 52–56',
    stem: 'In VV 7–8, an Abhidharma critic argues that wholesome (kuśala) and unwholesome (akuśala) dharmas require distinct intrinsic natures (svabhāva) to keep ethics from collapsing. How does Nāgārjuna respond in VV 52–56?',
    options: [
      'He accepts that kuśala dharmas have svabhāva while akuśala dharmas are empty.',
      'He shows that good and bad dharmas arise dependently from conditions; if they had unfabricated, non-dependent svabhāva (VV 54), wholesome conduct could never be cultivated and liberation could never occur.',
      'He abandons the distinction between kuśala and akuśala as socially constructed.',
      'He asserts ethical merit belongs solely to an eternal soul.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In VV 52–56, Nāgārjuna turns the Abhidharmika’s ethical worry upside down: if kuśala/akuśala possessed independent, unproduced svabhāva, moral transformation (abandoning unwholesome states and cultivating wholesome ones) would be impossible—precisely because they are dependently arisen and empty can ethics function.',
    teachingTakeaway:
      'Ethical cultivation requires malleability (emptiness), not frozen dharma-essences.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Asymmetry Error',
        whyTempting: 'Sounds pious to protect "good" dharmas.',
        refutation: 'VV 54 explicitly denies svabhāva to kuśala dharmas as well.',
      },
      2: {
        trapName: 'Amoral Relativism',
        whyTempting: 'Modern misreading of conventionality.',
        refutation: 'Dependent origination preserves karmic efficacy between kuśala and akuśala.',
      },
      3: {
        trapName: 'Ātman Moral Anchor',
        whyTempting: 'Brahmanical objection.',
        refutation: 'Rejected throughout Madhyamaka.',
      },
    },
  },
  {
    id: 'madh-q112',
    number: 112,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 65–68 Illusion-Fear Analogy for Fear of Emptiness',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 65–68',
    stem: 'What distinctive analogy does Nāgārjuna use in VV 65–67 to show that someone fearing "no svabhāva" mistakenly believes a non-existent phantom is real?',
    options: [
      'A person mistaking a painted lotus for a honeybee.',
      'A sailor abandoning a broken compass.',
      'A person who sees a mirage in the desert and believes it is real water—requiring another person to point out its falsity, without thereby "destroying" real water.',
      'A king burning an outdated treaty.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In VV 65–67, Nāgārjuna uses the desert mirage (marīcikā) analogy: telling a thirsty traveler "there is no water in that mirage" does not posit a real "non-water" substance; it merely dispels a false projection (grāha) of water where none existed.',
    teachingTakeaway:
      'The desert mirage in VV 65–67 beautifully clarifies how Madhyamaka negation targets *mental grasping* rather than annihilating real entities.',
    distractorAnalysis: {
      0: {
        trapName: 'Invented Analogy',
        whyTempting: 'Poetic.',
        refutation: 'Not in VV 65–67.',
      },
1: {
        trapName: 'Invented Nautical Metaphor',
        whyTempting: 'None.',
        refutation: 'Not in VV 65–67.',
      },
      3: {
        trapName: 'Political Metaphor Mix',
        whyTempting: 'Ratnāvalī involves kings.',
        refutation: 'VV 65–67 uses the desert mirage.',
      },
    },
  },
  {
    id: 'madh-q113',
    number: 113,
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    topic: 'Paramārtha as Direct Non-Conceptual Insight vs. Propositional Truth',
    sourceAnchor: 'MMK 18.9, 24.8–10; Bodhicaryāvatāra 9.2',
    stem: 'When Madhyamaka authors describe ultimate truth (paramārthasatya) as peaceful, beyond conceptual proliferation (prapañcopaśama), and "not taught from another" (aparapratyaya, MMK 18.9), what are they asserting?',
    options: [
      'That ultimate truth must be realized directly through personal wisdom beyond conceptual reification, rather than remaining a second-hand verbal formula.',
      'That teachers should never speak about emptiness in books or lectures.',
      'That ultimate truth is a physical place reachable only by astral travel.',
      'That ultimate truth contradicts conventional causation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 18.9 characterizes tattva as aparapratyaya (not known merely by second-hand reliance on another), śānta (peaceful), and prapañcair aprapañcita (unfabricated by conceptual proliferation)—pointing to direct non-reifying realization rather than mere verbal assent.',
    teachingTakeaway:
      'Words point the finger at ultimate truth (MMK 24.10), while direct realization transcends conceptual grasping (MMK 18.9).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Teaching Contradiction',
        whyTempting: '"Not from another" sounds anti-pedagogical.',
        refutation: 'Nāgārjuna wrote MMK itself to teach! MMK 24.10 stresses instruction is indispensable; 18.9 means direct realization cannot be outsourced.',
      },
      2: {
        trapName: 'Spatial Heaven Fallacy',
        whyTempting: 'Treats paramārtha as a location.',
        refutation: 'Paramārtha is the empty nature of phenomena right here.',
      },
      3: {
        trapName: 'Two-Truths Conflict Error',
        whyTempting: 'None.',
        refutation: 'Ultimate emptiness grounds conventional causation rather than contradicting it.',
      },
    },
  },
  {
    id: 'madh-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī Bodhisattva Merit vs. Śrāvaka Liberation',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī Ch. 4–5 (esp. 4.90–98)',
    stem: 'How does Nāgārjuna justify the Mahāyāna path of vast compassionate merit alongside emptiness in Ratnāvalī Chapter 4?',
    options: [
      'He teaches that merit automatically turns into eternal gold in pure lands.',
      'He explains that a Buddha’s Form Body (rūpakāya) arises from immeasurable collections of merit (puṇyasaṃbhāra), while the Dharma Body (dharmakāya) arises from the collection of wisdom (jñānasaṃbhāra)—making both indispensable.',
      'He claims merit is only for kings while monks practice wisdom alone.',
      'He rejects the collection of merit as an attachment to svabhāva.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ratnāvalī 3.12–13 and 4.90–98 articulate the classic Mahāyāna two-accumulation architecture: puṇyasaṃbhāra (compassionate ethics, generosity, public welfare) yields the Buddha’s rūpakāya, while jñānasaṃbhāra (realizing emptiness) yields the dharmakāya.',
    teachingTakeaway:
      'The Two Accumulations in Ratnāvalī mirror the Two Truths soteriologically: neither wisdom nor compassionate action can replace the other.',
    distractorAnalysis: {
      0: {
        trapName: 'Materialistic Pure Land Parody',
        whyTempting: 'Pure Land texts use jewel imagery.',
        refutation: 'Ratnāvalī treats merit as non-reified compassionate causation, never eternal gold.',
      },
      2: {
        trapName: 'Vocational Split Error',
        whyTempting: 'Ratnāvalī addresses a king.',
        refutation: 'Both accumulations belong to every bodhisattva, monastic and lay.',
      },
      3: {
        trapName: 'Quietist Emptiness Trap',
        whyTempting: 'Assumes emptiness invalidates merit.',
        refutation: 'Ratnāvalī 1 & 3–4 explicitly refute this.',
      },
    },
  },
  {
    id: 'madh-q115',
    number: 115,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Candrakīrti on Conventional Truth as "True" (Satya)',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 24 (on MMK 24.8)',
    stem: 'If saṃvṛti literally involves concealment by ignorance, why does Candrakīrti insist it is nonetheless properly called conventional *truth* (saṃvṛti-satya)?',
    options: [
      'Because ignorance is actually a form of omniscience.',
      'Because Candrakīrti grants svabhāva to conventional objects.',
      'Because in relation to worldly deluded cognition (which takes conventional objects as genuinely real), things like pots and actions are reliable and "true" (satya) by worldly standards—and even awakened beings use them without delusion as saṃvṛti-mātra.',
      'Because only ultimate truth is false while conventional truth is absolute.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Prasannapadā 24.8 (and MA 6.28), Candrakīrti explains: ordinary worldly perception takes empirical pots and causes as true/reliable (satya) inside worldly convention—and for Āryas who see emptiness, those same appearances function conventionally without clinging (mere convention, saṃvṛti-mātra), not as deceptive errors like mirages.',
    teachingTakeaway:
      'Saṃvṛtisatya is genuinely true *conventionally*, even though it fails under ultimate svabhāva-analysis.',
    distractorAnalysis: {
      0: {
        trapName: 'Ignorance Glorification',
        whyTempting: 'None.',
        refutation: 'Avidyā is strictly the root of bondage in Madhyamaka.',
      },
1: {
        trapName: 'Svabhāva Concession',
        whyTempting: 'Confuses conventional reliability with svabhāva.',
        refutation: 'Candrakīrti denies svabhāva both ultimately and conventionally (MA 6.34–35).',
      },
      3: {
        trapName: 'Inversion Absurdity',
        whyTempting: 'Obviously backward.',
        refutation: 'Paramārtha is ultimate truth.',
      },
    },
  },
  {
    id: 'madh-q116',
    number: 116,
    tier: 'Expert',
    subfield: 'two-truths-ethics',
    topic: 'Satyadvaya Identity in Distinction (Neither Same Nor Different)',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 24; Jñānagarbha, Satyadvayavibhaṅga; Sandhinirmocana parallel',
    stem: 'In Indo-Tibetan Madhyamaka, how is the ontological relationship between saṃvṛti and paramārtha characterized so as to avoid both dualism and collapse?',
    options: [
      'They are completely separate substances (like a horse and a cow).',
      'Paramārtha destroys saṃvṛti upon Buddhahood, leaving zero conventional perception.',
      'They are identically indistinguishable even conceptually, making teaching pointless.',
      'They are identical in ontological basis ("one nature, two conceptual isolates" / neither identically conflated nor substantively separate): ultimate truth is the emptiness *of* conventional phenomena, never a separate entity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Following Prajñāpāramitā ("form is emptiness, emptiness is form") and MMK 24.18/25.19, Madhyamaka holds the Two Truths are neither substantially different (no two-world Platonism) nor conceptually identical (which would erase the distinction between deluded appearance and its ultimate nature).',
    teachingTakeaway:
      'Neither identical (which collapses critical insight) nor separate (which creates two worlds): emptiness is the ultimate nature of the conventional.',
    distractorAnalysis: {
      0: {
        trapName: 'Two-World Dualism',
        whyTempting: 'Separating "two truths" into two objects.',
        refutation: 'Refuted by MMK 25.19 and Prajñāpāramitā non-duality.',
      },
1: {
        trapName: 'World-Annihilation Buddhahood',
        whyTempting: 'Assumes awakening blanks out perception.',
        refutation: 'Buddhas perceive conventional truths compassionately without svabhāva-grasping.',
      },
      2: {
        trapName: 'Flat Monistic Collapse',
        whyTempting: '"Form is emptiness" read flatly.',
        refutation: 'MMK 24.9 warns those who do not know the *distinction* (vibhāga) between the two truths do not understand the Buddha’s profound teaching.',
      },
    },
  },
  {
    id: 'madh-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'Application of Catuṣkoṭi to Past, Present, Future Karma (MMK 17)',
    sourceAnchor: 'MMK 21 (Sambhavavibhavaparīkṣā) & MMK 25.10–18',
    stem: 'In MMK Chapter 25, after showing nirvāṇa cannot be an existent entity (bhāva) or a non-existent absence (abhāva), why does Nāgārjuna also negate the third and fourth corners ("both bhāva and abhāva" and "neither bhāva nor abhāva")?',
    options: [
      'Because Nāgārjuna ran out of paper in Chapter 25.',
      'Because "both" combines contradictory properties like light and darkness in one locus, and "neither" depends entirely on the prior concepts of bhāva and abhāva—and moreover who could cognize an intrinsic "neither-nor" entity?',
      'Because "neither" was reserved exclusively for Hindu Vedānta.',
      'Because nirvāṇa is actually a fifth unmentioned physical element.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MMK 25.11–18, Nāgārjuna rejects "both" because bhāva and abhāva are mutually exclusive like light and darkness (25.14) and both would leave nirvāṇa conditioned; he rejects "neither" (25.15–16) because "neither bhāva nor abhāva" is intelligible only by contrast with already-refuted bhāva and abhāva.',
    teachingTakeaway:
      'MMK 25.14–16 gives explicit logical reasons why corners 3 and 4 fail—not vague mysticism.',
    distractorAnalysis: {
0: {
        trapName: 'Flippant Distractor',
        whyTempting: 'None.',
        refutation: 'MMK 25.11–18 gives meticulous step-by-step arguments for every corner.',
      },
      2: {
        trapName: 'Sectarian Attribution',
        whyTempting: 'Upaniṣads use neti neti.',
        refutation: 'Nāgārjuna refutes the 4th lemma on strict logical/conceptual grounds.',
      },
      3: {
        trapName: 'Elemental Error',
        whyTempting: 'None.',
        refutation: 'Nirvāṇa is explicitly declared free of all fabrications.',
      },
    },
  },
  {
    id: 'madh-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'Bhāviveka vs. Candrakīrti on Negation Type',
    sourceAnchor: 'Prasannapadā Ch. 1; Tsongkhapa, Legs bshad snying po / Rtsa she ṭīk chen',
    stem: 'Why do Prāsaṅgika commentators (following Candrakīrti) worry that Svātantrika syllogisms risk slipping toward paryudāsa (implicative) negation unless carefully guarded?',
    options: [
      'Because Bhāviveka openly advocated eternal Ātman.',
      'Because Svātantrikas wrote in Pāli rather than Sanskrit.',
      'Because framing a formal Dignāgan thesis with an agreed conventional subject ("Internal sense-bases ultimately do not arise from themselves") tends to leave the subject itself intact with conventional intrinsic marks (svalakṣaṇa), rather than dissolving the subject’s essence-status entirely via prasajya.',
      'Because paryudāsa negation proves nihilism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Prāsaṅgika analysis, Svātantrika reliance on a shared dharmin qualified by "ultimately" treats the negation as leaving conventional intrinsic traits standing—risking implicative residue—whereas Prāsaṅgika uses pure prasajya cancellation without granting even conventional svalakṣaṇas.',
    teachingTakeaway:
      'The prasajya/paryudāsa distinction connects Sanskrit grammar directly to the Svātantrika–Prāsaṅgika ontology clash.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Caricature',
        whyTempting: 'None.',
        refutation: 'Bhāviveka refutes Ātman completely.',
      },
1: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Bhāviveka wrote in Sanskrit.',
      },
      3: {
        trapName: 'Nihilism Misalignment',
        whyTempting: 'Sounds like a bad label.',
        refutation: 'Paryudāsa implies a positive *remainder*, the opposite of nihilism.',
      },
    },
  },
  {
    id: 'madh-q119',
    number: 119,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Paramārtha as Non-Affirming Negation (Med dgag / Prasajya)',
    sourceAnchor: 'Prasannapadā Ch. 1 & 15; Tibetan Rangtong exegesis',
    stem: 'When later Indo-Tibetan Prāsaṅgika defines emptiness itself as a non-affirming negation (prasajya-pratiṣedha / med dgag), what crucial philosophical mistake does this prevent?',
    options: [
      'It confirms Dignāga’s theory of apoha is identical to Brahman.',
      'It prevents students from ever practicing compassion.',
      'It proves conventional pots do not exist.',
      'It prevents emptiness from being mistaken for a positive luminous cosmic substratum (an affirming negation or Absolute entity) left standing after svabhāva is removed.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Defining emptiness as a non-affirming negation (prasajya / med dgag) ensures that "emptiness of svabhāva" means strictly the *absence* of intrinsic nature—not a glowing cosmic substance remaining behind once tables and selves are negated (preventing Shentong-like reification).',
    teachingTakeaway:
      'Prasajya guarantees emptiness stays an absence of essence rather than morphing into an invisible essence.',
    distractorAnalysis: {
0: {
        trapName: 'Hybrid Absurdity',
        whyTempting: 'Apoha (exclusion) is another Buddhist negative semantics.',
        refutation: 'Apoha never equates to Brahman.',
      },
      1: {
        trapName: 'Ethics-Disconnect Fallacy',
        whyTempting: '"Non-affirming" sounds cold.',
        refutation: 'Conventional compassion operates unimpaired alongside ultimate prasajya negation.',
      },
      2: {
        trapName: 'Conventional Erasure',
        whyTempting: 'Confuses ultimate prasajya negation of *svabhāva* with negating conventional existence.',
        refutation: 'Only svabhāva is negated, never conventional pots.',
      },
    },
  },
  {
    id: 'madh-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Critique of Time & Sense Organs (CŚ Chs. 11–13)',
    sourceAnchor: 'Āryadeva, Catuḥśataka Chs. 11 & 13',
    stem: 'In Catuḥśataka Chapter 13, how does Āryadeva undermine realist theories of sensory perception (such as the Nyāya ray-from-the-eye reaching the object)?',
    options: [
      'By asking whether the eye-organ travels to the object (if so, how does it instantly reach distant stars and see things of different sizes?) or stays in the socket (if so, how does it contact distant objects without action-at-a-distance?)—exposing sensory perception as dependently arisen rather than an intrinsic contact-bridge.',
      'By claiming the eye creates external mountains out of mental seeds.',
      'By praising sense-pleasures as ultimate truth.',
      'By arguing only hearing (śrotra) is real while sight is empty.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Catuḥśataka 13, Āryadeva dismantles both Nyāya contact-ray theory (prāpyakāri) and non-contact sense theories: if the eye must touch the moon to see it, why isn’t there a delay, and why can it see both a mustard seed and a mountain simultaneously?',
    teachingTakeaway:
      'Āryadeva’s Catuḥśataka Ch. 13 shows Madhyamaka directly critiquing Indian perceptual physiology and epistemology.',
    distractorAnalysis: {
1: {
        trapName: 'Yogācāra Projection',
        whyTempting: 'Mental seeds.',
        refutation: 'Āryadeva is not arguing for Yogācāra idealism.',
      },
      2: {
        trapName: 'Hedonist Inversion',
        whyTempting: 'Opposite of Buddhist praxis.',
        refutation: 'Catuḥśataka Ch. 1–4 critiques sensory obsession.',
      },
      3: {
        trapName: 'Arbitrary Sense Selection',
        whyTempting: 'None.',
        refutation: 'Āryadeva applies his critique across all sense organs.',
      },
    },
  },
  {
    id: 'madh-q121',
    number: 121,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Buddhapālita’s Status Before Candrakīrti',
    sourceAnchor: 'Buddhapālita, Buddhapālitamūlamadhyamakavṛtti; Prasannapadā Ch. 1',
    stem: 'Historically, how did Buddhapālita view his own commentary on the Mūlamadhyamakakārikā before Bhāviveka attacked it?',
    options: [
      'He announced the founding of a breakaway "Prāsaṅgika sect" opposed to Nāgārjuna.',
      'He translated Candrakīrti’s Prasannapadā into Tibetan.',
      'He wrote a concise, lucid verse-by-verse exposition of Nāgārjuna’s arguments using pure reductio (prasaṅga) without Dignāgan syllogisms, seeing himself simply as an orthodox interpreter of MMK and Āryadeva.',
      'He defended Yogācāra ālayavijñāna inside MMK.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Working c. 470–540 CE, Buddhapālita had no polemical awareness of a "Svātantrika–Prāsaṅgika split"; he simply explicated MMK through concise prasaṅgas (reflecting Nāgārjuna and Āryadeva). It was Bhāviveka’s attack—and Candrakīrti’s counter-defense—that turned Buddhapālita’s method into the banner of Prāsaṅgika.',
    teachingTakeaway:
      'Buddhapālita practiced prasaṅga naturally; Candrakīrti defended it self-consciously against Dignāgan formalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Retrospective Sect Anachronism',
        whyTempting: 'Textbooks call Buddhapālita the founder of Prāsaṅgika.',
        refutation: 'He never founded a separate sect or used the label Prāsaṅgika.',
      },
1: {
        trapName: 'Chronological & Linguistic Inversion',
        whyTempting: 'Mixes figures.',
        refutation: 'Buddhapālita lived *before* Candrakīrti and wrote in Indian Sanskrit.',
      },
      3: {
        trapName: 'Yogācāra Attribution',
        whyTempting: 'None.',
        refutation: 'Buddhapālita remained strictly Madhyamaka.',
      },
    },
  },
  {
    id: 'madh-q122',
    number: 122,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s "Commonly Appearing Subject" Defense',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 (reporting Bhāviveka’s defense)',
    stem: 'How did Bhāviveka (and later Svātantrikas) attempt to avoid Candrakīrti’s āśrayāsiddha ("unestablished subject") charge in Dignāgan syllogisms?',
    options: [
      'By conceding the subject does not exist even conventionally.',
      'By abandoning the trairūpya altogether.',
      'By replacing the subject with an ineffable sound.',
      'By proposing a "generic/unanalyzed appearance" of the subject (e.g., ordinary perception of the eye prior to rival philosophical theories about svabhāva), claiming both debaters can share that minimal conventional dharmin.',
    ],
    correctIndex: 3,
    correctExplanation:
      'To preserve an ubhayasiddha dharmin, Svātantrikas distinguish between a bare conventional appearance (sāmānya-dharmin, e.g., eye or pot as commonly experienced) and its contested metaphysical qualifications—whereas Candrakīrti insists that under Dignāgan epistemology, no such ontologically neutral substratum survives without smuggling in svalakṣaṇa.',
    teachingTakeaway:
      'This exact clash—whether a bare commonly appearing dharmin is logically coherent across ontologies—defines the deepest technical core of Prāsaṅgika vs. Svātantrika.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventional Surrender',
        whyTempting: 'None.',
        refutation: 'Bhāviveka firmly defends conventional reality.',
      },
1: {
        trapName: 'Methodological Surrender',
        whyTempting: 'That would make Bhāviveka a Prāsaṅgika.',
        refutation: 'Svātantrika is defined precisely by retaining Dignāgan trairūpya.',
      },
      2: {
        trapName: 'Tantric/Mīmāṃsā Distortion',
        whyTempting: 'None.',
        refutation: 'Not part of Svātantrika logic.',
      },
    },
  },
  {
    id: 'madh-q123',
    number: 123,
    tier: 'Basic',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Opening Homage to Compassion (MA 1.1–4)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 1.1–4',
    stem: 'In the famous opening verses of Madhyamakāvatāra, to what three agricultural stages does Candrakīrti compare Great Compassion (mahākaruṇā) on the path to Buddhahood?',
    options: [
      'The seed at the beginning, the water nourishing growth in the middle, and the ripened fruit at the end.',
      'Plough, ox, and barn.',
      'Soil, stone, and desert wind.',
      'Root, bark, and ashes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MA 1.3–4 celebrates Great Compassion (mahākaruṇā) as the seed of the Buddhas’ harvest at the outset, the moisture/water nurturing bodhisattva training in the middle, and the fruit sustaining beings forever at the end—elevating compassion alongside wisdom.',
    teachingTakeaway:
      'Candrakīrti is often stereotyped as a dry logician; MA 1.1–4 shows his entire philosophy serves mahākaruṇā.',
    distractorAnalysis: {
1: {
        trapName: 'Invented Farm Metaphor',
        whyTempting: 'Same agricultural domain.',
        refutation: 'Not Candrakīrti’s exact triad in MA 1.3.',
      },
      2: {
        trapName: 'Negative Imagery Trap',
        whyTempting: 'None.',
        refutation: 'MA 1.3 uses purely nurturing imagery.',
      },
      3: {
        trapName: 'Ashes Confusion',
        whyTempting: 'None.',
        refutation: 'Seed–water–fruit is the iconic triad of MA 1.3.',
      },
    },
  },
  {
    id: 'madh-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Items 1–5 vs. 6–7 in the Chariot Analysis',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.150–159',
    stem: 'In Candrakīrti’s Sevenfold Chariot Analysis, why do items #3–5 (chariot possesses parts, chariot is locus of parts, chariot is located in parts) fall automatically once item #2 (chariot is different from parts) is refuted?',
    options: [
      'Because chariots in ancient India had no wheels.',
      'Because possession, containment, and location require two distinct things—and since no chariot exists apart from its parts, there are no two separate entities to enter those relations.',
      'Because items #3–5 apply only to mental consciousness, never physical chariots.',
      'Because possession and location belong exclusively to Sautrāntika bīja.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Candrakīrti points out (MA 6.152–154) that "Devadatta possesses a cow" or "yogurt is in a bowl" presupposes two genuinely distinct relata. Once #2 establishes that a chariot is not found separately from its parts, #3–5 (possessor, locus, located) collapse by entailment.',
    teachingTakeaway:
      'Seeing the logical dependency of #3–5 on #2 makes the sevenfold chariot sequence effortless to reconstruct from memory.',
    distractorAnalysis: {
0: {
        trapName: 'Factual Absurdity',
        whyTempting: 'None.',
        refutation: 'Wheels, axle, etc. are Candrakīrti’s exact listed chariot parts.',
      },
      2: {
        trapName: 'Domain Confusion',
        whyTempting: 'The analogy maps onto self and skandhas.',
        refutation: 'Candrakīrti explicitly applies all 7 to the chariot first, then maps them onto the self.',
      },
      3: {
        trapName: 'Bīja Misattribution',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'madh-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of "Mere Collection" (#6)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.155',
    stem: 'Why does Candrakīrti reject item #6—identifying a chariot with the *mere collection* (samudāya) of its parts—in Madhyamakāvatāra 6.155?',
    options: [
      'Because parts themselves do not exist even conventionally.',
      'Because collections are eternal unconditioned substances.',
      'Because the collection exists only in Yogācāra svasaṃvedana.',
      'Because a heap of disassembled wheels, axle, and poles lying scattered in a workshop contains the entire collection of parts yet is clearly not a chariot—and furthermore if the self were the mere collection of 5 skandhas, there would be 5 selves or no unified agent.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Disassembled chariot parts piled together satisfy "mere collection" without constituting a chariot; applied to the person, equating self with the mere aggregate-heap makes "I" either plural (five aggregates = five selves) or non-functional—plus the parts themselves fail sevenfold search.',
    teachingTakeaway:
      'Item #6 cleanly refutes crude "bundle theory" reductionism that identifies wholes/selves with unstructured heaps.',
    distractorAnalysis: {
0: {
        trapName: 'Conventional Nihilism',
        whyTempting: 'None.',
        refutation: 'Parts exist conventionally as dependent imputations.',
      },
      1: {
        trapName: 'Permanence Error',
        whyTempting: 'None.',
        refutation: 'Collections are manifestly conditioned and impermanent.',
      },
      2: {
        trapName: 'Yogācāra Mix-Up',
        whyTempting: 'None.',
        refutation: 'Irrelevant to #6.',
      },
    },
  },
  {
    id: 'madh-q126',
    number: 126,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Rejection of Paraprasiddha vs. Svatantra Reasoning',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'When Candrakīrti rejects Bhāviveka’s autonomous syllogisms, what kind of inferential reasoning *does* Candrakīrti explicitly endorse in philosophical debate?',
    options: [
      'Inferences acknowledged by the opponent’s own standards (paraprasiddha-anumāna)—showing the opponent that their own accepted reasons and examples undermine their svabhāva thesis.',
      'Purely silent meditation without words.',
      'Vedic scriptural deduction (śruti-anumāna).',
      'Inferences grounded in Dharmakīrti’s svalakṣaṇa.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Prasannapadā Ch. 1, Candrakīrti clarifies that a Mādhyamika happily uses arguments accepted by the opponent (paraprasiddha-anumāna) to collapse the opponent’s position—just as Nāgārjuna uses opponent-accepted premises without asserting an autonomous Dignāgan ontology.',
    teachingTakeaway:
      'Prāsaṅgikas do not reject inference; they reject *autonomous essentialist* inference requiring a shared svalakṣaṇa-subject.',
    distractorAnalysis: {
1: {
        trapName: 'Anti-Debate Caricature',
        whyTempting: 'Misreads Prāsaṅgika as rejecting argument.',
        refutation: 'Candrakīrti writes hundreds of pages of rigorous reasoning.',
      },
      2: {
        trapName: 'Brahmanical Interpolation',
        whyTempting: 'None.',
        refutation: 'Candrakīrti rejects Vedic infallibility.',
      },
      3: {
        trapName: 'Dignāga–Dharmakīrti Conflation',
        whyTempting: 'Svātantrikas do use Dignāgan inference.',
        refutation: 'Candrakīrti specifically critiques Dignāgan svalakṣaṇa epistemology.',
      },
    },
  },
  {
    id: 'madh-q127',
    number: 127,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Self-Cherishing (Ātmasneha)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.120–136',
    stem: 'What single root diagnosis does Śāntideva offer in Bodhicaryāvatāra 8.129–134 for all worldly conflict, fear, and suffering?',
    options: [
      'Lack of mathematical education.',
      'Self-cherishing (ātmasneha)—treating "my" happiness as intrinsically paramount while ignoring others—whereas all joy in the world arises from wishing others’ happiness.',
      'Insufficient devotion to Sāṃkhya puruṣa.',
      'Living in cities rather than caves.',
    ],
    correctIndex: 1,
    correctExplanation:
      'BCA 8.129–134 famously contrasts self-cherishing with other-cherishing: all suffering in the world comes from seeking one’s own happiness, while all happiness comes from wishing happiness for others—and even one’s own deepest peace requires letting go of ātmasneha.',
    teachingTakeaway:
      'BCA 8.129–134 turns non-self into a practical psychological diagnosis of egoism.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      2: {
        trapName: 'Sāṃkhya Mix-Up',
        whyTempting: 'None.',
        refutation: 'Refuted in Ch. 9.',
      },
      3: {
        trapName: 'Solitude Overstatement',
        whyTempting: 'Early Ch. 8 praises forest solitude.',
        refutation: 'Solitude is temporary training; the root cause of all suffering in 8.129–134 is ātmasneha, not urban geography.',
      },
    },
  },
  {
    id: 'madh-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Bodhicaryāvatāra 9.18–21 Sword & Lamp Critique',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.18–21',
    stem: 'In Bodhicaryāvatāra 9.18–21, which pair of everyday impossibilities does Śāntideva deploy to challenge the Yogācāra claim that awareness reflexively cognizes itself (svasaṃvedana)?',
    options: [
      'A chariot running without horses, and a river flowing without banks.',
      'A seed cannot sprout without soil, and smoke cannot rise without fire.',
      'A sword blade cannot cut itself (nor can a fingertip touch itself), and a lamp does not illuminate itself because—unlike a pot—a lamp is never shrouded in darkness.',
      'A mirror cannot reflect sound, and a drum cannot play itself.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BCA 9.18 invokes the sword blade not cutting itself (citing the Ratnacūḍasūtra); 9.19–21 revives Nāgārjuna’s Vigrahavyāvartanī 34–39 lamp refutation: illumination means clearing darkness from an obscured object, whereas a lamp contains no darkness to illuminate.',
    teachingTakeaway:
      'Notice Śāntideva directly inheriting Nāgārjuna’s VV 34–39 lamp argument and pairing it with the sūtra’s sword-blade maxim.',
    distractorAnalysis: {
      0: {
        trapName: 'Invented Analogies',
        whyTempting: 'Chariots appear in MA 6.',
        refutation: 'BCA 9.18–21 specifically uses sword/crystal/lamp.',
      },
1: {
        trapName: 'Positive Causality Examples',
        whyTempting: 'Classic dependent origination examples.',
        refutation: 'Not the anti-reflexive examples of BCA 9.18–21.',
      },
      3: {
        trapName: 'Cross-Sensory Metaphors',
        whyTempting: 'None.',
        refutation: 'Not in BCA 9.18–21.',
      },
    },
  },
  {
    id: 'madh-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Crystal & Blue Cloth Analogy in BCA 9.21–22',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.21–22',
    stem: 'When the Yogācāra defender in BCA 9.21–22 offers the example of a clear crystal ("blue depends on cloth, whereas a crystal’s transparency needs nothing else—similarly, consciousness is luminous by itself"), how does Śāntideva dismantle it?',
    options: [
      'By pointing out that a crystal’s clarity/blueness still depends on light, eye, and contrasting conditions—and if consciousness only appeared self-luminous without ever being an object of cognition, who could ever know or establish it as luminous?',
      'By conceding crystals possess ultimate svabhāva.',
      'By claiming crystals are actually opaque black stones.',
      'By adopting Vaiśeṣika quality-substance inherence (samavāya).',
    ],
    correctIndex: 0,
    correctExplanation:
      'BCA 9.21–22 exposes the disanalogy: even crystal-blue (or non-blue clarity) depends on external conditions and is known by an eye, whereas a putative consciousness utterly inaccessible to any knowing subject would be as unestablished as a barren woman’s daughter’s beauty.',
    teachingTakeaway:
      'Śāntideva blocks the crystal analogy by turning epistemic accessibility back against self-enclosed svasaṃvedana.',
    distractorAnalysis: {
1: {
        trapName: 'Essentialist Concession',
        whyTempting: 'None.',
        refutation: 'Śāntideva denies svabhāva to crystals too.',
      },
      2: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      3: {
        trapName: 'Vaiśeṣika Samavāya Trap',
        whyTempting: 'Vaiśeṣika explains crystal-color via inherence.',
        refutation: 'Madhyamaka rejects samavāya.',
      },
    },
  },
  {
    id: 'madh-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.106–114 Critique of Mereological / Causal Regress',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.106–114',
    stem: 'In BCA 9.106–114, how does Śāntideva respond to the realist objection that "if conventional analysis deconstructs everything endlessly, there is an infinite regress of analysis (vicāra-anavasthā)?"',
    options: [
      'He concedes the regress proves an ultimate indivisible atom must exist.',
      'He turns the tables: once the analyzed thing (bhāva) is seen to lack intrinsic nature, there is nothing left to analyze, so analysis itself naturally stops like a fire without fuel—no infinite regress of real investigations occurs.',
      'He argues infinite regresses are welcome proofs of eternal existence.',
      'He bans philosophical analysis after chapter 9.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a famous passage (BCA 9.109–111), Śāntideva answers: analysis depends on something to be analyzed; once the analyzed object vanishes under scrutiny (nirāśraya), analysis itself dissolves—like a fire going out when firewood is consumed (or the two sticks rubbing together and burning up, cited in Kāśyapaparivarta).',
    teachingTakeaway:
      'Anti-foundationalist analysis does not spin into infinite regress; it extinguishes itself once its essentialist target dissolves.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Retreat',
        whyTempting: 'Infinite regress usually forces foundationalists to posit an indivisible bottom floor.',
        refutation: 'Śāntideva rejects the bottom floor—analysis stops because *the demand for essences* collapses.',
      },
      2: {
        trapName: 'Regress Glorification',
        whyTempting: 'None.',
        refutation: 'Indian logic treats vicious anavasthā as a defect; Śāntideva shows no vicious regress occurs.',
      },
      3: {
        trapName: 'Anti-Reason Myth',
        whyTempting: 'None.',
        refutation: 'Ch. 9 *is* analysis leading to natural peace.',
      },
    },
  },
  {
    id: 'madh-q131',
    number: 131,
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 13 Impermanence & Emptiness',
    sourceAnchor: 'Nāgārjuna, MMK 13.1–6',
    stem: 'In MMK Chapter 13 (Saṃskāraparīkṣā), how does Nāgārjuna link universal impermanence (derived from the Buddha’s teaching "all conditioned things are deceptive/impermanent") directly to emptiness?',
    options: [
      'Impermanence means nothing causes anything else.',
      'Impermanence proves external things are false while the mind is permanent.',
      'Whatever is impermanent and changes lacks any fixed intrinsic nature (svabhāva)—for if an entity had svabhāva, it could never change into anything else.',
      'Impermanence applies only to physical pots, not mental states.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 13.1–5 quotes the Buddha’s teaching that deceptive conditioned things are false/hollow (moṣadharma), inferring that things undergoing alteration (anyathābhāva) cannot possess fixed svabhāva—directly bridging early Buddhist anitya to Mahāyāna śūnyatā.',
    teachingTakeaway:
      'Emptiness is the radicalization of impermanence: change proves no immutable essence dwells inside phenomena.',
    distractorAnalysis: {
0: {
        trapName: 'Causeless Chaos Trap',
        whyTempting: 'None.',
        refutation: 'Change *is* causal interdependence.',
      },
      1: {
        trapName: 'Mental Permanence Error',
        whyTempting: 'Upaniṣadic/some Yogācāra misreadings.',
        refutation: 'Nāgārjuna applies change/emptiness to mind equally.',
      },
      3: {
        trapName: 'Rūpa-Only Restriction',
        whyTempting: 'None.',
        refutation: 'All saṃskāras include mental formations.',
      },
    },
  },
  {
    id: 'madh-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 6 Desire and Desirer (Rāgaraktaparīkṣā)',
    sourceAnchor: 'Nāgārjuna, MMK 6.1–10',
    stem: 'Why does MMK Chapter 6 test whether "desire" (rāga) and "the desirer" (rakta) arise *prior to one another* or *simultaneously* (sahabhāva)?',
    options: [
      'To prove simultaneous causation is the ultimate truth of Sarvāstivāda.',
      'To defend Sāṃkhya rajas-guṇa.',
      'To demonstrate desire is an eternal cosmic force.',
      'To show that neither sequential nor simultaneous intrinsic existence works—if simultaneous, each would exist independently without needing the other, dismantling Abhidharma sahabhū-hetu.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 6.1–10 dismantles both priority (a desirer before desire?) and simultaneity (sahabhāva): if desire and desirer existed simultaneously with svabhāva, neither would depend on the other—refuting Sarvāstivāda’s simultaneous cause (sahabhū-hetu).',
    teachingTakeaway:
      'MMK 6 adds *simultaneity* to sequential critiques, leaving zero temporal escape for svabhāva.',
    distractorAnalysis: {
      0: {
        trapName: 'Sarvāstivāda Acceptance Error',
        whyTempting: 'Sahabhāva is a major Sarvāstivāda causal category.',
        refutation: 'MMK 6.4–10 explicitly refutes intrinsic sahabhāva.',
      },
1: {
        trapName: 'Sāṃkhya Guṇa Error',
        whyTempting: 'Rāga sounds vaguely like rajas.',
        refutation: 'Rāga is classical Buddhist kleśa terminology.',
      },
      2: {
        trapName: 'Kāma-Cosmology Mix-Up',
        whyTempting: 'Vedic/mythic motifs.',
        refutation: 'Foreign to MMK 6.',
      },
    },
  },
  {
    id: 'madh-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 23 Refutation of Intrinsic Defilements (Viparyāsa)',
    sourceAnchor: 'Nāgārjuna, MMK 23.1–25',
    stem: 'In MMK Chapter 23 ("Examination of Errors/Perversions"), what liberating consequence follows from proving that greed, hatred, and delusion (kleśas) lack intrinsic svabhāva?',
    options: [
      'If kleśas lacked svabhāva, they could never be abandoned.',
      'Because kleśas arise purely from conceptualizing error (saṅkalpa) and lack svabhāva—like the four illusions of permanence, bliss, self, and purity—they can be completely uprooted by insight.',
      'Kleśas are actually identical to Nirvāṇa’s svabhāva.',
      'Only hatred lacks svabhāva while delusion is eternal.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 23.1–25 shows that kleśas do not exist intrinsically in objects, subjects, or themselves; arising solely via deluded conceptualizing (saṅkalpa / viparyāsa), they are empty like illusions—which is precisely why liberation from them is possible (23.24–25).',
    teachingTakeaway:
      'If greed and delusion had svabhāva, no path could ever purify the mind.',
    distractorAnalysis: {
      0: {
        trapName: 'MMK 23.24 Inversion',
        whyTempting: 'Sounds paradoxical.',
        refutation: 'MMK 23.24 explicitly states if kleśas *had* svabhāva, they could never be abandoned!',
      },
      2: {
        trapName: 'Tantric/Chán Over-Compression',
        whyTempting: 'Later East Asian slogans equate kleśa and bodhi.',
        refutation: 'In MMK 23, kleśas are abandoned via prajñā, not equated with an essential bodhi.',
      },
      3: {
        trapName: 'Arbitrary Split',
        whyTempting: 'None.',
        refutation: 'All three poisons (rāga, dveṣa, moha) fall equally.',
      },
    },
  },
  {
    id: 'madh-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 20 Causation & Assemblage (Sāmagrīparīkṣā)',
    sourceAnchor: 'Nāgārjuna, MMK 20.1–24',
    stem: 'In MMK Chapter 20 ("Examination of Causal Assemblage"), how does Nāgārjuna refute the realist fallback that "even if individual conditions lack the effect, their *assemblage* (sāmagrī) produces the effect"?',
    options: [
      'He accepts that sāmagrī is a permanent eighth substance.',
      'He concedes sāmagrī exists intrinsically in external matter only.',
      'He poses a dilemma: either the effect already exists in the assemblage (rendering production pointless) or does not exist in it (leaving the assemblage indistinguishable from non-causes), and furthermore if cause ceases before effect arises, a non-existent cause cannot act.',
      'He appeals to Vedic sacrifice to unite the assemblage.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 20.1–24 systematically breaks the Abhidharma/Nyāya "assemblage" (sāmagrī) theory across presence/absence of effect and temporal gaps (cause enduring vs. ceasing), proving even whole collections of conditions cannot house intrinsic causal power.',
    teachingTakeaway:
      'Grouping conditions into an "assemblage" (sāmagrī) does not rescue svabhāva causation.',
    distractorAnalysis: {
      0: {
        trapName: 'Substance Invention',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna refutes sāmagrī-svabhāva.',
      },
1: {
        trapName: 'Domain Split',
        whyTempting: 'None.',
        refutation: 'Applies universally.',
      },
      3: {
        trapName: 'Vedic Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Opponent’s "Fire" Counterexample in VV 1–2',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 1–2, 24–26',
    stem: 'In Vigrahavyāvartanī 1–2, what happens if an opponent claims Nāgārjuna’s negation of svabhāva refutes *everything* including itself—and how does Nāgārjuna use the opponent’s "fire" example against them?',
    options: [
      'Nāgārjuna agrees fire burns without fuel.',
      'Nāgārjuna rejects conventional fire altogether.',
      'Nāgārjuna argues fire burns only through an eternal agni-essence.',
      'The opponent claims "just as non-existent fire cannot burn, empty speech cannot negate"; Nāgārjuna replies that his speech *does* have conventional causes (throat, tongue, intention) and therefore functions conventionally without svabhāva—like an echo or nirmāṇa.',
    ],
    correctIndex: 3,
    correctExplanation:
      'VV 24–26 addresses the fire/heat objection directly: the opponent wrongly equates "empty of svabhāva" with "utterly non-existent like imaginary fire." Nāgārjuna shows empty speech is dependently arisen (pratītyasamutpanna), hence causally active conventionally.',
    teachingTakeaway:
      'Remember VV 24: "My statement is dependently arisen, not non-existent!"',
    distractorAnalysis: {
      0: {
        trapName: 'MMK 10 Inversion',
        whyTempting: 'Fire/fuel appears in MMK 10.',
        refutation: 'MMK 10 refutes fire without fuel.',
      },
1: {
        trapName: 'Nihilist Fire Denial',
        whyTempting: 'None.',
        refutation: 'Conventionally, fire burns.',
      },
      2: {
        trapName: 'Essentialist Fire Error',
        whyTempting: 'Abhidharma uses heat as fire’s svabhāva.',
        refutation: 'Nāgārjuna rejects heat as intrinsic svabhāva.',
      },
    },
  },
  {
    id: 'madh-q136',
    number: 136,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 69–70 Sound-Echo Analogy',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 27–28 & Autocommentary',
    stem: 'Why does Nāgārjuna’s autocommentary on Vigrahavyāvartanī frequently pair the nirmāṇa (magical emanation) with an echo (pratiśrutkā) or reflection?',
    options: [
      'Because an echo has no intrinsic self-contained voice yet arises reliably from shout, canyon, and air—vividly modeling how empty words convey genuine corrective meaning.',
      'To argue that sound is an eternal cosmic vibration (śabda-brahman).',
      'To prove mountains contain conscious minds.',
      'To reject all linguistic communication in monasteries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'An echo exemplifies dependent origination without svabhāva: nobody thinks an echo lives inside a cave as a little intrinsic person, yet depending on shout and rock face it is audibly real conventionally and conveys clear warning or meaning.',
    teachingTakeaway:
      'Echo and reflection are Madhyamaka’s clearest empirical models for non-essentialist causal efficacy.',
    distractorAnalysis: {
1: {
        trapName: 'Śabda-Brahman Error',
        whyTempting: 'Sound metaphors in Indian philosophy.',
        refutation: 'Echoes prove non-eternity and dependence—the exact opposite of śabda-brahman.',
      },
      2: {
        trapName: 'Animist Error',
        whyTempting: 'None.',
        refutation: 'Mountains are not conscious in VV.',
      },
      3: {
        trapName: 'Anti-Speech Error',
        whyTempting: 'None.',
        refutation: 'VV celebrates conventional communicative utility.',
      },
    },
  },
  {
    id: 'madh-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī 2.4–19 Critique of Misunderstood Emptiness',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 2.4–19',
    stem: 'In Ratnāvalī Chapter 2, why does Nāgārjuna say that even a mistaken belief in existence (astitva) is preferable for an unripe person than a mistaken nihilistic grasp of emptiness?',
    options: [
      'Because eternalism leads directly to Buddhahood.',
      'Because Nāgārjuna secretly favored Sarvāstivāda over Madhyamaka.',
      'Because believing in existence/karma preserves ethical restraint and leads to favorable rebirth (abhyudaya), whereas nihilistic denial of karma destroys moral fear and plunges the fool into misery.',
      'Because kings cannot collect taxes without eternalism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnāvalī 2.18–20 (echoed later in Bodhicaryāvatāra 9 and Tibetan lamrim) notes that ordinary belief in existence upholds moral restraint and good rebirth, whereas premature/misunderstood nihilism destroys ethical conscience—though true liberation still requires realizing emptiness properly.',
    teachingTakeaway:
      'Eternalism preserves moral fear (a lesser error than reckless nihilism), though both extremes must ultimately be transcended.',
    distractorAnalysis: {
      0: {
        trapName: 'Eternalism Glorification',
        whyTempting: 'None.',
        refutation: 'Eternalism traps one in saṃsāra (abhyudaya), never delivering niḥśreyasa.',
      },
1: {
        trapName: 'School Betrayal Myth',
        whyTempting: 'None.',
        refutation: 'Ratnāvalī teaches emptiness explicitly right alongside this caution.',
      },
      3: {
        trapName: 'Cynical Politics',
        whyTempting: 'Sounds Machiavellian.',
        refutation: 'Nāgārjuna’s concern is strictly the citizen’s karmic welfare, not cynical tax extraction.',
      },
    },
  },
  {
    id: 'madh-q138',
    number: 138,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Bhāviveka vs. Candrakīrti on Conventional Validity',
    sourceAnchor: 'Bhāviveka, Tarkajvālā Ch. 3; Candrakīrti, MA 6.23–35',
    stem: 'How do Bhāviveka (Svātantrika) and Candrakīrti (Prāsaṅgika) differ in their characterization of conventional truth (saṃvṛtisatya)?',
    options: [
      'Bhāviveka denies conventional truth completely, whereas Candrakīrti makes conventional truth ultimate.',
      'There is zero philosophical difference between them on conventional reality.',
      'Candrakīrti holds external objects are mind-only conventionally, whereas Bhāviveka denies mind exists.',
      'Bhāviveka accepts conventional phenomena as possessing definable intrinsic characteristics (svalakṣaṇa) conventionally and grounds them via Dignāgan pramāṇas, whereas Candrakīrti denies svalakṣaṇa even conventionally and defers to unanalyzed worldly consensus (lokaprasiddha).',
    ],
    correctIndex: 3,
    correctExplanation:
      'While both deny ultimate svabhāva, Bhāviveka treats conventional entities as possessing definable characteristic-marks (svalakṣaṇa) accessible to shared Dignāgan inference, whereas Candrakīrti (MA 6.34–35) bars svalakṣaṇa even conventionally, resting everything in unanalyzed lokaprasiddha.',
    teachingTakeaway:
      'This conventional-level difference (conventional svalakṣaṇa vs. pure unanalyzed imputation) is what links logic and ontology in the Prāsaṅgika–Svātantrika divide.',
    distractorAnalysis: {
      0: {
        trapName: 'Double Distortion',
        whyTempting: 'None.',
        refutation: 'Both affirm two truths cleanly.',
      },
1: {
        trapName: 'Difference-Erasure',
        whyTempting: 'Both agree on ultimate emptiness.',
        refutation: 'Their disagreement on conventional svalakṣaṇa and Dignāgan method is substantive.',
      },
      2: {
        trapName: 'Śāntarakṣita Mix-Up',
        whyTempting: 'Śāntarakṣita holds conventional mind-only.',
        refutation: 'Candrakīrti explicitly refutes conventional mind-only in MA 6.45–97!',
      },
    },
  },
  {
    id: 'madh-q139',
    number: 139,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Bhāviveka’s Avoidance of Contradiction in Two Truths',
    sourceAnchor: 'Bhāviveka, Prajñāpradīpa Ch. 1 & 24',
    stem: 'Why does Bhāviveka argue in Prajñāpradīpa that omitting the qualifier "ultimately" (paramārthataḥ) from Madhyamaka negations would create a fatal contradiction?',
    options: [
      'Because without "ultimately," saying "eyes do not arise" would flatly contradict ordinary sensory perception (pratyakṣa-bādhā) and conventional Dharma causality.',
      'Because Sanskrit grammar forbids negative sentences without adverbs.',
      'Because omitting "ultimately" would endorse Śāntideva’s Bodhicaryāvatāra.',
      'Because "ultimately" proves Ātman exists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dignāgan logic, a thesis contradicted by ordinary direct perception (pratyakṣa-bādhā) or worldly consensus (lokaprasiddha-bādhā) is invalid (pakṣābhāsa). Bhāviveka inserts "paramārthataḥ" to restrict his negation of arising strictly to the ultimate level so perception is not contradicted.',
    teachingTakeaway:
      'Bhāviveka’s paramārthataḥ was a principled Dignāgan shield against pakṣābhāsa ("thesis-defeat by perception").',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Fabrication',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Chronological Absurdity',
        whyTempting: 'None.',
        refutation: 'Śāntideva lived over a century after Bhāviveka.',
      },
      3: {
        trapName: 'Theistic/Ātman Misattribution',
        whyTempting: 'None.',
        refutation: 'Bhāviveka denies Ātman.',
      },
    },
  },
  {
    id: 'madh-q140',
    number: 140,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'Dṛṣṭi-Release vs. Dṛṣṭi-Replacement',
    sourceAnchor: 'MMK 13.8 & 27.30; Candrakīrti, Prasannapadā Ch. 13',
    stem: 'What does MMK 27.30 ("I bow to Gautama who, out of compassion, taught the true Dharma for the relinquishing of all views") reveal about Nāgārjuna’s understanding of śūnyatā?',
    options: [
      'That Gautama rejected all ethics and meditation.',
      'That Buddhism is primarily an anti-theoretical therapy aimed at relinquishing all essentialist metaphysical views (sarva-dṛṣṭi-prahāṇa), rather than installing one superior essentialist dogma.',
      'That Nāgārjuna believed views should be replaced by Sāṃkhya dualism.',
      'That the Buddha never taught Four Noble Truths.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK’s very final verse (27.30) echoes MMK 13.8: the Buddha taught the Dharma out of compassion specifically *sarvadṛṣṭiprahāṇāya*—for the relinquishing of all clinging to metaphysical views.',
    teachingTakeaway:
      'Notice the bookends of MMK: opening with prapañcopaśama (Dedication) and closing with sarvadṛṣṭiprahāṇa (27.30).',
    distractorAnalysis: {
0: {
        trapName: 'Anti-Practice Misreading',
        whyTempting: 'Focuses only on "views."',
        refutation: 'Relinquishing essentialist views *empowers* ethical and meditative freedom.',
      },
      2: {
        trapName: 'Sāṃkhya Error',
        whyTempting: 'None.',
        refutation: 'Sāṃkhya is a primary refuted dṛṣṭi.',
      },
      3: {
        trapName: 'Canon Erasure',
        whyTempting: 'None.',
        refutation: 'MMK 24 explicitly upholds the Four Noble Truths.',
      },
    },
  },
  {
    id: 'madh-q141',
    number: 141,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Critique of God/Time/Eternality in CŚ 9',
    sourceAnchor: 'Āryadeva, Catuḥśataka Ch. 9',
    stem: 'In Catuḥśataka Chapter 9, what general principle does Āryadeva use to refute any alleged eternal, partless entity (whether space, time, atom, or Ātman)?',
    options: [
      'Whatever is eternal is strictly invisible and therefore must be worshipped by faith.',
      'Eternal entities arise from momentary seeds.',
      'Eternal entities exist solely during deep sleep.',
      'An eternal entity is either causally efficacious (in which case it interacts with changing conditions and cannot remain immutable/partless) or causally inert (in which case it explains nothing and might as well not exist).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Āryadeva’s anti-eternalism razor (CŚ 9) anticipates Dharmakīrti’s later causal-efficacy argument: whatever produces temporal effects must undergo change or rely on changing auxiliary conditions; whatever never changes cannot produce temporal effects at all.',
    teachingTakeaway:
      'Permanence and causal relevance are mutually incompatible in Āryadeva’s dialectic.',
    distractorAnalysis: {
      0: {
        trapName: 'Fideist Inversion',
        whyTempting: 'None.',
        refutation: 'Āryadeva uses strict reason to dissolve eternal entities.',
      },
1: {
        trapName: 'Self-Contradictory Hybrid',
        whyTempting: 'None.',
        refutation: 'Arising from seeds contradicts eternity.',
      },
      2: {
        trapName: 'Māṇḍūkya Upaniṣad Confusion',
        whyTempting: 'Deep sleep appears in Upaniṣads.',
        refutation: 'Foreign to CŚ 9.',
      },
    },
  },
  {
    id: 'madh-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Candrakīrti on Buddhapālita’s Implicit Syllogism',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'Why does Candrakīrti deny Bhāviveka’s claim that a Mādhyamika *must* state a formal positive reason and example even if one can be extracted from Buddhapālita’s reductio?',
    options: [
      'Because Candrakīrti says "the fruit of a prasaṅga is solely the abandonment of the opponent’s wrong view"—a Mādhyamika has no autonomous thesis requiring formal positive proof.',
      'Because Candrakīrti disliked Dignāga personally.',
      'Because formal syllogisms are prohibited by Vinaya rules.',
      'Because Buddhapālita never used words in his commentary.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Candrakīrti explicitly declares in Prasannapadā Ch. 1: "When a prasaṅga is stated, its fruit is solely the overturning of the opponent’s assertion" (parapratijñā-pratiṣedha-mātra-phala). Adding a Dignāgan svatantra syllogism drags the Mādhyamika into claiming an unshared essentialist subject.',
    teachingTakeaway:
      'Prasaṅga’s sole goal is therapeutic refutation of the opponent’s mistake, not erecting a competing edifice.',
    distractorAnalysis: {
      1: {
        trapName: 'Ad Hominem Reduction',
        whyTempting: 'Trivializes philosophical disagreement.',
        refutation: 'Candrakīrti’s critique is purely logical and ontological.',
      },
      2: {
        trapName: 'Vinaya Invention',
        whyTempting: 'None.',
        refutation: 'No such Vinaya rule exists.',
      },
      3: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Buddhapālita wrote a full verbal commentary.',
      },
    },
  },
  {
    id: 'madh-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of Self-Production (MA 6.8–13)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.8–13',
    stem: 'How does Candrakīrti summarize the absurdity of Sāṃkhya self-production (svata utpāda) in Madhyamakāvatāra 6.8–13?',
    options: [
      'Things arise from themselves only once every thousand years.',
      'What already exists has no need to arise again; and if an already-existent thing could arise again, a sprout would grow endlessly and seeds would never disappear.',
      'Self-production works exclusively for consciousness, not sprouts.',
      'Self-production is conventionally true according to farmers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Expanding Buddhapālita’s concise gloss on MMK 1.1, MA 6.8–13 argues: if the effect already exists in its cause, re-arising is utterly pointless (vaiyarthya) and would repeat infinitely (anavasthā)—and seed and sprout would share identical form, contradicting empirical experience.',
    teachingTakeaway:
      'Even worldly farmers know a seed must perish/transform rather than simply repeating an already-existent sprout!',
    distractorAnalysis: {
0: {
        trapName: 'Arbitrary Temporal Limit',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      2: {
        trapName: 'Mental Exception Error',
        whyTempting: 'None.',
        refutation: 'MA 6 applies the critique to mental events equally.',
      },
      3: {
        trapName: 'Conventional Attribution Flip',
        whyTempting: 'Farmers plant seeds to get sprouts.',
        refutation: 'Farmers see a seed become a sprout through transformation, not an identical sprout already sitting inside the seed.',
      },
    },
  },
  {
    id: 'madh-q144',
    number: 144,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti on the Two Obscurations & Śrāvaka Insight',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.120–145 & Prasannapadā Ch. 18',
    stem: 'In Madhyamakāvatāra 6 and his commentary on Yuktiṣaṣṭikā, what striking claim does Candrakīrti make regarding Śrāvaka and Pratyekabuddha arhats and the realization of emptiness?',
    options: [
      'Śrāvaka arhats attain full nirvāṇa without ever realizing dharma-nairātmya (emptiness of phenomena).',
      'Śrāvaka arhats reject emptiness and attain Sāṃkhya kaivalya.',
      'Even Śrāvaka and Pratyekabuddha arhats must realize emptiness of phenomena (dharma-nairātmya / absence of svabhāva in the aggregates) to eradicate all afflictive obscurations (kleśāvaraṇa) and attain liberation—though bodhisattvas cultivate it vastly with universal compassion.',
      'Only Pratyekabuddhas realize emptiness while bodhisattvas do not.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In a signature Prāsaṅgika thesis (MA 1.8 & Ch. 6; heavily emphasized later by Tsongkhapa), Candrakīrti argues from MMK 18 and Ratnāvalī that because clinging to real aggregates fuels ego-grasping, Śrāvaka arhats *do* realize dharma-emptiness minimally to liberate from kleśāvaraṇa—differing from Mahāyāna in scope of merit, compassion, and clearing cognitive obscurations (jñeyāvaraṇa).',
    teachingTakeaway:
      'Candrakīrti’s claim that Śrāvaka arhats also realize dharma-emptiness became a famous point of debate in Tibet (Tsongkhapa vs. Sakya/Nyingma scholars).',
    distractorAnalysis: {
      0: {
        trapName: 'Svātantrika / Standard Doxography Trap',
        whyTempting: 'Many Mahāyāna and Svātantrika texts (and Sakya/Kagyu interpretations) distinguish Śrāvakas as realizing *only* pudgala-nairātmya.',
        refutation: 'Candrakīrti himself argues in MA 6 and Yuktiṣaṣṭikāvṛtti that Śrāvakas too realize niḥsvabhāvatā of skandhas.',
      },
1: {
        trapName: 'Non-Buddhist Conflation',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Bodhisattva Inversion',
        whyTempting: 'None.',
        refutation: 'Bodhisattvas cultivate dharma-emptiness universally across all 10 bhūmis.',
      },
    },
  },
  {
    id: 'madh-q145',
    number: 145,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Rejection of Both Realist & Idealist "Svalakṣaṇa" in MA 6',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.62–71',
    stem: 'When Yogācārins argue in MA 6.62–67 that ālayavijñāna or paratantra-svabhāva is required to explain how karmic potential ripens without Sarvāstivāda existing past karma, how does Candrakīrti answer?',
    options: [
      'By invoking MMK 17’s non-destruction of karma conventionally without svabhāva: because actions never arose intrinsically in the first place, they need no intrinsically real storage container (ālayavijñāna) to ripen later conventionally—just like dream-causes.',
      'By adopting Sarvāstivāda sarvam-asti instead.',
      'By adopting Sautrāntika dravyasat seeds.',
      'By denying rebirth altogether.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MA 6.39–44 and 6.62–71, Candrakīrti argues that needing an eternal/real warehouse (ālaya) or existing past dharma only arises if you think actions had intrinsic existence that "vanished" into nothingness. Since actions lacked svabhāva from the start, conventional dependent ripening proceeds without an ālayavijñāna.',
    teachingTakeaway:
      'Prāsaṅgika solves the karmic time-gap puzzle not by inventing a deeper consciousness-storehouse, but by dissolving intrinsic moments.',
    distractorAnalysis: {
1: {
        trapName: 'Sarvāstivāda Relapse',
        whyTempting: 'Both address karmic continuity.',
        refutation: 'Candrakīrti rejects sarvam asti completely.',
      },
      2: {
        trapName: 'Sautrāntika Bīja Trap',
        whyTempting: 'Sautrāntikas use bīja instead of ālaya.',
        refutation: 'Candrakīrti avoids reifying momentary bīja-substances too.',
      },
      3: {
        trapName: 'Cārvāka Nihilism',
        whyTempting: 'None.',
        refutation: 'Candrakīrti explicitly affirms conventional karmic rebirth.',
      },
    },
  },
  {
    id: 'madh-q146',
    number: 146,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Patience (Kṣānti) Rooted in Dependent Origination (BCA 6)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 6.22–33',
    stem: 'How does Śāntideva apply dependent origination (pratītyasamutpāda) to anger and enemies in Bodhicaryāvatāra Chapter 6 (Patience)?',
    options: [
      'He advises fighting enemies because they act out of totally uncaused free-will svabhāva.',
      'He notes that just as I do not get angry at bile causing stomach pain, I should see an aggressor’s hostility as driven by conditions and kleśas—having no independent self-originating malice—dissolving resentment into compassion.',
      'He teaches that physical pain caused by sticks does not hurt conventionally.',
      'He claims anger is a virtuous bodhisattva perfection.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In BCA 6.22–33, Śāntideva uses causal interdependence directly as psychological medicine: an enemy acts under the compulsion of anger and past conditions (just as bile or a stick acts conditionally), leaving zero metaphysical "autonomous villain" to hate.',
    teachingTakeaway:
      'BCA 6 shows how Madhyamaka deconstruction of autonomous agency directly disarms hatred and fuels kṣānti.',
    distractorAnalysis: {
      0: {
        trapName: 'Libertarian Essentialism',
        whyTempting: 'Ordinary anger blames an uncaused autonomous self.',
        refutation: 'BCA 6.25 explicitly refutes independent, unconditioned self-agency in anger.',
      },
      2: {
        trapName: 'Stoic Denial of Pain',
        whyTempting: 'None.',
        refutation: 'BCA 6 distinguishes physical pain from mental hatred/anger.',
      },
      3: {
        trapName: 'Kleśa Reversal',
        whyTempting: 'None.',
        refutation: 'BCA 6.1–2 calls anger the supreme destroyer of merit.',
      },
    },
  },
  {
    id: 'madh-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.139–144 Causal Dependence & No-Self Summary',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.139–144',
    stem: 'How does Śāntideva wrap up his refutation of eternal causes (Īśvara, Prakṛti, atoms) in Bodhicaryāvatāra 9.139–144?',
    options: [
      'By concluding that things arise completely by chance without causes.',
      'By endorsing Sāṃkhya dualism as a provisional truth.',
      'By concluding that things are neither eternal nor causeless—rather, arising in mutual dependence like illusions and plantain trunks, every phenomenon dissolves under analysis while remaining compassion-worthy conventionally.',
      'By concluding that only Brahmins can realize emptiness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Having eliminated permanent creators and primordial matter, BCA 9.139–150 reaffirms illusion-like dependent arising without svabhāva and closes the chapter (9.151–167) with a deeply moving lament of compassion for beings trapped in reification.',
    teachingTakeaway:
      'Notice how BCA Ch. 9’s toughest philosophical refutations literally end in tears of bodhisattva compassion (9.151–167)!',
    distractorAnalysis: {
      0: {
        trapName: 'Ahetuvāda Nihilism',
        whyTempting: 'Rejecting Īśvara and Prakṛti might seem to leave chance.',
        refutation: 'Śāntideva explicitly refutes causelessness (ahetutaḥ) alongside permanent causes.',
      },
1: {
        trapName: 'Sāṃkhya Concession',
        whyTempting: 'None.',
        refutation: 'Sāṃkhya is refuted outright.',
      },
      3: {
        trapName: 'Caste Restriction',
        whyTempting: 'None.',
        refutation: 'BCA is radically universalist.',
      },
    },
  },
  {
    id: 'madh-q148',
    number: 148,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Distinguishing Conventional Self-Care From Ātmasneha',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 7–8; Śikṣāsamuccaya Ch. 1',
    stem: 'In Śāntideva’s Śikṣāsamuccaya and Bodhicaryāvatāra, does parātma-parivartana demand neglecting one’s own health and survival entirely?',
    options: [
      'Yes—bodhisattvas must destroy their own bodies immediately.',
      'No—because Śāntideva claims one’s own body has ultimate svabhāva.',
      'Yes—except on full-moon days.',
      'No—Śāntideva instructs guarding and nourishing one’s body as a temporary borrowed vessel/medicine-instrument to serve all beings effectively, while ruthlessly uprooting ego-partiality.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Śikṣāsamuccaya Ch. 1 (kārikās 1–4 on rakṣā/guarding) and BCA 5/7–8 treat the human body as a precious, fragile boat/servant to be cared for wisely in service of others—justifying self-care instrumentally without egoistic clinging.',
    teachingTakeaway:
      'Exchanging self and other abolishes *selfishness*, not wise stewardship of one’s capacity to benefit beings.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Self-Harm Misreading',
        whyTempting: 'Bodhisattva Jātaka stories involve radical sacrifice.',
        refutation: 'Śikṣāsamuccaya explicitly warns against reckless body-abandonment when not yet fully realized/beneficial.',
      },
1: {
        trapName: 'Body Essentialism',
        whyTempting: 'None.',
        refutation: 'BCA 8–9 repeatedly deconstructs body-attachment.',
      },
      2: {
        trapName: 'Ritual Fabrication',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
    },
  },
  {
    id: 'madh-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva on BCA 9.25 "Sight-Sound" Memory Argument',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.24–25 & Pañjikā',
    stem: 'Why does Śāntideva immediately follow the winter rat-bite simile (BCA 9.24) with verse 9.25 about "a mind endowed with other conditions seeing itself" or "like the magically treated eye-salve (añjana)"?',
    options: [
      'To concede that magical eye-salve proves svasaṃvedana.',
      'To close the remaining Yogācāra escape: even if a yogi uses special meditative concentration or eye-salve to see hidden treasure, the eye sees the *treasure* (an object), never the eye-salve itself on its own eyeball—confirming cognition remains object-directed, never self-splitting.',
      'To prescribe Ayurvedic ophthalmology.',
      'To prove only Yogācāra yogis perceive blue.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In BCA 9.25, when the opponent cites yogic direct awareness of others’ minds or magical eye-salve revealing buried pots, Śāntideva responds that the salve enables seeing *the pot*, not seeing *the salve on the eye*—confirming perception always operates relationally toward objects rather than reflexively illuminating itself.',
    teachingTakeaway:
      'BCA 9.25 (eye-salve) + 9.24 (rat-bite) form a tight one-two knockout against Yogācāra/Dignāgan svasaṃvedana.',
    distractorAnalysis: {
      0: {
        trapName: 'Analogy Inversion',
        whyTempting: 'Magical eye-salve is a real Indian simile.',
        refutation: 'Śāntideva turns the opponent’s salve simile *against* reflexive self-cognition.',
      },
      2: {
        trapName: 'Medical Distractor',
        whyTempting: 'Mentions eye-salve.',
        refutation: 'Strictly epistemological analogy.',
      },
      3: {
        trapName: 'Scope Error',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti on Why Dignāga’s Svasaṃvedana Fails Even Conventionally',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.72–78',
    stem: 'Why does Candrakīrti refuse to accept svasaṃvedana even as a harmless *conventional* truth (unlike Śāntarakṣita)?',
    options: [
      'Because Candrakīrti denies that ordinary people ever notice their own feelings conventionally.',
      'Because Candrakīrti accepts Nyāya anuvyavasāya as ultimate truth.',
      'Because technical svasaṃvedana posits an intrinsically self-cognizing single momentary entity acting on itself—violating both ordinary worldly usage (which speaks relationally of "I feel happy," not a single self-splitting awareness) and logic (knife cannot cut itself).',
      'Because Dignāga wrote in Chinese.',
    ],
    correctIndex: 2,
    correctExplanation:
      'For Candrakīrti (and Tsongkhapa’s Prāsaṅgika systematization), ordinary self-awareness ("I know I am happy") works conventionally as a relational cognition-of-cognition or person-oriented convention—whereas Dignāga’s *svasaṃvedana* is a philosophical theory asserting a non-relational, single-moment self-reflexive cognition that neither logic nor worldly consensus supports.',
    teachingTakeaway:
      'Distinguish ordinary conventional self-reflection (accepted) from Dignāga’s technical reflexive cognition *svasaṃvedana* (rejected even conventionally by Candrakīrti).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Introspection Caricature',
        whyTempting: 'Sounds like rejecting svasaṃvedana means zombies can’t know their own moods.',
        refutation: 'Prāsaṅgika fully accepts ordinary conventional self-reflection relationally.',
      },
1: {
        trapName: 'Nyāya Relapse',
        whyTempting: 'Nyāya posits second-order perception (anuvyavasāya).',
        refutation: 'Candrakīrti does not treat Nyāya anuvyavasāya as ultimate truth either.',
      },
      3: {
        trapName: 'Factual Absurdity',
        whyTempting: 'None.',
        refutation: 'Dignāga wrote in Sanskrit.',
      },
    },
  },
];
