import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'sv-q051',
    number: 51,
    tier: 'Basic',
    subfield: 'canon-vibhasa',
    topic: 'Six Feet of the Sarvāstivāda Abhidharma',
    sourceAnchor: 'Yaśomitra, Abhidharmakośavyākhyā I.3',
    stem: 'Which set accurately lists the six auxiliary "feet" (pāda) surrounding the Jñānaprasthāna in the Ṣaṭpādābhidharma canon?',
    options: [
      'Dhammasaṅgaṇi, Vibhaṅga, Dhātukathā, Puggalapaññatti, Kathāvatthu, Yamaka',
      'Saṅgītiparyāya, Dharmaskandha, Prajñaptiśāstra, Vijñānakāya, Dhātukāya, Prakaraṇapāda',
      'Abhidharmahṛdaya, Abhidharmakośa, Nyāyānusāra, Samayapradīpikā, Abhidharmadīpa, Abhidharmāvatāra',
      'Mahāvibhāṣā, Vibhāṣāśāstra, Abhidharmāmṛtarasa, Pañcavastuka, Tattvasaṅgraha, Tarkabhāṣā',
    ],
    correctIndex: 1,
    correctExplanation:
      'The six canonical pādas of the Sarvāstivāda Abhidharma Piṭaka are Saṅgītiparyāya, Dharmaskandha, Prajñaptiśāstra, Vijñānakāya, Dhātukāya, and Prakaraṇapāda, supporting Kātyāyanīputra’s Jñānaprasthāna.',
    teachingTakeaway:
      'Master the exact six pāda titles to separate canonical Sarvāstivāda texts from Theravāda Pakaraṇas and post-canonical śāstras.',
    distractorAnalysis: {
      0: {
        trapName: 'Theravāda Canon Substitution',
        whyTempting: 'Contains six real canonical Abhidhamma treatises.',
        refutation: 'Those are six of the seven books of the Pāli Theravāda Abhidhamma Piṭaka (omitting Paṭṭhāna).',
      },
      2: {
        trapName: 'Post-Canonical Śāstra Mix-Up',
        whyTempting: 'All six are authentic Sarvāstivāda/Vaibhāṣika treatises.',
        refutation: 'They are later manuals and polemical digests, not the canonical Ṣaṭpādābhidharma.',
      },
      3: {
        trapName: 'Commentarial Anthology Trap',
        whyTempting: 'Includes Vibhāṣā and Pañcavastuka.',
        refutation: 'Mahāvibhāṣā is a commentary, and Tattvasaṅgraha/Tarkabhāṣā are later Mahāyāna pramāṇa works.',
      },
    },
  },
  {
    id: 'sv-q052',
    number: 52,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Vijñānakāya Polemical Focus',
    sourceAnchor: 'Devaśarman, Vijñānakāya ch. 1–2 (T 1539)',
    stem: 'Which pair of doctrines receives the earliest canonical refutation in Devaśarman’s Vijñānakāya (one of the six pādas)?',
    options: [
      'Yogācāra ālayavijñāna and Dignāga’s apoha theory',
      'Moggaliputta’s denial of past/future existence (sarvam asti dispute) and the Pudgalavāda thesis of a real person (pudgala)',
      'Sautrāntika atomic representationalism and Nāgārjuna’s catuṣkoṭi',
      'Tiantai threefold truth and Huayan interpenetration',
    ],
    correctIndex: 1,
    correctExplanation:
      'The opening two chapters of Devaśarman’s Vijñānakāya are famous historical landmarks: Chapter 1 debates Maudgalyāyana/Moggaliputta Tissa (Maudgalyāyana-skandhaka) in defense of sarvam asti, and Chapter 2 refutes the Vātsīputrīya/Pudgalavāda doctrine of an irreducible pudgala.',
    teachingTakeaway:
      'The Vijñānakāya is the Northern Sanskrit counterpart to the Theravāda Kathāvatthu for early Abhidharma sectarian polemics.',
    distractorAnalysis: {
      0: {
        trapName: 'Chronological Anachronism',
        whyTempting: 'Yogācāra and Dignāga are famous later opponents of Vaibhāṣika.',
        refutation: 'Vijñānakāya predates Yogācāra and Dignāga by many centuries.',
      },
      2: {
        trapName: 'Late-Classical Anachronism',
        whyTempting: 'Sautrāntika and Nāgārjuna also opposed Sarvāstivāda.',
        refutation: 'The Vijñānakāya targets early Vibhajyavāda/Moggaliputta presentism and Pudgalavāda, prior to Nāgārjuna and Vasubandhu.',
      },
      3: {
        trapName: 'East Asian Anachronism',
        whyTempting: 'Chinese schools later ranked Sarvāstivāda.',
        refutation: 'Tiantai and Huayan arose centuries later in China.',
      },
    },
  },
  {
    id: 'sv-q053',
    number: 53,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Chinese Translations of the Vibhāṣā',
    sourceAnchor: 'Taishō Tripiṭaka T 1545, T 1546, T 1547',
    stem: 'How many distinct Chinese translations of the Sarvāstivāda Vibhāṣā commentary tradition survive in the Taishō canon, and which one is the complete 200-fascicle Mahāvibhāṣā?',
    options: [
      'One translation only, completed by Kumārajīva in Chang’an',
      'Three translations—by Saṅghabhūti (T 1547), Buddhavarman (T 1546), and Xuanzang’s complete 200-fascicle Abhidharmamahāvibhāṣā (T 1545)',
      'Two translations—one by Bodhidharma and one by Paramārtha',
      'Four translations—all produced during the Song dynasty',
    ],
    correctIndex: 1,
    correctExplanation:
      'Three Chinese Vibhāṣā versions survive: the 14-fascicle Piposha lun translated by Saṅghabhūti (383 CE, T 1547), the 60-fascicle Apitan piposha lun by Buddhavarman/Daotai (437–439 CE, T 1546), and Xuanzang’s complete 200-fascicle Apidamo dapiposha lun (656–659 CE, T 1545).',
    teachingTakeaway:
      'Comparing T 1546 (Buddhavarman) with T 1545 (Xuanzang) allows philologists to detect doctrinal evolution within Kaśmīra orthodoxy itself.',
    distractorAnalysis: {
      0: {
        trapName: 'Kumārajīva Attribution Error',
        whyTempting: 'Kumārajīva translated major Madhyamaka and Satyasiddhi texts.',
        refutation: 'Kumārajīva did not translate the Mahāvibhāṣā.',
      },
      2: {
        trapName: 'Paramārtha Over-Attribution',
        whyTempting: 'Paramārtha translated the earlier Chinese version of the Abhidharmakośabhāṣya (T 1559).',
        refutation: 'Paramārtha translated the Kośa, not the Vibhāṣā, and Bodhidharma translated neither.',
      },
      3: {
        trapName: 'Late-Dynasty Chronology Error',
        whyTempting: 'Song translations preserved some late Tantric/Abhidharma texts.',
        refutation: 'All three Vibhāṣā translations predate or belong to the early Tang (4th–7th c. CE).',
      },
    },
  },
  {
    id: 'sv-q054',
    number: 54,
    tier: 'Basic',
    subfield: 'canon-vibhasa',
    topic: 'Authorship of the Jñānaprasthāna',
    sourceAnchor: 'Jñānaprasthāna (T 1544); Abhidharmakośavyākhyā I.3',
    stem: 'Who authored the Jñānaprasthāna, the central "body" treatise of the Sarvāstivāda Abhidharma?',
    options: [
      'Ārya Kātyāyanīputra',
      'Vasubandhu',
      'Moggaliputta Tissa',
      'Nāgārjuna',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ārya Kātyāyanīputra compiled the Jñānaprasthāna (divided into eight skandhakas/sections), which Kaśmīra Vaibhāṣikas treated as the authoritative foundation of their Abhidharma system.',
    teachingTakeaway:
      'Associate Kātyāyanīputra → Jñānaprasthāna ("body"); Vasumitra → Prakaraṇapāda & Dhātukāya; Devaśarman → Vijñānakāya.',
    distractorAnalysis: {
      1: {
        trapName: 'Kośakāra Swap',
        whyTempting: 'Vasubandhu is the most famous Abhidharma author.',
        refutation: 'Vasubandhu authored the much later Abhidharmakośa, not the canonical Jñānaprasthāna.',
      },
      2: {
        trapName: 'Theravāda Compiler Swap',
        whyTempting: 'Moggaliputta Tissa compiled a pivotal Abhidhamma text.',
        refutation: 'Moggaliputta Tissa compiled the Pāli Kathāvatthu and is actually critiqued in Sarvāstivāda’s Vijñānakāya.',
      },
      3: {
        trapName: 'Madhyamaka Founder Error',
        whyTempting: 'Nāgārjuna engaged Abhidharma categories.',
        refutation: 'Nāgārjuna founded Madhyamaka and critiqued Sarvāstivāda realism.',
      },
    },
  },
  {
    id: 'sv-q055',
    number: 55,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Prakaraṇapāda and the Pañcavastuka',
    sourceAnchor: 'Vasumitra, Prakaraṇapāda ch. 1 (T 1542)',
    stem: 'Which canonical Sarvāstivāda treatise first introduced the fivefold Pañcavastuka taxonomy (rūpa, citta, caitta, viprayukta-saṃskāra, asaṃskṛta) that later organized the 75-dharma system?',
    options: [
      'Dharmaskandha',
      'Prakaraṇapāda (attributed to Vasumitra)',
      'Saṅgītiparyāya',
      'Prajñaptiśāstra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chapter 1 of Vasumitra’s Prakaraṇapāda (Pañcavastuka) established the fivefold categorical division of all dharmas—marking the transition from sūtra-based skandha/āyatana lists to systematic ontological classification.',
    teachingTakeaway:
      'The Pañcavastuka is the structural spine of both the 75-dharma Vaibhāṣika system and the later 100-dharma Yogācāra system.',
    distractorAnalysis: {
      0: {
        trapName: 'Early Sūtra-Commentary Confusion',
        whyTempting: 'Dharmaskandha is an important early pāda surviving partially in Gilgit Sanskrit.',
        refutation: 'Dharmaskandha follows early Āgama topical mātṛkās (śikṣāpada, indriya, skandha), not the fivefold Pañcavastuka.',
      },
      2: {
        trapName: 'Numerical Collection Mix-Up',
        whyTempting: 'Saṅgītiparyāya organizes doctrines systematically.',
        refutation: 'Saṅgītiparyāya mirrors the Saṅgīti-sūtra numerical groups (1s through 10s), not the Pañcavastuka.',
      },
      3: {
        trapName: 'Cosmological Treatise Confusion',
        whyTempting: 'Prajñaptiśāstra classifies worldly phenomena.',
        refutation: 'Prajñaptiśāstra focuses on lokaprajñapti, kāraṇaprajñapti, and karmaprajñapti, not the Pañcavastuka.',
      },
    },
  },
  {
    id: 'sv-q056',
    number: 56,
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    topic: 'Sautrāntika Rejection of Abhidharma Canonicity',
    sourceAnchor: 'Abhidharmakośabhāṣya I.3',
    stem: 'What fundamental dispute over textual authority divides Vaibhāṣikas from Sautrāntikas at the outset of the Abhidharmakośabhāṣya (I.3)?',
    options: [
      'Vaibhāṣikas reject the Vinaya Piṭaka, while Sautrāntikas accept all three Piṭakas',
      'Vaibhāṣikas regard the seven Ṣaṭpādābhidharma treatises as authentic Buddhavacana spoken/authorized by the Buddha, whereas Sautrāntikas treat them as non-canonical human śāstras and recognize only Sūtra and Vinaya as ultimate authority',
      'Vaibhāṣikas accept Sanskrit Mahāyāna sūtras as superior to Āgamas, while Sautrāntikas reject Sanskrit',
      'Both schools deny that any Abhidharma text existed before King Kaniṣka',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.3, Vaibhāṣikas defend the seven canonical Abhidharma works as genuine Buddhavacana (collected from scattered teachings of the Buddha by elders like Kātyāyanīputra), whereas Sautrāntikas ("Sūtra-followers") deny their Buddhavacana status and refuse to accept any Abhidharma claim unverified by Sūtra.',
    teachingTakeaway:
      'The very name "Sautrāntika" ("adhering to Sūtras as final measure") is a polemical rejection of the Vaibhāṣika claim that the Ṣaṭpādābhidharma is Buddhavacana.',
    distractorAnalysis: {
      0: {
        trapName: 'Vinaya Fabrication',
        whyTempting: 'Both schools have distinct monastic recensions.',
        refutation: 'Sarvāstivādins possessed one of the largest, most authoritative Vinaya Piṭakas (Daśabhāṇavāra Vinaya).',
      },
      2: {
        trapName: 'Mahāyāna Intrusion',
        whyTempting: 'Sanskrit is strongly linked with Mahāyāna.',
        refutation: 'Sarvāstivāda is a mainstream Śrāvakayāna nikāya whose Āgama and Abhidharma were transmitted in Sanskrit.',
      },
      3: {
        trapName: 'Late-Origin Overstatement',
        whyTempting: 'Kaniṣka is tied to the Mahāvibhāṣā.',
        refutation: 'Vaibhāṣikas insist the Jñānaprasthāna and six pādas reflect the Buddha’s own words transmitted through early elders.',
      },
    },
  },
  {
    id: 'sv-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Upaśānta & Dharmatrāta in the Hṛdaya Tradition',
    sourceAnchor: 'Upaśānta (T 1551); Dharmatrāta, Saṃyuktābhidharmahṛdaya (T 1552)',
    stem: 'How does Dharmatrāta’s Saṃyuktābhidharmahṛdaya (T 1552) relate to Dharmaśrī’s earlier Abhidharmahṛdaya (T 1550)?',
    options: [
      'It is a Sautrāntika polemic attacking Dharmaśrī’s Gandhāran orthodoxy',
      'It expands Dharmaśrī’s ten-chapter verse digest into eleven chapters, incorporating additional Kaśmīra Vibhāṣā refinements and debates to form the immediate precursor to Vasubandhu’s Kośa',
      'It is a Tibetan translation of Buddhaghosa’s Visuddhimagga',
      'It replaces all 46 caittas with 8 consciousnesses',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dharmatrāta’s Saṃyuktābhidharmahṛdaya ("Miscellaneous Heart of Abhidharma," c. 4th c. CE) expands Dharmaśrī’s verses and Upaśānta’s commentary by adding an eleventh chapter and weaving in more Mahāvibhāṣā debates—serving as the direct textual bridge to Vasubandhu’s Abhidharmakośa.',
    teachingTakeaway:
      'Notice the stylistic evolution: Dharmaśrī (250 verses, 10 chs.) → Upaśānta (commentary) → Dharmatrāta (~596 verses, 11 chs.) → Vasubandhu (~600 verses, 8 chs. + refutation prose).',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Hṛdaya Misreading',
        whyTempting: 'Dharmatrāta occasionally shows Gandhāran nuances.',
        refutation: 'Saṃyuktābhidharmahṛdaya is an admiring expansion and update of Dharmaśrī’s manual, not an attack on it.',
      },
      2: {
        trapName: 'Theravāda Crossover Fiction',
        whyTempting: 'Visuddhimagga is also an encyclopedic manual.',
        refutation: 'Saṃyuktābhidharmahṛdaya is a Sanskrit Sarvāstivāda digest preserved in Chinese (T 1552).',
      },
      3: {
        trapName: 'Yogācāra Retrojection',
        whyTempting: 'Mistakes Abhidharma expansion for Yogācāra revision.',
        refutation: 'Dharmatrāta operates strictly within the six-consciousness Sarvāstivāda framework.',
      },
    },
  },
  {
    id: 'sv-q058',
    number: 58,
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    topic: 'The "Kila" Hermeneutic in Vasubandhu’s Kośakārikās',
    sourceAnchor: 'Abhidharmakośakārikā & Bhāṣya (passim, e.g. II.46, V.25)',
    stem: 'When reading Vasubandhu’s Abhidharmakośakārikās, what does the recurring Sanskrit particle "kila" ("so they say" / "allegedly") typically signal?',
    options: [
      'A personal mystical realization claimed by Vasubandhu alone',
      'A specifically Kaśmīra Vaibhāṣika dogma that Vasubandhu is reporting neutrally in verse before critiquing or rejecting it from a Sautrāntika perspective in the prose Bhāṣya',
      'A direct quotation from a Theravāda Pāli sutta',
      'An unconditioned truth accepted unanimously by all eighteen Buddhist schools',
    ],
    correctIndex: 1,
    correctExplanation:
      'As classical commentators (Yaśomitra, Puguang) note, Vasubandhu uses "kila" ("reportedly/according to them") in his root verses whenever he states a specifically Vaibhāṣika tenet (such as certain viprayukta or causal claims) that he intends to dismantle in his prose Bhāṣya.',
    teachingTakeaway:
      'Spotting "kila" in the Kośa verses tells you immediately that a Sautrāntika ambush is coming in the commentary!',
    distractorAnalysis: {
      0: {
        trapName: 'Devotional Misreading',
        whyTempting: 'Verse texts often assert personal realizations.',
        refutation: 'Kila distances the author from the reported view.',
      },
      2: {
        trapName: 'Pāli Source Misreading',
        whyTempting: 'Vasubandhu does cite sūtras.',
        refutation: 'Kila marks Kaśmīra Vaibhāṣika scholastic claims, not Pāli suttas.',
      },
      3: {
        trapName: 'Consensus Inversion',
        whyTempting: 'Abhidharmakośa is a consensus-style summary.',
        refutation: 'Kila marks the exact opposite: contested Vaibhāṣika dogmas.',
      },
    },
  },
  {
    id: 'sv-q059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Skandhila’s Abhidharmāvatāra',
    sourceAnchor: 'Skandhila, Abhidharmāvatāra (Ru apidamo lun, T 1554)',
    stem: 'How does Skandhila’s Abhidharmāvatāra ("Entrance into Abhidharma," T 1554) structure its presentation of orthodox Sarvāstivāda doctrine?',
    options: [
      'Around the eight ontological categories—the five conditioned skandhas plus the three unconditioned dharmas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha)',
      'Around a line-by-line refutation of Vasubandhu’s Viṃśatikā',
      'Around the twenty-four Paṭṭhāna conditional relations',
      'Around the six Prajñāpāramitā perfections',
    ],
    correctIndex: 0,
    correctExplanation:
      'Skandhila’s concise Kaśmīra manual, the Abhidharmāvatāra (translated by Xuanzang, T 1554), organizes the entire 75-dharma Vaibhāṣika system cleanly under eight chapters/topics: the five skandhas (rūpa, vedanā, saṃjñā, saṃskāra—covering caittas and viprayuktas—and vijñāna) followed by the three asaṃskṛtas.',
    teachingTakeaway:
      'Skandhila is an ideal gateway text alongside the Kośa because it presents pure Vaibhāṣika orthodoxy without Vasubandhu’s Sautrāntika sabotage.',
    distractorAnalysis: {
      1: {
        trapName: 'Target Confusion',
        whyTempting: 'Saṃghabhadra did refute Vasubandhu.',
        refutation: 'Skandhila’s Abhidharmāvatāra is an introductory manual organized by the 8 dharma categories, not a polemic against Viṃśatikā.',
      },
      2: {
        trapName: 'Theravāda Structural Swap',
        whyTempting: '24 paccayas are a famous Abhidharma framework.',
        refutation: '24 paccayas belong to Theravāda’s Paṭṭhāna.',
      },
      3: {
        trapName: 'Mahāyāna Pāramitā Swap',
        whyTempting: 'Six perfections organize Mahāyāna manuals.',
        refutation: 'Skandhila is strictly Śrāvakayāna Vaibhāṣika.',
      },
    },
  },
  {
    id: 'sv-q060',
    number: 60,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Paramārtha vs. Xuanzang on the Abhidharmakośa',
    sourceAnchor: 'Paramārtha (T 1559) vs. Xuanzang (T 1558); Puguang (T 1821)',
    stem: 'What major East Asian scholarly tradition grew directly out of the Chinese translations of Vasubandhu’s Abhidharmakośabhāṣya (by Paramārtha and Xuanzang) and Saṃghabhadra’s Nyāyānusāra?',
    options: [
      'The Chan / Zen Mind-Transmission lineage',
      'The Jushe (Kośa) School (Ch. Jùshè zōng / Jp. Kusha-shū), serving as the foundational Abhidharma curriculum across Tang China and Nara Japan',
      'The Pure Land Nembutsu movement',
      'The Madhyamaka Sanlun school',
    ],
    correctIndex: 1,
    correctExplanation:
      'Paramārtha’s earlier translation (T 1559) and Xuanzang’s superior 651–654 CE translation (T 1558)—buttressed by Xuanzang’s translations of the Mahāvibhāṣā and Nyāyānusāra and commentated by Puguang and Fabao—launched the Jushe/Kusha school as the standard analytical foundation of East Asian Buddhist scholasticism.',
    teachingTakeaway:
      'Even though East Asian Buddhism is overwhelmingly Mahāyāna, monks in Nara Japan and Tang China routinely mastered Vaibhāṣika–Kośa Abhidharma as philosophical basic training.',
    distractorAnalysis: {
      0: {
        trapName: 'Chan Misattribution',
        whyTempting: 'Chan developed in Tang China simultaneously.',
        refutation: 'Chan emphasized non-conceptual transmission, whereas Jushe/Kusha was scholastic Abhidharma.',
      },
      2: {
        trapName: 'Pure Land Swap',
        whyTempting: 'Vasubandhu is linked to a Pure Land treatise in East Asia.',
        refutation: 'The Kośa translations birthed the Jushe/Kusha Abhidharma school, not Pure Land.',
      },
      3: {
        trapName: 'Sanlun Confusion',
        whyTempting: 'Sanlun also studied Indian śāstras.',
        refutation: 'Sanlun ("Three Treatises") is based on Nāgārjuna and Āryadeva (Madhyamaka), not Vasubandhu’s Kośa.',
      },
    },
  },
  {
    id: 'sv-q061',
    number: 61,
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    topic: 'Kaśmīra vs. Gandhāra on Buddha-Speech',
    sourceAnchor: 'Abhidharmakośabhāṣya I.25–26',
    stem: 'In the intra-Sarvāstivāda debate over the ontological nature of Buddhavacana ("the Buddha’s Word" / 80,000 dharma-aggregates), how do the Kaśmīra Vaibhāṣikas differ from the Gandhāran Westerners?',
    options: [
      'Kaśmīra holds Buddhavacana is fundamentally unconditioned ākāśa; Westerners hold it is mental cetanā',
      'Kaśmīra holds Buddhavacana belongs fundamentally to the nāma-pada-vyañjana-kāyas (viprayukta-saṃskāra), whereas certain Westerners identify it directly with physical vocal sound (vāc / śabda-āyatana)',
      'Kaśmīra holds Buddhavacana is written palm-leaf ink; Westerners hold it is silent meditation',
      'Both agree it is exclusively an unconditioned dharma',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.25–26, the Kaśmīra Vaibhāṣikas classify the 84,000 dharma-skandhas (Buddhavacana) under saṃskāra-skandha as nāma-kāya/pada-kāya/vyañjana-kāya (since meaning is semantic structure), whereas others/Westerners classify speech-teaching under rūpa-skandha as vocal sound (vāc / śabda).',
    teachingTakeaway:
      'This exact split illustrates the broader Kaśmīra tendency toward viprayukta realism versus Gandhāran/Sautrāntika sensory economy.',
    distractorAnalysis: {
      0: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Dharma in the ultimate sense can sound unconditioned.',
        refutation: 'Both sides treat spoken/structured teaching as conditioned (saṃskāra or rūpa skandha).',
      },
      2: {
        trapName: 'Textual Materialism Trap',
        whyTempting: 'Books are literally physical objects.',
        refutation: 'Written manuscripts are visual shape/color (rūpa), never the primary Buddhist definition of Buddhavacana.',
      },
      3: {
        trapName: 'Mīmāṃsā Confusion',
        whyTempting: 'Vedic orthodoxy calls the Veda eternal and uncreated.',
        refutation: 'Buddhavacana is conditioned, never an eternal uncaused asaṃskṛta.',
      },
    },
  },
  {
    id: 'sv-q062',
    number: 62,
    tier: 'Expert',
    subfield: 'canon-vibhasa',
    topic: 'Saṅgītiparyāya & Dharmaskandha Provenance',
    sourceAnchor: 'Saṅgītiparyāya (T 1536); Dharmaskandha (T 1537); Gilgit MSS',
    stem: 'Why do modern Buddhologists view the Saṅgītiparyāya and Dharmaskandha as belonging to the earliest stratum of the Ṣaṭpādābhidharma?',
    options: [
      'Because both texts launch detailed polemics against Vasubandhu and Dignāga',
      'Because both texts stay very close to early Āgama/Nikāya sūtra lists (mirroring the Saṅgīti-sūtra and Vibhaṅga-style definitions) without yet deploying the later Pañcavastuka or developed kāritra metaphysics',
      'Because both texts are written exclusively in classical Pāli',
      'Because they eliminate the five skandhas in favor of 75 dharmas',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stratigraphic studies (Frauwallner, Cox, Willemen–Dessein) show Saṅgītiparyāya and Dharmaskandha preserve the oldest layer of Sarvāstivāda Abhidharma—closely parallel to Pāli Saṅgītisutta/Vibhaṅga sūtra commentaries—before Prakaraṇapāda introduced the Pañcavastuka and Jñānaprasthāna systematized the six hetus.',
    teachingTakeaway:
      'Knowing the internal chronology of the Ṣaṭpādābhidharma prevents treating every Vaibhāṣika doctrine as present from day one.',
    distractorAnalysis: {
      0: {
        trapName: 'Reverse Chronology Error',
        whyTempting: 'Polemics are prominent in Abhidharma.',
        refutation: 'Vasubandhu and Dignāga lived roughly 600–800 years after the earliest pādas.',
      },
      2: {
        trapName: 'Language Misattribution',
        whyTempting: 'Early Buddhism is associated with Pāli.',
        refutation: 'Sarvāstivāda preserved its canon in Sanskrit (evidenced by Gilgit/Central Asian Sanskrit Dharmaskandha fragments).',
      },
      3: {
        trapName: 'Taxonomic Anachronism',
        whyTempting: '75 dharmas are the mature Vaibhāṣika hallmark.',
        refutation: 'The 75-dharma schema evolved gradually out of Prakaraṇapāda and Abhidharmahṛdaya/Kośa.',
      },
    },
  },
  {
    id: 'sv-q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Ghoṣaka’s Abhidharmāmṛtarasa',
    sourceAnchor: 'Ghoṣaka, Abhidharmāmṛtarasaśāstra (T 1553)',
    stem: 'Which early Gandhāran/Bactrian compendium by Bhadanta Ghoṣaka (surviving in Chinese as T 1553) provides a concise prose summary of Sarvāstivāda doctrine predating the Abhidharmakośa?',
    options: [
      'Abhidharmāmṛtarasaśāstra ("Taste of the Ambrosia of Abhidharma")',
      'Kathāvatthuppakaraṇa',
      'Vijñaptimātratāsiddhi',
      'Madhyamakāvatāra',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ghoṣaka’s Abhidharmāmṛtarasa ("Ambrosia-Taste of Abhidharma," T 1553, translated in the 3rd c. CE) is one of the earliest surviving post-Vibhāṣā prose manuals of Sarvāstivāda Abhidharma, notable for retaining slightly older lists of caittas and viprayuktas.',
    teachingTakeaway:
      'Alongside Dharmaśrī’s Hṛdaya, Ghoṣaka’s Amṛtarasa documents Sarvāstivāda pedagogy before Vasubandhu standardized the 75-dharma list.',
    distractorAnalysis: {
      1: {
        trapName: 'Theravāda Swap',
        whyTempting: 'Ancient Abhidhamma text.',
        refutation: 'Kathāvatthu is Theravāda.',
      },
      2: {
        trapName: 'Yogācāra Swap',
        whyTempting: 'Xuanzang translated both.',
        refutation: 'Vijñaptimātratāsiddhi is Xuanzang’s compilation of Dharmapāla’s Yogācāra commentary on Vasubandhu’s Triṃśikā.',
      },
      3: {
        trapName: 'Madhyamaka Swap',
        whyTempting: 'Ends in -avatāra like Skandhila’s Abhidharmāvatāra.',
        refutation: 'Madhyamakāvatāra is Candrakīrti’s Prāsaṅgika Madhyamaka work.',
      },
    },
  },
  {
    id: 'sv-q064',
    number: 64,
    tier: 'Basic',
    subfield: 'canon-vibhasa',
    topic: 'Meaning of "Vaibhāṣika"',
    sourceAnchor: 'Abhidharmakośabhāṣya I.3–4',
    stem: 'Why are the orthodox Kaśmīra Sarvāstivādins specifically called "Vaibhāṣikas"?',
    options: [
      'Because they spoke a vernacular Prakrit dialect called Vibhāṣā',
      'Because they treated the Abhidharmamahāvibhāṣā (the Great Commentary on the Jñānaprasthāna) as the authoritative standard of doctrine',
      'Because they rejected all written commentaries in favor of oral debate',
      'Because they divided the Buddha into two separate bodies',
    ],
    correctIndex: 1,
    correctExplanation:
      '"Vaibhāṣika" means "pertaining to / adhering to the Vibhāṣā"—specifically the Kaśmīra Abhidharmamahāvibhāṣā commentary on Kātyāyanīputra’s Jñānaprasthāna.',
    teachingTakeaway:
      'Etymology clarifies sectarianism: Sarvāstivāda = ontological thesis ("all exist"); Vaibhāṣika = textual allegiance ("followers of the Vibhāṣā").',
    distractorAnalysis: {
      0: {
        trapName: 'False Linguistic Etymology',
        whyTempting: 'Bhāṣā literally means speech or language.',
        refutation: 'Vibhāṣā here is a technical exegetical genre ("extensive/analytical commentary"), not a regional dialect.',
      },
      2: {
        trapName: 'Anti-Textual Inversion',
        whyTempting: 'Confuses with Dārṣṭāntika or Chan.',
        refutation: 'Vaibhāṣikas are the most commentary-devoted scholastic school in Abhidharma.',
      },
      3: {
        trapName: 'Dvikāya Confusion',
        whyTempting: 'Vi- can suggest "two" or "division."',
        refutation: 'Vibhāṣā derives from vi + √bhāṣ (to expound extensively/analytically).',
      },
    },
  },
  {
    id: 'sv-q065',
    number: 65,
    tier: 'Expert',
    subfield: 'canon-vibhasa',
    topic: 'Abhidharmadīpa Polemic Against Vasubandhu',
    sourceAnchor: 'Abhidharmadīpa with Vibhāṣāprabhāvṛtti (Jaini ed.)',
    stem: 'In the Sanskrit Neo-Vaibhāṣika treatise Abhidharmadīpa, how does the anonymous commentator characterize Vasubandhu (the Kośakāra) when Vasubandhu adopts Sautrāntika or Mahāyāna-leaning critiques?',
    options: [
      'As an infallible Buddha whose bhāṣya supersedes the Mahāvibhāṣā',
      'Polemically accusing the Kośakāra of slipping into Vaitulika/Mahāyāna nihilism and departing from true Sarvāstivāda reasoning',
      'As an orthodox Theravādin monk from Sri Lanka',
      'As the original founder of the Kaśmīra Vaibhāṣika lineage',
    ],
    correctIndex: 1,
    correctExplanation:
      'The Vibhāṣāprabhāvṛtti commentary on the Abhidharmadīpa sharply attacks the Kośakāra (Vasubandhu) for Sautrāntika heresies and even accuses him of "Vaitulika" (Mahāyāna/emptiness) contamination while correcting his kārikās back toward Kaśmīra orthodoxy.',
    teachingTakeaway:
      'The Abhidharmadīpa shows that Vasubandhu’s shift from Vaibhāṣika → Sautrāntika → Mahāyāna was actively noticed and resisted by Indian Vaibhāṣika contemporaries.',
    distractorAnalysis: {
      0: {
        trapName: 'Eulogistic Misreading',
        whyTempting: 'East Asian and Tibetan traditions revere Vasubandhu as a "Second Buddha."',
        refutation: 'Orthodox Neo-Vaibhāṣika texts like the Abhidharmadīpa and Nyāyānusāra treat Vasubandhu as an adversarial opponent.',
      },
      2: {
        trapName: 'Geographical Confusion',
        whyTempting: 'Theravāda also rejected sarvam asti.',
        refutation: 'The Abhidharmadīpa attacks Vasubandhu as a Sautrāntika/Vaitulika, never as a Sri Lankan Theravādin.',
      },
      3: {
        trapName: 'Founder Swap',
        whyTempting: 'Vasubandhu wrote the most famous summary.',
        refutation: 'Vaibhāṣika predates Vasubandhu by centuries.',
      },
    },
  },
  {
    id: 'sv-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Sūtra Proof for Antarābhava',
    sourceAnchor: 'Abhidharmakośabhāṣya III.10–14',
    stem: 'Which canonical scriptural category do Sarvāstivādins famously cite in Abhidharmakośabhāṣya III.12 to prove the existence of intermediate existence (antarābhava) against Vibhajyavāda denials?',
    options: [
      'The "five kinds of Non-Returners (Anāgāmin)"—specifically the antarāparinirvāyin, who attains nirvāṇa "in the intermediate state"',
      'The four kinds of noble fruits in the Āgama',
      'The ten stages (bhūmi) of the Bodhisattva path',
      'The twelve links of dependent origination in reverse order',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh III.12 cites the canonical typology of five Anāgāmins, led by the antarāparinirvāyin ("one who attains parinirvāṇa in between")—arguing that if there were no antarābhava between death and rebirth in the Rūpadhātu, the term antarāparinirvāyin would be meaningless! (Also citing the Gandharva required for conception and the seven existences/bhavas).',
    teachingTakeaway:
      'Theravāda had to reinterpret "antarā" as "before half the lifespan passes" in the upper realm precisely to dodge this Sarvāstivāda canonical proof!',
    distractorAnalysis: {
      1: {
        trapName: 'Generic Soteriology Trap',
        whyTempting: 'Four fruits are ubiquitous.',
        refutation: 'The four fruits do not specify an "in-between" death-to-rebirth interval.',
      },
      2: {
        trapName: 'Mahāyāna Bhūmi Intrusion',
        whyTempting: 'Daśabhūmika is famous.',
        refutation: 'Vaibhāṣika relies on shared Śrāvakayāna Āgamas, not Mahāyāna sūtras.',
      },
      3: {
        trapName: 'Pratītyasamutpāda Swap',
        whyTempting: 'Rebirth involves pratītyasamutpāda (especially vijñāna entering the womb).',
        refutation: 'While vijñāna-descent and gandharva appear in AKBh III, the specific five-Anāgāmin proof hinges on antarāparinirvāyin.',
      },
    },
  },
  {
    id: 'sv-q067',
    number: 67,
    tier: 'Basic',
    subfield: 'canon-vibhasa',
    topic: 'Eight Skandhakas of the Jñānaprasthāna',
    sourceAnchor: 'Jñānaprasthāna (T 1544)',
    stem: 'How is Kātyāyanīputra’s Jñānaprasthāna structurally organized?',
    options: [
      'Into eight thematic sections (skandhakas): Miscellaneous (Saṅkīrṇaka), Fetters (Saṃyojana), Knowledge (Jñāna), Karma, Great Elements (Mahābhūta), Faculties (Indriya), Concentration (Samādhi), and Views (Dṛṣṭi)',
      'Into two halves: Vinaya rules and Jātaka tales',
      'Into twenty-seven chapters refuting brahmanical opponents line by line',
      'Into twelve verses memorized by novice nuns',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Jñānaprasthāna (often called Aṣṭagrantha, "Eight Books," in earlier translations) consists of eight skandhakas covering miscellaneous topics, fetters, knowledges, karma, four great elements, faculties, concentration, and views.',
    teachingTakeaway:
      'Knowing the alternate name Aṣṭagrantha ("Eight Books") helps connect earlier Chinese translations (such as Zhu Fonian’s T 1543) with Xuanzang’s Jñānaprasthāna (T 1544).',
    distractorAnalysis: {
      1: {
        trapName: 'Piṭaka Confusion',
        whyTempting: 'Jātakas and Vinaya are canonical.',
        refutation: 'Jñānaprasthāna is purely technical Abhidharma.',
      },
      2: {
        trapName: 'MMK Chapter Count Swap',
        whyTempting: '27 chapters is a famous Sanskrit philosophical structure.',
        refutation: '27 chapters belongs to Nāgārjuna’s Mūlamadhyamakakārikā.',
      },
      3: {
        trapName: 'Brevity Error',
        whyTempting: 'Some digests are short verse texts.',
        refutation: 'Jñānaprasthāna is a huge prose treatise spanning 20 fascicles in Xuanzang’s translation.',
      },
    },
  },
  {
    id: 'sv-q068',
    number: 68,
    tier: 'Advanced',
    subfield: 'canon-vibhasa',
    topic: 'Puguang & Fabao’s Tang Kośa Commentaries',
    sourceAnchor: 'Puguang, Jushelun Ji (T 1821); Fabao, Jushelun Shu (T 1822)',
    stem: 'Why are the Tang-dynasty commentaries by Xuanzang’s disciples Puguang (T 1821) and Fabao (T 1822) indispensable for modern Sarvāstivāda scholarship?',
    options: [
      'Because they preserve oral explanations from Xuanzang’s translation bureau, carefully tracking where Vasubandhu deviates from the Mahāvibhāṣā and where Saṃghabhadra corrects him',
      'Because they translated the Pāli Atthasālinī directly from Sinhalese',
      'Because they invented the 75-dharma count independently of India',
      'Because they converted the entire Kośa into Chan kōan dialogues',
    ],
    correctIndex: 0,
    correctExplanation:
      'Puguang’s Jushelun Ji and Fabao’s Jushelun Shu record Xuanzang’s living Kaśmīra/Nālandā oral exegesis—systematically comparing Vasubandhu’s text against the Mahāvibhāṣā and Saṃghabhadra’s Nyāyānusāra (Puguang often leaning toward Xuanzang/Saṃghabhadra’s precision, Fabao occasionally engaging Paramārtha’s older translation).',
    teachingTakeaway:
      'Modern translators like Louis de La Vallée Poussin relied heavily on Puguang and Yaśomitra to decode dense Kośabhāṣya passages.',
    distractorAnalysis: {
      1: {
        trapName: 'Pāli Commentary Confusion',
        whyTempting: 'Atthasālinī is a major Abhidhamma commentary.',
        refutation: 'Atthasālinī is Buddhaghosa’s Pāli Theravāda commentary, unrelated to Puguang/Fabao.',
      },
      2: {
        trapName: 'Chinese-Origin Myth',
        whyTempting: 'Tang masters did innovate Chinese taxonomies.',
        refutation: 'The 75-dharma inventory is thoroughly Indian (Kośa/Nyāyānusāra).',
      },
      3: {
        trapName: 'Genre Confusion',
        whyTempting: 'Tang China saw early Chan emerge.',
        refutation: 'Jushelun Ji and Shu are rigorous scholastic commentaries, not Chan kōans.',
      },
    },
  },
  {
    id: 'sv-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'canon-vibhasa',
    topic: 'Paramārthaśūnyatā-sūtra Citation Battle',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–27, IX',
    stem: 'Why is the Paramārthaśūnyatā-sūtra ("Sūtra on Ultimate Emptiness") quoted by BOTH Sarvāstivādins and Sautrāntikas in their battle over sarvam asti?',
    options: [
      'Sarvāstivādins cite its statement affirming karma and fruits without a self, while Sautrāntikas cite its declaration that "the eye, arising, comes from nowhere; ceasing, goes nowhere" to refute the passage of dharmas from future to past',
      'Because it teaches that all 75 dharmas are illusions like dreams',
      'Because it explicitly names Vasumitra and Saṃghabhadra',
      'Because it was forged in Kaśmīra by Kaniṣka',
    ],
    correctIndex: 0,
    correctExplanation:
      'In AKBh V.25–27, Sautrāntikas wield the Paramārthaśūnyatā-sūtra’s stark dictum—"cakṣur utpadyamānaṃ na kutaścid āgacchati, nirudhyamānaṃ na kvacit saṃnicayaṃ gacchati" ("arising, comes from nowhere; ceasing, accumulates nowhere")—to argue dharmas arise out of prior non-existence, whereas Vaibhāṣikas interpret "nowhere" merely as rejecting spatial migration!',
    teachingTakeaway:
      'Classic canonical tug-of-war: Sautrāntika reads "comes from nowhere" ontologically (ex nihilo); Vaibhāṣika reads it spatially (no physical warehouse).',
    distractorAnalysis: {
      1: {
        trapName: 'Prajñāpāramitā Confusion',
        whyTempting: 'The word Śūnyatā appears in the title.',
        refutation: 'Paramārthaśūnyatā-sūtra is an Āgama/Śrāvakayāna sūtra teaching emptiness of ātman (not Mahāyāna niḥsvabhāvatā).',
      },
      2: {
        trapName: 'Anachronism Trap',
        whyTempting: 'Later commentators are tied to it.',
        refutation: 'It is an early canonical Āgama discourse, centuries before Vasumitra and Saṃghabhadra.',
      },
      3: {
        trapName: 'Forgery Myth',
        whyTempting: 'Polemics often accuse opponents of text tampering.',
        refutation: 'Both schools treat Paramārthaśūnyatā-sūtra as authentic Buddhavacana and dispute only its hermeneutics.',
      },
    },
  },
  {
    id: 'sv-q070',
    number: 70,
    tier: 'Expert',
    subfield: 'canon-vibhasa',
    topic: 'Sarvāstivāda Language & Sanskritization',
    sourceAnchor: 'Vinaya & Āgama fragments; Mahāvibhāṣā ch. 79',
    stem: 'Which linguistic profile characterizes the canonical Sarvāstivāda Abhidharma and Āgama transmission in Northwest India and Central Asia?',
    options: [
      'Pāli exclusively, preserved in Sri Lanka',
      'Buddhist Hybrid Sanskrit transitioning into Classical Sanskrit (with Gandhāran/Northwest Prakrit substrates), reflected in Gilgit/Turfan manuscripts and Chinese transcriptions',
      'Tibetan verse composed directly in Lhasa',
      'Vedic Sanskrit identical to the Ṛgveda',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Theravāda’s Pāli canon, Sarvāstivāda (and Mūlasarvāstivāda) standardized its Tripiṭaka in Sanskrit (evolving from Northwest Prakrit/Gāndhārī substrates into Buddhist Sanskrit and polished Classical Sanskrit by the time of Vasubandhu and the Abhidharmadīpa).',
    teachingTakeaway:
      'This Sanskritization enabled direct technical engagement with Nyāya, Vaiśeṣika, Sāṃkhya, and Mīmāṃsā philosophers across mainland India.',
    distractorAnalysis: {
      0: {
        trapName: 'Pāli Monoculture Error',
        whyTempting: 'Pāli is the best-known Śrāvakayāna language.',
        refutation: 'Sarvāstivāda was the premier Sanskrit Śrāvakayāna tradition.',
      },
      2: {
        trapName: 'Tibetan Transmission Swap',
        whyTempting: 'Mūlasarvāstivāda Vinaya and Abhidharmakośa survive in Tibetan.',
        refutation: 'Tibetan translations were made centuries later from Sanskrit originals.',
      },
      3: {
        trapName: 'Vedic Archaism Error',
        whyTempting: 'Both are Sanskrit.',
        refutation: 'Buddhist Sanskrit differs lexically and grammatically from archaic Vedic Sanskrit.',
      },
    },
  },
  {
    id: 'sv-q071',
    number: 71,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Rūpa-prasāda vs. Gross Fleshly Organ',
    sourceAnchor: 'Abhidharmakośabhāṣya I.9',
    stem: 'In Vaibhāṣika sensory physiology, what specifically constitutes the eye-faculty (cakṣur-indriya) among the 11 rūpa dharmas?',
    options: [
      'The gross fleshly eyeball (golaka) visible in a mirror',
      'Ultra-subtle, invisible translucent matter (rūpa-prasāda) situated within the eyeball serving as the physical support of visual consciousness',
      'The optic nerve impulses inside the brain',
      'A purely mental ray of attention projected outward',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.9, the five sense faculties are not the gross physical organs (adhiṣṭhāna, which belong to visible/tangible mixtures of earth, color, etc.), but invisible, subtle translucent matter (rūpa-prasāda) embedded at the pupil, inner ear, nasal passage, tongue surface, and body.',
    teachingTakeaway:
      'That is why cakṣur-indriya is classified as invisible (anidarśana) yet obstructive (sapratigha)—you can see the eyeball, never the translucent cakṣur-indriya itself!',
    distractorAnalysis: {
      0: {
        trapName: 'Golaka Confusion',
        whyTempting: 'Everyday speech calls the eyeball "the eye."',
        refutation: 'The eyeball is the supporting gross locus (adhiṣṭhāna); if the gross eyeball were the eye-faculty, blind corpses with intact eyeballs would still see!',
      },
      2: {
        trapName: 'Neuroscience Anachronism',
        whyTempting: 'Modern science locates visual processing in optic nerves and cortex.',
        refutation: 'Abhidharma locates sensory faculties in five localized rūpa-prasādas, not neural circuits.',
      },
      3: {
        trapName: 'Mentalist Reduction',
        whyTempting: 'Avoids gross anatomy.',
        refutation: 'Rūpa-prasāda is genuinely physical matter (sapratigha), not mental attention.',
      },
    },
  },
  {
    id: 'sv-q072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Varṇa vs. Saṃsthāna (Color vs. Shape)',
    sourceAnchor: 'Abhidharmakośabhāṣya I.10, IV.3',
    stem: 'How do Kaśmīra Vaibhāṣikas and Sautrāntikas disagree over the ontological status of shape/configuration (saṃsthāna: long, short, square, round) inside visible rūpa-āyatana?',
    options: [
      'Vaibhāṣikas treat shape (saṃsthāna) as a distinct ultimate dravya alongside color (varṇa), whereas Sautrāntikas reduce shape to a mere conceptual designation (prajñapti) for colors arranged in spatial patterns',
      'Vaibhāṣikas reduce shape to mental saṃjñā, whereas Sautrāntikas treat shape as an unconditioned dharma',
      'Both schools deny that colors are dravya-sat',
      'Vaibhāṣikas treat shape as audible sound',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because bodily moral action (kāya-vijñapti) is defined by Vaibhāṣikas as a physical gesture/shape (saṃsthāna), Kaśmīra orthodoxy insists in AKBh I.10 & IV.3 that shape is a real dravya distinct from color—whereas Sautrāntikas argue we never see shape without color and reduce saṃsthāna to prajñapti.',
    teachingTakeaway:
      'Notice how Vaibhāṣika’s ethical theory of bodily karma (kāya-vijñapti = saṃsthāna) forced them into realism about geometric shape!',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Nominalism',
        whyTempting: 'Reverses who is realist and who is nominalist.',
        refutation: 'Vaibhāṣika is the shape-realist; Sautrāntika is the shape-nominalist.',
      },
      2: {
        trapName: 'Color Denial Fiction',
        whyTempting: 'Both critique macro-objects.',
        refutation: 'Both Vaibhāṣika and Sautrāntika accept elemental color-moments (varṇa) as real.',
      },
      3: {
        trapName: 'Sense-Base Confusion',
        whyTempting: 'Both vijñaptis relate to action.',
        refutation: 'Vocal vijñapti is sound (śabda); bodily vijñapti is visible shape (saṃsthāna).',
      },
    },
  },
  {
    id: 'sv-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Three Sources of Avijñapti-rūpa',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.13–17',
    stem: 'What are the three types of avijñapti-rūpa (unmanifest moral matter) recognized in the Abhidharmakośa?',
    options: [
      'Past, present, and future avijñapti',
      'Discipline/restraint (saṃvara), non-restraint/habitual immorality (asaṃvara), and neither-restraint-nor-non-restraint (naiva-saṃvara-nāsaṃvara)',
      'Eye-avijñapti, ear-avijñapti, and mind-avijñapti',
      'Earth, water, and fire avijñapti',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh IV.13 partitions avijñapti-rūpa into three moral streams: (1) saṃvara (vow-restraint: prātimokṣa, dhyāna, and anāsrava vows), (2) asaṃvara (habitual unwholesome commitment, e.g., a butcher’s or executioner’s professional vow of killing), and (3) intermediate/occasional moral deeds (neither formal vow nor lifelong anti-vow, e.g., bowing to a stūpa or occasional theft).',
    teachingTakeaway:
      'Remarkably, unwholesome professional commitments (asaṃvara) generate negative avijñapti-rūpa symmetrically to monastic vows!',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Category Intrusion',
        whyTempting: 'Three times govern conditioned dharmas.',
        refutation: 'Those are temporal states of any dharma, not the three ethical species of avijñapti.',
      },
      2: {
        trapName: 'Sense-Door Confusion',
        whyTempting: 'Vijñāna divides by sense doors.',
        refutation: 'Avijñapti is non-sensory and belongs solely to dharma-āyatana.',
      },
      3: {
        trapName: 'Elemental Error',
        whyTempting: 'Avijñapti depends on the 4 mahābhūtas.',
        refutation: 'It depends on all four mahābhūtas collectively, not divided by element.',
      },
    },
  },
  {
    id: 'sv-q074',
    number: 74,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'When Prātimokṣa Avijñapti Ends',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.38–39',
    stem: 'According to Vaibhāṣika discipline theory (AKBh IV.38), which event automatically terminates a monastic’s prātimokṣa avijñapti-rūpa?',
    options: [
      'Falling into deep dreamless sleep for eight hours',
      'Four causes: formal renunciation of the training (śikṣānikṣepa), death (cyuti), simultaneous appearance of both sex characteristics (ubhayavyañjanotpatti), or the complete disappearance of the Dharma/cutting of wholesome roots (in subtle cases: losing life or violating pārājika—wait: violating pārājika in Vaibhāṣika vs. Vinaya)',
      'Entering the fourth dhyāna absorption',
      'Committing any minor dukkaṭa offense',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh IV.38 lists four terminating causes for prātimokṣa-saṃvara: relinquishing the vow (śikṣānikṣepa), death (since kāma-dhātu body dissolves), becoming hermaphroditic (ubhayavyañjanotpatti), and cutting off wholesome roots (kuśalamūla-samuccheda)—alongside subtle debates on whether a pārājika offense ends it (Vaibhāṣika holds one retains a damaged saṃvara alongside transgression, unlike Dharmaguptaka/others!).',
    teachingTakeaway:
      'Sleep does NOT end avijñapti-rūpa—preserving vow-continuity during sleep was the very reason Vaibhāṣikas invented avijñapti-rūpa!',
    distractorAnalysis: {
      0: {
        trapName: 'Purpose Reversal',
        whyTempting: 'Sleep suspends active deliberation.',
        refutation: 'Avijñapti exists specifically so vows persist uninterruptedly through sleep.',
      },
      2: {
        trapName: 'Dhyāna Confusion',
        whyTempting: 'Fourth dhyāna generates dhyāna-saṃvara.',
        refutation: 'Entering dhyāna adds dhyāna-saṃvara; it never destroys prātimokṣa-saṃvara.',
      },
      3: {
        trapName: 'Rigorist Exaggeration',
        whyTempting: 'Minor infractions break perfection.',
        refutation: 'Minor infractions require confession without destroying the underlying prātimokṣa vow-stream.',
      },
    },
  },
  {
    id: 'sv-q075',
    number: 75,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Co-existence of Vitarka and Vicāra',
    sourceAnchor: 'Abhidharmakośabhāṣya II.33',
    stem: 'In Vaibhāṣika psychology, can vitarka (coarse initial inquiry) and vicāra (subtle sustained reflection) coexist in the same single moment of consciousness?',
    options: [
      'No; coarse and subtle are mutually contradictory and must alternate moment by moment',
      'Yes; both co-exist in the same kāma-dhātu or first-dhyāna mind-moment, like cold water and warm sunshine or a coarse voice and soft breath, functioning as two distinct degrees of mental engagement',
      'Neither exists in kāma-dhātu; both arise only in the fourth dhyāna',
      'Only vitarka is a caitta; vicāra is a viprayukta-saṃskāra',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.33 explicitly argues that vitarka (citta-audārya, coarseness of mind) and vicāra (citta-sūkṣmatā, subtlety of mind) DO co-exist in the very same mind-moment in kāma-dhātu and the first dhyāna—illustrated by a drum struck while resonating or salt dissolving in water—whereas the intermediate dhyāna (dhyānāntara) has vicāra without vitarka.',
    teachingTakeaway:
      'Notice the intermediate dhyāna (dhyānāntara) nuance: vitarka-less yet with vicāra (avikta-vicāramātra) is the exact bridge between 1st and 2nd dhyāna!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposites Fallacy',
        whyTempting: 'Vasubandhu himself raises this objection in AKBh II.33!',
        refutation: 'Though Vasubandhu critiques their coexistence as Sautrāntika/nominalist, Vaibhāṣika orthodoxy firmly affirms their simultaneous coexistence.',
      },
      2: {
        trapName: 'Dhyāna Level Reversal',
        whyTempting: 'Vitarka and vicāra relate to dhyāna levels.',
        refutation: 'From the 2nd dhyāna upward through the 4th dhyāna, BOTH vitarka and vicāra are absent!',
      },
      3: {
        trapName: 'Category Error',
        whyTempting: 'Both are obscure terms.',
        refutation: 'Both vitarka and vicāra belong to the 8 aniyata caittas.',
      },
    },
  },
  {
    id: 'sv-q076',
    number: 76,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'The Ten Parītta-kleśa-bhūmikas',
    sourceAnchor: 'Abhidharmakośabhāṣya II.27',
    stem: 'Which rule governs the ten parītta-kleśa-bhūmika mental factors (anger, enmity, hypocrisy, envy, spite, concealment, stinginess, guile, intoxication, cruelty) in Vaibhāṣika Abhidharma?',
    options: [
      'All ten arise simultaneously in every single unwholesome thought',
      'They arise exclusively in mental consciousness (manovijñāna), are tied to ignorance alone (not the five sense-consciousnesses), and arise individually rather than simultaneously with one another',
      'They belong to the 10 kuśala-mahābhūmikas in transformed form',
      'They exist only in the formless realm (ārūpya-dhātu)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Called "minor/limited defilement-grounds" (parītta-kleśa-bhūmika), these ten secondary defilements occur strictly in manovijñāna (never in the five sense-consciousnesses), associated with avidyā alone (or specific root kleśas), and never co-arise with each other in the same instant.',
    teachingTakeaway:
      'Contrast the 6 kleśa-mahābhūmikas (universal to all defiled minds) with the 10 parītta-kleśa-bhūmikas (narrow, manovijñāna-only, mutually exclusive).',
    distractorAnalysis: {
      0: {
        trapName: 'Universal-Defilement Confusion',
        whyTempting: 'Confusion with the 6 kleśa-mahābhūmikas.',
        refutation: 'Only the 6 kleśa-mahābhūmikas appear in all defiled minds.',
      },
      2: {
        trapName: 'Tantric Transformation Import',
        whyTempting: 'Vajrayāna transforms kleśas into wisdoms.',
        refutation: 'Vaibhāṣika strictly classifies them as defiled/unwholesome.',
      },
      3: {
        trapName: 'Realm Inversion',
        whyTempting: 'Subtle conceit exists in upper realms.',
        refutation: 'Hatred-based factors like anger, cruelty, and envy cannot even exist in rūpa or ārūpya realms—they are strongest in kāma-dhātu!',
      },
    },
  },
  {
    id: 'sv-q077',
    number: 77,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'Vaibhāṣika vs. Sautrāntika on Anuśaya vs. Paryavasthāna',
    sourceAnchor: 'Abhidharmakośabhāṣya V.1–2',
    stem: 'How do Kaśmīra Vaibhāṣikas define an "anuśaya" (latent defilement) in contrast to Sautrāntikas and Mahāsāṃghikas?',
    options: [
      'Vaibhāṣikas hold that anuśaya is a non-mental viprayukta-saṃskāra distinct from active defilements',
      'Vaibhāṣikas identify anuśaya directly with active manifest kleśa (caitta) itself, whereas Sautrāntikas define anuśaya as a dormant seed-potency (bīja) distinct from active manifest outbursts (paryavasthāna)',
      'Vaibhāṣikas deny that Arhats eliminate anuśayas',
      'Both schools define anuśaya as ālayavijñāna karma',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh V.1–2, Vaibhāṣikas insist that anuśaya IS the manifest kleśa-caitta itself (called "anuśaya" because it clings subtly/persists via prāpti and grows through its objects), opposing both Mahāsāṃghika (who made anuśaya a viprayukta!) and Sautrāntika (who define anuśaya as the dormant bīja-state vs. active paryavasthāna).',
    teachingTakeaway:
      'Golden exam detail: Mahāsāṃghika = anuśaya is viprayukta; Sautrāntika = anuśaya is dormant bīja; Vaibhāṣika = anuśaya IS the manifest kleśa-caitta!',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāsāṃghika / Vātsīputrīya Swap',
        whyTempting: 'Calling a latent tendency viprayukta sounds VERY Vaibhāṣika!',
        refutation: 'Ironically, Mahāsāṃghika/Vātsīputrīya made anuśaya viprayukta—while Vaibhāṣika kept anuśaya as a caitta and used prāpti for its latency!',
      },
      2: {
        trapName: 'Mahādeva Five-Points Mix-Up',
        whyTempting: 'Mahādeva’s Five Points questioned Arhat perfection.',
        refutation: 'Vaibhāṣikas strictly affirm Arhats completely sever all anuśayas (unless falling away in temporary-liberation types).',
      },
      3: {
        trapName: 'Yogācāra Retrojection',
        whyTempting: 'Ālaya holds defilement seeds.',
        refutation: 'Neither Vaibhāṣika nor Sautrāntika accepts ālayavijñāna.',
      },
    },
  },
  {
    id: 'sv-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'The 98 Anuśayas Calculation',
    sourceAnchor: 'Abhidharmakośabhāṣya V.3–5',
    stem: 'Why are there 36 anuśayas in the desire realm (kāma-dhātu) but only 31 each in the form realm (rūpa-dhātu) and formless realm (ārūpya-dhātu), yielding 98 total?',
    options: [
      'Because attachment (rāga) disappears in the form and formless realms',
      'Because aversion/hostility (pratigha) is absent from all five abandonment-paths in the form and formless realms (36 minus 5 = 31 each)',
      'Because ignorance (avidyā) exists only in kāma-dhātu',
      'Because there are fewer Noble Truths in upper realms',
    ],
    correctIndex: 1,
    correctExplanation:
      'In kāma-dhātu, the 10 root anuśayas distribute across the 5 paths (darśana-heya of 4 truths + bhāvanā-heya) totaling 36. In both rūpa-dhātu and ārūpya-dhātu, hostility/anger (pratigha) cannot arise in meditative states—removing 1 pratigha from each of the 5 paths (36 − 5 = 31), so 36 + 31 + 31 = 98.',
    teachingTakeaway:
      'Remember: 36 + 31 + 31 = 98 because meditative realms extinguish anger (pratigha), NOT subtle attachment (bhava-rāga), conceit, or ignorance!',
    distractorAnalysis: {
      0: {
        trapName: 'Attachment Elimination Error',
        whyTempting: 'Upper realms seem passionless.',
        refutation: 'Subtle attachment to dhyāna and formless bliss (bhava-rāga) persists until the noble paths.',
      },
      2: {
        trapName: 'Ignorance Elimination Error',
        whyTempting: 'Dhyāna brings mental clarity.',
        refutation: 'Moha/avidyā pervades all three realms of saṃsāra.',
      },
      3: {
        trapName: 'Truth Reduction Fiction',
        whyTempting: 'Upper realms seem simpler.',
        refutation: 'The Four Noble Truths apply identically across all three realms.',
      },
    },
  },
  {
    id: 'sv-q079',
    number: 79,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'Dharma-jñāna vs. Anvaya-jñāna in the 16 Moments',
    sourceAnchor: 'Abhidharmakośabhāṣya VI.25–28',
    stem: 'In the sixteen-moment Vaibhāṣika Path of Seeing (darśana-mārga), what distinguishes the four "dharmajñāna" pairs from the four "anvayajñāna" pairs?',
    options: [
      'Dharmajñānas directly realize the Four Noble Truths with respect to kāma-dhātu, whereas anvayajñānas ("subsequent knowledges") directly realize them with respect to the upper rūpa and ārūpya realms',
      'Dharmajñānas are worldly conceptual thoughts, whereas anvayajñānas are unconditioned',
      'Dharmajñānas belong to Theravāda, whereas anvayajñānas belong to Mahāyāna',
      'Dharmajñānas abandon greed, whereas anvayajñānas abandon only physical matter',
    ],
    correctIndex: 0,
    correctExplanation:
      'The 16 moments alternate four pairs per Truth: (1) dharma-kṣānti and dharma-jñāna targeting kāma-dhātu’s suffering/origin/cessation/path; followed immediately by (2) anvaya-kṣānti and anvaya-jñāna targeting the same Truth with respect to rūpa- and ārūpya-dhātu. Four Truths × 4 steps = 16 moments.',
    teachingTakeaway:
      '4 Truths × (dharma-kṣānti + dharma-jñāna + anvaya-kṣānti + anvaya-jñāna) = 16 moments; moment 16 marks the transition to fruit (phala-stha).',
    distractorAnalysis: {
      1: {
        trapName: 'Mundane Misclassification',
        whyTempting: 'Anvaya also means "inference" in Indian logic.',
        refutation: 'All 16 moments of darśana-mārga are pure supramundane (anāsrava) direct insight, not ordinary conceptual inference.',
      },
      2: {
        trapName: 'Sectarian Misattribution',
        whyTempting: 'Terminology varies across schools.',
        refutation: 'The dharma/anvaya-jñāna pair is standard Āgama/Sarvāstivāda Abhidharma.',
      },
      3: {
        trapName: 'Matter-Abandonment Confusion',
        whyTempting: 'Rūpa-dhātu involves subtle matter.',
        refutation: 'Darśana-mārga severs the 88 darśana-heya anuśayas (cognitive views/doubts), not physical matter.',
      },
    },
  },
  {
    id: 'sv-q080',
    number: 80,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Twelve Āyatanas & Eighteen Dhātus Mapping',
    sourceAnchor: 'Abhidharmakośabhāṣya I.16–29',
    stem: 'Where are the 46 caittas, 14 viprayukta-saṃskāras, avijñapti-rūpa, and the 3 asaṃskṛtas located within the twelve sense-bases (āyatanas) and eighteen elements (dhātus)?',
    options: [
      'Inside mana-āyatana / mano-dhātu',
      'Inside dharma-āyatana / dharma-dhātu',
      'Outside the twelve āyatanas completely',
      'Inside rūpa-āyatana and spraṣṭavya-āyatana',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.16–29, all non-sensory mental and structural dharmas—specifically the 46 caittas, 14 viprayukta-saṃskāras, avijñapti-rūpa, and all 3 asaṃskṛtas (totaling 64 dharmas)—are grouped inside dharma-āyatana (and dharma-dhātu), cognized by manovijñāna.',
    teachingTakeaway:
      'Every one of the 75 dharmas fits inside the 12 āyatanas and 18 dhātus: 10 manifest rūpas = 10 rūpa-āyatanas; 1 citta = mana-āyatana (split into 7 consciousness dhātus); remaining 64 dharmas = dharma-āyatana!',
    distractorAnalysis: {
      0: {
        trapName: 'Mind-Cluster Over-inclusion',
        whyTempting: 'Caittas are mental.',
        refutation: 'Mana-āyatana contains strictly citta (which splits into 6 vijñānas + manas = 7 dhātus); caittas go into dharma-āyatana as objects of mind.',
      },
      2: {
        trapName: 'Skandha Exclusion Confusion',
        whyTempting: 'The 3 asaṃskṛtas ARE excluded from the 5 skandhas!',
        refutation: 'While asaṃskṛtas are outside the 5 skandhas, they ARE included inside dharma-āyatana and dharma-dhātu.',
      },
      3: {
        trapName: 'Sensory-Rūpa Confusion',
        whyTempting: 'Avijñapti is rūpa.',
        refutation: 'Even though avijñapti belongs to rūpa-skandha, it is non-sensory and belongs to dharma-āyatana.',
      },
    },
  },
  {
    id: 'sv-q081',
    number: 81,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Sixty-Four Dharmas in Dharma-āyatana',
    sourceAnchor: 'Abhidharmakośabhāṣya I.16–20',
    stem: 'Why are the three unconditioned dharmas (ākāśa, pratisaṃkhyā-nirodha, apratisaṃkhyā-nirodha) excluded from the five skandhas yet included inside the twelve āyatanas and eighteen dhātus?',
    options: [
      'Because "skandha" literally means "aggregate/heap" (rāśi) of conditioned dharmas across time and space, whereas āyatana ("door of cognition") and dhātu ("genus/source") encompass every knowable dharma including the unconditioned',
      'Because the five skandhas were invented by Sautrāntikas',
      'Because unconditioned dharmas lack any intrinsic nature (svabhāva)',
      'Because unconditioned dharmas are identical with visible matter',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh I.20 explains that "skandha" means an aggregate/heap (rāśi) of conditioned past/present/future items; since the 3 asaṃskṛtas are unconditioned and outside time, they cannot form skandhas—yet because they serve as cognitive objects (ālambana) for manovijñāna, they belong to dharma-āyatana and dharma-dhātu.',
    teachingTakeaway:
      'Crisp rule: 5 Skandhas = 72 conditioned dharmas only; 12 Āyatanas & 18 Dhātus = all 75 dharmas!',
    distractorAnalysis: {
      1: {
        trapName: 'Canon Error',
        whyTempting: 'Schools disagree on lists.',
        refutation: 'The 5 skandhas are foundational across all Buddhist schools.',
      },
      2: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Conflates non-aggregation with emptiness.',
        refutation: 'Vaibhāṣikas affirm all 3 asaṃskṛtas possess real svabhāva.',
      },
      3: {
        trapName: 'Materialist Confusion',
        whyTempting: 'Ākāśa sounds spatial.',
        refutation: 'Unconditioned dharmas are non-material and belong strictly to dharma-āyatana.',
      },
    },
  },
  {
    id: 'sv-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'The Eight Aniyata (Indeterminate) Caittas',
    sourceAnchor: 'Abhidharmakośabhāṣya II.28–32',
    stem: 'Which group correctly names the eight indeterminate/variable (aniyata) mental factors in the 46-caitta inventory?',
    options: [
      'Vedanā, saṃjñā, cetanā, sparśa, chanda, prajñā, smṛti, manaskāra',
      'Kaukṛtya (remorse), middha (torpor/sleepiness), vitarka (initial inquiry), vicāra (sustained reflection), rāga (greed), pratigha (aversion), māna (conceit), and vicikitsā (doubt)',
      'Śraddhā, vīrya, hrī, apatrāpya, alobha, adveṣa, avihiṃsā, upekṣā',
      'Prāpti, aprāpti, jāti, sthiti, jarā, anityatā, nāma, pada',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the standard 46-caitta breakdown (AKBh II.24–32), the eight aniyata ("variable/not fixed to one moral class or universal ground") factors are kaukṛtya, middha, vitarka, vicāra (which can occur in wholesome, unwholesome, or neutral states) plus the four non-universal defilements rāga, pratigha, māna, and vicikitsā.',
    teachingTakeaway:
      'Notice why rāga, pratigha, māna, and vicikitsā sit in aniyata rather than kleśa-mahābhūmika: they are always defiled when present, yet are NOT present in every defiled mind simultaneously!',
    distractorAnalysis: {
      0: {
        trapName: 'Mahābhūmika Swap',
        whyTempting: 'Eight of the ten universal factors.',
        refutation: 'Those belong to the 10 universal mahābhūmikas.',
      },
      2: {
        trapName: 'Kuśala-mahābhūmika Swap',
        whyTempting: 'Eight of the ten wholesome universals.',
        refutation: 'Those are exclusively wholesome, never aniyata.',
      },
      3: {
        trapName: 'Viprayukta Swap',
        whyTempting: 'Contains eight technical terms.',
        refutation: 'Those are cittaviprayukta-saṃskāras, not caittas.',
      },
    },
  },
  {
    id: 'sv-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'Kaukṛtya (Remorse) Can Be Wholesome!',
    sourceAnchor: 'Abhidharmakośabhāṣya II.28',
    stem: 'How does Vaibhāṣika Abhidharma classify the moral valence of remorse/regret (kaukṛtya) and drowsiness (middha)?',
    options: [
      'Both are always unwholesome (akuśala) without exception',
      'Kaukṛtya can be wholesome (regretting a past sin or neglected good deed), unwholesome (regretting a good deed or missed sin), or neutral; middha too can accompany wholesome, unwholesome, or neutral minds',
      'Both are unconditioned cessations',
      'Both occur exclusively in Arhats',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.28 explains that kaukṛtya (regret/scruple) is morally variable: regretting an unwholesome act one committed (or a wholesome act left undone) is wholesome; regretting a charitable gift (or a missed opportunity to steal) is unwholesome! Likewise, middha (drowsiness/sleep-conducive mental contraction) can accompany all three moral classes.',
    teachingTakeaway:
      'Psychological nuance: Vaibhāṣika refuses to flatten moral psychology into simplistic "negative emotion = sin"—regret over harm done is wholesome!',
    distractorAnalysis: {
      0: {
        trapName: 'Hindrance Over-simplification',
        whyTempting: 'Thīna-middha and uddhacca-kukkucca are among the Five Hindrances (nīvaraṇa).',
        refutation: 'While they hinder meditative absorption, as individual aniyata caittas kaukṛtya and middha vary across wholesome, unwholesome, and neutral states.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Sleep resembles cessation.',
        refutation: 'Both are conditioned caittas.',
      },
      3: {
        trapName: 'Arhat Attribution Error',
        whyTempting: 'Arhats sleep.',
        refutation: 'Arhats experience neutral middha (never defiled), whereas wholesome/unwholesome kaukṛtya occurs widely among practitioners and worldlings.',
      },
    },
  },
  {
    id: 'sv-q084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Kāma-dhātu vs. Upper-Realm Sense Faculties',
    sourceAnchor: 'Abhidharmakośabhāṣya I.30–31',
    stem: 'Which sense-objects and sense-consciousnesses are absent in the form realm (rūpa-dhātu) according to Vaibhāṣika cosmology?',
    options: [
      'Sight and hearing are absent; only smell and taste remain',
      'Odor (gandha) and taste (rasa), along with nose-consciousness and tongue-consciousness, are absent (though the physical nose and tongue faculties remain for bodily symmetry without gross solid food)',
      'All five physical senses disappear completely',
      'Only mental consciousness disappears',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.30–31, beings in rūpa-dhātu have transcended gross edible food (kavaḍīkāra-āhāra), so smell-objects, taste-objects, and their consciousnesses (ghrāṇa- and jihvā-vijñāna) do not operate—yet the subtle translucent nose and tongue organs still exist as dignified bodily adornments.',
    teachingTakeaway:
      'In rūpa-dhātu, only 4 consciousnesses function (eye, ear, body, mind)—an unforgettable cosmic corollary of transcending sensual nourishment.',
    distractorAnalysis: {
      0: {
        trapName: 'Sense Inversion',
        whyTempting: 'Rūpa-dhātu sounds visual-only.',
        refutation: 'Sight, hearing, and touch operate in rūpa-dhātu; smell and taste cease.',
      },
      2: {
        trapName: 'Ārūpya Conflation',
        whyTempting: 'Ārūpya-dhātu lacks all physical matter.',
        refutation: 'Only ārūpya-dhātu lacks all 11 rūpas; rūpa-dhātu retains subtle matter.',
      },
      3: {
        trapName: 'Consciousness Removal Error',
        whyTempting: 'Dhyāna quiets discursive thought.',
        refutation: 'Manovijñāna remains active throughout rūpa- and ārūpya-dhātu.',
      },
    },
  },
  {
    id: 'sv-q085',
    number: 85,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Primary vs. Derived Matter (Mahābhūta vs. Upādāya-rūpa)',
    sourceAnchor: 'Abhidharmakośabhāṣya I.12–13',
    stem: 'How are the four great elements (mahābhūta) defined by their unique intrinsic characteristics (svalakṣaṇa) and functions in Vaibhāṣika physics?',
    options: [
      'Earth = solidity/resistance (dhṛti); Water = cohesion/fluidity (saṃgraha); Fire = heat/maturation (pakti); Wind = motion/expansion (vyūhana)',
      'Earth = yellow color; Water = thirst; Fire = hunger; Wind = sound',
      'Earth = heaviness; Water = coldness; Fire = smoothness; Wind = roughness',
      'They have no intrinsic marks and are purely unconditioned concepts',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh I.12 defines the four mahābhūtas precisely by nature and causal function: earth (pṛthivī) = hardness/supporting (dhṛti); water (ap) = wetness/cohesion (saṃgraha); fire (tejas) = heat/ripening (pakti); wind (vāyu) = lightness-motion/propelling (vyūhana).',
    teachingTakeaway:
      'Notice that heaviness, coldness, smoothness, and roughness are NOT the 4 elements themselves—they are among the 7 derived (upādāya) tangibles inside spraṣṭavya!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensible Quality Confusion',
        whyTempting: 'Yellow, thirst, hunger, and sound are associated with physical sensations.',
        refutation: 'Yellow is varṇa (rūpa-āyatana); sound is śabda-āyatana; hunger and thirst are upādāya tangibles.',
      },
      2: {
        trapName: 'Upādāya-Spraṣṭavya Swap',
        whyTempting: 'Heaviness, coldness, smoothness, and roughness ARE tangible properties!',
        refutation: 'In Vaibhāṣika, those are 4 of the 7 *derived* (upādāya) tangibles, distinct from the 4 primary mahābhūtas.',
      },
      3: {
        trapName: 'Anti-Realist Error',
        whyTempting: 'Rejects elemental realism.',
        refutation: 'Vaibhāṣika defines dharmas explicitly as bearing real svalakṣaṇas.',
      },
    },
  },
  {
    id: 'sv-q086',
    number: 86,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'How Derived Tangibles Relate to the Four Elements',
    sourceAnchor: 'Abhidharmakośabhāṣya I.10b',
    stem: 'What accounts for the sensation of "coldness" (śīta) among the seven derived tangibles (upādāya-spraṣṭavya) in Vaibhāṣika physics, given that fire is heat?',
    options: [
      'A separate fifth primary element called frost-dhātu',
      'Coldness is an upādāya-rūpa (derived tangible) arising predominantly when water and wind elements prevail while fire is weak—not a fifth primary mahābhūta',
      'Coldness is merely a mental illusion inside saṃjñā',
      'Coldness is identical with unconditioned ākāśa',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh I.10b, coldness (śīta), smoothness, roughness, heaviness, lightness, hunger, and thirst are real derived tangible qualities (upādāya-rūpa) supported by the four mahābhūtas (coldness specifically when ap and vāyu dominate). Hunger and thirst similarly are tactile imbalances of wind/fire in the body!',
    teachingTakeaway:
      'Even hunger and thirst are real physical tangibles (spraṣṭavya) in Vaibhāṣika physics—specifically the tactile sensations of element imbalance, named figuratively after what they provoke!',
    distractorAnalysis: {
      0: {
        trapName: 'Fifth Element Invention',
        whyTempting: 'Coldness feels opposite to fire.',
        refutation: 'There are strictly four primary mahābhūtas, never five.',
      },
      2: {
        trapName: 'Subjectivist Reduction',
        whyTempting: 'Sounds like Lockean secondary qualities.',
        refutation: 'Vaibhāṣika treats derived tangibles as genuinely objective physical dharmas.',
      },
      3: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'Space can seem cool.',
        refutation: 'Ākāśa has no temperature or tactile resistance.',
      },
    },
  },
  {
    id: 'sv-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Six Kleśa-mahābhūmikas',
    sourceAnchor: 'Abhidharmakośabhāṣya II.26',
    stem: 'Which six mental factors constitute the kleśa-mahābhūmika group—present in EVERY defiled mind (both unwholesome and defiled-neutral)?',
    options: [
      'Greed, hatred, delusion, conceit, doubt, and wrong view',
      'Delusion (moha/avidyā), heedlessness (pramāda), laziness (kausīdya), lack of faith (āśraddhya), sloth/torpor (styāna), and restlessness (auddhatya)',
      'Anger, enmity, envy, stinginess, hypocrisy, and cruelty',
      'Shamelessness, recklessness, regret, sleepiness, inquiry, and reflection',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.26 lists exactly six kleśa-mahābhūmikas: moha (ignorance), pramāda (heedlessness), kausīdya (indolence), āśraddhya (faithlessness), styāna (sloth), and auddhatya (restlessness). Unlike rāga or pratigha, these six pervade every single defiled mind-moment.',
    teachingTakeaway:
      'Notice the sharp architectural symmetry: apramāda, śraddhā, vīrya, praśrabdhi, upekṣā appear in the 10 kuśala-mahābhūmikas; their opposites pramāda, āśraddhya, kausīdya, styāna/auddhatya appear in the 6 kleśa-mahābhūmikas!',
    distractorAnalysis: {
      0: {
        trapName: 'Six Root Kleśas Swap',
        whyTempting: 'Those are indeed the six classical root defilements (mūla-kleśa)!',
        refutation: 'Greed, hatred, conceit, doubt, and wrong view do NOT all co-exist simultaneously in every defiled mind—hence they are NOT kleśa-mahābhūmikas.',
      },
      2: {
        trapName: 'Parītta-kleśa Swap',
        whyTempting: 'All are secondary defilements.',
        refutation: 'Those belong to the 10 parītta-kleśa-bhūmikas, which occur individually.',
      },
      3: {
        trapName: 'Akuśala/Aniyata Mashup',
        whyTempting: 'Mixes unwholesome and variable terms.',
        refutation: 'Shamelessness and recklessness are the 2 akuśala-mahābhūmikas; the other four are aniyatas.',
      },
    },
  },
  {
    id: 'sv-q088',
    number: 88,
    tier: 'Expert',
    subfield: 'seventy-five-dharmas',
    topic: 'Styāna and Auddhatya Co-existence',
    sourceAnchor: 'Abhidharmakośabhāṣya II.26',
    stem: 'Wait—sloth (styāna, mental heaviness) and restlessness (auddhatya, mental agitation) look psychologically opposite. Why does Vaibhāṣika place BOTH inside the six kleśa-mahābhūmikas, meaning they co-exist in every defiled mind?',
    options: [
      'They alternate rapidly every other microsecond rather than co-existing',
      'Styāna is heaviness/unfitness of mind toward wholesome cultivation, while auddhatya is distraction/non-tranquility away from wholesome calm; both simultaneously undermine wholesome clarity in every defiled moment, with one dominating functionally',
      'Styāna belongs to kāma-dhātu only, while auddhatya belongs to ārūpya-dhātu only',
      'Vaibhāṣikas reject styāna from the 46-caitta list',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Vaibhāṣika (and AKBh II.26 commentaries), styāna (karmanya-abhāva / mental unwieldiness) and auddhatya (avyupaśama / unquietness) are not mutually exclusive contraries like heat and cold: every defiled mind is simultaneously unfit for spiritual clarity (styāna) and un-pacified/scattered (auddhatya), though one predominates phenomenologically.',
    teachingTakeaway:
      'Notice how Vaibhāṣika’s universalization of styāna + auddhatya parallels its simultaneous coexistence of coarse vitarka and subtle vicāra!',
    distractorAnalysis: {
      0: {
        trapName: 'Alternation Dodge',
        whyTempting: 'Matches phenomenology of alternating sluggishness and agitation.',
        refutation: 'Mahābhūmikas must co-exist in the exact same single citta-moment.',
      },
      2: {
        trapName: 'Realm Split Fiction',
        whyTempting: 'Lower vs. upper realm contrast.',
        refutation: 'Kleśa-mahābhūmikas apply to defiled minds across all three realms.',
      },
      3: {
        trapName: 'Exclusion Fiction',
        whyTempting: 'Vasubandhu questions some items in Prose.',
        refutation: 'Both are firmly in the standard 6 kleśa-mahābhūmikas.',
      },
    },
  },
  {
    id: 'sv-q089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Four Noble Fruits & Temporary Liberation (Samaya-vimukta)',
    sourceAnchor: 'Abhidharmakośabhāṣya VI.56–59',
    stem: 'Which distinctive soteriological thesis regarding Arhats does Sarvāstivāda–Vaibhāṣika defend against Theravāda (Vibhajyavāda) in Abhidharmakośabhāṣya VI.58?',
    options: [
      'That all Arhats are omniscient in a single instant',
      'That certain "temporarily liberated" (samaya-vimukta) Arhats of dull faculties can regress/fall away from Arhatship if adverse conditions re-arouse dormant prāptis of bhāvanā-heya defilements—though they never fail to attain final Nirvāṇa eventually',
      'That Arhats possess a permanent ātman',
      'That Arhats still commit pārājika offenses intentionally',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh VI.56–59 (echoing Mahādeva’s 5th/regression debates in early sectarianism), Vaibhāṣika distinguishes six grades of Arhats: five of dull faculty (samaya-vimukta, temporarily liberated) are capable of regressing from the Arhat fruit (parihāṇadharman), whereas the sixth, akopyadharman ("unshakeable"), is irreversibly liberated (asamaya-vimukta).',
    teachingTakeaway:
      'Theravāda vehemently rejects Arhat regression (Kathāvatthu I.2); Sarvāstivāda defends it selectively for dull-faculty Arhats while affirming unshakeable liberation for sharp-faculty Arhats!',
    distractorAnalysis: {
      0: {
        trapName: 'Mahāyāna/Buddha Inflation',
        whyTempting: 'Arhats have high knowledge.',
        refutation: 'Even the Buddha knows objects sequentially in Vaibhāṣika, and Arhats are not omniscient.',
      },
      2: {
        trapName: 'Ātman Heresy',
        whyTempting: 'Liberation sounds eternal.',
        refutation: 'All Buddhists reject an ātman.',
      },
      3: {
        trapName: 'Moral Collapse Error',
        whyTempting: 'Regression sounds like falling into grave sin.',
        refutation: 'Even a regressing Arhat cannot fall back below Stream-Entry or perform heinous deeds, and inevitably reaches final Nirvāṇa.',
      },
    },
  },
  {
    id: 'sv-q090',
    number: 90,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Morally Indeterminate (Avyākṛta) Subdivisions',
    sourceAnchor: 'Abhidharmakośabhāṣya II.66–72',
    stem: 'Into what two fundamental categories does Vaibhāṣika divide morally indeterminate (avyākṛta) dharmas?',
    options: [
      'Past avyākṛta and future avyākṛta',
      'Veiled/defiled indeterminate (nivṛtāvyākṛta—accompanied by the 6 kleśa-mahābhūmikas without the 2 akuśalas) and unveiled/non-defiled indeterminate (anivṛtāvyākṛta—such as vipāka-fruits, bodily posture, crafts, and external matter)',
      'Conditioned avyākṛta and samsaric avyākṛta',
      'Rūpa avyākṛta and ākāśa avyākṛta',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika partitions avyākṛta into nivṛtāvyākṛta (veiled by subtle defilement—such as satkāyadṛṣṭi in kāma-dhātu or upper-realm defilements that do not produce bad rebirths yet obstruct Nirvāṇa) and anivṛtāvyākṛta (completely non-defiled neutral states like sensory vipāka, walking/posture, artistic skills, and external matter).',
    teachingTakeaway:
      'Note the exact structural payoff: nivṛtāvyākṛta has the 6 kleśa-mahābhūmikas WITHOUT the 2 akuśala-mahābhūmikas!',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Slice Error',
        whyTempting: 'Three times govern everything.',
        refutation: 'Temporal status is cross-cutting, not the moral classification of avyākṛta.',
      },
      2: {
        trapName: 'Vague Redundancy',
        whyTempting: 'Sounds scholastic.',
        refutation: 'Not a Vaibhāṣika division.',
      },
      3: {
        trapName: 'Asaṃskṛta Misclassification',
        whyTempting: 'Unconditioned dharmas are sometimes loosely thought neutral.',
        refutation: 'Actually, pratisaṃkhyā-nirodha is kuśala (wholesome/highest good) in AKBh I.6/IV, while ākāśa and apratisaṃkhyā-nirodha are anivṛtāvyākṛta!',
      },
    },
  },
  {
    id: 'sv-q091',
    number: 91,
    tier: 'Expert',
    subfield: 'seventy-five-dharmas',
    topic: 'Moral Status of Pratisaṃkhyā-nirodha',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.8, II.55',
    stem: 'How does Vaibhāṣika classify the moral quality (kuśala / akuśala / avyākṛta) of the three unconditioned dharmas?',
    options: [
      'All three asaṃskṛtas are strictly morally indeterminate (avyākṛta)',
      'Pratisaṃkhyā-nirodha is wholesome (kuśala, specifically paramārtha-kuśala = highest good), whereas ākāśa and apratisaṃkhyā-nirodha are non-defiled indeterminate (anivṛtāvyākṛta)',
      'Ākāśa is wholesome, while the two nirodhas are unwholesome',
      'None of the three possesses any moral classification whatsoever',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh IV.8 (defining kuśala), Vaibhāṣika classifies pratisaṃkhyā-nirodha (Nirvāṇa) as ultimately wholesome (paramārtha-kuśala—supremely free from suffering and defilement), whereas ākāśa and apratisaṃkhyā-nirodha are anivṛtāvyākṛta.',
    teachingTakeaway:
      'Remember this gem from AKBh IV.8: Nirvāṇa is NOT morally neutral—it is the supreme wholesome (paramārtha-kuśala), while space and apratisaṃkhyā-nirodha are neutral!',
    distractorAnalysis: {
      0: {
        trapName: 'Blanket Neutrality Trap',
        whyTempting: 'Uncaused things seem outside ethics.',
        refutation: 'Vaibhāṣika explicitly defines Nirvāṇa as paramārtha-kuśala because it is ultimate peace/well-being (kṣema).',
      },
      2: {
        trapName: 'Inversion Error',
        whyTempting: 'Confuses the three asaṃskṛtas.',
        refutation: 'Nirodhas are never unwholesome.',
      },
      3: {
        trapName: 'Category Exclusion Error',
        whyTempting: 'Only karma seems moral.',
        refutation: 'AKBh IV.8 explicitly extends the kuśala/avyākṛta classification to the unconditioned dharmas.',
      },
    },
  },
  {
    id: 'sv-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'seventy-five-dharmas',
    topic: 'Six Dharmas in Satkāyadṛṣṭi in Kāma-dhātu',
    sourceAnchor: 'Abhidharmakośabhāṣya V.19',
    stem: 'Why is self-view (satkāyadṛṣṭi) and extreme-view (antagrāhadṛṣṭi) in kāma-dhātu classified as nivṛtāvyākṛta (veiled neutral) rather than akuśala (unwholesome)?',
    options: [
      'Because belief in a permanent self promotes compassion and leads straight to heaven',
      'Because the view of "I/mine" or eternalism is not inherently opposed to basic generous/moral acts (like charity or abstaining from murder), though it veils insight into non-self and binds one to saṃsāra',
      'Because satkāyadṛṣṭi is an unconditioned dharma',
      'Because Vaibhāṣikas affirm a subtle self in kāma-dhātu',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh V.19, satkāyadṛṣṭi and antagrāhadṛṣṭi in kāma-dhātu are nivṛtāvyākṛta (accompanied by the 6 kleśa-mahābhūmikas, NOT āhrīkya/anapatrāpya) because someone thinking "I exist" may still practice generosity, restraint, and kindness—whereas mithyādṛṣṭi (denying karma/truths), dṛṣṭiparāmarśa, and śīlavrataparāmarśa are akuśala in kāma-dhātu.',
    teachingTakeaway:
      'This brilliant psychological distinction separates self-delusion compatible with ordinary decency (nivṛtāvyākṛta) from karmic nihilism (akuśala).',
    distractorAnalysis: {
      0: {
        trapName: 'Approval Inversion',
        whyTempting: 'Non-akuśala sounds positive.',
        refutation: 'Nivṛtāvyākṛta is still defiled (kliṣṭa) and blocks Stream-Entry.',
      },
      2: {
        trapName: 'Category Error',
        whyTempting: 'Eternalism posits permanence.',
        refutation: 'Views are conditioned caittas (under prajñā/dṛṣṭi).',
      },
      3: {
        trapName: 'Pudgalavāda Heresy',
        whyTempting: 'Misreads tolerance as endorsement.',
        refutation: 'Sarvāstivāda is strictly anātman.',
      },
    },
  },
  {
    id: 'sv-q093',
    number: 93,
    tier: 'Basic',
    subfield: 'seventy-five-dharmas',
    topic: 'Six Consciousness Types Sharing One Citta Essence',
    sourceAnchor: 'Abhidharmakośabhāṣya I.16–17',
    stem: 'How does Vaibhāṣika reconcile counting "1 citta" in the 75-dharma taxonomy with speaking of "six consciousnesses" (eye, ear, nose, tongue, body, and mind consciousness) in the 18 dhātus?',
    options: [
      'Five of the six consciousnesses are actually physical rūpa, leaving only manovijñāna as citta',
      'All six consciousnesses share the single intrinsic nature of bare cognition/apprehension (upalabdhi / vijñapti) and are differentiated functionally solely by their six sense-organ supports (āśraya)',
      'The six consciousnesses exist simultaneously in one moment inside one master citta',
      'Only Buddhas have six consciousnesses; humans have one',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because the Pañcavastuka classifies dharmas by intrinsic essence (svabhāva)—and visual, auditory, olfactory, gustatory, tactile, and mental consciousness all share the exact same essence of bare object-apprehension (upalabdhi)—they count as 1 ontological dharma category (citta), subdivided relationally by six āśrayas.',
    teachingTakeaway:
      'Contrast with Yogācāra, which expands 1 citta into 8 distinct consciousness-dharmas because kliṣṭa-manas and ālayavijñāna possess distinct functions and simultaneous layers.',
    distractorAnalysis: {
      0: {
        trapName: 'Sensory Materialization Error',
        whyTempting: 'The 5 sense organs are rūpa.',
        refutation: 'The 5 sense *consciousnesses* are strictly non-material citta, never rūpa.',
      },
      2: {
        trapName: 'Simultaneous-Thread Error',
        whyTempting: 'Everyday experience feels multi-sensory at once.',
        refutation: 'Vaibhāṣika insists only ONE citta can occur per kṣaṇa, alternating rapidly across senses.',
      },
      3: {
        trapName: 'Soteriological Inversion',
        whyTempting: 'Mistakes yogic faculties.',
        refutation: 'All kāma-dhātu beings possess all six consciousnesses.',
      },
    },
  },
  {
    id: 'sv-q094',
    number: 94,
    tier: 'Advanced',
    subfield: 'seventy-five-dharmas',
    topic: 'Four Āhāras (Nutriments) in Vaibhāṣika',
    sourceAnchor: 'Abhidharmakośabhāṣya III.39–41',
    stem: 'In Vaibhāṣika analysis of the four nutriments (āhāra) sustaining conditioned existence, how are they mapped onto the 75 dharmas?',
    options: [
      'Gross edible food (kavaḍīkāra-āhāra) consists of odor, taste, and tangibles (3 rūpas, excluding visible form); contact-nutriment is sparśa; volition-nutriment is cetanā; consciousness-nutriment is citta',
      'All four nutriments belong to avijñapti-rūpa',
      'Gross food consists exclusively of visible color and sound',
      'All four nutriments are viprayukta-saṃskāras',
    ],
    correctIndex: 0,
    correctExplanation:
      'AKBh III.39 explains that kavaḍīkāra-āhāra (material nutriment in kāma-dhātu) comprises three āyatanas—odor (gandha), taste (rasa), and tangibles (spraṣṭavya)—excluding visible color (rūpa) and sound (śabda) because seeing or hearing food does not nourish the body! The other three nutriments are sparśa (caitta), cetanā (caitta), and vijñāna (citta).',
    teachingTakeaway:
      'Notice the precision: looking at a painting of fruit doesn’t feed you—so visible color is excluded from material nutriment (even though present in the food-cluster)!',
    distractorAnalysis: {
      1: {
        trapName: 'Avijñapti Over-extension',
        whyTempting: 'Both sustain streams.',
        refutation: 'Material food is gross perceptible gandha/rasa/spraṣṭavya, never avijñapti.',
      },
      2: {
        trapName: 'Sensory Inversion',
        whyTempting: 'Food has color and crunch.',
        refutation: 'AKBh III.39 explicitly excludes rūpa-āyatana and śabda-āyatana from nourishing capacity.',
      },
      3: {
        trapName: 'Viprayukta Over-extension',
        whyTempting: 'Jīvitendriya sustains life.',
        refutation: 'Sparśa and cetanā are caittas; vijñāna is citta; kavaḍīkāra is rūpa.',
      },
    },
  },
  {
    id: 'sv-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'seventy-five-dharmas',
    topic: 'Are the 10 Kuśala-mahābhūmikas Included in the Bodhisattva’s Paths?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 176; AKBh IV.108–112',
    stem: 'Contrary to stereotypes that Sarvāstivāda ignored the Bodhisattva ideal, how does the Mahāvibhāṣā / Abhidharmakośa integrate the Three Vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva)?',
    options: [
      'It condemns the Bodhisattva vow as a heretical Mahāyāna fabrication',
      'It recognizes the Bodhisattva path of three incalculable aeons (asaṃkhyeya-kalpa) cultivating the pāramitās (4 or 6) toward Buddhahood as the highest of three legitimate yānas, while remaining a Śrāvakayāna Abhidharma ontology',
      'It claims every Bodhisattva realizes emptiness in a single instant without kalpas of merit',
      'It identifies Bodhisattvas with unconditioned pratisaṃkhyā-nirodha',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both the Mahāvibhāṣā (ch. 176) and AKBh IV.108–112 expound the Bodhisattva career across three asaṃkhyeya-kalpas plus 100 kalpas for the 32 marks, practicing generosity, morality, vigor, wisdom, patience, and meditation (4 or 6 pāramitās)—showing that Sarvāstivāda had its own mainstream Bodhisattva ideal distinct from Mahāyāna universalism.',
    teachingTakeaway:
      'Never equate "Śrāvakayāna Abhidharma" with "anti-Bodhisattva": Sarvāstivāda venerated the Bodhisattva path deeply as an extraordinary vocation for rare heroes.',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Caricature',
        whyTempting: 'Later Mahāyāna polemics portrayed Hīnayāna as rejecting Bodhisattvas.',
        refutation: 'AKBh IV devotes explicit sections to defining Bodhisattvas and their pāramitā prerequisites.',
      },
      2: {
        trapName: 'Sudden-Enlightenment Intrusion',
        whyTempting: 'Some Mahāyāna texts teach rapid realization.',
        refutation: 'Sarvāstivāda is rigorously gradualist: 3 asaṃkhyeya-kalpas + 100 kalpas.',
      },
      3: {
        trapName: 'Unconditioned Confusion',
        whyTempting: 'Tathāgatagarbha elevates Buddha-nature.',
        refutation: 'A Bodhisattva prior to Vajropama-samādhi is still a conditioned continuum (even a pṛthagjana until darśana-mārga under the Tree!).',
      },
    },
  },
  {
    id: 'sv-q096',
    number: 96,
    tier: 'Basic',
    subfield: 'sarvam-asti',
    topic: 'Core Thesis of Pan-Temporal Realism',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'Which concise Sanskrit slogan summarizes the Sarvāstivāda ontological thesis on time?',
    options: [
      'Sarvam anityam, sarvam śūnyam ("All is impermanent, all is empty")',
      'Sarvadā asti ("Everything [of the three times] exists at all times")',
      'Vijñaptimātram evedam ("All this is representation-only")',
      'Pratītyasamutpādaḥ śūnyatā ("Dependent arising is emptiness")',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sarvadā asti / sarvam asti ("at all times—past, present, and future—all dharmas exist") is the defining motto of Sarvāstivāda, earning the school its very name.',
    teachingTakeaway:
      'Sarvāstivādins explicitly affirm anityatā ("all conditioned dharmas are impermanent") as kāritra-momentariness while pairing it with sarvadā asti of svabhāva.',
    distractorAnalysis: {
      0: {
        trapName: 'Generic Buddhism Trap',
        whyTempting: 'True across Buddhism generally.',
        refutation: 'Does not specify the uniquely Sarvāstivāda pan-temporal thesis.',
      },
      2: {
        trapName: 'Yogācāra Motto Swap',
        whyTempting: 'Authored by Vasubandhu in Viṃśatikā.',
        refutation: 'Belongs to Yogācāra idealism.',
      },
      3: {
        trapName: 'Madhyamaka Motto Swap',
        whyTempting: 'Famous verse from MMK 24.18.',
        refutation: 'Belongs to Nāgārjuna’s Madhyamaka.',
      },
    },
  },
  {
    id: 'sv-q097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Does Sarvam Asti Violate Impermanence?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76; AKBh V.25–26',
    stem: 'How does the Vaibhāṣika defend the compatibility of "sarvam asti" with the Buddha’s First Seal ("all conditioned things are impermanent," sarvasaṃskārā anityāḥ)?',
    options: [
      'By claiming the Buddha spoke of impermanence only as a noble lie for beginners',
      'By distinguishing conditioned dharmas’ immutable svabhāva (which endures pan-temporally) from their momentary causal efficacy (kāritra), which arises and ceases in a single instant under the four saṃskṛta-lakṣaṇas',
      'By restricting impermanence strictly to physical rocks while claiming mental dharmas are eternal',
      'By redefining "impermanent" to mean "invisible"',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika insists conditioned dharmas ARE genuinely impermanent because their temporal career—moving from pre-kāritra (future) through momentary active kāritra (present) into post-kāritra (past) driven by jāti/sthiti/jarā/anityatā—is strictly momentary, even though their essence (svabhāva) never pops out of or into nothingness.',
    teachingTakeaway:
      'Impermanence in Vaibhāṣika = transience of kāritra (never becoming an eternal static present), NOT annihilation of dravya into sheer non-being.',
    distractorAnalysis: {
      0: {
        trapName: 'Upāya Dismissal Fiction',
        whyTempting: 'Mahāyāna uses upāya hermeneutics.',
        refutation: 'Vaibhāṣika treats impermanence as an ultimate truth (sāmānya-lakṣaṇa), never a mere noble lie.',
      },
      2: {
        trapName: 'Mind-Matter Dualism Error',
        whyTempting: 'Vedānta/Sāṃkhya preserves eternal consciousness.',
        refutation: 'Vaibhāṣika holds citta is even more obviously fleeting than gross matter.',
      },
      3: {
        trapName: 'Etymological Invention',
        whyTempting: 'None.',
        refutation: 'Anitya always denotes conditioned transience/cessation.',
      },
    },
  },
  {
    id: 'sv-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Sautrāntika Grammatical Rebuttal to Scriptural Proof #1',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'When Vaibhāṣikas cite sūtras stating "There is (asti) past rūpa, there is future rūpa," how does Vasubandhu (as Sautrāntika) rebut this scriptural argument?',
    options: [
      'By rejecting those sūtras as later Mahāyāna forgeries',
      'By arguing that the Sanskrit/Prakrit verb "asti" ("exists") is used idiomatically as an invariant particle covering "was" (bhūtapūrva) and "will be" (bhaviṣyat)—just as one says "there is a past eclipse" or "there is an absence of light"',
      'By claiming "rūpa" in those sūtras secretly means Nirvāṇa',
      'By arguing that past and future exist only inside rocks',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh V.25, Vasubandhu counters the first proof grammatically and pragmatically: "asti" is an indeclinable-like copula/existential idiom covering all tenses ("there exists the absence of a lamp before lighting and after extinguishing"), meaning "past rūpa existed formerly" and "future rūpa will exist," NOT that they exist right now as dravyas!',
    teachingTakeaway:
      'Vasubandhu’s lamp analogy ("a lamp’s prior non-existence exists before lighting") shows that ordinary existential idioms do not commit speakers to Meinongian substances.',
    distractorAnalysis: {
      0: {
        trapName: 'Canon-Rejection Error',
        whyTempting: 'Sautrāntikas reject Abhidharma canonicity.',
        refutation: 'Those quotations come from the Āgama sūtras, which Sautrāntikas revere as supreme authority.',
      },
      2: {
        trapName: 'Allegorical Distortion',
        whyTempting: 'Mystical reading.',
        refutation: 'Sautrāntika takes rūpa literally as impermanent matter.',
      },
      3: {
        trapName: 'Absurd Localization',
        whyTempting: 'Nonsensical.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'sv-q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Vasubandhu’s "Thirteenth Āyatana" Counterexample',
    sourceAnchor: 'Abhidharmakośabhāṣya V.27',
    stem: 'Why does Vasubandhu invoke "the thirteenth āyatana" (or "the son of a barren woman") against the Vaibhāṣika claim that cognition cannot take a non-existent object (nirālambanā buddhi)?',
    options: [
      'To prove that a thirteenth sense-organ actually exists in advanced yogis',
      'To show that we clearly think and form negative judgments about wholly non-existent objects ("there is no thirteenth āyatana"), proving intentionality does not require a real substantial referent',
      'To show that there are thirteen unconditioned dharmas',
      'To defend Dharmatrāta’s modal theory of time',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh V.27, Vasubandhu asks: when someone thinks "there is no thirteenth āyatana" or "sound before being struck does not exist," what is the object (ālambana) of that thought? Clearly the mind cognizes non-existence (asat)—refuting the Vaibhāṣika premise that every cognition requires a real existent dravya-object.',
    teachingTakeaway:
      'This sets up Saṃghabhadra’s famous Nyāyānusāra ch. 50 reply: the object of "there is no 13th āyatana" is the real linguistic nāma-kāya "thirteenth āyatana" plus the real 12 āyatanas!',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Affirmation Error',
        whyTempting: 'Mistakes a counterexample for a positive thesis.',
        refutation: 'Both schools agree there are strictly 12 āyatanas—that is the whole point of the example!',
      },
      2: {
        trapName: 'Number Confusion',
        whyTempting: '13 sounds like a list count.',
        refutation: 'Vaibhāṣika accepts 3 asaṃskṛtas.',
      },
      3: {
        trapName: 'Master Confusion',
        whyTempting: 'Appears in AKBh V.',
        refutation: 'Used by Vasubandhu against all Vaibhāṣika temporal theories.',
      },
    },
  },
  {
    id: 'sv-q100',
    number: 100,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Rejection of Creation Ex Nihilo & Annihilation',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76; Nyāyānusāra ch. 50',
    stem: 'What philosophical rule motivates the Sarvāstivāda refusal to allow a dharma to pass from total non-existence into existence (abhūtvā bhāva) and back into total non-existence (bhūtvā abhāva)?',
    options: [
      'If a non-existent dharma could arise, then utterly impossible things like a hare’s horn or Nirvāṇa-cessation could arise as conditioned effects, and causally specific laws would collapse',
      'Because creation ex nihilo is a Christian doctrine known in Kaśmīra',
      'Because only God (Īśvara) can create things from nothing',
      'Because past and future are spatial places east and west of India',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vaibhāṣikas argue that total non-existence (asat) has zero distinctions, zero svabhāva, and zero causal fitness: if what arises were utterly non-existent beforehand, why does a rice sprout arise rather than a lotus or a hare’s horn? Real pre-existence as a future dharma explains why specific causes evoke specific pre-individuated dharma-types.',
    teachingTakeaway:
      'Notice the deep structural parallel to Sāṃkhya’s asatkāryavāda critique ("you can’t press oil out of sand")—which is precisely why Vaibhāṣika had to distance itself carefully from Sāṃkhya pariṇāma!',
    distractorAnalysis: {
      1: {
        trapName: 'Cultural Anachronism',
        whyTempting: 'Ex nihilo phrasing sounds Western.',
        refutation: 'The Sanskrit formulas abhūtvā bhāva and bhūtvā abhāva belong to classical Indian intra-Buddhist/Brahmanical debate.',
      },
      2: {
        trapName: 'Theistic Confusion',
        whyTempting: 'Īśvara debates appear in AKBh II.64.',
        refutation: 'Vaibhāṣikas rigorously refute Īśvara as creator.',
      },
      3: {
        trapName: 'Spatial Caricature',
        whyTempting: 'Some critics mock pan-temporalism as spatial storage.',
        refutation: 'Vaibhāṣikas explicitly deny past and future are spatial locations.',
      },
    },
  },
  {
    id: 'sv-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'How Presentness Differs From Past/Future in Vasumitra',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
    stem: 'In Vasumitra’s orthodox Vaibhāṣika formulation, what exact condition places a conditioned dharma into the "future," "present," or "past" category?',
    options: [
      'Whether it is currently known by a Buddha’s mind',
      'Whether it has not yet exercised kāritra (future), is currently exercising kāritra (present), or has ceased exercising kāritra (past)',
      'Whether it is composed of subtle atoms or gross atoms',
      'Whether it is wholesome, unwholesome, or indeterminate',
    ],
    correctIndex: 1,
    correctExplanation:
      'Temporal status in orthodox Vaibhāṣika is defined strictly by kāritra (causal efficacy): future = kāritra not yet exercised; present = kāritra currently exercised; past = kāritra already ceased.',
    teachingTakeaway:
      'Never link future/present/past to human perception—even an unobserved dharma in an empty galaxy enters the present by exercising kāritra!',
    distractorAnalysis: {
      0: {
        trapName: 'Epistemic Reduction Error',
        whyTempting: 'Buddha knows all three times.',
        refutation: 'Time in Vaibhāṣika is strictly objective and causal, not mind-dependent.',
      },
      2: {
        trapName: 'Matter-Level Error',
        whyTempting: 'Subtle atoms are invisible.',
        refutation: 'Subtle and gross dharmas alike traverse future, present, and past.',
      },
      3: {
        trapName: 'Moral Classification Confusion',
        whyTempting: 'Threefold moral division parallels three times.',
        refutation: 'Wholesome, unwholesome, and neutral dharmas all exist in past, present, and future.',
      },
    },
  },
  {
    id: 'sv-q102',
    number: 102,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Can a Past Dharma Enter the Present Again?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26; Nyāyānusāra ch. 52',
    stem: 'Under Sarvāstivāda temporal metaphysics, can a specific conditioned dharma-token that has passed into the past ever return to the present and exercise kāritra a second time?',
    options: [
      'Yes; dharmas cycle repeatedly from past back into the present like seasons',
      'No; each conditioned dharma-token exercises kāritra strictly once, passing irreversibly from future → present → past, where it remains forever past without ever re-entering the present',
      'Yes, but only for unwholesome karmic dharmas that have not yet ripened',
      'Yes, whenever a yogi invokes supernatural powers (ṛddhi)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Time’s arrow in Sarvāstivāda is strictly irreversible for individual dharma-tokens: a particular token exercises kāritra once (for one kṣaṇa) and enters the past permanently. What recurs is a *similar* future dharma-token of the same type (sabhāga-hetu), never the exact same numerical token.',
    teachingTakeaway:
      'Irreversibility of individual kāritra guarantees that Vaibhāṣika pan-temporalism preserves genuine historical novelty and linear time!',
    distractorAnalysis: {
      0: {
        trapName: 'Cyclical Token Error',
        whyTempting: 'Saṃsāra is cyclic.',
        refutation: 'Saṃsāra repeats *types* of dharmas, never the exact same past numerical token.',
      },
      2: {
        trapName: 'Ripening Misconception',
        whyTempting: 'Past karma ripens in the future.',
        refutation: 'Past karma causes a *new* present vipāka-fruit token without itself jumping back into the present!',
      },
      3: {
        trapName: 'Ṛddhi Myth',
        whyTempting: 'Siddhis seem to bend time.',
        refutation: 'Abhidharma holds that past moments remain irrevocably past even for Buddhas (who remember/cognize past dharmas as past).',
      },
    },
  },
  {
    id: 'sv-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Sautrāntika Alternative to Past Karma: Santati-pariṇāma-viśeṣa',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25, IX',
    stem: 'How does Vasubandhu (speaking as Sautrāntika) explain delayed karmic ripening without admitting real past dharmas under sarvam asti?',
    options: [
      'Through an eternal soul carrying merit across lives',
      'Through a distinctive transformation of the psychophysical continuum (santati-pariṇāma-viśeṣa / bīja)—where each present moment modifies the next like a seed maturing step by step into a fruit',
      'Through an unmanifest physical dharma called avijñapti-rūpa',
      'Through divine intervention by Śakra',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rejecting real past karma, Vasubandhu proposes santati-pariṇāma-viśeṣa ("a special transformation of the continuum"): just as a dye applied to a seed’s sprout eventually turns the distant flower red without the dye-moment still existing, volition (cetanā) initiates a subtle causal chain in the present stream until fruition.',
    teachingTakeaway:
      'Remember the two rival solutions to delayed karma: Vaibhāṣika = real past dharma + kāritra/sāmarthya; Sautrāntika = present stream-seeds (bīja / santati-pariṇāma-viśeṣa).',
    distractorAnalysis: {
      0: {
        trapName: 'Ātman/Pudgala Error',
        whyTempting: 'Easiest intuitive carrier.',
        refutation: 'Both Vaibhāṣika and Sautrāntika strictly deny an eternal self.',
      },
      2: {
        trapName: 'Vaibhāṣika Answer Swap',
        whyTempting: 'Avijñapti explains enduring vows.',
        refutation: 'Sautrāntika rejects avijñapti-rūpa altogether.',
      },
      3: {
        trapName: 'Theistic Intrusion',
        whyTempting: 'Karma needs an executor in Nyāya.',
        refutation: 'All Buddhist schools reject divine karma-administration.',
      },
    },
  },
  {
    id: 'sv-q104',
    number: 104,
    tier: 'Expert',
    subfield: 'sarvam-asti',
    topic: 'Why Vaibhāṣikas Reject "Uncaused Spontaneous Cessation" (Ahetuka-vināśa)',
    sourceAnchor: 'Abhidharmakośabhāṣya IV.2–3; Nyāyānusāra ch. 33',
    stem: 'In the debate over momentariness (kṣaṇikatva) in Abhidharmakośabhāṣya IV.2–3, why does Vaibhāṣika reject Sautrāntika’s thesis that conditioned dharmas perish spontaneously without a cause (ahetuka-vināśa)?',
    options: [
      'Because Vaibhāṣika insists cessation is not uncaused sheer annihilation—rather, every conditioned dharma’s departure from present kāritra is caused by the real conditioned dharma anityatā (one of the 4 saṃskṛta-lakṣaṇas)',
      'Because Vaibhāṣika believes dharmas only perish when struck by fire or water',
      'Because Vaibhāṣika believes dharmas never cease at all',
      'Because Vaibhāṣika holds only mental dharmas are momentary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sautrāntikas argue that because destruction (abhāva) is non-existent, it needs no cause—conditioned things self-destruct spontaneously the instant they arise (ahetuka-vināśa). Vaibhāṣikas object that if destruction had no cause, things might perish either eternally or never, or destruction would look unconditioned; hence real conditioned anityatā causes the dharma to leave the present.',
    teachingTakeaway:
      'Crucial subtle point: BOTH schools agree dharmas last one kṣaṇa—Sautrāntika says they perish uncaused into nothingness; Vaibhāṣika says anityatā moves their kāritra into the past!',
    distractorAnalysis: {
      1: {
        trapName: 'Macro-Destruction Fallacy',
        whyTempting: 'Wood burns by fire, pots shatter by hammers.',
        refutation: 'Both schools agree external fire only alters conditions for the next moment; momentary cessation itself cannot wait for a hammer.',
      },
      2: {
        trapName: 'Eternalist Caricature',
        whyTempting: 'Conflates enduring svabhāva with enduring presentness.',
        refutation: 'Vaibhāṣika strongly affirms kṣaṇikatva of kāritra.',
      },
      3: {
        trapName: 'Partial Momentariness Error',
        whyTempting: 'Vātsīputrīya/Pudgalavāda held matter lasts longer than mind!',
        refutation: 'Vaibhāṣika insists both matter and mind are equally momentary (unlike Vātsīputrīya!).',
      },
    },
  },
  {
    id: 'sv-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Knowledge of Others’ Minds & Past Dharmas',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25, VII.6',
    stem: 'How does the Vaibhāṣika doctrine of "supernatural knowledge of past lives" (pūrvanivāsānusmṛti) and "knowledge of future births" (cyutyupapādajñāna) reinforce sarvam asti?',
    options: [
      'They prove that the Buddha creates the past and future by meditation',
      'Because genuine higher knowledges (abhijñā) must be veridical direct apprehensions of real objects, past and future aggregates must genuinely exist to serve as their real ālambanas',
      'They prove that only present thoughts exist',
      'They show that past lives are merely poetic metaphors',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extending the "no objectless cognition" proof, Vaibhāṣikas ask: when a yogi or Buddha directly sees a past life or future rebirth via abhijñā, what distinguishes authentic clairvoyance from delusion? Only that the past and future dharmas genuinely exist as real ālambana-pratyayas!',
    teachingTakeaway:
      'For Vaibhāṣika, abhijñā verification requires a realist truthmaker in the past and future.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealism Intrusion',
        whyTempting: 'Yogic creation fits Yogācāra/Tantra.',
        refutation: 'Vaibhāṣika holds abhijñā discovers pre-existing real dharmas, never fabricates them.',
      },
      2: {
        trapName: 'Presentist Reversal',
        whyTempting: 'Abhijñā occurs in a present mind.',
        refutation: 'Its cognitive *object* is past or future.',
      },
      3: {
        trapName: 'Metaphorical Deflation',
        whyTempting: 'Secular reading.',
        refutation: 'Completely foreign to classical Sarvāstivāda.',
      },
    },
  },
  {
    id: 'sv-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Why Are Past Dharmas Never Called "Non-Existent" Even Though Inactive?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–27',
    stem: 'If a past dharma no longer exercises kāritra, why does the Vaibhāṣika refuse to agree with Sautrāntika that it simply "does not exist"?',
    options: [
      'Because existence (astitva / sat) is grounded in possessing an irreducible intrinsic nature (svabhāva / svalakṣaṇa), whereas presentness alone is grounded in kāritra',
      'Because past dharmas still exercise full present kāritra invisibly',
      'Because Sautrāntikas are not Buddhists',
      'Because "past" literally means "unconditioned"',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is the ontological bedrock of Sarvāstivāda: "to exist" (sat) means "to possess svabhāva," NOT "to be exercising kāritra right now." Otherwise, future dharmas could never be anticipated, past deeds could never yield fruits, and dharmas would lose their defining intrinsic nature.',
    teachingTakeaway:
      'Notice the two conflicting criteria of reality in Buddhist philosophy: Vaibhāṣika = svabhāva-possession (pan-temporal); Sautrāntika/Dharmakīrti = present causal efficacy (arthakriyā, presentist)!',
    distractorAnalysis: {
      1: {
        trapName: 'Kāritra Confusion',
        whyTempting: 'Saṃghabhadra gives past dharmas sāmarthya.',
        refutation: 'Even Saṃghabhadra strictly denies *kāritra* to past and future dharmas.',
      },
      2: {
        trapName: 'Sectarian Exaggeration',
        whyTempting: 'Fierce polemics.',
        refutation: 'Both schools are recognized Buddhist traditions debating within the Sthavira/Śrāvakayāna fold.',
      },
      3: {
        trapName: 'Asaṃskṛta Confusion',
        whyTempting: 'Past dharmas do not arise again.',
        refutation: 'Past dharmas remain strictly conditioned (saṃskṛta) and within the past time-period.',
      },
    },
  },
  {
    id: 'sv-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Sautrāntika vs. Vaibhāṣika Criterion of Reality (Arthakriyā vs. Svabhāva)',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–27; later Nyāyabindu',
    stem: 'Which fundamental disagreement over the criterion of "what is real" (sat) separates Vaibhāṣikas from Sautrāntikas?',
    options: [
      'Vaibhāṣikas equate reality with permanent mental awareness, whereas Sautrāntikas equate reality with eternal atoms',
      'Vaibhāṣikas define reality by timeless possession of svabhāva (allowing non-present existents), whereas Sautrāntikas equate reality strictly with present causal activity (kriyā / arthakriyā)',
      'Vaibhāṣikas deny all causality, whereas Sautrāntikas affirm simultaneous causality',
      'Both schools agree that only unconditioned dharmas are real',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika decouples being (svabhāva) from active causal efficacy (kāritra), enabling past and future dharmas to be real even when inactive. Sautrāntika fuses existence with present causal efficacy (later formalized by Dharmakīrti as arthakriyā-sāmarthya), ruling past and future unreal.',
    teachingTakeaway:
      'This split is the ancestor of Dharmakīrti’s famous definition of ultimate reality: arthakriyā-samarthaṃ yat tad atra paramārthasat.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealism/Atomism Swap',
        whyTempting: 'Mentions mind and atoms.',
        refutation: 'Vaibhāṣika affirms both atoms and mind; Sautrāntika rejects eternal atoms.',
      },
      2: {
        trapName: 'Causality Reversal',
        whyTempting: 'Reverses simultaneous causation.',
        refutation: 'Vaibhāṣika affirms simultaneous causation (sahabhū-hetu); Sautrāntika rejects it.',
      },
      3: {
        trapName: 'Asaṃskṛta Monism Error',
        whyTempting: 'Sounds Mahāyāna-like.',
        refutation: 'Both schools are realists about conditioned dharmas (72 for Vaibhāṣika; present 43/reduced for Sautrāntika).',
      },
    },
  },
  {
    id: 'sv-q108',
    number: 108,
    tier: 'Expert',
    subfield: 'sarvam-asti',
    topic: 'Vijñānakāya’s Argument on Past/Future Objects & Two-Fold Bondage',
    sourceAnchor: 'Devaśarman, Vijñānakāya ch. 1 (T 1539)',
    stem: 'In Chapter 1 of Devaśarman’s Vijñānakāya, how does the Sarvāstivādin use the psychological states of attachment (rāga), aversion (dveṣa), and delusion (moha) to refute Moggaliputta’s presentism?',
    options: [
      'By arguing that beings are only attached to present things',
      'By pointing out that a person regularly feels craving for future pleasures or anger/attachment regarding past experiences—if past and future dharmas did not exist, those real defilements would lack any ālambana-object',
      'By proving that attachment is an unconditioned dharma',
      'By arguing that attachment occurs exclusively in dreamless sleep',
    ],
    correctIndex: 1,
    correctExplanation:
      'Devaśarman systematically tests craving, hatred, and delusion directed toward past and future aggregates (e.g., longing for yesterday’s feast or worrying about tomorrow’s enemy): because a defilement (kleśa) must arise with an object-condition (ālambana), past and future dharmas must exist as real objects of defilement.',
    teachingTakeaway:
      'Long before AKBh V.25 formalized the four proofs, the Vijñānakāya grounded sarvam asti in the everyday psychology of clinging to past memories and future hopes!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Claim Trap',
        whyTempting: 'Presentism says only present things exist.',
        refutation: 'Devaśarman’s whole argument turns on attachment to non-present objects.',
      },
      2: {
        trapName: 'Category Error',
        whyTempting: 'Defilements persist.',
        refutation: 'Rāga, dveṣa, and moha are conditioned caittas.',
      },
      3: {
        trapName: 'Sleep Error',
        whyTempting: 'Sleep lacks active cognition.',
        refutation: 'Active kleśas occur in waking consciousness or dreams.',
      },
    },
  },
  {
    id: 'sv-q109',
    number: 109,
    tier: 'Basic',
    subfield: 'sarvam-asti',
    topic: 'Are All Past Dharmas Known as "Real"?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'If past, present, and future dharmas all exist in Sarvāstivāda, why can ordinary sensory eyes only see present objects and NOT past or future objects?',
    options: [
      'Because only present dharmas exercise kāritra (specifically here, sensory resistance/impact capacity as present ālambana for the 5 physical senses), whereas past and future dharmas lack present sensory kāritra and are apprehended solely by manovijñāna',
      'Because past and future dharmas are completely non-existent',
      'Because the physical eye is an unconditioned dharma',
      'Because past dharmas fly upward into the formless realm',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Vaibhāṣika epistemology, the five physical senses (eye, ear, nose, tongue, body) strictly apprehend present objects (because sensory cognition requires synchronous present kāritra cooperation). Past and future dharmas are real objects of mental consciousness (manovijñāna) alone!',
    teachingTakeaway:
      'Clean rule: 5 physical senses = present objects only; manovijñāna = past, present, future, AND unconditioned dharmas!',
    distractorAnalysis: {
      1: {
        trapName: 'Sautrāntika Concession',
        whyTempting: 'Explains invisibility easily.',
        refutation: 'Contradicts sarvam asti.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'None.',
        refutation: 'Cakṣur-indriya is conditioned rūpa.',
      },
      3: {
        trapName: 'Spatial-Migration Myth',
        whyTempting: 'Treats past as a distant place.',
        refutation: 'Vaibhāṣikas explicitly reject spatial migration of dharmas.',
      },
    },
  },
  {
    id: 'sv-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Vibhajyavāda vs. Sarvāstivāda on Past Karma',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 51, 76; Kathāvatthu I.6',
    stem: 'How did certain Vibhajyavādins ("Distinctionists") differ from both pure presentists and orthodox Sarvāstivādins on the existence of past and future dharmas?',
    options: [
      'They held that ALL future dharmas exist, while present and past dharmas are non-existent',
      'They distinguished: present dharmas exist AND past karmic deeds whose fruits have NOT yet ripened exist, whereas ripened past dharmas and all future dharmas do not exist',
      'They denied all three times altogether as illusions',
      'They held only unconditioned space exists',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Vasubandhu notes in AKBh V.25 (citing the Kāśyapīyas / Vibhajyavāda wing), some "Distinctionists" tried a middle-ground compromise: present dharmas exist, AND unripened past karma exists until it yields its fruit—while ripened past karma and all future dharmas do not exist.',
    teachingTakeaway:
      'Notice why Vaibhāṣikas mock this Kāśyapīya half-measure: if past existence is possible at all, why does unripened karma exist while its own companion mental factors or ripened karma vanish?',
    distractorAnalysis: {
      0: {
        trapName: 'Reversed Compromise',
        whyTempting: 'Sounds like a temporal variant.',
        refutation: 'No school affirmed future-only existence.',
      },
      2: {
        trapName: 'Madhyamaka Intrusion',
        whyTempting: 'Nāgārjuna critiques all three times in MMK 19.',
        refutation: 'Vibhajyavādins are Śrāvakayāna realists about the present.',
      },
      3: {
        trapName: 'Asaṃskṛta Reduction',
        whyTempting: 'Space is eternal.',
        refutation: 'Absurd for Vibhajyavāda.',
      },
    },
  },
  {
    id: 'sv-q111',
    number: 111,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Is Future Karma Already Fixed Under Sarvam Asti?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76; AKBh V.25–26',
    stem: 'Does Sarvāstivāda pan-temporal realism (that future dharmas already exist in substance) entail fatalistic determinism (niyati) where human moral effort is futile?',
    options: [
      'Yes; Vaibhāṣikas explicitly embrace Ājīvika fatalism (niyativāda)',
      'No; Vaibhāṣikas reject determinism by arguing that which specific future dharmas will be selected and actualized into present kāritra depends strictly on present voluntary causes and conditions (cetanā, puruṣakāra, and path-praxis)',
      'Yes; unless one prays to Īśvara to rearrange future dharmas',
      'No; because future dharmas do not exist at all in Vaibhāṣika',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣikas carefully reject Ājīvika fatalism: while future dharmas possess their typological svabhāvas, vast arrays of potential future dharmas exist whose conditions may never assemble (instead entering apratisaṃkhyā-nirodha!). Which future dharma gains kāritra depends entirely on present causes, including moral choice and meditation.',
    teachingTakeaway:
      'Remember apratisaṃkhyā-nirodha! Its very existence proves that not every future dharma is fated to occur—countless future dharmas are permanently blocked from ever arising when conditions fail!',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalism Caricature',
        whyTempting: 'Philosophical block-universe models often invite fatalism charges.',
        refutation: 'All Buddhist schools vehemently reject Ājīvika niyativāda; apratisaṃkhyā-nirodha specifically accounts for unactualized futures.',
      },
      2: {
        trapName: 'Theistic Import',
        whyTempting: 'Providence solves block-universe tension in some Western systems.',
        refutation: 'Vaibhāṣika is strictly non-theistic.',
      },
      3: {
        trapName: 'Sautrāntika Rewrite',
        whyTempting: 'Denying future existence avoids fatalism effortlessly.',
        refutation: 'Vaibhāṣika affirms future existence while preserving contingency through condition-assembly.',
      },
    },
  },
  {
    id: 'sv-q112',
    number: 112,
    tier: 'Expert',
    subfield: 'sarvam-asti',
    topic: 'How Apratisaṃkhyā-nirodha Prevents Fatalism',
    sourceAnchor: 'Abhidharmakośabhāṣya I.6b, V.25',
    stem: 'How does the third unconditioned dharma, apratisaṃkhyā-nirodha, structurally interact with future conditioned dharmas in the Sarvāstivāda universe?',
    options: [
      'It converts unwholesome future dharmas into wholesome ones automatically',
      'It permanently prevents specific future dharmas—whose required condition-assembly has irrevocably passed without occurring—from ever entering present kāritra, proving not all future dharmas become actual',
      'It erases past dharmas from existence so they cannot be remembered',
      'It acts as a personal guardian deity blocking bad karma',
    ],
    correctIndex: 1,
    correctExplanation:
      'When a potential sensory cognition or conditioned event misses its unique conditional window, apratisaṃkhyā-nirodha permanently bars that future dharma from ever arising into kāritra—showing that future existence in Sarvāstivāda does not mean inevitable occurrence.',
    teachingTakeaway:
      'This links two parts of the 75-dharma architecture beautifully: apratisaṃkhyā-nirodha is literally the ontological mechanism keeping sarvam asti non-fatalistic!',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Alchemy Fiction',
        whyTempting: 'Confuses with path transformation.',
        refutation: 'Apratisaṃkhyā-nirodha is morally neutral (anivṛtāvyākṛta) and blocks future dharmas rather than purifying them.',
      },
      2: {
        trapName: 'Past-Erasure Error',
        whyTempting: 'Nirodha means cessation.',
        refutation: 'It blocks *non-arisen future* dharmas from arising, never erasing past dharmas.',
      },
      3: {
        trapName: 'Anthropomorphism',
        whyTempting: 'Blocking harm sounds protective.',
        refutation: 'It is an impersonal unconditioned reality.',
      },
    },
  },
  {
    id: 'sv-q113',
    number: 113,
    tier: 'Intermediate',
    subfield: 'sarvam-asti',
    topic: 'Why Can Future Dharmas Be Cognized Before Happening?',
    sourceAnchor: 'Vijñānakāya ch. 1; Abhidharmakośabhāṣya V.25',
    stem: 'Suppose an Arhat or Buddha accurately foresees a future event (or an ordinary person anticipates tomorrow’s meal). According to Vaibhāṣika, how is this cognition grounded?',
    options: [
      'Through a purely subjective guess with no external object',
      'Because future dharmas already exist with their own svabhāvas and can serve as ālambana-pratyaya (and possess sāmarthya in Saṃghabhadra) for mental consciousness',
      'Because the future event is already exercising present kāritra',
      'Because future events exist inside the ālayavijñāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because future dharmas exist substantially (asti), they can stand as genuine ālambana-pratyayas for manovijñāna and higher knowledge (anāgatāṃśa-jñāna)—whereas under strict presentism, prophetic knowledge would lack any real object!',
    teachingTakeaway:
      'Every epistemic puzzle about time—memory of the past AND knowledge/desire of the future—feeds directly into Vaibhāṣika’s ālambana argument.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Projection',
        whyTempting: 'Ordinary anticipation often guesses.',
        refutation: 'Vaibhāṣika insists even guessing/anticipation requires a real ālambana, and Buddha’s knowledge is infallible.',
      },
      2: {
        trapName: 'Temporal Conflation',
        whyTempting: 'Confuses ālambana with kāritra.',
        refutation: 'A future dharma strictly lacks kāritra; serving as ālambana does not make it present.',
      },
      3: {
        trapName: 'Yogācāra Import',
        whyTempting: 'Ālaya stores karmic futures.',
        refutation: 'No ālayavijñāna exists in Sarvāstivāda.',
      },
    },
  },
  {
    id: 'sv-q114',
    number: 114,
    tier: 'Advanced',
    subfield: 'sarvam-asti',
    topic: 'Does Time Exist as a Separate 76th Dharma?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
    stem: 'In Vaibhāṣika ontology, is "time" (kāla / adhvan: past, present, future) a separate 76th ultimate substance over and above conditioned dharmas?',
    options: [
      'Yes; Time (kāla) is a fourth unconditioned dharma alongside ākāśa',
      'No; the three time-periods (adhvans) are nothing over and above the conditioned dharmas themselves (saṃskārā eva adhvānaḥ) viewed according to their kāritra states',
      'Yes; Time is the 15th viprayukta-saṃskāra',
      'No; Time is an illusion confined strictly to kāma-dhātu',
    ],
    correctIndex: 1,
    correctExplanation:
      'Crucial Vaibhāṣika reductionism: unlike Vaiśeṣika (which posits Time/Kāla as an independent eternal substance), Vaibhāṣika declares in AKBh V.25 that "the conditioned dharmas themselves ARE the three times" (saṃskārā eva adhvānaḥ)—there is no separate container-entity called Time!',
    teachingTakeaway:
      'Even the ultimate realist school of Buddhism refuses to reify "Time" into a separate container substance—time just IS conditioned dharmas exercising or lacking kāritra!',
    distractorAnalysis: {
      0: {
        trapName: 'Vaiśeṣika Kāla Intrusion',
        whyTempting: 'Vaiśeṣika treats Ākāśa and Kāla symmetrically as eternal substances.',
        refutation: 'Vaibhāṣika accepts ākāśa as unconditioned, yet explicitly rejects kāla as a separate substance!',
      },
      2: {
        trapName: 'Viprayukta Inflation',
        whyTempting: 'Yogācāra later adds "kāla" (time) to its 24 viprayuktas!',
        refutation: 'Vaibhāṣika counts strictly 14 viprayuktas and excludes kāla as a separate dravya (already handled by kāritra and the 4 lakṣaṇas).',
      },
      3: {
        trapName: 'Cosmological Error',
        whyTempting: 'Formless realm feels timeless.',
        refutation: 'Conditioned dharmas in rūpa- and ārūpya-dhātu are fully temporal and impermanent.',
      },
    },
  },
  {
    id: 'sv-q115',
    number: 115,
    tier: 'Expert',
    subfield: 'sarvam-asti',
    topic: 'Dharmakīrti/Nāgārjuna Echoes vs. Vaibhāṣika Svabhāva',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76; MMK 15.2',
    stem: 'Why must a historian of Buddhist philosophy distinguish Sarvāstivāda’s use of "svabhāva" from Nāgārjuna’s critique of "svabhāva" in Mūlamadhyamakakārikā ch. 15?',
    options: [
      'Because Sarvāstivādins never actually used the word svabhāva in their texts',
      'Because Sarvāstivādins define svabhāva primarily as a dharma’s unique irreducible defining essence (compatible with dependent activation via six causes), whereas Nāgārjuna defines svabhāva as complete causal independence ("uncreated and independent of another") to demonstrate its incoherence',
      'Because Nāgārjuna endorsed Sarvāstivāda’s 75-dharma svabhāva realism',
      'Because Sarvāstivādins defined svabhāva as emptiness of intrinsic nature',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sarvāstivādins explicitly assert that conditioned dharmas possess svabhāva (meaning non-conceptual, irreducible type-essence) WHILE depending on causes and conditions for kāritra. Nāgārjuna argues (MMK 15.2) that genuine svabhāva must be uncreated and independent (akṛtrima, nirapekṣa), thereby forcing an irreconcilable contradiction onto Vaibhāṣika realism.',
    teachingTakeaway:
      'Never project Nāgārjuna’s polemical definition ("causally independent") back onto Vaibhāṣika textbooks as if Vaibhāṣikas denied dependent origination!',
    distractorAnalysis: {
      0: {
        trapName: 'Lexical Denial Error',
        whyTempting: 'Some early translators minimized svabhāva.',
        refutation: 'Svabhāva is a cornerstone technical term throughout the Mahāvibhāṣā and Kośa.',
      },
      2: {
        trapName: 'Synthesis Myth',
        whyTempting: 'Later Tibetan traditions reconcile them conventionally.',
        refutation: 'Nāgārjuna systematically refutes svabhāva realism.',
      },
      3: {
        trapName: 'Madhyamaka Inversion',
        whyTempting: 'Candrakīrti says "emptiness is our svabhāva."',
        refutation: 'Sarvāstivāda svabhāva is positive substantial essence, not emptiness of essence.',
      },
    },
  },
  {
    id: 'sv-q116',
    number: 116,
    tier: 'Basic',
    subfield: 'four-masters-time',
    topic: 'Identifying All Four Vaibhāṣika Masters',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 77; Abhidharmakośabhāṣya V.25',
    stem: 'Which list correctly names the Four Great Vaibhāṣika Masters whose competing theories of time are adjudicated in Abhidharmakośabhāṣya V.25–26?',
    options: [
      'Śāriputra, Maudgalyāyana, Kātyāyanīputra, and Devaśarman',
      'Dharmatrāta, Ghoṣaka, Vasumitra, and Buddhadeva',
      'Vasubandhu, Asaṅga, Dignāga, and Dharmakīrti',
      'Saṃghabhadra, Skandhila, Śrīlāta, and Kumāralāta',
    ],
    correctIndex: 1,
    correctExplanation:
      'The four canonical Mahāvibhāṣā masters on time are Bhadanta Dharmatrāta (bhāvānyathātva), Bhadanta Ghoṣaka (lakṣaṇānyathātva), Bhadanta Vasumitra (avasthānyathātva), and Bhadanta Buddhadeva (anyonyathātva).',
    teachingTakeaway:
      'Keep these four names locked together with their exact four "-anyathātva" theories.',
    distractorAnalysis: {
      0: {
        trapName: 'Ṣaṭpāda Authors Swap',
        whyTempting: 'Early canonical Sarvāstivāda elders.',
        refutation: 'They authored canonical Abhidharma treatises, not the Mahāvibhāṣā quartet on time.',
      },
      2: {
        trapName: 'Yogācāra–Pramāṇa Quartet Swap',
        whyTempting: 'Four famous Sanskrit Buddhist philosophers.',
        refutation: 'Asaṅga, Dignāga, and Dharmakīrti belong to Yogācāra and Pramāṇa traditions.',
      },
      3: {
        trapName: 'Post-Kośa / Dārṣṭāntika Mix',
        whyTempting: 'All four are Sarvāstivāda/Sautrāntika figures.',
        refutation: 'Saṃghabhadra, Skandhila, and Śrīlāta lived centuries after the Mahāvibhāṣā four-masters debate.',
      },
    },
  },
  {
    id: 'sv-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Matching Analogies of the Four Masters',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'Which pairing of Vaibhāṣika temporal master and illustrative analogy is completely accurate?',
    options: [
      'Dharmatrāta → abacus counting token; Vasumitra → gold molded into a bowl and crown',
      'Ghoṣaka → man attached to one woman yet un-detached from others; Buddhadeva → one woman serving as both daughter and mother',
      'Buddhadeva → milk turning into curds; Ghoṣaka → abacus counting token',
      'Vasumitra → man attached to one woman; Dharmatrāta → woman as mother and daughter',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh V.25 gives the exact four analogies: Dharmatrāta = gold/milk; Ghoṣaka = man attached to one woman without lacking capacity/attachment toward others; Vasumitra = counting token (vartikā) in 1s/100s/1000s; Buddhadeva = one woman being daughter and mother.',
    teachingTakeaway:
      'Knowing all four analogies makes the philosophical distinctions between qualitative, mark-based, functional, and relational theories unforgettable.',
    distractorAnalysis: {
      0: {
        trapName: 'Dharmatrāta–Vasumitra Swap',
        whyTempting: 'Both are the most famous two analogies.',
        refutation: 'Gold/milk belongs to Dharmatrāta; abacus token belongs to Vasumitra.',
      },
      2: {
        trapName: 'Milk/Token Misplacement',
        whyTempting: 'Scrambles the four.',
        refutation: 'Milk-curd is Dharmatrāta; token is Vasumitra.',
      },
      3: {
        trapName: 'Ghoṣaka–Buddhadeva–Vasumitra Scramble',
        whyTempting: 'Mixes the two women-related analogies.',
        refutation: 'Attached man = Ghoṣaka; mother/daughter = Buddhadeva.',
      },
    },
  },
  {
    id: 'sv-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'four-masters-time',
    topic: 'Vasubandhu’s Paradox Against Vasumitra’s Kāritra',
    sourceAnchor: 'Abhidharmakośabhāṣya V.26–27',
    stem: 'Even after praising Vasumitra’s avasthānyathātva as the best of the four theories, how does Vasubandhu immediately demolish kāritra in Abhidharmakośabhāṣya V.26–27?',
    options: [
      'By claiming the abacus had not been invented yet in India',
      'By posing a dilemma: if kāritra is identical to the dharma’s constant svabhāva, then all times are eternally present; if kāritra is a distinct conditioned entity, then kāritra itself requires a second kāritra to enter the present—generating infinite regress',
      'By arguing that only Dharmatrāta’s gold analogy agrees with Sūtra',
      'By claiming kāritra applies exclusively to unconditioned dharmas',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh V.26–27, Vasubandhu presses the classic fork: "Is kāritra identical with the dharma or distinct from it?" If identical, since the dharma always exists, its kāritra always exists (collapsing all three times into an eternal present); if distinct, kāritra itself must be conditioned and thus needs its own kāritra to be present, ad infinitum (or else it is unconditioned!).',
    teachingTakeaway:
      'Vasubandhu’s dilemma is the exact challenge Saṃghabhadra had to answer in Nyāyānusāra ch. 52!',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Trivia Fiction',
        whyTempting: 'Sounds clever.',
        refutation: 'Counting rods/tokens (vartikā) were standard in ancient Indian arithmetic.',
      },
      2: {
        trapName: 'Dharmatrāta Endorsement Fiction',
        whyTempting: 'Vasubandhu evaluates all four.',
        refutation: 'Vasubandhu rejects Dharmatrāta even faster than Vasumitra.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Unconditioned dharmas are timeless.',
        refutation: 'Vasubandhu explicitly uses "otherwise kāritra would be unconditioned" as a *reductio ad absurdum* against Vaibhāṣika!',
      },
    },
  },
  {
    id: 'sv-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Why Dharmatrāta’s Theory Invokes Two Analogies',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'In Dharmatrāta’s bhāvānyathātva theory, what dual transformation is illustrated by the gold-vessel and milk-curd analogies, and why does Vasubandhu reject even the second?',
    options: [
      'Gold changes shape while substance stays; milk changes flavor/state while elements stay—both imply a Sāṃkhya-style permanent substrate undergoing real qualitative modifications (pariṇāma) whose arising/ceasing remains unexplained',
      'Gold represents nirvāṇa and milk represents avijñapti',
      'Both prove that past dharmas vanish into non-existence',
      'Both prove that kāritra is unconditioned',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dharmatrāta uses gold-to-ornament (shape-change) and milk-to-curd (quality-change) to explain how a constant dravya gains and sheds bhāva. Vaibhāṣikas and Vasubandhu point out this reproduces Sāṃkhya pariṇāmavāda—and begs the question of what makes the bhāva itself arise and vanish without ex nihilo creation.',
    teachingTakeaway:
      'In Indian philosophy, "milk into curds" (kṣīra-dadhi) is the signature textbook example of Sāṃkhya satkāryavāda!',
    distractorAnalysis: {
      1: {
        trapName: 'Symbolic Confusion',
        whyTempting: 'Pure analogies.',
        refutation: 'Strictly models of substance-and-mode temporality.',
      },
      2: {
        trapName: 'Presentist Misreading',
        whyTempting: 'Curds destroy milk.',
        refutation: 'In satkāryavāda/bhāvānyathātva, the underlying substance never vanishes.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Gold doesn’t rot.',
        refutation: 'Dharmatrāta is explaining conditioned temporal dharmas, not unconditioned ones.',
      },
    },
  },
  {
    id: 'sv-q120',
    number: 120,
    tier: 'Advanced',
    subfield: 'four-masters-time',
    topic: 'Why Buddhadeva’s Relationalism Collapses Time',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
    stem: 'Specifically, what reductio ad absurdum refutes Buddhadeva’s anyonyathātva ("mutual/relational difference") in the Mahāvibhāṣā and Abhidharmakośabhāṣya?',
    options: [
      'A woman cannot simultaneously be a daughter and a mother',
      'Inside a single time-period—for example, three moments all lying in the past (t₁, t₂, t₃)—t₂ is "past" relative to t₃ yet "future" relative to t₁ and "present" relative to itself, collapsing all three times into a single time-period',
      'Relationalism implies external objects do not exist',
      'Buddhadeva denied that dharmas have svabhāva',
    ],
    correctIndex: 1,
    correctExplanation:
      'As AKBh V.26 argues, if past/present/future were purely relational ("earlier than / later than"), then within the past itself an earlier moment and later moment stand in the exact same "before/after" relation—making a past moment simultaneously past, present, and future within one era and destroying objective presentness.',
    teachingTakeaway:
      'This is McTaggart’s classic objection to B-series time: "earlier-than" relations never change and exist equally within the deep past—they cannot capture genuine temporal passage!',
    distractorAnalysis: {
      0: {
        trapName: 'Analogy Rejection Error',
        whyTempting: 'Tries to refute the metaphor directly.',
        refutation: 'Obviously a woman CAN be both daughter and mother—that’s why the analogy fails to preserve distinct non-overlapping time periods!',
      },
      2: {
        trapName: 'Idealism Intrusion',
        whyTempting: 'Relationalism sounds subjective.',
        refutation: 'Buddhadeva is a staunch realist about external matter.',
      },
      3: {
        trapName: 'Nāgārjuna Confusion',
        whyTempting: 'Mutual dependence sounds like śūnyatā.',
        refutation: 'Buddhadeva affirms svabhāva/dravya across all three times.',
      },
    },
  },
  {
    id: 'sv-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Ghoṣaka’s Error of Adhva-sāṃkarya',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
    stem: 'What technical fault—called adhva-sāṃkarya ("intermixture of the three time-periods")—invalidates Ghoṣaka’s lakṣaṇānyathātva in Vaibhāṣika eyes?',
    options: [
      'Positing that a dharma lacks any intrinsic mark in the future',
      'Holding that every dharma always possesses past, present, and future temporal marks simultaneously, and miscomparing active temporal presence to mere non-detachment from other women',
      'Claiming only present dharmas exist',
      'Confusing time with physical space',
    ],
    correctIndex: 1,
    correctExplanation:
      'If every dharma at all times possesses all three temporal lakṣaṇas simultaneously (merely foregrounding one), then past, present, and future are hopelessly mixed together (adhva-sāṃkarya)—and as AKBh V.26 adds, a man attached to one woman only retains *potential* for others, not simultaneous active attachment.',
    teachingTakeaway:
      'Note how AKBh V.26 refutes Ghoṣaka both ontologically (mixing the 3 times) and via analogy-critique (latent potential ≠ co-present lakṣaṇa).',
    distractorAnalysis: {
      0: {
        trapName: 'Inverse Error',
        whyTempting: 'Reverses Ghoṣaka’s fault.',
        refutation: 'Ghoṣaka gives every dharma too many simultaneous temporal marks, not too few.',
      },
      2: {
        trapName: 'Presentist Error',
        whyTempting: 'Sounds like Sautrāntika.',
        refutation: 'Ghoṣaka defends pan-temporal realism.',
      },
      3: {
        trapName: 'Space-Time Error',
        whyTempting: 'Modern physics merges space and time.',
        refutation: 'Ghoṣaka discusses temporal lakṣaṇas, not spatial ākāśa.',
      },
    },
  },
  {
    id: 'sv-q122',
    number: 122,
    tier: 'Expert',
    subfield: 'four-masters-time',
    topic: 'Are Vaibhāṣikas A-Theorists or B-Theorists of Time?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26; Nyāyānusāra ch. 52',
    stem: 'In terms of contemporary analytic philosophy of time (McTaggart’s A-series vs. B-series), how is orthodox Vasumitra/Saṃghabhadra Vaibhāṣika best characterized?',
    options: [
      'As pure Presentists who deny past and future entities exist',
      'As a distinctive "moving-spotlight" A-theoretic Eternalism: all past, present, and future dharmas exist ontologically, yet an objective dynamic property of presentness (kāritra) illuminates one kṣaṇa at a time—unlike Buddhadeva’s pure B-series relationalism',
      'As pure B-theorists who reject any objective difference between past, present, and future',
      'As radical temporal nihilists denying all duration and succession',
    ],
    correctIndex: 1,
    correctExplanation:
      'In modern analytic terms, orthodox Vaibhāṣika defends a "Moving Spotlight" theory (all moments/dharmas exist equally in svabhāva, yet a privileged moving property—kāritra—constitutes objective A-series presentness). Buddhadeva’s anyonyathātva anticipates pure B-theory, while Sautrāntika champions strict Presentism.',
    teachingTakeaway:
      'This exact mapping (Vasumitra = Moving Spotlight; Buddhadeva = B-theory; Sautrāntika = Presentism) makes AKBh V.25–27 one of the richest texts in global philosophy of time.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Swap',
        whyTempting: 'Presentism is intuitive.',
        refutation: 'Vaibhāṣikas oppose presentism.',
      },
      2: {
        trapName: 'Buddhadeva Overgeneralization',
        whyTempting: 'B-theory is often equated with eternalism.',
        refutation: 'Kaśmīra orthodoxy explicitly *rejected* Buddhadeva’s B-series relationalism precisely because it demanded objective presentness (kāritra).',
      },
      3: {
        trapName: 'Madhyamaka Intrusion',
        whyTempting: 'MMK 19 denies inherent time.',
        refutation: 'Vaibhāṣika is fiercely realist about temporal succession.',
      },
    },
  },
  {
    id: 'sv-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'How Does Vasubandhu Define Kāritra to Trap Vaibhāṣika?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.26',
    stem: 'In attacking Vasumitra’s kāritra doctrine in AKBh V.26, what specific causal functions does Vasubandhu point out that past and future dharmas STILL perform even without kāritra?',
    options: [
      'Past dharmas generate physical heat and cold',
      'Past dharmas still serve as homogeneous cause (sabhāga-hetu), maturation cause (vipāka-hetu), universal defilement cause (sarvatraga-hetu), and cognitive object (ālambana-pratyaya)—forcing Vaibhāṣika either to grant them kāritra or explain why "projecting a fruit" differs from "giving a fruit"',
      'Future dharmas actively burn wood before fire is lit',
      'Past dharmas generate new primary mahābhūtas out of nothing',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vasubandhu asks: if kāritra just means "producing an effect," then past vipāka-hetu and past/future ālambanas clearly produce effects—so wouldn’t they still be "present"? Vaibhāṣikas answer that kāritra specifically means *projecting/grasping* the fruit (phalākṣepa / phalaparigraha), whereas *giving* the fruit (phaladāna) can happen from the past—a distinction Saṃghabhadra later refines into kāritra vs. sāmarthya!',
    teachingTakeaway:
      'Notice the classic Vaibhāṣika distinction between phalaparigraha (grasping/projecting the fruit—strictly present!) and phaladāna (yielding/delivering the fruit—possible from the past!).',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Nonsense',
        whyTempting: 'Past fire.',
        refutation: 'Past fire has ceased thermal kāritra.',
      },
      2: {
        trapName: 'Pre-ignition Absurdity',
        whyTempting: 'Future fire exists.',
        refutation: 'Future fire cannot burn wood until present.',
      },
      3: {
        trapName: 'Ex Nihilo Contradiction',
        whyTempting: 'Sounds causal.',
        refutation: 'Violates Vaibhāṣika rules.',
      },
    },
  },
  {
    id: 'sv-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'four-masters-time',
    topic: 'Phalaparigraha vs. Phaladāna',
    sourceAnchor: 'Abhidharmakośabhāṣya V.26; Nyāyānusāra ch. 52',
    stem: 'In Vaibhāṣika causal-temporal theory, what is the technical difference between phalaparigraha ("grasping/projecting a fruit") and phaladāna ("delivering/giving a fruit")?',
    options: [
      'Phalaparigraha occurs only in future unarisen dharmas; phaladāna occurs only in Nirvāṇa',
      'A present dharma grasps/projects (parigraha / ākṣepa) its future fruit strictly during its single present kṣaṇa of kāritra, whereas delivering (dāna) that fruit can occur either presently (for simultaneous effects) or from the past (for delayed vipāka/sabhāga effects)',
      'Phalaparigraha applies only to unwholesome karma; phaladāna applies only to wholesome karma',
      'They are exact synonyms invented by Vasubandhu',
    ],
    correctIndex: 1,
    correctExplanation:
      'To explain how a past deed can still "give" its fruit without being present, Vaibhāṣika separates grasping/seeding a fruit-relation (phalaparigraha/ākṣepa = kāritra, strictly present) from discharging that fruit (phaladāna, which happens when the fruit itself arises, even while the cause is already past).',
    teachingTakeaway:
      'This exact distinction (grasping-the-fruit vs. giving-the-fruit) is the stepping stone to Saṃghabhadra’s kāritra vs. sāmarthya refinement.',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal/Unconditioned Inversion',
        whyTempting: 'Technical Sanskrit compounds.',
        refutation: 'Future dharmas never grasp fruits; Nirvāṇa never delivers fruits via hetus.',
      },
      2: {
        trapName: 'Moral Split Fiction',
        whyTempting: 'Karma often divides good/bad.',
        refutation: 'Both apply equally to wholesome, unwholesome, and neutral conditioned causes.',
      },
      3: {
        trapName: 'Synonym Trap',
        whyTempting: 'Both involve "fruit" (phala).',
        refutation: 'Their distinction is the entire point of Vaibhāṣika’s temporal reply.',
      },
    },
  },
  {
    id: 'sv-q125',
    number: 125,
    tier: 'Basic',
    subfield: 'four-masters-time',
    topic: 'Why Does the Present Not Last Two Moments?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.45–46, IV.2',
    stem: 'In Vaibhāṣika philosophy, why can a conditioned dharma’s present kāritra never persist for two consecutive moments?',
    options: [
      'Because its own co-arising marks of decay (jarā) and impermanence (anityatā) immediately weaken and terminate its present efficacy within that single kṣaṇa',
      'Because unconditioned ākāśa pushes it into the past after two seconds',
      'Because consciousness forgets it after one moment',
      'Actually, Vaibhāṣikas hold physical matter lasts for millions of moments while mind lasts one',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every conditioned dharma arises simultaneously bound to its four primary marks (jāti, sthiti, jarā, anityatā): within that single kṣaṇa, jāti initiates kāritra, sthiti sustains it, jarā weakens it, and anityatā ends it—making a two-moment present impossible.',
    teachingTakeaway:
      'Notice how the 4 saṃskṛta-lakṣaṇas (viprayukta-saṃskāras) enforce strict single-moment kāritra across mind and matter alike.',
    distractorAnalysis: {
      1: {
        trapName: 'Ākāśa Agency Error',
        whyTempting: 'Space encompasses matter.',
        refutation: 'Ākāśa is purely non-obstructive and never pushes or destroys anything.',
      },
      2: {
        trapName: 'Subjectivist Error',
        whyTempting: 'Attention shifts quickly.',
        refutation: 'Unconscious rocks also change moment by moment independently of human memory.',
      },
      3: {
        trapName: 'Pudgalavāda Confusion',
        whyTempting: 'Some schools (Vātsīputrīya/Sāṃmitīya) actually held that gross rūpa endures longer than momentary citta!',
        refutation: 'Vaibhāṣika and Sautrāntika both insist ALL conditioned dharmas (both rūpa and citta) are equally momentary.',
      },
    },
  },
  {
    id: 'sv-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Are There Multiple Present Moments Simultaneously?',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25–26',
    stem: 'Within the Vaibhāṣika universe at a single present instant (kṣaṇa), how many dharmas are simultaneously "present"?',
    options: [
      'Strictly one single dharma in the entire cosmos',
      'Countless conditioned dharmas across countless universes and mental streams simultaneously exercising their respective kāritras within that shared instant',
      'Only the three unconditioned dharmas',
      'Only mental dharmas; matter is always past',
    ],
    correctIndex: 1,
    correctExplanation:
      'While one *sentient continuum* can have only one citta per moment, the entire cosmos contains vast multitudes of simultaneously present physical atoms, caittas, viprayuktas, and other beings’ minds exercising kāritra together in that single cosmic present kṣaṇa.',
    teachingTakeaway:
      'Do not confuse "one citta per continuum per moment" with "only one dharma in the universe per moment"!',
    distractorAnalysis: {
      0: {
        trapName: 'Solipsistic Single-Dharma Fallacy',
        whyTempting: 'Misreads the one-citta-per-moment rule.',
        refutation: 'Even a single mind-moment has at least 11 mental dharmas (citta + 10 mahābhūmikas) plus body-atoms!',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'They are always real.',
        refutation: 'Asaṃskṛtas lie outside time altogether.',
      },
      3: {
        trapName: 'Sautrāntika/Representationalist Mix-Up',
        whyTempting: 'In Sautrāntika, a perceived object is already past when mind sees it.',
        refutation: 'In Vaibhāṣika, external matter and sensory mind co-exist in the same present moment.',
      },
    },
  },
  {
    id: 'sv-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'four-masters-time',
    topic: 'Sūtra Support Claimed by Vasumitra',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 77',
    stem: 'How does the Mahāvibhāṣā argue that Vasumitra’s avasthānyathātva preserves dependent origination better than Dharmatrāta’s or Buddhadeva’s theories?',
    options: [
      'Because Vasumitra alone denies that future dharmas depend on present causes',
      'Because tying temporal presentness directly to condition-dependent kāritra ("when conditions assemble, kāritra arises") harmonizes pan-temporal existence with pratītyasamutpāda without mutating svabhāva or collapsing temporal sequence',
      'Because Vasumitra identifies time with an eternal creator',
      'Because Vasumitra rejects all four conditioned marks',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Mahāvibhāṣā ch. 77, Vasumitra’s theory wins because kāritra occurs ONLY when the dharma’s requisite causes and conditions assemble—directly honoring "this existing, that comes to be" (asmin sati idaṃ bhavati) while leaving svabhāva uncorrupted by Sāṃkhya transformation.',
    teachingTakeaway:
      'Kāritra is the bridge between timeless essence (sarvam asti) and dependent origination (pratītyasamutpāda).',
    distractorAnalysis: {
      0: {
        trapName: 'Uncaused-Future Fiction',
        whyTempting: 'Future dharmas already exist in svabhāva.',
        refutation: 'A future dharma’s transition into present kāritra depends strictly on causes and conditions.',
      },
      2: {
        trapName: 'Theistic Nonsense',
        whyTempting: 'None.',
        refutation: 'Vasumitra is a staunchly non-theistic Buddhist master.',
      },
      3: {
        trapName: 'Anti-Lakṣaṇa Error',
        whyTempting: 'Kāritra does temporal work.',
        refutation: 'Vasumitra fully affirms the four saṃskṛta-lakṣaṇas.',
      },
    },
  },
  {
    id: 'sv-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Temporal Status of Prāpti for Unconditioned Cessations',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36, V.25',
    stem: 'How can an Arhat attain pratisaṃkhyā-nirodha (Nirvāṇa) at a specific historical moment if pratisaṃkhyā-nirodha itself is outside the three times?',
    options: [
      'Because pratisaṃkhyā-nirodha temporarily enters the present for one kṣaṇa and then exits time',
      'Because the unconditioned pratisaṃkhyā-nirodha itself never enters time or changes; what arises at that historical moment is the practitioner’s conditioned prāpti (acquisition) of that cessation',
      'Because Nirvāṇa is actually conditioned',
      'Because time stops everywhere in the universe when one person becomes an Arhat',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pratisaṃkhyā-nirodha remains eternally unconditioned and timeless (adhva-vinirmukta). What begins on the day of awakening is the conditioned viprayukta dharma prāpti linking the practitioner’s continuum to that timeless disjunction.',
    teachingTakeaway:
      'Another brilliant systemic use of prāpti: it explains "attaining the eternal at a specific date" without making the eternal temporal!',
    distractorAnalysis: {
      0: {
        trapName: 'Temporal Dip Fiction',
        whyTempting: 'Seems like a neat compromise.',
        refutation: 'An unconditioned dharma can NEVER enter time or exercise kāritra.',
      },
      2: {
        trapName: 'Conditioned Nirvāṇa Error',
        whyTempting: 'Attained via conditioned path.',
        refutation: 'Nirvāṇa is strictly asaṃskṛta.',
      },
      3: {
        trapName: 'Cosmic Freeze Absurdity',
        whyTempting: 'Poetic exaggeration.',
        refutation: 'Other beings’ conditioned streams keep flowing normally.',
      },
    },
  },
  {
    id: 'sv-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'four-masters-time',
    topic: 'Does a Past Dharma Have Any Svalakṣaṇa Change?',
    sourceAnchor: 'Abhidharmamahāvibhāṣā ch. 76–77',
    stem: 'Why did the Mahāvibhāṣā insist that when fire passes from future to present to past, its intrinsic nature of "heat" (uṣṇatva) never becomes "non-heat"?',
    options: [
      'Because if heat became non-heat in the past or future, dharmas would lose their defining marks (svalakṣaṇa-dhāraṇāt dharmaḥ), undermining the very identity of dharmas across time',
      'Because past fire still burns present dry wood',
      'Because heat is an unconditioned dharma',
      'Because Dharmatrāta taught that heat turns into water',
    ],
    correctIndex: 0,
    correctExplanation:
      'A dharma is defined as "that which bears its own mark" (svalakṣaṇa-dhāraṇāt): fire’s essence is heat in future, present, and past—what ceases when fire becomes past is its active thermal *kāritra* (actually burning wood), not its definitional identity as fire-element.',
    teachingTakeaway:
      'Think of essential kind-identity ("this past item is a token of fire, not water") vs. active thermal power ("burning right now").',
    distractorAnalysis: {
      1: {
        trapName: 'Active-Past Absurdity',
        whyTempting: 'If past fire has heat-nature, why doesn’t it burn?',
        refutation: 'Vaibhāṣika answers explicitly: burning is kāritra (present only), whereas heat-svalakṣaṇa is definitional essence.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Unchanging sounds unconditioned.',
        refutation: 'Tejo-dhātu is conditioned rūpa.',
      },
      3: {
        trapName: 'Dharmatrāta Distortion',
        whyTempting: 'Dharmatrāta taught mode change.',
        refutation: 'Even Dharmatrāta kept the elemental substance constant, changing only its temporal bhāva.',
      },
    },
  },
  {
    id: 'sv-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'four-masters-time',
    topic: 'Four Masters’ Agreement Against Presentism',
    sourceAnchor: 'Abhidharmakośabhāṣya V.25',
    stem: 'Despite their fierce disagreements over bhāva, lakṣaṇa, avasthā, and anyonya, what foundational ontological point unites all Four Vaibhāṣika Masters?',
    options: [
      'All four agree that only present dharmas exist in substance',
      'All four agree that past, present, and future dharmas exist substantially (sarvadā asti) with unchanging dravya/svabhāva, disagreeing solely on what accounts for their temporal differentiation',
      'All four agree that external matter is an illusion',
      'All four agree that Vasubandhu’s bīja theory solves karmic delay',
    ],
    correctIndex: 1,
    correctExplanation:
      'All four masters in AKBh V.25 are orthodox Sarvāstivāda elders debating *within* the shared premise of sarvam asti and dravya-constancy: their quarrel is strictly over how to conceptualize the difference between past, present, and future.',
    teachingTakeaway:
      'Treat the four masters as four architectural proposals inside the same Sarvāstivāda building, not four separate sectarian schools.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Projection',
        whyTempting: 'Debates sound fundamental.',
        refutation: 'All four reject presentism.',
      },
      2: {
        trapName: 'Yogācāra Projection',
        whyTempting: 'Time feels mind-made.',
        refutation: 'All four are material and mental realists.',
      },
      3: {
        trapName: 'Anachronistic Bīja Error',
        whyTempting: 'Bīja appears later in the Kośa.',
        refutation: 'All four masters lived centuries before Vasubandhu’s bīja critique.',
      },
    },
  },
  {
    id: 'sv-q131',
    number: 131,
    tier: 'Basic',
    subfield: 'viprayukta-samskaras',
    topic: 'Meaning of "Cittaviprayukta-saṃskāra"',
    sourceAnchor: 'Abhidharmakośabhāṣya II.35',
    stem: 'Why are the fourteen dharmas such as prāpti, jīvitendriya, and jāti called "citta-viprayukta-saṃskāra"?',
    options: [
      'Because they are unconditioned realities completely outside causality',
      'Because they are conditioned forces (saṃskāra) that are neither associated with consciousness (unlike the 46 caittas) nor physical matter (unlike the 11 rūpas)',
      'Because they exist only in unconscious rocks and trees',
      'Because they are purely fictional names invented by poets',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh II.35, "citta-viprayukta-saṃskāra" means conditioned formations belonging to saṃskāra-skandha that are disjoined from mind (unlike the 46 citta-samprayukta caittas—lacking ālambana and 5-fold equality) and also distinct from physical rūpa.',
    teachingTakeaway:
      'Never translate viprayukta simply as "non-material"—even ākāśa and citta are non-material! It means conditioned, non-rūpa, and disjoined from cognitive mental association.',
    distractorAnalysis: {
      0: {
        trapName: 'Asaṃskṛta Confusion',
        whyTempting: 'Disjoined sounds independent.',
        refutation: 'They are expressly "saṃskāra" (conditioned, arising and ceasing in one kṣaṇa).',
      },
      2: {
        trapName: 'Insentient Limitation Error',
        whyTempting: 'Rocks lack mind.',
        refutation: 'Prāpti, jīvitendriya, and samāpattis belong strictly to sentient beings (sattvākhya)!',
      },
      3: {
        trapName: 'Sautrāntika Reductionism',
        whyTempting: 'Vasubandhu treats them as nominalisms.',
        refutation: 'For Vaibhāṣikas, all 14 are genuine ultimate dravyas.',
      },
    },
  },
  {
    id: 'sv-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'Scope of Prāpti: Which Dharmas Can Be Acquired?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36',
    stem: 'Which exact set of dharmas can be the object of prāpti (acquisition) for a sentient being according to Abhidharmakośabhāṣya II.36?',
    options: [
      'All 75 dharmas in the entire universe, including other people’s minds and external mountains',
      'Conditioned dharmas belonging to one’s own personal continuum (svasantāna-patita) plus two of the unconditioned dharmas (pratisaṃkhyā-nirodha and apratisaṃkhyā-nirodha), excluding ākāśa and external objects',
      'Only unwholesome mental factors (akuśala caittas)',
      'Only physical rūpa objects such as robes and bowls',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.36 specifies precisely: prāpti pertains to conditioned dharmas within one’s own continuum ("svasantānapatitānām") and to the two cessations ("nirodhayoś ca"). One never has prāpti of external matter (mountains, bowls), another being’s continuum, or ākāśa.',
    teachingTakeaway:
      'Two killer exclusions to memorize: NO prāpti of external/others’ dharmas, and NO prāpti of ākāśa!',
    distractorAnalysis: {
      0: {
        trapName: 'Over-extension Error',
        whyTempting: 'Prāpti sounds general.',
        refutation: 'If you had prāpti of external gold or others’ wisdom, you would own them ontologically!',
      },
      2: {
        trapName: 'Kleśa Restriction Error',
        whyTempting: 'Prāpti is often taught via the "dormant greed" example.',
        refutation: 'Wholesome, neutral, and unwholesome dharmas in one’s stream—plus the two nirodhas—all have prāpti.',
      },
      3: {
        trapName: 'Everyday Ownership Trap',
        whyTempting: 'Prāpti translates as "possession."',
        refutation: 'External property is never acquired via ontological prāpti.',
      },
    },
  },
  {
    id: 'sv-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Aprāpti Is NOT Merely Logical Absence',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36–40',
    stem: 'In Vaibhāṣika realism, what is aprāpti ("non-acquisition")—and what is its moral quality?',
    options: [
      'It is sheer nothingness (abhāva), devoid of causal efficacy or reality',
      'It is a positive, real conditioned dharma (dravya) that actively blocks/disjoins a specific dharma from a continuum, and it is always morally non-defiled indeterminate (anivṛtāvyākṛta)',
      'It is always unwholesome (akuśala) because it represents lack of virtue',
      'It is identical with pratisaṃkhyā-nirodha',
    ],
    correctIndex: 1,
    correctExplanation:
      'Surprisingly for newcomers, aprāpti is NOT mere non-existence: it is a real dravya-saṃskāra that accounts for why a severed defilement or an unattained noble path does NOT pertain to a continuum (defining pṛthagjanatva as aprāpti of āryadharmas!). Unlike prāpti (whose moral quality varies with its object), aprāpti is ALWAYS anivṛtāvyākṛta (non-defiled neutral)!',
    teachingTakeaway:
      'Remember this razor-sharp asymmetry: Prāpti shares the moral valence of what it acquires (mostly); Aprāpti is ALWAYS anivṛtāvyākṛta!',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika Deflation',
        whyTempting: '"Non-acquisition" sounds like pure absence.',
        refutation: 'Vaibhāṣika treats aprāpti as a real positive viprayukta-saṃskāra.',
      },
      2: {
        trapName: 'Moral Inference Trap',
        whyTempting: 'Aprāpti of noble dharmas (pṛthagjanatva) sounds bad.',
        refutation: 'AKBh II.39–40 states explicitly that aprāpti is always anivṛtāvyākṛta—otherwise an Arhat’s aprāpti of sin would be akuśala or vice versa!',
      },
      3: {
        trapName: 'Nirodha Conflation',
        whyTempting: 'Both mark freedom from defilements.',
        refutation: 'Pratisaṃkhyā-nirodha is unconditioned; aprāpti of defilements is conditioned (and serves as the negative counterpart to prāpti of nirodha).',
      },
    },
  },
  {
    id: 'sv-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    topic: 'Prāpti and Anuprāpti Closed Loop',
    sourceAnchor: 'Abhidharmakośabhāṣya II.39',
    stem: 'When asked what links prāpti itself to a practitioner’s continuum without triggering an infinite regress (prāpti of prāpti of prāpti...), how does Vaibhāṣika resolve the dilemma?',
    options: [
      'By declaring prāpti is unconditioned and needs no prāpti',
      'By positing exactly one secondary acquisition (anuprāpti): prāpti acquires both the original dharma and anuprāpti, while anuprāpti simultaneously acquires primary prāpti, closing the loop in two items',
      'By admitting an infinite chain of prāptis is actually harmless',
      'By replacing anuprāpti with ālayavijñāna',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as primary jāti and secondary jātijāti close the origination regress, Vaibhāṣika pairs prāpti with one secondary acquisition (anuprāpti / prāptiprāpti): primary prāpti acquires the dharma AND its anuprāpti, while anuprāpti acquires primary prāpti—terminating the regress in a closed two-step reciprocal loop.',
    teachingTakeaway:
      'Notice the identical architectural motif across AKBh II.39 (prāpti/anuprāpti) and II.46 (lakṣaṇa/anulakṣaṇa)!',
    distractorAnalysis: {
      0: {
        trapName: 'Asaṃskṛta Escape',
        whyTempting: 'Stops regress.',
        refutation: 'Prāpti arises and ceases temporally, so it is conditioned.',
      },
      2: {
        trapName: 'Regress Tolerance Error',
        whyTempting: 'Some philosophies accept benign infinite regresses.',
        refutation: 'Vaibhāṣika views infinite simultaneous dharmas in one moment as a fatal absurdity (anavasthā) and explicitly blocks it.',
      },
      3: {
        trapName: 'Yogācāra Retrojection',
        whyTempting: 'Solves continuity.',
        refutation: 'No ālaya in Vaibhāṣika.',
      },
    },
  },
  {
    id: 'sv-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'Instantaneous Jarā (Aging/Decay) Inside One Kṣaṇa',
    sourceAnchor: 'Abhidharmakośabhāṣya II.45–46',
    stem: 'In Vaibhāṣika’s four-mark theory, how can a single momentary dharma—which lasts only one kṣaṇa—be conditioned by "jarā" (decay/aging)?',
    options: [
      'Because Vaibhāṣika actually denies momentariness and says dharmas age over years',
      'Because jarā is not multi-year wrinkling, but the simultaneous conditioning force within the single kṣaṇa that weakens the dharma’s present kāritra so that anityatā can terminate it into the past',
      'Because jarā applies only to physical human bodies, never to mental dharmas',
      'Because jarā operates only on future dharmas before birth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because all conditioned dharmas endure for one kṣaṇa only, Vaibhāṣika redefines jarā functionally: within that single moment, sthiti keeps the dharma able to project its fruit, while jarā simultaneously saps its efficacy so it cannot stay present a second moment—handing it immediately to anityatā.',
    teachingTakeaway:
      'Sautrāntikas mock this: "How can one single instant both stand firm (sthiti) and decay (jarā) at once?" Vaibhāṣikas answer they are distinct forces explaining why one moment ends rather than lasting forever.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Momentary Misreading',
        whyTempting: 'Everyday "aging" takes years.',
        refutation: 'Vaibhāṣika holds all conditioned dharmas are momentary in kāritra.',
      },
      2: {
        trapName: 'Physical Restriction Error',
        whyTempting: 'Aging is visible on bodies.',
        refutation: 'Every conditioned dharma—including every momentary citta and caitta—undergoes all 4 lakṣaṇas.',
      },
      3: {
        trapName: 'Future-Aging Absurdity',
        whyTempting: 'None.',
        refutation: 'The 4 lakṣaṇas act strictly when a dharma enters the present.',
      },
    },
  },
  {
    id: 'sv-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Who Loses Prāpti When Moving Realms or Cutting Wholesome Roots?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.37–39',
    stem: 'How does Vaibhāṣika explain what happens to a practitioner’s past wholesome dharmas when she falls into grave wrong views that "cut off wholesome roots" (kuśalamūla-samuccheda)—and how can she ever recover virtue later?',
    options: [
      'Her past wholesome dharmas are permanently erased from existence, and she must generate brand-new ones ex nihilo',
      'The past wholesome dharmas still exist under sarvam asti, yet her prāpti of them is severed (leaving aprāpti); later, hearing good teaching or encountering wholesome conditions regenerates a new prāpti and wholesome mind',
      'Her ālayavijñāna retains wholesome seeds untouched',
      'She ceases to have jīvitendriya and dies immediately',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even in severe "cutting of wholesome roots" (via intense mithyādṛṣṭi), Vaibhāṣika distinguishes innate vs. acquired roots and uses prāpti/aprāpti: the prāpti of kāma-dhātu innate wholesome roots is severed by aprāpti (not annihilating past dharmas!), and can later be re-acquired via doubt or right reflection (AKBh IV.79–80).',
    teachingTakeaway:
      'Notice how prāpti/aprāpti allows moral catastrophe without eternal damnation (unlike strict icchantika theories!).',
    distractorAnalysis: {
      0: {
        trapName: 'Annihilation Fallacy',
        whyTempting: '"Cutting roots" sounds total.',
        refutation: 'Past dharmas can never be annihilated in Sarvāstivāda.',
      },
      2: {
        trapName: 'Yogācāra Intrusion',
        whyTempting: 'Bīja/ālaya protects seeds.',
        refutation: 'Vaibhāṣika uses prāpti, never ālayavijñāna.',
      },
      3: {
        trapName: 'Biological Conflation',
        whyTempting: 'Moral death sounds like physical death.',
        refutation: 'Kuśalamūla-samuccheda leaves physical lifespan (jīvitendriya) intact.',
      },
    },
  },
  {
    id: 'sv-q137',
    number: 137,
    tier: 'Basic',
    subfield: 'viprayukta-samskaras',
    topic: 'What Is Āsaṃjñika?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.41b–42',
    stem: 'Inside the 14 viprayukta-saṃskāras, what specifically is "āsaṃjñika" (non-perception)?',
    options: [
      'A non-mental, non-material dharma operating among the Unconscious Gods (Asaṃjñisattva heaven in the fourth dhyāna) that suppresses all citta and caittas for 500 great aeons',
      'Another name for the Arhat’s parinirvāṇa',
      'A momentary lapse of attention during conversation',
      'The physical inability to see in darkness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Āsaṃjñika is the vipāka-fruit (in the Bṛhatphala sub-heaven of the 4th dhyāna) produced by practicing asaṃjñi-samāpatti: for up to 500 mahākalpas, this real viprayukta dharma blocks consciousness entirely until its karmic force expires, at which point perception restarts and the being falls from that heaven.',
    teachingTakeaway:
      'Three distinct items in the 14-item list—don’t conflate them: asaṃjñi-samāpatti (meditative cause) → āsaṃjñika (celestial vipāka state); nirodha-samāpatti (Ārya attainment yielding no heavenly rebirth).',
    distractorAnalysis: {
      1: {
        trapName: 'Liberation Trap',
        whyTempting: 'Non-Buddhist ascetics actually mistook it for liberation!',
        refutation: 'AKBh II.42 notes non-Buddhists mistake āsaṃjñika for mokṣa, whereas Buddhists treat it as a spiritual dead-end leading back to lower realms upon waking.',
      },
      2: {
        trapName: 'Trivialization Error',
        whyTempting: 'Literal "non-perception."',
        refutation: 'It is a 500-kalpa cosmic realm condition.',
      },
      3: {
        trapName: 'Sensory Error',
        whyTempting: 'Visual inability.',
        refutation: 'All six consciousnesses stop, not just vision.',
      },
    },
  },
  {
    id: 'sv-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'How Many Dharmas Arise When One Conditioned Dharma Arises?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.46',
    stem: 'Counting the dharma itself, its four primary saṃskṛta-lakṣaṇas, and its secondary anulakṣaṇas, how many conditioned realities co-arise in the Vaibhāṣika "production package" for a single dharma?',
    options: [
      'Four (the dharma plus three marks)',
      'Nine (the dharma + 4 primary marks [jāti, sthiti, jarā, anityatā] + 4 secondary marks [jātijāti, sthitisthti, jarājarā, anityatānityatā])',
      'Two (the dharma and prāpti only)',
      'Infinite, because every mark requires an infinite regress of higher marks',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.46 specifies the exact 9-item co-arising package: 1 dharma + 4 primary lakṣaṇas + 4 secondary anulakṣaṇas = 9! Primary jāti produces 8 (the dharma + 3 other primary + 4 secondary), while secondary jātijāti produces 1 (primary jāti alone).',
    teachingTakeaway:
      'Keep the arithmetic crystal clear: 1 + 4 + 4 = 9; primary jāti acts on 8, secondary jātijāti acts on 1.',
    distractorAnalysis: {
      0: {
        trapName: 'Missing Anulakṣaṇas',
        whyTempting: 'The Trilakṣaṇasūtra mentions three/four marks.',
        refutation: 'Without the 4 secondary anulakṣaṇas, the primary marks would either remain unproduced or trigger infinite regress.',
      },
      2: {
        trapName: 'Under-counting',
        whyTempting: 'Simplistic pairing.',
        refutation: 'Omits the 8 production/cessation marks.',
      },
      3: {
        trapName: 'Failed Regress Trap',
        whyTempting: 'Vasubandhu charges Vaibhāṣika with regress.',
        refutation: 'Vaibhāṣika explicitly stops at 9 using reciprocal mutual causation (sahabhū-hetu) between jāti and jātijāti.',
      },
    },
  },
  {
    id: 'sv-q139',
    number: 139,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Two Types of Nikāya-sabhāgatā',
    sourceAnchor: 'Abhidharmakośabhāṣya II.41',
    stem: 'Beyond biological species likeness (sattva-sabhāgatā: all humans sharing human-ness), what second level of sabhāgatā (homogeneity) does Vaibhāṣika recognize among sentient beings?',
    options: [
      'Insentient rock-homogeneity',
      'Sub-group homogeneity (bhūmi/gati/varṇa/ārya-sabhāgatā)—such as all monks, all Brahmins, or all Stream-Winners sharing a specific functional likeness within a common human species',
      'Unconditioned space-homogeneity',
      'Divine creator likeness',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.41 distinguishes general species-homogeneity (abhinna, common to all sentient beings or all humans) from differentiated homogeneity (bhinna) according to realm, destiny, caste, monastic status, or spiritual attainment (e.g., śrāvaka-sabhāgatā, bhikṣu-sabhāgatā).',
    teachingTakeaway:
      'Notably, Vasubandhu asks why rocks or pots don’t have sabhāgatā if humans do—exposing the ad hoc anthropocentrism of Vaibhāṣika’s realist universals!',
    distractorAnalysis: {
      0: {
        trapName: 'Insentient Over-extension',
        whyTempting: 'All pots look alike too!',
        refutation: 'AKBh II.41 restricts nikāya-sabhāgatā to sentient beings (sattvākhya), which Vasubandhu mocks as arbitrary!',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Space is uniform.',
        refutation: 'Sabhāgatā is conditioned viprayukta.',
      },
      3: {
        trapName: 'Theistic Fiction',
        whyTempting: 'None.',
        refutation: 'Non-theistic.',
      },
    },
  },
  {
    id: 'sv-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    topic: 'Relationship Between Nāma, Pada, and Vyañjana',
    sourceAnchor: 'Abhidharmakośabhāṣya II.47',
    stem: 'In Vaibhāṣika semantic theory (AKBh II.47), how do vyañjana-kāya, nāma-kāya, and pada-kāya differ functionally?',
    options: [
      'Vyañjana = vowels only; nāma = verbs only; pada = silence',
      'Vyañjana-kāya = phoneme/syllable units (e.g., ka, kha) serving as semantic building blocks; nāma-kāya = word/name units signifying essences/objects (e.g., "rūpa," "pot"); pada-kāya = sentence/proposition units expressing syntactically complete relations (e.g., "all formations are impermanent")',
      'Vyañjana = written ink; nāma = spoken sound; pada = mental thought',
      'They are three names for unconditioned space',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.47 precisely defines the three linguistic kāyas: vyañjana (akṣara, letters/phonemes that manifest words without denoting objects independently), nāma (saṃjñākaraṇa, names/words that designate entity-identities), and pada (vākya, sentences completing a propositional sense).',
    teachingTakeaway:
      'Notice the three semantic strata: phonemes (vyañjana) → names/concepts (nāma) → propositions (pada)—all three real viprayukta-saṃskāras!',
    distractorAnalysis: {
      0: {
        trapName: 'Grammatical Distortion',
        whyTempting: 'Sanskrit grammar distinguishes vowels/verbs.',
        refutation: 'Vyañjana covers all phonemes/syllables; pada means complete sentence/proposition.',
      },
      2: {
        trapName: 'Physical/Mental Collapse',
        whyTempting: 'Natural mapping of script, voice, and mind.',
        refutation: 'All three are specifically *neither* physical rūpa (ink/sound) *nor* mental caitta.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Eternal word doctrine (Mīmāṃsā).',
        refutation: 'All three are conditioned viprayukta-saṃskāras generated via vocal sound.',
      },
    },
  },
  {
    id: 'sv-q141',
    number: 141,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'How Does One Emerge From Nirodha-samāpatti?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.44',
    stem: 'Since all consciousness stops during nirodha-samāpatti, what triggers the practitioner’s exit from cessation at the predetermined time?',
    options: [
      'An external angel wakes the meditator',
      'Either the exhaustion of the pre-absorption mental determination/time-limit (kāla-pariccheda) together with the waning of the nirodha-samāpatti viprayukta-force, or imminent expiration of bodily life (āyus) / monastic saṅgha summons',
      'A subconscious ālayavijñāna alarm clock',
      'The mind never actually stopped; only visual awareness paused',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before entering nirodha-samāpatti, the Ārya sets a mental resolve specifying duration (or responds to saṅgha needs/approaching death); when that conditioned nirodha-samāpatti dharma exhausts its durational limit, the immediately prior pre-absorption citta acts across the gap via samanantara-pratyaya to restart consciousness.',
    teachingTakeaway:
      'Note the dramatic contrast with Yogācāra: Vaibhāṣika needs no ālayavijñāna during nirodha-samāpatti because sarvam asti keeps the pre-absorption citta real across the gap!',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic/Supernatural Fiction',
        whyTempting: 'Needs an external trigger.',
        refutation: 'Purely governed by conditioned karma, resolve, and viprayukta duration.',
      },
      2: {
        trapName: 'Yogācāra Intrusion',
        whyTempting: 'Yogācāra uses this exact case to prove ālayavijñāna.',
        refutation: 'Vaibhāṣika explicitly rejects ālayavijñāna.',
      },
      3: {
        trapName: 'Dārṣṭāntika / Vasumitra-Minority Confusion',
        whyTempting: 'One minority tradition (cited in AKBh II.44!) claimed a subtle manovijñāna lingers in nirodha-samāpatti.',
        refutation: 'Kaśmīra Vaibhāṣika orthodoxy explicitly defines nirodha-samāpatti as *acittaka* (completely devoid of all citta and caittas).',
      },
    },
  },
  {
    id: 'sv-q142',
    number: 142,
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    topic: 'Why Does Jīvitendriya Count as Vipāka-phala Only?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.45a, II.57',
    stem: 'What is the moral and causal status of jīvitendriya (the vital faculty / āyus) in Vaibhāṣika Abhidharma?',
    options: [
      'It is wholesome (kuśala) and produced by present breathing',
      'It is strictly a morally neutral maturation fruit (avyākṛta vipāka-phala) projected at conception by past rebirth-generating karma (janaka-karma)—though Arhats can mysteriously prolong or relinquish remaining āyus via meditative merit/power (āyuḥ-saṃskāra-utsarga)',
      'It is unconditioned and eternal',
      'It is produced solely by sabhāga-hetu of external food',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.45a & II.10 establish that jīvitendriya is exclusively vipāka-phala (projected by past karma at conception as anivṛtāvyākṛta)—explaining why lifespan differs across beings and realms. (AKBh II.10 also discusses the famous sūtra episode where the Buddha/Arhats relinquish āyuḥ-saṃskāra through samādhi!).',
    teachingTakeaway:
      'Jīvitendriya is the prime example of a non-mental, non-material vipāka-phala!',
    distractorAnalysis: {
      0: {
        trapName: 'Breath/Morality Error',
        whyTempting: 'Breath sustains life.',
        refutation: 'Breath stops in the 4th dhyāna while jīvitendriya continues; and vipāka is always avyākṛta.',
      },
      2: {
        trapName: 'Soul/Asaṃskṛta Error',
        whyTempting: 'Soul is eternal life.',
        refutation: 'Jīvitendriya ends at death.',
      },
      3: {
        trapName: 'Materialist Error',
        whyTempting: 'Food sustains life.',
        refutation: 'Food acts as auxiliary āhāra/adhipati support, never projecting the lifespan-dravyas of ārūpya beings.',
      },
    },
  },
  {
    id: 'sv-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'Who Attains Nirodha-samāpatti?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.43',
    stem: 'According to Vaibhāṣika soteriology, which practitioners are capable of attaining nirodha-samāpatti (attainment of cessation)?',
    options: [
      'Any beginner practitioner who concentrates on breathing for an hour',
      'Strictly Buddhist Āryas at the level of Non-Returner (Anāgāmin) or Arhat who have mastered the peak of formless absorption (bhavāgra / naivasaṃjñānāsaṃjñāyatana)',
      'Non-Buddhist Vedic yogis seeking Brahmā’s heaven',
      'Ordinary worldlings (pṛthagjanas) in kāma-dhātu',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.43 states firmly that only Āryas (specifically Anāgāmins and Arhats, who have abandoned attachment to the lower ārūpya spheres up to akiñcanyāyatana and attained bhavāgra) can enter nirodha-samāpatti—unlike asaṃjñi-samāpatti, which belongs to ordinary worldlings.',
    teachingTakeaway:
      'Worldlings enter asaṃjñi-samāpatti (4th dhyāna); only Anāgāmins and Arhats enter nirodha-samāpatti (beyond bhavāgra)!',
    distractorAnalysis: {
      0: {
        trapName: 'Beginner Meditation Error',
        whyTempting: 'Confuses with deep śamatha.',
        refutation: 'Requires full mastery of all 8 dhyāna/ārūpya attainments plus Anāgāmin/Arhat path.',
      },
      2: {
        trapName: 'Asaṃjñi Confusion',
        whyTempting: 'Non-Buddhist yogis enter deep unconsciousness.',
        refutation: 'Non-Buddhists attain asaṃjñi-samāpatti, never nirodha-samāpatti.',
      },
      3: {
        trapName: 'Pṛthagjana Exclusion Violation',
        whyTempting: 'Pṛthagjanas can enter ārūpya.',
        refutation: 'Pṛthagjanas fear complete cessation as annihilation and lack the anāsrava path prerequisite.',
      },
    },
  },
  {
    id: 'sv-q144',
    number: 144,
    tier: 'Basic',
    subfield: 'viprayukta-samskaras',
    topic: 'How Many Conditioned Marks Does the Sūtra Mention vs. Vaibhāṣika?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.45; Aṅguttara/Saṃyukta Trilakṣaṇasūtra',
    stem: 'The canonical Trilakṣaṇasūtra lists three marks of conditioned things (origination, cessation, and "change-while-enduring" / sthityanyathātva). How does Vaibhāṣika arrive at FOUR marks (jāti, sthiti, jarā, anityatā)?',
    options: [
      'By inventing a fourth mark unrelated to the sūtra',
      'By analyzing the sūtra’s third compound mark ("sthity-anyathātva") into two distinct reals: duration (sthiti) and decay/alteration (jarā), alongside origination (jāti) and cessation (anityatā)',
      'By adding space (ākāśa) as a fourth conditioned mark',
      'By copying the four noble truths directly',
    ],
    correctIndex: 1,
    correctExplanation:
      'To reconcile the sūtra’s "three saṃskṛta-lakṣaṇas" (utpāda, vyaya, sthity-anyathātva) with Vaibhāṣika’s four-mark system (jāti, sthiti, jarā, anityatā), AKBh II.45 explains that sthiti and jarā correspond jointly to sthityanyathātva ("persistence-and-alteration"), or alternatively the sūtra pairs sthiti with jarā to discourage attachment to duration.',
    teachingTakeaway:
      'Knowing how Vaibhāṣika maps 3 sūtra marks → 4 Abhidharma marks shows deep exegetical literacy.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Canonical Myth',
        whyTempting: 'Number mismatch (3 vs. 4).',
        refutation: 'Vaibhāṣika carefully grounds the 4 marks in sūtra exegesis.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: '4th item guess.',
        refutation: 'Ākāśa is unconditioned.',
      },
      3: {
        trapName: 'Four-List Confusion',
        whyTempting: 'Fourfold symmetry.',
        refutation: 'Unrelated to the 4 Noble Truths.',
      },
    },
  },
  {
    id: 'sv-q145',
    number: 145,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Why Are Only Three Linguistic Kāyas Needed (And Not Sentence-Types)?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.47',
    stem: 'In Vaibhāṣika’s linguistic taxonomy (nāma-kāya, pada-kāya, vyañjana-kāya), what does the suffix "-kāya" ("collection / group") signify?',
    options: [
      'That every word is a gross physical body made of earth atoms',
      'Plurality or assemblage of syllables, words, or sentences (e.g., multiple nāmas together form a nāma-kāya, while single units also belong to the category)',
      'That words belong exclusively to the physical body-sense (kāyendriya)',
      'That language is unconditioned',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.47 explains that "-kāya" literally means "collection/assemblage" (samuccaya / samudāya): a single syllable/word/sentence is vyañjana/nāma/pada, while combinations (e.g., "saṃskāra," "rūpa-vedanā-saṃjñā," "sarve saṃskārā anityāḥ") are called -kāya—all grouped as real semantic viprayukta dharmas.',
    teachingTakeaway:
      'Kāya = collection/body of semantic units, NOT physical body (kāya-indriya)!',
    distractorAnalysis: {
      0: {
        trapName: 'Physicalist Pun',
        whyTempting: 'Kāya ordinarily means physical body.',
        refutation: 'In compounds like vijñānakāya, dharmakāya, and nāmakāya, kāya means group/collection.',
      },
      2: {
        trapName: 'Sense-Faculty Pun',
        whyTempting: 'Kāyendriya is tactile body.',
        refutation: 'Semantic units are grasped by manovijñāna, never tactile skin.',
      },
      3: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Eternalism.',
        refutation: 'All three kāyas are conditioned viprayuktas.',
      },
    },
  },
  {
    id: 'sv-q146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'Which Dharmas Have NO Prāpti?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36',
    stem: 'Which of the following items CANNOT possess a prāpti (acquisition) linking it to a sentient being’s continuum?',
    options: [
      'A practitioner’s latent unwholesome greed',
      'An Arhat’s attained pratisaṃkhyā-nirodha',
      'Unconditioned space (ākāśa) and another person’s wholesome mental factors',
      'A monk’s future meditative concentration',
    ],
    correctIndex: 2,
    correctExplanation:
      'Prāpti operates strictly on dharmas within one’s own continuum (svasantāna-patita) plus the two cessations (pratisaṃkhyā- and apratisaṃkhyā-nirodha). Neither ākāśa nor another person’s continuum (nor insentient rocks!) can have prāpti in one’s stream.',
    teachingTakeaway:
      'Always test any prāpti candidate against the two boundaries: (1) own continuum? (2) one of the 2 nirodhas? Ākāśa and other people fail both!',
    distractorAnalysis: {
      0: {
        trapName: 'Core Case Rejection',
        whyTempting: 'Latent greed isn’t active.',
        refutation: 'Explaining latent greed during virtue is the *primary* reason prāpti exists.',
      },
      1: {
        trapName: 'Unconditioned Exclusion Over-reach',
        whyTempting: 'Nirvāṇa is unconditioned.',
        refutation: 'AKBh II.36 explicitly includes the two nirodhas under prāpti.',
      },
      3: {
        trapName: 'Presentist Restriction Error',
        whyTempting: 'Future dharmas haven’t happened yet.',
        refutation: 'Vaibhāṣika explicitly affirms pūrvajā (pre-arising) prāpti of future dharmas!',
      },
    },
  },
  {
    id: 'sv-q147',
    number: 147,
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    topic: 'Moral Quality of Prāpti Relative to Its Object',
    sourceAnchor: 'Abhidharmakośabhāṣya II.37',
    stem: 'What is the general rule for the moral quality (kuśala / akuśala / avyākṛta) of a prāpti dharma relative to the dharma it acquires?',
    options: [
      'Prāpti is always morally indeterminate (avyākṛta), just like aprāpti',
      'Prāpti generally shares the same moral quality as its acquired dharma (wholesome dharma → wholesome prāpti; unwholesome → unwholesome prāpti; neutral → neutral prāpti)—and the prāpti of pratisaṃkhyā-nirodha is wholesome (kuśala), while that of apratisaṃkhyā-nirodha is neutral',
      'Prāpti is always wholesome because acquisition is positive',
      'Prāpti is always unwholesome because possession is greed',
    ],
    correctIndex: 1,
    correctExplanation:
      'In AKBh II.37, prāpti mirrors the moral quality of its object: wholesome dharmas and pratisaṃkhyā-nirodha have wholesome prāpti; unwholesome dharmas have unwholesome prāpti; neutral dharmas and apratisaṃkhyā-nirodha have neutral prāpti (in contrast to aprāpti, which is always anivṛtāvyākṛta).',
    teachingTakeaway:
      'Contrast prāpti (mirrors object’s morality) with aprāpti (always anivṛtāvyākṛta)!',
    distractorAnalysis: {
      0: {
        trapName: 'Aprāpti Conflation',
        whyTempting: 'Aprāpti is indeed always avyākṛta.',
        refutation: 'Vaibhāṣika sharply separates prāpti (morally matching its object) from aprāpti (uniformly neutral).',
      },
      2: {
        trapName: 'Etymological Positivity Bias',
        whyTempting: '"Attainment" sounds good.',
        refutation: 'One has unwholesome prāpti of unwholesome defilements.',
      },
      3: {
        trapName: 'Etymological Negativity Bias',
        whyTempting: '"Possessiveness" sounds greedy.',
        refutation: 'Prāpti of Nirvāṇa and virtues is wholesome.',
      },
    },
  },
  {
    id: 'sv-q148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'viprayukta-samskaras',
    topic: 'Does Prāpti Apply to Insentient External Matter?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.36',
    stem: 'Does a mountain or a clay pot possess the 4 saṃskṛta-lakṣaṇas (jāti, sthiti, jarā, anityatā), and does it possess prāpti?',
    options: [
      'A mountain has neither the 4 lakṣaṇas nor prāpti',
      'A mountain’s constituent material dharmas DO possess the 4 saṃskṛta-lakṣaṇas (since all conditioned dharmas arise and cease), yet they have NO prāpti (since prāpti belongs strictly to sentient continua, sattvākhya)',
      'A mountain has prāpti of its own stones, but lacks the 4 lakṣaṇas',
      'A mountain has both prāpti and jīvitendriya',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vaibhāṣika carefully divides the 14 viprayuktas along the sentient/insentient line: the 4 saṃskṛta-lakṣaṇas (and 4 anulakṣaṇas) apply universally to ALL 72 conditioned dharmas (both sentient beings and insentient rocks), whereas prāpti, aprāpti, nikāya-sabhāgatā, jīvitendriya, and the samāpattis apply strictly to sentient beings (sattvākhya)!',
    teachingTakeaway:
      'Vital taxonomy split within the 14 viprayuktas: 4 lakṣaṇas = sentient + insentient; Prāpti/Aprāpti/Sabhāgatā/Jīvita/Samāpattis/Nāma-Pada-Vyañjana = sentient only!',
    distractorAnalysis: {
      0: {
        trapName: 'Blanket Exclusion Error',
        whyTempting: 'Viprayuktas sound biological/personal.',
        refutation: 'If rocks lacked jāti and anityatā, rocks would be unconditioned and eternal!',
      },
      2: {
        trapName: 'Inverted Assignment',
        whyTempting: 'Reverses the two.',
        refutation: 'Rocks lack personal ownership (prāpti), never origination/decay.',
      },
      3: {
        trapName: 'Animist Attribution',
        whyTempting: 'Everything has life.',
        refutation: 'Rocks lack jīvitendriya in Buddhist Abhidharma.',
      },
    },
  },
  {
    id: 'sv-q149',
    number: 149,
    tier: 'Advanced',
    subfield: 'viprayukta-samskaras',
    topic: 'Are Nāma-Pada-Vyañjana Sentient-Only?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.47',
    stem: 'In Vaibhāṣika classification, do the three linguistic viprayukta-saṃskāras (nāma-kāya, pada-kāya, vyañjana-kāya) belong to the category of sentient beings (sattvākhya) or insentient things (asattvākhya)?',
    options: [
      'Insentient things, because words reside on stone tablets',
      'Sentient beings (sattvākhya), because linguistic meanings are manifested exclusively by a living speaker’s vocal intention and speech-organs rather than existing independently in stones or wind',
      'Unconditioned realities outside both categories',
      'Neither; they are classified under external rūpa-āyatana',
    ],
    correctIndex: 1,
    correctExplanation:
      'AKBh II.47 specifies that nāma, pada, and vyañjana are sattvākhya (belonging to sentient continua)—they are manifested by sentient vocal speech (vāg-vijñapti) and exist as conventional/mental-continuum-linked realities, unlike inanimate mountain echoes.',
    teachingTakeaway:
      'Even though nāma-pada-vyañjana are real viprayuktas, Vaibhāṣika never turns words into floating Platonic objects independent of sentient speakers!',
    distractorAnalysis: {
      0: {
        trapName: 'Script-Reification Error',
        whyTempting: 'Books seem to hold words.',
        refutation: 'Written marks are merely visual shapes/colors (rūpa) reminding readers of spoken/semantic words.',
      },
      2: {
        trapName: 'Asaṃskṛta Error',
        whyTempting: 'Sounds like eternal logos.',
        refutation: 'They are conditioned saṃskāras.',
      },
      3: {
        trapName: 'Rūpa Error',
        whyTempting: 'Sound is rūpa.',
        refutation: 'They are viprayuktas, distinct from acoustic śabda.',
      },
    },
  },
  {
    id: 'sv-q150',
    number: 150,
    tier: 'Expert',
    subfield: 'viprayukta-samskaras',
    topic: 'How Does Prāpti Cause Future Persistence (Sabhāga-hetu)?',
    sourceAnchor: 'Abhidharmakośabhāṣya II.37–39',
    stem: 'By which causal mechanism does a prāpti dharma sustain itself from moment to moment during ordinary life when its acquired object (e.g., an unmanifest defilement) is NOT currently active?',
    options: [
      'Through sahabhū-hetu with the active wholesome mind',
      'Each present moment of that unwholesome prāpti acts as homogeneous cause (sabhāga-hetu) producing the next moment of prāpti—until a counter-path cuts the series via aprāpti',
      'Because prāpti is permanent and does not arise moment by moment',
      'Through physical nourishment (kavaḍīkāra-āhāra)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because prāpti is conditioned and momentary, it does not sit unchanged across time; rather, each moment of defilement-prāpti acts as sabhāga-hetu generating an unbroken parallel lineage of moments alongside the changing citta-stream—until darśana-mārga or bhāvanā-mārga breaks the chain.',
    teachingTakeaway:
      'This reveals how prāpti and sabhāga-hetu interlock: prāpti runs on its own parallel sabhāga-hetu track beside citta!',
    distractorAnalysis: {
      0: {
        trapName: 'Moral Mixing Contradiction',
        whyTempting: 'They occur at the same moment.',
        refutation: 'An unwholesome prāpti and a wholesome citta are morally opposed and do NOT act as sahabhū-hetu for one another!',
      },
      2: {
        trapName: 'Permanence Error',
        whyTempting: 'Persisting across hours feels permanent.',
        refutation: 'Prāpti arises and perishes every single kṣaṇa via the 4 lakṣaṇas.',
      },
      3: {
        trapName: 'Physicalist Error',
        whyTempting: 'Food sustains body.',
        refutation: 'Food sustains physical rūpa, not moral prāptis.',
      },
    },
  },
];
