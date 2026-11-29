import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'ppm-q-151',
    number: 151,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Early Mahāyāna Coexistence Inside Monasteries',
    sourceAnchor: 'Faxian, Xuanzang & Yijing travelogues; Paul Harrison',
    stem: 'When Chinese pilgrims Faxian (5th c. CE) and Xuanzang (7th c. CE) traveled across India, what monastic reality did they document that disproves a clean geographic or institutional "split" in early Mahāyāna?',
    options: [
        'Monasteries across India housed both Mahāyāna and Śrāvakayāna practitioners side by side under shared Vinaya rules, alongside explicitly Mahāyāna-oriented vihāras.',
        'No Mahāyāna monasteries existed anywhere in northern India after 300 CE.',
        'Mahāyāna monks lived exclusively in Tibet while Śrāvakas lived only in Sri Lanka.',
        'Mahāyāna monks refused to ordain anyone who had studied the Āgamas.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Xuanzang repeatedly reports monasteries studying "both Mahāyāna and Hīnayāna" (e.g., at Nālandā and across Gandhāra/Magadha), confirming that Mahāyāna operated as a scholarly and contemplative specialization inside the broader monastic institution.',
    teachingTakeaway:
      'Pilgrim accounts provide external eyewitness confirmation of Yijing’s famous observation on shared Vinaya.',
    distractorAnalysis: {
      2: {
        trapName: 'Geographic Partition Myth',
        whyTempting: 'Mirrors modern Tibet vs. Sri Lanka map.',
        refutation: 'Buddhism didn’t enter Tibet substantially until the 7th–8th centuries CE.',
      },
      1: {
        trapName: 'Early Extinction Myth',
        whyTempting: 'Some regions like Gandhāra declined after Hephthalite invasions.',
        refutation: 'Nālandā, Vikramaśīla, and Valabhī flourished in northern India for centuries.',
      },
      3: {
        trapName: 'Canonical Rejection Error',
        whyTempting: 'Assumes total rejection of Āgamas.',
        refutation: 'Mahāyāna curricula thoroughly studied Āgama/Nikāya and Abhidharma treatises alongside Prajñāpāramitā.',
      },
    },
  },
  {
    id: 'ppm-q-152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Why Mahāyānists Never Created a New Prātimokṣa',
    sourceAnchor: 'Vinaya Traditions (Mūlasarvāstivāda, Dharmaguptaka, Mahāsāṃghika)',
    stem: 'What institutional consequence followed from early Mahāyāna’s lack of its own Prātimokṣa ordination lineage?',
    options: [
        'Every Indian Mahāyāna monk was legally unordained and rejected by royal patrons.',
        'Only laypeople were legally allowed to read the Aṣṭasāhasrikā.',
        'Mahāyāna practitioners remained institutionally dependent on traditional Nikāya lineages (such as Dharmaguptaka, Sarvāstivāda, or Mahāsāṃghika) for valid upasaṃpadā ordination.',
        'Mahāyāna invented a rule permitting monks to marry inside vihāras.',
      ],
    correctIndex: 2,
    correctExplanation:
      'To be a valid *bhikṣu* in India—and later in China (Dharmaguptaka Vinaya) and Tibet (Mūlasarvāstivāda Vinaya)—even committed Mahāyāna masters received ordination in an established Nikāya Vinaya, adding Bodhisattva vows atop it.',
    teachingTakeaway:
      'Notice this remains true *today*: East Asian Mahāyāna uses the Dharmaguptaka Vinaya, and Tibetan Mahāyāna uses the Mūlasarvāstivāda Vinaya!',
    distractorAnalysis: {
      0: {
        trapName: 'Illegitimacy Fabrication',
        whyTempting: 'Assumes missing Vinaya = unordained.',
        refutation: 'They were validly ordained *within* Nikāya Vinaya lineages.',
      },
      3: {
        trapName: 'Modern Japanese Anachronism',
        whyTempting: 'Meiji-era Japanese Buddhism later allowed married priests.',
        refutation: 'Indian monasticism remained strictly celibate under Nikāya Vinaya.',
      },
      1: {
        trapName: 'Reversed Monastic Ban',
        whyTempting: 'None.',
        refutation: 'Monks were the primary guardians and copyists of Prajñāpāramitā manuscripts.',
      },
    },
  },
  {
    id: 'ppm-q-153',
    number: 153,
    tier: 'Advanced',
    subfield: 'origins-historiography',
    topic: 'Jonathan Silk’s Critique of Essentialist "Mahāyāna" Definitions',
    sourceAnchor: 'Jonathan Silk, "What, If Anything, Is Mahāyāna Buddhism?" (2002)',
    stem: 'What methodological caution did Jonathan Silk raise in "What, If Anything, Is Mahāyāna Buddhism?" regarding how scholars reconstruct early Mahāyāna?',
    options: [
        'All Mahāyāna sūtras agree on every point of Pure Land and Emptiness.',
        'Scholars must never read Chinese translations alongside Sanskrit manuscripts.',
        'Mahāyāna was secretly founded by a single council convened by Kaniṣka.',
        'Early Mahāyāna cannot be defined as a single unified sect with one essence or founder; it existed primarily as an evolving, contested rhetorical ideal across diverse textual communities before retrospective systematization.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Silk cautioned against reifying "Mahāyāna" into a monolithic entity in the 1st–3rd centuries CE: early texts disagree sharply (ascetic Ugraparipṛcchā vs. urban Vimalakīrti; apophatic Diamond vs. ornate Sukhāvatī), united more by Bodhisattva aspiration and polemical self-reference than by a unified hierarchy.',
    teachingTakeaway:
      'Notice the ironic parallel: applying *anti-essentialism* to historiography stops us from inventing a fake *svabhāva* for "Early Mahāyāna" itself!',
    distractorAnalysis: {
      1: {
        trapName: 'Philological Silliness',
        whyTempting: 'None.',
        refutation: 'Silk himself constantly compares Chinese, Tibetan, and Sanskrit witnesses.',
      },
      2: {
        trapName: 'Kaniṣka Council Misattribution',
        whyTempting: 'Kaniṣka’s Kashmir council is famous.',
        refutation: 'Kaniṣka’s council was Sarvāstivāda–Vaibhāṣika (Mahāvibhāṣā), not a Mahāyāna founding council.',
      },
      0: {
        trapName: 'Homogenization Fallacy',
        whyTempting: 'Easy textbook summary.',
        refutation: 'Silk specifically stresses internal diversity and tension.',
      },
    },
  },
  {
    id: 'ppm-q-154',
    number: 154,
    tier: 'Expert',
    subfield: 'origins-historiography',
    topic: 'Sūtra Strategies Against "New Fabrication" Accusations',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 11–12; Adhyāśayasaṃcodana Sūtra',
    stem: 'In early Mahāyāna sūtras (such as the Aṣṭasāhasrikā Ch. 11–12), when critics dismiss the new texts as "poetry fabricated by outsiders (*kāvya*)" rather than Buddhavacana, how does the sūtra itself respond?',
    options: [
      'It concedes they are secular poems meant only for entertainment.',
      'It attributes such dismissal to Māra’s deluding influence (*mārakarman*), invoking the criterion that whatever coheres with emptiness, non-greed, and awakening is spoken through the Buddha’s power.',
      'It orders the physical burning of all Pāli Nikāyas.',
      'It claims the sūtras fell from the sky engraved on iron tablets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Early Mahāyāna texts preserve vivid echoes of real Nikāya skepticism ("These aren’t the Buddha’s words; they are mere literary inventions!"). They counter by labeling hostile dismissal *mārakarman* and affirming that *dharmatā*-congruent teaching is genuine Buddhavacana (*subhāṣita*).',
    teachingTakeaway:
      'Every time a sūtra warns about "future monks calling this text *kāvya* (mere poetry)," you are eavesdropping on an actual 1st–3rd century Indian canonical debate!',
    distractorAnalysis: {
      0: {
        trapName: 'Secular Literary Concession',
        whyTempting: 'Opponents called them *kāvya*.',
        refutation: 'The sūtras fiercely reject the *kāvya* accusation and claim supreme *Buddhavacana* status.',
      },
      2: {
        trapName: 'Anti-Nikāya Arson Error',
        whyTempting: 'Dramatizes rivalry.',
        refutation: 'Mahāyāna always honored the Āgamas as foundational teachings (*upāya*).',
      },
      3: {
        trapName: 'Miraculous Iron-Plate Myth',
        whyTempting: 'None.',
        refutation: 'Pure fabrication.',
      },
    },
  },
  {
    id: 'ppm-q-155',
    number: 155,
    tier: 'Basic',
    subfield: 'prajnaparamita-core',
    topic: 'Size Variants of the Prajñāpāramitā Corpus',
    sourceAnchor: 'Śatasāhasrikā, Pañcaviṃśatisāhasrikā, Aṣṭasāhasrikā, Vajracchedikā, Hṛdaya',
    stem: 'Which ordering correctly traces the general chronological growth and later distillation of the major Indian Prajñāpāramitā sūtras?',
    options: [
        'Heart Sūtra (1 page) → Diamond Sūtra (300 lines) → 8,000-line Aṣṭa → 25,000-line Pañcaviṃśati',
        '100,000-line Śatasāhasrikā in 400 BCE → Aṣṭasāhasrikā in 1100 CE',
        '8,000-line Aṣṭasāhasrikā & Ratnaguṇasaṃcayagāthā → Expanded 25,000- and 100,000-line recensions → Compact Diamond & Heart Sūtra distillations',
        'Diamond Sūtra in Pāli → Heart Sūtra in Tibetan → Aṣṭa in Tang China',
      ],
    correctIndex: 2,
    correctExplanation:
      'As Edward Conze established, the earliest phase centered on the *Aṣṭasāhasrikā* (8k) and *Ratnaguṇasaṃcayagāthā* (c. 100 BCE–100 CE), expanded massively into the *Pañcaviṃśati* (25k) and *Śatasāhasrikā* (100k) with Abhidharma lists, and was then condensed into short masterworks like the *Vajracchedikā* and *Hṛdaya*.',
    teachingTakeaway:
      'Remember the hourglass curve of Prajñāpāramitā: **8,000 lines → 100,000 lines → 300 lines (Diamond) / 260 chars (Heart)**.',
    distractorAnalysis: {
      0: {
        trapName: 'Short-to-Long Fallacy',
        whyTempting: 'In many fields, short kernels precede expansions.',
        refutation: 'Here, the shortest text (Heart Sūtra) demonstrably lifts its core lines from the 25,000-line expansion!',
      },
      1: {
        trapName: 'Absurd Reverse Dates',
        whyTempting: 'None.',
        refutation: 'Completely inverted chronology.',
      },
      3: {
        trapName: 'Language Misassignment',
        whyTempting: 'Names real Buddhist languages.',
        refutation: 'None of these texts originated in Pāli.',
      },
    },
  },
  {
    id: 'ppm-q-156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Why Prajñāpāramitā Targets "Bodhisattva" as Empty Too',
    sourceAnchor: 'Aṣṭasāhasrikā Prajñāpāramitā Ch. 1',
    stem: 'In Aṣṭasāhasrikā Ch. 1, why does Subhūti say he cannot apprehend any dharma called "Bodhisattva" or "Prajñāpāramitā" when asked how a Bodhisattva should train?',
    options: [
        'Because if someone clings to "I am a great Bodhisattva practicing Prajñāpāramitā," that ego-reification turns the spiritual path itself into subtle *satkāyadṛṣṭi* (self-view).',
        'Because only non-Buddhists are called Bodhisattvas.',
        'Because Subhūti mistakenly thought the Buddha asked about trees.',
        'Because he wants to insult beginners and close down the Bodhisattva path.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Spiritual identity can become the subtlest trap of all: reifying "Bodhisattva" into a heroic substance destroys non-abiding wisdom. Subhūti therefore practices training *without apprehending* a substantial Bodhisattva or substantial wisdom.',
    teachingTakeaway:
      'Notice the rule: Prajñāpāramitā spares **nothing** from emptiness—not even its own hero ("Bodhisattva") or its own title ("Prajñāpāramitā")!',
    distractorAnalysis: {
      3: {
        trapName: 'Hostile Dismissal Error',
        whyTempting: 'Sounds discouraging.',
        refutation: 'Subhūti is imparting the *exact instruction* on how a Bodhisattva truly stands in Prajñāpāramitā.',
      },
      2: {
        trapName: 'Comedic Misunderstanding',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Terminology Swap',
        whyTempting: 'None.',
        refutation: 'Bodhisattva is the central Mahāyāna ideal.',
      },
    },
  },
  {
    id: 'ppm-q-157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Vajracchedikā §30: Crushing Worlds Into Dust Motes',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā Sūtra §30',
    stem: 'In Vajracchedikā §30, why does the Buddha ask Subhūti whether a heap of dust motes (*paramāṇu-saṃcaya*) produced by grinding all three-thousand-great-thousand world-systems to powder would be vast—only to declare "particles are not particles, therefore they are called particles; world-systems are not world-systems"?',
    options: [
        'To dismantle *mereological essentialism*: neither the supposed ultimate building blocks (paramāṇus) nor the macroscopic composite wholes (world-systems) possess independent *svabhāva*; grasping at "wholes" (*piṇḍagrāha*) is a conceptual error.',
        'To defend Sarvāstivāda–Vaibhāṣika indivisible eternal atoms.',
        'To teach ancient Indian geological mining techniques.',
        'To argue that dust motes are conscious living souls.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Vajracchedikā §30 performs a crisp mereological critique: people cling to macroscopic solid wholes (*piṇḍagrāha* = "grasping at lumps"), yet neither the whole world-system nor its imagined elementary dust-atoms possess intrinsic *svabhāva*—both are nominal designations (*ucyate*).',
    teachingTakeaway:
      'Look at the technical term in §30: *piṇḍagrāha* ("lump-grasping" / naive realism about solid wholes)—anticipating Vasubandhu’s later anti-atomist arguments!',
    distractorAnalysis: {
      1: {
        trapName: 'Vaibhāṣika Endorsement Inversion',
        whyTempting: 'Uses *paramāṇu* (atom/dust-mote).',
        refutation: 'Saying *paramāṇus* are "not *paramāṇus*" directly *undermines* Vaibhāṣika atomic realism.',
      },
      2: {
        trapName: 'Geology Literalism',
        whyTempting: 'None.',
        refutation: 'Metaphorical cosmic scale.',
      },
      3: {
        trapName: 'Jain Jīva Intrusion',
        whyTempting: 'Jainism posits souls even in earth/dust bodies.',
        refutation: 'Buddhism never attributes souls to dust motes.',
      },
    },
  },
  {
    id: 'ppm-q-158',
    number: 158,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Why Prajñāpāramitā Rejects the "Four Noble Truths" as Svabhāva-Entities',
    sourceAnchor: 'Prajñāpāramitāhṛdaya Sūtra',
    stem: 'When the Heart Sūtra declares *na duḥkha-samudaya-nirodha-mārgāḥ* ("no suffering, no origin, no cessation, no path"), what distinction allows a Buddhist to affirm this without contradicting the Buddha’s first sermon at Sārnāth?',
    options: [
      'The first sermon at Sārnāth was spoken before the Buddha became enlightened.',
      'The Heart Sūtra rejects the Noble Eightfold Path in favor of Vedic ritual.',
      'Conventionally (*saṃvṛti*), suffering, its origin, cessation, and the path operate dynamically; ultimately (*paramārtha* / in emptiness), none of those four factors exists as an independent, self-enclosed *svabhāva*-entity.',
      'Only the fourth truth (path) exists while the first three are illusions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Emptiness never cancels dependent origination—it *is* dependent origination! Because suffering depends on causes, cessation depends on letting go, and the path is relational practice, none of the Four Noble Truths has standalone *svabhāva*—and precisely therefore liberation works.',
    teachingTakeaway:
      'Remember Nāgārjuna’s later expansion of this very Heart Sūtra point (MMK 24): if suffering and path had rigid *svabhāva*, they could never change or be walked!',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Chronology Error',
        whyTempting: 'None.',
        refutation: 'Sārnāth (*Dhammacakkappavattana*) came immediately *after* awakening at Bodh Gayā.',
      },
      1: {
        trapName: 'Vedic Regression Error',
        whyTempting: 'None.',
        refutation: 'Completely non-Vedic.',
      },
      3: {
        trapName: 'Selective Negation Error',
        whyTempting: 'Distorts the text.',
        refutation: 'All four truths (*duḥkha, samudaya, nirodha, mārga*) are negated identically in one breath.',
      },
    },
  },
  {
    id: 'ppm-q-159',
    number: 159,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Why Subhūti Rejects "Attaining Arhatship by Thinking I Attained It"',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §9',
    stem: 'In Vajracchedikā §9, what subtle psychological paradox does Subhūti articulate concerning stream-enterers, once-returners, non-returners, and Arhats?',
    options: [
        'Stream-enterers know Sanskrit while Arhats forget all human language.',
        'A true Arhat does NOT think "I have attained Arhatship"—because if an Arhat entertained the thought "I am an Arhat," that self-referential grasping (*ātma-grāha*) would immediately prove they were NOT free of self-view.',
        'An Arhat must shout "I am an Arhat!" ten times daily to retain realization.',
        'Because Arhats are fictional characters invented by Subhūti.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Vajracchedikā §9 exposes spiritual self-consciousness as self-refuting: the moment someone grasps "I attained stream-entry" or "I am an Arhat," they reinstate *ātman, sattva, jīva, pudgala*! Hence the Buddha calls Subhūti foremost in *araṇavihāra* ("dwelling free of conflict") precisely because Subhūti doesn’t think "I am an Arhat dwelling free of conflict."',
    teachingTakeaway:
      'A brilliant performative test of realization: genuine ego-transcendence cannot boast about its own badge of ego-transcendence.',
    distractorAnalysis: {
      2: {
        trapName: 'Boastful Inversion',
        whyTempting: 'Reverses §9 completely.',
        refutation: 'Thinking "I attained X" is literally the disqualifying mistake.',
      },
      0: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Fictionalist Fallacy',
        whyTempting: 'Misreads emptiness of persons.',
        refutation: 'Arhats exist conventionally as liberated practitioners—precisely by *not* clinging to self-notions.',
      },
    },
  },
  {
    id: 'ppm-q-160',
    number: 160,
    tier: 'Basic',
    subfield: 'bodhicitta-paramitas',
    topic: 'Meaning of Bodhisattva (Bodhi + Sattva)',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1; Early Mahāyāna Etymology',
    stem: 'What does the Sanskrit compound *Bodhisattva* literally mean, and how did early Mahāyāna reinterpret its scope compared to the Jātaka tales?',
    options: [
        '"Eternal creator"; an epithet of Brahmā.',
        '"Stone-carver"; originally an artisan guild name in Mathurā.',
        '"Silent hermit"; restricted exclusively to beings who never speak.',
        '"Awakening-being" (one resolved on supreme Buddhahood); whereas early Jātakas used it chiefly for Śākyamuni’s past lives (and Maitreya), early Mahāyāna universalized it as an open vocation for anyone generating *bodhicitta*.',
      ],
    correctIndex: 3,
    correctExplanation:
      'In early Nikāyas, *bodhisatta* referred almost exclusively to Siddhārtha Gautama before Bodh Gayā (and future Metteyya). Mahāyāna democratized the vocation: anyone who generates *bodhicitta* and undertakes the pāramitās becomes a *Bodhisattva* ("being bound for awakening").',
    teachingTakeaway:
      'The single biggest paradigm shift from early Buddhism to Mahāyāna: turning "Bodhisattva" from a *biographical exception* (only Gautama & Maitreya) into a *universal aspiration*!',
    distractorAnalysis: {
      1: {
        trapName: 'Guild Fabrication',
        whyTempting: 'Mathurā stone carvers did carve early Bodhisattva statues.',
        refutation: 'Etymology is *bodhi* (awakening) + *sattva* (being/essence/courage).',
      },
      2: {
        trapName: 'Mute Hermit Error',
        whyTempting: 'Confuses *muni* (silent sage) occasionally with Bodhisattva.',
        refutation: 'Bodhisattvas tirelessly teach Dharma.',
      },
      0: {
        trapName: 'Theistic Etymology Error',
        whyTempting: 'None.',
        refutation: 'Completely non-theistic.',
      },
    },
  },
  {
    id: 'ppm-q-161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Mahāyāna Critiques "Hīnayāna" Fear of Saṃsāra',
    sourceAnchor: 'Aṣṭasāhasrikā; Vimalakīrtinirdeśa Ch. 5',
    stem: 'From the Mahāyāna Bodhisattva perspective, what subtle flaw mars the desire for immediate *nirupadhiśeṣa-nirvāṇa* (personal extinction without remainder)?',
    options: [
      'It forces Arhats to violate the precept against theft.',
      'It guarantees rebirth in the animal realm for a thousand lifetimes.',
      'It mistakes peaceful cessation of one’s own suffering for ultimate completion, motivated in part by aversion (*dveṣa*/fear) toward saṃsāric beings and failing to eradicate subtle cognitive obscurations (*jñeyāvaraṇa*).',
      'It relies on worshiping Hindu deities.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Mahāyāna sūtras honor Arhats as free from personal craving (*kleśāvaraṇa*), yet critique stopping there as lacking boundless *mahākaruṇā* and full omniscience (*jñeyāvaraṇa* removal)—treating premature exit from saṃsāra as an incomplete half-measure.',
    teachingTakeaway:
      'Notice the precision: Mahāyāna doesn’t say Arhats are immoral or deluded like worldlings; it says stopping at personal peace misses the *Bodhisattva’s* higher compassion and full omniscience.',
    distractorAnalysis: {
      1: {
        trapName: 'Lower Rebirth Error',
        whyTempting: 'None.',
        refutation: 'Arhats are completely liberated from lower realms.',
      },
      0: {
        trapName: 'Ethical Slander',
        whyTempting: 'None.',
        refutation: 'Arhats uphold immaculate *śīla*.',
      },
      3: {
        trapName: 'Inter-Religious Misattribution',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-162',
    number: 162,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Three Types of Kṣānti in Early Mahāyāna',
    sourceAnchor: 'Daśabhūmika; Aṣṭasāhasrikā; Mahāyāna Pāramitā Manuals',
    stem: 'What are the three progressive dimensions of *kṣānti-pāramitā* (patience/forbearance) articulated in Mahāyāna path literature?',
    options: [
        '1) Enduring harm from beings without anger (*apakārāmarṣaṇa*), 2) Voluntarily enduring physical/ascetic hardship for the Dharma (*duḥkhādhivāsanā*), and 3) Fearless cognitive receptivity to profound emptiness and non-arising (*dharmanidhyāna / anutpattika-dharma-kṣānti*).',
        '1) Sleeping late, 2) Ignoring politics, 3) Never debating.',
        '1) Fasting 40 days, 2) Standing on one leg, 3) Sitting in fire.',
        '1) Memorizing Sanskrit, 2) Translating Chinese, 3) Carving woodblocks.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Mahāyāna elevates *kṣānti* far beyond passive tolerance: interpersonal non-retaliation (1), heroic endurance of cold/heat/fatigue on the path (2), and intellectual/spiritual fearlessness before radical emptiness (*dharma-kṣānti*) (3).',
    teachingTakeaway:
      'Remember this three-tier escalation of *kṣānti*: forgiving people → enduring hardship → bearing *emptiness* without panic.',
    distractorAnalysis: {
      1: {
        trapName: 'Passive Laziness Caricature',
        whyTempting: 'Reduces patience to passivity.',
        refutation: 'Mahāyāna *kṣānti* requires active courage and clarity.',
      },
      2: {
        trapName: 'Self-Mortification Intrusion',
        whyTempting: 'Classical Indian *tapas*.',
        refutation: 'Buddhism rejected extreme self-mortification at Sārnāth.',
      },
      3: {
        trapName: 'Scribal-Craft Swap',
        whyTempting: 'Connects to book-cult.',
        refutation: 'Those are transmission skills, not the three aspects of *kṣānti*.',
      },
    },
  },
  {
    id: 'ppm-q-163',
    number: 163,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Ajātaśatrukaukṛtyavinodana Sūtra (Dispelling Ajātaśatru’s Remorse)',
    sourceAnchor: 'Ajātaśatrukaukṛtyavinodana Sūtra (Lokakṣema T626)',
    stem: 'How does the early Mahāyāna *Ajātaśatrukaukṛtyavinodana Sūtra* ("Dispelling the Remorse of King Ajātaśatru," translated by Lokakṣema) transform early Buddhist karma doctrine regarding parricide?',
    options: [
        'It instructs Ajātaśatru to commit suicide immediately to clear his karma.',
        'It declares Ajātaśatru completely innocent because his father was a phantom.',
        'It claims Lokakṣema invented Ajātaśatru as a fictional character.',
        'While acknowledging conventional karmic gravity (preventing cheap impunity), Mañjuśrī shows the guilt-paralyzed patricide king that because all dharmas—including "killer," "father," and "offense"—lack intrinsic *svabhāva* and are dream-like, deep remorse (*kaukṛtya*) can be dissolved into transformative *bodhicitta* rather than hopeless despair.',
      ],
    correctIndex: 3,
    correctExplanation:
      'A landmark early Mahāyāna text: King Ajātaśatru, tormented by murdering his father Bimbisāra, is healed by Mañjuśrī—not by denying conventional wrongness, but by penetrating the *non-arising/emptiness of karma* so paralyzing guilt doesn’t block him from generating *bodhicitta* and future Buddhahood.',
    teachingTakeaway:
      'Compare Ajātaśatru’s healing here directly with Upāli’s guilty monks in *Vimalakīrti Ch. 3*: emptiness heals *paralyzing essentialist guilt* without erasing moral accountability!',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Erasure Distortion',
        whyTempting: 'Emptiness of offense sounds like "nothing happened."',
        refutation: 'Ajātaśatru still experiences minor karmic ripening conventionally, yet escapes perpetual despair and attains liberation.',
      },
      0: {
        trapName: 'Punitive Self-Harm Error',
        whyTempting: 'None.',
        refutation: 'Explicitly *dispels* self-destructive torment.',
      },
      2: {
        trapName: 'Historical Character Denial',
        whyTempting: 'None.',
        refutation: 'Ajātaśatru is a major historical king in the Pāli Dīgha Nikāya (*Sāmaññaphala Sutta*) too.',
      },
    },
  },
  {
    id: 'ppm-q-164',
    number: 164,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Five Practices of the Dharma Teacher in Lotus Ch. 10',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 10 (Dharmabhāṇaka)',
    stem: 'In Chapter 10 of the Lotus Sūtra, what "five practices" (*pañca-vidhā*) are repeatedly celebrated as the devotional-scholarly pillars of honoring the scripture?',
    options: [
        'Renouncing language, burning manuscripts, sleeping outdoors, begging silently, and avoiding towns',
        'Receiving and upholding (*dhāraṇa*), reading (*vācana*), reciting (*svādhyāya*), expounding (*deśanā*), and copying (*lekhana*) the sūtra',
        'Swimming, debating, farming, trading, and sailing',
        'Fasting, begging, dancing, painting, and building fortresses',
      ],
    correctIndex: 1,
    correctExplanation:
      'Lotus Ch. 10 (alongside Aṣṭasāhasrikā) institutionalizes the "five Dharma-preacher practices"—upholding, reading, reciting, teaching, and copying—making manuscript reproduction and oral preaching twin engines of the Cult of the Book.',
    teachingTakeaway:
      'Notice how *copying* (*lekhana*) sits right beside *reading, reciting, and explaining*: oral and manuscript cultures reinforced one another.',
    distractorAnalysis: {
      3: {
        trapName: 'Arbitrary Activity Mix',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Secular Trades Swap',
        whyTempting: 'None.',
        refutation: 'Unrelated to Ch. 10.',
      },
      0: {
        trapName: 'Anti-Textual Inversion',
        whyTempting: 'Echoes Chan clichés.',
        refutation: 'Lotus Ch. 10 passionately champions *copying and teaching the physical sūtra*.',
      },
    },
  },
  {
    id: 'ppm-q-165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'The "Three Jewels/Rules" of a Lotus Preacher (Ch. 10)',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 10',
    stem: 'In Chapter 10 of the Lotus Sūtra, how does Śākyamuni symbolically define the Tathāgata’s "room," "robe," and "seat" that every courageous Dharma preacher must adopt?',
    options: [
      'Room = stone monastery cell; Robe = crimson silk; Seat = ivory throne.',
      'Room = great compassion toward all beings; Robe = gentleness and forbearance (*kṣānti*); Seat = insight into the emptiness of all dharmas (*sarvadharma-śūnyatā*).',
      'Room = Tuṣita heaven; Robe = invisibility cloak; Seat = lotus pond.',
      'Room = silent forest; Robe = tree bark; Seat = flat rock.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The triad *mahākaruṇā* (room), *sauratya-kṣānti* (robe), and *sarvadharma-śūnyatā* (seat) interiorizes sacred architecture into ethical-philosophical disposition—grounding Lotus *upāya* squarely on Prajñāpāramitā emptiness.',
    teachingTakeaway:
      'Crucial refutation of "Lotus isn’t about emptiness": the preacher’s *very seat* in Ch. 10 is literally *sarvadharma-śūnyatā*!',
    distractorAnalysis: {
      0: {
        trapName: 'Material Luxury Literalism',
        whyTempting: 'Sounds royal.',
        refutation: 'Explicitly allegorical in Ch. 10.',
      },
      2: {
        trapName: 'Mythic Prop Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Ascetic Furniture Literalism',
        whyTempting: 'Matches real forest practice.',
        refutation: 'Misses the symbolic Ch. 10 triad (*compassion, forbearance, emptiness*).',
      },
    },
  },
  {
    id: 'ppm-q-166',
    number: 166,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why Prabhūtaratna Appears Specifically as a Stūpa',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 11',
    stem: 'How does Chapter 11 of the Lotus Sūtra creatively synthesize the traditional stūpa cult with the newer Mahāyāna cult of the book?',
    options: [
        'It commands readers to tear down all stūpas and use their bricks for libraries.',
        'It declares Prabhūtaratna was an emperor rather than a Buddha.',
        'It replaces Śākyamuni’s speech with silent circumambulation of dirt mounds.',
        'Prabhūtaratna’s vast jeweled stūpa emerges *solely wherever the Lotus Sūtra is preached*, housing a living, speaking past Buddha rather than dead ashes—subordinating relic architecture to living Dharma-transmission.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Instead of rejecting stūpas outright (as some Aṣṭasāhasrikā rhetoric almost does), Lotus Ch. 11 *re-enchants* the stūpa as a cosmic reliquary of the *living spoken Lotus Sūtra*, with Prabhūtaratna literally praising the Dharma from inside the stūpa.',
    teachingTakeaway:
      'Aṣṭasāhasrikā sets book *against* relic-stūpa; Lotus Ch. 11 *fuses* stūpa and sūtra by turning the stūpa into a witness of the living text!',
    distractorAnalysis: {
      0: {
        trapName: 'Iconoclastic Demolition Myth',
        whyTempting: 'Overstates rivalry with stūpa cults.',
        refutation: 'Lotus Ch. 10–11 explicitly praise honoring stūpas *alongside* manuscripts.',
      },
      2: {
        trapName: 'Speechless Ritual Reduction',
        whyTempting: 'Circumambulation is standard.',
        refutation: 'The stūpa opens specifically so Śākyamuni can *preach the sūtra* beside Prabhūtaratna.',
      },
      1: {
        trapName: 'Euhemerist Distortion',
        whyTempting: 'None.',
        refutation: 'Prabhūtaratna ("Many Treasures") is explicitly a past Tathāgata.',
      },
    },
  },
  {
    id: 'ppm-q-167',
    number: 167,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Tiantai vs. Faxiang Reading of Lotus Ch. 3’s Carts',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 3; Kuiji vs. Zhiyi hermeneutical background',
    stem: 'Which textual feature in Chapter 3 of the Lotus Sūtra explains why some interpreters identify the Great White Ox Cart *with* the third initially promised ox-cart (Triyāna-affirming) while others treat it as a transcendent *fourth* vehicle (Ekayāna-universalizing)?',
    options: [
        'In the Burning House parable, the father initially promises three carts (goat, deer, ox)—yet afterward gives *every* child an incomparable *Great White Ox Cart* (mahāyāna/ekayāna) far grander than the initial three, leaving ambiguous whether the initial "ox-cart" was a provisional bait or identical with the final gift.',
        'Sanskrit manuscripts list four carts initially while Tibetan lists two.',
        'The children refuse all four carts and ask for boats instead.',
        'Chapter 3 never mentions oxen at all—only elephants.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Because the third initial toy was also an "ox-cart" (*go-ratha*), Faxiang Yogācārins (Kuiji) argued the Bodhisattva ox-cart was always real (Triyāna), whereas Tiantai Zhiyi argued *all three* initial carts inside the promise were provisional lures surpassed by the *Fourth/One* Great White Ox Cart outside the gate.',
    teachingTakeaway:
      'That single ambiguity—whether "ox-cart #3" equals "Great White Ox Cart"—captures the entire philosophical divide between Yogācāra Triyāna and Lotus/Tiantai Ekayāna!',
    distractorAnalysis: {
      1: {
        trapName: 'Manuscript Distortion',
        whyTempting: 'Sounds like text-criticism.',
        refutation: 'Both Sanskrit and Tibetan preserve the three promised carts (*aja, mṛga, go*) vs. the supreme *mahā-yāna* / white-ox cart.',
      },
      2: {
        trapName: 'Prop Substitution',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Animal Error',
        whyTempting: 'Elephants appear in Samantabhadra’s Ch. 28!',
        refutation: 'Ch. 3 uses goat, deer, and ox (*go*), while Ch. 28 depicts Samantabhadra riding a six-tusked white elephant.',
      },
    },
  },
  {
    id: 'ppm-q-168',
    number: 168,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'Who Sent the Goddess to Test Śāriputra?',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 7 (Devī)',
    stem: 'In Chapter 7 of the Vimalakīrtinirdeśa, what triggers the miraculous flower-shower episode that prompts Śāriputra’s debate with the Goddess?',
    options: [
        'Vimalakīrti orders Śāriputra to sweep flower petals off the roof.',
        'A monsoon storm floods Vimalakīrti’s courtyard.',
        'Heavenly flowers shower down on the assembly: they fall right off the robes of the great Bodhisattvas (who have no attachment or conceptual discrimination) yet stick stubbornly to the robes of Śrāvakas like Śāriputra, who tries nervously to brush them off.',
        'The Goddess steals Śāriputra’s begging bowl.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 7, Śāriputra tries to shake off fragrant flowers because Vinaya forbids monks wearing flower garlands—only for the Goddess to tease him that the flowers stick purely because of his conceptual *vikalpa* (fear of violating marks), whereas Bodhisattvas have cut off discrimination so flowers cannot cling!',
    teachingTakeaway:
      'The clinging flowers are a visual pun on *attachment*: what sticks to the robe is Śāriputra’s own anxious literalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Weather Literalism',
        whyTempting: 'None.',
        refutation: 'Explicitly miraculous celestial flowers rained out of Dharma-joy.',
      },
      3: {
        trapName: 'Theft Fabrication',
        whyTempting: 'None.',
        refutation: 'Purely invented.',
      },
      0: {
        trapName: 'Chore Distortion',
        whyTempting: 'None.',
        refutation: 'Śāriputra shakes his own robe nervously.',
      },
    },
  },
  {
    id: 'ppm-q-169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Critique of Mahākāśyapa’s Alms Policy',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
    stem: 'Why does Vimalakīrti criticize Mahākāśyapa in Chapter 3 for deliberately begging alms exclusively in poor neighborhoods out of pity?',
    options: [
      'Because begging in Vaiśālī was prohibited on Tuesdays.',
      'Because Vimalakīrti only wanted monks to eat gourmet banquet food.',
      'Because Mahākāśyapa demanded gold coins instead of rice.',
      'Because partiality—even "noble" pity favoring the poor while shunning the rich—remains rooted in dualistic discrimination (*viṣamabhāva*); a true Dharma-beggar approaches all beings with equal impartiality (*samatā*), giving both rich and poor the chance to practice generosity.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mahākāśyapa traditionally targeted impoverished families so the poor could earn rare merit. Vimalakīrti brilliantly flips this: true *samatā* (equanimity) sees no gap between rich and poor, clean and unclean, and enters every home alike without selective bias—just as food itself is empty of inherent purity/impurity.',
    teachingTakeaway:
      'Notice how Vimalakīrti catches even *virtuous-looking partiality*: compassion rooted in Prajñāpāramitā transcends selective bias in either direction.',
    distractorAnalysis: {
      1: {
        trapName: 'Elitist Snobbery Error',
        whyTempting: 'Criticizing "begging only from the poor" sounds snobbish at first glance.',
        refutation: 'Vimalakīrti argues for *universal equality* (*samatā*) toward *both* rich and poor, never favoring luxury.',
      },
      2: {
        trapName: 'Vinaya Breach Fabrication',
        whyTempting: 'None.',
        refutation: 'Mahākāśyapa is famous for severe asceticism.',
      },
      0: {
        trapName: 'Arbitrary Calendar Rule',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-170',
    number: 170,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'Non-Duality of Bondage and Liberation (Ch. 8/9)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 8/9',
    stem: 'In the Gate of Non-Duality (Ch. 8/9), how does one of the Bodhisattvas dissolve the apparent opposition between "bondage (*bandhana*) and liberation (*mokṣa*)"?',
    options: [
      'By declaring that prison walls do not physically exist.',
      'By arguing that because *saṃsāra* lacks intrinsic nature, there was never an intrinsically bound self to begin with—and realizing that nothing is inherently bound IS liberation itself.',
      'By equating liberation with eternal slavery to Māra.',
      'By claiming only celestial gods experience bondage while humans are already free.',
    ],
    correctIndex: 1,
    correctExplanation:
      'As Bodhisattva Ratnākara/Suvarṇacūḍa and peers argue in Ch. 8/9, bondage (*bandha*) is conceptual fabrication (*vikalpa*); when neither bondage nor an enduring self is apprehended, seeking "liberation" as a second opposite thing falls away—because non-apprehension of bondage *is* liberation.',
    teachingTakeaway:
      'Watch how directly this echoes Nāgārjuna MMK 16: if you seek a real thing called "freedom" opposite a real thing called "bondage," you stay conceptually bound!',
    distractorAnalysis: {
      0: {
        trapName: 'Naive External-World Denial',
        whyTempting: 'Simple physical confusion.',
        refutation: 'Bondage refers to cognitive-karmic clinging, not brick walls.',
      },
      2: {
        trapName: 'Māra-Submission Fallacy',
        whyTempting: 'None.',
        refutation: 'Completely contradicts Buddhist soteriology.',
      },
      3: {
        trapName: 'Species Inversion Error',
        whyTempting: 'None.',
        refutation: 'Unrelated to Buddhist cosmology.',
      },
    },
  },
  {
    id: 'ppm-q-171',
    number: 171,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Why Vimalakīrti’s Room Is Empty of Attendants Yet Full of Dharma',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 5',
    stem: 'When Mañjuśrī asks why Vimalakīrti’s sickroom has no attendants, servants, or furnishings (*śūnyaṃ geham*), how does Vimalakīrti’s reply link physical minimalism to Buddhological ontology?',
    options: [
        '"Because invisible ghosts ate the furniture."',
        '"Because I fired all my servants for breaking Vinaya."',
        '"All Buddha-fields are likewise empty (*śūnya*)"—converting an observation about bare domestic space into a contemplation of how a Bodhisattva’s mind and pure Buddha-lands are empty of possessive clinging and *svabhāva*.',
        '"Because householders must never own any property in Vaiśālī."',
      ],
    correctIndex: 2,
    correctExplanation:
      'Mañjuśrī asks "Why is your house empty?" (*śūnya*) and Vimalakīrti replies "All Buddha-fields are empty!"—turning domestic emptiness into metaphysical *śūnyatā*, prompting a dazzling exchange ("With what is it empty? Empty with emptiness!").',
    teachingTakeaway:
      'Notice the Sanskrit pun on *śūnya* ("empty room" ↔ "metaphysically empty"): Vimalakīrti turns every everyday remark into an instant Dharma pivot.',
    distractorAnalysis: {
      1: {
        trapName: 'Domestic HR Fiction',
        whyTempting: 'None.',
        refutation: 'Earlier Ch. 2 notes he possesses vast household resources; Ch. 5 intentionally empties the room for the miraculous teaching.',
      },
      0: {
        trapName: 'Preta Myth',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Civic Law Error',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti is famously wealthy in Ch. 2.',
      },
    },
  },
  {
    id: 'ppm-q-172',
    number: 172,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'First Three Guides in Sudhana’s Pilgrimage',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (Mañjuśrī → Meghaśrī → Sāgaramegha)',
    stem: 'Who sends the young pilgrim Sudhana out on his quest across South India to meet fifty-three *kalyāṇamitras*?',
    options: [
        'Mañjuśrī',
        'Amitābha',
        'Kāśyapa',
        'Śāriputra',
      ],
    correctIndex: 0,
    correctExplanation:
      'Mañjuśrī encounters Sudhana in Dhanyākara, discerns his pure past roots, inspires his awakening resolve, and directs him southward to his first teacher, Monk Meghaśrī on Mount Sugrīva—initiating the 53-teacher journey.',
    teachingTakeaway:
      'Remember the Gaṇḍavyūha frame: **Mañjuśrī** starts the journey → **53 teachers** → **Maitreya** (Tower) → **Mañjuśrī** again → **Samantabhadra**!',
    distractorAnalysis: {
      3: {
        trapName: 'Śrāvaka Foil Swap',
        whyTempting: 'Śāriputra appears in Jetavana at the start of Gaṇḍavyūha.',
        refutation: 'Śāriputra famously fails to see Jetavana’s cosmic splendor and leaves with sixty monks following Mañjuśrī (wait—he actually sees *something* when Buddha blesses him, yet Mañjuśrī leads the southern mission!).',
      },
      2: {
        trapName: 'Kāśyapa Swap',
        whyTempting: 'Major disciple.',
        refutation: 'Not Sudhana’s initiator.',
      },
      1: {
        trapName: 'Pure Land Buddha Swap',
        whyTempting: 'Famous Buddha.',
        refutation: 'Amitābha appears in the closing *Bhadracarī* aspiration, not as Sudhana’s initial guide in Dhanyākara.',
      },
    },
  },
  {
    id: 'ppm-q-173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Mañjuśrī’s Reappearance Before Samantabhadra',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (End of Pilgrimage)',
    stem: 'After Sudhana leaves Maitreya’s Vairocana Tower, why does the Gaṇḍavyūha have him visit Mañjuśrī a *second* time before finally meeting Samantabhadra?',
    options: [
        'To illustrate that ultimate insight (*prajñā*, Mañjuśrī) is not an early stepping-stone left behind—wisdom remains the indispensable eye guiding visionary realization (Maitreya) into infinite compassionate action (Samantabhadra).',
        'Because Maitreya only teaches cosmic imagination and knows nothing of wisdom.',
        'Because Sudhana lost his map back to Vaiśālī.',
        'Because Samantabhadra refused to meet anyone without a signed letter from Mañjuśrī.',
      ],
    correctIndex: 0,
    correctExplanation:
      'In a famous subtle scene, Mañjuśrī stretches his hand over 110 yojanas from afar to touch Sudhana’s crown—reminding him that wisdom (*prajñā*) and faith must stay united before entering Samantabhadra’s ocean of activity.',
    teachingTakeaway:
      'No linear discard-ladder here: **Mañjuśrī (start) → world → Maitreya → Mañjuśrī (return) → Samantabhadra**.',
    distractorAnalysis: {
      1: {
        trapName: 'Maitreya Disparagement Error',
        whyTempting: 'Splits wisdom and vision artificially.',
        refutation: 'Maitreya himself reveres Mañjuśrī as his mother/teacher and sends Sudhana back to him intentionally!',
      },
      2: {
        trapName: 'Geographic Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Bureaucratic Gatekeeping',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-174',
    number: 174,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Bhadracarīpraṇidhāna (Samantabhadra’s Ten Vows) Structure',
    sourceAnchor: 'Gaṇḍavyūha Sūtra / Bhadracarīpraṇidhāna',
    stem: 'What sequence of devotional-ethical acts constitutes Samantabhadra’s Ten Great Vows at the climax of the Gaṇḍavyūha (widely chanted across East Asian and Tibetan Buddhism as the *Seven-Limb Puja* precursor)?',
    options: [
        'Renouncing speech, fasting, wearing animal skins, avoiding cities, refusing medicine, memorizing Vedas, building forts, hoarding gold, silencing women, and condemning Śrāvakas.',
        'Only repeating one mantra silently inside a dark cave for twelve years.',
        'Paying homage to all Buddhas, praising Tathāgatas, making vast offerings, confessing karmic obstacles, rejoicing in merit, requesting Dharma-teaching, imploring Buddhas to remain in the world, always studying Buddha’s way, constantly harmonizing with sentient beings, and universally dedicating all merit.',
        'Rejecting all Buddhas and Bodhisattvas as mental projections.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Samantabhadra’s ten vows (*Vandana, Pūjana, Deśanā, Anumodanā, Adhyeṣaṇā, Yācanā*, etc., ending in *pariṇāmanā*) translate infinite *dharmadhātu* interpenetration into a concrete liturgical and ethical matrix ("as long as space endures, as long as beings remain").',
    teachingTakeaway:
      'Those first seven vows of Samantabhadra became the liturgical backbone of the **Seven-Limb Practice** (*Saptāṅgapūjā*) across Tibetan and East Asian Mahāyāna!',
    distractorAnalysis: {
      0: {
        trapName: 'Non-Buddhist/Anti-Social Mix',
        whyTempting: 'None.',
        refutation: 'Directly contradicts Samantabhadra’s universal compassion.',
      },
      1: {
        trapName: 'Solitary Quietism Error',
        whyTempting: 'Assumes highest samādhi means solitude.',
        refutation: 'Vows #9 and #10 explicitly commit the Bodhisattva to *constantly serving and harmonizing with all sentient beings*.',
      },
      3: {
        trapName: 'Iconoclastic Rejection',
        whyTempting: 'Confuses late Chan rhetoric with Avataṃsaka.',
        refutation: 'Samantabhadra begins with homage, praise, and limitless offerings to all Buddhas!',
      },
    },
  },
  {
    id: 'ppm-q-175',
    number: 175,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Avataṃsaka’s "Cittamātra" vs. Yogācāra’s "Vijñaptimātra"',
    sourceAnchor: 'Daśabhūmika (6th Bhūmi) vs. Vasubandhu’s Viṃśatikā',
    stem: 'Why must historians of Buddhist philosophy avoid equating the *Daśabhūmika Sūtra’s* 6th-bhūmi *cittamātra* statement seamlessly with Vasubandhu’s mature *Yogācāra* system without noting developmental differences?',
    options: [
        'Because the Daśabhūmika rejects Yogācāra’s entire doctrine of awakening.',
        'Because the Daśabhūmika invokes *cittamātra* concisely to explain how the twelve links of dependent origination operate without an external Creator or Ātman—before later Yogācāra treatises added the technical apparatus of *ālayavijñāna*, *manas*, and *trisvabhāva*.',
        'Because Vasubandhu explicitly refused to cite the Daśabhūmika.',
        'Because the Daśabhūmika was written after Dignāga and Dharmakīrti.',
      ],
    correctIndex: 1,
    correctExplanation:
      'In the *Daśabhūmika* itself, *cittamātram idaṃ traidhātukam* functions as a non-substantialist account of the 12 *nidānas* ("all links arise in dependence on mind rather than Īśvara or Ātman"). Later Yogācāra synthesized it with *ālayavijñāna* and *trisvabhāva*, whereas Madhyamaka (Candrakīrti) read it strictly as non-theistic dependent origination.',
    teachingTakeaway:
      'Think of Daśabhūmika 6th Bhūmi as an *ambiguous pre-sectarian spring*: both Yogācāra (idealism) and Madhyamaka/Huayan (relationalism) drank from it differently.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronistic Hostility',
        whyTempting: 'Assumes sūtra attacked later school.',
        refutation: 'Daśabhūmika predates systematic Yogācāra *śāstras* rather than polemicizing against them.',
      },
      2: {
        trapName: 'Citation Inversion',
        whyTempting: 'None.',
        refutation: 'Vasubandhu famously wrote a commentary on the Daśabhūmika (*Daśabhūmivyākhyāna*) and quoted its *cittamātra* line in *Viṃśatikā*!',
      },
      3: {
        trapName: 'Impossible Chronology',
        whyTempting: 'None.',
        refutation: 'Dignāga and Dharmakīrti lived centuries after the Daśabhūmika (translated into Chinese already by Dharmarakṣa in 297 CE).',
      },
    },
  },
  {
    id: 'ppm-q-176',
    number: 176,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Early Pure Land Contrast: Abhirati vs. Sukhāvatī Conditions',
    sourceAnchor: 'Akṣobhyavyūha vs. Larger Sukhāvatīvyūha',
    stem: 'Which detail accurately distinguishes Akṣobhya’s eastern Pure Land (*Abhirati*) from Amitābha’s western Pure Land (*Sukhāvatī*) in early Mahāyāna texts?',
    options: [
        'Both realms forbid the Dharma from being taught.',
        'Abhirati is a realm of eternal suffering while Sukhāvatī is for animals.',
        'Sukhāvatī is located in southern Sri Lanka while Abhirati is in China.',
        'Abhirati still features women, family life, and accessible monastic renunciation (with effortless childbirth and pristine beauty) alongside rigorous self-effort emulation of Akṣobhya, whereas Sukhāvatī lacks women/biological birth altogether (beings sprout miraculously inside lotuses) and emphasizes Amitābha’s saving vows.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Surprisingly to modern readers, *Akṣobhyavyūha* portrays Abhirati as an idealized, deeply ethical cosmos where both women and men dwell gracefully and even childbirth happens painlessly—whereas *Sukhāvatīvyūha* eliminates biological reproduction altogether via lotus-birth (*aupapāduka*) in male/non-gendered radiant bodies.',
    teachingTakeaway:
      'Don’t flatten all "Pure Lands" into one template: Abhirati kept idealized household/monastic society, while Sukhāvatī eliminated biological birth completely via lotus-rebirth.',
    distractorAnalysis: {
      1: {
        trapName: 'Pure Polarity Nonsense',
        whyTempting: 'None.',
        refutation: 'Both are blissful pure Buddha-fields.',
      },
      2: {
        trapName: 'Earthly Geography Literalism',
        whyTempting: 'None.',
        refutation: 'Both are distant cosmic world-systems (East vs. West).',
      },
      0: {
        trapName: 'Absurd Prohibition',
        whyTempting: 'None.',
        refutation: 'Both exist solely so beings hear Dharma without obstruction.',
      },
    },
  },
  {
    id: 'ppm-q-177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Lotus-Birth (Aupapāduka) in Sukhāvatī',
    sourceAnchor: 'Larger & Smaller Sukhāvatīvyūha Sūtras',
    stem: 'Why does the Larger Sukhāvatīvyūha portray beings entering Amitābha’s Pure Land through miraculous lotus-birth (*aupapāduka*) rather than womb-birth?',
    options: [
      'Because beings born in Sukhāvatī become literal botanical plants with roots.',
      'Because lotus flowers are the only edible plants in the western universe.',
      'To symbolize pure, non-lustful, non-defiled spiritual transformation into an optimal Dharma environment free from physical birth-trauma and sensual craving.',
      'To punish travelers who dislike water.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In Buddhist cosmology, *aupapāduka* (spontaneous/apparitional birth, here inside jeweled lotuses) bypasses womb-birth associated with *kāma-dhātu* desire and physical suffering—marking entry into a non-retrogressing environment where beings unfold as radiant Bodhisattvas.',
    teachingTakeaway:
      'Even Sukhāvatī’s iconography encodes Dharma: *lotus-birth* = spontaneous purity beyond craving-driven womb-rebirth.',
    distractorAnalysis: {
      1: {
        trapName: 'Botanical Food Literalism',
        whyTempting: 'None.',
        refutation: 'Beings in Sukhāvatī are sustained by Dharma-joy (*dharmaprīti*), not physical digestion.',
      },
      0: {
        trapName: 'Plant-Metamorphosis Error',
        whyTempting: 'None.',
        refutation: 'The lotus opens to reveal a radiant human/bodhisattva form.',
      },
      3: {
        trapName: 'Absurd Punitive Myth',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-178',
    number: 178,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Why Dharmakāya Is Shared by All Buddhas',
    sourceAnchor: 'Aṣṭasāhasrikā; Suvarṇaprabhāsottama Ch. 3; Avataṃsaka',
    stem: 'According to Mahāyāna Trikāya doctrine, how can Śākyamuni, Amitābha, Akṣobhya, and Vairocana remain distinct Buddhas with different Buddha-fields yet be completely unified at the level of *Dharmakāya*?',
    options: [
      'At the level of Dharmakāya (unconditioned emptiness/*tathatā*), there are no intrinsic *svabhāva*-partitions dividing Buddhas, whereas at the level of Saṃbhogakāya and Nirmāṇakāya, distinct past vows (*praṇidhāna*) manifest distinct Buddha-fields and forms tailored to beings.',
      'They merge physically into one giant multi-headed body every full moon.',
      'Only Vairocana possesses Dharmakāya while Amitābha possesses only Nirmāṇakāya.',
      'Because all Buddhas are secretly disguises worn by Indra.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because *Dharmakāya* is *tathatā* (reality-nature devoid of own-being), it has no numerical boundary separating Buddha A from Buddha B; yet their specific past *praṇidhānas* (Dharmākara’s 48 vows vs. Akṣobhya’s vow) condition distinct *Saṃbhogakāya* pure lands and *Nirmāṇakāya* activities.',
    teachingTakeaway:
      'Think of it as **unity of reality-ground (Dharmakāya)** paired with **plurality of vow-ripened expression (Rūpakāya)**.',
    distractorAnalysis: {
      1: {
        trapName: 'Puranic Composite Body Error',
        whyTempting: 'Hindu mythology features multi-headed composite forms.',
        refutation: 'Non-duality of Dharmakāya is non-spatial emptiness, not physical fusion.',
      },
      2: {
        trapName: 'Unequal Buddhahood Error',
        whyTempting: 'Each sūtra praises its own presiding Buddha.',
        refutation: 'Every fully awakened Buddha equally realizes Dharmakāya, Saṃbhogakāya, and Nirmāṇakāya.',
      },
      3: {
        trapName: 'Deva-Subordination Error',
        whyTempting: 'None.',
        refutation: 'Indra is a mortal deva who bows to Buddhas.',
      },
    },
  },
  {
    id: 'ppm-q-179',
    number: 179,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Is Amitābha Saṃbhogakāya or Nirmāṇakāya?',
    sourceAnchor: 'Trikāya & Pure Land Scholastic Debates',
    stem: 'Why did Indian and East Asian buddhologists debate whether Amitābha in Sukhāvatī belongs strictly to *Saṃbhogakāya* ("Enjoyment Body") rather than *Nirmāṇakāya* ("Emanation Body")?',
    options: [
        'Because early sūtras called Amitābha a Pratyekabuddha.',
        'Because Amitābha refused to speak Sanskrit in Sukhāvatī.',
        'Because Sukhāvatī contains zero Bodhisattvas.',
        'Because on one hand, Amitābha presides over a pure Buddha-field ripened from Dharmākara’s merit-vows and teaches advanced Bodhisattvas (classic Saṃbhogakāya markers); on the other hand, the Larger Sukhāvatīvyūha says Amitābha *eventually passes into parinirvāṇa* succeeded by Avalokiteśvara—a mortal/temporary trait normally associated with Nirmāṇakāya!',
      ],
    correctIndex: 3,
    correctExplanation:
      'A classic scholarly detail: in the Larger Sukhāvatīvyūha (and Karuṇāpuṇḍarīka), even Amitāyus’s "immeasurable" lifespan eventually ends and Avalokiteśvara succeeds him! That tension forced later exegetes (like Tanluan and Shandao) to argue passionately that Sukhāvatī is a *Saṃbhogakāya* realm rather than an ordinary *Nirmāṇakāya* land.',
    teachingTakeaway:
      'Knowing that Avalokiteśvara succeeds Amitābha after Amitābha’s eventual parinirvāṇa in early Pure Land literature proves how dynamic and non-eternalist early Indian Pure Land really was!',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      0: {
        trapName: 'Status Downgrade Error',
        whyTempting: 'None.',
        refutation: 'Amitābha is unambiguously a *samyaksaṃbuddha*.',
      },
      2: {
        trapName: 'Population Error',
        whyTempting: 'None.',
        refutation: 'Sukhāvatī teems with countless Bodhisattvas like Avalokiteśvara and Mahāsthāmaprāpta.',
      },
    },
  },
  {
    id: 'ppm-q-180',
    number: 180,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Why "Hīnayāna" Is Avoided in Modern Scholarship',
    sourceAnchor: 'Contemporary Buddhist Historiography',
    stem: 'Why do contemporary scholars of Buddhism consistently avoid using "Hīnayāna" as a descriptive historical label for non-Mahāyāna Nikāya schools or modern Theravāda?',
    options: [
        'Because the word never existed in Sanskrit or Chinese.',
        'Because *Hīnayāna* ("inferior/deficient vehicle") was a derogatory polemical epithet coined by Mahāyāna writers—never a neutral self-designation of any Indian Nikāya or of Theravāda.',
        'Because the Buddha invented the term *Hīnayāna* exclusively for his own teachings.',
        'Because *Hīnayāna* literally means "Great Vehicle" in Pāli.',
      ],
    correctIndex: 1,
    correctExplanation:
      'No Buddhist community ever called itself "Hīnayāna." The term arose in Mahāyāna sūtras to disparage clinging to personal arhatship; accurate scholarship uses *Śrāvakayāna* (doctrinal path) or *Nikāya Buddhism* (institutional orders) and *Theravāda* (the living Sri Lankan/SE Asian tradition).',
    teachingTakeaway:
      'Precision in naming prevents polemical bias from masquerading as neutral history.',
    distractorAnalysis: {
      0: {
        trapName: 'Lexical Denial Error',
        whyTempting: 'None.',
        refutation: '*Hīnayāna* (*xiaosheng* 小乘) is thoroughly attested in Mahāyāna Sanskrit and Chinese texts.',
      },
      2: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'None.',
        refutation: 'Never appears in early Nikāyas/Āgamas.',
      },
      3: {
        trapName: 'Etymological Reversal',
        whyTempting: 'None.',
        refutation: '*Hīna* means low/deficient/small; *mahā* means great.',
      },
    },
  },
  {
    id: 'ppm-q-181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Why Aṣṭasāhasrikā Calls Emptiness "Deep" (Gambhīra)',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1, 7, 15',
    stem: 'When the Aṣṭasāhasrikā Prajñāpāramitā describes Prajñāpāramitā as *gambhīra* ("profound, hard to fathom"), what specific cognitive trap does "profundity" challenge?',
    options: [
      'The fact that Prajñāpāramitā texts were hidden at the bottom of the Indian Ocean.',
      'The tendency of conceptual thought (*vikalpa*) to seek some solid thing—either an entity to grasp or a void to fear—whereas non-apprehension leaves conceptual thought nothing static to hold onto.',
      'The difficulty of reading faded handwriting on birch bark.',
      'The requirement to solve advanced calculus equations before meditating.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Aṣṭasāhasrikā, *gambhīra* names cognitive ungraspability: ordinary minds demand a subject ("me") grasping a solid object ("truth/nirvāṇa"). Prajñāpāramitā removes *both* poles, leaving conceptual intellect dizzy until non-abiding insight stabilizes.',
    teachingTakeaway:
      'Remember why Subhūti calls it "deep": not because it is obscure trivia, but because it pulls away every habitual conceptual handrail.',
    distractorAnalysis: {
      0: {
        trapName: 'Nāga Legend Literalism',
        whyTempting: 'Nāgas are linked with oceans/rivers.',
        refutation: '*Gambhīra* describes philosophical depth throughout Ch. 1.',
      },
      2: {
        trapName: 'Paleographic Joke',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Anachronistic Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-182',
    number: 182,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Vajracchedikā §17: No Dharma Exists by Which the Buddha Awakened',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §§7, 17, 22',
    stem: 'In Vajracchedikā §22, why does Śākyamuni shockingly affirm Subhūti’s statement that "not even the slightest dharma (*aṇur api dharmaḥ*) was attained by the Tathāgata when awakening to *anuttarā samyaksaṃbodhi*"?',
    options: [
      'Because Śākyamuni meant he never achieved enlightenment at all.',
      'Because the Buddha was strictly practicing agnostic skepticism.',
      'Because Dīpaṃkara Buddha refused to bless him.',
      'Because "unattainable/inapprehensible" *IS* the nature of supreme awakening: if there were an intrinsic entity called "enlightenment" acquired like an external jewel, it would be conditioned, dualistic, and subject to loss.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In §§7, 17, and 22, the Buddha confirms that under Dīpaṃkara he did not obtain any fixed *dharma* as a substantial prize—for *tathatā* ("suchness of all dharmas") is already non-dual and unproduced; calling *that* "supreme awakening" avoids turning enlightenment into an ego-acquisition.',
    teachingTakeaway:
      'This exact line in §22 ("not even a particle of dharma attained under Dīpaṃkara") directly parallels the Heart Sūtra’s *aprāptitvāt* ("because nothing is attained").',
    distractorAnalysis: {
      0: {
        trapName: 'Nihilistic Awakening Denial',
        whyTempting: 'Literal reading of "not even a dharma attained."',
        refutation: 'The text confirms the Buddha *is* awakened (*abhisaṃbuddha*)—precisely through non-attainment of *svabhāva*-objects!',
      },
      2: {
        trapName: 'Dīpaṃkara Prophecy Inversion',
        whyTempting: 'Dīpaṃkara is explicitly mentioned in §10 and §17.',
        refutation: 'Dīpaṃkara *did* prophesy Śākyamuni’s Buddhahood—specifically *because* Gautama apprehended no dharma!',
      },
      1: {
        trapName: 'Skeptical Projection',
        whyTempting: 'None.',
        refutation: 'Supreme awakening is affirmed as utterly decisive (*anuttarā samyaksaṃbodhi*).',
      },
    },
  },
  {
    id: 'ppm-q-183',
    number: 183,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Six-Simile vs. Nine-Simile Ending of Vajracchedikā',
    sourceAnchor: 'Vajracchedikā §32 (Kumārajīva vs. Sanskrit/Xuanzang)',
    stem: 'What well-known textual variation occurs in the famous closing stanza of the Diamond Sūtra (§32) between Kumārajīva’s Chinese version and the standard Sanskrit/Tibetan/Xuanzang versions?',
    options: [
        'Kumārajīva lists six similes (dream, illusion, bubble, shadow, dewdrop, lightning flash), whereas the extant Sanskrit and Xuanzang versions list nine similes (star, visual aberration/cataract, lamp, magical illusion, dew, bubble, dream, lightning, cloud).',
        'Kumārajīva ends with an angry curse against non-Buddhists.',
        'The Sanskrit text omits §32 altogether and ends at §14.',
        'Kumārajīva’s closing stanza praises Sarvāstivāda eternalism.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Kumārajīva’s iconic six-simile verse (*ruru dream, illusion, bubble, shadow / like dew and also like lightning*) became one of the most memorized poems in East Asia, while Sanskrit manuscripts (edited by Müller/Conze) and Xuanzang preserve a nine-simile list (*tārakā timiraṃ dīpo māyāvaśyāya budbudam / supinaṃ vidyud abhraṃ ca*).',
    teachingTakeaway:
      'Both recensions teach the identical lesson—viewing all *saṃskṛta-dharmas* as ephemeral illusion-like appearances—while illustrating genuine manuscript variation.',
    distractorAnalysis: {
      1: {
        trapName: 'Hostile Ending Fiction',
        whyTempting: 'None.',
        refutation: 'Ends with deep serenity and joyful departure (*attamanasaḥ*).',
      },
      2: {
        trapName: 'Truncated Text Error',
        whyTempting: 'None.',
        refutation: 'Sanskrit manuscripts preserve the entire 32-section structure.',
      },
      3: {
        trapName: 'Doctrinal Reversal',
        whyTempting: 'None.',
        refutation: 'Literally preaches radical impermanence and emptiness.',
      },
    },
  },
  {
    id: 'ppm-q-184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Prajñāpāramitā Compares the Bodhisattva to a Skilled Magician',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2; Pañcaviṃśatisāhasrikā',
    stem: 'When early Prajñāpāramitā texts compare a Bodhisattva liberating beings to a master magician (*māyākāra*) conjuring an illusory feast or rescuing illusory travelers from an illusory tiger, what insight does that simile convey?',
    options: [
        'That Bodhisattvas deceive people with stage tricks for money.',
        'That only professional entertainers in Rājagṛha can understand emptiness.',
        'Because both the Bodhisattva and suffering beings are empty of *svabhāva* (like figures in a magic show), compassionate activity operates effortlessly inside the phenomenal drama without getting emotionally trapped by believing the props are solid.',
        'That physical hunger and pain are completely fake so food aid is pointless.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In the magician simile (*māyākāra*), the magician creates and interacts with illusory figures while never forgetting their illusory nature—feeling neither panic nor attachment. Likewise, a Bodhisattva works tirelessly for beings while knowing *sattva* and *nirvāṇa* lack solid *svabhāva*.',
    teachingTakeaway:
      'Notice the liberating humor: the *māyākāra* doesn’t shut down the show—he works freely inside it because he isn’t fooled by his own props.',
    distractorAnalysis: {
      0: {
        trapName: 'Con-Artist Reduction',
        whyTempting: 'English "magician" implies sleight-of-hand deceit.',
        refutation: 'In Indian philosophy, *māyākāra* is a standard epistemological analogy for appearance without substance, never fraud.',
      },
      3: {
        trapName: 'Cruel Indifference Trap',
        whyTempting: 'Dismisses real pain.',
        refutation: 'The magician *helps* the illusory sufferers inside the dream because they still experience suffering until awakened!',
      },
      1: {
        trapName: 'Vocational Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-185',
    number: 185,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Ten Bhūmis: Why the 2nd Bhūmi Is Named Vimalā ("Stainless")',
    sourceAnchor: 'Daśabhūmika Sūtra, Ch. 2 (Vimalā)',
    stem: 'Having experienced direct joy and insight into emptiness at the 1st bhūmi (*Pramuditā*), why does the *Daśabhūmika Sūtra* dedicate the 2nd bhūmi (*Vimalā*, "Stainless") specifically to perfecting *śīla* (moral discipline)?',
    options: [
      'Because ethical conduct ends at the 3rd bhūmi.',
      'Because 1st-bhūmi Bodhisattvas forgot how to follow precepts.',
      'Because the 2nd bhūmi is solely about washing monastic robes.',
      'Because realizing emptiness at the 1st bhūmi does not make ethics obsolete; rather, ethical purity (*daśakuśala* conduct) deepens effortlessly as subtle tendencies toward harm are purified.',
    ],
    correctIndex: 3,
    correctExplanation:
      'The *Daśabhūmika* refutes antinomianism architecturally: immediately after *direct insight into emptiness* (1st bhūmi), the 2nd bhūmi (*Vimalā*) demands spotless cultivation of the ten wholesome actions (*daśakuśala-karmapatha*) in body, speech, and mind.',
    teachingTakeaway:
      'Never let students claim "emptiness means ethics doesn’t matter": in the *Daśabhūmika*, *śīla* comes *after* seeing emptiness on the 1st bhūmi!',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Relapse Error',
        whyTempting: 'None.',
        refutation: 'A Noble Bodhisattva on the 1st bhūmi never commits gross intentional immorality; *Vimalā* refines even subtle dream-level slips.',
      },
      2: {
        trapName: 'Laundry Literalism',
        whyTempting: '"Stainless" (*vimala*) sounds physical.',
        refutation: 'Signifies moral spotlessness (*śīla-viśuddhi*).',
      },
      0: {
        trapName: 'Truncated Ethics Error',
        whyTempting: 'None.',
        refutation: 'All ten pāramitās continue maturing across all ten bhūmis.',
      },
    },
  },
  {
    id: 'ppm-q-186',
    number: 186,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Two Obscurations: Kleśāvaraṇa vs. Jñeyāvaraṇa',
    sourceAnchor: 'Daśabhūmika; Pañcaviṃśatisāhasrikā; Early Mahāyāna Synthesis',
    stem: 'How does the classical Mahāyāna contrast between afflictive obscurations (*kleśāvaraṇa*) and cognitive/knowable obscurations (*jñeyāvaraṇa*) clarify the difference between an Arhat and a Buddha?',
    options: [
      'Arhats completely eradicate *jñeyāvaraṇa* while keeping *kleśāvaraṇa* to stay compassionate.',
      'Arhats uproot *kleśāvaraṇa* (greed, hatred, personal self-grasping driving rebirth), whereas Buddhas eradicate both *kleśāvaraṇa* and subtle *jñeyāvaraṇa* (reifying dharma-grasping and cognitive residues obstructing total omniscience).',
      'Only *kleśāvaraṇa* exists in reality; *jñeyāvaraṇa* means forgetting sūtra page numbers.',
      'Bodhisattvas keep both obscurations permanently until the end of time.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Removing *kleśāvaraṇa* halts personal saṃsāric suffering (Arhatship); removing subtle *jñeyāvaraṇa* (residual habitual dualistic appearances and reification of dharmas) unlocks *sarvākārajñatā*—effortless simultaneous knowledge of all phenomena and skillful means.',
    teachingTakeaway:
      'Keep this master-key pair sharp: **Kleśāvaraṇa** blocks *liberation from rebirth*; **Jñeyāvaraṇa** blocks *Buddhahood’s omniscience*.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Obscurations',
        whyTempting: 'Scrambles the two Sanskrit terms.',
        refutation: 'Exactly backwards: Arhats destroy *kleśas*, not *jñeyāvaraṇa*.',
      },
      2: {
        trapName: 'Trivializing Jñeyāvaraṇa',
        whyTempting: 'None.',
        refutation: '*Jñeyāvaraṇa* is deep ontological/cognitive subtlety, not memory trivia.',
      },
      3: {
        trapName: 'Permanent Defilement Error',
        whyTempting: 'Misreads *apratiṣṭhita-nirvāṇa*.',
        refutation: 'Buddhahood achieves total eradication of both obscurations at the culmination of the 10th bhūmi.',
      },
    },
  },
  {
    id: 'ppm-q-187',
    number: 187,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Meaning of *Upāya-kauśalya* in the Lotus Sūtra',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 2',
    stem: 'In Chapter 2 of the Lotus Sūtra, what does Śākyamuni declare is the "One Great Cause" (*ekakṛtya*) for which all Buddhas appear in the world?',
    options: [
        'To build monumental stone temples across Magadha',
        'To preserve strict distinctions between castes inside the saṃgha',
        'To open, demonstrate, awaken, and lead all sentient beings into the Buddha’s wisdom-insight (*buddhajñāna-darśana*)',
        'To limit liberation solely to solitary Pratyekabuddhas',
      ],
    correctIndex: 2,
    correctExplanation:
      'Chapter 2’s famous fourfold formula (*samādāpana, darśana, avabodha, praveśa*—later famous in Chinese as *kai-shi-wu-ru* 開示悟入) states that Buddhas appear solely to open, reveal, awaken, and bring beings to enter Buddha-insight—i.e., Ekayāna Buddhahood.',
    teachingTakeaway:
      'Know the Lotus’s "One Great Cause" (*ekakṛtya*): not establishing three permanent castes of enlightenment, but leading *every* being into Buddhahood.',
    distractorAnalysis: {
      0: {
        trapName: 'Architectural Reduction',
        whyTempting: 'Ch. 11 features a giant stūpa.',
        refutation: 'The Buddha’s supreme purpose is spiritual awakening, never masonry.',
      },
      1: {
        trapName: 'Caste Intrusion Error',
        whyTempting: 'None.',
        refutation: 'Buddhism consistently rejects birth-caste hierarchy in liberation.',
      },
      3: {
        trapName: 'Exclusionary Inversion',
        whyTempting: 'None.',
        refutation: 'Exactly the opposite of universal *Ekayāna*.',
      },
    },
  },
  {
    id: 'ppm-q-188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why the Lotus Sūtra Starts With Śākyamuni Entering Samādhi',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 1 (Nidāna)',
    stem: 'In Chapter 1 of the Lotus Sūtra, before Śākyamuni teaches Ekayāna, he enters the "Samādhi of Infinite Meanings" (*Anantanirdeśapratiṣṭhāna*) and emits a ray of light from his *ūrṇā* (brow-tuft) illuminating 18,000 eastern Buddha-fields. How does Mañjuśrī interpret this portent for Maitreya?',
    options: [
        'Drawing on memory of past Buddhas (like Candrasūryapradīpa), Mañjuśrī explains that whenever a Buddha enters this samādhi and shines such cosmic light, he is about to rain down the supreme *Dharma-teaching of the Lotus* (*Saddharmapuṇḍarīka*).',
        'He claims the light signals the end of all Mahāyāna sūtras.',
        'He warns Maitreya that the mountain is about to collapse.',
        'He predicts an imminent solar eclipse over Rājagṛha.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Chapter 1 creates cosmic expectancy through Mañjuśrī’s testimony: the exact same sequence—teaching the *Sūtra of Infinite Meanings*, entering deep samādhi, raining heavenly flowers, shaking the earth, and illuminating 18,000 worlds—always precedes every Buddha’s disclosure of the *Saddharmapuṇḍarīka*.',
    teachingTakeaway:
      'Notice the recurring structure: cosmic light-miracles in Mahāyāna sūtras aren’t random special effects; they formally certify that an *eternal, pan-Buddha truth* is about to be unveiled.',
    distractorAnalysis: {
      3: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'None.',
        refutation: 'Light *illuminates* 18,000 realms down to Avīci and up to Akaniṣṭha.',
      },
      2: {
        trapName: 'Geological Hazard Error',
        whyTempting: 'Earthquakes (*sixfold trembling*) occur as auspicious signs.',
        refutation: 'Auspicious six-way shaking signifies Dharma greatness, not landslide danger.',
      },
      1: {
        trapName: 'Reversed Signal',
        whyTempting: 'None.',
        refutation: 'Signals the *crowning proclamation*, not termination.',
      },
    },
  },
  {
    id: 'ppm-q-189',
    number: 189,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Devadatta’s Surprising Rehabilitation in Chapter 12',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 12 (Devadatta)',
    stem: 'Why is the Lotus Sūtra’s assertion in Chapter 12 that the notorious schismatic Devadatta was once Śākyamuni’s *kalyāṇamitra* (teaching him the Lotus Sūtra in a past life as a forest seer) and will become Buddha Devarāja so philosophically audacious?',
    options: [
      'Because in earlier Nikāya/Vinaya traditions Devadatta was condemned to Avīci hell as the archetype of unpardonable schism and shedding a Buddha’s blood—so granting him *vyākaraṇa* proves Ekayāna leaves literally *zero* beings permanently excluded.',
      'Because early Nikāyas already celebrated Devadatta as the Buddha’s co-founder.',
      'Because Devadatta secretly wrote the Lotus Sūtra in Sanskrit.',
      'Because Chapter 12 claims Devadatta never actually caused a schism in India.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across Nikāya literature, Devadatta epitomizes *ānantarya* karmic ruin (trying to murder the Buddha and splitting the Saṃgha). Chapter 12 radically reframes even Devadatta’s past relationship with Gautama—declaring that thanks to past Dharma connection, Devadatta too will attain Buddhahood as Devarāja.',
    teachingTakeaway:
      'Compare **Larger Sukhāvatīvyūha Vow 18** (which initially *excludes* the five heinous crimes!) with **Lotus Ch. 12** (which prophecies Buddhahood even for Devadatta, the archetype of two of those crimes!).',
    distractorAnalysis: {
      1: {
        trapName: 'Early History Reversal',
        whyTempting: 'None.',
        refutation: 'Early Vinaya treats Devadatta as the supreme villain.',
      },
      2: {
        trapName: 'Authorship Fabrication',
        whyTempting: 'None.',
        refutation: 'He receives prophecy from Śākyamuni inside Ch. 12.',
      },
      3: {
        trapName: 'Historical Whitewashing Error',
        whyTempting: 'None.',
        refutation: 'Ch. 12 does not deny his karmic faults; it demonstrates that even grave karmic ruin is not *eternal damnation*.',
      },
    },
  },
  {
    id: 'ppm-q-190',
    number: 190,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Emptiness Inside the Lotus Sūtra (Ch. 2 & Ch. 14)',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 2 & Ch. 14 (Sukhavihāra)',
    stem: 'Against the superficial caricature that the Lotus Sūtra is purely devotional "faith without emptiness philosophy," where does the Lotus itself anchor Ekayāna in Prajñāpāramitā ontology?',
    options: [
      'Nowhere—the word emptiness (*śūnyatā*) is banned from the Lotus Sūtra.',
      'Only in Chapter 28 when Samantabhadra denies emptiness.',
      'Chapter 2 characterizes the Buddha-insight of *tathatā* (ten suchnesses, non-arising, emptiness of dharmas) as ungraspable by discursive thought, and Chapter 14 (*Sukhavihāra*) instructs Bodhisattvas to view all dharmas as empty, illusion-like, and without self-nature (*svabhāva*).',
      'Solely by copying the Diamond Sūtra word for word into Chapter 1.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kumārajīva’s Ch. 2 famous "ten suchnesses" (*shishi* / *tathatā* characteristics) and Ch. 14’s peaceful practices (*ānanda-vihāra* / contemplating all dharmas as empty, non-dual, neither existent nor nonexistent) explicitly integrate Prajñāpāramitā emptiness right underneath Ekayāna devotion.',
    teachingTakeaway:
      'Never pit "Wisdom (Prajñāpāramitā)" against "Devotion/Ekayāna (Lotus)" as opposites—the Lotus Sūtra’s preacher sits on *emptiness* (Ch. 10) and meditates on *non-arising* (Ch. 14)!',
    distractorAnalysis: {
      0: {
        trapName: 'Devotional Stereotype Error',
        whyTempting: 'Western surveys often split "philosophical Diamond Sūtra" from "devotional Lotus Sūtra."',
        refutation: '*Śūnyatā* and *anutpāda* appear explicitly in Chs. 2, 5, 10, and 14.',
      },
      1: {
        trapName: 'Chapter 28 Reversal',
        whyTempting: 'None.',
        refutation: 'Samantabhadra protects practitioners of emptiness and Ekayāna alike.',
      },
      3: {
        trapName: 'Plagiarism Fabrication',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-191',
    number: 191,
    tier: 'Basic',
    subfield: 'vimalakirti-advaya',
    topic: 'How Vimalakīrti Defines the "Pure Land" of a Bodhisattva',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 1',
    stem: 'In Chapter 1 of the Vimalakīrtinirdeśa, when Ratnākara asks how a Bodhisattva purifies a Buddha-field (*buddhakṣetra*), what fundamental principle does Śākyamuni announce?',
    options: [
        'A Bodhisattva must expel all imperfect or sick beings across the border.',
        'A Bodhisattva’s Buddha-field consists of *sentient beings* themselves—so purifying a land means cultivating sincere mind, deep resolve, *bodhicitta*, the six pāramitās, and the four immeasurables so beings mature in virtue.',
        'A Bodhisattva must purchase barren mountains and plant golden palm trees.',
        'Purifying a land happens purely by burning fragrant sandalwood.',
      ],
    correctIndex: 1,
    correctExplanation:
      'In a breathtaking social-ethical move in Ch. 1, the Buddha tells Ratnākara: "Sentient beings are the Bodhisattva’s Buddha-field!" Every virtue—straightforward mind, deep resolve, generosity, patience, emptiness—builds an awakening community, culminating in "as the Bodhisattva’s mind is pure, so is their Buddha-field."',
    teachingTakeaway:
      'Pure Land in *Vimalakīrti Ch. 1* isn’t real estate—it is **ethical relationship + purified perception**!',
    distractorAnalysis: {
      2: {
        trapName: 'Architectural Literalism',
        whyTempting: 'Sukhāvatī *does* feature jewel trees!',
        refutation: 'Vimalakīrti Ch. 1 intentionally dematerializes jewel-land imagery into mental and ethical virtues.',
      },
      0: {
        trapName: 'Exclusionary Purge Error',
        whyTempting: 'Assumes "pure" means kicking out sinners.',
        refutation: 'The Buddha explicitly embraces flawed beings as the very *soil* of the Bodhisattva’s Buddha-field.',
      },
      3: {
        trapName: 'Ritualistic Reduction',
        whyTempting: 'None.',
        refutation: 'Incense plays a later role in Ch. 10, not Ch. 1’s ethical chain.',
      },
    },
  },
  {
    id: 'ppm-q-192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Rebuke of Ānanda on the Buddha’s Illness',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
    stem: 'When Ānanda goes out begging for milk because Śākyamuni’s body feels slightly unwell, why does Vimalakīrti warn Ānanda to speak quietly so non-Buddhists won’t hear him?',
    options: [
        'Because Vimalakīrti hates drinking milk.',
        'Because Śākyamuni was actually in Tuṣita heaven at the time.',
        'Because Ānanda stole the milk from a temple.',
        'Because treating the Tathāgata’s *Dharmakāya* (adamantine, unconditioned, beyond illness and defilements) as literally fragile like an ordinary karma-bound patient misleads listeners about Buddhahood—since the Buddha only *displays* illness as compassionate *upāya*.',
      ],
    correctIndex: 3,
    correctExplanation:
      'In Ch. 3, Vimalakīrti gives Ānanda a crisp lesson in *buddhology*: the Tathāgata’s true body is *Dharmakāya* (impervious to karmic illness), so his apparent bodily ailment is *upāya* to prompt detachment—warning Ānanda not to reduce the Buddha to an ordinary mortal frame.',
    teachingTakeaway:
      'Look at how Vimalakīrti Ch. 3 weaves *Trikāya / Dharmakāya* buddhology straight into a comedic encounter at a cowherd’s doorway!',
    distractorAnalysis: {
      0: {
        trapName: 'Dietary Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Ethical Slander',
        whyTempting: 'None.',
        refutation: 'Ānanda was faithfully collecting alms.',
      },
      1: {
        trapName: 'Spatial Fabrication',
        whyTempting: 'None.',
        refutation: 'Śākyamuni was in Āmrapālī’s grove in Vaiśālī.',
      },
    },
  },
  {
    id: 'ppm-q-193',
    number: 193,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'What Are "Māra’s Works" vs. "Bodhisattva’s Liberations" in Ch. 6?',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 6 (Acintya)',
    stem: 'In Chapter 6 of the Vimalakīrtinirdeśa, Vimalakīrti reveals that many terrifying cosmic deities who appear to obstruct practitioners are actually Bodhisattvas dwelling in *acintya-vimokṣa* ("inconceivable liberation"). What pedagogical purpose does that claim serve?',
    options: [
        'It denies any distinction between suffering and nirvāṇa.',
        'It advises followers to worship Māra as the supreme creator.',
        'It illustrates that even adversarial challenges and fierce crises can serve as *upāya* sharpening Bodhisattvas’ non-attachment and compassion when seen with non-dual wisdom.',
        'It teaches that every human villain is literally innocent of karmic action.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In Ch. 6, Mahākāśyapa marvels upon learning that advanced Bodhisattvas sometimes manifest *even as apparent Māras or fierce kings* in order to test and mature fellow Bodhisattvas—reinforcing non-dual equanimity without condoning careless harm.',
    teachingTakeaway:
      'Contrast carefully: **seeing adversity as a Bodhisattva-teacher** (psychological resilience in Ch. 6) vs. **pretending harm doesn’t hurt** (false ethical apathy).',
    distractorAnalysis: {
      1: {
        trapName: 'Māra-Worship Inversion',
        whyTempting: 'None.',
        refutation: 'Māra remains an obstacle unless transformed by wisdom.',
      },
      0: {
        trapName: 'Collapse of Conventional Suffering',
        whyTempting: 'Classic non-dual slip.',
        refutation: 'Painful experience remains conventionally real even while *acintya-vimokṣa* transcends dualistic panic.',
      },
      3: {
        trapName: 'Universal Impunity Error',
        whyTempting: 'Overextends the trope.',
        refutation: 'The passage addresses *advanced Bodhisattvas’ manifestations*, not excusing ordinary cruelty.',
      },
    },
  },
  {
    id: 'ppm-q-194',
    number: 194,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Why Vimalakīrti’s Silence Is Not Equated with Ārya-Tūṣṇīṃbhāva ("Noble Silence" of 2nd Jhāna) Alone',
    sourceAnchor: 'Vimalakīrtinirdeśa Ch. 8/9 vs. Nikāya *Ariya-tuṇhībhāva*',
    stem: 'How does Vimalakīrti’s thunderous silence in Ch. 8/9 differ philosophically from the Nikāya expression "Noble Silence" (*ariya-tuṇhībhāva*, SN 21.1)?',
    options: [
      'In the Nikāyas, "Noble Silence" refers specifically to the second *jhāna* (stillness of *vitakka-vicāra* discursive thought) or polite quietness around Dharma-talk, whereas Vimalakīrti’s silence is a *performative dialectical climax* enacting the collapse of binary linguistic *prapañca* after 31 verbal deconstructions of *advaya*.',
      'They have nothing in common because Nikāyas forbid silence.',
      'Nikāya Noble Silence lasts forever whereas Vimalakīrti’s lasted one millisecond.',
      'Vimalakīrti’s silence was caused by laryngitis.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Saṃyutta Nikāya* 21.1, Moggallāna identifies "Noble Silence" specifically with entering the second *jhāna* where initial/sustained conceptual thought ceases. Vimalakīrti’s silence in Ch. 8/9 operates on a distinct *Madhyamaka-like meta-linguistic register*: enacting non-duality where even speaking "non-dual" traps the speaker in dualistic predication.',
    teachingTakeaway:
      'A surgical Suite 02 vs. Suite 09 distinction: **SN 21.1 Noble Silence** = contemplative *jhāna* stillness; **Vimalakīrti’s Silence** = meta-linguistic enactment of *advaya*.',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggerated Discontinuity',
        whyTempting: 'None.',
        refutation: 'Nikāyas celebrate silence deeply (*tuṇhībhāva* / *muni*).',
      },
      2: {
        trapName: 'Temporal Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Medical Reduction',
        whyTempting: 'Vimalakīrti *is* pretending to be sick!',
        refutation: 'His illness is compassionate *upāya*, and he speaks eloquently in Chs. 5–7 and Chs. 10–12.',
      },
    },
  },
  {
    id: 'ppm-q-195',
    number: 195,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Where Does Sudhana Meet Maitreya in the Gaṇḍavyūha?',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (Maitreya Chapter)',
    stem: 'What architectural marvel does Sudhana approach near Samudrakaccha in South India just before attaining his cosmic vision of Dharmadhātu interpenetration?',
    options: [
        'A wooden monastery boat floating on the Indus River',
        'A marble temple dedicated to Śiva in Varanasi',
        'An underground vault beneath Nālandā',
        'The Great Tower of the Adornments of Vairocana (*Vairocanavyūhālaṃkāragarbha-kūṭāgāra*), opened by Maitreya’s snap of the fingers',
      ],
    correctIndex: 3,
    correctExplanation:
      'Directed by Gopā and Māyādevī toward Maitreya, Sudhana beholds the vast *Vairocanavyūhālaṃkāragarbha* tower; when Maitreya snaps his fingers, the doors swing open to reveal infinite nested towers inside every jewel and reflection.',
    teachingTakeaway:
      'Vairocana Tower is the architectural centerpiece of the Gaṇḍavyūha—mirroring Indra’s Net inside narrative space.',
    distractorAnalysis: {
      0: {
        trapName: 'River-Boat Error',
        whyTempting: 'Sailors/captains appear among the 53 teachers.',
        refutation: 'Maitreya’s site is the iconic jeweled tower (*kūṭāgāra*).',
      },
      1: {
        trapName: 'Hindu Temple Swap',
        whyTempting: 'None.',
        refutation: 'Explicitly a Buddhist Bodhisattva tower.',
      },
      2: {
        trapName: 'Anachronistic Monastery Swap',
        whyTempting: 'Nālandā flourished later.',
        refutation: 'The setting is southern India (Samudrakaccha).',
      },
    },
  },
  {
    id: 'ppm-q-196',
    number: 196,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Six Characteristics (Ṣaḍ-lakṣaṇa) Roots in Daśabhūmika',
    sourceAnchor: 'Daśabhūmika Sūtra → Huayan Six Characteristics',
    stem: 'In the *Daśabhūmika* / *Avataṃsaka* tradition, what philosophical insight do the paired relationships of "totality and particularity" (*sāmānya* / *viśeṣa*) and "identity and difference" express?',
    options: [
        'That a whole house exists only as an unconditioned Platonic Idea independent of bricks.',
        'That whole and parts mutually constitute one another: without rafters and tiles there is no house, yet each rafter is a "rafter" precisely because of its functional place inside the whole house—so unity and multiplicity never cancel each other.',
        'That rafters and houses are unrelated physical atoms colliding randomly.',
        'That only wholes exist while parts are completely nonexistent.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Drawn from Avataṃsaka/Daśabhūmika analysis (later celebrated in Fazang’s Golden Lion / Rafter and House treatise), wholeness and particularity, similarity and difference, integration and differentiation co-exist simultaneously without obstruction.',
    teachingTakeaway:
      'Think of the **rafter and the house**: removing the rafter collapses the house, yet without the house-plan the wooden beam isn’t a "rafter"—whole and part co-determine each other.',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Realism Error',
        whyTempting: 'Sounds elevated.',
        refutation: 'Buddhism thoroughly rejects transcendent Platonic Forms existing apart from parts.',
      },
      2: {
        trapName: 'Atomistic Reductionism',
        whyTempting: 'Vaibhāṣika-style materialism.',
        refutation: 'Relational constitution replaces isolated atomic collision.',
      },
      3: {
        trapName: 'One-Sided Holism',
        whyTempting: 'Overstates "All is One."',
        refutation: 'Avataṃsaka always preserves *both* totality and crystal-clear particularity.',
      },
    },
  },
  {
    id: 'ppm-q-197',
    number: 197,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Why Samantabhadra’s Ten Vows Close With Rebirth in Sukhāvatī (40-Fascicle Recension)',
    sourceAnchor: 'Gaṇḍavyūha / Bhadracarīpraṇidhāna (T293)',
    stem: 'Why do the closing stanzas of the *Bhadracarīpraṇidhāna* ("Vow of Samantabhadra")—crowning the Gaṇḍavyūha Sūtra—culminate with an explicit aspiration to be born in Amitābha’s Pure Land *Sukhāvatī* upon death?',
    options: [
        'Because Samantabhadra realizes the Avataṃsaka philosophy failed and defects to a rival religion.',
        'Because early/middle Indian Mahāyāna treated Sukhāvatī not as a sectarian rival to Avataṃsaka cosmic vision, but as the ideal forward-looking Buddha-field where Bodhisattvas gather swiftly to receive irreversible prophecy and return across ten directions to fulfill Samantabhadra’s vows.',
        'Because a Tang scribe accidentally glued the wrong ending onto the manuscript.',
        'Because Amitābha and Samantabhadra are hostile enemies reconciling at the end.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Supporting Schopen’s thesis on Sukhāvatī as a pan-Mahāyāna hub, the *Bhadracarī* verses (present in Sanskrit and Prajñā’s T293) ask Amitābha for rapid rebirth in Sukhāvatī *specifically so* the practitioner can obtain prophecy and instantly re-enter infinite worlds to benefit all beings!',
    teachingTakeaway:
      'One of the greatest cross-text revelations in Suite 09: **the supreme climax of the Avataṃsaka/Gaṇḍavyūha ends with a prayer to visit Amitābha in Sukhāvatī**!',
    distractorAnalysis: {
      0: {
        trapName: 'Sectarian Defection Myth',
        whyTempting: 'Assumes Huayan and Pure Land were opposed camps.',
        refutation: 'In India (and later in China/Korea), Avataṃsaka and Pure Land harmonized seamlessly.',
      },
      2: {
        trapName: 'Scribal Accident Claim',
        whyTempting: 'Tries to explain away an inconvenient overlap.',
        refutation: 'The Sukhāvatī verses appear integrally in extant Sanskrit *Bhadracarī* manuscripts and Tibetan canons.',
      },
      3: {
        trapName: 'Invented Rivalry',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-198',
    number: 198,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Temporal Interpenetration ("Nine/Ten Times" in One Instant)',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Ten Stages / Inconceivable Qualities)',
    stem: 'What paradox does the Avataṃsaka Sūtra advance concerning time (*kāla*) inside awakened *Dharmadhātu* insight—directly contrasting with Sarvāstivāda’s eternal "three times" (*sarvam asti*)?',
    options: [
        'Avataṃsaka claims time moves strictly backward from old age to infancy.',
        'Avataṃsaka teaches that a kalpa lasts exactly twenty-four hours.',
        'Avataṃsaka agrees completely with Sarvāstivāda that every past atom has permanent *svabhāva*.',
        'Sarvāstivāda claims past, present, and future *svabhāva*-substances exist independently across linear time, whereas Avataṃsaka teaches that because moments lack intrinsic boundaries, a single thought-instant (*ekakṣaṇa*) contains and interpenetrates innumerable aeons (*kalpas*) without destroying chronological sequence.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Sarvāstivāda secured temporal continuity via substantial realism across three periods; Avataṃsaka secures temporal wholeness via *emptiness of svabhāva*: because past, present, and future dependently co-constitute one another, "one thought-moment equals countless kalpas, and countless kalpas equal one thought-moment" (*ekakṣaṇa ↔ asaṃkhyeyakalpa*).',
    teachingTakeaway:
      'Compare temporal models across suites: **Sarvāstivāda** (three substantial times) → **Sautrāntika** (instantaneous present only) → **Avataṃsaka** (empty mutual interpenetration of all times in one instant).',
    distractorAnalysis: {
      0: {
        trapName: 'Time-Reversal Myth',
        whyTempting: 'None.',
        refutation: 'Sequential karma still flows forward conventionally.',
      },
      2: {
        trapName: 'Sarvāstivāda Collapse',
        whyTempting: 'Both talk about past, present, and future simultaneously.',
        refutation: 'Sarvāstivāda affirms *svabhāva*; Avataṃsaka derives interpenetration precisely from *lack of svabhāva*.',
      },
      1: {
        trapName: 'Calendar Misreading',
        whyTempting: 'None.',
        refutation: 'A *kalpa* is an astronomical aeon.',
      },
    },
  },
  {
    id: 'ppm-q-199',
    number: 199,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Three Classes of Beings in Larger Sukhāvatīvyūha',
    sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (T360, Fascicle 2)',
    stem: 'In the second half of the Larger Sukhāvatīvyūha Sūtra, what shared essential prerequisite links all three grades (superior, middle, and lower) of aspirants reborn in Sukhāvatī?',
    options: [
        'Arousing the mind set on supreme awakening (*bodhicitta*) alongside sincere faith/joy and recollection of Amitābha',
        'Having already mastered all ten Bodhisattva bhūmis before death',
        'Donating one hundred elephants to a monastery',
        'Practicing exclusively in absolute silence for forty years',
      ],
    correctIndex: 0,
    correctExplanation:
      'Often overlooked by later sectarian readings: in Sanghavarman’s Larger Sukhāvatīvyūha (T360), *every single one* of the three grades (*shang, zhong, xia*)—even the lower grade capable of only ten recollections—explicitly includes "generating the mind of unsurpassed awakening (*bodhicitta*)" (*fa puti xin* 發菩提心)!',
    teachingTakeaway:
      'Bookmark this textual fact: in the *Larger Sukhāvatīvyūha* itself, **bodhicitta** is explicitly required across *all three* grades of Pure Land aspiration!',
    distractorAnalysis: {
      1: {
        trapName: '10th-Bhūmi Gatekeeping',
        whyTempting: 'None.',
        refutation: 'Even ordinary struggling beings qualify for Sukhāvatī.',
      },
      2: {
        trapName: 'Material Wealth Requirement',
        whyTempting: 'None.',
        refutation: 'Lower grades lack wealth and perform mental recollection.',
      },
      3: {
        trapName: 'Ascetic Exclusivism',
        whyTempting: 'None.',
        refutation: 'Sukhāvatī explicitly accommodates householders and busy seekers.',
      },
    },
  },
  {
    id: 'ppm-q-200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Doubt in the Borderland (Garbhāvāsa / Lotus-Bud Delay)',
    sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (End of T360)',
    stem: 'At the conclusion of the Larger Sukhāvatīvyūha, what happens to practitioners who practice virtue for rebirth in Sukhāvatī yet still harbor lingering *doubt* regarding the Buddha’s inconceivable wisdom?',
    options: [
        'They are cast permanently into Avīci hell.',
        'They are turned into jewel trees until the next Buddha arrives.',
        'They are still reborn in Sukhāvatī’s outer "Borderland" (*Seven-Jeweled Palace / closed lotus bud*), enjoying peace yet unable to see Amitābha or hear Dharma directly for 500 years until their clinging to self-calculated merit dissolves.',
        'They lose all their wholesome roots instantly upon death.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In a remarkable psychological parable at the end of the Larger Sūtra, those who doubt Amitābha’s wisdom—relying anxiously only on their own narrow merit-ledger—dwell inside a closed "embryonic" palace (*garbhāvāsa*) for five hundred years: safe from hell, yet cut off from the Buddhas until they repent their self-enclosed doubt and open outward.',
    teachingTakeaway:
      'Even the penalty for *doubt* in Sukhāvatī is compassionate quarantine—showing how deeply Pure Land pairs trust in *buddhajñāna* with letting go of anxious ego-accounting.',
    distractorAnalysis: {
      0: {
        trapName: 'Infernal Punishment Fabrication',
        whyTempting: 'Western traditions punish unbelief with hell.',
        refutation: 'Even doubters who practiced virtue enter Sukhāvatī’s outer jeweled womb-palace, never hell!',
      },
      3: {
        trapName: 'Karmic Annihilation Error',
        whyTempting: 'None.',
        refutation: 'Wholesome roots never evaporate arbitrarily.',
      },
      1: {
        trapName: 'Botanical Transformation Myth',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-201',
    number: 201,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Why Dharmakāya Is Called *Svābhāvikakāya* Later',
    sourceAnchor: 'Trikāya Systematic Evolution (Suvarṇaprabhāsottama → Mahāyānasūtrālaṃkāra)',
    stem: 'When later Indian buddhologists occasionally analyze the Three Bodies as *Svābhāvikakāya* ("Nature/Essence Body" = Dharmakāya), *Saṃbhogakāya*, and *Nirmāṇakāya*, what potential misunderstanding of *Svābhāvika* must be avoided?',
    options: [
      'Conclude that *Svābhāvikakāya* applies solely to Nirmāṇakāya statues.',
      'Conclude that *Svābhāvikakāya* refutes Nāgārjuna and restores Sarvāstivāda.',
      'Conclude that *Svābhāvikakāya* is a fourth separate Buddha living beneath Sukhāvatī.',
      'Do not think *Svābhāvikakāya* means "possessing essentialist *svabhāva* in the Vaibhāṣika sense"—rather, it denotes the *intrinsic emptiness-nature* (*dharmatā*, the absence of *svabhāva*) shared by all phenomena.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Sanskrit Buddhist philosophy, *svabhāva* shifts meaning contextually: Prajñāpāramitā negates *svabhāva* as "independent substantial essence," yet *dharmatā/śūnyatā* itself is sometimes termed the *svabhāva* ("true nature") of things—so *Svābhāvikakāya* names Dharmakāya precisely as the *empty reality-nature* (*niḥsvabhāva-svabhāva*).',
    teachingTakeaway:
      'Catch that classic Sanskrit lexical shift: **svabhāva (1)** = self-existent entity (REJECTED); **svabhāva (2)** = true nature = emptiness (AFFIRMED in *Svābhāvikakāya*)!',
    distractorAnalysis: {
      1: {
        trapName: 'Lexical Pun Collapse',
        whyTempting: 'Sees the word *svabhāva* inside *Svābhāvikakāya*.',
        refutation: 'Candrakīrti himself famously clarified that *śūnyatā* is the *dharmatā/svabhāva* of things in this second, non-substantial sense!',
      },
      2: {
        trapName: 'Four-God Multiplication',
        whyTempting: 'Some later systems *do* speak of 4 kāyas (splitting *svābhāvika* and *jñāna-dharmakāya*).',
        refutation: 'Even in four-body schemes, *Svābhāvikakāya* is empty *dharmatā*, never a fourth physical deity.',
      },
      0: {
        trapName: 'Iconographic Misplacement',
        whyTempting: 'None.',
        refutation: 'Unrelated to physical statues.',
      },
    },
  },
  {
    id: 'ppm-q-202',
    number: 202,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Comparing Lokottaravāda Docetism With Mature Trikāya',
    sourceAnchor: 'Mahāvastu (Lokottaravāda) vs. Trikāya Synthesis',
    stem: 'How does mature Mahāyāna *Trikāya* doctrine refine the earlier *Lokottaravāda* ("Transcendentalist") claim found in the *Mahāvastu* that Śākyamuni’s hunger, sleep, and illness were merely "conforming to the world" (*lokānuvartana*)?',
    options: [
        'Trikāya completely rejects Lokottaravāda by denying that Buddhas have any transcendent dimension.',
        'Trikāya preserves *lokānuvartana* at the level of *Nirmāṇakāya* (compassionate historical accommodation), while grounding it systematically in *Saṃbhogakāya* (merit-ripened cosmic radiance) and *Dharmakāya* (non-dual emptiness)—avoiding crude docetic dismissal of human history as fake theater.',
        'Trikāya adopts Lokottaravāda’s claim that Śākyamuni was made of invisible wind.',
        'Lokottaravāda already contained the complete four-body Yogācāra system verbatim.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Lokottaravāda left a sharp split: an untouchable transcendent Buddha *merely pretending* to be human. Mature Trikāya integrates all three dimensions without dualism: Nirmāṇakāya isn’t a deceptive puppet—it is the genuine relational manifestation of Dharmakāya emptiness calibrated to ordinary beings’ karma.',
    teachingTakeaway:
      'Notice the developmental arc: **Suite 05 (Lokottaravāda *lokānuvartana*)** → **Suite 09 (Lotus Ch. 16 + Suvarṇaprabhāsottama *Trikāya*)**.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure Historicist Collapse',
        whyTempting: 'None.',
        refutation: 'Dharmakāya and Saṃbhogakāya preserve transcendent buddhology centrally.',
      },
      2: {
        trapName: 'Wind-Body Fabrication',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Mahāvastu *did* anticipate Mahāyāna.',
        refutation: 'The *Mahāvastu* lacks the mature *Dharmakāya / Saṃbhogakāya / Nirmāṇakāya* triad.',
      },
    },
  },
  {
    id: 'ppm-q-203',
    number: 203,
    tier: 'Basic',
    subfield: 'origins-historiography',
    topic: 'Meaning of "Pustaka-pūjā"',
    sourceAnchor: 'Gregory Schopen (1975); Aṣṭasāhasrikā Ch. 3–5',
    stem: 'What ritual practice does the Sanskrit phrase *pustaka-pūjā* refer to in studies of early Mahāyāna?',
    options: [
        'Binding library books in tiger skin.',
        'Burning outdated commentaries at the winter solstice.',
        'The ritual veneration of written sūtra manuscripts with flowers, incense, lamps, garlands, banners, and circumambulation—treating the physical book as a sacred shrine (*caitya*).',
        'Worshipping blank sheets of birch bark before writing anything.',
      ],
    correctIndex: 2,
    correctExplanation:
      'In texts like the *Aṣṭasāhasrikā*, *Vajracchedikā*, and *Saddharmapuṇḍarīka*, honoring the physical manuscript (*pustaka*) with traditional stūpa-worship offerings (*gandha, mālya, dhūpa, pradīpa*) constitutes *pustaka-pūjā* ("cult of the book").',
    teachingTakeaway:
      'Book-cult ritual used the exact devotional choreography of *stūpa-pūjā*—redirected onto the portable manuscript!',
    distractorAnalysis: {
      1: {
        trapName: 'Book-Burning Inversion',
        whyTempting: 'None.',
        refutation: 'Sūtras pronounce massive merit on *preserving and copying* manuscripts.',
      },
      0: {
        trapName: 'Vinaya Violation Prop',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Blank-Page Silliness',
        whyTempting: 'None.',
        refutation: 'Reverence targets the inscribed *Dharmaparyāya* inside the book.',
      },
    },
  },
  {
    id: 'ppm-q-204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'prajnaparamita-core',
    topic: 'Why Prajñāpāramitā Calls Space (Ākāśa) a Simile for Dharmas',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2; Vajracchedikā',
    stem: 'When Prajñāpāramitā texts compare the nature of dharmas or a Bodhisattva’s mind to *space* (*ākāśa*), what specific feature of space makes the analogy effective?',
    options: [
        'Space is uncreated, unobstructed, leaves no footprints when birds fly through it, and cannot be painted or stained—just like non-abiding empty dharmas.',
        'Space is a solid blue crystal dome resting on Mount Sumeru.',
        'Space traps all objects motionless like glue.',
        'Space contains oxygen necessary for monastic chanting.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Like *ākāśa*, empty *dharmatā* offers no solid surface for conceptual grasping to perch or leave scars; birds fly through sky without leaving tracks (*anupalambha*), symbolizing effortless Bodhisattva conduct without clinging.',
    teachingTakeaway:
      'Remember the sky-and-bird simile: freedom of movement comes from *lack of solid obstructions*, not from emptiness turning into stone.',
    distractorAnalysis: {
      1: {
        trapName: 'Ptolemaic Dome Confusion',
        whyTempting: 'Pre-modern Western cosmology.',
        refutation: 'Buddhist *ākāśa* is precisely *absence of obstruction* (*anāvaraṇa*).',
      },
      2: {
        trapName: 'Adhesive Reversal',
        whyTempting: 'None.',
        refutation: 'Exact opposite of unobstructed space.',
      },
      3: {
        trapName: 'Modern Chemistry Anachronism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-205',
    number: 205,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Bhūtakoṭi vs. Tathatā vs. Dharmadhātu Synonyms',
    sourceAnchor: 'Pañcaviṃśatisāhasrikā; Aṣṭasāhasrikā',
    stem: 'In large Prajñāpāramitā treatises, why are *śūnyatā* (emptiness), *tathatā* (suchness), *bhūtakoṭi* (limit of reality), *animitta* (signlessness), and *dharmadhātu* (realm of dharmas) grouped together as near-synonyms?',
    options: [
        'Because each term highlights a distinct facet of the same non-substantial ultimate truth (*paramārtha*): its lack of essence (*śūnyatā*), unfabricated actuality (*tathatā*), non-exceedable finality (*bhūtakoṭi*), freedom from reified marks (*animitta*), and cosmic universality (*dharmadhātu*).',
        'Because they denote five completely separate eternal gods.',
        'Because scribes accidentally merged five unrelated glossaries.',
        'Because all five refer to physical water elements.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Prajñāpāramitā texts love polysemous synonym-clusters: every word approaches the same non-dual reality from a different therapeutic angle so learners do not fixate on a single catchword (even "emptiness") as a rigid idol.',
    teachingTakeaway:
      'Rotating synonyms (*śūnyatā ↔ tathatā ↔ bhūtakoṭi ↔ dharmadhātu*) is a built-in anti-idolatry technique against lexical fundamentalism.',
    distractorAnalysis: {
      1: {
        trapName: 'Polytheistic Reification',
        whyTempting: 'None.',
        refutation: 'All five denote non-theistic ultimate reality.',
      },
      2: {
        trapName: 'Scribal Error Claim',
        whyTempting: 'None.',
        refutation: 'Intentionally juxtaposed in canonical passages.',
      },
      3: {
        trapName: 'Elemental Reduction',
        whyTempting: 'None.',
        refutation: 'Unrelated to physical elements.',
      },
    },
  },
  {
    id: 'ppm-q-206',
    number: 206,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Vajracchedikā §29: "Neither Coming Nor Going" (*Tathāgata*)',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §29',
    stem: 'In Vajracchedikā §29, what etymological play on the title *Tathāgata* ("Thus-Come / Thus-Gone") leads the Buddha to reject saying "the Tathāgata comes or goes, sits or lies down"?',
    options: [
      'Because the Tathāgata was physically paralyzed in Śrāvastī.',
      'Because the Buddha traveled solely by invisible teleportation.',
      'Because *Tathāgata* signifies *non-coming and non-going* (*na kutascid āgato na kvacid gataḥ*): ultimate *suchness* (*tathatā*) does not travel from place to place like a localized substantial substance.',
      'Because *Tathāgata* means "never leaving Kapilavastu."',
    ],
    correctIndex: 2,
    correctExplanation:
      'Vajracchedikā §29 unpacks *tathā-āgata/gata* philosophically: anyone who imagines the Tathāgata literally arrives from somewhere and departs somewhere mistakes a localized *rūpakāya* posture for *tathatā*, which has neither origin nor destination.',
    teachingTakeaway:
      'Compare §29 ("no coming, no going") directly with the *Pratyutpanna Samādhi* ("Buddhas neither come here, nor do I go there") and Nāgārjuna MMK 2!',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Distortion',
        whyTempting: 'None.',
        refutation: 'Vajracchedikā §1 explicitly opens with the Buddha walking into Śrāvastī for alms!',
      },
      1: {
        trapName: 'Siddhi Reduction',
        whyTempting: 'None.',
        refutation: 'Ontological non-motion of *tathatā*, not miraculous teleportation.',
      },
      3: {
        trapName: 'Geographic Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Bodhisattvas Dedicate Merit Even to Insignificant Acts',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 2; Aṣṭasāhasrikā Ch. 6',
    stem: 'In Chapter 2 of the Lotus Sūtra, why does the Buddha declare that even children playfully piling sand into tiny stūpas, or someone bowing once with a distracted mind before a painted image, have "all attained the Buddha-way"?',
    options: [
        'Because children playing in sand automatically gain instant omniscience on the spot without further practice.',
        'Because every small wholesome resonance with awakened symbols plants an unbreakable seed (*bīja* / affinity) within *Ekayāna* that matures over time toward Buddhahood.',
        'Because serious meditation and ethics are completely useless.',
        'Because sand stūpas are legally superior to granite stūpas.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Lotus Ch. 2’s famous verses on children’s sand-stūpas and single "Namo Buddhāya" recitations don’t replace the long path; they celebrate *Ekayāna* teleology: even the faintest wholesome connection with the Dharma never vanishes and eventually ripens into full awakening.',
    teachingTakeaway:
      'Distinguish **seed-planting certainty** (Lotus Ch. 2: even a child’s sand-stūpa sets you irreversibly on Ekayāna’s horizon) from **instant final completion** (you still walk the path!).',
    distractorAnalysis: {
      0: {
        trapName: 'Instant-Completion Misreading',
        whyTempting: 'Kumārajīva’s wording "have all already attained the Buddha-way" sounds immediate.',
        refutation: 'In Sanskrit (*sarve te bodhāya prasthitāḥ* / *bhūtāḥ*), it signifies definite orientation and eventual attainment, not skipping the path.',
      },
      2: {
        trapName: 'Anti-Practice Antinomianism',
        whyTempting: 'None.',
        refutation: 'The Lotus elsewhere praises millions of kalpas of Bodhisattva discipline.',
      },
      3: {
        trapName: 'Material Preference Absurdity',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-208',
    number: 208,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Upāya in the Upāyakauśalya Sūtra: The Two-Edge Sword of Intention',
    sourceAnchor: 'Upāyakauśalya Sūtra',
    stem: 'What additional story in the *Upāyakauśalya Sūtra*—beyond the Ship Captain—demonstrates how Mahāyāna ethical casuistry prioritizes compassionate rescue (*karuṇā*) over rigid literalism while preserving strict non-selfish constraints?',
    options: [
        'A Bodhisattva burns a forest to avoid walking around it.',
        'A Bodhisattva steals royal taxes to fund an extravagant banquet for himself.',
        'A Bodhisattva lies to ruin a rival monastery’s reputation.',
        'A celibate Bodhisattva (Jyotis) breaks his celibacy rule out of sheer compassion when a desperate woman threatens suicide if rejected, yet refuses any personal lustful clinging—demonstrating compassionate crisis-response.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Alongside Captain Great Compassionate, the *Upāyakauśalya Sūtra* recounts Jyotis (who temporarily marries/rescues a woman to prevent her fatal despair and inspire her toward Dharma) and other hard cases—always insisting on zero self-gratification, extreme crisis necessity, and subsequent deepening of Dharma practice.',
    teachingTakeaway:
      'Every single *Upāyakauśalya* exception shares the identical moral test: **zero ego-gain + imminent tragic alternative + saving the other person’s life/spiritual trajectory**.',
    distractorAnalysis: {
      1: {
        trapName: 'Self-Serving Theft',
        whyTempting: 'None.',
        refutation: 'Violates the core rule against selfish motive.',
      },
      2: {
        trapName: 'Malicious Slander',
        whyTempting: 'None.',
        refutation: 'Driven by malice, never upāya.',
      },
      0: {
        trapName: 'Callous Convenience',
        whyTempting: 'None.',
        refutation: 'Pure convenience without life-saving necessity.',
      },
    },
  },
  {
    id: 'ppm-q-209',
    number: 209,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Bodhisattvas Accepting Rebirth in Hell Out of Compassion?',
    sourceAnchor: 'Aṣṭasāhasrikā; Upāyakauśalya; Vimalakīrti',
    stem: 'When Mahāyāna texts praise Bodhisattvas willing to enter even hell realms to rescue suffering beings, how does their experience inside hell differ fundamentally from ordinary karmic hell-beings?',
    options: [
        'Bodhisattvas go to hell exclusively as tourists taking notes.',
        'Bodhisattvas forget Buddhism inside hell and suffer helpless terror for trillions of years.',
        'Entering hell out of *praṇidhāna* (compassionate vow) rather than *kleśa-karma*, a realized Bodhisattva experiences no mental torment or hatred—appearing inside hell like a cooling lotus pond or physician transforming beings’ minds toward awakening.',
        'Because hell actually converts Bodhisattvas into demons.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Crucial soteriological distinction: ordinary beings fall into hell propelled by *dveṣa* (hatred) and suffer agonizing bondage; Bodhisattvas enter hell propelled by *mahākaruṇā* and anchored in *śūnyatā*—feeling zero personal fear or malice, cooling hell’s fires with Dharma presence (anticipating Kṣitigarbha).',
    teachingTakeaway:
      'Compare *karmic compulsion* (binds you in misery) with *vow-based entry* (acts freely without mental torment).',
    distractorAnalysis: {
      1: {
        trapName: 'Helpless Amnesia Error',
        whyTempting: 'Traditional rebirth often erases memory.',
        refutation: 'High-bhūmi Bodhisattvas retain *smṛti* and *samprajanya* across transitions.',
      },
      0: {
        trapName: 'Detached Voyeurism',
        whyTempting: 'None.',
        refutation: 'Sole motive is active liberation of tormented beings.',
      },
      3: {
        trapName: 'Corruption Fallacy',
        whyTempting: 'None.',
        refutation: 'Wisdom prevents any relapse into evil.',
      },
    },
  },
  {
    id: 'ppm-q-210',
    number: 210,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Role of the "Great White Ox Cart" in Lotus Ch. 3',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 3',
    stem: 'In the Burning House parable (Lotus Ch. 3), why do the children only come out when promised goat, deer, and ox carts rather than immediately hearing about the Great White Ox Cart?',
    options: [
      'Because absorbed in immature desires inside the burning house, they cannot yet comprehend or value the supreme Ekayāna vehicle—needing familiar, desire-calibrated promises (*upāya*) to escape immediate danger.',
      'Because the Great White Ox Cart hadn’t been invented yet.',
      'Because the father wanted to keep the best cart exclusively for himself.',
      'Because goat carts run faster than ox carts through fire.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The parable diagnoses human psychology realistically: beings trapped in conditioned craving won’t abandon immediate distractions for an abstract cosmic vow; *upāya* meets them at their actual developmental horizon first, then bestows the peerless Ekayāna carriage once they’re out of the flames.',
    teachingTakeaway:
      'Upāya starts where the listener *actually stands*, not where the teacher wishes they stood.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Invention Gag',
        whyTempting: 'None.',
        refutation: 'The father possessed boundless jewel-wagons from the very beginning.',
      },
      2: {
        trapName: 'Stingy Father Distortion',
        whyTempting: 'None.',
        refutation: 'The father literally gives *every child* an identical supreme white-ox cart.',
      },
      3: {
        trapName: 'Physical Speed Literalism',
        whyTempting: 'None.',
        refutation: 'The children run out *on foot*—the carts wait outside the gate!',
      },
    },
  },
  {
    id: 'ppm-q-211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'What Does the Physician Parable (Ch. 16) Symbolize?',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 16 (Tathāgatāyuṣpramāṇa)',
    stem: 'In Chapter 16’s Parable of the Skilled Physician, why do some of the physician’s poisoned sons refuse to drink the antidote while the physician is standing right beside them?',
    options: [
        'Because the antidote tasted unpleasantly sour.',
        'Because the physician forgot to pack water.',
        'Because the neighbors threatened them not to drink it.',
        'Because the poison made them lose their minds (*cittavibhrama*), and trusting their father’s constant presence bred complacency ("he’ll always be here to fix us later")—so only news of his distant "death" shocks them into taking the medicine.',
      ],
    correctIndex: 3,
    correctExplanation:
      'The physician leaves for another country and sends a messenger announcing his death; grief-stricken and suddenly aware they have no permanent external crutch, the sons remember the medicine and drink it—whereupon the father returns alive! Thus Śākyamuni’s *parinirvāṇa* is *upāya* curing spiritual laziness.',
    teachingTakeaway:
      'Notice the psychology of Ch. 16: permanent visible presence breeds *take-it-for-granted procrastination*; apparent departure sparks *urgent practice*!',
    distractorAnalysis: {
      0: {
        trapName: 'Taste Literalism',
        whyTempting: 'Wait—the text actually notes the medicine had good color, fragrance, and flavor, yet deeply poisoned sons rejected it while lightly poisoned ones drank it immediately!',
        refutation: 'The refusal was due to deep mental delusion (*poisoned perception*), not bitter medicine.',
      },
      1: {
        trapName: 'Logistics Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'External Interference Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-212',
    number: 212,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Meaning of "No Extinction" vs. Impermanence in Lotus Ch. 16',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 16',
    stem: 'Does Chapter 16 of the Lotus Sūtra contradict the fundamental Buddhist mark of impermanence (*anitya*) by describing the Tathāgata’s lifespan as "immeasurable" (*apramāṇa*)?',
    options: [
        'Yes, it rejects impermanence completely and teaches every physical stone is eternal.',
        'No: Sanskrit *apramāṇa* literally means "immeasurable/incalculable" (countless kalpas) rather than metaphysical eternalism—and reflects the non-extinguishable *Dharmakāya* / awakened compassion continuing across cosmic cycles while conditioned bodies still display birth and passing.',
        'Yes, because Śākyamuni declared the Four Noble Truths obsolete in Ch. 16.',
        'No, because the lifespan is strictly eighty-five years instead of eighty.',
      ],
    correctIndex: 1,
    correctExplanation:
      'A crucial linguistic check: in Sanskrit, *tathāgatāyuṣpramāṇa* uses *apramāṇa / asaṃkhyeya* ("immeasurably long," countless myriads of kalpas) alongside "constantly abiding (*sadā sthita*) on Vulture Peak"—balancing boundless awakened presence (*Dharmakāya/Saṃbhogakāya* continuity) without turning Śākyamuni’s fleshly body into a static Vedic substance.',
    teachingTakeaway:
      'Check Sanskrit before leaping to Western "eternity": *apramāṇa* = beyond human arithmetic, grounded in *tathatā*, not an eternalist substance-soul.',
    distractorAnalysis: {
      0: {
        trapName: 'Material Eternalism Error',
        whyTempting: 'None.',
        refutation: 'Conditioned world-systems still burn at the end of kalpas in Ch. 16.',
      },
      2: {
        trapName: 'Doctrinal Abandonment Fallacy',
        whyTempting: 'None.',
        refutation: 'Ch. 16 upholds Dharma continuity rather than abandoning the Four Truths.',
      },
      3: {
        trapName: 'Trivial Arithmetic Swap',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-213',
    number: 213,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why Five Obstacles (Pañcāvaraṇa) Are Raised Against the Nāga Princess',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 12',
    stem: 'When Śāriputra objects in Lotus Ch. 12 that the eight-year-old Nāga Princess cannot swiftly attain Buddhahood because of the traditional "five obstacles" (*pañcāvaraṇa*—unable to become Brahmā, Śakra, Māra, Cakravartin, or Buddha in a female body), what does her instant fulfillment demonstrate—and what ambiguity remains?',
    options: [
      'She agrees with Śāriputra and retires to wait fifty thousand lifetimes.',
      'She proves youth, non-human species (nāga), and past female status cannot block immediate Buddhahood by instantaneously offering her priceless jewel, transforming into a male Bodhisattva, and attaining Buddhahood in the southern world Vimalā—yet the narrative’s rapid sex-change still leaves gender-form conventions intact compared to Vimalakīrti Ch. 7.',
      'She transforms Śāriputra into a dragon instead.',
      'She denies that any Buddha ever existed in the southern direction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lotus Ch. 12 delivers an electrifying shock to Śāriputra’s timeline ("Wait three *asaṃkhyeya* kalpas in a male body!") by showing instant *samyaksaṃbodhi* faster than offering a jewel—yet still stages a lightning transformation into male form, unlike Vimalakīrti’s Goddess who leaves gender marks empty without converting.',
    teachingTakeaway:
      'Scholarly nuance at its best: celebrate Lotus Ch. 12’s radical *soteriological speed and inclusivity*, while honestly noting Vimalakīrti Ch. 7’s sharper *deconstruction of the male-body requirement*.',
    distractorAnalysis: {
      0: {
        trapName: 'Passive Submission Error',
        whyTempting: 'None.',
        refutation: 'She immediately confutes Śāriputra and achieves Buddhahood right before the assembly!',
      },
      2: {
        trapName: 'Swapped Episode Confusion',
        whyTempting: 'Mixes Vimalakīrti’s Goddess swapping Śāriputra’s body!',
        refutation: 'In Vimalakīrti, the Goddess swaps Śāriputra into a female form; in Lotus Ch. 12, the Nāga Princess turns male herself.',
      },
      3: {
        trapName: 'Directional Denial Error',
        whyTempting: 'None.',
        refutation: 'She specifically manifests Buddhahood in the *southern* Pure Land Vimalā ("Spotless").',
      },
    },
  },
  {
    id: 'ppm-q-214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Critique of Rāhula on "Going Forth" Benefits',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Śrāvaka)',
    stem: 'In Chapter 3, when the Buddha’s son Rāhula praises the worldly and spiritual privileges of monastic renunciation (*pravrajyā*) to Licchavi youths, how does Vimalakīrti correct him?',
    options: [
        'He scolds Rāhula for leaving his royal palace in Kapilavastu.',
        'He denies Rāhula was Śākyamuni’s son.',
        'He insists monks should charge Licchavi youths tuition fees.',
        'He warns Rāhula not to frame renunciation in terms of "rewards/benefits" (*anuśaṃsa*)—because true going forth is unconditioned (*asaṃskṛta*), transcending transactional calculation of gains.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Vimalakīrti points out that speaking of the "profits/advantages of going forth" keeps the mind inside worldly cost-benefit calculation; real *pravrajyā* enters the unconditioned (*asaṃskṛta*) where seeking personal advantage drops away completely.',
    teachingTakeaway:
      'Look at the subtle psychology: even praising spirituality for "all the perks it gives you" covertly reinforces egoistic transaction!',
    distractorAnalysis: {
      0: {
        trapName: 'Domestic Regret Fabrication',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti honors true renunciation deeply.',
      },
      2: {
        trapName: 'Commercial Inversion',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Biographical Denial',
        whyTempting: 'None.',
        refutation: 'Rāhula’s lineage as the Buddha’s son is acknowledged openly.',
      },
    },
  },
  {
    id: 'ppm-q-215',
    number: 215,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'The Bodhisattva’s "True Family" (Mother, Father, Companion) in Ch. 8',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 8 (Tathāgatagotra)',
    stem: 'In Chapter 8 of the Vimalakīrtinirdeśa, when Vimalakīrti is praised as a householder who maintains a pure spiritual family, how does he allegorize his "mother," "father," "companions," and "wife"?',
    options: [
        'Prajñāpāramitā is the Bodhisattva’s mother, Upāya-kauśalya is the father, Dharma-joy (*dharmarati*) is the wife, compassion and friendliness are the daughters, and truth/honesty are the sons.',
        'He lists his biological Licchavi genealogy back ten generations.',
        'He claims monks should adopt pet tigers as spiritual companions.',
        'He says family metaphors are prohibited in Buddhism.',
      ],
    correctIndex: 0,
    correctExplanation:
      'In luminous poetic verses (Ch. 8), Vimalakīrti transforms domestic kinship into spiritual qualities: **Wisdom (Mother) + Skillful Means (Father)** give birth to the awakened leader, joined by Dharma-joy (wife), loving-kindness (daughters), and truthfulness (sons)—making even the household empty of possessive domesticity.',
    teachingTakeaway:
      'Notice the iconic Indian Mahāyāna parentage formula right here in Vimalakīrti Ch. 8: **Prajñāpāramitā (Mother) + Upāya (Father) = Birth of the Buddha/Bodhisattva**!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Genealogy Error',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti explicitly transforms kinship terms into Prajñāpāramitā virtues.',
      },
      2: {
        trapName: 'Absurd Bestiary',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Metaphor Ban Fabrication',
        whyTempting: 'None.',
        refutation: 'Mahāyāna sūtras burst with family metaphors (*buddhaputra*, *buddhamātā*).',
      },
    },
  },
  {
    id: 'ppm-q-216',
    number: 216,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'How Vimalakīrti Ch. 5 Uses Māyā/Body Similes Without Self-Hatred',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 2 & Ch. 5',
    stem: 'In Chapter 2, Vimalakīrti describes the human body as "a clump of foam, a bubble, a mirage, a banana-tree trunk, a dream, a shadow, an echo" to inspire detachment—yet in Chapter 5, he uses his own sick body for compassionate teaching. How do those two passages cohere?',
    options: [
        'They don’t—Chapter 2 demands hating the body while Chapter 5 worships physical health.',
        'Vimalakīrti cured himself permanently between Chapter 2 and Chapter 5.',
        'Seeing the body as fragile and empty of *svabhāva* (Ch. 2) frees the Bodhisattva from vain bodily narcissism and death-terror, enabling them to transform even bodily illness into an altruistic instrument of *upāya* (Ch. 5) rather than craving or loathing flesh.',
        'Chapter 2 refers to human bodies while Chapter 5 refers to iron statues.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Vimalakīrti’s Ch. 2 verse ("this body is like foam... therefore seek the *Buddhakāya* / *Dharmakāya*") deconstructs vain bodily clinging without falling into dualistic self-loathing: once the body isn’t idolized as "me," fragility itself becomes the bridge of shared empathy in Ch. 5.',
    teachingTakeaway:
      'Detach from *narcissism* (Ch. 2) so vulnerability becomes *compassion* (Ch. 5)—that’s non-dual embodiment!',
    distractorAnalysis: {
      0: {
        trapName: 'Ascetic Self-Hatred Trap',
        whyTempting: 'Foam/bubble metaphors sound harsh.',
        refutation: 'Used to turn attachment toward the *Dharmakāya* ("body of wisdom and liberation"), never self-hatred.',
      },
      3: {
        trapName: 'Object Swap',
        whyTempting: 'None.',
        refutation: 'Both chapters address human conditioned embodiment.',
      },
      1: {
        trapName: 'Chronological Misreading',
        whyTempting: 'None.',
        refutation: 'Ch. 2 introduces *why* Vimalakīrti falls sick in Vaiśālī, setting up Mañjuśrī’s bedside visit in Ch. 5.',
      },
    },
  },
  {
    id: 'ppm-q-217',
    number: 217,
    tier: 'Basic',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Meaning of "Avataṃsaka"',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra Title',
    stem: 'What does the Sanskrit title *Buddhāvataṃsaka* (Chinese *Huayan* 華嚴) literally signify?',
    options: [
      '"Manual of Eightfold Breath Control"',
      '"Iron Fortress of Monastic Discipline"',
      '"Collected Debates of Vaiśālī"',
      '"Flower Garland / Flower Ornament of the Buddhas"—symbolizing the myriad virtues, Bodhisattva practices, and cosmic realms adorning Buddhahood as one vast radiant wreath.',
    ],
    correctIndex: 3,
    correctExplanation:
      '*Avataṃsaka* means a garland, wreath, or floral ornament: the vast composite scripture adorns the awakened Buddha-mind like an intricate multi-floral garland where every flower (practice, world, Bodhisattva) enhances the whole.',
    teachingTakeaway:
      'Notice how *Buddhāvataṃsaka* ("Flower Garland of Buddhas") captures multiplicity-in-beauty: a garland isn’t one single giant petal, it’s countless distinct flowers woven together!',
    distractorAnalysis: {
      1: {
        trapName: 'Fortress Fabrication',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'History Misattribution',
        whyTempting: 'Second Council occurred at Vaiśālī.',
        refutation: 'Unrelated to Avataṃsaka.',
      },
      0: {
        trapName: 'Breath-Manual Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Why Sudhana Learns Even From Non-Monastic & Fierce Guides',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (King Anala, Vasumitrā, Maritime Captain Vaira, etc.)',
    stem: 'In the Gaṇḍavyūha, when Sudhana visits King Anala—who appears surrounded by fierce executioners punishing criminals with terrifying illusion-spectacles—what does King Anala reveal to horrified Sudhana?',
    options: [
      'That terrorizing citizens physically is the fastest way to teach ethics.',
      'That the punishments are magical illusory projections (*nirmāṇa*) conjured out of compassion to shock hardened wrongdoers away from destructive crimes without harming a single real sentient being—teaching Sudhana the fearless, compassionate *upāya* of "illusion-like governance."',
      'That King Anala actually failed the Bodhisattva path and got fired.',
      'That Sudhana should join the royal army immediately.',
    ],
    correctIndex: 1,
    correctExplanation:
      'King Anala initially horrifies Sudhana with apparent brutality, until revealing through cosmic vision that the torturers and victims are empty magical illusions (*māyā*) staged solely to deter real murder and greed—a daring narrative testing Sudhana against surface-level moral judgment.',
    teachingTakeaway:
      'Notice how Gaṇḍavyūha uses *shocking appearances* (courtesan Vasumitrā, stern King Anala, proud Brahmin Jayoṣmāyatana walking through fire) to shatter superficial stereotypes of what wisdom looks like.',
    distractorAnalysis: {
      0: {
        trapName: 'Authoritarian Brutality Endorsement',
        whyTempting: 'Surface horror of the palace.',
        refutation: 'The text explicitly emphasizes *zero real beings are injured*—it is a magical hologram-deterrent!',
      },
      2: {
        trapName: 'Failure Misreading',
        whyTempting: 'None.',
        refutation: 'King Anala is an authentic *kalyāṇamitra* on the Bodhisattva path.',
      },
      3: {
        trapName: 'Military Recruitment Error',
        whyTempting: 'None.',
        refutation: 'Sudhana respectfully learns and moves on to the next teacher.',
      },
    },
  },
  {
    id: 'ppm-q-219',
    number: 219,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'How Vairocana’s Light Rays Function in Avataṃsaka',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Light-Emission / Brahmajāla-like cosmic passages)',
    stem: 'Throughout the Avataṃsaka Sūtra, what do the countless multi-colored light rays radiating from Vairocana’s knees, feet, hands, chest, and crown symbolize epistemologically and soteriologically?',
    options: [
        'They indicate Vairocana suffered from bodily fever.',
        'They symbolize literal laser weapons destroying non-Buddhist cities.',
        'Every dimension of awakened embodiment—from humble footsteps (soles of feet) to contemplative wisdom (crown)—simultaneously illuminates and awakens beings across all ten directions according to their receptivity.',
        'They prove light travels faster than sound in ancient Sanskrit.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Before each major Avataṃsaka assembly, Vairocana radiates light from a progressively higher anatomical locus (feet → knees → abdomen → chest → brow → crown), signaling ascending stages of teaching (*faith, dwelling, conduct, dedication, bhūmis*) reaching all corners of the cosmos.',
    teachingTakeaway:
      'Even the *body-part sequence* of light rays in the Avataṃsaka tracks the upward climb of the Bodhisattva curriculum!',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Weaponry Distortion',
        whyTempting: 'None.',
        refutation: 'Light rays always heal, soothe, and awaken.',
      },
      0: {
        trapName: 'Pathological Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Modern Physics Concordism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-220',
    number: 220,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Avataṃsaka vs. Prajñāpāramitā: Positive vs. Negative Registers of Emptiness',
    sourceAnchor: 'Comparative Sūtra Philosophy (Aṣṭasāhasrikā vs. Avataṃsaka)',
    stem: 'Which formulation best captures the philosophical relationship between early *Prajñāpāramitā* (e.g., Diamond & Heart Sūtras) and the *Avataṃsaka / Gaṇḍavyūha* corpus?',
    options: [
        'While Prajñāpāramitā operates primarily in a *critical-apophatic* register—stripping away *svabhāva* through systematic negation—Avataṃsaka unfolds the *constructive-visionary* corollary of that very emptiness: unobstructed mutual interpenetration across the luminous Dharmadhātu.',
        'Avataṃsaka was composed before the historical Buddha as a Hindu epic.',
        'Prajñāpāramitā teaches compassion while Avataṃsaka teaches only solitary selfishness.',
        'Avataṃsaka rejects Prajñāpāramitā’s emptiness and restores Sarvāstivāda essentialism.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Removing impermeable *svabhāva*-walls can be stated *negatively* ("A lacks own-being; form is emptiness") or *positively* ("A depends on and mirrors the whole cosmos; one dust mote reflects all Buddha-lands"). Prajñāpāramitā provides the razor; Avataṃsaka reveals the holographic mandala left standing once walls fall.',
    teachingTakeaway:
      'Hold Suite 09’s twin wings together: **Prajñāpāramitā** = negative clearing of false borders; **Avataṃsaka** = positive holographic splendor of borderless interdependence.',
    distractorAnalysis: {
      3: {
        trapName: 'False Ontological Regression',
        whyTempting: 'Avataṃsaka uses rich positive imagery ("jewels," "towers").',
        refutation: 'Avataṃsaka explicitly asserts all phenomena are dream-like, empty, and without *svabhāva*—that is *why* jewels reflect without obstruction!',
      },
      2: {
        trapName: 'Compassion Inversion',
        whyTempting: 'None.',
        refutation: 'Samantabhadra’s vows and 53 teachers are intensely relational and compassionate.',
      },
      1: {
        trapName: 'Pre-Buddhist Misattribution',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-221',
    number: 221,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Who Are Amitābha’s Two Chief Bodhisattva Attendants?',
    sourceAnchor: 'Larger & Smaller Sukhāvatīvyūha; Contemplation Sūtra',
    stem: 'In Pure Land iconography and sūtra assemblies, which two great Bodhisattvas stand flanking Amitābha in Sukhāvatī—eventually succeeding him in cosmic teaching?',
    options: [
      'Avalokiteśvara (Great Compassion) and Mahāsthāmaprāpta (Great Wisdom/Power)',
      'Mañjuśrī and Samantabhadra',
      'Śāriputra and Maudgalyāyana',
      'Vimalakīrti and Subhūti',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Vairocana is flanked by Mañjuśrī and Samantabhadra in the Avataṃsaka, Amitābha in Sukhāvatī is flanked by **Avalokiteśvara** (Guanyin/Chenrezig) and **Mahāsthāmaprāpta** (Dashizhi)—the "Three Saints of the Western Pure Land."',
    teachingTakeaway:
      'Keep the two grand Mahāyāna triads distinct: **Western Pure Land** = Amitābha + Avalokiteśvara + Mahāsthāmaprāpta; **Avataṃsaka** = Vairocana + Mañjuśrī + Samantabhadra.',
    distractorAnalysis: {
      1: {
        trapName: 'Avataṃsaka Triad Swap',
        whyTempting: 'Equally famous Mahāyāna trio.',
        refutation: 'Mañjuśrī and Samantabhadra flank Vairocana/Śākyamuni, not Amitābha in Sukhāvatī.',
      },
      2: {
        trapName: 'Nikāya Arhat Pair Swap',
        whyTempting: 'Śāriputra and Maudgalyāyana flank historical Śākyamuni in early iconography.',
        refutation: 'Not Amitābha’s Sukhāvatī attendants.',
      },
      3: {
        trapName: 'Text-Character Scramble',
        whyTempting: 'Famous Suite 09 names.',
        refutation: 'Never paired as Sukhāvatī attendants.',
      },
    },
  },
  {
    id: 'ppm-q-222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'Why Sukhāvatī Has No Lower Realms (Vows 1–2)',
    sourceAnchor: 'Larger Sukhāvatīvyūha Sūtra (Vows 1–2)',
    stem: 'What do the very first vows of Dharmākara in the Larger Sukhāvatīvyūha guarantee regarding the inhabitants of Sukhāvatī?',
    options: [
        'Everyone in Sukhāvatī becomes an animal for five days first.',
        'Only warriors born on elephants may enter.',
        'There are no hells, hungry ghosts, or animal realms in that land—and once born there, beings never fall back into those three miserable destinies (*apāya*).',
        'Inhabitants are permanently forbidden from ever leaving Sukhāvatī to help others.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Vows 1 and 2 establish an *apāya*-free sanctuary: not even the *names* of hell, pretas, or animal suffering exist there, removing the constant dread of karmic backsliding so beings focus cleanly on awakening.',
    teachingTakeaway:
      'And note Vow 22–23: once advanced in Sukhāvatī, Bodhisattvas *freely fly out* to ten-direction worlds to serve Buddhas and rescue beings—never locked inside!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Reversal',
        whyTempting: 'None.',
        refutation: 'Explicitly *eliminates* lower realms.',
      },
      1: {
        trapName: 'Militaristic Fantasy',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Prison-Paradise Myth',
        whyTempting: 'Assumes Pure Land is a static final destination.',
        refutation: 'Bodhisattvas in Sukhāvatī travel across infinite worlds offering service (and return as compassionate guides).',
      },
    },
  },
  {
    id: 'ppm-q-223',
    number: 223,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Why Dharmakāya Cannot Be Seen by Physical Eyes',
    sourceAnchor: 'Suvarṇaprabhāsottama Ch. 3; Vajracchedikā §26',
    stem: 'In Trikāya buddhology, why cannot ordinary human senses perceive the *Dharmakāya* directly, whereas they *can* perceive the *Nirmāṇakāya*?',
    options: [
        'Because Dharmakāya hides behind thick clouds above Mount Meru.',
        'Because sensory eyes are conditioned to apprehend localized, bounded material forms (*rūpa*), whereas Dharmakāya is non-conceptual, unconditioned *tathatā* devoid of shape or color—perceived only by non-dual *prajñā* (*dharmacakṣus*).',
        'Because Dharmakāya refuses to exist inside human history.',
        'Because Nirmāṇakāya is more real than Dharmakāya.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Ordinary perception operates dualistically through sense-organs seizing delimited objects. *Dharmakāya* lacks spatial boundary or sensory marks (*alakṣaṇa*); thus Nirmāṇakāya acts as a compassionate bridge matching ordinary karmic senses while pointing inward toward *dharmatā*-insight.',
    teachingTakeaway:
      'Keep the epistemic match clean: **physical eye** → Nirmāṇakāya; **pure Bodhisattva vision** → Saṃbhogakāya; **non-dual wisdom** → Dharmakāya.',
    distractorAnalysis: {
      0: {
        trapName: 'Mythic Cloud Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Two-World Separation',
        whyTempting: 'Treats Dharmakāya as absent from the world.',
        refutation: 'Dharmakāya pervades all phenomena non-dually as their true empty nature—it simply isn’t a separate sensory object.',
      },
      3: {
        trapName: 'Inverted Priority',
        whyTempting: 'None.',
        refutation: 'Nirmāṇakāya is a skillful expression *grounded* in Dharmakāya.',
      },
    },
  },
  {
    id: 'ppm-q-224',
    number: 224,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'How Pure Land & Vimalakīrti Complement Each Other ("Western Pure Land" vs. "Mind-Purified Sahā")',
    sourceAnchor: 'Larger Sukhāvatīvyūha vs. Vimalakīrtinirdeśa Ch. 1',
    stem: 'What classic Indian and East Asian hermeneutical synthesis resolves the apparent tension between *Sukhāvatīvyūha* (seeking birth in a pure realm "a hundred thousand koṭis of Buddha-fields to the west") and *Vimalakīrti Ch. 1* ("as the mind is pure, so is the Buddha-field right here")?',
    options: [
        'Either Vimalakīrti is right or Sukhāvatī is right; no Buddhist thinker ever held both together.',
        'Vimalakīrti secretly rejected all pure Buddha-fields.',
        'Sukhāvatī actually sits geographically inside Vaiśālī.',
        'Conditioned beings whose minds remain disturbed by greed and suffering benefit from *upāya* aspiration toward an external pure training-field (Sukhāvatī), yet realizing the emptiness of both "here" and "there" reveals that Sukhāvatī and purified Sahā share the same non-dual *Dharmadhātu* (*cittapariśuddhi*).',
      ],
    correctIndex: 3,
    correctExplanation:
      'Rather than warring, the two approaches track the Two Truths and developmental readiness: conventionally, seeking an ideal pure Buddha-field (*upāya*) supports fragile beginners, while non-dually (already hinted in *Pratyutpanna Samādhi* and Ch. 12 of *Vimalakīrti*!), purifying the mind discloses pure lands everywhere.',
    teachingTakeaway:
      'Remember **Vimalakīrti Ch. 1** ("mind pure = field pure") + **Pratyutpanna** ("Buddhas don’t come, I don’t go") + **Sukhāvatī** (compassionate training realm): together they balance *immanence* and *transcendent pedagogy*!',
    distractorAnalysis: {
      0: {
        trapName: 'Artificial Binary Polarization',
        whyTempting: 'Chan vs. Pure Land stereotypes later exaggerated this split.',
        refutation: 'In India and across East Asian "dual practice" (Chan–Jingtu), masters continually integrated both.',
      },
      2: {
        trapName: 'Geographic Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Anti-Pure-Land Fabrication',
        whyTempting: 'Ch. 1 stresses present mind-purification.',
        refutation: 'Vimalakīrti Ch. 12 literally celebrates Akṣobhya’s pure land Abhirati!',
      },
    },
  },
  {
    id: 'ppm-q-225',
    number: 225,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Role of Gandhāra & Mathurā in Early Mahāyāna Art & Texts',
    sourceAnchor: 'Kuṣāṇa Period Epigraphy & Manuscript Finds',
    stem: 'What does comparing Kuṣāṇa-era Buddhist inscriptions from Mathurā and Gandhāra (1st–3rd c. CE) with surviving texts reveal about early Bodhisattva imagery?',
    options: [
      'Gandhāran sculptors refused to carve Buddha images.',
      'Kuṣāṇa statues exclusively depict Samantabhadra and Vimalakīrti.',
      'Early Kuṣāṇa statues labeled "Bodhisattva" overwhelmingly depict *Siddhārtha Gautama before enlightenment* (or Maitreya), confirming that explicit epigraphic Mahāyāna cult-institutions remained rare or unmarked in public stone until the 4th–5th c. CE.',
      'All Mathurā inscriptions mention the Heart Sūtra.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Art historians and epigraphers (e.g., Schopen, Rhi) showed that early Kuṣāṇa images inscribed *Bodhisattva* normally represented pre-awakening Śākyamuni or Maitreya—not yet the full pantheon of *Mahāyāna* inscriptions seen from the Gupta era onward.',
    teachingTakeaway:
      'Even the word "Bodhisattva" on a 2nd-century Mathurā statue doesn’t automatically prove Mahāyāna patronage—always check whether it denotes pre-enlightenment Śākyamuni!',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Pantheon',
        whyTempting: 'Assumes mature iconography existed from 50 CE.',
        refutation: 'Vimalakīrti and Samantabhadra iconography surges slightly later.',
      },
      0: {
        trapName: 'Aniconic Exclusivism Error',
        whyTempting: 'Earlier Sāñcī/Bhārhut were aniconic.',
        refutation: 'Gandhāra and Mathurā in the Kuṣāṇa era produced the *explosion* of anthropomorphic Buddha statues!',
      },
      3: {
        trapName: 'Textual Anachronism',
        whyTempting: 'None.',
        refutation: 'Heart Sūtra is centuries later.',
      },
    },
  },
  {
    id: 'ppm-q-226',
    number: 226,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Meaning of *Prajñāpāramitā* as "Neither Grasped Nor Abandoned"',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1, 8; Ratnaguṇasaṃcayagāthā',
    stem: 'In the *Ratnaguṇasaṃcayagāthā*, why is a Bodhisattva training in Prajñāpāramitā compared to a person skillfully holding a glowing torch—neither dropping it into the mud nor clutching the burning end?',
    options: [
        'Training in emptiness must avoid both cynical neglect of ethical/meditative practice (dropping the torch) and essentialist reification of concepts/attainment (grabbing the flame).',
        'Because monks used torches to hunt wild boars at night.',
        'Because wisdom physically burns anyone who reads Sanskrit aloud.',
        'Because only fire-worshippers can realize *śūnyatā*.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Prajñāpāramitā walks a razor’s edge: engage the path vigorously without clinging to dharmas as solid entities, and relinquish conceptual grasping without abandoning compassionate practice.',
    teachingTakeaway:
      'Two failures, one cure: neither drop the practice (nihilism) nor clutch the flame of conceptual pride (essentialism).',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Magical Curse Myth',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Vedic Agni Intrusion',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-227',
    number: 227,
    tier: 'Expert',
    subfield: 'prajnaparamita-core',
    topic: 'Why Subhūti’s "Unborn Dharmas" Do Not Contradict Conventional Causality',
    sourceAnchor: 'Aṣṭasāhasrikā Ch. 1–2, 22',
    stem: 'When Aṣṭasāhasrikā insists that dharmas are *anutpanna* ("unborn / non-arisen"), how does that ontological claim coexist with the Buddha’s affirmation of karma and dependent origination?',
    options: [
        'It doesn’t—karma was abandoned in favor of pure predestination.',
        'Only mental events arise; physical things never arise conventionally.',
        'Non-arising applies solely to the rainy season.',
        '*Anutpāda* denies *intrinsic* arising (*svabhāva-utpāda*—a new self-existent substance popping into being from itself or an independent cause), whereas *pratītyasamutpāda* describes *dependent* conventional emergence—so dependent arising *is* intrinsic non-arising.',
      ],
    correctIndex: 3,
    correctExplanation:
      'If something truly possessed *svabhāva*, it could neither be produced by conditions nor perish—and nothing arises *independently*. Thus *pratītyasamutpāda* (arising solely in mutual dependence) entails *svabhāva-anutpāda* (non-arising of own-being), preserving conventional karmic efficacy cleanly.',
    teachingTakeaway:
      'Notice the equation: **Dependent arising** = **Intrinsic non-arising**. That single bridge connects Suite 09 directly to Nāgārjuna (Suite 10)!',
    distractorAnalysis: {
      0: {
        trapName: 'Fatalist Predestination Error',
        whyTempting: 'None.',
        refutation: 'Buddhism consistently rejects *niyativāda* (fatalism).',
      },
      1: {
        trapName: 'Dualistic Split',
        whyTempting: 'Imports mind/matter dualism.',
        refutation: 'Both mental and physical dharmas are equally empty of intrinsic arising.',
      },
      2: {
        trapName: 'Seasonal Joke',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'bodhicitta-paramitas',
    topic: 'Four Immeasurables Infused With Emptiness',
    sourceAnchor: 'Aṣṭasāhasrikā; Vimalakīrti Ch. 7; Daśabhūmika (3rd Bhūmi)',
    stem: 'In Vimalakīrti Ch. 7 and Prajñāpāramitā texts, how are the classical *Four Brahmavihāras* (loving-kindness, compassion, sympathetic joy, equanimity) transformed from subtle *rūpa-brahma* meditation states into Mahāyāna Bodhisattva practice?',
    options: [
        'They are chanted only before royal weddings.',
        'They are practiced *without apprehending* (*anupalambha*) a substantial giver or sentient being—converting limited "object-focused" friendliness (*sattvālambana*) into "non-referential/dharma-and-objectless" great compassion (*anālambana-mahākaruṇā*).',
        'Equanimity (*upekṣā*) replaces compassion so Bodhisattvas stop helping anyone.',
        'They are restricted exclusively to loving one’s monastic preceptor.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Traditional commentators classify Mahāyāna compassion across three tiers: (1) *sattvālambana* (directed at suffering beings), (2) *dharmālambana* (seeing beings as empty aggregates), and (3) *anālambana* (spontaneous objectless compassion inseparable from emptiness)—explicitly taught by Vimalakīrti to Mañjuśrī in Ch. 7!',
    teachingTakeaway:
      'Look up Vimalakīrti Ch. 7’s famous opening dialogue with Mañjuśrī on *how a Bodhisattva regards sentient beings*—it directly yields *anālambana-mahākaruṇā*!',
    distractorAnalysis: {
      3: {
        trapName: 'Parochial Narrowing',
        whyTempting: 'None.',
        refutation: 'Brahmavihāras are boundless across all directions.',
      },
      2: {
        trapName: 'Indifference Confusion',
        whyTempting: 'English "equanimity" sounds cold.',
        refutation: 'Buddhist *upekṣā* removes selfish bias (*rāga/dveṣa*) so compassion flows evenly to friends and enemies.',
      },
      0: {
        trapName: 'Ceremonial Trivialization',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-229',
    number: 229,
    tier: 'Advanced',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Pāramitās Cannot Be Ranked as Mutually Exclusive',
    sourceAnchor: 'Daśabhūmika Sūtra; Pañcaviṃśatisāhasrikā',
    stem: 'Although each of the ten bhūmis in the *Daśabhūmika Sūtra* foregrounds one particular pāramitā (1st *dāna*, 2nd *śīla*, ..., 6th *prajñā*, ..., 10th *jñāna*), what safeguard prevents practitioners from neglecting the remaining nine at any stage?',
    options: [
      'Wait until the 6th bhūmi before learning moral discipline or generosity.',
      'The sūtra explicitly states that *all ten pāramitās* are cultivated at *every single bhūmi*—each stage merely emphasizes one perfection as its characteristic leading edge (*adhikāra*), while wisdom and ethics mutually sustain one another throughout.',
      'Once you pass the 1st bhūmi, you stop practicing generosity forever.',
      'Only the 10th bhūmi matters; stages 1–9 are optional.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as a symphony highlights strings in one movement without silencing brass forever, every bhūmi cultivates all ten perfections simultaneously while bringing one perfection to dazzling prominence (*atireka*).',
    teachingTakeaway:
      'Crucial caveat on the Daśabhūmika chart: "emphasis" (*pradhāna*) ≠ "exclusivity." You don’t graduate *out* of generosity or ethics!',
    distractorAnalysis: {
      0: {
        trapName: 'Delayed Ethics Hazard',
        whyTempting: 'Mechanical sequentialism.',
        refutation: 'Prajñā and śīla operate from Day One.',
      },
      2: {
        trapName: 'Discarded Ladder Error',
        whyTempting: 'None.',
        refutation: 'Generosity deepens infinitely on higher bhūmis.',
      },
      3: {
        trapName: 'Skipped Stages Myth',
        whyTempting: 'None.',
        refutation: 'All ten unfold organically.',
      },
    },
  },
  {
    id: 'ppm-q-230',
    number: 230,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'The Bodhisattva’s "Great Vows" vs. Craving (Tṛṣṇā)',
    sourceAnchor: 'Aṣṭasāhasrikā; Daśabhūmika (1st Bhūmi 10 Great Vows)',
    stem: 'How does Mahāyāna psychology distinguish a Bodhisattva’s intense *praṇidhāna* ("to stay in the cosmos liberating countless beings until all awaken") from subtle *bhava-tṛṣṇā* (craving for continued existence)?',
    options: [
      'It doesn’t—Bodhisattvas secretly crave cosmic fame.',
      'Because Bodhisattvas want annihilation for everyone else.',
      'Because *praṇidhāna* lasts only five minutes a day.',
      '*Bhava-tṛṣṇā* stems from ego-clinging (*satkāyadṛṣṭi*) wanting "my" continuation and pleasure, whereas *praṇidhāna* is conditioned by emptiness-wisdom (*no fixed self to perpetuate*) and universal compassion—functioning like a reflection answering cries without grasping personal existence.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Early Nikāya critics naturally suspected "vowing to stay in saṃsāra" looked like disguised *bhava-taṇhā* (craving for becoming). Mahāyāna resolves this via *nairātmya*: without *ātma-grāha*, compassionate responsiveness carries zero ego-agenda to possess future lives.',
    teachingTakeaway:
      'Check the root motive every time: **ego-perpetuation** = *bhava-tṛṣṇā*; **selfless responsiveness** = *praṇidhāna*.',
    distractorAnalysis: {
      0: {
        trapName: 'Cynical Ego Projection',
        whyTempting: 'None.',
        refutation: 'Aṣṭasāhasrikā explicitly condemns desiring praise or fame.',
      },
      2: {
        trapName: 'Temporal Trivialization',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Annihilationist Absurdity',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-231',
    number: 231,
    tier: 'Basic',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Role of the *Ten Suchnesses* in Lotus Ch. 2',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 2 (Kumārajīva T262)',
    stem: 'In Kumārajīva’s influential Chapter 2 rendering of the Lotus Sūtra, what famous list encapsulates the "true aspect of all dharmas" (*shixiang* / *dharmatā*) fathomable only between Buddhas?',
    options: [
        'The "Ten Suchnesses" (*nairukti* / *rushi* 如是): such appearance, nature, essence, power, activity, cause, condition, effect, retribution, and ultimate equality from beginning to end',
        'The Ten Commandments of Mount Sinai',
        'The Ten Royal Taxes of Magadha',
        'The Ten Names of Indra’s Charioteer',
      ],
    correctIndex: 0,
    correctExplanation:
      'While Sanskrit manuscripts phrase this passage more compactly around "what, how, like what, of what nature, of what mark..." (*ye ca dharmā yathā ca yādṛśāś ca yāllakṣaṇāś ca*), Kumārajīva’s crystal-clear tenfold rhythm (*xiang, xing, ti, li, zuo, yin, yuan, guo, bao, benmo jiujing deng*) became the philosophical cornerstone of Tiantai *yinian sanqian* ("three thousand realms in a single thought-moment").',
    teachingTakeaway:
      'Recognizing Kumārajīva’s "Ten Suchnesses" links Suite 09’s Lotus Sūtra straight into Suite 15 (Tiantai Zhiyi)!',
    distractorAnalysis: {
      1: {
        trapName: 'Abrahamic Crossover',
        whyTempting: 'Shares "Ten."',
        refutation: 'Unrelated tradition.',
      },
      2: {
        trapName: 'Fiscal Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Mythological Trivia',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why the Lotus Sūtra Praises Copying & Reciting Even One Verse',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 10, 17, 19',
    stem: 'In Chapters 10, 17, and 19 of the Lotus Sūtra, why does even memorizing or rejoicing over *a single four-line stanza* (*ekagāthā*) purify the practitioner’s six sense faculties (*ṣaḍindriya-viśuddhi*)?',
    options: [
        'Because four lines match the four sides of a square table.',
        'Because all lines after line four were accidentally lost in Sanskrit.',
        'Because the Lotus treats every syllable of Ekayāna as holographically carrying the full potency of Buddha-wisdom—democratizing access beyond elites capable of memorizing 100,000-line encyclopedias.',
        'Because reading more than four lines violates monastic humility.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Accessible entry (*ekagāthā*) combined with cosmic potency makes Ekayāna realizable by busy householders and humble learners alike—anticipating later East Asian devotion to the title (*daimoku*) and key verses.',
    teachingTakeaway:
      'Notice the egalitarian intent behind "even one four-line stanza": democratizing supreme wisdom.',
    distractorAnalysis: {
      1: {
        trapName: 'Lost-Text Myth',
        whyTempting: 'None.',
        refutation: 'The full 27/28-chapter text is completely preserved.',
      },
      3: {
        trapName: 'Inverted Anti-Study Rule',
        whyTempting: 'None.',
        refutation: 'The sūtra praises upholding the *entire* scripture too!',
      },
      0: {
        trapName: 'Geometric Joke',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-233',
    number: 233,
    tier: 'Advanced',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Prabhūtaratna’s Vow & Why All Buddhas Must Gather',
    sourceAnchor: 'Saddharmapuṇḍarīka Sūtra, Ch. 11',
    stem: 'What philosophical function does Śākyamuni’s cosmic cleansing of infinite dirty realms (*trizillion Sahā worlds*) in Lotus Ch. 11 serve right before Prabhūtaratna’s stūpa opens?',
    options: [
        'It served solely to frighten Devadatta.',
        'It proves that physical earth can only be walked on by gods.',
        'It indicates Śākyamuni wanted to move his monastery to another galaxy permanently.',
        'As Śākyamuni gathers his countless emanated *Nirmāṇakāya* Buddhas from the ten directions, he purifies the surrounding world-systems into radiant crystal—demonstrating visually that impure lands transform into pure lands once non-dual Buddha-activity converges.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Resonating closely with Vimalakīrti Ch. 1, Śākyamuni transforms vast realms thrice to accommodate his countless emanations—removing gods and humans momentarily to reveal boundless pure unity beneath apparent cosmic division.',
    teachingTakeaway:
      'Look at the shared Mahāyāna grammar across sūtras: **purifying the earth** (Vimalakīrti Ch. 1 & Lotus Ch. 11) dramatizes **Ekayāna / Dharmadhātu unity**!',
    distractorAnalysis: {
      1: {
        trapName: 'Elitist Cosmology',
        whyTempting: 'Gods and humans *are* temporarily relocated to another sphere during the assembly.',
        refutation: 'Relocated purely for spatial capacity during the cosmic Buddha-gathering, not because ordinary beings are despised.',
      },
      2: {
        trapName: 'Permanent Relocation Myth',
        whyTempting: 'None.',
        refutation: 'Sahā returns to normal after the teaching.',
      },
      0: {
        trapName: 'Intimidation Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-234',
    number: 234,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Upāya vs. Lies in Comparative Ethics',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 3; Sutta contrasts (MN 58 Abhayarājakumāra)',
    stem: 'How does the Lotus Sūtra’s defense of *upāya* in Ch. 3 compare with the early Nikāya criterion of right speech (e.g., *Abhayarājakumāra Sutta*, MN 58, requiring speech to be factual, beneficial, and timely)?',
    options: [
      'The Lotus Sūtra rejects MN 58’s concern for listener benefit completely.',
      'Whereas MN 58 strictly insists the Buddha never speaks factually false statements (*abhūta*), Lotus Ch. 3 stretches *beneficial timeliness* to its limit—justifying a provisional promise of three lesser vehicles (*neyārtha*) because it rescues trapped listeners and delivers an infinitely greater reality (*Ekayāna*) afterward.',
      'MN 58 explicitly endorses the Burning House parable verbatim.',
      'Lotus Ch. 3 argues that all human languages are inherently sinful.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Comparing Suite 02 (MN 58: true + beneficial + timely) with Suite 09 (Lotus Ch. 3) illuminates the bold hermeneutical leap of Mahāyāna: *soteriological truthfulness* is evaluated holistically across the entire rescue arc rather than snapshot literalism.',
    teachingTakeaway:
      'A wonderful cross-suite seminar move: compare MN 58’s *two-filter check* with Lotus Ch. 3’s *teleological exceedance rule*.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Priority',
        whyTempting: 'None.',
        refutation: 'Lotus Ch. 3 *maximizes* listener benefit.',
      },
      2: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'MN 58 *does* use a famous child/sharp-stick medical rescue simile!',
        refutation: 'MN 58 uses removing a stick from a baby’s mouth (unpleasant but true/beneficial), *not* the Burning House three-cart lure.',
      },
      3: {
        trapName: 'Linguistic Sinfulness Error',
        whyTempting: 'None.',
        refutation: 'Lotus celebrates preaching Dharma in human speech.',
      },
    },
  },
  {
    id: 'ppm-q-235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'vimalakirti-advaya',
    topic: 'Vimalakīrti’s Rebuke of Śāriputra’s Quiet Forest Sitting',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3',
    stem: 'What paradox does Vimalakīrti offer Śāriputra in Chapter 3 when redefining true meditation (*pratisamlayana*)?',
    options: [
        '"True meditation means running a marathon around Vaiśālī."',
        '"True meditation means sitting cross-legged under a banyan tree for twelve hours without blinking."',
        '"True meditation means neither showing body nor mind in the triple world—yet manifesting ordinary ethical deportment (*īryāpatha*) without abandoning worldly conduct, and attaining cessation without abandoning ordinary appearance."',
        '"True meditation is impossible inside cities."',
      ],
    correctIndex: 2,
    correctExplanation:
      'Finding Śāriputra sitting serenely under a forest tree, Vimalakīrti challenges his assumption that posture + isolation = *dhyāna*. True *pratisamlayana* is non-abiding awareness *within* daily conduct—not hiding from cities in rigid posture.',
    teachingTakeaway:
      'Remember this gem for meditation classes: posture is helpful support, never the essence of *samādhi*!',
    distractorAnalysis: {
      1: {
        trapName: 'Posture Literalism',
        whyTempting: 'That’s literally what Śāriputra was doing!',
        refutation: 'Vimalakīrti specifically *critiques* mistaking sitting under a tree for ultimate meditation.',
      },
      0: {
        trapName: 'Athletic Parody',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Forest Exclusivism',
        whyTempting: 'Echoes *Ugraparipṛcchā*.',
        refutation: 'Vimalakīrti demonstrates non-dual awakening right inside bustling urban Vaiśālī.',
      },
    },
  },
  {
    id: 'ppm-q-236',
    number: 236,
    tier: 'Advanced',
    subfield: 'vimalakirti-advaya',
    topic: 'How Vimalakīrti Treats Subhūti During Alms-Begging',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 3 (Subhūti flashback)',
    stem: 'Why was Subhūti—normally the supreme master of emptiness—stunned into nearly dropping his begging bowl by Vimalakīrti in Chapter 3?',
    options: [
        'Vimalakīrti told Subhūti he may take the offered food *only* if he can recognize that food, giver, recipient, defilements, nirvāṇa, and even the five heinous crimes are all of one empty, non-dual nature—testing whether Subhūti can hold radical emptiness without conventional squeamishness.',
        'Vimalakīrti proved Subhūti didn’t know the Pāli alphabet.',
        'Vimalakīrti refused to give Subhūti any food unless he paid silver.',
        'Vimalakīrti filled Subhūti’s bowl with scorching hot coals.',
      ],
    correctIndex: 0,
    correctExplanation:
      'In a breathtaking tour de force, Vimalakīrti pushes Subhūti’s own emptiness philosophy to dizzying moral-ontological parity: if you truly dwell in *samatā* (equality of all dharmas), take this food seeing Buddha and Māra, pure and impure, as alike empty of *svabhāva*—causing Śākyamuni’s gentle voice from space to reassure panicked Subhūti!',
    teachingTakeaway:
      'Notice the delicious irony: Subhūti preaches emptiness in the Diamond Sūtra, yet in *Vimalakīrti Ch. 3* Vimalakīrti out-Subhūtis Subhūti until Subhūti almost drops his bowl!',
    distractorAnalysis: {
      3: {
        trapName: 'Physical Prank Fabrication',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti offers pure fine almsfood.',
      },
      2: {
        trapName: 'Commercial Invention',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Linguistic Gag',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-237',
    number: 237,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Ten Qualities of Sahā Bodhisattvas (Ch. 10)',
    sourceAnchor: 'Vimalakīrtinirdeśa Sūtra, Ch. 10 (Sugandhakūṭa)',
    stem: 'In Chapter 10, when Bodhisattvas from the ultra-pure fragrant realm Sugandhakūṭa ask why anyone would endure teaching stubborn beings in our messy Sahā world, what astonishing superiority does Śākyamuni reveal about Bodhisattvas practicing *here* in Sahā?',
    options: [
      'One day of compassionate practice in the difficult Sahā world generates vastly more merit and resilience than a hundred thousand kalpas of easy bliss in pure lands—and Sahā Bodhisattvas cultivate ten rare virtues (such as helping the ungrateful and rescuing outcasts) impossible to practice where no suffering exists.',
      'Sahā Bodhisattvas have better physical eyesight than pure-land Bodhisattvas.',
      'Sugandhakūṭa Bodhisattvas are secretly forbidden from entering nirvāṇa.',
      'Our Sahā world is actually physically larger than all other realms combined.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ch. 10 restores tremendous dignity to imperfect historical existence: pure realms lack poverty, hostility, and moral struggle—making virtues like patient forgiveness of enemies and caring for the afflicted *impossible* to forge there. Thus our messy Sahā world is an unmatched crucible of Bodhisattva greatness!',
    teachingTakeaway:
      'Keep this brilliant counterbalance to Pure Land escapism: **Vimalakīrti Ch. 10** proves *one lifetime in messy Sahā* out-trains aeons in spotless paradise!',
    distractorAnalysis: {
      1: {
        trapName: 'Sensory Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Inverted Exclusion',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Cosmological Size Error',
        whyTempting: 'None.',
        refutation: 'Sahā is actually tiny compared to infinite pure realms.',
      },
    },
  },
  {
    id: 'ppm-q-238',
    number: 238,
    tier: 'Intermediate',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Night Goddesses & Non-Buddhist/Lay Teachers in Gaṇḍavyūha',
    sourceAnchor: 'Gaṇḍavyūha Sūtra (Night Goddesses; Bhīṣmottaranirghoṣa)',
    stem: 'In the Gaṇḍavyūha Sūtra, Sudhana learns extensively from a remarkable group of *Night Goddesses* (*rātri-devatās*, such as Vāsantī, Samantagambhīraśrīvimalaprabhā, and Prabhūtā). What philosophical motif do these Night Goddesses embody?',
    options: [
        'Teaching followers to sleep all day and stay awake only for astronomy.',
        'Worshipping darkness as evil dualistic anti-light.',
        'Awakened illumination shining directly *inside the darkness* of ignorance and nocturnal suffering—guiding lost travelers, sailors, and sick beings through the night of saṃsāra.',
        'Forbidding daytime Dharma sermons.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Rather than treating night as evil, the Gaṇḍavyūha’s Night Goddesses transform "night" into the field of radiant compassion—demonstrating that Bodhisattvas awaken beings precisely inside conditions of darkness, confusion, and fear.',
    teachingTakeaway:
      'Note how many of Sudhana’s most profound cosmic teachers in the Gaṇḍavyūha are **female figures** (Night Goddesses, Queen Māyā, Gopā, Lady Āśā, Vasumitrā)!',
    distractorAnalysis: {
      0: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      1: {
        trapName: 'Manichaean Dualism Error',
        whyTempting: 'Light vs. darkness dualism.',
        refutation: 'Avataṃsaka refuses cosmic dualism; darkness becomes the very site of luminous compassionate presence.',
      },
      3: {
        trapName: 'Diurnal Ban Myth',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-239',
    number: 239,
    tier: 'Advanced',
    subfield: 'avatamsaka-interpenetration',
    topic: 'The "Skillful Painter" Verse in Avataṃsaka',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra (Night Goddess / Tuṣita Praise Chapter)',
    stem: 'In the famous Avataṃsaka verse comparing mind (*citta*) to a master painter (*citrakara*) who paints the five skandhas and entire worlds without any solid external creator, what philosophical safeguard preserves non-essentialism in that simile?',
    options: [
        'Claiming the painter is an eternal, unchanging Creator-Ātman standing outside dependent origination.',
        'Recognizing that the painter itself (*citta*) is equally conditioned, momentary, and empty—so neither mind nor painted world possesses substantial *svabhāva*.',
        'Thinking actual oil painting was invented in Tuṣita heaven.',
        'Believing that painted images are more sacred than living beings.',
      ],
    correctIndex: 1,
    correctExplanation:
      'Immediately surrounding the "skilled painter" simile (*cittaṃ hi citrakāravat*), the Avataṃsaka clarifies that *citta* itself is ungraspable, illusory, and lacks fixed location—preventing "mind paints all things" from degenerating into an eternal creator-ego.',
    teachingTakeaway:
      'Check the self-referential guard: the painter too is inside the painting—non-substantial *pratītyasamutpāda* all the way down.',
    distractorAnalysis: {
      0: {
        trapName: 'Theistic Creator Substitution',
        whyTempting: 'A "master painter of worlds" sounds identical to an eternal Creator-Soul (Brahmā/Īśvara).',
        refutation: 'The Avataṃsaka explicitly characterizes mind itself as dependently arisen, momentary, and devoid of any fixed *ātman* or *svabhāva*.',
      },
      2: {
        trapName: 'Art History Absurdity',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Idol Over Life Error',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-240',
    number: 240,
    tier: 'Expert',
    subfield: 'avatamsaka-interpenetration',
    topic: 'Sāgaramudrā vs. Mirror Simile in Huayan/Avataṃsaka',
    sourceAnchor: 'Buddhāvataṃsaka Sūtra; Gaṇḍavyūha',
    stem: 'Why is the *Ocean-Seal* (*sāgaramudrā*) simile in the Avataṃsaka philosophically subtler than a passive flat mirror?',
    options: [
        'Because oceans contain fish whereas mirrors do not.',
        'Because Ocean-Seal Samādhi eliminates all visual perception.',
        'Because mirrors did not exist in ancient India.',
        'Because "seal" (*mudrā*) implies active stamp/imprint alongside mirror-like reflection: the entire dynamic cosmos leaves its interconnected karmic-dharmic imprint effortlessly within still, non-conceptual awareness without disturbing the ocean’s depth.',
      ],
    correctIndex: 3,
    correctExplanation:
      '*Sāgara* (vast ocean) + *mudrā* (royal seal/imprint): unlike a small flat mirror facing only one direction, an ocean reflects the entire sky seamlessly from every wave-free depth while dynamically unifying all rivers—modeling both panoramic clarity and infinite dynamic inclusion.',
    teachingTakeaway:
      'Two metaphors in one compound: **Ocean** (depth + totality) + **Seal** (crisp simultaneous imprint of every phenomenon).',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Literalism',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'False Material History',
        whyTempting: 'None.',
        refutation: 'Polished bronze/copper mirrors (*ādarśa*) are ubiquitous in early Indian Buddhist texts!',
      },
      1: {
        trapName: 'Blank-Mind Confusion',
        whyTempting: 'None.',
        refutation: 'Ocean-Seal Samādhi reflects *everything* vividly.',
      },
    },
  },
  {
    id: 'ppm-q-241',
    number: 241,
    tier: 'Basic',
    subfield: 'pure-land-trikaya',
    topic: 'Meaning of "Sukhāvatī"',
    sourceAnchor: 'Larger & Smaller Sukhāvatīvyūha Sūtras',
    stem: 'What does the Sanskrit word *Sukhāvatī* literally mean, and what is the primary source of "bliss" (*sukha*) in that realm?',
    options: [
      '"Land of Forgetfulness"—where memory of all past lives is erased permanently.',
      '"Golden Market"—named after Silk Road trade wealth.',
      '"Endowed with Bliss/Happiness"—rooted primarily in freedom from the three lower realms, physical pain, and obstacles to hearing Dharma directly from Amitābha toward awakening.',
      '"Eternal Sleep"—where beings rest unconscious forever.',
    ],
    correctIndex: 2,
    correctExplanation:
      '*Sukha* (happiness/ease) + *-vatī* (possessing): in the Smaller Sukhāvatīvyūha, Śākyamuni explicitly explains the realm is called Sukhāvatī because beings there experience no physical or mental suffering (*duḥkha*), only unobstructed joy conducive to awakening (*bodhipakṣika-dharmas*).',
    teachingTakeaway:
      'In Buddhism, *sukha* in Sukhāvatī is **Dharma-ease** (*niḥsaraṇa-sukha* / freedom from dukkha-obstacles), not sensory intoxication.',
    distractorAnalysis: {
      1: {
        trapName: 'Mercantile Translation',
        whyTempting: 'Sukhāvatī has gold and seven jewels.',
        refutation: 'Jewel imagery symbolizes purity and splendor, not commerce.',
      },
      0: {
        trapName: 'Lethe River Confusion',
        whyTempting: 'Greek mythology.',
        refutation: 'Dharmākara’s Vows 5–9 specifically grant inhabitants *knowledge of past lives*, divine eye, and divine ear!',
      },
      3: {
        trapName: 'Unconscious Bliss Error',
        whyTempting: 'None.',
        refutation: 'Inhabitants are alertly practicing Dharma and traveling across ten directions.',
      },
    },
  },
  {
    id: 'ppm-q-242',
    number: 242,
    tier: 'Intermediate',
    subfield: 'pure-land-trikaya',
    topic: 'How Beings in Sukhāvatī Worship Other Buddhas Daily',
    sourceAnchor: 'Smaller Sukhāvatīvyūha Sūtra',
    stem: 'In the Smaller Sukhāvatīvyūha, what daily practice do inhabitants of Sukhāvatī perform every morning before their midday meal that disproves the caricature of Pure Land as isolated escapism?',
    options: [
        'They gather celestial flowers in cloth sacks, fly through the sky across countless Buddha-fields to make offerings to billions of Buddhas across all ten directions, and return to Sukhāvatī to walk in meditation.',
        'They lock all doors and refuse contact with any other universe.',
        'They spend mornings trading jewels with merchants in Rājagṛha.',
        'They sleep until sunset.',
      ],
    correctIndex: 0,
    correctExplanation:
      'A charming, telling detail in the Smaller Sukhāvatīvyūha: every dawn (*kalyam eva*), Sukhāvatī dwellers fly out to honor *billions of Buddhas across other world-systems*, uniting devotional Sukhāvatī residence with cosmopolitan Bodhisattva service.',
    teachingTakeaway:
      'Sukhāvatī is an **intergalactic base camp**, not a walled gated community!',
    distractorAnalysis: {
      1: {
        trapName: 'Isolationist Myth',
        whyTempting: 'Assumes Pure Land means hiding away.',
        refutation: 'Text explicitly describes daily cosmic travel across ten directions.',
      },
      2: {
        trapName: 'Commercial Silliness',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      3: {
        trapName: 'Sloth Caricature',
        whyTempting: 'None.',
        refutation: 'They actively practice walking meditation (*caṅkrama*) and Dharma recollection.',
      },
    },
  },
  {
    id: 'ppm-q-243',
    number: 243,
    tier: 'Advanced',
    subfield: 'pure-land-trikaya',
    topic: 'Why Trikāya Prevents Docetism AND Mortality Reduction',
    sourceAnchor: 'Suvarṇaprabhāsottama Ch. 3; Mahāyāna Buddhology',
    stem: 'Which pair of extreme buddhological errors does the balanced *Trikāya* doctrine simultaneously exclude?',
    options: [
        'Both Sanskrit grammar and Prakrit translation.',
        'Both monastic celibacy and lay generosity.',
        'Both vegetarianism and fasting.',
        'Both *extreme mortalism* (reducing the Buddha solely to an 80-year perishable human frame gone completely at death) and *crude docetism/theism* (either dismissing historical teaching as meaningless illusion or turning Dharmakāya into a personal Creator God).',
      ],
    correctIndex: 3,
    correctExplanation:
      'Trikāya walks a precise buddhological Middle Way: *Nirmāṇakāya* honors historical reality and human teachability; *Saṃbhogakāya* honors transcendent cosmic beauty and pure-land preaching; *Dharmakāya* preserves non-theistic emptiness/suchness.',
    teachingTakeaway:
      'Use Trikāya as a two-sided guardrail: **never reduce Buddha to dead bones** (mortalism), and **never inflate Dharmakāya into an anthropomorphic Creator** (theism).',
    distractorAnalysis: {
      1: {
        trapName: 'Practice Swap',
        whyTempting: 'None.',
        refutation: 'Unrelated to Trikāya.',
      },
      0: {
        trapName: 'Philological Distractor',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
      2: {
        trapName: 'Dietary Distractor',
        whyTempting: 'None.',
        refutation: 'Pure distractor.',
      },
    },
  },
  {
    id: 'ppm-q-244',
    number: 244,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Why "Sukhāvatī Is Empty" Does Not Contradict "Sukhāvatī Helps Beings"',
    sourceAnchor: 'Pratyutpanna Samādhi Sūtra; Larger Sukhāvatīvyūha; Vimalakīrti Ch. 12',
    stem: 'How would an early Mahāyāna philosopher synthesizing the *Pratyutpanna Samādhi Sūtra* and the *Vajracchedikā* resolve the dilemma: "If Sukhāvatī lacks intrinsic *svabhāva* like a dream, why aspire for rebirth there?"',
    options: [
        'They would abandon Sukhāvatī immediately upon noticing it lacks *svabhāva*.',
        'Precisely because Sukhāvatī lacks rigid *svabhāva* (like everything else!), it can arise dependently out of Dharmākara’s compassionate vows and serve as a far kinder dream-classroom than the nightmare of hell—where waking up inside the dream happens swiftly.',
        'They would claim Sukhāvatī alone possesses *svabhāva* while Sahā is empty.',
        'They would argue dreams never affect human emotions or choices.',
      ],
    correctIndex: 1,
    correctExplanation:
      'If *everything* is dream-like and conditioned, then waking up from a nightmare (hell/Sahā suffering) into a lucid Dharma-dream designed by a Buddha’s vows (Sukhāvatī) is maximally rational *upāya*—and *precisely because* Sukhāvatī is empty, Dharmākara’s vows could construct it!',
    teachingTakeaway:
      'The unforgettable analogy: **If all conditioned worlds are dreams, wouldn’t you rather wake up inside a lucid meditation school than stay trapped in a terrifying nightmare?**',
    distractorAnalysis: {
      0: {
        trapName: 'False Purist Dismissal',
        whyTempting: 'Assumes emptiness rejects *upāya* realms.',
        refutation: 'If emptiness rejected dependent things, it would reject medicine, food, and monasteries too!',
      },
      2: {
        trapName: 'Asymmetric Svabhāva Fallacy',
        whyTempting: 'Tries to protect Sukhāvatī by exempting it from emptiness.',
        refutation: 'A *svabhāva*-existent Sukhāvatī would be rigid and unenterable; emptiness makes interaction possible!',
      },
      3: {
        trapName: 'Psychological Falsehood',
        whyTempting: 'None.',
        refutation: 'Nightmares palpably cause distress until lucidly understood.',
      },
    },
  },
  {
    id: 'ppm-q-245',
    number: 245,
    tier: 'Intermediate',
    subfield: 'origins-historiography',
    topic: 'Why Early Mahāyāna Lacked Centralized Councils',
    sourceAnchor: 'Councils vs. Polycentric Mahāyāna Emergence',
    stem: 'Why does historical evidence show no pan-Indian "Mahāyāna Council" comparable to the First or Second Nikāya councils producing a single uniform Mahāyāna canon in the 1st–3rd centuries CE?',
    options: [
      'Because Indian kings outlawed any gathering of more than five monks.',
      'Because early Mahāyāna emerged polycentrically across dispersed monastic/forest networks championing distinct sūtras (Prajñāpāramitā, Ratnakūṭa, Pure Land, Lotus) without an independent institutional hierarchy.',
      'Because all Mahāyāna monks spoke incompatible unintelligible dialects.',
      'Because early Mahāyāna consisted of only twelve people.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Theravāda’s Mahāvihāra council narratives or Sarvāstivāda’s Kashmir council producing the *Mahāvibhāṣā*, early Mahāyāna circulated through decentralized manuscript networks, charismatic *dharmabhāṇakas*, and forest communities—preserving marvelous textual diversity without one central censor.',
    teachingTakeaway:
      'Decentralized emergence explains BOTH Mahāyāna’s creative doctrinal richness AND its internal tensions across sūtras.',
    distractorAnalysis: {
      0: {
        trapName: 'Political Ban Myth',
        whyTempting: 'None.',
        refutation: 'Kuṣāṇa and Sātavāhana rulers regularly patronized large Buddhist assemblies.',
      },
      2: {
        trapName: 'Linguistic Fragmentation Exaggeration',
        whyTempting: 'Regional Prakrits existed.',
        refutation: 'Buddhist Hybrid Sanskrit and Sanskrit served as pan-regional scholarly lingua francas.',
      },
      3: {
        trapName: 'Numeric Minimization Absurdity',
        whyTempting: 'None.',
        refutation: 'Lokakṣema’s vast corpus by 179 CE proves lively, widespread circulation.',
      },
    },
  },
  {
    id: 'ppm-q-246',
    number: 246,
    tier: 'Advanced',
    subfield: 'prajnaparamita-core',
    topic: 'Vajracchedikā §10: Subhūti’s Pure Land Paradox',
    sourceAnchor: 'Vajracchedikā Prajñāpāramitā §10',
    stem: 'In Vajracchedikā §10, when the Buddha asks whether a Bodhisattva "adorns/beautifies Buddha-fields" (*buddhakṣetravyūha*), why does he immediately negate it ("buddha-field adornments are non-adornments, therefore they are called adornments") before delivering the famous "generate an unanchored mind" (*apratiṣṭhita-citta*) command?',
    options: [
      'Because decorating monasteries with flowers violates the Diamond Sūtra.',
      'Because §10 rejects the existence of Maitreya and Dīpaṃkara.',
      'Because Bodhisattvas are forbidden from having any wholesome intentions.',
      'Because if a Bodhisattva reifies a "pure Buddha-field" as an ego-project or static trophy, that clinging anchors the mind in form and marks—whereas *truly* purifying a Buddha-field requires generating a mind that abides nowhere (*na kvacit pratiṣṭhitaṃ cittam*).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Vajracchedikā §10 ties *buddhakṣetra* purification directly to *apratiṣṭhita-citta* ("not abiding in form, sound, smell, taste, touch, or dharmas"): purifying a world cannot succeed through grasping at idealized worlds—it works only through an unanchored, non-clinging mind!',
    teachingTakeaway:
      'Notice the triple-suite convergence: **Vajracchedikā §10** ("unanchored mind adorns fields") = **Vimalakīrti Ch. 1** ("pure mind = pure field") = **Huineng’s Chan awakening**!',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Flower-Ban Error',
        whyTempting: 'None.',
        refutation: 'Vajracchedikā §12–15 honors offering flowers and incense to sūtra sites.',
      },
      2: {
        trapName: 'Intention Paralysis',
        whyTempting: 'None.',
        refutation: 'Command literally says *utpādayitavyam* ("one *ought to generate* such a mind")!',
      },
      1: {
        trapName: 'Character Denial',
        whyTempting: '§10 literally invokes Dīpaṃkara right at the start!',
        refutation: 'Śākyamuni affirms receiving prediction under Dīpaṃkara right in §10.',
      },
    },
  },
  {
    id: 'ppm-q-247',
    number: 247,
    tier: 'Expert',
    subfield: 'bodhicitta-paramitas',
    topic: 'Why Eight-Fold / Ten-Fold Pāramitā Expansion Never Negates Wisdom’s Primacy',
    sourceAnchor: 'Daśabhūmika Sūtra (Bhūmis 6–10)',
    stem: 'In the *Daśabhūmika Sūtra*, why do four *additional* pāramitās (*upāya, praṇidhāna, bala, jñāna*) follow *prajñā* (the 6th bhūmi) rather than preceding it?',
    options: [
        'Because *upāya-kauśalya* (7th), unshakable *praṇidhāna* (8th), cosmic *bala* (9th), and omniscient *jñāna* (10th) are *post-emptiness manifestations*—wisdom must first dissolve *svabhāva*-clinging at the 6th bhūmi before skillful cosmic engagement can operate safely without ego-distortion.',
        'Because *prajñā* ceases to exist at the 7th bhūmi.',
        'Because the author ran out of virtues at #6 and improvised four random fillers.',
        'Because *jñāna* at the 10th bhūmi restores Sarvāstivāda dharma-realism.',
      ],
    correctIndex: 0,
    correctExplanation:
      'Sequencing *upāya, praṇidhāna, bala, jñāna* *after* *prajñā* encodes an irreversible philosophical principle: authentic Mahāyāna *upāya* and cosmic power are *children of emptiness-wisdom*, never unexamined cleverness prior to selflessness.',
    teachingTakeaway:
      'Think of bhūmis 1–6 as climbing up to *emptiness*, and bhūmis 7–10 as *emptiness pouring back down into skillful cosmic action*!',
    distractorAnalysis: {
      2: {
        trapName: 'Arbitrary Filler Claim',
        whyTempting: 'None.',
        refutation: 'Rigorous developmental progression.',
      },
      1: {
        trapName: 'Wisdom-Cessation Error',
        whyTempting: 'None.',
        refutation: '*Prajñā* remains active and transforms into omniscient *jñāna* (*sarvākārajñatā*).',
      },
      3: {
        trapName: 'Essentialist Regression',
        whyTempting: 'None.',
        refutation: 'Completely non-essentialist.',
      },
    },
  },
  {
    id: 'ppm-q-248',
    number: 248,
    tier: 'Expert',
    subfield: 'lotus-ekayana-upaya',
    topic: 'Why Ekayāna Doesn’t Collapse Distinct Practices Into One Monotone Method',
    sourceAnchor: 'Saddharmapuṇḍarīka Ch. 2, 5, 25',
    stem: 'How does the Lotus Sūtra avoid turning *Ekayāna* ("One Vehicle") into a totalitarian flattening that erases diverse spiritual temperaments and practices?',
    options: [
        'It declares that all non-Lotus Buddhists are hopeless.',
        'It forces every practitioner worldwide to chant only one Sanskrit syllable.',
        'It combines *Ekayāna* (singularity of ultimate destination: universal Buddhahood) with *Upāya-kauśalya* (infinite pedagogical plurality: Medicinal Herbs Ch. 5 and Avalokiteśvara’s 33 forms Ch. 25)—allowing myriad practices while unifying their soteriological horizon.',
        'It bans all meditation in favor of reciting only Ch. 1.',
      ],
    correctIndex: 2,
    correctExplanation:
      'Notice the two halves of Lotus’s motto: **Ekayāna** (one destination, one Buddha-family) + **Upāya** (countless diverse gateways—forest austerity, recitation, social compassion, philosophical inquiry, Avalokiteśvara’s 33 manifestations). Unity of end empowers pluralism of means.',
    teachingTakeaway:
      'Suite 09’s guidewords **BODHICITTA — UPĀYA** meet here cleanly: one compassionate horizon, infinite skillful paths.',
    distractorAnalysis: {
      1: {
        trapName: 'Monotone Ritual Reduction',
        whyTempting: 'Projects much later exclusivist chanting sects back onto the Sanskrit sūtra.',
        refutation: 'The Lotus itself celebrates five Dharma practices, Bodhisattva virtues, medicine, art, and 33 Avalokiteśvara forms.',
      },
      3: {
        trapName: 'Anti-Meditation Error',
        whyTempting: 'None.',
        refutation: 'Lotus Ch. 14 and Ch. 28 explicitly honor samādhi and meditation.',
      },
      0: {
        trapName: 'Exclusivist Damnation Error',
        whyTempting: 'None.',
        refutation: 'Universal *vyākaraṇa* includes *everyone*, even Śrāvakas and Devadatta!',
      },
    },
  },
  {
    id: 'ppm-q-249',
    number: 249,
    tier: 'Expert',
    subfield: 'vimalakirti-advaya',
    topic: 'Comparing "Mind Purifies Land" in Vimalakīrti vs. "Mind Paints Worlds" in Avataṃsaka',
    sourceAnchor: 'Vimalakīrtinirdeśa Ch. 1 vs. Avataṃsaka (Cittakāra verse)',
    stem: 'When comparing *Vimalakīrti Ch. 1* ("as the mind is pure, so is the Buddha-field") with *Avataṃsaka* ("mind, like a skilled painter, paints all worlds"), how do both early Mahāyāna texts prepare—yet remain distinct from—systematic Yogācāra idealism (*vijñaptimātra*)?',
    options: [
        'Vimalakīrti copied its opening chapter from Xuanzang’s Yogācāra commentaries.',
        'Both teach that physical atoms are eternal solid bricks unrelated to consciousness.',
        'Both assert that only one single cosmic ego exists.',
        'Both emphasize the phenomenological and karmic-ethical primacy of mind in shaping experienced worlds (*buddhakṣetra* / *saṃsāra*), yet remain grounded in Prajñāpāramitā relational emptiness without positing Yogācāra’s later technical *ālayavijñāna* (storehouse consciousness) or *trisvabhāva* ontology.',
      ],
    correctIndex: 3,
    correctExplanation:
      'Both sūtras show mind’s formative role in world-appearance (*citta-pariśuddhi* in Vimalakīrti, *citrakāra* in Avataṃsaka) *before* Asaṅga and Vasubandhu systematized *ālayavijñāna*, *kliṣṭamanas*, and the Three Natures (*trisvabhāva*)—forming an organic bridge from Suite 09 to Suite 11.',
    teachingTakeaway:
      'Trace the exact doctrinal bridge cleanly: **Sūtra phenomenology of mind (Suite 09)** → **Systematic Yogācāra cognitive architecture (Suite 11)**.',
    distractorAnalysis: {
      1: {
        trapName: 'Vaibhāṣika Fallback',
        whyTempting: 'None.',
        refutation: 'Both texts reject *svabhāva*-atoms.',
      },
      2: {
        trapName: 'Advaita/Solipsism Trap',
        whyTempting: 'None.',
        refutation: 'Both preserve plural sentient beings and mutual emptiness.',
      },
      0: {
        trapName: 'Reversed Chronology',
        whyTempting: 'None.',
        refutation: 'Vimalakīrti was already translated into Chinese centuries before Xuanzang!',
      },
    },
  },
  {
    id: 'ppm-q-250',
    number: 250,
    tier: 'Expert',
    subfield: 'pure-land-trikaya',
    topic: 'Capstone Synthesis of Suite 09 Architecture',
    sourceAnchor: 'Prajñāpāramitā, Saddharmapuṇḍarīka, Vimalakīrti, Avataṃsaka & Sukhāvatīvyūha',
    stem: 'Which integrative thesis most accurately synthesizes the philosophical unity underlying the seemingly diverse texts of Suite 09—*Prajñāpāramitā*, *Lotus*, *Vimalakīrti*, *Avataṃsaka*, and *Sukhāvatīvyūha*?',
    options: [
      'Each text abandoned earlier Buddhism to found an independent rival religion with incompatible gods.',
      'Extending emptiness from persons to all dharmas (*dharma-nairātmya*) dismantled rigid boundaries between saṃsāra and nirvāṇa, scholar and layperson, self and cosmos—motivating *bodhicitta* and non-abiding engagement (*Prajñāpāramitā*), universal soteriological inclusion (*Lotus Ekayāna*), non-dual performativity (*Vimalakīrti*), holographic interdependence (*Avataṃsaka*), and vow-engineered pure fields (*Sukhāvatī*) unified in *Trikāya* buddhology.',
      'Early Mahāyāna was solely a grammatical movement teaching Sanskrit prose style.',
      'All five texts agree that moral discipline (*śīla*) is unnecessary once one memorizes a four-line stanza.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Despite real stylistic and institutional plurality across early Mahāyāna, a single deep philosophical engine animates the entire turn: universalizing emptiness (*dharma-nairātmya*) removes essentialist walls—generating non-abiding compassion (*bodhicitta*), pedagogical adaptability (*upāya*), non-duality (*advaya*), mutual interpenetration (*dharmadhātu*), and multi-tiered buddhological presence (*Trikāya*).',
    teachingTakeaway:
      'Step back and admire the architecture of Suite 09: **Dharma-emptiness** isn’t merely negative critique—it is the common soil from which Bodhisattva vows, Ekayāna parables, Vimalakīrti’s silence, Indra’s Net, and Trikāya all grow!',
    distractorAnalysis: {
      0: {
        trapName: 'Fragmented Polytheism Error',
        whyTempting: 'Different cosmic Buddhas (Śākyamuni, Vairocana, Amitābha, Akṣobhya) star in different sūtras.',
        refutation: 'Shared Vinaya coexistence, *Dharmakāya* non-duality, and cross-textual echoes (e.g., Bhadracarī praising Amitābha, Vimalakīrti coming from Abhirati) refute isolated rival religions.',
      },
      2: {
        trapName: 'Literary Reduction',
        whyTempting: 'Opponents called early sūtras *kāvya* (poetry).',
        refutation: 'Profound soteriological, ontological, and ethical transformations drive every corpus.',
      },
      3: {
        trapName: 'Antinomian Simplification',
        whyTempting: 'Misreads *ekagāthā* praise and non-duality.',
        refutation: 'From *Ugraparipṛcchā* and *Daśabhūmika* 2nd bhūmi (*Vimalā*) to *Samantabhadra’s vows*, rigorous ethics remains foundational.',
      },
    },
  },
];
