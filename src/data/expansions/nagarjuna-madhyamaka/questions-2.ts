import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'madh-q151',
    number: 151,
    tier: 'Basic',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 3 Critique of Seeing (Indriyaparīkṣā)',
    sourceAnchor: 'Nāgārjuna, MMK 3.1–8',
    stem: 'In MMK Chapter 3 ("Examination of the Sense Faculties"), how does Nāgārjuna refute the idea that the eye-faculty sees itself or other things by intrinsic nature?',
    options: [
      'Consciousness alone sees, independent of eyes and visible forms.',
      'Only the ear can see while the eye is purely imaginary.',
      'The eye sees by shooting eternal rays of fire across space.',
      'Sight does not see itself; and if an eye cannot see itself, how could an intrinsically isolated eye see anything else—making seer, seeing, and seen mutually dependent.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 3.2–6 argues: the eye does not see its own intrinsic nature, and whatever cannot even grasp itself lacks independent seeing-power to grasp an external other; hence seer, seeing, and seen co-arise dependently.',
    teachingTakeaway:
      'MMK 3 applies the relational critique of MMK 2 (mover/motion) to sensory perception (seer/seeing/seen).',
    distractorAnalysis: {
0: {
        trapName: 'Yogācāra Subjectivism',
        whyTempting: 'Isolates consciousness from sense organs.',
        refutation: 'MMK 3.8 refutes an independent mental faculty as well.',
      },
      1: {
        trapName: 'Sense-Swap Absurdity',
        whyTempting: 'None.',
        refutation: 'MMK 3.8 explicitly extends the same critique to hearing, smell, taste, touch, and mind.',
      },
      2: {
        trapName: 'Nyāya Eye-Ray View',
        whyTempting: 'Nyāya holds that visual rays travel from the eye.',
        refutation: 'Nāgārjuna and Āryadeva reject intrinsic visual rays.',
      },
    },
  },
  {
    id: 'madh-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 4 Cause–Effect Dissimilarity',
    sourceAnchor: 'Nāgārjuna, MMK 4.1–7',
    stem: 'In MMK Chapter 4 (Skandhaparīkṣā), what dilemma does Nāgārjuna pose regarding whether physical form (rūpa) is *similar* or *dissimilar* to its material cause?',
    options: [
      'If form exists apart from its cause, it would be causeless (which never occurs); if form is either identical to or utterly dissimilar from its cause, neither accounts for producing a new conditioned effect.',
      'Form must be eternally identical to its cause like gold and a gold ring.',
      'Only mental consciousness has a cause; physical form is uncaused.',
      'Similarity proves Sāṃkhya satkāryavāda.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 4.1–6 tests form against its four-element material cause: form cannot be apprehended apart from its cause, yet neither strict identity nor radical dissimilarity allows one intrinsic substance to turn into another.',
    teachingTakeaway:
      'MMK 4 extends causal critique to the classical Abhidharma distinction between derived form (upādāya rūpa) and primary elements.',
    distractorAnalysis: {
1: {
        trapName: 'Vedānta/Sāṃkhya Clay-Pot Monism',
        whyTempting: 'Upaniṣads use clay/gold to stress substantial unity.',
        refutation: 'Nāgārjuna rejects substantial identity between cause and effect.',
      },
      2: {
        trapName: 'Dualistic Exemption',
        whyTempting: 'None.',
        refutation: 'MMK 4.7 denies causelessness to form and extends the critique to all five skandhas.',
      },
      3: {
        trapName: 'Satkāryavāda Endorsement',
        whyTempting: 'Similarity is a Sāṃkhya premise.',
        refutation: 'MMK 4.6 explicitly refutes both similarity and dissimilarity.',
      },
    },
  },
  {
    id: 'madh-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 14 Contact / Relationality (Saṃsargaparīkṣā)',
    sourceAnchor: 'Nāgārjuna, MMK 14.1–8',
    stem: 'In MMK Chapter 14 ("Examination of Contact/Conjunction"), why does Nāgārjuna assert that two intrinsically distinct things (anya) cannot possibly enter into relation or conjunction (saṃsarga)?',
    options: [
      'Because only eternal Ātman joins distinct entities together.',
      'Because physical contact happens only in Vaibhāṣika space.',
      'Because "other" (anya) presupposes independent distinction; if A and B are utterly independent and distinct by svabhāva, what bridge could unite them—whereas if they are identical, there are not two things to unite.',
      'Because conjunction requires four simultaneous causes.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 14.5–8 states: "An other arises in dependence upon an other; without an other, an other is not other." Strictly independent entities cannot relate (saṃsarga), while identical entities cannot join either—dissolving both intrinsic difference and intrinsic unity.',
    teachingTakeaway:
      'MMK 14 is Nāgārjuna’s sharpest short chapter proving "otherness" itself is relational, never an intrinsic status.',
    distractorAnalysis: {
      0: {
        trapName: 'Īśvara/Ātman Glue Error',
        whyTempting: 'Some Brahmanical schools use God or samavāya as glue.',
        refutation: 'Nāgārjuna rejects external metaphysical glue.',
      },
1: {
        trapName: 'Scope Error',
        whyTempting: 'None.',
        refutation: 'MMK 14 analyzes seer/seen/seeing and relationality broadly.',
      },
      3: {
        trapName: 'Arbitrary Number',
        whyTempting: 'Four pratyayas appear in Ch. 1.',
        refutation: 'Not the argument of MMK 14.',
      },
    },
  },
  {
    id: 'madh-q154',
    number: 154,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 16 Bondage and Liberation Paradox',
    sourceAnchor: 'Nāgārjuna, MMK 16.1–10 (Bandhanamokṣaparīkṣā)',
    stem: 'In MMK Chapter 16 ("Examination of Bondage and Liberation"), how does Nāgārjuna dismantle the question "Who transmigrates and who attains nirvāṇa—conditioned formations (saṃskāras) or an enduring person (sattva)?"',
    options: [
      'He concludes that only an enduring Pudgala transmigrates while aggregates perish.',
      'He claims nirvāṇa is achieved by accumulating intrinsic saṃskāras.',
      'He declares bondage is eternal and liberation is impossible.',
      'He proves neither conditioned moments (too fleeting to transmigrate) nor an unconditioned self (unfindable across the fivefold search) can intrinsically be bound or liberated—so bondage/liberation exist strictly conventionally, not by svabhāva.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 16.1–10 refutes intrinsic transmigration of both saṃskāras and sattva, then adds (16.9–10) that whoever reifies nirvāṇa as "destroying bondage" or "gaining a thing" misses peace—because neither saṃsāra nor nirvāṇa is an intrinsic substance.',
    teachingTakeaway:
      'MMK 16.10 ("Where neither superimposition of nirvāṇa nor removal of saṃsāra is imagined...") previews MMK 25.19.',
    distractorAnalysis: {
      0: {
        trapName: 'Pudgalavāda Thesis',
        whyTempting: 'Vātsīputrīya Pudgalavādins used similar objections.',
        refutation: 'MMK 16.2 explicitly rejects a transmigrating sattva unfindable in the aggregates.',
      },
1: {
        trapName: 'Accumulation Error',
        whyTempting: 'None.',
        refutation: 'Nirvāṇa is cessation of clinging, not piling up intrinsic saṃskāras.',
      },
      2: {
        trapName: 'Fatalist Distortion',
        whyTempting: 'None.',
        refutation: 'MMK 24 affirms liberation conventionally.',
      },
    },
  },
  {
    id: 'madh-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Title Meaning of Vigrahavyāvartanī',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī',
    stem: 'What does the Sanskrit title Vigrahavyāvartanī literally signify in the context of Nāgārjuna’s treatise?',
    options: [
      'The "Dispeller/Averter of Disputes" or "Repudiation of Objections" raised against Nāgārjuna’s teaching of universal emptiness.',
      'A manual for winning royal military battles.',
      'A commentary on monastic Vinaya confessions.',
      'A treatise defending Nyāya’s 16 categories.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vigraha ("dispute / quarrel / objection") + vyāvartanī ("turning back / dispelling"): the text presents 20 verses of realist objections (vv. 1–20) followed by 50 verses of Nāgārjuna’s systematic refutation (vv. 21–70).',
    teachingTakeaway:
      'Notice the crisp two-part architecture of Vigrahavyāvartanī: 20 verses of pūrvapakṣa, 50 verses of siddhānta.',
    distractorAnalysis: {
1: {
        trapName: 'Literal War Misreading',
        whyTempting: 'Vigraha can mean conflict/war in politics.',
        refutation: 'Here vigraha means philosophical/dialectical disputation.',
      },
      2: {
        trapName: 'Vinaya Error',
        whyTempting: 'None.',
        refutation: 'VV is pure philosophy.',
      },
      3: {
        trapName: 'Polar Inversion',
        whyTempting: 'Nyāya is the *opponent* in VV and Vaidalya.',
        refutation: 'Nāgārjuna refutes Nyāya foundationalism.',
      },
    },
  },
  {
    id: 'madh-q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Structure of Vigrahavyāvartanī (20 + 50 Verses)',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 1–20 & 21–70',
    stem: 'Why does the Vigrahavyāvartanī dedicate its opening twenty verses (vv. 1–20) uninterruptedly to the opponent’s objections before Nāgārjuna begins replying in verse 21?',
    options: [
      'Because Nāgārjuna converted to Nyāya during the first twenty verses.',
      'To present the strongest possible steelman of essentialist semantic, epistemological, and scriptural objections (pūrvapakṣa) before dismantling each in vv. 21–70.',
      'Because verses 1–20 were written by Candrakīrti.',
      'Because Nāgārjuna accepted those 20 objections as conventional truth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following classical Indian śāstra discipline, VV 1–20 gives the realist opponent full voice—covering self-refutation, word-essence, pramāṇas, moral dharmas, and fear-psychology—before Nāgārjuna answers point-for-point in VV 21–70.',
    teachingTakeaway:
      'Always read VV 1–20 as the pūrvapakṣa; mistaking a verse from vv. 1–20 for Nāgārjuna’s own view is a classic exam trap.',
    distractorAnalysis: {
      0: {
        trapName: 'Conversion Fiction',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna refutes every objection in vv. 21–70.',
      },
      2: {
        trapName: 'Authorship Anachronism',
        whyTempting: 'None.',
        refutation: 'Both kārikās and Svavṛtti belong to Nāgārjuna.',
      },
      3: {
        trapName: 'Pūrvapakṣa Confusion',
        whyTempting: 'Students sometimes misidentify pūrvapakṣa verses as Nāgārjuna’s position.',
        refutation: 'VV 1–20 asserts svabhāva-essentialism, which Madhyamaka rejects even conventionally.',
      },
    },
  },
  {
    id: 'madh-q157',
    number: 157,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 29–30 Pratijñā Disclaimer & Perception',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 29–30',
    stem: 'In Vigrahavyāvartanī 30, what specific epistemic charge does Nāgārjuna also reject immediately after declaring "I have no thesis (pratijñā)" in verse 29?',
    options: [
      'He claims perception apprehends permanent atoms directly.',
      'He rejects the authority of the Buddha’s Four Noble Truths.',
      'He admits he accepts Brahmanical śabda-pramāṇa.',
      'He rejects the charge that he denies direct perception (pratyakṣa) and inference in everyday life while clarifying that perception does not apprehend intrinsic svabhāva.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In VV 30 (answering VV 5–6), Nāgārjuna states that if he apprehended any *intrinsic thing* via perception and then arbitrarily denied it, fault would apply; because nothing with svabhāva is apprehended by perception or the other pramāṇas, there is no contradiction—launching his VV 31–51 pramāṇa critique.',
    teachingTakeaway:
      'VV 29 ("no thesis") and VV 30 ("no perception of svabhāva") form a unified double reply.',
    distractorAnalysis: {
0: {
        trapName: 'Atomist Misattribution',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna denies perception grasps intrinsic atoms.',
      },
      1: {
        trapName: 'Anti-Buddhist Distortion',
        whyTempting: 'None.',
        refutation: 'MMK 24 and VV 54–56 affirm the Dharma.',
      },
      2: {
        trapName: 'Vedic Interpolation',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q158',
    number: 158,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Vaidalyaprakaraṇa Critique of Saṃśaya (Doubt)',
    sourceAnchor: 'Nāgārjuna, Vaidalyaprakaraṇa (section on Saṃśaya)',
    stem: 'How does Nāgārjuna’s Vaidalyaprakaraṇa deconstruct the Nyāya category of "doubt" (saṃśaya)—the third of the sixteen Nyāya padārthas?',
    options: [
      'By arguing that doubt cannot arise about something utterly apprehended (no uncertainty), nor about something utterly unapprehended (no object to doubt), nor about a blend—exposing doubt as a relational mental construct lacking intrinsic nature.',
      'By claiming doubt is an unconditioned dharma identical to nirvāṇa.',
      'By asserting doubt proves Descartes’ cogito ergo sum.',
      'By adopting Pyrrhonian epoché as the final truth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Vaidalyaprakaraṇa, Nāgārjuna traps Nyāya’s definition of doubt between total apprehension (leaving zero room for doubt) and total non-apprehension (leaving nothing to doubt)—showing that even the starting point of Nyāya inquiry lacks intrinsic svabhāva.',
    teachingTakeaway:
      'Nāgārjuna’s "neither known nor unknown" dilemma against Nyāya doubt parallels Plato’s Meno paradox turned against essentialism.',
    distractorAnalysis: {
1: {
        trapName: 'Unconditioned Mislabeling',
        whyTempting: 'None.',
        refutation: 'Doubt is conditioned and conceptual.',
      },
      2: {
        trapName: 'Cartesian Anachronism',
        whyTempting: 'Doubt plays a famous role in Descartes.',
        refutation: 'Nāgārjuna deconstructs doubt rather than grounding an ego-substance in it.',
      },
      3: {
        trapName: 'Pyrrhonian Collapse',
        whyTempting: 'Madhyamaka is often compared to Pyrrhonism.',
        refutation: 'Madhyamaka uses emptiness soteriologically to end kleśas, not merely suspend judgment indefinitely.',
      },
    },
  },
  {
    id: 'madh-q159',
    number: 159,
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    topic: 'MMK 24.8–9 Distinction of Two Truths',
    sourceAnchor: 'Nāgārjuna, MMK 24.8–9',
    stem: 'What severe pedagogical consequence does Nāgārjuna attach in MMK 24.9 to failing to understand the distinction (vibhāga) between the Two Truths?',
    options: [
      'One becomes a king automatically.',
      'One fails to understand the profound reality (tattva) in the Buddha’s teaching—falling into either eternalist literalism or nihilism.',
      'One loses the ability to memorize Sanskrit grammar.',
      'One achieves liberation faster by ignoring the distinction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 24.9 warns: "Those who do not understand the distinction between these two truths do not understand the profound reality in the Buddha’s teaching"—because conflating them either projects svabhāva onto convention or nihilistically erases convention using ultimate truth.',
    teachingTakeaway:
      'The Two Truths distinction is not scholastic hair-splitting; MMK 24.9 makes it the threshold of understanding Buddhism.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrelevant Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      2: {
        trapName: 'Irrelevant Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      3: {
        trapName: 'Anti-Hermeneutic Error',
        whyTempting: 'Non-duality fans often skip distinctions.',
        refutation: 'MMK 24.9 explicitly insists *knowing the distinction* is mandatory.',
      },
    },
  },
  {
    id: 'madh-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī Critique of Alcohol, Gambling & Exploitation',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī Ch. 2 & Ch. 4',
    stem: 'In Ratnāvalī, how does Nāgārjuna advise the king regarding intoxicants, gambling, and royal taxation?',
    options: [
      'He encourages heavy alcohol sales to boost state tax revenue.',
      'He argues royal morality is irrelevant so long as Vedic priests chant.',
      'He urges avoiding intoxicants and gambling (which erode clear mindfulness and ruin families), appointing incorruptible ministers, and levying fair, compassionate taxes.',
      'He endorses conquering neighbors to fund hospitals.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnāvalī Ch. 2 and Ch. 4 combine classical Buddhist śīla (renouncing alcohol and gambling) with concrete administrative ethics: appointing honest officials, avoiding predatory taxation, and resolving conflicts non-violently.',
    teachingTakeaway:
      'Ratnāvalī connects personal mindfulness/restraint directly to institutional integrity.',
    distractorAnalysis: {
      0: {
        trapName: 'Cynical Fiscal Policy',
        whyTempting: 'Common realpolitik policy.',
        refutation: 'Nāgārjuna explicitly warns against destructive revenue.',
      },
1: {
        trapName: 'Ritualism Trap',
        whyTempting: 'None.',
        refutation: 'Buddhism rejects substituting ritual chanting for ethical rule.',
      },
      3: {
        trapName: 'Imperialist Contradiction',
        whyTempting: 'None.',
        refutation: 'Ratnāvalī counsels non-aggression and peace.',
      },
    },
  },
  {
    id: 'madh-q161',
    number: 161,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Two Truths & The Three Marks / 32 Major Marks (Ratnāvalī 2)',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 2.75–100',
    stem: 'In Ratnāvalī Chapter 2, how does Nāgārjuna explain the origin of a Buddha’s 32 physical marks (mahāpuruṣa-lakṣaṇas)?',
    options: [
      'As the karmic ripening of concrete ethical actions performed over countless lives—such as speaking truthfully, reconciling enemies, protecting frightened beings, and giving generously—showing ethics produces tangible conventional excellence without svabhāva.',
      'As permanent cosmic crystals embedded in space.',
      'As genetic inheritance from a royal caste lineage.',
      'As optical illusions projected solely by Māra.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ratnāvalī 2.75–100 pairs each of the Buddha’s marks with specific compassionate deeds (e.g., non-violence, truth-telling, medical care, keeping promises), reinforcing that emptiness never diminishes conventional ethical causation.',
    teachingTakeaway:
      'Ratnāvalī 2 makes bodhisattva character-ethics visible down to the somatic fruit of virtues.',
    distractorAnalysis: {
1: {
        trapName: 'Essentialist Fabrication',
        whyTempting: 'None.',
        refutation: 'Marks are conditioned fruits of karma, not permanent crystals.',
      },
      2: {
        trapName: 'Caste Essentialism',
        whyTempting: 'None.',
        refutation: 'Buddhism attributes Buddhahood to moral-spiritual deeds, never caste birth.',
      },
      3: {
        trapName: 'Māra Confusion',
        whyTempting: 'None.',
        refutation: 'They are rūpakāya fruits of puṇyasaṃbhāra.',
      },
    },
  },
  {
    id: 'madh-q162',
    number: 162,
    tier: 'Expert',
    subfield: 'two-truths-ethics',
    topic: 'Tsongkhapa vs. Gorampa on Two Truths & Ultimate Analysis',
    sourceAnchor: 'Candrakīrti, MA 6.23–28; BCA 9.2 (later Tibetan debate roots)',
    stem: 'Which tension inside Indian Madhyamaka texts (specifically Candrakīrti’s MA 6.23–28 vs. Śāntideva’s BCA 9.2) fueled the monumental Tibetan debate between Rangtong masters like Tsongkhapa and Gorampa?',
    options: [
      'Whether Nāgārjuna was born in India or Tibet.',
      'Whether ultimate truth (emptiness) is accessible conceptually via valid inferential cognition (Tsongkhapa’s reading of MMK/MA) or wholly beyond conceptual intellect so that even inferential concepts remain inside saṃvṛti (Gorampa’s reading of BCA 9.2).',
      'Whether Madhyamaka accepts an eternal Creator-God.',
      'Whether Ratnāvalī was written in Pāli.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Grounded directly in Indian tensions between Candrakīrti’s logical analyses (MA 6) and Śāntideva’s BCA 9.2 ("buddher agocaraḥ tattvam"), Tsongkhapa argued conceptual inference validly realizes emptiness (its *object* is ultimate, though the *cognition* is conceptual), whereas Gorampa/Sakya scholars stressed that all conceptual constructs fall short of the ultimate beyond four extremes.',
    teachingTakeaway:
      'Great Tibetan schisms trace directly back to subtle textual tensions inside Candrakīrti and Śāntideva themselves.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrelevant Geography',
        whyTempting: 'None.',
        refutation: 'Both agree Nāgārjuna was Indian.',
      },
      2: {
        trapName: 'Theistic Interpolation',
        whyTempting: 'None.',
        refutation: 'Both reject Creator-God completely.',
      },
      3: {
        trapName: 'Language Confusion',
        whyTempting: 'None.',
        refutation: 'Ratnāvalī was composed in Sanskrit.',
      },
    },
  },
  {
    id: 'madh-q163',
    number: 163,
    tier: 'Basic',
    subfield: 'catuskoti-negation-logic',
    topic: 'Meaning of "No Fifth Possibility" Beyond Catuṣkoṭi',
    sourceAnchor: 'MMK 22.11, 25.17–18; Prasannapadā Ch. 25',
    stem: 'In Madhyamaka dialectic, after all four corners of the catuṣkoṭi are negated regarding an intrinsic essence, what happens next?',
    options: [
      'A fifth mystical essence called "The Unnamable Void-Substance" is affirmed.',
      'One reverts immediately to corner #1 (eternalism).',
      'Conceptual fabrication (prapañca) comes to rest without positing any fifth intrinsic stance, leaving phenomena free for conventional dependent designation.',
      'Logical inference ceases to work even for everyday fire and smoke.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because the catuṣkoṭi already covers affirmation, negation, conjunction, and joint denial, there is no fifth metaphysical corner; rejecting all four silences essentialist proliferation (prapañcopaśama) while leaving conventional vyavahāra intact.',
    teachingTakeaway:
      'There is no "fifth koṭi"—exhausting the four corners empties essentialism cleanly.',
    distractorAnalysis: {
      0: {
        trapName: 'Fifth-Koṭi Mystification',
        whyTempting: 'Popular books often invent a transcendent 5th realm.',
        refutation: 'MMK 13.8 and 22.11 block turning silence/emptiness into a fifth metaphysical entity.',
      },
1: {
        trapName: 'Relapse Error',
        whyTempting: 'None.',
        refutation: 'Corner #1 was already refuted.',
      },
      3: {
        trapName: 'Anti-Empirical Nihilism',
        whyTempting: 'None.',
        refutation: 'Conventional smoke-to-fire inference continues operating normally.',
      },
    },
  },
  {
    id: 'madh-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'Paryudāsa Example in Classical Sanskrit Grammar',
    sourceAnchor: 'Prasannapadā Ch. 1; Pāṇinian Grammar',
    stem: 'Which English pair best illustrates the classical Sanskrit distinction between paryudāsa-pratiṣedha (implicative negation) and prasajya-pratiṣedha (non-implicative negation)?',
    options: [
      '"Cause and effect" vs. "Whole and part."',
      '"Hot and cold" vs. "Wet and dry."',
      '"Past and future" vs. "Present."',
      '"Bring a non-Brahmin" (implying a person of another varṇa: paryudāsa) vs. "The Brahmin does not drink liquor" (pure prohibition implying no substitute drink: prasajya).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Classical Sanskrit commentators use "abrāhmaṇam ānaya" ("bring a non-Brahmin"—paryudāsa, affirming a person outside the Brahmin category) vs. "brāhmaṇo na surāṃ pibet" ("a Brahmin should not drink liquor"—prasajya, simply canceling the drinking without affirming drinking something else).',
    teachingTakeaway:
      'This classic Sanskrit grammarian example makes prasajya vs. paryudāsa unforgettable.',
    distractorAnalysis: {
0: {
        trapName: 'Ontological Relatives',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      1: {
        trapName: 'Physical Opposites Mix-Up',
        whyTempting: 'Contrasting pairs.',
        refutation: 'Not examples of the two negation scopes.',
      },
      2: {
        trapName: 'Temporal Categories',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q165',
    number: 165,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'Why MMK 1.1 Uses Prasajya Across All Four Lemmas',
    sourceAnchor: 'Prasannapadā Ch. 1 on MMK 1.1',
    stem: 'Why must *each* of the four clauses in MMK 1.1 ("not from self, not from other, not from both, not without cause") be read as prasajya negation rather than paryudāsa?',
    options: [
      'Because Sanskrit poetry forbids four paryudāsa verbs in one meter.',
      'Because reading "not from self" as paryudāsa would imply "therefore from other," trapping Nāgārjuna into contradicting his very next clause ("not from other")!',
      'Because "without cause" is actually affirmed by Nāgārjuna.',
      'Because paryudāsa applies only to physical matter.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If "not from self" implicitly affirmed "from other" (paryudāsa), MMK 1.1 would contradict itself as soon as it said "nor from another"! Reading all four as external prasajya cancellations clears every essentialist option sequentially without contradiction.',
    teachingTakeaway:
      'MMK 1.1 is internally consistent *only* because all four negations are prasajya.',
    distractorAnalysis: {
0: {
        trapName: 'Prosody Myth',
        whyTempting: 'Āryā/anuṣṭubh meter constraints.',
        refutation: 'The constraint is logical consistency, not poetic meter.',
      },
      2: {
        trapName: 'Causeless Affirmation Error',
        whyTempting: 'None.',
        refutation: 'MMK 1.1 explicitly negates "ahetutaḥ" ("without cause").',
      },
      3: {
        trapName: 'Arbitrary Scope',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q166',
    number: 166,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Westerhoff’s Non-Foundationalist Semantics of Svabhāva',
    sourceAnchor: 'Jan Westerhoff (2009), Nāgārjuna’s Madhyamaka',
    stem: 'In Jan Westerhoff’s contemporary analytic reconstruction of Nāgārjuna, how are the seemingly conflicting usages of svabhāva ("essence-svabhāva" vs. "emptiness as ultimate nature") and the catuṣkoṭi reconciled?',
    options: [
      'By claiming Nāgārjuna contradicted himself due to multiple historical authors.',
      'By reducing Madhyamaka to classical Nyāya realism.',
      'By distinguishing ontological svabhāva ("substance-svabhāva," which nothing possesses) from semantic/epistemic absolute-svabhāva ("things’ ultimate nature is lacking substance-svabhāva"), and reading negative catuṣkoṭis via presupposition-canceling external negation.',
      'By translating śūnyatā as "physical vacuum."',
    ],
    correctIndex: 2,
    correctExplanation:
      'Westerhoff distinguishes "essence-svabhāva" (which nothing has), "substance-svabhāva" (akṛtrima/nirapekṣa, which nothing has), and Candrakīrti’s figurative "absolute-svabhāva" (simply the fact of emptiness), while using presupposition-canceling external negation (prasajya) to keep catuṣkoṭis classically consistent.',
    teachingTakeaway:
      'Analytic taxonomy of *svabhāva* senses resolves apparent verbal tensions between MMK 15 and Prasannapadā 15.',
    distractorAnalysis: {
      0: {
        trapName: 'Fragmentation Myth',
        whyTempting: 'Some older scholarship split Nāgārjunas.',
        refutation: 'Westerhoff defends a unified philosophical reading of MMK and VV.',
      },
1: {
        trapName: 'Nyāya Reduction',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Crude Vacuum Translation',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q167',
    number: 167,
    tier: 'Basic',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Relation of Āryadeva to Nāgārjuna',
    sourceAnchor: 'Āryadeva, Catuḥśataka; Traditional Indo-Tibetan Lineage',
    stem: 'What was Āryadeva’s historical and doctrinal relationship to Nāgārjuna?',
    options: [
      'He was Nāgārjuna’s fiercest Nyāya opponent.',
      'He founded the Yogācāra school in Gandhāra.',
      'He was Candrakīrti’s student in the 7th century.',
      'He was Nāgārjuna’s foremost direct disciple and co-founder of Madhyamaka, whose Catuḥśataka and Śataśāstra became foundational texts alongside MMK in both India and East Asia.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Active in the 3rd century CE, Āryadeva was Nāgārjuna’s chief successor; his Catuḥśataka (commented on by Dharmapāla and Candrakīrti) and Śataśāstra (one of China’s Three Treatises of Sanlun) systematized Madhyamaka polemics against non-Buddhist schools.',
    teachingTakeaway:
      'In both Indo-Tibetan and Chinese Sanlun canons, Nāgārjuna and Āryadeva stand together as the twin patriarchs of Madhyamaka.',
    distractorAnalysis: {
      0: {
        trapName: 'Adversary Inversion',
        whyTempting: 'None.',
        refutation: 'Āryadeva was Nāgārjuna’s closest heir.',
      },
1: {
        trapName: 'School Error',
        whyTempting: 'Asaṅga/Vasubandhu founded Yogācāra in Gandhāra.',
        refutation: 'Āryadeva is pure Madhyamaka.',
      },
      2: {
        trapName: '400-Year Chronological Flip',
        whyTempting: 'Candrakīrti wrote a commentary on Catuḥśataka.',
        refutation: 'Candrakīrti lived ~400 years *after* Āryadeva.',
      },
    },
  },
  {
    id: 'madh-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'The "Three Treatises" of Chinese Sanlun Madhyamaka',
    sourceAnchor: 'Kumārajīva (T1564, T1568, T1569)',
    stem: 'Which three Indian Madhyamaka treatises translated by Kumārajīva formed the basis of East Asian Sanlun ("Three Treatises") Buddhism?',
    options: [
      'Mūlamadhyamakakārikā (Zhonglun), Dvādaśamukhaśāstra (Twelve Gates), and Āryadeva’s Śataśāstra (Bailun).',
      'Abhidharmakośa, Viṃśatikā, and Pramāṇavārttika.',
      'Madhyamakāvatāra, Bodhicaryāvatāra, and Tarkajvālā.',
      'Kathāvatthu, Visuddhimagga, and Milindapañha.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kumārajīva’s early 5th-century translations of MMK (with Piṅgala’s commentary), Dvādaśamukha (attributed to Nāgārjuna), and Āryadeva’s Śataśāstra formed the canonical Sanlun trio that profoundly shaped Chinese, Korean, and Japanese Buddhism.',
    teachingTakeaway:
      'East Asian Madhyamaka drew directly from Nāgārjuna + Āryadeva via Kumārajīva *prior* to the Indian Buddhapālita–Bhāviveka–Candrakīrti schism.',
    distractorAnalysis: {
1: {
        trapName: 'Abhidharma/Yogācāra/Pramāṇa Mix',
        whyTempting: 'Three major Vasubandhu/Dharmakīrti works.',
        refutation: 'None are Madhyamaka Sanlun texts.',
      },
      2: {
        trapName: 'Later Tibetan Canon List',
        whyTempting: 'Three towering later Indian Madhyamaka texts.',
        refutation: 'These postdated Kumārajīva and became central in Tibet rather than early Chinese Sanlun.',
      },
      3: {
        trapName: 'Theravāda Trio',
        whyTempting: 'Famous Pāli works.',
        refutation: 'Not Madhyamaka.',
      },
    },
  },
  {
    id: 'madh-q169',
    number: 169,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Trairūpya Requirements & Svātantrika Method',
    sourceAnchor: 'Bhāviveka, Prajñāpradīpa Ch. 1; Dignāga, Pramāṇasamuccaya',
    stem: 'Under Dignāga’s trairūpya ("three marks of a valid reason") adopted by Bhāviveka, why was stating an example (dṛṣṭānta) like "consciousness" (caitanyavat) mandatory in Bhāviveka’s syllogism?',
    options: [
      'To prove consciousness has eternal svabhāva.',
      'To appeal to poetic emotion.',
      'To satisfy the positive concomitance (anvaya / sapakṣa) and negative concomitance (vyatireka / vipakṣa) criteria showing that "existing" accompanies "not arising from self" in an agreed instance.',
      'To bypass the Two Truths altogether.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Dignāga’s formal logic, a valid reason (hetu) must (1) reside in the subject (pakṣadharmatā), (2) occur in similar cases (sapakṣa, corroborated by dṛṣṭānta), and (3) be absent in dissimilar cases (vipakṣa). Bhāviveka insisted Buddhapālita’s bare reductio lacked these formal conditions.',
    teachingTakeaway:
      'Bhāviveka tried to make Madhyamaka fully compliant with Dignāga’s cutting-edge 6th-century logical standards.',
    distractorAnalysis: {
      0: {
        trapName: 'Essentialist Consciousness Trap',
        whyTempting: 'Consciousness appears as the example.',
        refutation: 'It illustrates "existing yet not arising from self," not eternal svabhāva.',
      },
1: {
        trapName: 'Rhetorical Reduction',
        whyTempting: 'None.',
        refutation: 'Dṛṣṭānta in Dignāga is a formal logical corroboration, not ornament.',
      },
      3: {
        trapName: 'Anti-Two-Truths Error',
        whyTempting: 'None.',
        refutation: 'Bhāviveka’s paramārthataḥ explicitly preserves the Two Truths.',
      },
    },
  },
  {
    id: 'madh-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Critique of Candrakīrti’s Predecessor Buddhapālita on "Because They Exist"',
    sourceAnchor: 'Prasannapadā Ch. 1 (analyzing Bhāviveka’s hetu "sattvāt")',
    stem: 'In Prasannapadā Ch. 1, what second logical flaw (beyond āśrayāsiddha) does Candrakīrti expose in Bhāviveka’s reason "because they exist" (sattvāt / vidyamānatvāt) and example "like consciousness"?',
    options: [
      'Nothing exists even conventionally.',
      'Dignāga forbade the word "consciousness" in syllogisms.',
      'Consciousness is completely non-existent even conventionally.',
      'The reason "existing" is itself ambiguous/unestablished across the two parties (if "existing with svabhāva," Bhāviveka rejects it; if "existing conventionally," the Sāṃkhya realist rejects non-self-production), rendering the reason contradictory or inconclusive (viruddha / anaikāntika) under Dignāga’s rules.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Candrakīrti presses Dignāga’s rules relentlessly: not only is Bhāviveka’s *subject* unestablished (āśrayāsiddha), his *reason* ("because they exist") and *example* ("consciousness") suffer the identical ontological split—since Sāṃkhya holds consciousness arises from prakṛti (self-production!), making Bhāviveka’s example unestablished for the opponent (sādhyavikala)!',
    teachingTakeaway:
      'Candrakīrti systematically checks Subject (pakṣa), Reason (hetu), AND Example (dṛṣṭānta)—and shows all three fail Dignāga’s ubhayasiddha rule!',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'None.',
        refutation: 'Candrakīrti accepts conventional existence.',
      },
1: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Extreme Denial',
        whyTempting: 'None.',
        refutation: 'Candrakīrti accepts consciousness conventionally.',
      },
    },
  },
  {
    id: 'madh-q171',
    number: 171,
    tier: 'Basic',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Source of the Chariot Simile Before Candrakīrti',
    sourceAnchor: 'Vajirā Sutta (SN 5.10); Milindapañha; Madhyamakāvatāra 6.150–165',
    stem: 'Which early Buddhist text’s famous chariot analogy did Candrakīrti cite and systematically expand into his Sevenfold Chariot Analysis in Madhyamakāvatāra 6?',
    options: [
      'The canonical Vajirā Sutta (SN 5.10) and Milindapañha ("just as ‘chariot’ is designated in dependence on parts, so ‘being’ is designated on the aggregates").',
      'The Bhagavad Gītā’s chariot of Arjuna and Kṛṣṇa.',
      'The Rgveda hymn to Indra’s chariot.',
      'Plato’s Phaedrus winged chariot myth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Madhyamakāvatārabhāṣya on 6.150–165, Candrakīrti explicitly quotes the canonical sūtra verse of the bhikkhunī Vajirā (SN 5.10)—"Just as on account of assembled parts the word ‘chariot’ occurs, so when aggregates exist there is the convention ‘sentient being’"—extending it into a rigorous sevenfold analytical proof.',
    teachingTakeaway:
      'Candrakīrti’s Sevenfold Chariot Analysis directly deepens an early Nikāya sutta simile.',
    distractorAnalysis: {
1: {
        trapName: 'Gītā Chariot Confusion',
        whyTempting: 'Another famous Indian chariot.',
        refutation: 'Gītā’s chariot teaches Ātman immortality, the opposite of Vajirā Sutta.',
      },
      2: {
        trapName: 'Vedic Confusion',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
      3: {
        trapName: 'Comparative Distractor',
        whyTempting: 'Famous Western chariot.',
        refutation: 'Not Candrakīrti’s source.',
      },
    },
  },
  {
    id: 'madh-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Why Candrakīrti Rejects Sāṃkhya vs. Buddhist "Both" & "Causeless" Production',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.98–103',
    stem: 'How does Candrakīrti concisely dispose of the third ("both self and other") and fourth ("without cause") corners of production in Madhyamakāvatāra 6.98–103?',
    options: [
      'He accepts "without cause" as conventional truth.',
      '"Both" (held by Jains in certain contexts) merely accumulates the already-refuted defects of self and other; "without cause" (held by Cārvāka materialists) implies anything could arise anywhere at any time—like crows growing peacock feathers—and renders human effort fruitless.',
      'He praises Cārvāka causelessness as close to nirvāṇa.',
      'He delegates those two corners to Bhāviveka.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MA 6.98–103 notes that "both" inherits both fatal flaws already exposed, while causelessness (ahetutaḥ) destroys empirical regularity completely (anything could produce anything, making farming or spiritual practice pointless).',
    teachingTakeaway:
      'Candrakīrti pairs each corner in MA 6 with real Indian schools: Sāṃkhya (self), Abhidharma/Nyāya (other), Jainism (both), Cārvāka (causeless).',
    distractorAnalysis: {
      0: {
        trapName: 'Causeless Convention Error',
        whyTempting: 'None.',
        refutation: 'Conventional truth is *dependent* origination, never causeless.',
      },
      2: {
        trapName: 'Cārvāka Alignment Myth',
        whyTempting: 'None.',
        refutation: 'Candrakīrti refutes Cārvāka thoroughly.',
      },
      3: {
        trapName: 'Delegation Fabrication',
        whyTempting: 'None.',
        refutation: 'Candrakīrti refutes all four himself in MA 6.',
      },
    },
  },
  {
    id: 'madh-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'The Four Worldly Pramāṇas in Prasannapadā Ch. 1',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1 (end)',
    stem: 'Which four conventional epistemic instruments does Candrakīrti endorse as sufficient for worldly life at the close of Prasannapadā Chapter 1?',
    options: [
      'Vedic śruti, smṛti, intuition, and authority of kings.',
      'Yogic intuition, astral vision, clairaudience, and svasaṃvedana.',
      'Perception and inference only (identical to Dignāga).',
      'Perception (pratyakṣa), inference (anumāna), reliable testimony (āgama), and analogy (upamāna).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Rejecting Dignāga’s reduction to two svalakṣaṇa/sāmānyalakṣaṇa instruments, Candrakīrti adopts the fourfold worldly list—pratyakṣa, anumāna, āgama, and upamāna—purely as mutually dependent conventional tools (per VV 46–51).',
    teachingTakeaway:
      'Candrakīrti adopts the classical fourfold pramāṇa list *without* Nyāya’s foundationalist svabhāva ontology.',
    distractorAnalysis: {
0: {
        trapName: 'Dharmaśāstra List',
        whyTempting: 'Hindu legal sources.',
        refutation: 'Irrelevant to Candrakīrti.',
      },
      1: {
        trapName: 'Supernormal Powers Mix-Up',
        whyTempting: 'Buddhist abhijñās.',
        refutation: 'Not the four worldly pramāṇas.',
      },
      2: {
        trapName: 'Dignāga Identity Error',
        whyTempting: 'Most Buddhist texts follow Dignāga’s 2 pramāṇas.',
        refutation: 'Candrakīrti famously breaks with Dignāga here.',
      },
    },
  },
  {
    id: 'madh-q174',
    number: 174,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of Dignāga’s "Self-Cognizing" Pratyakṣa Definition',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'Why does Candrakīrti mock Dignāga’s etymology of "pratyakṣa" ("lying upon each sense organ," prati + akṣa) in Prasannapadā Chapter 1?',
    options: [
      'Because Dignāga defines pratyakṣa etymologically via sense organs (akṣa) yet insists its true object is an ineffable momentary svalakṣaṇa—whereas ordinary Sanskrit calls *objects* directly before the eyes (like a pot) pratyakṣa ("manifest") too, exposing Dignāga’s revisionism.',
      'Because Candrakīrti argues pots and visible objects are not perceived at all.',
      'Because Candrakīrti rejects Sanskrit etymology altogether.',
      'Because Dignāga thought "akṣa" meant chariot wheel.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a celebrated grammatical tour de force in Prasannapadā Ch. 1, Candrakīrti points out that in everyday Sanskrit both cognitions and directly present objects ("the pot is pratyakṣa") are called direct/manifest—meaning Dignāga’s restrictive definition violates worldly convention while trying to privilege bare momentary particulars.',
    teachingTakeaway:
      'Even in Sanskrit grammar, Candrakīrti defends ordinary worldly usage (lokaprasiddha) against Dignāga’s essentialist epistemology.',
    distractorAnalysis: {
1: {
        trapName: 'Direct-Perception Denial Error',
        whyTempting: 'None.',
        refutation: 'Candrakīrti affirms perceiving pots directly conventionally.',
      },
      2: {
        trapName: 'Anti-Grammar Myth',
        whyTempting: 'None.',
        refutation: 'Candrakīrti is an accomplished Pāṇinian grammarian.',
      },
      3: {
        trapName: 'Pun Distractor',
        whyTempting: 'Akṣa literally can mean axle/die/sense-organ in Sanskrit!',
        refutation: 'Candrakīrti’s critique turns on *prati + akṣa* meaning "toward/before the eye," not chariot axles.',
      },
    },
  },
  {
    id: 'madh-q175',
    number: 175,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Author & Monastic Context of Śāntideva',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra & Śikṣāsamuccaya (8th c. Nālandā)',
    stem: 'In which historical milieu did Śāntideva compose the Bodhicaryāvatāra and Śikṣāsamuccaya?',
    options: [
      '1st-century BCE Sri Lanka during the Pāli canon commitment to writing.',
      'Late 7th–early 8th century CE India (traditionally Nālandā), shortly after Candrakīrti and Dharmakīrti, synthesizing Prāsaṅgika Madhyamaka with bodhisattva devotional praxis.',
      '15th-century Tibet under Tsongkhapa.',
      '20th-century Japan inside the Kyoto School.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Active c. 685–763 CE at Nālandā (or South/Eastern India before Nālandā), Śāntideva inherited both Candrakīrti’s Prāsaṅgika method and Dignāga–Dharmakīrti’s sharp epistemological challenge, addressing Yogācāra svasaṃvedana directly in BCA Ch. 9.',
    teachingTakeaway:
      'Knowing Śāntideva postdates Candrakīrti and Dharmakīrti explains why BCA 9 targets mature pramāṇa-Yogācāra arguments.',
    distractorAnalysis: {
      0: {
        trapName: '700-Year Early Anachronism',
        whyTempting: 'None.',
        refutation: 'Early Theravāda predates Śāntideva by centuries.',
      },
      2: {
        trapName: 'Tibetan Displacement',
        whyTempting: 'Śāntideva is massively influential in Tibet.',
        refutation: 'He was an Indian Sanskrit master, later translated into Tibetan.',
      },
      3: {
        trapName: 'Modern Anachronism',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Bodhicitta’s Two Aspects in BCA Ch. 1',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 1.15–16',
    stem: 'What distinction does Śāntideva introduce in Bodhicaryāvatāra 1.15–16 regarding bodhicitta (the awakening mind) that shapes his entire ethical program?',
    options: [
      'Bodhicitta of wealth vs. bodhicitta of austerity.',
      'Male bodhicitta vs. female bodhicitta.',
      'Aspiring bodhicitta (bodhipraṇidhicitta—wishing to go) versus engaged bodhicitta (bodhiprasthānacitta—actually setting out on the bodhisattva path of vows and deeds).',
      'Sāṃkhya bodhicitta vs. Nyāya bodhicitta.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BCA 1.15–16 famously compares aspiring bodhicitta (praṇidhi) to wishing to travel and engaged bodhicitta (prasthāna) to actually walking the path via bodhisattva ethical training—preparing the ground for Ch. 8’s active exchange and Ch. 9’s wisdom.',
    teachingTakeaway:
      'Aspiration without action differs radically from engaged bodhisattva commitment.',
    distractorAnalysis: {
      0: {
        trapName: 'Invented Pair',
        whyTempting: 'None.',
        refutation: 'Not BCA 1.15–16.',
      },
1: {
        trapName: 'Gender Fabrication',
        whyTempting: 'None.',
        refutation: 'Completely false.',
      },
      3: {
        trapName: 'Wrong Schools',
        whyTempting: 'None.',
        refutation: 'Bodhicitta is uniquely Mahāyāna Buddhist.',
      },
    },
  },
  {
    id: 'madh-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.15–16 "Who Sees Whom?" Critique of Mind-Only',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.15–16',
    stem: 'In BCA 9.15–16, when a Yogācāra interlocutor insists "Consciousness perceives itself, so mind exists independently of external objects," what structural contradiction does Śāntideva point out?',
    options: [
      'A single cognition cannot be divided into perceiver and perceived without destroying its alleged unity; and if mind is non-different from its illusion-objects, it cannot be an intrinsically real witness standing apart from illusion.',
      'Consciousness is made of earth and water.',
      'Only eternal Ātman perceives consciousness.',
      'Perception never occurs even conventionally.',
    ],
    correctIndex: 0,
    correctExplanation:
      'BCA 9.15–18 presses the action-agent impossibility: one single thing cannot simultaneously function as subject, object, and act of cognition (just as a sword cannot cut its own edge). If mind is non-dual from illusory forms, it shares their emptiness.',
    teachingTakeaway:
      'Non-duality of subject and object cuts against Yogācāra realism: you cannot drop the object and keep an intrinsically real subject.',
    distractorAnalysis: {
      1: {
        trapName: 'Cārvāka Materialism',
        whyTempting: 'Cārvāka derives mind from 4 elements.',
        refutation: 'Śāntideva is not a Cārvāka materialist.',
      },
      2: {
        trapName: 'Vedānta Witness Trap',
        whyTempting: 'Advaita posits a witness-Ātman.',
        refutation: 'Refuted by Śāntideva in BCA 9.60–74.',
      },
      3: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Śāntideva affirms conventional perception.',
      },
    },
  },
  {
    id: 'madh-q178',
    number: 178,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.26 Critique of Sahopalambhaniyama (Co-Apprehension)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.26–31 & Pañjikā',
    stem: 'How does Śāntideva (as unpacked in Prajñākaramati’s Pañjikā) address Dharmakīrti’s famous sahopalambhaniyama ("necessity of simultaneous apprehension of blue and awareness of blue proves they are non-distinct mind")?',
    options: [
      'He accepts Dharmakīrti’s proof that mind-only is ultimate truth.',
      'He argues that even if blue and awareness arise together dependently—or even if conventional awareness lacks self-splitting—simultaneous co-appearance establishes *mutual dependence* (hence emptiness of both), never intrinsic existence of awareness without external objects.',
      'He claims blue exists permanently even when unperceived.',
      'He replies that blue is heard by the ear.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Candrakīrti’s parity principle, Śāntideva refuses Yogācāra’s asymmetric inference from co-apprehension to mind-only realism: if blue and awareness are inseparably bound together, neither possesses intrinsic independent svabhāva—both are equally empty conventionally arisen phenomena (BCA 9.26–31).',
    teachingTakeaway:
      'Co-dependence between mind and blue proves *emptiness of both*, not *idealism of mind*!',
    distractorAnalysis: {
      0: {
        trapName: 'Yogācāra Capitulation',
        whyTempting: 'Sahopalambhaniyama is Dharmakīrti’s signature idealistic proof.',
        refutation: 'Śāntideva is refuting Dharmakīrti/Yogācāra here, not joining them.',
      },
      2: {
        trapName: 'Direct-Realist Essentialism',
        whyTempting: 'None.',
        refutation: 'Madhyamaka rejects permanent mind-independent essences too.',
      },
      3: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
    },
  },
  {
    id: 'madh-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 9 Prior Entity (Pūrvaparīkṣā)',
    sourceAnchor: 'Nāgārjuna, MMK 9.1–12',
    stem: 'In MMK Chapter 9 ("Examination of the Prior Entity"), what Pudgalavāda/Sāṃkhya-like hypothesis does Nāgārjuna refute?',
    options: [
      'The hypothesis that karma depends on intention.',
      'The hypothesis that nirvāṇa is peaceful.',
      'The hypothesis that an enduring subject/person exists *prior* to seeing, hearing, and feeling as their pre-existing substratum.',
      'The hypothesis that language is conventional.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 9.1 states the opponent’s view: "Some say an entity (bhāva) exists prior to seeing, hearing, feeling, etc., for how could seeing occur without a pre-existing owner?" Nāgārjuna dismantles this by asking how an entity utterly devoid of seeing/feeling could ever be known or transition into seeing.',
    teachingTakeaway:
      'MMK 9 shows that positing a bare "person" prior to experience leaves an unknowable, causally disconnected ghost.',
    distractorAnalysis: {
0: {
        trapName: 'Accepted Doctrine Trap',
        whyTempting: 'True conventionally.',
        refutation: 'Not the target of MMK 9.',
      },
      1: {
        trapName: 'Accepted Doctrine Trap',
        whyTempting: 'True in MMK.',
        refutation: 'Not the target refuted in MMK 9.',
      },
      3: {
        trapName: 'Accepted Doctrine Trap',
        whyTempting: 'True in MMK.',
        refutation: 'Not the target of MMK 9.',
      },
    },
  },
  {
    id: 'madh-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK Chapter 21 Arising and Dissolution (Sambhavavibhava)',
    sourceAnchor: 'Nāgārjuna, MMK 21.1–21',
    stem: 'In MMK Chapter 21 ("Examination of Origination and Dissolution"), how does Nāgārjuna show that becoming (sambhava) and passing away (vibhava) cannot occur with or without each other intrinsically?',
    options: [
      'Because becoming is eternal while dissolution is an illusion.',
      'Because nothing ever changes even conventionally.',
      'Because dissolution belongs solely to nirvāṇa.',
      'Because becoming and dissolution are mutually contradictory if simultaneous, yet unconnected if separate—destroying any cyclic series (bhavasantati) conceived as intrinsically real.',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 21.1–14 tests whether arising and passing away occur together (contradictory if intrinsic) or separately (impossible, since conditioned things cannot arise without perishability or perish without having arisen), concluding in 21.15–21 that cyclic existence (bhava-santati) is empty of intrinsic links.',
    teachingTakeaway:
      'MMK 21.17–18 explicitly dismantles both eternalism and annihilationism across momentary transitions.',
    distractorAnalysis: {
0: {
        trapName: 'Half-Eternalism Error',
        whyTempting: 'None.',
        refutation: 'Both sambhava and vibhava fail the svabhāva test.',
      },
      1: {
        trapName: 'Eleatic Stasis',
        whyTempting: 'None.',
        refutation: 'Change occurs conventionally via dependent origination.',
      },
      2: {
        trapName: 'Misplaced Term',
        whyTempting: 'Vibhava sounds like cessation.',
        refutation: 'MMK 21 analyzes conditioned arising/destruction, not nirvāṇa.',
      },
    },
  },
  {
    id: 'madh-q181',
    number: 181,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 22.12–16 Tathāgata & The Fourfold/Permanence Limits',
    sourceAnchor: 'Nāgārjuna, MMK 22.12–16',
    stem: 'In MMK 22.15–16, after emptying all intrinsic predicates of the Tathāgata, what profound identity does Nāgārjuna draw between the Tathāgata’s intrinsic nature (svabhāva) and the world (jagat)?',
    options: [
      'The Tathāgata is an eternal creator substance while the world is illusory matter.',
      '"Whatever is the intrinsic nature of the Tathāgata, that is the intrinsic nature of the world: the Tathāgata is without intrinsic nature, and this world is without intrinsic nature"—affirming radical non-duality in emptiness.',
      'The Tathāgata has svabhāva whereas the world lacks it.',
      'Neither Tathāgata nor world appears conventionally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 22.16 is one of the most luminous verses in the entire canon: "tathāgato niḥsvabhāvo niḥsvabhāvam idaṃ jagat"—the Buddha and the cosmos share the exact same ultimate status: utterly without intrinsic essence.',
    teachingTakeaway:
      'MMK 22.16 prevents turning "Buddha" into a surrogate Brahman or cosmic God.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Dualism',
        whyTempting: 'Projects creator-world hierarchy.',
        refutation: 'Directly negated by MMK 22.16.',
      },
      2: {
        trapName: 'Shentong-Like Asymmetry',
        whyTempting: 'Treats Buddha as non-empty and world as empty.',
        refutation: 'MMK 22.16 explicitly asserts *both* are niḥsvabhāva.',
      },
      3: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Both appear conventionally.',
      },
    },
  },
  {
    id: 'madh-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 17–20 The Realist’s "Non-Buddhist Scriptures & Cause" Charge',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 17–20 & 60–64',
    stem: 'In Vigrahavyāvartanī 17–20, the opponent objects: "If there is no svabhāva, how is there any *reason/cause* (hetu) for proving your claim—for a non-existent cause accomplishes nothing!" How does Nāgārjuna respond?',
    options: [
      'By conceding he has no reasons at all and appealing to blind faith.',
      'By adopting Nyāya’s five-member syllogism as ultimate truth.',
      'By noting that his reasoning (hetu) operates within conventional dependent origination (like VV 22’s speech) rather than as an intrinsically real substance, and pointing out the opponent’s own essentialist hetu fails tri-temporal scrutiny.',
      'By asserting reasons exist in past time only.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In VV 60–64 (answering 17–20), Nāgārjuna reiterates that denying svabhāva does not mean asserting total non-existence (abhāva): conventional reasons operate relationally without intrinsic essence, whereas an intrinsically real hetu cannot connect to an already-proven or unproven sādhya.',
    teachingTakeaway:
      'Once again, Nāgārjuna exposes the opponent’s conflation of "empty of svabhāva" with "utterly non-existent."',
    distractorAnalysis: {
      0: {
        trapName: 'Fideist Distortion',
        whyTempting: 'None.',
        refutation: 'VV is packed with analytical reasons.',
      },
1: {
        trapName: 'Nyāya Capitulation',
        whyTempting: 'None.',
        refutation: 'Vaidalya dismantles Nyāya’s 5-member avayavas.',
      },
      3: {
        trapName: 'Sarvāstivāda Distortion',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Vaidalyaprakaraṇa Critique of Dṛṣṭānta (Example)',
    sourceAnchor: 'Nāgārjuna, Vaidalyaprakaraṇa (section on Dṛṣṭānta)',
    stem: 'In Vaidalyaprakaraṇa, how does Nāgārjuna dismantle the Nyāya category of "example/corroborating instance" (dṛṣṭānta, such as kitchen-smoke for hill-fire)?',
    options: [
      'Nyāya forbade using examples in debate.',
      'Examples work only when painted on temple walls.',
      'Kitchen-smoke does not exist even conventionally.',
      'If the example is wholly *identical* to the probandum, it adds nothing new; if wholly *different* from the probandum, it cannot corroborate it; and if partially similar, what establishes the similarity without regress?',
    ],
    correctIndex: 3,
    correctExplanation:
      'Applying identity-vs.-difference exhaustion to Nyāya’s dṛṣṭānta, Vaidalyaprakaraṇa shows that an example cannot intrinsically bridge the unfamiliar thesis unless conventional similarity is accepted without svabhāva.',
    teachingTakeaway:
      'Even empirical examples in logic work via relational convention, not intrinsic identity.',
    distractorAnalysis: {
0: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'Dṛṣṭānta is central to Nyāyasūtra 1.1.25.',
      },
      1: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      2: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Smoke exists conventionally.',
      },
    },
  },
  {
    id: 'madh-q184',
    number: 184,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Comparing VV 29 ("No Thesis") With Candrakīrti’s Viewless Stance',
    sourceAnchor: 'Vigrahavyāvartanī 29; Prasannapadā Ch. 1; Catuḥśataka 16.25',
    stem: 'Which later scholarly nuance best resolves the apparent tension between Nāgārjuna’s "I have no pratijñā" (VV 29) and his willingness to make bold philosophical assertions throughout MMK and Ratnāvalī?',
    options: [
      'In Indian debate theory, pratijñā denotes an assertion positing an intrinsic svabhāva-entity subject to pramāṇa grounding—so Nāgārjuna rejects holding any *svabhāva-committing metaphysical thesis*, while freely making conventional, therapeutic, and reductio claims.',
      'Nāgārjuna changed his mind completely between writing MMK and VV.',
      'VV 29 is meant ironically as a joke.',
      'Nāgārjuna wrote MMK only conventionally and VV never existed.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Consistent across Candrakīrti (Prasannapadā Ch. 1), Āryadeva (CŚ 16.25), and contemporary scholarship (Ruegg, Westerhoff), disclaiming a *pratijñā* specifically disclaims any autonomous essentialist assertion—not conventional speech, ethical counsel (Ratnāvalī), or reductios.',
    teachingTakeaway:
      'Technical debate terminology (pratijñā = autonomous thesis positing intrinsic properties) reconciles VV 29 with the entire Madhyamaka corpus.',
    distractorAnalysis: {
1: {
        trapName: 'Two-Nāgārjunas Fiction',
        whyTempting: 'MMK and VV differ slightly in tone.',
        refutation: 'VV explicitly cites MMK-style emptiness and both share one unified project.',
      },
      2: {
        trapName: 'Flippant Dismissal',
        whyTempting: 'None.',
        refutation: 'VV 29 is the philosophical centerpiece of VV.',
      },
      3: {
        trapName: 'Textual Denial',
        whyTempting: 'None.',
        refutation: 'VV is indisputably authentic.',
      },
    },
  },
  {
    id: 'madh-q185',
    number: 185,
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    topic: 'Meaning of Lokasaṃvṛtisatya in MMK 24.8',
    sourceAnchor: 'Nāgārjuna, MMK 24.8',
    stem: 'In MMK 24.8, Nāgārjuna specifically calls the first of the Two Truths *lokasaṃvṛtisatya*. What does the prefix "loka-" emphasize?',
    options: [
      'A secret caste of brahmins.',
      'Astronomical planetary orbits.',
      'Worldly/everyday conventional consensus and transactional practice.',
      'Permanent cosmic elements.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Loka ("world / ordinary people") underscores that conventional truth is rooted in shared worldly linguistic and practical transactions (lokavyavahāra), laying the foundation for Candrakīrti’s lokaprasiddha principle.',
    teachingTakeaway:
      'MMK 24.8 already uses *lokasaṃvṛtisatya*—"worldly conventional truth"—not "mere private illusion."',
    distractorAnalysis: {
0: {
        trapName: 'Social Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      1: {
        trapName: 'Cosmological Narrowing',
        whyTempting: 'Loka can mean cosmos/world-system.',
        refutation: 'In MMK 24.8–10, loka means worldly human discourse and convention.',
      },
      3: {
        trapName: 'Materialist Error',
        whyTempting: 'Lokāyata is materialism.',
        refutation: 'Loka-saṃvṛti is Buddhist conventionality, not Lokāyata materialism.',
      },
    },
  },
  {
    id: 'madh-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī Critique of Materialistic Heedlessness & Karma Denial',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 1.50–65',
    stem: 'In Ratnāvalī Chapter 1, what twofold error does Nāgārjuna warn against when discussing "neither existence nor non-existence" (astitva / nāstitva)?',
    options: [
      'Believing in karma leads to hell; denying karma leads to heaven.',
      'Only kings should study ontology.',
      'Both views yield immediate Buddhahood.',
      'Wrongly holding "non-existence" (nāstitva) destroys moral fear and leads to bad rebirths, while clinging to intrinsic "existence" (astitva) leads to good rebirths at best without liberating from cyclic existence; transcending both via dependent origination brings liberation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ratnāvalī 1.56–62 gives a crystal-clear soteriological map: nāstitva (denying karma/consequences) yields ruin; astitva (essentialist belief in real self/actions) yields ethical good rebirth (abhyudaya) but still binds; non-dual wisdom beyond both yields niḥśreyasa.',
    teachingTakeaway:
      'Ratnāvalī 1.56–62 maps astitva → abhyudaya, nāstitva → ruin, and beyond-both → niḥśreyasa.',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Inversion',
        whyTempting: 'None.',
        refutation: 'Exact opposite of Ratnāvalī 1.',
      },
1: {
        trapName: 'Elitism Error',
        whyTempting: 'None.',
        refutation: 'Dharma applies universally.',
      },
      2: {
        trapName: 'Syncretism Trap',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Nāgārjuna’s Ratnāvalī Critique of False Philosophies & Sects (Ch. 1–2)',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 1.80–99 & 4.65–88',
    stem: 'In Ratnāvalī Chapter 4 (vv. 65–88), how does Nāgārjuna advise the king to relate to rival religious/philosophical groups—and how does he simultaneously defend Mahāyāna sūtras?',
    options: [
      'He urges generous tolerance and material support for all genuine ascetics and needy citizens regardless of sect, while vigorously defending the Mahāyāna teachings against Śrāvaka detractors as authentic expressions of boundless compassion and emptiness.',
      'He tells the king to violently persecute Śrāvakas and Tīrthikas.',
      'He advises banning all Mahāyāna texts from royal libraries.',
      'He recommends forcing monks to join the royal army.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ratnāvalī 4 exemplifies pluralistic compassionate governance alongside spirited Mahāyāna apologetics: Nāgārjuna counsels the king not to harbor hostility toward Śrāvaka critics (4.80–89) while showing why Mahāyāna’s bodhisattva vow and emptiness belong squarely to Buddhavacana.',
    teachingTakeaway:
      'Ratnāvalī 4 combines one of the earliest defenses of Mahāyāna authenticity with non-sectarian civic welfare.',
    distractorAnalysis: {
1: {
        trapName: 'Intolerance Fabrication',
        whyTempting: 'Some later polemics got heated.',
        refutation: 'Ratnāvalī explicitly promotes universal generosity and non-violence.',
      },
      2: {
        trapName: 'Anti-Mahāyāna Reversal',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna defends Mahāyāna in Ratnāvalī 4.65–95.',
      },
      3: {
        trapName: 'Militarist Absurdity',
        whyTempting: 'None.',
        refutation: 'Ratnāvalī strictly condemns violence.',
      },
    },
  },
  {
    id: 'madh-q188',
    number: 188,
    tier: 'Expert',
    subfield: 'two-truths-ethics',
    topic: 'Candrakīrti on Why "Worldly Truth" Excludes Metaphysical Theories',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.25–35 & 6.166',
    stem: 'Why does Candrakīrti exclude philosophical constructs like Sāṃkhya guṇas, Vaiśeṣika categories, and Dignāga’s svalakṣaṇas from *even* conventional truth (lokasaṃvṛtisatya) in Madhyamakāvatāra 6?',
    options: [
      'Because they were invented outside India.',
      'Because ordinary worldly people never perceive or invoke philosophical abstractions like prakṛti or svalakṣaṇas; those are artificial metaphysical posits generated by speculative analysis that fail *both* ultimate search and ordinary worldly convention (lokaprasiddha).',
      'Because Dignāga and Sāṃkhya agree completely with Prāsaṅgika.',
      'Because only pots made of bronze belong to saṃvṛti.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In MA 6.25–35, Candrakīrti draws a razor-sharp boundary: valid conventional truth is unanalyzed worldly consensus (lokaprasiddha). Speculative constructs invented *by philosophical analysis* (Ātman, Īśvara, Prakṛti, permanent atoms, Dignāgan svalakṣaṇas) have zero conventional standing once refuted.',
    teachingTakeaway:
      'Remember this cardinal Prāsaṅgika rule: metaphysical theories do NOT get a "conventional truth" pass!',
    distractorAnalysis: {
      0: {
        trapName: 'Geographical Myth',
        whyTempting: 'None.',
        refutation: 'All were major Indian traditions.',
      },
      2: {
        trapName: 'False Consensus',
        whyTempting: 'None.',
        refutation: 'Candrakīrti refutes all three.',
      },
      3: {
        trapName: 'Arbitrary Material Error',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'Early Nikāya Precedent for the Catuṣkoṭi',
    sourceAnchor: 'Majjhima Nikāya 72 (Aggivacchagotta Sutta); MMK 25.17–18',
    stem: 'From which earlier canonical tradition did Nāgārjuna inherit the fourfold tetralemma (catuṣkoṭi) negated in MMK 22.11 and 25.17–18?',
    options: [
      'Bhāviveka’s Tarkajvālā.',
      'Aristotle’s Prior Analytics translated under Alexander the Great.',
      'Confucian Analects transmitted along the Silk Road.',
      'The early Nikāya–Āgama avyākata ("unanswered questions") regarding whether the liberated Tathāgata exists, does not exist, both, or neither after death.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In MN 72 (Aggivacchagotta) and SN 44, the Buddha famously rejects all four corners ("reborn, not reborn, both, neither") regarding a liberated Tathāgata, comparing it to asking where an extinguished fire went. Nāgārjuna generalizes this fourfold rejection across MMK.',
    teachingTakeaway:
      'The catuṣkoṭi is deeply rooted in early pre-sectarian Buddhist sutta dialectic (avyākata) and śramaṇa logic (Sañjaya).',
    distractorAnalysis: {
0: {
        trapName: 'Chronological Inversion',
        whyTempting: 'None.',
        refutation: 'Bhāviveka lived centuries after Nāgārjuna.',
      },
      1: {
        trapName: 'Hellenistic Diffusion Myth',
        whyTempting: 'Pyrrho visited Gandhāra and also used a fourfold phrasing.',
        refutation: 'The Pāli Nikāyas and pre-Buddhist śramaṇa records predate Hellenistic contact.',
      },
      2: {
        trapName: 'East Asian Inversion',
        whyTempting: 'None.',
        refutation: 'Indian Buddhism transmitted Madhyamaka to China, not vice versa.',
      },
    },
  },
  {
    id: 'madh-q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'Avoiding Nihilism & Eternalism in MMK 18.8 vs. 18.11',
    sourceAnchor: 'Nāgārjuna, MMK 18.8–11',
    stem: 'How does MMK 18.11 ("Neither unity nor diversity, neither annihilation nor permanence—this is the nectar of the Buddhas’ teaching") clarify the pedagogical progression introduced in MMK 18.8?',
    options: [
      'It cancels the progressive pedagogy of 18.8 by revealing that ultimate reality rejects both eternalism and nihilism beyond conceptual extremes.',
      'It affirms annihilationism as the true nectar.',
      'It teaches that permanence belongs to Buddhahood.',
      'It contradicts MMK’s opening Maṅgalaśloka.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just three verses after 18.8’s graduated pedagogical tetralemma, MMK 18.11 directly echoes the opening Eight Negations ("anekārtham anānārtham anucchedam aśāśvatam"), reminding the reader that the ultimate elixir transcends all essentialist dualities.',
    teachingTakeaway:
      'Reading 18.8 together with 18.9–11 blocks any attempt to freeze 18.8 into flat literal contradictions.',
    distractorAnalysis: {
      1: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'None.',
        refutation: 'Explicitly says *anucchedam* (not annihilation).',
      },
      2: {
        trapName: 'Eternalist Misreading',
        whyTempting: 'None.',
        refutation: 'Explicitly says *aśāśvatam* (not permanence).',
      },
      3: {
        trapName: 'Textual Contradiction Error',
        whyTempting: 'None.',
        refutation: 'MMK 18.11 literally quotes the opening Dedication’s pairs!',
      },
    },
  },
  {
    id: 'madh-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Priest–Garfield "Emptiness Paradox" vs. Tsongkhapa’s Two-Level Resolution',
    sourceAnchor: 'Garfield & Priest (2003); Tsongkhapa, Ocean of Reasoning (Rtsa she ṭīk chen)',
    stem: 'How would a classical Prāsaṅgika like Candrakīrti or Tsongkhapa reply to Garfield and Priest’s claim that "all things have no essence" entails a dialetheic contradiction ("things have the essence of having no essence")?',
    options: [
      'By conceding that Madhyamaka affirms true contradictions in ultimate truth.',
      'By distinguishing "having an intrinsic essence" (svabhāva, denied altogether via prasajya) from "merely being characterized conventionally/negatively as lacking essence" (niḥsvabhāvatā)—so "lacking essence" is not a spooky second-order essence.',
      'By retreating to Bhāviveka’s conventional svalakṣaṇa.',
      'By adopting Yogācāra pariniṣpanna as an unempty essence.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical Prāsaṅgika blocks the Garfield–Priest limit-contradiction by refusing to treat "the fact that X lacks svabhāva" as an intrinsic essence *possessed* by X (śūnyatāśūnyatā): lacking a horn is not a special invisible "horn-of-hornlessness" on a rabbit’s head.',
    teachingTakeaway:
      'The rabbit’s-horn analogy shows why "lacking essence" is not a paradoxical new essence.',
    distractorAnalysis: {
      0: {
        trapName: 'Dialetheic Projection',
        whyTempting: 'That is Garfield & Priest’s own position.',
        refutation: 'Candrakīrti and Tsongkhapa strictly reject true contradictions.',
      },
      2: {
        trapName: 'Camp Confusion',
        whyTempting: 'None.',
        refutation: 'Candrakīrti and Tsongkhapa are Prāsaṅgikas.',
      },
      3: {
        trapName: 'Yogācāra Retreat',
        whyTempting: 'None.',
        refutation: 'Rejected by Prāsaṅgika.',
      },
    },
  },
  {
    id: 'madh-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Critique of Sectarian Pride & Subtle Grasping (CŚ 12)',
    sourceAnchor: 'Āryadeva, Catuḥśataka Ch. 12',
    stem: 'In Catuḥśataka Chapter 12, why does Āryadeva stress that an intelligent seeker should hold the Buddha’s teaching of emptiness strictly without partisan hatred toward others, noting why people fear emptiness?',
    options: [
      'Because debate is forbidden among bodhisattvas.',
      'Because all non-Buddhist systems already teach emptiness.',
      'Because people fear emptiness out of attachment to their cherished ego-views and sectarian dogma, whereas a wise practitioner examines views impartially like testing gold.',
      'Because Āryadeva advises keeping emptiness secret from everyone.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Catuḥśataka 12.1–15 celebrates impartial, unprejudiced inquiry ("even an enemy’s well-spoken word is accepted"), diagnoses fear of emptiness as attachment to ego/dogma, and compares testing Dharma to assaying gold—linking wisdom with ethical equanimity.',
    teachingTakeaway:
      'CŚ 12 models philosophical courage without sectarian animosity.',
    distractorAnalysis: {
0: {
        trapName: 'Anti-Debate Error',
        whyTempting: 'None.',
        refutation: 'Āryadeva himself was one of India’s greatest debaters.',
      },
      1: {
        trapName: 'False Equivalency',
        whyTempting: 'None.',
        refutation: 'CŚ 9–16 systematically refutes non-Buddhist eternalist views.',
      },
      3: {
        trapName: 'Esoteric Secrecy Trap',
        whyTempting: 'Tantric secrecy.',
        refutation: 'CŚ 12 encourages careful discernment of listener readiness, not tantric secrecy.',
      },
    },
  },
  {
    id: 'madh-q193',
    number: 193,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Doxographical Legacy (Tarkajvālā)',
    sourceAnchor: 'Bhāviveka, Madhyamakahṛdayakārikā & Tarkajvālā',
    stem: 'Why is Bhāviveka’s Madhyamakahṛdayakārikā with its autocommentary Tarkajvālā ("Blaze of Reasoning") considered a landmark in wider Indian intellectual history beyond Buddhism?',
    options: [
      'It is one of the earliest systematic Indian philosophical doxographies (alongside Mādhava centuries later), laying out and critiquing Śrāvakayāna, Yogācāra, Sāṃkhya, Vaiśeṣika, Vedānta, Mīmāṃsā, and Jainism in structured chapters.',
      'It is the oldest surviving Sanskrit epic poem about the Buddha’s childhood.',
      'It invented Tibetan script.',
      'It preserved the complete Pāli Tipiṭaka in Sanskrit.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Composed in the 6th century CE, Madhyamakahṛdaya / Tarkajvālā systematically engages nearly every major Indian philosophical school—preserving some of our earliest textual evidence for early Advaita/Vedānta and Mīmāṃsā debates.',
    teachingTakeaway:
      'Bhāviveka pioneered comparative Indian philosophical doxography centuries before Hindu compendia like Sarvadarśanasaṃgraha.',
    distractorAnalysis: {
1: {
        trapName: 'Aśvaghoṣa Confusion',
        whyTempting: 'Buddhacarita is the famous Sanskrit epic.',
        refutation: 'Tarkajvālā is a philosophical treatise, not biography.',
      },
      2: {
        trapName: 'Thonmi Sambhota Mix-Up',
        whyTempting: 'None.',
        refutation: 'Bhāviveka was Indian, 6th c. CE.',
      },
      3: {
        trapName: 'Canonical Fabrication',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q194',
    number: 194,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Śāntarakṣita’s Ekānekaviyoga ("Neither One Nor Many") as Svātantrika Evolution',
    sourceAnchor: 'Śāntarakṣita, Madhyamakālaṃkāra v. 1; Kamalaśīla, Pañjikā',
    stem: 'How does Śāntarakṣita’s Madhyamakālaṃkāra ("Ornament of the Middle Way") carry Bhāviveka’s Svātantrika method forward into the 8th century?',
    options: [
      'By abandoning Dignāgan syllogisms and returning to Buddhapālita.',
      'By formulating the master Dignāgan autonomous inference of "neither one nor many" (ekānekaviyoga)—arguing nothing possesses intrinsic essence because neither a partless singular unity nor a manifold built from such unities is coherent—while adopting Yogācāra conventionally.',
      'By rejecting emptiness in favor of external atomism.',
      'By translating Candrakīrti into Chinese.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Madhyamakālaṃkāra v. 1 states: "All entities taught by ourselves and others lack intrinsic nature in reality, because they have neither a singular nor a manifold nature, like a reflection"—extending Bhāviveka’s svatantra-anumāna tradition while shifting conventional ontology from Sautrāntika to Yogācāra.',
    teachingTakeaway:
      'Śāntarakṣita represents the culminating synthesis of Dharmakīrtian logic, conventional Yogācāra, and Svātantrika Madhyamaka.',
    distractorAnalysis: {
      0: {
        trapName: 'Camp Flip',
        whyTempting: 'None.',
        refutation: 'Śāntarakṣita is the premier Yogācāra-Svātantrika master.',
      },
      2: {
        trapName: 'Atomist Reversal',
        whyTempting: 'Śāntarakṣita uses the anti-atomist argument *to refute* external matter.',
        refutation: 'He rejects external atomism even conventionally.',
      },
      3: {
        trapName: 'Translation Myth',
        whyTempting: 'None.',
        refutation: 'Śāntarakṣita took Madhyamaka to Tibet, not China.',
      },
    },
  },
  {
    id: 'madh-q195',
    number: 195,
    tier: 'Basic',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Works Beyond Prasannapadā & Madhyamakāvatāra',
    sourceAnchor: 'Candrakīrti, Yuktiṣaṣṭikāvṛtti, Śūnyatāsaptativṛtti, Catuḥśatakaṭīkā',
    stem: 'Besides Prasannapadā and Madhyamakāvatāra, which major Madhyamaka texts did Candrakīrti author to consolidate the Prāsaṅgika tradition?',
    options: [
      'Nyāyabindu and Pramāṇavārttika.',
      'Abhidharmakośabhāṣya and Viṃśatikā.',
      'Commentaries on Nāgārjuna’s Yuktiṣaṣṭikā and Śūnyatāsaptati, as well as Āryadeva’s Catuḥśataka (Catuḥśatakaṭīkā).',
      'Madhyamakahṛdayakārikā and Tarkajvālā.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Candrakīrti systematically commented across the foundational Madhyamaka canon: MMK (Prasannapadā), Yuktiṣaṣṭikā, Śūnyatāsaptati, and Āryadeva’s Catuḥśataka—plus his independent masterpiece Madhyamakāvatāra.',
    teachingTakeaway:
      'Candrakīrti’s authority rests on his comprehensive commentarial mastery across Nāgārjuna and Āryadeva.',
    distractorAnalysis: {
0: {
        trapName: 'Dharmakīrti Confusion',
        whyTempting: 'Famous Pramāṇa titles.',
        refutation: 'Written by Dharmakīrti.',
      },
      1: {
        trapName: 'Vasubandhu Confusion',
        whyTempting: 'Famous Yogācāra/Abhidharma titles.',
        refutation: 'Written by Vasubandhu.',
      },
      3: {
        trapName: 'Bhāviveka Confusion',
        whyTempting: 'Madhyamaka titles.',
        refutation: 'Written by Candrakīrti’s rival Bhāviveka.',
      },
    },
  },
  {
    id: 'madh-q196',
    number: 196,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Rejection of Sāṃkhya vs. Yogācāra Creation Without External Objects (MA 6.79–83)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.79–83',
    stem: 'In Madhyamakāvatāra 6.79–83, why does Candrakīrti critique Yogācāra’s reliance on "maturation of mental seeds in ālayavijñāna" to explain how we all hallucinate the same river or mountain without external objects?',
    options: [
      'Because ālayavijñāna was taught by Cārvāka.',
      'Because he affirms Sautrāntika bījas are eternal substances.',
      'Because he denies rivers exist even conventionally.',
      'Because he argues seeds in ālayavijñāna cannot explain intersubjective regularity without assuming intrinsic causal powers (svabhāva)—and if a future seed causes present perception without external objects, why couldn’t a blind person see or a sleeping person wake up into another’s dream?',
    ],
    correctIndex: 3,
    correctExplanation:
      'In MA 6.62–83, Candrakīrti challenges Yogācāra seed-ripening (pariṇāma): if perception arises solely from internal seeds in an isolated mind without external sense-objects, how do we explain sensory organ dependence (eyes) or intersubjective world-objects—whereas granting equal conventional status to mind and objects solves both without svabhāva?',
    teachingTakeaway:
      'Candrakīrti shows that conventional external objects + sense organs are far simpler and less metaphysical than an intrinsic ālayavijñāna.',
    distractorAnalysis: {
0: {
        trapName: 'School Error',
        whyTempting: 'None.',
        refutation: 'Ālayavijñāna is Yogācāra, never Cārvāka.',
      },
      1: {
        trapName: 'Bīja Essentialism Error',
        whyTempting: 'None.',
        refutation: 'Candrakīrti denies svabhāva to bījas too.',
      },
      2: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Candrakīrti affirms conventional rivers.',
      },
    },
  },
  {
    id: 'madh-q197',
    number: 197,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'The Sixteen/Twenty Emptinesses in Madhyamakāvatāra 6.179–223',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.179–223',
    stem: 'Why does Candrakīrti close Chapter 6 of the Madhyamakāvatāra (vv. 179–223) with a systematic exposition of the Sixteen Emptinesses (drawn from Prajñāpāramitā sūtras)?',
    options: [
      'To prove there are sixteen distinct eternal substances behind the world.',
      'To demonstrate that Prāsaṅgika dialectical reasoning (Ch. 6’s arguments) maps seamlessly onto the canonical Mahāyāna Prajñāpāramitā taxonomy—covering internal, external, emptiness of emptiness, ultimate emptiness, and emptiness of intrinsic essence (svabhāva-śūnyatā).',
      'To introduce sixteen Hindu deities.',
      'To replace the Two Truths with sixteen truths.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MA 6.179–223 systematically reconciles Candrakīrti’s sharp analytical arguments with the Pañcaviṃśatisāhasrikā Prajñāpāramitā’s 16/20 modes of emptiness—showing that every domain of experience (sense bases, space, nirvāṇa, emptiness itself, non-entities) is empty of svabhāva.',
    teachingTakeaway:
      'MA 6 closes by uniting Madhyamaka logical analysis back with its Prajñāpāramitā scriptural source.',
    distractorAnalysis: {
      0: {
        trapName: 'Pluralist Reification',
        whyTempting: 'Counted lists often look like substance taxonomies.',
        refutation: 'The 16 emptinesses are classified by *basis* (what is empty), not 16 different substances.',
      },
      2: {
        trapName: 'Pantheon Fabrication',
        whyTempting: 'None.',
        refutation: 'Completely false.',
      },
      3: {
        trapName: 'Truth-Count Confusion',
        whyTempting: 'None.',
        refutation: 'The Two Truths remain two.',
      },
    },
  },
  {
    id: 'madh-q198',
    number: 198,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti on Abhāva-Śūnyatā (Emptiness of Non-Entities)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.215–222',
    stem: 'Among the concluding emptinesses in Madhyamakāvatāra 6, why does Candrakīrti include *abhāva-śūnyatā* ("emptiness of non-entities / absences") and *abhāvasvabhāva-śūnyatā*?',
    options: [
      'To defend Vaibhāṣika unconditioned space.',
      'To prove that non-existent rabbits’ horns actually exist conventionally.',
      'To block the subtle fallback of treating "pure absence / space / non-existence" (abhāva) as an independently existing ultimate reality once positive entities have been negated.',
      'To endorse Cārvāka materialism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Just as MMK 15.5–11 and BCA 9.33 warn that abhāva depends conceptually on bhāva, MA 6.215–222 explains abhāva-śūnyatā as preventing practitioners from reifying absences or unconditioned negations into new svabhāva-entities.',
    teachingTakeaway:
      'Even "non-existence" is empty of intrinsic essence—blocking nihilistic absolutism at the root.',
    distractorAnalysis: {
0: {
        trapName: 'Vaibhāṣika Error',
        whyTempting: 'None.',
        refutation: 'Vaibhāṣika is refuted.',
      },
      1: {
        trapName: 'Rabbit’s-Horn Realism',
        whyTempting: 'None.',
        refutation: 'Rabbit’s horns do not exist even conventionally.',
      },
      3: {
        trapName: 'Materialist Confusion',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q199',
    number: 199,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Body-as-Instrument Attitude in BCA 5–8',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 5.70 & 8.180–186',
    stem: 'In Bodhicaryāvatāra, how does Śāntideva balance deconstructing attachment to the body with practical ethical responsibility?',
    options: [
      'He says physical actions generate zero karma.',
      'He advises starving the body to death immediately.',
      'He claims the physical body is eternal once ordained.',
      'He advises treating the body like a hired wage-worker or boat—feeding and caring for it purely as an instrument to cross the ocean of suffering and serve beings, without pampering ego-vanity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In BCA 5.70 and 8.180–186, Śāntideva compares the body to a boat or servant: keep it healthy and functional to carry out bodhisattva service, while refusing to indulge pride, greed, or obsessive self-pampering.',
    teachingTakeaway:
      'Middle Way pragmatism toward the body: neither narcissistic pampering nor self-destructive mortification.',
    distractorAnalysis: {
0: {
        trapName: 'Akriyāvāda Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      1: {
        trapName: 'Extreme Asceticism Trap',
        whyTempting: 'BCA 8 contains vivid meditations on bodily impurity/impermanence.',
        refutation: 'Śāntideva explicitly urges maintaining health and energy for Dharma service.',
      },
      2: {
        trapName: 'Immortality Myth',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.5–10 Yogic vs. Ordinary Perception of Illusions',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.5–10',
    stem: 'In Bodhicaryāvatāra 9.5–10, how does Śāntideva use the analogy of a magician’s conjured woman to contrast ordinary beings, arhats/bodhisattvas, and Buddhas?',
    options: [
      'Spectators cling with lust to the conjured woman as real; the magician knows she is an illusion and does not cling—yet even a magician might feel faint traces if unhabituated to emptiness, whereas realizing emptiness removes even subtle conceptual habits.',
      'Magicians fall completely in love with their own illusions just like spectators.',
      'Only ordinary spectators understand emptiness.',
      'Magical illusions possess svabhāva while real women do not.',
    ],
    correctIndex: 0,
    correctExplanation:
      'BCA 9.5–10 adapts the magician simile subtly: ordinary beings grasp appearances as intrinsically real; yogis see appearances as illusion-like without ultimate grasping; yet Śāntideva adds that even a magician can feel residual desire toward his own conjured woman until the habit of emptiness (śūnyatā-vāsanā) fully purifies cognitive obscurations.',
    teachingTakeaway:
      'BCA 9.5–10 explains why intellectual knowledge of emptiness still needs deep meditative habituation to uproot emotional clinging.',
    distractorAnalysis: {
1: {
        trapName: 'Analogy Collapse',
        whyTempting: 'BCA 9.9 notes a magician *can* feel subtle desire if unhabituated to emptiness.',
        refutation: 'They do *not* fall in love identically with naive spectators—the magician knows it’s an illusion intellectually, illustrating the gap between conceptual knowledge and deep habituation.',
      },
      2: {
        trapName: 'Spectator Inversion',
        whyTempting: 'None.',
        refutation: 'Spectators are explicitly deluded.',
      },
      3: {
        trapName: 'Reverse Essentialism',
        whyTempting: 'None.',
        refutation: 'Both lack svabhāva.',
      },
    },
  },
  {
    id: 'madh-q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Memory & Past Self-Identity (BCA 9.59–74)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.59–74',
    stem: 'In Bodhicaryāvatāra 9.59–74, how does Śāntideva refute both the Sāṃkhya conscious Puruṣa and the Nyāya non-conscious Ātman as explanations of memory and karmic rebirth?',
    options: [
      'He claims memory is stored in an eternal physical atom.',
      'He accepts Nyāya Ātman conventionally as the locus of memory.',
      'He argues an unchanging Sāṃkhya Puruṣa cannot acquire new memories or perceptions without changing, while an unconscious Nyāya Ātman is indistinguishable from a stone or space—how could an inert unconscious soul remember or experience pain?',
      'He asserts Sāṃkhya Puruṣa is identical to śūnyatā.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BCA 9.60–74 uses a classic two-school pincer: Sāṃkhya’s Puruṣa is pure unchanging consciousness (so it cannot vary to perceive changing pots or store new memories); Nyāya’s Ātman is intrinsically unconscious (jaḍa) apart from mind-contact (so it is as dead as space or a log and cannot experience anything).',
    teachingTakeaway:
      'Between Sāṃkhya’s frozen consciousness-soul and Nyāya’s inert substance-soul, both Brahmanical Ātman models collapse.',
    distractorAnalysis: {
0: {
        trapName: 'Atomist Memory',
        whyTempting: 'None.',
        refutation: 'Refuted in 9.86–98.',
      },
      1: {
        trapName: 'Nyāya Concession',
        whyTempting: 'None.',
        refutation: 'Śāntideva refutes Nyāya Ātman completely.',
      },
      3: {
        trapName: 'Syncretic Error',
        whyTempting: 'None.',
        refutation: 'Puruṣa is an eternal svabhāva—opposite of śūnyatā.',
      },
    },
  },
  {
    id: 'madh-q202',
    number: 202,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva on BCA 9.78–85 Four Foundations of Mindfulness (Smṛtyupasthāna)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.78–105',
    stem: 'How does Śāntideva deploy the Four Foundations of Mindfulness (body, feelings, mind, phenomena) in Bodhicaryāvatāra 9.78–105?',
    options: [
      'As an Abhidharma exercise establishing that feelings and consciousness are irreducible dravyas.',
      'As proof that only mind exists without body.',
      'As a ritual preparation for Vedic soma sacrifice.',
      'As an analytical Prāsaṅgika deconstruction—showing that body dissolves under part-whole analysis (like a plantain trunk), feelings cannot intrinsically connect to objects or selves, and consciousness cannot find a fixed intrinsic locus.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In BCA 9.78–105, Śāntideva systematically turns the classic Nikāya–Āgama smṛtyupasthāna framework (kāya, vedanā, citta, dharmas) into Prāsaṅgika emptiness investigation—demonstrating that neither body, feeling, cognition, nor phenomena withstands ultimate search.',
    teachingTakeaway:
      'BCA 9.78–105 unites early Buddhist satipaṭṭhāna directly with Mahāyāna Prāsaṅgika analysis.',
    distractorAnalysis: {
      0: {
        trapName: 'Abhidharma Realism Inversion',
        whyTempting: 'Satipaṭṭhāna is famously mapped onto real dharmas in Theravāda Abhidhamma.',
        refutation: 'Śāntideva uses the exact four categories to prove *niḥsvabhāvatā*.',
      },
1: {
        trapName: 'Yogācāra Reduction',
        whyTempting: 'None.',
        refutation: 'Citta-smṛtyupasthāna (9.102–105) explicitly deconstructs mind alongside body.',
      },
      2: {
        trapName: 'Vedic Fabrication',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
    },
  },
  {
    id: 'madh-q203',
    number: 203,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 24.36–40 Practical Consequence of Svabhāva vs. Śūnyatā',
    sourceAnchor: 'Nāgārjuna, MMK 24.36–40',
    stem: 'In the culminating verses of MMK Chapter 24 (vv. 36–40), what does Nāgārjuna declare happens to ordinary worldly conventions and the Dharma if things are *not* empty (i.e., if things had svabhāva)?',
    options: [
      'All worldly conventions (sarva-vyavahārāḥ) would be destroyed—nobody could act, make anything, or attain awakening—whereas whoever sees dependent origination sees suffering, arising, cessation, and the Path.',
      'Worldly conventions become immortal and joyful.',
      'Only Vedic rituals survive while Buddhist practice ends.',
      'Conventional truth becomes identical to Ātman.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 24.36–40 states that rejecting emptiness destroys *all* worldly transactions (laukikavyavahāra), leaving actions fruitless and entities frozen—and closes (24.40) by echoing the Buddha’s dictum: "Whoever sees dependent origination sees suffering, origination, cessation, and the path."',
    teachingTakeaway:
      'MMK 24.40 anchors the entire Four Noble Truths directly inside dependent origination = emptiness.',
    distractorAnalysis: {
      1: {
        trapName: 'Frozen World Blindspot',
        whyTempting: 'None.',
        refutation: 'Unchangeable svabhāva kills action and growth.',
      },
      2: {
        trapName: 'Sectarian Distortion',
        whyTempting: 'None.',
        refutation: 'Even Vedic actions would freeze under svabhāva.',
      },
      3: {
        trapName: 'Ātman Injection',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 7.14–19 Critique of "Self-Originating" Lamps',
    sourceAnchor: 'Nāgārjuna, MMK 7.8–12',
    stem: 'In MMK Chapter 7 (vv. 8–12), Nāgārjuna critiques an opponent who cites a lamp ("a lamp illuminates both itself and others—just so, arising produces both itself and other conditioned dharmas"). How does MMK 7 answer?',
    options: [
      'By praising lamps as unconditioned dharmas.',
      'With the exact same darkness/contact logic later expanded in Vigrahavyāvartanī 34–39: there is no darkness in a lamp for it to illuminate, and illumination without contact would destroy darkness everywhere.',
      'By accepting that arising produces itself first.',
      'By claiming darkness does not exist conventionally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 7.8–12 introduces the lamp-and-darkness critique against Abhidharma *jāti-jāti* (secondary arising generating both primary arising and itself), which Nāgārjuna then adapts in Vigrahavyāvartanī 34–39 against Nyāya pramāṇas.',
    teachingTakeaway:
      'Notice the direct textual bridge between MMK 7.8–12 (Abhidharma saṃskṛtalakṣaṇas) and VV 34–39 (Nyāya pramāṇas).',
    distractorAnalysis: {
0: {
        trapName: 'Essentialist Praise',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Opponent’s Thesis Trap',
        whyTempting: 'That is the Abhidharma opponent’s claim.',
        refutation: 'MMK 7 refutes self-producing arising completely.',
      },
      3: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Darkness and light exist conventionally.',
      },
    },
  },
  {
    id: 'madh-q205',
    number: 205,
    tier: 'Expert',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 25.4–9 Nirvāṇa as Unappropriated (Anupādāya)',
    sourceAnchor: 'Nāgārjuna, MMK 25.4–9',
    stem: 'In MMK 25.9, how does Nāgārjuna distinguish the existential reality of nirvāṇa from cyclic existence (saṃsāra) without reifying nirvāṇa into an entity?',
    options: [
      '"Saṃsāra and nirvāṇa differ only in grammatical gender."',
      '"Saṃsāra is physical matter; nirvāṇa is an eternal golden city."',
      '"Nirvāṇa is a permanent unconditioned bhāva produced by meditation."',
      '"That which comes and goes in dependence (upādāya) or appropriation is saṃsāra; that very process when non-appropriated / independent of clinging (anupādāya / apratītya) is taught as nirvāṇa."',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMK 25.9 states: "ya ājavaṃjavībhāva upādāya pratītya vā / so ’pratītyānupādāya nirvāṇam upadiśyate"—pointing out that saṃsāra and nirvāṇa are not two places or two things, but coming-and-going under appropriation versus the cessation of grasping/clinging.',
    teachingTakeaway:
      'MMK 25.9 supplies the pivotal bridge to MMK 25.19’s non-duality of saṃsāra and nirvāṇa.',
    distractorAnalysis: {
0: {
        trapName: 'Trivial Nominalism',
        whyTempting: 'None.',
        refutation: 'Nirvāṇa marks the cessation of grasping and duḥkha.',
      },
      1: {
        trapName: 'Spatial Heaven Fallacy',
        whyTempting: 'Popular religious imagery.',
        refutation: 'MMK 25 rejects spatial/substantial nirvāṇa.',
      },
      2: {
        trapName: 'Vaibhāṣika Reification',
        whyTempting: 'MMK 25.4–6 refutes nirvāṇa as bhāva.',
        refutation: 'Already refuted before 25.9.',
      },
    },
  },
  {
    id: 'madh-q206',
    number: 206,
    tier: 'Intermediate',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Nyāya–Vaiśeṣika Context of VV & Vaidalya',
    sourceAnchor: 'Vigrahavyāvartanī 30–51; Vaidalyaprakaraṇa',
    stem: 'Why do scholars identify Nyāya (alongside Sarvāstivāda Abhidharma) as the primary interlocutor behind Vigrahavyāvartanī 30–51 and Vaidalyaprakaraṇa?',
    options: [
      'Because both texts engage the fourfold Nyāya pramāṇa list (including upamāna), Nyāya’s lamp-self-certification defense, and (in Vaidalya) the exact 16 categories of Nyāyasūtra 1.1.1.',
      'Because Nāgārjuna explicitly names Gautama Akṣapāda as his Buddhist teacher.',
      'Because Dignāga’s 2-pramāṇa system is the sole target of VV.',
      'Because Nyāya agreed with Nāgārjuna that everything lacks svabhāva.',
    ],
    correctIndex: 0,
    correctExplanation:
      'VV 30–31 explicitly names the four Nyāya pramāṇas (pratyakṣa, anumāna, āgama, upamāna) and VV 33 uses Nyāya’s lamp analogy (cf. Nyāyasūtra 2.1.19), while Vaidalyaprakaraṇa runs systematically through all 16 Nyāyasūtra padārthas.',
    teachingTakeaway:
      'While MMK primarily engages Abhidharma and Sāṃkhya/Pudgalavāda, VV and Vaidalya bring early Nyāya epistemology center stage.',
    distractorAnalysis: {
      1: {
        trapName: 'Lineage Fabrication',
        whyTempting: 'None.',
        refutation: 'Akṣapāda Gautama was the Hindu Nyāya founder, not Nāgārjuna’s teacher.',
      },
      2: {
        trapName: '300-Year Anachronism',
        whyTempting: 'Candrakīrti critiques Dignāga.',
        refutation: 'Dignāga lived centuries after Nāgārjuna’s VV.',
      },
      3: {
        trapName: 'Doctrinal Reversal',
        whyTempting: 'None.',
        refutation: 'Nyāya is staunchly essentialist (svabhāva/padārtha realism).',
      },
    },
  },
  {
    id: 'madh-q207',
    number: 207,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Prameya Establishing Pramāṇa vs. Pramāṇa Establishing Prameya (VV 42–48)',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 42–48',
    stem: 'In Vigrahavyāvartanī 42–48, what happens when the opponent suggests "pramāṇas are established *by* their objects (prameyas), while prameyas are established *by* pramāṇas"?',
    options: [
      'Nāgārjuna celebrates this as the ultimate non-empty foundation of science.',
      'Nāgārjuna shows this reverses the foundationalist claim (making pramāṇas dependent on prameyas rather than prior warrants) AND creates vicious circularity if either is claimed to exist independently before the other.',
      'Nāgārjuna accepts prameyas as permanent Platonic essences.',
      'Nāgārjuna concedes pramāṇas need no prameyas at all.',
    ],
    correctIndex: 1,
    correctExplanation:
      'VV 42–48 traps the foundationalist: if pramāṇas are established *by* prameyas, then (1) prameyas must somehow be already established without pramāṇas (self-contradictory for foundationalism), and (2) both become mutually dependent like father and son—fatal to svabhāva.',
    teachingTakeaway:
      'Mutual dependence destroys foundational priority while fitting conventional interdependence cleanly.',
    distractorAnalysis: {
      0: {
        trapName: 'Foundationalist Confusion',
        whyTempting: 'Sounds like healthy coherentism.',
        refutation: 'Nāgārjuna accepts conventional co-dependence, while showing it *refutes* the opponent’s essentialist svataḥ-siddhi.',
      },
      2: {
        trapName: 'Platonism Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Independence Error',
        whyTempting: 'None.',
        refutation: 'An instrument without any object of knowledge is incoherent.',
      },
    },
  },
  {
    id: 'madh-q208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Karuṇā-Śūnyatā Garbha ("Essence of Emptiness & Compassion") in Ratnāvalī',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 4.96; Śikṣāsamuccaya',
    stem: 'Which famous Sanskrit compound does Nāgārjuna use in Ratnāvalī 4.96 to characterize the inseparable synthesis of Mahāyāna wisdom and ethics?',
    options: [
      'Paramāṇu-saṃghāta ("aggregation of indivisible atoms").',
      'Ātma-brahma-aikya ("identity of self and Brahman").',
      'Śūnyatā-karuṇā-garbha ("whose heart/womb is emptiness and compassion").',
      'Svalakṣaṇa-pratyakṣa ("direct perception of unique particulars").',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnāvalī 4.96 summarizes the bodhisattva ideal as *śūnyatākaruṇāgarbham*—bodhi-practice whose very core unites insight into emptiness with active compassion for suffering beings.',
    teachingTakeaway:
      'Śūnyatākaruṇāgarbha is the classic Madhyamaka motto bridging wisdom and social ethics.',
    distractorAnalysis: {
0: {
        trapName: 'Vaibhāṣika Physics',
        whyTempting: 'Abhidharma compound.',
        refutation: 'Refuted by Madhyamaka.',
      },
      1: {
        trapName: 'Advaita Slogan',
        whyTempting: 'Famous Hindu compound.',
        refutation: 'Rejected by Buddhism.',
      },
      3: {
        trapName: 'Dignāga Epistemology',
        whyTempting: 'Pramāṇa compound.',
        refutation: 'Not in Ratnāvalī 4.96.',
      },
    },
  },
  {
    id: 'madh-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Why Conventional Truth Cannot Be Refuted by Ultimate Analysis',
    sourceAnchor: 'MMK 24.8–14; Madhyamakāvatāra 6.31–36',
    stem: 'In Indo-Tibetan Madhyamaka, why does failing to find a chariot or sprout under ultimate analysis *not* count as refuting the chariot’s conventional existence?',
    options: [
      'Because ultimate analysis searches specifically for *intrinsic essence (svabhāva)*; failing to find svabhāva disproves essentialism, whereas conventional chariots exist merely as *unanalyzed dependent designations*, which ultimate search was never testing against.',
      'Because ultimate analysis is logically faulty.',
      'Because chariots possess a small amount of svabhāva conventionally.',
      'Because conventional truth is completely immune to empirical evidence too.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This core methodological principle (clarified from MMK 24 and MA 6 through Tsongkhapa’s *object of negation*, dgag bya) prevents over-negation: ultimate analysis asks "Does X exist intrinsically?" Not finding X intrinsically refutes *intrinsic X*, leaving *conventionally designated X* untouched.',
    teachingTakeaway:
      'Not finding an intrinsic essence ≠ finding that the conventional object does not exist!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Analysis Error',
        whyTempting: 'None.',
        refutation: 'Ultimate analysis succeeds precisely in refuting svabhāva.',
      },
      2: {
        trapName: 'Half-Svabhāva Compromise',
        whyTempting: 'None.',
        refutation: 'There is no "small amount" of svabhāva.',
      },
      3: {
        trapName: 'Relativism Error',
        whyTempting: 'None.',
        refutation: 'Empirical conventions (tathya vs. mithyā) remain accountable to worldly experience.',
      },
    },
  },
  {
    id: 'madh-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Scope of Negation in "Neither Existing Nor Non-Existing" (MMK 15.10)',
    sourceAnchor: 'Nāgārjuna, MMK 15.10–11',
    stem: 'In MMK 15.10, why does Nāgārjuna assert that affirming "existence" (astitva) leads to eternalism while affirming "non-existence" (nāstitva) leads to annihilationism?',
    options: [
      'Because Nāgārjuna opposes all declarative sentences in Sanskrit.',
      'Because in MMK 15.10 "exists" means "exists by intrinsic essence (svabhāva)," and "does not exist" means "that intrinsic essence previously existed and later ceased/is utterly absent"—both views presupposing svabhāva.',
      'Because "annihilationism" is considered true ultimately.',
      'Because eternalism is taught in the Nikāyas.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MMK 15.10–11 explains: "‘Exists’ implies grasping at permanence; ‘does not exist’ implies the view of annihilation—for what existed by svabhāva cannot become non-existent, and denying dependent origination destroys continuity." Both extremes are trapped inside essentialist presuppositions.',
    teachingTakeaway:
      'Both astitva (eternalism) and nāstitva (nihilism) in MMK 15.10–11 silently presuppose svabhāva.',
    distractorAnalysis: {
0: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'MMK itself uses declarative Sanskrit.',
      },
      2: {
        trapName: 'Nihilism Error',
        whyTempting: 'None.',
        refutation: 'Explicitly rejected in 15.10.',
      },
      3: {
        trapName: 'Nikāya Distortion',
        whyTempting: 'None.',
        refutation: 'Nikāyas explicitly reject eternalism (sassatavāda).',
      },
    },
  },
  {
    id: 'madh-q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'catuskoti-negation-logic',
    topic: 'Avoiding Four Extremes (Catuṣkoṭi-vinirmukta)',
    sourceAnchor: 'Madhyamakāvatāra; Candrakīrti; Jñānagarbha',
    stem: 'What does the classic Madhyamaka epithet *catuṣkoṭi-vinirmukta* ("free from the four extremes") signify when applied to ultimate reality?',
    options: [
      'Only four monks are allowed to study ultimate reality.',
      'Ultimate reality is a square fortress lacking four corners.',
      'Ultimate reality cannot be reified under any of the four conceptual grids—intrinsic existence, absolute non-existence, both, or neither.',
      'Madhyamaka accepts all four extremes simultaneously as literal truths.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Catuṣkoṭi-vinirmukta* expresses freedom from conceptual reification across all four corners of the tetralemma—matching MMK’s prapañcopaśama and Śāntideva’s BCA 9.34.',
    teachingTakeaway:
      'Free *from* the four extremes means rejecting all four essentialist options, not dwelling inside one of them.',
    distractorAnalysis: {
0: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      1: {
        trapName: 'Literal Spatial Pun',
        whyTempting: 'None.',
        refutation: 'Koṭi here means logical alternative/extreme.',
      },
      3: {
        trapName: 'Inverted Meaning',
        whyTempting: 'Confuses "free from" with "embracing all."',
        refutation: 'Vinirmukta literally means liberated/free *from*.',
      },
    },
  },
  {
    id: 'madh-q212',
    number: 212,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Siderits’ Semantic Anti-Realism ("Ultimate Truth Is That There Is No Ultimate Truth")',
    sourceAnchor: 'Mark Siderits (2003, 2007), Empty Persons & Buddhism as Philosophy',
    stem: 'How does Mark Siderits’ analytic "semantic anti-realist" interpretation render Nāgārjuna’s rejection of all ultimate assertions without sliding into contradiction?',
    options: [
      'By claiming Nāgārjuna was a physicalist about subatomic quarks.',
      'By claiming contradictions are literally true everywhere.',
      'By endorsing Dharmakīrti’s svalakṣaṇas as ultimate truthmakers.',
      'By distinguishing *metaphysical truth* (truthmaker-correspondence to intrinsic svabhāvas) from *semantic assertibility*: Madhyamaka denies there is any *ultimate truth-maker* (no ultimate svabhāva), which means the highest insight is precisely that only conventional truth-conditions exist ("the ultimate truth is that there is no ultimate truth").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Siderits reads Madhyamaka as radical anti-realism about ultimate truthmakers: "ultimate truth" in the Abhidharma sense (statements made true by intrinsic dharmas) does not exist, so "things are empty" expresses globally anti-realist semantic rejection without positing a hidden truthmaker called "Emptiness."',
    teachingTakeaway:
      'Siderits’ famous epigram—"The ultimate truth is that there is no ultimate truth"—sharply crystallizes anti-foundationalist semantics.',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalism Distortion',
        whyTempting: 'None.',
        refutation: 'Madhyamaka empties physical particles too.',
      },
1: {
        trapName: 'Dialetheic Conflation',
        whyTempting: 'Priest/Garfield’s view.',
        refutation: 'Siderits explicitly argues *against* dialetheism.',
      },
      2: {
        trapName: 'Abhidharma/Pramāṇa Relapse',
        whyTempting: 'Siderits contrasts Abhidharma reductionism *against* Madhyamaka anti-realism.',
        refutation: 'Madhyamaka rejects svalakṣaṇa truthmakers.',
      },
    },
  },
  {
    id: 'madh-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Critique of Sāṃkhya Guṇas in CŚ 14–15',
    sourceAnchor: 'Āryadeva, Catuḥśataka Chs. 14–15',
    stem: 'How does Āryadeva’s Catuḥśataka dismantle the Sāṃkhya doctrine that the three guṇas (sattva, rajas, tamas) constitute an eternal, unified primordial nature (prakṛti) transforming into effects?',
    options: [
      'By claiming only sattva exists permanently.',
      'By exposing an internal dilemma: if the three guṇas are genuinely distinct and manifold, prakṛti is not a single unitary essence; if unified, how can diverse effects like pleasure, pain, and dullness arise from a single homogeneous substance?',
      'By adopting Nyāya atoms as superior to prakṛti.',
      'By arguing Sāṃkhya guṇas are identical to the five Buddhist skandhas.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In CŚ 14–15, Āryadeva uses the unity-vs.-plurality dilemma against Sāṃkhya: a unified eternal cause cannot account for heterogeneous changing effects without losing either unity or eternity.',
    teachingTakeaway:
      'Notice how Āryadeva’s unity-plurality critique of Sāṃkhya directly anticipates Śāntarakṣita’s ekānekaviyoga argument.',
    distractorAnalysis: {
      0: {
        trapName: 'Selective Guṇa Trap',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Nyāya Substitution Error',
        whyTempting: 'None.',
        refutation: 'CŚ 9–14 refutes Nyāya–Vaiśeṣika atoms too.',
      },
      3: {
        trapName: 'Syncretism Error',
        whyTempting: 'Both are triads/lists.',
        refutation: 'Skandhas are empty impermanent aggregates, totally distinct from eternal guṇas.',
      },
    },
  },
  {
    id: 'madh-q214',
    number: 214,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Bhāviveka’s Attitude Toward Śrāvakayāna Nirvana',
    sourceAnchor: 'Bhāviveka, Tarkajvālā Ch. 4 (Śrāvakayāna critique)',
    stem: 'In Tarkajvālā Chapter 4, how does Bhāviveka engage Śrāvakayāna Abhidharma schools (such as Sarvāstivāda and Sautrāntika) compared to Mahāyāna?',
    options: [
      'He rejects Śrāvakayāna monastic Vinaya completely.',
      'He converts to Vaibhāṣika Abhidharma in Ch. 4.',
      'He respects Śrāvakayāna sūtras as provisional Buddhavacana leading to liberation from afflictions, yet critiques Abhidharma reification of 75 dharmas and argues complete Buddhahood requires realizing Mahāyāna universal emptiness of dharmas.',
      'He denies that Śrāvakas can even exist conventionally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tarkajvālā Ch. 4 offers a nuanced Buddhist internal debate: defending Mahāyāna sūtras as genuine Buddhavacana against Śrāvaka objections while refuting Abhidharma dharma-svabhāva realism.',
    teachingTakeaway:
      'Tarkajvālā Ch. 4 is a major early document of the intra-Buddhist Mahāyāna vs. Śrāvakayāna philosophical debate.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Vinaya Myth',
        whyTempting: 'None.',
        refutation: 'Indian Mahāyāna monks followed Śrāvakayāna Vinaya lineages.',
      },
1: {
        trapName: 'Doctrinal Reversal',
        whyTempting: 'None.',
        refutation: 'Bhāviveka refutes Vaibhāṣika realism.',
      },
      3: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q215',
    number: 215,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Why Candrakīrti Accuses Bhāviveka of Showing Off Logic (Prasannapadā 1)',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'When Candrakīrti criticizes Bhāviveka in Prasannapadā Ch. 1 for forcing Dignāgan syllogisms onto MMK 1.1, what deeper methodological diagnosis does Candrakīrti make?',
    options: [
      'That Buddhapālita secretly copied Bhāviveka.',
      'That Dignāgan logic is valid for proving eternal Ātman.',
      'That Bhāviveka never actually read MMK.',
      'That Bhāviveka merely wanted to display expertise in Dignāgan logic—yet ironically broke Dignāga’s own rule of a commonly established subject, proving that autonomous syllogisms cannot bridge the chasm between an essentialist realist and a Mādhyamika.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Candrakīrti remarks dryly that Bhāviveka criticizes Buddhapālita out of eagerness to display skill in formal logicians’ (tārkika) syllogisms, failing to notice that a Mādhyamika who denies intrinsic natures cannot share a Dignāgan svalakṣaṇa-subject with an essentialist opponent.',
    teachingTakeaway:
      'Candrakīrti diagnoses Svātantrika formalism as an incompatible graft of Dignāgan ontology onto Nāgārjuna’s dialectic.',
    distractorAnalysis: {
0: {
        trapName: 'Chronological Inversion',
        whyTempting: 'None.',
        refutation: 'Buddhapālita preceded Bhāviveka.',
      },
      1: {
        trapName: 'Brahmanical Misattribution',
        whyTempting: 'None.',
        refutation: 'Dignāga also rejects Ātman.',
      },
      2: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Bhāviveka wrote a massive commentary (Prajñāpradīpa) on MMK.',
      },
    },
  },
  {
    id: 'madh-q216',
    number: 216,
    tier: 'Basic',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Three Preliminaries to Compassion (MA 1.4)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 1.3–4',
    stem: 'In Madhyamakāvatāra 1.4, how does Candrakīrti sequence the three forms of compassion (karuṇā) cultivated toward beings?',
    options: [
      'Compassion observing sentient beings, compassion observing fleeting phenomena (dharmas), and non-objectifying compassion (anālambana-karuṇā) freed from intrinsic reification.',
      'Compassion for kings, compassion for merchants, and compassion for horses.',
      'Past compassion, present compassion, and absent compassion.',
      'Compassion with svabhāva, compassion with parabhāva, and causeless compassion.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his auto-commentary on MA 1.3–4 (citing the Akṣayamatinirdeśa Sūtra), Candrakīrti classifies compassion into three deepening levels: apprehending beings (sattvālambanā), apprehending momentary dharmas (dharmālambanā), and objectless/non-reifying compassion (anālambanā) fused with emptiness.',
    teachingTakeaway:
      'Anālambana-karuṇā shows how realizing emptiness expands rather than cools bodhisattva compassion.',
    distractorAnalysis: {
      1: {
        trapName: 'Sociological Parody',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      2: {
        trapName: 'Temporal Invention',
        whyTempting: 'None.',
        refutation: 'Not MA 1.4’s triad.',
      },
      3: {
        trapName: 'Essentialist Jargon Mix',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of the "Vase" & "Cloth" Conventional Examples',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.160–165',
    stem: 'Why does Candrakīrti say in Madhyamakāvatāra 6.165 that "even though a chariot cannot be found in seven ways, it is designated conventionally in dependence on its parts—and this avoids both annihilation and permanence"?',
    options: [
      'Because a chariot’s parts are eternal atoms.',
      'Because chariots disappear whenever you stop looking at them.',
      'Because unfindability under ultimate search rules out intrinsic permanence, while conventional designation on parts rules out annihilation—yielding the exact Middle Way for persons, chariots, and pots alike.',
      'Because Candrakīrti accepts Vaiśeṣika whole-inherence (avayavin) conventionally.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MA 6.162–165 stresses that worldly convention ("the chariot carries riders," "Devadatta performs karma") is preserved cleanly by upādāya prajñapti without needing any unfindable intrinsic whole—steered between eternalism and nihilism.',
    teachingTakeaway:
      'Sevenfold unfindability + conventional functionality = the Prāsaṅgika Middle Way.',
    distractorAnalysis: {
      0: {
        trapName: 'Atomist Relapse',
        whyTempting: 'None.',
        refutation: 'Parts themselves lack svabhāva.',
      },
1: {
        trapName: 'Berkeleyan Idealism Error',
        whyTempting: 'Sounds like esse est percipi.',
        refutation: 'Candrakīrti refutes mind-only idealism in MA 6.45–97.',
      },
      3: {
        trapName: 'Vaiśeṣika Avayavin Error',
        whyTempting: 'Avayavin is Nyāya–Vaiśeṣika’s real whole distinct from parts.',
        refutation: 'That is item #2 in the sevenfold chariot analysis, explicitly refuted!',
      },
    },
  },
  {
    id: 'madh-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Rejection of Dignāga’s Sāmānyalakṣaṇa & Svalakṣaṇa Epistemology',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1',
    stem: 'In Prasannapadā Ch. 1, why does Candrakīrti argue that Dignāga’s claim "perception grasps only svalakṣaṇas (unique particulars) while inference grasps sāmānyalakṣaṇas (universals)" is internally inconsistent?',
    options: [
      'Because universals exist eternally in a Platonic heaven.',
      'Because Dignāga denied inference exists.',
      'Because Candrakīrti prefers Nyāya’s 16 eternal padārthas as ultimate truth.',
      'Because Dignāga himself says a unique svalakṣaṇa is ineffable—yet "being a svalakṣaṇa" and "being an object of perception" are themselves conceptual classifications, and moreover if everything lacks svabhāva, there is no intrinsic "self-character" (svalakṣaṇa) to grasp.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Candrakīrti attacks Dignāga’s svalakṣaṇa from both grammar and ontology: ordinary language calls composite pots directly perceived (pratyakṣa), and positing bare ineffable intrinsic particulars (svalakṣaṇas) as the ultimate epistemic touchstone contradicts universal niḥsvabhāvatā.',
    teachingTakeaway:
      'For Candrakīrti, Dignāga’s "svalakṣaṇa" is simply Abhidharma svabhāva wearing epistemological clothing.',
    distractorAnalysis: {
0: {
        trapName: 'Platonism Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      1: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Dignāga championed anumāna.',
      },
      2: {
        trapName: 'Nyāya Misattribution',
        whyTempting: 'Candrakīrti uses the 4-pramāṇa list.',
        refutation: 'He uses the 4 pramāṇas purely conventionally, rejecting Nyāya’s padārtha realism.',
      },
    },
  },
  {
    id: 'madh-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Reply to Yogācāra "Hair-Net" (Taimirika) Analogy (MA 6.53–61)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.53–61',
    stem: 'When Yogācāra cites a person with an eye-disorder (timira) seeing floating hairs in an empty bowl ("non-existent hairs appear purely from internal mental/karmic causes—just like external objects!"), how does Candrakīrti respond in MA 6?',
    options: [
      'He notes that just as floating hairs are false relative to healthy eyes (mithyāsaṃvṛti) while an undamaged bowl is real conventionally (tathyasaṃvṛti), Yogācāra cannot collapse healthy waking experience into sheer hallucination—nor does timira prove cognition exists *without* any condition, since damaged eyes are an external-body condition!',
      'He concedes floating hairs exist as eternal physical strands.',
      'He rejects the distinction between damaged and healthy eyes even conventionally.',
      'He declares ālayavijñāna is the cause of eye-disorders.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In MA 6.53–61, Candrakīrti exposes two flaws in the Yogācāra timira analogy: (1) it blurs tathya and mithyā saṃvṛti; (2) an eye-disorder involves a defective physical sense-organ, not pure disembodied mind—and ultimately both healthy and diseased cognitions are equally empty.',
    teachingTakeaway:
      'Even the Yogācārin’s own optical-illusion example depends conventionally on a physical eye!',
    distractorAnalysis: {
1: {
        trapName: 'Absurd Realism',
        whyTempting: 'None.',
        refutation: 'Floating hairs are mithyāsaṃvṛti.',
      },
      2: {
        trapName: 'Relativist Collapse',
        whyTempting: 'None.',
        refutation: 'MA 6.24–26 preserves tathya vs. mithyā.',
      },
      3: {
        trapName: 'Yogācāra Projection',
        whyTempting: 'None.',
        refutation: 'Candrakīrti rejects ālayavijñāna realism.',
      },
    },
  },
  {
    id: 'madh-q220',
    number: 220,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Pride, Envy & Greed in BCA 8',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.140–170',
    stem: 'In Bodhicaryāvatāra 8.155–170, how does Śāntideva rebuke his own mind for clinging to selfishness?',
    options: [
      'He praises selfishness as necessary for survival.',
      'He reminds his mind that countless eons spent serving "me" brought only endless misery, whereas shifting focus entirely to others’ welfare is the proven road to joy and Buddhahood.',
      'He blames an external demon for all human mistakes.',
      'He recommends retiring permanently from moral vows.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a deeply personal internal monologue (BCA 8.155–173), Śāntideva challenges his own mind: "O mind, you have pursued self-interest for countless eons and gained only suffering; now resolve once and for all to serve others wholeheartedly."',
    teachingTakeaway:
      'Śāntideva turns philosophical anātman into intimate psychological self-counseling.',
    distractorAnalysis: {
0: {
        trapName: 'Egoist Inversion',
        whyTempting: 'None.',
        refutation: 'Directly opposite of BCA 8.',
      },
      2: {
        trapName: 'External Scapegoat',
        whyTempting: 'None.',
        refutation: 'Śāntideva identifies internal ego-grasping (ātmasneha), not demons, as the enemy.',
      },
      3: {
        trapName: 'Antinomian Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q221',
    number: 221,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.102–105 Mindfulness of Mind & Illusion',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.102–105',
    stem: 'When Śāntideva examines *citta* (mind/consciousness) under the third foundation of mindfulness in BCA 9.102–105, where does he conclude mind resides?',
    options: [
      'Inside the physical heart cavity eternally.',
      'Outside the body in empty space.',
      'Inside a permanent storehouse consciousness.',
      'Neither inside the sense organs, nor inside objects, nor in between—like an illusion, mind is unfindable as an intrinsic entity anywhere, yet functions conventionally in dependence on objects and faculties.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Echoing the Kāśyapaparivarta and Ratnakūṭa sūtras, BCA 9.102–105 searches for mind inside senses, objects, and space between—finding it utterly unlocatable as an intrinsic substance, while remaining conventionally operative.',
    teachingTakeaway:
      'Mind is neither an inner ghost in the brain/heart nor an independent cosmic witness.',
    distractorAnalysis: {
      0: {
        trapName: 'Upaniṣadic Heart-Space',
        whyTempting: 'Chāndogya/Bṛhadāraṇyaka locate Ātman in the heart.',
        refutation: 'Refuted in BCA 9.102.',
      },
1: {
        trapName: 'Spatial Misplacement',
        whyTempting: 'None.',
        refutation: 'Explicitly rejected alongside inside/in-between.',
      },
      2: {
        trapName: 'Yogācāra Ālaya',
        whyTempting: 'None.',
        refutation: 'Śāntideva rejects ālayavijñāna realism.',
      },
    },
  },
  {
    id: 'madh-q222',
    number: 222,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Critique of Causeless Arising vs. Permanent Cause in BCA 9.115–138',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.115–138',
    stem: 'In BCA 9.124–125, when a theist replies "Īśvara creates sequentially because He depends on *desire* or *auxiliary conditions* (like karma)," how does Śāntideva spring the Madhyamaka trap?',
    options: [
      'He points out that if Īśvara depends on changing desires or auxiliary conditions to act, then Īśvara is no longer independent or sovereign—and moreover if His desire itself has a cause, infinite regress ensues; if uncaused, it could never arise newly.',
      'He admits Īśvara’s desires are eternal too.',
      'He accepts that God creates physical matter while karma creates mind.',
      'He switches to Sāṃkhya prakṛti instead.',
    ],
    correctIndex: 0,
    correctExplanation:
      'BCA 9.124–125 closes the theist’s escape route: leaning on auxiliary conditions or newly arising desires strips Īśvara of eternal independence (aiśvarya) and reproduces the exact MMK 15/1 dependence dilemma.',
    teachingTakeaway:
      'An omnipotent creator who needs auxiliary conditions to act ceases to be an independent First Cause.',
    distractorAnalysis: {
1: {
        trapName: 'Eternal Desire Trap',
        whyTempting: 'If His desire were eternal, creation would still happen all at once!',
        refutation: 'BCA 9.120–124 refutes both eternal and newly arising divine desires.',
      },
      2: {
        trapName: 'Dualist Compromise',
        whyTempting: 'None.',
        refutation: 'Buddhist anti-creationism rejects Īśvara completely.',
      },
      3: {
        trapName: 'Sāṃkhya Retreat',
        whyTempting: 'None.',
        refutation: 'BCA 9.127–137 refutes prakṛti right next.',
      },
    },
  },
  {
    id: 'madh-q223',
    number: 223,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.35–39 Bodhisattva Activity Without Conceptual Grasp',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.35–39',
    stem: 'Immediately after declaring in BCA 9.34 that conceptual intellect comes to peace beyond existence and non-existence, how does Śāntideva answer the fear that an awakened Buddha would then become inert and stop helping beings?',
    options: [
      'He concedes Buddhas cease all compassionate activity upon awakening.',
      'He compares the Buddha to a wish-fulfilling jewel (cintāmaṇi) or wish-granting tree—which fulfills beings’ aspirations effortlessly without deliberative ego-thought, propelled by the momentum of past bodhisattva vows and beings’ merit.',
      'He says Buddhas regain an Ātman solely for teaching.',
      'He argues Buddhas hire angels to teach in their place.',
    ],
    correctIndex: 1,
    correctExplanation:
      'BCA 9.35–39 (echoing Candrakīrti’s MA 11 and Ratnagotravibhāga similes) invokes the wish-fulfilling gem (cintāmaṇi) and Garuḍa-shrine pillar: prior aspiration-vows and beings’ receptivity generate spontaneous, non-conceptual compassionate activity long after conceptual grasping ceases.',
    teachingTakeaway:
      'Non-conceptual wisdom (9.34) and tireless compassionate responsiveness (9.35–39) co-exist via effortless vow-momentum.',
    distractorAnalysis: {
      0: {
        trapName: 'Quietist Inertness Trap',
        whyTempting: 'Literally the pūrvapakṣa question in 9.35!',
        refutation: '9.36–39 explicitly refutes inertness.',
      },
      2: {
        trapName: 'Ātman Relapse',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Theistic Fabrication',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
    },
  },
  {
    id: 'madh-q224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 18.6–7 Pedagogical Accommodation vs. Ultimate Silence',
    sourceAnchor: 'Nāgārjuna, MMK 18.6–7',
    stem: 'In MMK 18.6–7, how does Nāgārjuna explain why the Buddhas sometimes spoke of "self" (ātman), sometimes of "non-self" (anātman), and sometimes of "neither self nor non-self"?',
    options: [
      'Because the Buddhas contradicted themselves out of forgetfulness.',
      'Because there are three different Buddhas teaching three contradictory truths.',
      'As skillful pedagogical steps: teaching "self" to ward off nihilism/amoralism in coarse listeners, "non-self" to break eternalist ego-clinging, and "neither" when conceptual mind-objects cease (citta-gocare nivṛtte).',
      'Because "self" is ultimate truth while "non-self" is conventional.',
    ],
    correctIndex: 2,
    correctExplanation:
      'MMK 18.6 explains the pedagogical diversity of Buddhavacana (ātman, anātman, neither), while 18.7 immediately clarifies: "When the domain of thought ceases, what can be named ceases; truly, dharmatā like nirvāṇa is unarisen and unceased."',
    teachingTakeaway:
      'MMK 18.6–7 reconciles diverse canonical statements as graduated skillful means (upāya) pointing toward prapañca-cessation.',
    distractorAnalysis: {
      0: {
        trapName: 'Inconsistency Claim',
        whyTempting: 'None.',
        refutation: 'MMK 18.6–7 harmonizes them deliberately.',
      },
1: {
        trapName: 'Poly-Doctrinal Split',
        whyTempting: 'None.',
        refutation: 'One unified awakening, diverse pedagogy.',
      },
      3: {
        trapName: 'Self-Truth Inversion',
        whyTempting: 'Opposite of Buddhist anātman.',
        refutation: 'Even 18.6 treats "self" purely as pedagogical accommodation against moral nihilism.',
      },
    },
  },
  {
    id: 'madh-q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 24.1–6 The Abhidharma Realist’s Four-Noble-Truths Objection',
    sourceAnchor: 'Nāgārjuna, MMK 24.1–6',
    stem: 'Why does the Abhidharma opponent in MMK 24.1–6 accuse Nāgārjuna of destroying the Three Jewels (Buddha, Dharma, Saṅgha) and the Four Noble Truths?',
    options: [
      'Because the opponent assumes "everything is empty" means "nothing arises or ceases at all"—so there can be no real suffering, no real cause of suffering, no cessation, no path, and no four fruits of the noble ones.',
      'Because Nāgārjuna burned Abhidharma manuscripts.',
      'Because Nāgārjuna rejected monastic ordination.',
      'Because Nāgārjuna claimed only Brahmanical Vedas are true.',
    ],
    correctIndex: 0,
    correctExplanation:
      'MMK 24.1–6 voices the classic realist anxiety: equating *śūnya* with *non-existent/unarisen*, the opponent thinks emptiness abolishes impermanent dharmas, karmic fruits, the Path, and the Buddha—prompting Nāgārjuna’s legendary Two-Truths and dependent-origination rejoinder in 24.7–40.',
    teachingTakeaway:
      'Every time someone objects "Buddhism teaches emptiness, so why follow ethics?", they are repeating MMK 24.1–6.',
    distractorAnalysis: {
1: {
        trapName: 'Historical Fabrication',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Anti-Monastic Myth',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna was a monastic master.',
      },
      3: {
        trapName: 'Vedānta Confusion',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q226',
    number: 226,
    tier: 'Expert',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'Contrast Between Vigrahavyāvartanī and Dignāga’s Pramāṇa Project',
    sourceAnchor: 'VV 31–51 vs. Dignāga, Pramāṇasamuccaya Ch. 1; Prasannapadā Ch. 1',
    stem: 'How does Candrakīrti in Prasannapadā Ch. 1 use Nāgārjuna’s Vigrahavyāvartanī (vv. 31–51) against Dignāga’s later Buddhist epistemology?',
    options: [
      'He rejects VV and converts to Dignāga’s system.',
      'He extends VV’s anti-Nyāya mutual-dependence critique directly to Dignāga’s pramāṇa-phala and svalakṣaṇa theory, arguing that even Buddhist pramāṇas cannot claim intrinsic self-grounding (svasaṃvedana) or irreducible foundations apart from conventional interdependence.',
      'He claims Dignāga actually wrote VV.',
      'He restricts VV strictly to Vedic grammar.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even though Dignāga transformed Nyāya realism into a nominalist Buddhist epistemology, Candrakīrti saw that Dignāga’s self-certifying *svasaṃvedana* and bare *svalakṣaṇas* still fell prey to Nāgārjuna’s VV 31–51 anti-foundationalism—hence Candrakīrti’s preference for four ungrounded worldly pramāṇas.',
    teachingTakeaway:
      'Prasannapadā Ch. 1 turns Nāgārjuna’s anti-Nyāya VV arguments against Buddhist Pramāṇavāda itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Doctrinal Flip',
        whyTempting: 'None.',
        refutation: 'Candrakīrti defends VV wholeheartedly.',
      },
      2: {
        trapName: 'Authorship Absurdity',
        whyTempting: 'None.',
        refutation: 'Nāgārjuna wrote VV centuries before Dignāga.',
      },
      3: {
        trapName: 'Scope Fabrication',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q227',
    number: 227,
    tier: 'Basic',
    subfield: 'two-truths-ethics',
    topic: 'Six Pāramitās in Ratnāvalī & Bodhicaryāvatāra',
    sourceAnchor: 'Ratnāvalī Ch. 5; Bodhicaryāvatāra Chs. 5–9',
    stem: 'How do both Nāgārjuna (Ratnāvalī) and Śāntideva (Bodhicaryāvatāra) integrate the Perfection of Wisdom (prajñāpāramitā) with the first five perfections (generosity, ethics, patience, vigor, meditation)?',
    options: [
      'Wisdom replaces ethics so bodhisattvas need not keep precepts.',
      'Generosity is only for kings while meditation is only for gods.',
      'The first five perfections cultivate merit and purify emotional obstructions, while wisdom realizing emptiness frees them from self-grasping ("three-circle purity," trimaṇḍala-pariśuddhi), turning ordinary virtue into transcendent pāramitā.',
      'Patience contradicts emptiness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Echoing Prajñāpāramitā sūtras, Ratnāvalī and BCA integrate the six perfections cleanly: generosity, ethics, and patience build compassionate merit, while prajñā dissolves attachment to giver, gift, and recipient (trimaṇḍala), liberating all five prior virtues from ego-clinging.',
    teachingTakeaway:
      'Threefold emptiness (giver, act, recipient) transforms ordinary morality into Mahāyāna pāramitā.',
    distractorAnalysis: {
      0: {
        trapName: 'Antinomian Replacement Error',
        whyTempting: 'None.',
        refutation: 'Both texts fiercely emphasize moral precepts.',
      },
1: {
        trapName: 'Vocational Split',
        whyTempting: 'None.',
        refutation: 'All six perfections are for every bodhisattva.',
      },
      3: {
        trapName: 'Ethical Conflict Error',
        whyTempting: 'None.',
        refutation: 'BCA 6 roots patience directly in dependent origination.',
      },
    },
  },
  {
    id: 'madh-q228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'two-truths-ethics',
    topic: 'Avoiding Nihilism About Karma in Madhyamaka',
    sourceAnchor: 'MMK 17, 24.18; Ratnāvalī 1.56–62; MA 6.39–44',
    stem: 'How do Nāgārjuna and Candrakīrti explain why karmic actions still produce results later even though actions lack intrinsic svabhāva and perish without an ālayavijñāna?',
    options: [
      'Because a god keeps a written ledger of every person’s karma.',
      'Because karma actually fails to ripen in Madhyamaka.',
      'Because karma exists as eternal physical particles clinging to Ātman.',
      'Because actions lack intrinsic arising and ceasing, they do not "vanish into absolute non-existence" at the moment of acting—rather, conventional karmic ripening operates across dependently linked streams like dream-events or reflections without needing permanent dharmas or a storehouse soul.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In MA 6.39–44 (following MMK 17), Candrakīrti stresses that because an action never arose with intrinsic svabhāva, it does not undergo total intrinsic annihilation either; hence dependent continuity reliably connects deed and result conventionally without Sarvāstivāda past-dharmas or Yogācāra ālayavijñāna.',
    teachingTakeaway:
      'Denying intrinsic moment-substances dissolves the pseudo-problem of how an "entity" jumps across time.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Ledger Error',
        whyTempting: 'Nyāya invokes Īśvara as karmic dispenser.',
        refutation: 'Refuted by Madhyamaka.',
      },
1: {
        trapName: 'Akriyāvāda Error',
        whyTempting: 'None.',
        refutation: 'Directly refuted in MMK 24 and Ratnāvalī 1.',
      },
      2: {
        trapName: 'Jain Karma-Matter Error',
        whyTempting: 'Jainism treats karma as fine matter.',
        refutation: 'Rejected by Buddhism.',
      },
    },
  },
  {
    id: 'madh-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'catuskoti-negation-logic',
    topic: 'How Śūnyatāśūnyatā Differs From Advaita Nirguṇa Brahman',
    sourceAnchor: 'MMK 13.7–8, 22.11; Gaudapāda/Śaṅkara contrast',
    stem: 'What philosophical feature sharply separates Nāgārjuna’s śūnyatāśūnyatā ("emptiness of emptiness") from Advaita Vedānta’s nirguṇa Brahman (attributeless Absolute)?',
    options: [
      'There is zero philosophical difference between śūnyatā and Brahman.',
      'Nirguṇa Brahman is an unconditioned, eternal, self-existing pure Being/Consciousness (sat-cit) that cannot be empty of its own intrinsic nature, whereas śūnyatāśūnyatā explicitly denies any self-existing Absolute substratum behind phenomena.',
      'Advaita teaches nihilism while Madhyamaka teaches eternal Ātman.',
      'Nāgārjuna adopted nirguṇa Brahman directly from Śaṅkara.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Advaita’s nirguṇa Brahman is *svabhāva par excellence*—eternal, independent, non-dependent pure Being/Awareness standing as the unchanging ground of māyā. By contrast, śūnyatāśūnyatā insists emptiness is merely the relational lack of svabhāva of phenomena and has zero independent existence of its own.',
    teachingTakeaway:
      'Never equate śūnyatā with Brahman: one denies intrinsic independent Being everywhere, the other asserts it as ultimate.',
    distractorAnalysis: {
      0: {
        trapName: 'Perennialist Collapse',
        whyTempting: 'Both reject conceptual labels and duality.',
        refutation: 'Their foundational ontologies (non-dependent Sat-Cit vs. universal niḥsvabhāvatā) are diametrically opposed.',
      },
      2: {
        trapName: 'Complete Polarity Flip',
        whyTempting: 'None.',
        refutation: 'Completely backward.',
      },
      3: {
        trapName: '500-Year Chronological Flip',
        whyTempting: 'Some scholars argue Śaṅkara/Gauḍapāda borrowed Madhyamaka dialectic.',
        refutation: 'Nāgārjuna lived ~500 years *before* Śaṅkara!',
      },
    },
  },
  {
    id: 'madh-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Four-Valued Logic (FDE) vs. Traditional Catuṣkoṭi',
    sourceAnchor: 'Priest (2018), The Fifth Corner of Four; Ruegg (1977)',
    stem: 'In formal paraconsistent FDE (First-Degree Entailment) reconstructions of the catuṣkoṭi, what does Graham Priest identify as "the fifth corner" beyond the four truth values (True, False, Both, Neither)—and how does traditional Prāsaṅgika interpret it?',
    options: [
      'Traditional Prāsaṅgika affirms the fifth corner as an eternal cosmic soul.',
      'Priest identifies the fifth corner with Sarvāstivāda future dharmas.',
      'Priest associates ultimate reality/ineffability (emptiness beyond all four corners) with a fifth semantic status "None/Empty" (or ineffable beyond the four), whereas traditional Prāsaṅgika insists there is *no* fifth ontological status—negating all four corners via prasajya simply dissolves essentialist predicates.',
      'Both agree the four corners denote physical compass directions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *The Fifth Corner of Four*, Priest formalizes a 5-valued semantic structure (adding an empty/ineffable value beyond T, F, Both, Neither) to model catuṣkoṭi-vinirmukta, whereas traditional Prāsaṅgikas reject attributing a distinct semantic realm beyond prasajya rejection of false presuppositions.',
    teachingTakeaway:
      'Comparing Priest’s formal semantics with classical prasajya exegesis illuminates both the power and limits of modern symbolic logic.',
    distractorAnalysis: {
0: {
        trapName: 'Ātman Projection',
        whyTempting: 'None.',
        refutation: 'Prāsaṅgika rejects an eternal soul completely.',
      },
      1: {
        trapName: 'Abhidharma Mix-Up',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Literal Compass Error',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
    },
  },
  {
    id: 'madh-q231',
    number: 231,
    tier: 'Intermediate',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Āryadeva’s Critique of Vaiśeṣika Whole (Avayavin) & Inherence',
    sourceAnchor: 'Āryadeva, Catuḥśataka Ch. 9 & 14',
    stem: 'In Catuḥśataka, how does Āryadeva dismantle the Nyāya–Vaiśeṣika claim that a whole pot is a distinct entity (avayavin) residing in its parts via the relation of inherence (samavāya)?',
    options: [
      'By accepting samavāya as the sole permanent relation.',
      'By appealing to Sāṃkhya guṇas.',
      'By arguing pots exist only as numbers.',
      'By asking whether the whole resides completely in each part (which would multiply the whole into many wholes) or partially in each part (which gives the "indivisible" whole spatial parts)—and noting that inherence itself needs another relation to connect to parts, sparking infinite regress.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Āryadeva applies the classic part-whole penetration dilemma: a distinct avayavin cannot dwell wholly in every thread/potsherd nor partially without shattering its unity, and positing samavāya as an independent relational glue triggers an infinite regress of inherences.',
    teachingTakeaway:
      'Notice how Āryadeva’s anti-avayavin argument links directly to Candrakīrti’s Sevenfold Chariot Analysis (#2–5).',
    distractorAnalysis: {
      0: {
        trapName: 'Vaiśeṣika Capitulation',
        whyTempting: 'None.',
        refutation: 'Madhyamaka refutes samavāya.',
      },
1: {
        trapName: 'Wrong School',
        whyTempting: 'None.',
        refutation: 'Āryadeva refutes Sāṃkhya too.',
      },
      2: {
        trapName: 'Pythagorean Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'madh-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Kamalaśīla’s Madhyamakāloka & Bhāvanākrama Continuity',
    sourceAnchor: 'Kamalaśīla, Madhyamakāloka & Bhāvanākrama',
    stem: 'How did Śāntarakṣita’s disciple Kamalaśīla (famous for the Samye Debate) defend and extend the Svātantrika Madhyamaka lineage in India and Tibet?',
    options: [
      'By composing Madhyamakāloka ("Light of the Middle Way") defending autonomous Dignāgan reasoning (ekānekaviyoga) for ultimate emptiness and writing the Bhāvanākrama ("Stages of Meditation") showing analytical wisdom (prajñā/vipaśyanā) and calm abiding (śamatha) work together.',
      'By rejecting logical reasoning in meditation and advocating total blank-mind quietism.',
      'By converting Madhyamaka into Sarvāstivāda.',
      'By refuting Śāntarakṣita completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kamalaśīla’s *Madhyamakāloka* is a major Svātantrika treatise defending autonomous reasoning and Yogācāra-Madhyamaka synthesis, while his three *Bhāvanākrama* texts famously defended graduated ethical-analytical wisdom against subitist non-conceptualism at Samye.',
    teachingTakeaway:
      'Kamalaśīla proved that analytical Madhyamaka reasoning is itself a vital engine of meditative transformation.',
    distractorAnalysis: {
1: {
        trapName: 'Moheyan Position Mix-Up',
        whyTempting: 'Blank-mind non-conceptualism was Kamalaśīla’s *opponent* at Samye!',
        refutation: 'Kamalaśīla specifically defeated that view in the Bhāvanākrama.',
      },
      2: {
        trapName: 'School Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Lineage Error',
        whyTempting: 'None.',
        refutation: 'Kamalaśīla was Śāntarakṣita’s devoted disciple and commentator (Tattvasaṃgrahapañjikā).',
      },
    },
  },
  {
    id: 'madh-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Later Tibetan Diagnostic of Svātantrika: "Conventional Svalakṣaṇa"',
    sourceAnchor: 'Tsongkhapa, Essence of True Eloquence (Legs bshad snying po)',
    stem: 'According to Tsongkhapa’s influential later Prāsaṅgika synthesis, what *subtle ontological root* distinguishes Svātantrika from Prāsaṅgika beneath their logical disagreement over svatantra syllogisms?',
    options: [
      'Svātantrikas believe external objects are eternal ultimately.',
      'Prāsaṅgikas believe nirvāṇa has svabhāva while Svātantrikas do not.',
      'Svātantrikas assert that phenomena possess a minimal intrinsic characteristic-existence (svalakṣaṇa / rang gi mtshan nyid kyis grub pa) *conventionally*—enabling shared subjects in autonomous syllogisms—whereas Prāsaṅgikas deny intrinsic characteristic-existence even conventionally.',
      'Svātantrikas reject the perfection of wisdom.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tsongkhapa traced Bhāviveka’s and Śāntarakṣita’s insistence on shared subjects and "paramārthataḥ" to a subtle ontological thesis: granting conventional phenomena intrinsic defining establishment (*svalakṣaṇasiddha* conventionally), which Candrakīrti’s MA 6.34–35 explicitly rejects.',
    teachingTakeaway:
      'Tsongkhapa’s diagnosis—conventional *svalakṣaṇa* vs. pure nominal *upādāya prajñapti*—remains the classic key to reading the two schools.',
    distractorAnalysis: {
      0: {
        trapName: 'Ultimate Realism Caricature',
        whyTempting: 'None.',
        refutation: 'Both schools deny ultimate essence.',
      },
1: {
        trapName: 'Nirvāṇa Flip',
        whyTempting: 'None.',
        refutation: 'Prāsaṅgika denies svabhāva to nirvāṇa too.',
      },
      3: {
        trapName: 'Anti-Prajñā Myth',
        whyTempting: 'None.',
        refutation: 'Bhāviveka’s commentary is literally titled *Prajñāpradīpa* ("Lamp of Wisdom")!',
      },
    },
  },
  {
    id: 'madh-q234',
    number: 234,
    tier: 'Intermediate',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti on the Bodhisattva’s Six/Ten Perfections in MA 1–5',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra Chs. 1–5',
    stem: 'In Madhyamakāvatāra Chapters 1–5 (leading up to Ch. 6 on Wisdom), which sequence of bodhisattva perfections does Candrakīrti expound?',
    options: [
      'Earth, Water, Fire, Wind, and Space.',
      'Logic, Grammar, Medicine, Astrology, and Metallurgy.',
      'Perception, Inference, Testimony, Analogy, and Absence.',
      'Generosity (dāna, Ch. 1), Ethical Discipline (śīla, Ch. 2), Patience (kṣānti, Ch. 3), Vigor (vīrya, Ch. 4), and Meditative Concentration (dhyāna, Ch. 5).',
    ],
    correctIndex: 3,
    correctExplanation:
      'MA 1–10 maps chapter-by-chapter onto the ten pāramitās and ten bhūmis: Ch. 1 (Generosity/Joyful bhūmi), Ch. 2 (Ethics/Stainless), Ch. 3 (Patience/Luminous), Ch. 4 (Vigor/Radiant), Ch. 5 (Concentration/Difficult to Conquer), and Ch. 6 (Wisdom/Approaching).',
    teachingTakeaway:
      'Madhyamakāvatāra is literally a complete ten-stage bodhisattva manual, not just an isolated epistemology tract.',
    distractorAnalysis: {
0: {
        trapName: 'Five Elements',
        whyTempting: 'Mahābhūtas.',
        refutation: 'Not MA 1–5.',
      },
      1: {
        trapName: 'Five Sciences Mix-Up',
        whyTempting: 'Traditional Indian Buddhist pañcavidyā.',
        refutation: 'Not the chapters of MA.',
      },
      2: {
        trapName: 'Mīmāṃsā/Nyāya Pramāṇas',
        whyTempting: 'List of pramāṇas.',
        refutation: 'Not MA 1–5.',
      },
    },
  },
  {
    id: 'madh-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Why Candrakīrti Compares Conventional Designations to "Rāhu’s Head" and "Ears of Wheat"',
    sourceAnchor: 'Candrakīrti, Prasannapadā Ch. 1; MA 6',
    stem: 'In Prasannapadā Chapter 1, why does Candrakīrti cite idiomatic worldly expressions like "Rāhu’s head" (even though Rāhu *is* just a disembodied head) or "the body of a stone statue" as examples of lokaprasiddha?',
    options: [
      'To show that worldly convention operates practically via grammatical/conceptual imputations without needing an underlying distinct real referent (svabhāva)—so philosophers must not force everyday speech onto an essentialist Procrustean bed.',
      'To endorse mythological astronomy as ultimate truth.',
      'To prove stone statues are alive.',
      'To forbid Sanskrit poetry.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Candrakīrti uses "Rāhu’s head" and "the statue’s body" brilliantly: in strict ontology there is no extra Rāhu apart from the head, nor statue apart from the carved stone—yet ordinary language handles genitives effortlessly without requiring a hidden intrinsic owner.',
    teachingTakeaway:
      'Grammar ("my body," "Rāhu’s head") creates linguistic subjects conventionally—only metaphysicians hallucinate intrinsic owners behind them.',
    distractorAnalysis: {
      1: {
        trapName: 'Mythological Literalism',
        whyTempting: 'Rāhu is an eclipse myth.',
        refutation: 'Candrakīrti cites it strictly as a linguistic-grammatical idiom.',
      },
      2: {
        trapName: 'Animist Error',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      3: {
        trapName: 'Anti-Poetry Error',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q236',
    number: 236,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti on Buddhahood’s Non-Dual Body & Dharmakāya (MA Ch. 11)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra Ch. 11 (vv. 1–20)',
    stem: 'In the concluding Chapter 11 of Madhyamakāvatāra (on the Ground of Buddhahood), how does Candrakīrti describe the Buddha’s Dharmakāya?',
    options: [
      'As an eternal, self-aware cosmic substance possessing intrinsic qualities separate from emptiness.',
      'As the complete pacification of all conceptual fuel (prapañca)—the non-arisen, non-ceasing ultimate nature of phenomena—while compassionate Sambhogakāya and Nirmāṇakāya manifestations appear effortlessly to beings without the Buddha reifying them.',
      'As physical atoms preserved inside relics.',
      'As annihilation into blank unconsciousness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'MA 11 describes Dharmakāya as the burning away of all conceptual fuel in the fire of non-dual wisdom, while Sambhogakāya and Nirmāṇakāya arise spontaneously like echoes or reflections through past bodhisattva vows and beings’ merit.',
    teachingTakeaway:
      'Even at the pinnacle of Buddhahood (MA 11), Prāsaṅgika refuses to turn Dharmakāya into a non-empty svabhāva-substance.',
    distractorAnalysis: {
      0: {
        trapName: 'Shentong Absolutism',
        whyTempting: 'Sounds elevated.',
        refutation: 'Candrakīrti describes Dharmakāya via emptiness/pacification of prapañca, not intrinsic svabhāva.',
      },
      2: {
        trapName: 'Relic Reduction',
        whyTempting: 'None.',
        refutation: 'Relics belong to rūpakāya traces, not Dharmakāya.',
      },
      3: {
        trapName: 'Annihilationism',
        whyTempting: 'None.',
        refutation: 'MA 11 explicitly describes tireless compassionate Buddha-activity.',
      },
    },
  },
  {
    id: 'madh-q237',
    number: 237,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Dedication of Merit (BCA Ch. 10)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra Ch. 10',
    stem: 'How does the final chapter (Chapter 10, Pariṇāmanā) of Śāntideva’s Bodhicaryāvatāra culminate the philosophical journey of Chapters 8 and 9?',
    options: [
      'By summarizing Nyāya syllogisms.',
      'By declaring that emptiness makes dedicating merit meaningless.',
      'By asking for personal rebirth in a secluded heaven.',
      'By praying that all beings—especially those in hells, hungry ghosts, and illness—find relief, and dedicating all merit toward universal awakening until space itself endures.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Following Ch. 9’s austere Prāsaṅgika wisdom, BCA Ch. 10 bursts into cosmic universal dedication ("May I be a protector for those without one, a boat for travelers, medicine for the sick..."), demonstrating that realizing emptiness unleashes boundless active compassion.',
    teachingTakeaway:
      'BCA 10.55 ("As long as space endures...") is the most beloved ethical-soteriological vow in Mahāyāna Buddhism.',
    distractorAnalysis: {
0: {
        trapName: 'Genre Error',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      1: {
        trapName: 'Nihilist Ending Myth',
        whyTempting: 'None.',
        refutation: 'BCA 10 is pure universal dedication.',
      },
      2: {
        trapName: 'Egoistic Goal Error',
        whyTempting: 'None.',
        refutation: 'Directly opposes BCA 8 & 10.',
      },
    },
  },
  {
    id: 'madh-q238',
    number: 238,
    tier: 'Intermediate',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 8.104–106 Answering "Won’t Sharing Others’ Pain Double My Suffering?"',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 8.104–106',
    stem: 'When an objector worries in BCA 8.104–106 that cultivating empathy for all beings’ pain will simply overwhelm the bodhisattva with unbearable extra suffering, how does Śāntideva reply?',
    options: [
      'By noting that if one’s small sorrow prevents vastly greater suffering for multitudes—like a wise father tolerating brief pain to save his child—a compassionate person gladly embraces it; moreover, wisdom into emptiness removes ego-neurosis.',
      'By saying bodhisattvas feel zero sadness ever.',
      'By advising practitioners to avoid feeling compassion for strangers.',
      'By asserting empathy is prohibited by Vinaya.',
    ],
    correctIndex: 0,
    correctExplanation:
      'BCA 8.104–106 answers practically: first, compassionate concern is motivated by reducing *total* suffering (just as one bears a small ache to cure a fatal illness); second, wisdom seeing beings as empty prevents paralyzed ego-despair while keeping care active.',
    teachingTakeaway:
      'Śāntideva anticipates modern debates on "empathic distress" vs. resilient, wisdom-guided compassion.',
    distractorAnalysis: {
1: {
        trapName: 'Callous Stoicism Error',
        whyTempting: 'None.',
        refutation: 'BCA 8.104–106 explicitly acknowledges compassionate sorrow.',
      },
      2: {
        trapName: 'Egoistic Retreat',
        whyTempting: 'None.',
        refutation: 'Opposite of Ch. 8.',
      },
      3: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'madh-q239',
    number: 239,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Critique of Momentary Atomic Wholes (BCA 9.86–98)',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.86–98',
    stem: 'In Bodhicaryāvatāra 9.86–98, how does Śāntideva deconstruct the physical body and microscopic particles (paramāṇus) into emptiness?',
    options: [
      'By affirming indivisible atoms as the ultimate physical truth.',
      'By showing that a body divides into limbs, limbs into fingers, fingers into joints, down to partless atoms—which themselves must have six directional faces to aggregate (hence parts!) or collapse to zero volume, leaving no ultimate material core.',
      'By declaring physical matter is created by Prakṛti.',
      'By claiming fingers do not exist even conventionally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Deploying the classic six-directional mereological critique (echoing Āryadeva CŚ 9 and Vasubandhu Viṃśatikā 12), BCA 9.86–98 dissolves macroscopic physicality down to partless atoms and then shatters partlessness itself—leaving physical form empty of svabhāva.',
    teachingTakeaway:
      'Madhyamaka uses mereological reductionism all the way down—refusing to stop at "fundamental particles" as intrinsic essences.',
    distractorAnalysis: {
0: {
        trapName: 'Vaibhāṣika Atomism Error',
        whyTempting: 'Abhidharma stops at paramāṇus.',
        refutation: 'BCA 9.95–98 explicitly refutes partless paramāṇus.',
      },
      2: {
        trapName: 'Sāṃkhya Error',
        whyTempting: 'None.',
        refutation: 'Refuted in 9.127–137.',
      },
      3: {
        trapName: 'Conventional Denial',
        whyTempting: 'None.',
        refutation: 'Fingers exist conventionally.',
      },
    },
  },
  {
    id: 'madh-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'BCA 9.3–4 Debate Over "Yogic" vs. "Worldly" Refutation',
    sourceAnchor: 'Śāntideva, Bodhicaryāvatāra 9.3–4',
    stem: 'In Bodhicaryāvatāra 9.3–4, Śāntideva states: "There are two kinds of people: yogis and ordinary worldlings; ordinary people are refuted by yogis, and lower yogis by progressively higher yogis." What critical hermeneutic problem arises if one stops at *ordinary* worldlings refuting yogis?',
    options: [
      'None—ordinary sensory perception refutes emptiness permanently.',
      'Lower yogis (Abhidharma) permanently refute Madhyamaka.',
      'If uncritical worldly perception ("seeing permanent pots/self") could veto yogic insight into emptiness, liberation would be impossible; hence Śāntideva limits "worldly consensus" strictly to unanalyzed everyday transactions while reserving ontological adjudication for higher yogic wisdom.',
      'Yogis are forbidden from ever using ordinary language.',
    ],
    correctIndex: 2,
    correctExplanation:
      'BCA 9.3–4 resolves a subtle tension in Madhyamaka epistemology: while Candrakīrti defends *lokaprasiddha* against metaphysicians on everyday conventions, Śāntideva clarifies that when ordinary people reify permanence or intrinsic essence, yogic prajñā overrides worldly delusion—and Madhyamaka overrides Abhidharma and Yogācāra yogis alike.',
    teachingTakeaway:
      'Comparing MA 6’s defense of lokaprasiddha with BCA 9.3–4’s yogic hierarchy prevents turning Candrakīrti into naive folk-realism.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Realism Trap',
        whyTempting: 'Worldlings see solid objects directly.',
        refutation: 'BCA 9.3 explicitly states worldlings are *refuted by yogis*.',
      },
1: {
        trapName: 'Hierarchy Inversion',
        whyTempting: 'None.',
        refutation: 'Higher Madhyamaka yogis refute lower realist yogis.',
      },
      3: {
        trapName: 'Anti-Vyavahāra Error',
        whyTempting: 'None.',
        refutation: 'BCA 9.4 clarifies both parties share conventional examples *without* sharing ultimate essence claims.',
      },
    },
  },
  {
    id: 'madh-q241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'svabhava-critique-mmk',
    topic: 'MMK 22.1–10 Tathāgata Fivefold Search',
    sourceAnchor: 'Nāgārjuna, MMK 22.1–10',
    stem: 'In MMK 22.1 ("Neither the aggregates, nor other than the aggregates, not in them, nor they in him, nor possessing the aggregates—what is the Tathāgata?"), why does Nāgārjuna apply the fivefold analysis specifically to the *Buddha* (Tathāgata)?',
    options: [
      'To show that even the supremely awakened Buddha is empty of intrinsic svabhāva and exists purely in dependence on the aggregates (upādāya), preventing devotees from turning the Buddha into an eternal Ātman.',
      'To prove the historical Buddha never lived.',
      'To argue the Tathāgata possesses six aggregates instead of five.',
      'To adopt Pudgalavāda personalism for Buddhas only.',
    ],
    correctIndex: 0,
    correctExplanation:
      'By applying the exact fivefold search directly to the Tathāgata (22.1–10), Nāgārjuna blocks Buddhist triumphalism from reifying Buddhahood into a crypto-Ātman—culminating in 22.16’s "niḥsvabhāvo Tathāgata, niḥsvabhāvam idaṃ jagat."',
    teachingTakeaway:
      'Nothing—not even the Tathāgata—is exempted from the fivefold search for svabhāva.',
    distractorAnalysis: {
1: {
        trapName: 'Historical Nihilism',
        whyTempting: 'None.',
        refutation: 'Conventionally, the Tathāgata taught the Dharma compassionately.',
      },
      2: {
        trapName: 'Aggregate Fabrication',
        whyTempting: 'None.',
        refutation: 'Five skandhas remain standard.',
      },
      3: {
        trapName: 'Pudgalavāda Exception',
        whyTempting: 'None.',
        refutation: 'MMK 22 explicitly refutes an unfindable Tathāgata-entity.',
      },
    },
  },
  {
    id: 'madh-q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'vigrahavyavartani-epistemology',
    topic: 'VV 58–59 Why Calling Something "Name-Only" Doesn’t Refute Conventional Truth',
    sourceAnchor: 'Nāgārjuna, Vigrahavyāvartanī 57–59',
    stem: 'In Vigrahavyāvartanī 57–59, when Nāgārjuna rejects the opponent’s argument that "names require real intrinsic referents," what is Nāgārjuna’s positive account of naming?',
    options: [
      'Words are strictly meaningless gibberish.',
      'Names operate through shared conventional usage without requiring their referents to possess svabhāva—just as saying "there is no svabhāva" conventionally communicates that absence without inventing a real thing called "non-svabhāva."',
      'Only proper names of kings have svabhāva.',
      'Words create physical pots out of thin air.',
    ],
    correctIndex: 1,
    correctExplanation:
      'VV 57–64 establishes a clean non-essentialist semantics: conventional names track conventional dependent items reliably, and negative terms ("unempty / non-existent svabhāva") function informatively without positing real referents for absences.',
    teachingTakeaway:
      'Linguistic meaning works by social convention and relational contrast, not by pinning labels onto eternal essences.',
    distractorAnalysis: {
      0: {
        trapName: 'Semantic Nihilism',
        whyTempting: 'None.',
        refutation: 'VV explicitly affirms communicative efficacy (jñāpaka).',
      },
      2: {
        trapName: 'Arbitrary Exemption',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Magical Word Realism',
        whyTempting: 'None.',
        refutation: 'Directly refuted in VV 58–59.',
      },
    },
  },
  {
    id: 'madh-q243',
    number: 243,
    tier: 'Advanced',
    subfield: 'two-truths-ethics',
    topic: 'Ratnāvalī’s Critique of Ego-Body Attachment (Ch. 1–2)',
    sourceAnchor: 'Nāgārjuna, Ratnāvalī 2.48–70',
    stem: 'Why does Nāgārjuna devote extended verses in Ratnāvalī Chapter 2 (vv. 48–70) to vivid contemplation of the body’s impurity and composite parts immediately after praising generosity and kingship?',
    options: [
      'To discourage the king from caring for sick citizens.',
      'To argue physical matter is eternal.',
      'To undermine the monarch’s narcissistic clinging to royal luxury and bodily vanity so that state wealth flows freely into hospitals, food relief, and Dharma rather than personal indulgence.',
      'To prove kingship requires ascetic starvation.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ratnāvalī 2.48–70 uses classic Buddhist body-deconstruction (skin, bones, fluids, impermanence) specifically to break royal infatuation and pride—freeing the king’s heart and treasury for generous public care in Chapters 3–4.',
    teachingTakeaway:
      'In Ratnāvalī, bodily non-attachment directly fuels fiscal generosity toward the poor and sick.',
    distractorAnalysis: {
      0: {
        trapName: 'Social Neglect Misreading',
        whyTempting: 'None.',
        refutation: 'Ch. 3–4 explicitly mandates royal hospitals.',
      },
1: {
        trapName: 'Material Permanence Error',
        whyTempting: 'None.',
        refutation: 'Emphasizes impermanence and composite emptiness.',
      },
      3: {
        trapName: 'Extreme Asceticism',
        whyTempting: 'None.',
        refutation: 'Ratnāvalī instructs ethical royal flourishing (abhyudaya), not starvation.',
      },
    },
  },
  {
    id: 'madh-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Comparing Negative Catuṣkoṭi Across MMK 1.1, 22.11, 25.17 & 27.13',
    sourceAnchor: 'Nāgārjuna, MMK 1.1, 22.11, 25.17, 27.13',
    stem: 'Across MMK’s major negative catuṣkoṭis—causation (1.1), Tathāgata predicates (22.11), nirvāṇa (25.17), and past/future self-identity (27.13)—what constant logical rule governs all four?',
    options: [
      'All four replace classical logic with astrological cycles.',
      'Only Ch. 1 negates all four corners while Chs. 22, 25, and 27 affirm corner #3.',
      'Each chapter affirms one of the four corners as ultimate truth.',
      'Every lemma in each tetralemma presupposes intrinsic svabhāva-existence for its domain; negating all four via non-implicative prasajya eliminates every essentialist grid without asserting any hidden fifth essence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Across MMK 1.1, 22.11, 25.17, and 27.13, Nāgārjuna consistently uses exhaustive four-corner prasajya cancellation whenever an opponent tries to capture reality under intrinsic essentialist predicates.',
    teachingTakeaway:
      'Uniformity of negative catuṣkoṭi across causation, Buddha, nirvāṇa, and self demonstrates the architectural coherence of MMK.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
1: {
        trapName: 'Selective Textual Distortion',
        whyTempting: 'None.',
        refutation: 'Chs. 22, 25, and 27 explicitly negate all four corners.',
      },
      2: {
        trapName: 'Corner-Picking Error',
        whyTempting: 'None.',
        refutation: 'All four corners are negated in each cited verse.',
      },
    },
  },
  {
    id: 'madh-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'aryadeva-prasangika-svatantrika',
    topic: 'Why Tibetan Scholars Ranked Candrakīrti Above Bhāviveka',
    sourceAnchor: 'Indo-Tibetan Madhyamaka Reception (Patsab, Tsongkhapa, Gorampa)',
    stem: 'Even though major Tibetan schools (Gelug, Sakya, Kagyu, Nyingma) fiercely debated *how* to interpret Prāsaṅgika, why did virtually all classical Tibetan scholastic lineages elevate Candrakīrti’s Prāsaṅgika above Bhāviveka’s Svātantrika as the supreme Madhyamaka view?',
    options: [
      'Because Bhāviveka wrote in Chinese rather than Sanskrit.',
      'Because Prāsaṅgika refuses to compromise universal emptiness even at the conventional level (rejecting Dignāgan svalakṣaṇas, autonomous essentialist subjects, and Yogācāra svasaṃvedana), carrying Nāgārjuna’s anti-foundationalism through consistently.',
      'Because Candrakīrti accepted Sāṃkhya prakṛti conventionally.',
      'Because Bhāviveka rejected the perfection of compassion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'From the 11th–12th century onward (Atiśa, Patsab, Jayānanda), Tibetan traditions overwhelmingly judged Candrakīrti’s uncompromising Prāsaṅgika—refusing any conventional *svalakṣaṇa* or autonomous syllogistic crutch—as the purest fidelity to Nāgārjuna’s MMK and VV.',
    teachingTakeaway:
      'While Tibet revered Śāntarakṣita historically (establishing Samye), Candrakīrti’s Prāsaṅgika became the normative doctrinal pinnacle.',
    distractorAnalysis: {
      0: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Bhāviveka wrote in Sanskrit.',
      },
      2: {
        trapName: 'School Error',
        whyTempting: 'None.',
        refutation: 'Candrakīrti refutes Sāṃkhya completely.',
      },
      3: {
        trapName: 'Ethical Caricature',
        whyTempting: 'None.',
        refutation: 'Bhāviveka fully upheld bodhisattva compassion.',
      },
    },
  },
  {
    id: 'madh-q246',
    number: 246,
    tier: 'Advanced',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Candrakīrti’s Critique of "Dependence on Future" & Causation Timing (MA 6)',
    sourceAnchor: 'Candrakīrti, Madhyamakāvatāra 6.14–21',
    stem: 'In Madhyamakāvatāra 6.14–21, what fatal temporal dilemma does Candrakīrti press against an opponent asserting that a cause produces an effect intrinsically distinct from it ("other-production")?',
    options: [
      'Only future causes produce past effects.',
      'Time runs backward during meditation.',
      'If cause and effect are simultaneous, they exist independently without causal production; if sequential, when the cause exists the effect does not yet exist, and when the effect arises the cause has ceased—so how can two uncontacted intrinsic entities produce one another?',
      'Seed and sprout are eternally identical.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Echoing MMK 1 & 20, MA 6.14–21 shows that neither simultaneous nor non-simultaneous contact can connect two putatively intrinsic entities ("other" from each other)—leaving dependent co-origination strictly conventional (upādāya prajñapti).',
    teachingTakeaway:
      'Simultaneity makes causation redundant; temporal gap makes intrinsic contact impossible.',
    distractorAnalysis: {
0: {
        trapName: 'Temporal Inversion',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      1: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None.',
        refutation: 'Bogus.',
      },
      3: {
        trapName: 'Self-Production Relapse',
        whyTempting: 'None.',
        refutation: 'Already refuted in MA 6.8–13.',
      },
    },
  },
  {
    id: 'madh-q247',
    number: 247,
    tier: 'Expert',
    subfield: 'candrakirti-prasannapada-avatara',
    topic: 'Prāsaṅgika Acceptance of "Four-Point" Analysis vs. Sevenfold Chariot',
    sourceAnchor: 'Madhyamakāvatāra 6.8–165',
    stem: 'How do Candrakīrti’s two famous analytical schemas in Madhyamakāvatāra Chapter 6—the "Diamond Slivers" (fourfold negation of arising, vv. 8–103) and the "Sevenfold Chariot Analysis" (vv. 150–165)—complement one another?',
    options: [
      'The first establishes the selflessness of persons only; the second establishes the existence of Ātman.',
      'The first belongs to Bhāviveka and the second to Dignāga.',
      'Both prove Vaibhāṣika paramāṇus are eternal.',
      'The Diamond Slivers (4-corner production critique) dismantle intrinsic *causation* across all phenomena (dharma-nairātmya), while the Sevenfold Chariot Analysis dismantles intrinsic *composite identity* across persons and wholes (pudgala-nairātmya & mereological wholes).',
    ],
    correctIndex: 3,
    correctExplanation:
      'MA 6’s architecture deploys the fourfold causation critique (later termed *rdo rje gzegs ma*, "diamond slivers") to establish emptiness of phenomena/dharmin-causes, followed by the Sevenfold Chariot analysis (6.120–165) to establish emptiness of self and composite objects.',
    teachingTakeaway:
      'Causal deconstruction (MA 6.8–103) + mereological deconstruction (MA 6.150–165) leave zero refuge for svabhāva anywhere.',
    distractorAnalysis: {
      0: {
        trapName: 'Ātman Inversion',
        whyTempting: 'None.',
        refutation: 'Both schemas refute intrinsic selfhood.',
      },
1: {
        trapName: 'Author Misattribution',
        whyTempting: 'None.',
        refutation: 'Both are signature pillars of Candrakīrti’s MA 6.',
      },
      2: {
        trapName: 'Atomist Error',
        whyTempting: 'None.',
        refutation: 'Both refute eternal atoms.',
      },
    },
  },
  {
    id: 'madh-q248',
    number: 248,
    tier: 'Basic',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Śāntideva’s Recitation Legend at Nālandā',
    sourceAnchor: 'Tāranātha / Bu ston traditional biography & BCA 9.34',
    stem: 'In classical Buddhist historiography, why was Śāntideva initially nicknamed "Bhusuku" at Nālandā before delivering the Bodhicaryāvatāra aloud?',
    options: [
      'Because he appeared to do nothing except eat (bhuñjāna), sleep (supta), and walk/defecate (kuṭīcara)—until invited to recite an original treatise, where he delivered the Bodhicaryāvatāra.',
      'Because he was a famous royal military general.',
      'Because he rejected Mahāyāna sūtras.',
      'Because he wrote solely in Tibetan.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Traditional accounts (Bu ston, Tāranātha) relate that Śāntideva concealed his vast sūtra-scholarship (evidenced by Śikṣāsamuccaya) under the epithet Bhusuku until challenged to speak at Nālandā, where he recited the Bodhicaryāvatāra—highlighting the text’s blend of humble devotion and towering intellect.',
    teachingTakeaway:
      'Though hagiographical, the Bhusuku account captures Bodhicaryāvatāra’s astonishing fusion of radical humility and razor-sharp philosophy.',
    distractorAnalysis: {
1: {
        trapName: 'Biographical Fabrication',
        whyTempting: 'Śāntideva was born a prince before renouncing.',
        refutation: 'The nickname Bhusuku specifically refers to eating/sleeping/wandering at Nālandā.',
      },
      2: {
        trapName: 'Doctrinal Inversion',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Language Error',
        whyTempting: 'None.',
        refutation: 'Composed in Sanskrit.',
      },
    },
  },
  {
    id: 'madh-q249',
    number: 249,
    tier: 'Advanced',
    subfield: 'santideva-ethical-madhyamaka',
    topic: 'Comparing Candrakīrti and Śāntideva on Ethics & Emptiness',
    sourceAnchor: 'MA 1 & 6; BCA 8 & 9',
    stem: 'Which synthesis accurately characterizes the philosophical relation between Candrakīrti (7th c.) and Śāntideva (8th c.)?',
    options: [
      'Śāntideva rejected Candrakīrti’s Prāsaṅgika method and revived Bhāviveka’s Svātantrika.',
      'Candrakīrti taught ethics only while Śāntideva taught logic only.',
      'Both stand squarely in the Prāsaṅgika lineage—sharing the refutation of Yogācāra paratantra and svasaṃvedana, the critique of Sāṃkhya/Nyāya/Abhidharma realism, and the grounding of bodhisattva compassion in non-ego emptiness—with Śāntideva pioneering the explicit deductive ethics of parātma-samatā.',
      'Śāntideva converted to Yogācāra in BCA Chapter 10.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Candrakīrti and Śāntideva form the twin Indian pillars of Prāsaṅgika Madhyamaka: Candrakīrti supplies the exhaustive commentarial architecture (Prasannapadā, MA), while Śāntideva crafts its unsurpassed poetic-ethical integration (BCA 8–9, Śikṣāsamuccaya).',
    teachingTakeaway:
      'Together, Nāgārjuna, Āryadeva, Buddhapālita, Candrakīrti, and Śāntideva define the classical Prāsaṅgika canon.',
    distractorAnalysis: {
      0: {
        trapName: 'Camp Misalignment',
        whyTempting: 'None.',
        refutation: 'Śāntideva never endorses Bhāviveka’s svatantra-anumāna.',
      },
1: {
        trapName: 'Inverted Caricature',
        whyTempting: 'None.',
        refutation: 'Both integrate ethics and logic deeply.',
      },
      3: {
        trapName: 'Closing Conversion Myth',
        whyTempting: 'None.',
        refutation: 'BCA 10 is pure bodhisattva dedication.',
      },
    },
  },
  {
    id: 'madh-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'catuskoti-negation-logic',
    topic: 'Capstone Synthesis Across MMK, VV, MA 6 & BCA 9',
    sourceAnchor: 'MMK 24.18; VV 29, 46–51; Prasannapadā 1; MA 6.150–165; BCA 8.102, 9.24',
    stem: 'Which overarching philosophical insight unifies Nāgārjuna’s MMK/Vigrahavyāvartanī, Candrakīrti’s Prasannapadā/Madhyamakāvatāra, and Śāntideva’s Bodhicaryāvatāra into a single coherent Madhyamaka project?',
    options: [
      'Using skepticism to prove nothing can ever be known, spoken, or ethically remedied.',
      'Rehabilitating Sarvāstivāda 75-dharma realism via Dignāgan autonomous syllogisms.',
      'Establishing Yogācāra ālayavijñāna as the ultimate unempty substratum behind external illusions.',
      'Demonstrating via non-implicative prasajya dialectic that phenomena, epistemic instruments, minds, and persons lack independent intrinsic nature (svabhāva)—precisely because they arise in mutual dependence (pratītyasamutpāda = śūnyatā)—thereby safeguarding conventional empirical reliability and liberating boundless, ownerless compassion.',
    ],
    correctIndex: 3,
    correctExplanation:
      'From Nāgārjuna’s equation of pratītyasamutpāda and śūnyatā (MMK 24.18) and anti-foundationalist VV 46–51, through Candrakīrti’s Sevenfold Chariot and defense of unanalyzed lokaprasiddha, to Śāntideva’s ownerless-suffering ethics (BCA 8.102) and anti-svasaṃvedana critique (9.24), Madhyamaka consistently shows that emptying all things of svabhāva is the very ground of causal efficacy, rational coherence, and universal compassion.',
    teachingTakeaway:
      'Emptiness of svabhāva = fullness of interdependence, rational clarity, and compassionate ethical agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Nihilism Trap',
        whyTempting: 'Misreads prasajya and no-thesis as total anti-rationalism.',
        refutation: 'Madhyamaka consistently preserves tathyasaṃvṛti and ethical transformation.',
      },
1: {
        trapName: 'Abhidharma–Svātantrika Hybrid Error',
        whyTempting: 'Uses real Buddhist terms.',
        refutation: 'Even Svātantrikas reject Sarvāstivāda ultimate svabhāva, and Prāsaṅgikas reject Dignāgan svatantra syllogisms.',
      },
      2: {
        trapName: 'Yogācāra Merge Trap',
        whyTempting: 'Both are Mahāyāna philosophical schools.',
        refutation: 'Candrakīrti and Śāntideva explicitly refute ālayavijñāna and svasaṃvedana.',
      },
    },
  },
];
