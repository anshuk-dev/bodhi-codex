import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  // Subfield 1: nga-dar-phyi-dar (51..64)
  {
    id: 'ts-q051',
    number: 51,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Śāntarakṣita’s Samye Ordination',
    sourceAnchor: 'Sba bzhed; Blue Annals (Deb ther sngon po)',
    stem: 'What was the historical significance of ordaining the "seven trial monks" (sad mi mi bdun) at Samye under Śāntarakṣita’s leadership?',
    options: [
      'It introduced the Chinese Chan monastic rule replacing all Indian Vinaya codes',
      'It tested and proved that native Tibetans could uphold full Mūlasarvāstivāda monastic ordination and discipline',
      'It marked the expulsion of Padmasambhava from Tibet prior to Samye’s consecration',
      'It initiated the 11th-century Western Tibetan translation bureau under Rinchen Zangpo',
    ],
    correctIndex: 1,
    correctExplanation:
      'Before founding a permanent Tibetan saṅgha, Trisong Detsen and Śāntarakṣita ordained seven noble Tibetans (including Ba Salnang and Vairocana) into the Mūlasarvāstivāda Vinaya to prove Tibetans could sustain celibate monastic discipline.',
    teachingTakeaway:
      'The seven trial monks established Tibet’s unbroken Mūlasarvāstivāda Vinaya lineage.',
    distractorAnalysis: {
      0: {
        trapName: 'Chan Rule Substitution',
        whyTempting: 'Chan monks were active in imperial Tibet.',
        refutation: 'Śāntarakṣita transmitted the Indian Mūlasarvāstivāda Vinaya, not Chinese Chan monasticism.',
      },
      2: {
        trapName: 'Conflated Conflict',
        whyTempting: 'Padmasambhava left Tibet later after imperial support shifted.',
        refutation: 'Śāntarakṣita himself urged Trisong Detsen to invite Padmasambhava to consecrate Samye.',
      },
      3: {
        trapName: 'Phyi-dar Chronology Shift',
        whyTempting: 'Rinchen Zangpo also restored monastic standards.',
        refutation: 'Rinchen Zangpo lived in the 10th–11th century Phyi-dar, over two centuries after Samye.',
      },
    },
  },
  {
    id: 'ts-q052',
    number: 52,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Śāntarakṣita’s Philosophical Legacy',
    sourceAnchor: 'Śāntarakṣita, Madhyamakālaṃkāra; Kamalaśīla, Pañjikā',
    stem: 'Which philosophical synthesis did Śāntarakṣita introduce to Tibet during the Nga-dar, later classified by Tibetan doxographers as Yogācāra–Svātantrika–Madhyamaka?',
    options: [
      'Rejecting Yogācāra completely in favor of Sarvāstivāda direct atomism conventionally',
      'Affirming ultimate emptiness beyond extremes (Madhyamaka) while using Yogācāra mind-only and Dharmakīrtian svasaṃvedana conventionally',
      'Teaching that ultimate Dharmadhātu is an eternal, unconditioned positive substance (gzhan stong)',
      'Asserting that valid inference has zero value in Buddhist soteriology',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Madhyamakālaṃkāra, Śāntarakṣita harmonizes Dignāga–Dharmakīrti epistemology and Yogācāra mind-only on the conventional plane with Nāgārjunian emptiness ("neither one nor many") on the ultimate plane.',
    teachingTakeaway:
      'Tibet’s earliest imperial philosophical foundation was Śāntarakṣita’s Yogācāra–Svātantrika synthesis—later fiercely re-evaluated by Tsongkhapa and Ju Mipham.',
    distractorAnalysis: {
      0: {
        trapName: 'Sautrāntika–Svātantrika Swap',
        whyTempting: 'Bhāviveka’s lineage accepts external objects conventionally (Sautrāntika–Svātantrika).',
        refutation: 'Śāntarakṣita explicitly refuted external atoms conventionally, adopting *Yogācāra*–Svātantrika.',
      },
      2: {
        trapName: 'Jonang Retrojection',
        whyTempting: 'Yogācāra allies with Shentong in some Tibetan accounts.',
        refutation: 'Śāntarakṣita teaches universal Rangtong emptiness beyond one and many, not Dolpopa’s permanent Shentong.',
      },
      3: {
        trapName: 'Anti-Pramāṇa Error',
        whyTempting: 'Ultimate truth transcends concepts in Madhyamaka.',
        refutation: 'Śāntarakṣita authored Tattvasaṃgraha and was a giant of Buddhist Pramāṇa logic.',
      },
    },
  },
  {
    id: 'ts-q053',
    number: 53,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Nga-dar Translation Rules',
    sourceAnchor: 'Mahāvyutpatti; Sgra sbyor bam po gnyis pa (Imperial Lexicon)',
    stem: 'Why did imperial translation committees under Trisong Detsen and Ralpachen compile the Mahāvyutpatti and Sgra sbyor bam po gnyis pa?',
    options: [
      'To ban the translation of all Mahāyāna sūtras into Tibetan',
      'To replace Indian Sanskrit terminology with Chinese Daoist equivalents',
      'To standardize exact Tibetan equivalents for Sanskrit philosophical and tantric terms, ensuring canonical consistency',
      'To translate Tibetan terma texts backward into Pāli for Sri Lankan monasteries',
    ],
    correctIndex: 2,
    correctExplanation:
      'Imperial decrees standardized translation syntax and technical terms via the Mahāvyutpatti bilingual lexicon and Two-Fascicle Lexicon (Sgra sbyor bam po gnyis pa), producing Tibet’s astonishingly faithful philosophical vocabulary.',
    teachingTakeaway:
      'Tibetan philosophical precision rests directly on imperial-era standardization of Sanskrit-to-Tibetan technical compounds.',
    distractorAnalysis: {
      0: {
        trapName: 'Reversed Policy',
        whyTempting: 'Imperial decrees did restrict translating *certain* tantric works without permission.',
        refutation: 'The imperial translation boards existed precisely to translate Mahāyāna sūtras and śāstras systematically.',
      },
      1: {
        trapName: 'Chinese Source Confusion',
        whyTempting: 'Some early Tibetan works came via Chinese.',
        refutation: 'Imperial lexicography standardized translations *from Sanskrit*, explicitly prioritizing Indian provenance.',
      },
      3: {
        trapName: 'Direction Error',
        whyTempting: 'Pāli and Sanskrit are both classical Indic languages.',
        refutation: 'The imperial lexicon mapped Sanskrit to Tibetan, never Tibetan back to Pāli.',
      },
    },
  },
  {
    id: 'ts-q054',
    number: 54,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Moheyan vs. Kamalaśīla on Upāya',
    sourceAnchor: 'Kamalaśīla, Bhāvanākrama I–III',
    stem: 'Besides criticizing blank-mind meditation, what ethical danger did Kamalaśīla diagnose in Heshang Moheyan’s suddenist doctrine?',
    options: [
      'That treating all discursive virtuous deeds ("white clouds") as equally obstructive as non-virtuous deeds ("black clouds") undermines the Six Pāramitās and bodhisattva compassion',
      'That practicing generosity makes meditators accumulate too much physical wealth inside monasteries',
      'That ethical discipline is valid only for Bodhisattvas on the tenth bhūmi',
      'That śamatha meditation causes irreversible rebirth in the formless realms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moheyan famously compared virtuous and non-virtuous thoughts to white and black clouds that equally block the sun; Kamalaśīla countered that abandoning active merit, generosity, and compassion destroys Mahāyāna upāya, leaving wisdom crippled.',
    teachingTakeaway:
      'In Tibetan scholasticism, the "white cloud / black cloud" analogy became the textbook warning against ethically indifferent quietism.',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Caricature',
        whyTempting: 'Generosity involves material giving.',
        refutation: 'Kamalaśīla championed dāna pāramitā; his critique concerned Moheyan’s depreciation of conceptual virtue.',
      },
      2: {
        trapName: 'Inverted Bhūmi Order',
        whyTempting: 'Ethical perfection belongs to higher stages.',
        refutation: 'Śīla and the Six Pāramitās begin at the outset of the bodhisattva path.',
      },
      3: {
        trapName: 'Śamatha Overstatement',
        whyTempting: 'Unaccompanied dhyāna can lead to long formless rebirths.',
        refutation: 'Kamalaśīla taught śamatha + vipaśyanā union, never condemning śamatha as inevitably trapping practitioners.',
      },
    },
  },
  {
    id: 'ts-q055',
    number: 55,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Dunhuang Evidence on Samye',
    sourceAnchor: 'Dunhuang Tibetan & Chinese Chan Manuscripts (e.g., Pelliot tibétain 116 / Ton-mun)',
    stem: 'What nuance have modern philological studies of Dunhuang manuscripts added to traditional Tibetan chronicle accounts of the Samye Debate?',
    options: [
      'Chan teachings continued to circulate in Tibetan borderlands and Dunhuang well after the official debate, and Moheyan’s authentic position was subtler than later caricatures of blank stupidity',
      'Kamalaśīla actually lost the debate and converted Tibet permanently to Northern Chan',
      'Trisong Detsen never existed and Samye was built in the 14th century by Tsongkhapa',
      'Moheyan’s texts were written originally in Pāli and sent from Burma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dunhuang finds (such as Pelliot tibétain manuscripts) show that Chan remained influential in eastern Tibetan/Sino-Tibetan zones for generations and that Moheyan’s "gaze at mind" teachings had genuine Prajñāpāramitā roots beyond simple caricature—even though Kamalaśīla’s gradualism won imperial institutional favor.',
    teachingTakeaway:
      'Balance traditional Tibetan historiography (which canonized Kamalaśīla’s decisive triumph) with Dunhuang philological complexity.',
    distractorAnalysis: {
      1: {
        trapName: 'Revisionist Overreach',
        whyTempting: 'Chinese Chan accounts claimed victory for Moheyan.',
        refutation: 'Central Tibetan monastic policy decisively aligned with Indian gradualism, not Northern Chan.',
      },
      2: {
        trapName: 'Chronological Nonsense',
        whyTempting: 'Tibetans sometimes dispute dates.',
        refutation: 'Imperial inscriptions and pillars confirm Trisong Detsen’s 8th-century construction of Samye.',
      },
      3: {
        trapName: 'Indic/Southeast Asian Swap',
        whyTempting: 'Dunhuang held multilingual archives.',
        refutation: 'Moheyan taught Chinese Chan (derived from Lankāvatāra/Prajñāpāramitā traditions), not Burmese Pāli.',
      },
    },
  },
  {
    id: 'ts-q056',
    number: 56,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Rinchen Zangpo’s Translation Era',
    sourceAnchor: 'Biography of Rinchen Zangpo; Blue Annals',
    stem: 'Why is Lotsāwa Rinchen Zangpo (958–1055) celebrated as a pivotal bridge between India and the Tibetan Later Dissemination (phyi dar)?',
    options: [
      'He defeated Tsongkhapa in debate at Ganden Monastery',
      'Sponsored by Western Tibetan kings, he mastered Sanskrit in Kashmir and translated foundational Yoga-tantras, Prajñāpāramitā commentaries, and medical/monastic works',
      'He introduced the Jonang Shentong doctrine from Kālacakra retreats in Amdo',
      'He authored the Seven Treasuries of Nyingma Dzogchen',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sent to Kashmir and northern India by the Guge court, Rinchen Zangpo inaugurated the "New Translation" (gsar ma) standard, translating key tantric cycles (like Guhyasamāja/Sarvatathāgatatattvasaṃgraha commentaries), Aṣṭasāhasrikā exegesis, and monastic works.',
    teachingTakeaway:
      'Rinchen Zangpo = philological founder of the Sarma New Translation era in Western Tibet.',
    distractorAnalysis: {
      0: {
        trapName: 'Three-Century Anachronism',
        whyTempting: 'Both were towering Tibetan scholars.',
        refutation: 'Rinchen Zangpo died in 1055, over 300 years before Tsongkhapa was born.',
      },
      2: {
        trapName: 'Jonang Attribution Error',
        whyTempting: 'Kālacakra arrived during the Phyi-dar.',
        refutation: 'Dolpopa articulated Jonang Shentong in the 14th century, not Rinchen Zangpo.',
      },
      3: {
        trapName: 'Nyingma Authorship Error',
        whyTempting: 'Both authored massive Tibetan corpora.',
        refutation: 'The Seven Treasuries were written by Longchen Rabjam in the 14th century.',
      },
    },
  },
  {
    id: 'ts-q057',
    number: 57,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Atiśa’s Restrictions on Higher Tantra',
    sourceAnchor: 'Atiśa, Bodhipathapradīpa vv. 64–66 & Svavṛtti',
    stem: 'How did Atiśa resolve the apparent clash between monastic celibacy (Prātimokṣa) and the Secret and Wisdom-Knowledge empowerments of Highest Yoga Tantra?',
    options: [
      'He prohibited celibate monks from taking literal sexual-consort empowerments, restricting them to symbolic/mental visualization and lower/first empowerment unless they disrobed',
      'He abolished monastic celibacy across Tibet so every monk could practice literal consort rites',
      'He declared all Vajrayāna tantras apocryphal and taught only Hīnayāna Vinaya',
      'He restricted Vajrayāna initiation strictly to Tibetan kings and barred monks from all tantras',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Bodhipathapradīpa vv. 64–66, Atiśa famously forbade fully ordained celibate monks from taking the Secret and Wisdom-Knowledge empowerments literally, while enthusiastically praising tantra when harmonized with Vinaya purity.',
    teachingTakeaway:
      'Atiśa protected monastic Vinaya without rejecting Vajrayāna—setting the standard for Kadampa and Gelug monastic tantra.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Reversal',
        whyTempting: 'Some non-celibate siddhas practiced literal consort yogas.',
        refutation: 'Atiśa reinforced Vinaya celibacy rigorously rather than abolishing it.',
      },
      2: {
        trapName: 'Anti-Tantra Caricature',
        whyTempting: 'His restrictions on monks looked conservative.',
        refutation: 'Atiśa was himself a devoted tantric master of Tārā, Guhyasamāja, and Cakrasaṃvara.',
      },
      3: {
        trapName: 'Royal Exclusivism',
        whyTempting: 'Guge kings invited Atiśa.',
        refutation: 'Atiśa authorized celibate monks to practice deity yoga and the Vase empowerment cleanly.',
      },
    },
  },
  {
    id: 'ts-q058',
    number: 58,
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Three Scopes Definitions',
    sourceAnchor: 'Atiśa, Bodhipathapradīpa vv. 2–5',
    stem: 'In Atiśa’s Three Scopes taxonomy (skyes bu gsum), what differentiates the "Small Scope" (skyes bu chung ngu) from a purely worldly person?',
    options: [
      'The Small Scope practitioner actively renounces short-term worldly pleasure in order to secure fortunate higher rebirths through ethical karma, rather than chasing present-life gratification',
      'The Small Scope practitioner seeks complete nirvāṇa for oneself alone, free of all rebirth',
      'The Small Scope practitioner vows to liberate all infinite sentient beings through Buddhahood',
      'The Small Scope practitioner denies karma and rebirth altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Atiśa defines Small Scope not as selfish materialism, but as the first genuinely religious orientation: prioritizing future-life ethical outcomes (avoiding lower realms) over immediate sensory indulgence—forming the base beneath Middling (nirvāṇa) and Great (Buddhahood for all) Scopes.',
    teachingTakeaway:
      'All Three Scopes are *spiritual* motivations; worldly present-life chasing lies *below* even the Small Scope.',
    distractorAnalysis: {
      1: {
        trapName: 'Middling Scope Mix-Up',
        whyTempting: 'Individual liberation sounds "smaller" than universal Buddhahood.',
        refutation: 'Seeking personal nirvāṇa/liberation from all of saṃsāra defines the *Middling* Scope, not the Small Scope.',
      },
      2: {
        trapName: 'Great Scope Mix-Up',
        whyTempting: 'Bodhicitta is the centerpiece of Atiśa’s text.',
        refutation: 'Vowing Buddhahood to liberate all beings defines the *Great* Scope.',
      },
      3: {
        trapName: 'Materialist Confusion',
        whyTempting: '"Small" sounds worldly.',
        refutation: 'Denying karma and rebirth is classified by Atiśa as non-Buddhist materialism, outside all three scopes.',
      },
    },
  },
  {
    id: 'ts-q059',
    number: 59,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Langri Tangpa’s Eight Verses',
    sourceAnchor: 'Geshe Langri Tangpa, Blo sbyong tshig brgyad ma',
    stem: 'Which paradoxical psychological stance lies at the heart of Geshe Langri Tangpa’s Eight Verses of Mind Training?',
    options: [
      'Taking defeat and loss onto oneself while offering victory and gain to others, cherishing difficult adversaries as supreme teachers of patience',
      'Withdrawing silently into forest caves and refusing all contact with irritating people',
      'Arguing adversaries into submission using Phya pa’s bsdus grwa syllogisms',
      'Viewing enemies as illusions that possess no suffering worth relieving',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Verse 5 and 6, Langri Tangpa famously vows: "When others out of envy treat me badly with abuse, may I take defeat upon myself and offer victory to others," treating harmful people as precious spiritual friends.',
    teachingTakeaway:
      'Eight Verses turns interpersonal friction into the fastest chisel for breaking self-cherishing.',
    distractorAnalysis: {
      1: {
        trapName: 'Solitary Avoidance',
        whyTempting: 'Solitude is praised in Buddhist meditation manuals.',
        refutation: 'Lojong explicitly uses *difficult relationships* as irreplaceable training opportunities.',
      },
      2: {
        trapName: 'Debate Substitution',
        whyTempting: 'Tibetan monks loved formal debate.',
        refutation: 'Langri Tangpa teaches emotional-ethical surrender of ego, not winning verbal debates.',
      },
      3: {
        trapName: 'Callous Emptiness Trap',
        whyTempting: 'Verse 8 says know all things as illusions.',
        refutation: 'Lojong pairs dreamlike emptiness with deep tender compassion for suffering beings, never callous dismissal.',
      },
    },
  },
  {
    id: 'ts-q060',
    number: 60,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Chekawa’s Seven Points & Adverse Conditions',
    sourceAnchor: 'Chekawa Yeshe Dorje, Blo sbyong don bdun ma, Point 3',
    stem: 'In Chekawa’s Seven-Point Mind Training, what does Point 3 ("Transforming Adverse Conditions into the Path" / rkyen ngan lam khyer) prescribe when disaster strikes?',
    options: [
        'Immediately blame one’s own self-cherishing (bdag gces ’dzin) as the root culprit and treat illness or betrayal as exhausting bad karma and fueling tonglen',
        'Perform protective wrathful rituals to redirect the misfortune onto one’s rivals',
        'Abandon the bodhisattva vow temporarily until external circumstances become pleasant',
        'Suppress all awareness of pain by entering blank non-conceptual unconsciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chekawa’s slogans ("Drive all blames into one," "Be grateful to everyone") redirect resentment away from external scapegoats onto innate self-cherishing, converting suffering directly into emptiness and compassion practice.',
    teachingTakeaway:
      '"Drive all blames into one" = the single culprit behind existential suffering is self-cherishing, not the neighbor.',
    distractorAnalysis: {
      1: {
        trapName: 'Magical Retaliation',
        whyTempting: 'Wrathful rituals existed in Tibet.',
        refutation: 'Lojong directly repudiates ego-defensive retaliation in favor of absorbing hardship.',
      },
      2: {
        trapName: 'Conditional Ethics',
        whyTempting: 'Hardship tests resolve.',
        refutation: 'Point 3 explicitly insists adversity is the *premier* moment to practice bodhicitta.',
      },
      3: {
        trapName: 'Dissociative Blanking',
        whyTempting: 'Stopping pain feels attractive.',
        refutation: 'Lojong engages pain lucidly with compassion and emptiness rather than numbing out.',
      },
    },
  },
  {
    id: 'ts-q061',
    number: 61,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Dromtön & the Four Kadampa Deities/Dharmas',
    sourceAnchor: 'Bka’ gdams glegs bam (Book of Kadam); Blue Annals',
    stem: 'How did Atiśa’s Tibetan heir Dromtön Gyalwé Jungné organize Kadampa lineage identity so that scholarly learning and esoteric deity practice never split apart?',
    options: [
      'Through the "Four Deities and Three Dharmas" (lha bzhi chos gsum) alongside reading all Hīnayāna, Mahāyāna, and Vajrayāna texts as personal practice advice (gdams ngag)',
      'By outlawing all deity yoga inside Reting Monastery and teaching only Pāli Abhidhamma',
      'By declaring that Dromtön himself was a lay tantrika who rejected Atiśa’s monastic Vinaya',
      'By splitting Kadampa into two hostile factions: logic-only monks and terma-only yogis',
    ],
    correctIndex: 0,
    correctExplanation:
      'At Reting Monastery, Dromtön (a celibate lay upāsaka who fiercely upheld Atiśa’s monastic purity) unified Kadampa practice around the Four Deities (Śākyamuni, Avalokiteśvara, Tārā, Acala) and Three Piṭakas while insisting every scripture functions as personal advice (*gdams ngag*).',
    teachingTakeaway:
      'Kadampa’s hallmark—taking *all* scriptures harmoniously as direct practical advice—was later explicitly reclaimed by Tsongkhapa’s "New Kadampa" (Gelug).',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Deity Projection',
        whyTempting: 'Kadampas were famously austere.',
        refutation: 'The Four Deities (especially Avalokiteśvara and Tārā) were foundational to Reting Kadampa life.',
      },
      2: {
        trapName: 'Laity Antinomian Confusion',
        whyTempting: 'Dromtön actually *was* a lay upāsaka rather than a bhikṣu.',
        refutation: 'Though a lay upāsaka, Dromtön strictly enforced Atiśa’s celibate Vinaya standards across Kadampa monasteries.',
      },
      3: {
        trapName: 'Later Schism Retrojection',
        whyTempting: 'Kadampa did split later into Textualists (*gzhung pa*), Advice-Holders (*gdams ngag pa*), and Path-Stage (*lam rim pa*).',
        refutation: 'Those three Kadampa streams were peaceful *sub-curricula* sharing one ethos, not logic-vs-terma hostile factions.',
      },
    },
  },
  {
    id: 'ts-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Yeshe Ö’s Criticisms of Unregulated Tantra',
    sourceAnchor: 'Royal Ordinance (Bka’ shog) of Lha Lama Yeshe Ö',
    stem: 'In his famous Royal Ordinance (Bka’ shog), what specific practices of "village tantrikas" during the post-imperial Fragmentation did Yeshe Ö condemn as perversions of Buddhism?',
    options: [
      'Literal blood-and-sexual rites ("sbyor sgrol" literally killing and sexual transgression) performed without pure tantric realization, Vinaya ground, or authentic Sanskrit provenance',
      'Reciting the Heart Sūtra in Tibetan instead of Sanskrit',
      'Debating Dharmakīrti’s syllogisms in monastic courtyards',
      'Building multi-storied temples with murals of the Buddha’s life',
    ],
    correctIndex: 0,
    correctExplanation:
      'Yeshe Ö’s ordinance targeted degenerate literal interpretations of "union and liberation" (*sbyor sgrol*)—animal/human sacrifice and unrestrained sexual rites masquerading as Vajrayāna—prompting the Guge quest for authentic Indian masters.',
    teachingTakeaway:
      'The Phyi-dar reform began as an ethical and hermeneutical rescue mission against literalized tantric transgression.',
    distractorAnalysis: {
      1: {
        trapName: 'Language Purism Invention',
        whyTempting: 'Phyi-dar cared deeply about Sanskrit fidelity.',
        refutation: 'Yeshe Ö funded translating *into* Tibetan—he never banned Tibetan recitation.',
      },
      2: {
        trapName: 'Scholastic Inversion',
        whyTempting: 'Debate courtyards flourished later.',
        refutation: 'Guge actively promoted Indian Pramāṇa and Madhyamaka scholarship.',
      },
      3: {
        trapName: 'Iconoclastic Fabrication',
        whyTempting: 'Yeshe Ö built Tabo and Tholing.',
        refutation: 'Yeshe Ö and Rinchen Zangpo famously *built* magnificent mural-rich temples at Tholing and Tabo.',
      },
    },
  },
  {
    id: 'ts-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Ngok Loden Sherab & Early Sangphu',
    sourceAnchor: 'Blue Annals; Ngok Loden Sherab biographies',
    stem: 'How did Ngok Loden Sherab (1059–1109) help transform Phyi-dar Tibet from pure translation work into an indigenous scholastic tradition?',
    options: [
      'After 17 years studying in Kashmir, he translated Dharmakīrti, Maitreya’s Uttaratantra, and Bhāviveka/Śāntarakṣita works, turning Sangphu Neuthog into Tibet’s premier academy of Pramāṇa and Madhyamaka',
      'He declared that Kashmir and Nālandā masters knew less Madhyamaka than Chinese Chan monks',
      'He abolished all study of Maitreya’s Five Treatises across central Tibet',
      'He founded Sakya Monastery and authored the Sdom gsum rab dbye',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ngok Loden Sherab ("the Great Translator") studied in Kashmir for seventeen years, translated Pramāṇaviniścaya and Ratnagotravibhāga (Uttaratantra) cleanly, and made Sangphu Neuthog the incubator of Tibetan logic and Madhyamaka—directly paving the way for Phya pa.',
    teachingTakeaway:
      'Ngok Loden Sherab is the great institutional architect of Tibetan *tshad ma* and *dbu ma* monastic colleges.',
    distractorAnalysis: {
      1: {
        trapName: 'Chan Preference Inversion',
        whyTempting: 'Chan existed in early Tibet.',
        refutation: 'Ngok Loden Sherab championed Kashmiri/Indian Pramāṇa and Madhyamaka exclusively.',
      },
      2: {
        trapName: 'Maitreya Reversal',
        whyTempting: 'Maitreya’s texts were debated later.',
        refutation: 'Ngok Loden Sherab *translated* and popularized Maitreya’s Uttaratantra and Abhisamayālaṃkāra in Tibet.',
      },
      3: {
        trapName: 'Founder Swap',
        whyTempting: 'Sakya and Sangphu were rival contemporaries.',
        refutation: 'Khön Könchok Gyalpo founded Sakya Monastery (1073), and Sakya Paṇḍita wrote Sdom gsum rab dbye.',
      },
    },
  },
  {
    id: 'ts-q064',
    number: 64,
    tier: 'Expert',
    subfield: 'nga-dar-phyi-dar',
    topic: 'Nga-dar vs. Sarma on Ratnagotravibhāga',
    sourceAnchor: 'Ngok Loden Sherab, Rgyud bla ma’i don bsdus; Tsongkhapa vs. Dolpopa',
    stem: 'Why did Ngok Loden Sherab’s 11th-century summary of Maitreya’s Uttaratantra (Rgyud bla ma) become a critical touchstone in later Rangtong vs. Shentong debates?',
    options: [
      'Because Ngok treated Tathāgatagarbha Buddha-nature as an interpretive (neyārtha) teaching pointing ultimately to Rangtong emptiness rather than a permanent unconditioned essence—anticipating Gelug and Sakya readings against Dolpopa',
      'Because Ngok was the first Tibetan to coin the term gzhan stong and argue that Prajñāpāramitā is provisional',
      'Because Ngok declared the Uttaratantra an apocryphal Chinese Chan forgery',
      'Because Ngok insisted the Uttaratantra applies exclusively to Śrāvakas, not Bodhisattvas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Remarkably, even as he translated the Uttaratantra, Ngok Loden Sherab interpreted Buddha-nature via Madhyamaka emptiness (arguing that mind’s natural purity is its emptiness of intrinsic nature), laying the early Phyi-dar precedent for Rangtong hermeneutics against later Jonang Shentong.',
    teachingTakeaway:
      'The Rangtong vs. Shentong fault line over Buddha-nature reaches all the way back to Ngok Loden Sherab’s 11th-century commentary!',
    distractorAnalysis: {
      1: {
        trapName: 'Shentong Pioneer Error',
        whyTempting: 'Ngok translated the core Shentong proof-text (Uttaratantra).',
        refutation: 'Though Ngok translated Uttaratantra, his own exegesis favored Rangtong emptiness—Dolpopa later criticized Ngok’s reading.',
      },
      2: {
        trapName: 'Rejection Error',
        whyTempting: 'Some scholars questioned certain texts.',
        refutation: 'Ngok revered the Uttaratantra as an authentic Indian treatise by Maitreya/Asaṅga.',
      },
      3: {
        trapName: 'Vehicle Error',
        whyTempting: 'Śrāvakas are discussed in Uttaratantra.',
        refutation: 'Uttaratantra explicitly celebrates Mahāyāna Ekayāna Buddhahood.',
      },
    },
  },

  // Subfield 2: sakya-pandita-realism (65..78)
  {
    id: 'ts-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Twin Masterworks',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter & Sdom gsum rab dbye',
    stem: 'Which pairing accurately matches Sakya Paṇḍita Kunga Gyaltsen’s two most influential philosophical treatises with their core subject matters?',
    options: [
      'Tshad ma rigs gter (epistemology/anti-realism about universals) and Sdom gsum rab dbye (differentiation of the Three Vows and soteriological orthodoxy)',
      'Lam rim chen mo (stages of the path) and Legs bshad snying po (definitive vs. provisional scriptures)',
      'Ri chos nges don rgya mtsho (Shentong) and Bka’ bsdu bzhi pa (Fourth Council)',
      'Chos dbyings mdzod (Dzogchen space) and Ngal so skor gsum (Trilogy of Rest)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita authored Tshad ma rigs gter (dismantling Sangphu realism over universals via Dharmakīrti) and Sdom gsum rab dbye (policing the boundaries of Prātimokṣa, Bodhisattva, and Mantra vows).',
    teachingTakeaway:
      'Know the landmark texts of each Tibetan titan cleanly.',
    distractorAnalysis: {
      1: {
        trapName: 'Tsongkhapa Swap',
        whyTempting: 'Both are classic Tibetan scholastic treatises.',
        refutation: 'Lam rim chen mo and Legs bshad snying po were authored by Je Tsongkhapa.',
      },
      2: {
        trapName: 'Dolpopa Swap',
        whyTempting: 'Jonang works also debate canon hermeneutics.',
        refutation: 'Both texts were authored by Dolpopa Sherab Gyaltsen.',
      },
      3: {
        trapName: 'Longchenpa Swap',
        whyTempting: 'Both are major poetic-scholastic masterpieces.',
        refutation: 'Both texts were authored by Longchen Rabjam.',
      },
    },
  },
  {
    id: 'ts-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Phya pa’s Bsdus grwa Innovation',
    sourceAnchor: 'Phya pa Chos kyi seng ge, Tshad ma’i bsdus pa',
    stem: 'What pedagogical transformation did Phya pa Chos kyi seng ge introduce at Sangphu Monastery that permanently reshaped Tibetan higher education?',
    options: [
      'He extracted key logical topics (bsdus grwa / Collected Topics) and formalized rapid-fire consequence debate (thal ’gyur) independent of line-by-line Indian commentary',
      'He replaced oral debate entirely with silent solitary copying of Sanskrit manuscripts',
      'He abolished Dharmakīrti from monastic curricula in favor of Kālacakra astronomy',
      'He restricted logical study solely to lay aristocrats outside monasteries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Phya pa, Tibetans studied Pramāṇa through dense word-by-word Indian commentaries; Phya pa reorganized epistemology into topical definitions (*mtshan nyid*), divisions (*dbye ba*), and interactive consequence debate (*bsdus grwa* / *rtags rigs*).',
    teachingTakeaway:
      'Every Tibetan monastic courtyard debate clapping its hands today is directly practicing Phya pa’s 12th-century Sangphu invention.',
    distractorAnalysis: {
      1: {
        trapName: 'Silent Scriptorium Myth',
        whyTempting: 'Translators copied texts quietly.',
        refutation: 'Phya pa is famous precisely for inventing Tibet’s vibrant *oral* debate format.',
      },
      2: {
        trapName: 'Anti-Dharmakīrti Inversion',
        whyTempting: 'Phya pa diverged from Dharmakīrti on universals.',
        refutation: 'Phya pa’s Collected Topics were built specifically to teach Dharmakīrtian logic and epistemology.',
      },
      3: {
        trapName: 'Laity Misplacement',
        whyTempting: 'Sakya had married lamas later.',
        refutation: 'Sangphu was Tibet’s premier *monastic* scholastic academy.',
      },
    },
  },
  {
    id: 'ts-q067',
    number: 67,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Object of Knowledge (Gzhal bya) Debate',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–2',
    stem: 'In Tshad ma rigs gter, why does Sakya Paṇḍita attack Phya pa’s broad category of "objective knowables" (gzhal bya / prameya) that includes universals and non-existents alongside particulars?',
    options: [
      'Because according to Dignāga and Dharmakīrti, only causally efficacious momentary particulars (rang mtshan) are real objects of valid cognition; equating universals (spyi mtshan) with objective realities blurs real particulars with mental fictions',
      'Because Sakya Paṇḍita believes humans cannot know anything at all—neither particulars nor universals',
      'Because Sakya Paṇḍita asserts that only universals exist while sensory particulars are illusions',
      'Because Phya pa borrowed his category of gzhal bya from Theravāda Pāli Abhidhamma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Phya pa grouped particulars, universals, and absences together as real "knowables" (gzhal bya) established by valid cognition; Sakya Paṇḍita countered that treating *spyi* (constructed by conceptual thought) as an objective knowable destroys Dharmakīrti’s strict ontology of real particulars.',
    teachingTakeaway:
      'For Sakya Paṇḍita, *don spyi* (mental conceptual image) is an internal appearance mistaken for an external class—never an objective entity.',
    distractorAnalysis: {
      1: {
        trapName: 'Global Skepticism Error',
        whyTempting: 'Nominalism often gets confused with skepticism.',
        refutation: 'Sakya Paṇḍita vigorously defends direct perception of particulars (*rang mtshan*) and valid inference.',
      },
      2: {
        trapName: 'Platonic Inversion',
        whyTempting: 'Swaps particulars and universals.',
        refutation: 'Sakya Paṇḍita champions particulars as real and universals as mental constructs—the exact opposite of Platonism.',
      },
      3: {
        trapName: 'Theravāda Anachronism',
        whyTempting: 'Abhidhamma also categorizes dharmas.',
        refutation: 'Phya pa drew on Kashmiri/Indian Pramāṇa traditions, not Pāli Abhidhamma.',
      },
    },
  },
  {
    id: 'ts-q068',
    number: 68,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Mental Image (Don spyi) vs. Real Particular',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1 & 4',
    stem: 'How does Sakya Paṇḍita explain what happens cognitively when someone thinks "pot" or infers "fire" using conceptual thought?',
    options: [
      'Conceptual thought apprehends an internal mental generality-image (don spyi) formed by exclusion (apoha) and mistakenly conflates it with external causally efficacious particulars (rang mtshan) in practical action',
      'Conceptual thought sends an invisible beam directly into a Platonic realm of eternal Potness',
      'Conceptual thought operates entirely without any mental image, directly grasping timeless universals by sensory vision',
      'Conceptual thought actually creates physical clay pots inside the external world',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dharmakīrti and Sakya Paṇḍita’s semantic psychology, thought’s direct object is a constructed mental representation (*don spyi* / *arthasāmānya*), which pragmatically guides action toward real particular pots via causal correlation and exclusion of non-pots.',
    teachingTakeaway:
      'Conceptual thought touches an internal *don spyi* (like an icon on a screen), yet helps you grab a real particular pot on the table.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyāya/Platonic Realism',
        whyTempting: 'Realists posit external universals.',
        refutation: 'Sakya Paṇḍita refutes external real universals systematically.',
      },
      2: {
        trapName: 'Perceptual Conflation',
        whyTempting: 'Sensory perception grasps particulars directly.',
        refutation: 'In Dignāga–Dharmakīrti logic, sensory perception is *kalpanāpoḍha* (concept-free); conceptual thought cannot directly see particulars without an image.',
      },
      3: {
        trapName: 'Crude Solipsism',
        whyTempting: 'Yogācāra sometimes sounds like mind creates objects.',
        refutation: 'Even Yogācāra distinguishes karmic maturation from ordinary conceptual thought inventing physical clay.',
      },
    },
  },
  {
    id: 'ts-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita on "Self-Originating" Tantras',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 3',
    stem: 'In Sdom gsum rab dbye, what strict criterion did Sakya Paṇḍita apply to evaluate controversial Tibetan tantric practices, terma texts, and "instantaneous" teachings?',
    options: [
      'Authentic teachings must trace smoothly to translated Indian Sanskrit sūtras and tantras and respect the causal architecture of empowerment, vows, and path-stages',
      'Any text revealed in a Tibetan visionary dream automatically overrides Indian Sanskrit canons',
      'Only texts composed in Kham after 1200 CE qualify as genuine Mahāyāna',
      'Oral instructions from unlettered mountain yogis outrank both Vinaya and tantric abhiṣeka',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita insisted that Vajrayāna and Mahāyāna orthodoxy require verifiable Indian canonical lineages and adherence to tantric initiation causality—casting suspicion on unverified indigenous innovations lacking Sanskrit counterparts.',
    teachingTakeaway:
      'Sakya Paṇḍita acted as Tibet’s great canonical gatekeeper against unverified local innovations.',
    distractorAnalysis: {
      1: {
        trapName: 'Nyingma Terma Rule',
        whyTempting: 'Terma revelations are central in Nyingma.',
        refutation: 'Sakya Paṇḍita explicitly critiqued unverified local treasure-claims lacking Indian Sanskrit provenance.',
      },
      2: {
        trapName: 'Geographic Inversion',
        whyTempting: 'Kham later became Rimé heartland.',
        refutation: 'Sakya Paṇḍita demanded *Indian* provenance, and died in 1251.',
      },
      3: {
        trapName: 'Siddha Inversion',
        whyTempting: 'Siddha hagiographies celebrate untamed yogis.',
        refutation: 'Sakya Paṇḍita’s entire *Sdom gsum rab dbye* was written to curb claims that uninitiated realization replaces vows and empowerment.',
      },
    },
  },
  {
    id: 'ts-q070',
    number: 70,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Buddhahood Without Tantric Cause?',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2–3',
    stem: 'What was Sakya Paṇḍita’s causal argument against claiming that Sūtra-level contemplation alone produces the tantric fruit of Mahāmudrā?',
    options: [
      'Sūtra paths take three countless eons of merit and wisdom accumulation, whereas Vajrayāna accelerates Buddhahood solely through its distinctive causes—the four tantric empowerments (dbang bzhi) and subtle-body completion yoga',
      'Sūtra paths cannot lead to Buddhahood at all under any circumstances',
      'The four empowerments are purely decorative ceremonies that have zero causal connection to awakening',
      'Mahāmudrā is an Abhidharma breath technique taught only in the Śrāvakayāna',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita applied strict causal parity: you cannot harvest the swift Vajrayāna crop (Mahāmudrā) using only Sūtra seeds while skipping the specific causes of Vajrayāna (empowerment, samaya, and completion-stage subtle channels).',
    teachingTakeaway:
      'Sakya Paṇḍita’s slogan in Sdom gsum: *no Vajrayāna fruit (Mahāmudrā) without Vajrayāna causes (dbang bzhi + completion yoga).*',
    distractorAnalysis: {
      1: {
        trapName: 'Sūtra Rejection Error',
        whyTempting: 'He emphasizes Tantra’s special swiftness.',
        refutation: 'Sakya Paṇḍita fully affirms Sūtra pāramitā leads to Buddhahood over three countless eons.',
      },
      2: {
        trapName: 'Empty Ritualism Strawman',
        whyTempting: 'Some anti-ritualists dismiss empowerment.',
        refutation: 'Sakya Paṇḍita treats the four empowerments as the indispensable causal gateway of Vajrayāna.',
      },
      3: {
        trapName: 'Vehicle Error',
        whyTempting: 'Breath mindfulness is Śrāvakayāna.',
        refutation: 'Mahāmudrā is universally classified as supreme Mahāyāna/Vajrayāna, never Śrāvakayāna.',
      },
    },
  },
  {
    id: 'ts-q071',
    number: 71,
    tier: 'Basic',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Five Great Texts & Scholarship',
    sourceAnchor: 'Sakya Paṇḍita, Mkhas pa ’jug pa’i sgo (Entrance Gate for the Wise)',
    stem: 'Besides logic and vows, how did Sakya Paṇḍita’s Entrance Gate for the Wise (Mkhas pa ’jug pa’i sgo) shape Tibetan scholarly standards?',
    options: [
      'It codified the classical Indian five sciences—including Sanskrit poetics, composition, debate, and exegetical exposition—as marks of a true Tibetan paṇḍita',
      'It outlawed poetry and rhetoric inside all Tibetan monasteries',
      'It instructed scholars to write exclusively in Mongolian rather than Tibetan',
      'It limited monastic education solely to agricultural accounting',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita imported the full Nālandā ideal of the *paṇḍita*—combining inner Buddhist philosophy with outer sciences of grammar, poetics (*kāvya*), composition, debate, and exposition (*’chad rtsod rtsom gsum*).',
    teachingTakeaway:
      'Sakya Paṇḍita literally earned the title "Paṇḍita" (rarely given to Tibetans) by mastering the full classical Indian scholarly canon.',
    distractorAnalysis: {
      1: {
        trapName: 'Puritanical Ban Myth',
        whyTempting: 'Some austere Vinaya texts warn against worldly arts.',
        refutation: 'Sakya Paṇḍita championed Sanskrit *kāvya* poetics and literary elegance in Tibet.',
      },
      2: {
        trapName: 'Mongol Diplomacy Confusion',
        whyTempting: 'Sakya Paṇḍita famously negotiated with Prince Godan in 1247.',
        refutation: 'His treatises were written in classical Tibetan steeped in Sanskrit scholarship.',
      },
      3: {
        trapName: 'Secular Reduction',
        whyTempting: 'Monasteries did manage estates.',
        refutation: 'Mkhas pa ’jug pa’i sgo covers the three classic scholarly activities: teaching, debating, and composing treatises.',
      },
    },
  },
  {
    id: 'ts-q072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Buddha as Pramāṇabhūta in Tibet',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter (Introductory Chapter); Dharmakīrti, PV 2',
    stem: 'Why did Sakya Paṇḍita insist, against early Tibetan skeptics of logic, that Dharmakīrtian Pramāṇa belongs inside "inner Buddhist science" (nang rig pa) rather than mere secular debate craft?',
    options: [
      'Because Dharmakīrti’s Pramāṇasiddhi chapter proves the Buddha himself is a reliable epistemic authority (pramāṇabhūta) on the Four Noble Truths and liberation, not merely a debater about pots and smoke',
      'Because Dignāga taught that logic alone grants instant Buddhahood without ethical conduct',
      'Because Pramāṇa texts were spoken orally by Śākyamuni inside the Pāli Vinaya Piṭaka',
      'Because Sakya Paṇḍita wanted to replace Madhyamaka emptiness with Nyāya–Vaiśeṣika realism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Some early Tibetans treated Pramāṇa as a neutral worldly "outer science" (like grammar or medicine); Sakya Paṇḍita proved via Dharmakīrti’s *Pramāṇasiddhi* chapter that Buddhist Pramāṇa establishes the reliability of the Four Noble Truths, rebirth, and the Buddha’s omniscience.',
    teachingTakeaway:
      'In Tibet, Sakya Paṇḍita settled the debate: Pramāṇa is soteriological *inner Dharma*, not just secular rhetoric.',
    distractorAnalysis: {
      1: {
        trapName: 'Logic-Only Soteriology',
        whyTempting: 'Sakya Paṇḍita prizes logic.',
        refutation: 'He simultaneously insisted on the Three Vows and compassionate bodhicitta.',
      },
      2: {
        trapName: 'Canonical Provenance Error',
        whyTempting: 'Buddhist logic aligns with Buddha’s empiricism.',
        refutation: 'Dignāga and Dharmakīrti authored their śāstras in the 5th–7th centuries CE, not as Pāli Vinaya.',
      },
      3: {
        trapName: 'Hindu Realist Swap',
        whyTempting: 'Nyāya also studied pramāṇa.',
        refutation: 'Buddhist Pramāṇa refutes Nyāya realism and serves as a staircase to Madhyamaka.',
      },
    },
  },
  {
    id: 'ts-q073',
    number: 73,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Negations (Dgag pa) as Nominal',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–3',
    stem: 'How does Sakya Paṇḍita classify negative entities or absences (med pa / dgag pa)—such as "the absence of a pot on the table"—in contrast to Phya pa’s Sangphu school?',
    options: [
      'Absences are not positive objective knowables existing out in the world; they are conceptual exclusions mediated by mental non-apprehension (ma dmigs pa / anupalabdhi) of a counter-positive',
      'Absences are eternal unconditioned spatial substances hovering over every empty table',
      'Absences are physical subatomic particles detectable only by yogic eyes',
      'Absences cannot even be inferred conventionally and language can never express negation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as he dismantled realist universals, Sakya Paṇḍita dismantled Phya pa’s reification of negations: an absence has zero causal efficacy and is cognized strictly by conceptual exclusion—seeing the bare table and noticing the non-apprehension of a perceivable pot.',
    teachingTakeaway:
      'Note the link to later Sakya–Gelug debates: Sakya Paṇḍita’s nominalism about *med pa* anticipates Gorampa’s suspicion of treating *med dgag* as an ultimate object!',
    distractorAnalysis: {
      1: {
        trapName: 'Vaiśeṣika/Phya pa Realism',
        whyTempting: 'Nyāya–Vaiśeṣika treats *abhāva* (absence) as a real category.',
        refutation: 'Sakya Paṇḍita rejects objective absences precisely as realist reification.',
      },
      2: {
        trapName: 'Materialist Confusion',
        whyTempting: 'Abhidharma discusses subtle matter.',
        refutation: 'An absence is non-material by definition.',
      },
      3: {
        trapName: 'Skeptical Overreach',
        whyTempting: 'Rejecting realist absences sounds like denying negative facts.',
        refutation: 'Sakya Paṇḍita fully accepts *anupalabdhi* (non-apprehension) as a valid form of conventional inference.',
      },
    },
  },
  {
    id: 'ts-q074',
    number: 74,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Non-Dharmakīrtian Epistemology Critique',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1',
    stem: 'Why does Sakya Paṇḍita reject Phya pa’s claim that a single cognition can apprehend a *universal* directly through non-conceptual perception?',
    options: [
      'Because direct perception (mngon sum / pratyakṣa) is strictly concept-free (rtog bral) and registers only unique, momentary, causally efficacious particulars (rang mtshan), never constructed universals',
      'Because direct perception does not exist at all in human beings',
      'Because universals are apprehended solely through the ear consciousness rather than visual perception',
      'Because Dharmakīrti held that only inferential reasoning is valid while perception is always erroneous',
    ],
    correctIndex: 0,
    correctExplanation:
      'Enforcing Dignāga and Dharmakīrti’s strict bifurcation of *pratyakṣa* (non-conceptual, grasping particulars) and *anumāna* (conceptual, operating over universals), Sakya Paṇḍita bars universals from ever entering direct perception.',
    teachingTakeaway:
      'Strict two-pramāṇa hygiene: perception sees *this* warm fire; concepts think "fire in general."',
    distractorAnalysis: {
      1: {
        trapName: 'Perception Denial',
        whyTempting: 'Madhyamaka critiques naive perception.',
        refutation: 'In Pramāṇa, perception is the *primary* non-erroneous cognition.',
      },
      2: {
        trapName: 'Sense-Organ Swap',
        whyTempting: 'Sounds and words belong to hearing.',
        refutation: 'Ear consciousness grasps unique momentary sound-particulars, not universals.',
      },
      3: {
        trapName: 'Inverted Dharmakīrti',
        whyTempting: 'Dharmakīrti wrote extensively on inference.',
        refutation: 'Dharmakīrti actually treats perception as *more* direct and non-erroneous than conceptual inference.',
      },
    },
  },
  {
    id: 'ts-q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Paṇḍita’s Critique of "Natural Liberation" Claims',
    sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2',
    stem: 'What logical tension did Sakya Paṇḍita expose in teachers who simultaneously claimed "mind-nature is already completely pure like gold" and "you need our secret sudden technique to become a Buddha"?',
    options: [
      'If mere possession of intrinsically pure mind-nature already sufficed without causal transformation, all sentient beings would already be Buddhas—rendering even their "sudden technique" redundant; if causal transformation *is* needed, then vows, merit, and empowerment cannot be bypassed',
      'He argued that gold is actually made of mud and therefore mind-nature is permanently impure',
      'He maintained that only animals possess Buddha-nature while humans do not',
      'He agreed that techniques are redundant and advised monks to abandon meditation altogether',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya Paṇḍita corners sudden-shortcut proponents in a crisp dilemma: either realization requires causal conditions (in which case you must respect the full canonical causal complex of accumulation, vows, and abhiṣeka), or it requires none (in which case even your "white panacea" instruction is pointless).',
    teachingTakeaway:
      'A classic anti-shortcut dilemma: either causes matter (so honor all canonical causes) or causes don’t matter (so your special shortcut isn’t needed either).',
    distractorAnalysis: {
      1: {
        trapName: 'Impurity Absolutism',
        whyTempting: 'He critiques hasty Buddha-nature claims.',
        refutation: 'Sakya Paṇḍita affirms Tathāgatagarbha canonically—he rejects skipping the purification path.',
      },
      2: {
        trapName: 'Absurd Restriction',
        whyTempting: 'Pure nonsense distractor.',
        refutation: 'Buddha-nature is universal across all sentient beings in Mahāyāna.',
      },
      3: {
        trapName: 'Anti-Practice Inversion',
        whyTempting: 'Looks like the second horn of his dilemma.',
        refutation: 'Sakya Paṇḍita championed lifelong disciplined practice of Three Vows and Lam ’bras.',
      },
    },
  },
  {
    id: 'ts-q076',
    number: 76,
    tier: 'Basic',
    subfield: 'sakya-pandita-realism',
    topic: 'Sakya Lineage Context',
    sourceAnchor: 'Sakya Paṇḍita, Thub pa’i dgongs gsal; Sakya Five Patriarchs',
    stem: 'Within the classic Sakya lineage of the "Five Venerable Masters" (Sa skya gong ma lnga), where does Sakya Paṇḍita Kunga Gyaltsen stand?',
    options: [
      'As the fourth patriarch (nephew of Jetsun Drakpa Gyaltsen and uncle of Chögyal Phagpa), famed for fusing Indian Pramāṇa and Three-Vow orthodoxy with Sakya Lam ’bras',
      'As the founder of Jonang Monastery and author of the Mountain Doctrine',
      'As the Gelug student who compiled Tsongkhapa’s Lam rim chen mo notes',
      'As an 8th-century imperial minister who debated Kamalaśīla at Samye',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Five Sakya Forefathers are Sachen Kunga Nyingpo, Sonam Tsemo, Drakpa Gyaltsen, Sakya Paṇḍita (4th), and Chögyal Phagpa (5th)—making Sakya Paṇḍita the towering intellectual jewel of the early Sakya dynasty.',
    teachingTakeaway:
      'Know the Sakya Gongma Nga: Sachen → Sonam Tsemo → Drakpa Gyaltsen → Sakya Paṇḍita → Phagpa.',
    distractorAnalysis: {
      1: {
        trapName: 'Jonang Founder Swap',
        whyTempting: 'Dolpopa actually studied at Sakya in his youth!',
        refutation: 'Dolpopa (14th c.) authored the Mountain Doctrine and built Jonang’s stupa, not Sakya Paṇḍita.',
      },
      2: {
        trapName: 'Gelug Disciple Swap',
        whyTempting: 'Gyaltsab Je and Khedrup Je were Tsongkhapa’s chief disciples.',
        refutation: 'Sakya Paṇḍita lived in the 12th–13th century, long before Tsongkhapa.',
      },
      3: {
        trapName: 'Imperial Era Confusion',
        whyTempting: 'Samye had key lay ministers like Ba Salnang.',
        refutation: 'Sakya Paṇḍita lived 450 years after the Samye Debate.',
      },
    },
  },
  {
    id: 'ts-q077',
    number: 77,
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    topic: 'Relations (’Brel pa) in Tshad ma rigs gter',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 6 (Examination of Relations)',
    stem: 'Following Dharmakīrti’s Sambandhaparīkṣā in Tshad ma rigs gter, how does Sakya Paṇḍita analyze causal and essential relations (’brel pa)—such as fire and smoke—against Sangphu realism?',
    options: [
      'A "relation" is not an objective third entity linking two things; only individual causally sequential particulars exist, while conceptual thought superimposes "relation" upon noticing invariable regularity',
      'Every relation is a permanent invisible wire woven into space by Brahmā',
      'Causal relations exist objectively only when no human mind observes them',
      'Relations are identical with Ālayavijñāna’s seed-storage chambers',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chapter 6 of Rigs gter, Sakya Paṇḍita deploys Dharmakīrti’s anti-realist critique of relations: if a relation R linked A and B, R would need another relation R’ to link R to A, generating infinite regress; hence only sequential particulars exist while "relation" is conceptual imputation.',
    teachingTakeaway:
      'Infinite regress argument against realist relations: if Relation R needs another hook to attach to A and B, stop at particulars + conceptual synthesis.',
    distractorAnalysis: {
      1: {
        trapName: 'Theistic Realism',
        whyTempting: 'Nyāya sometimes invokes Īśvara.',
        refutation: 'Buddhist Pramāṇa rejects Brahmā and objective relational threads.',
      },
      2: {
        trapName: 'Mind-Independence Twist',
        whyTempting: 'Particulars exist independently of conceptual thought.',
        refutation: 'Sakya Paṇḍita holds *relations* are specifically conceptual, not mind-independent entities.',
      },
      3: {
        trapName: 'Yogācāra Category Mix-Up',
        whyTempting: 'Ālaya holds causal seeds.',
        refutation: 'Dharmakīrti’s Sambandhaparīkṣā critique of relations is Sautrāntika nominalist logic, not ālayavijñāna mechanics.',
      },
    },
  },
  {
    id: 'ts-q078',
    number: 78,
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    topic: 'Later Kagyu Rejoinders to Sakya Paṇḍita',
    sourceAnchor: 'Jamyang Chökyi Drakpa; 8th Karmapa Mikyö Dorje',
    stem: 'How did Kagyu defenders respond to Sakya Paṇḍita’s charge in Sdom gsum rab dbye that Sūtra-Mahāmudrā lacked authentic Indian canonical precedent?',
    options: [
      'They cited Indian works like Maitrīpa’s Tattvadaśaka, Ratnagotravibhāga, and Saraha’s dohās to argue that non-conceptual Mahāmudrā insight grounded in Buddha-nature is authentically Indian and compatible with gradual ethics',
      'They admitted Gampopa invented Mahāmudrā entirely in Tibet without any Indian precursors',
      'They rejected all Indian śāstras and claimed Tibetan teachers superseded Śākyamuni Buddha',
      'They argued Sakya Paṇḍita secretly copied Sdom gsum rab dbye from Phya pa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kagyu responders—from early Drukpa and Drigung masters to the 8th Karmapa Mikyö Dorje and Padma Karpo—mounted textual counter-proofs from Maitrīpa, Saraha, and the Uttaratantra showing Indian masters themselves taught direct essence-recognition alongside gradual pāramitās.',
    teachingTakeaway:
      'Both sides fought using *Indian canonical proof-texts*: Sakya Paṇḍita demanded tantric initiation texts; Kagyu cited Maitrīpa and Uttaratantra.',
    distractorAnalysis: {
      1: {
        trapName: 'Capitulation Myth',
        whyTempting: 'Sakya Paṇḍita’s critique was sharp.',
        refutation: 'Kagyu fiercely defended the Indian pedigree of Mahāmudrā through Tilopa, Nāropa, and Maitrīpa.',
      },
      2: {
        trapName: 'Heresy Fabrication',
        whyTempting: 'Some polemics accused Kagyu of anti-scripturalism.',
        refutation: 'No Kagyu master ever claimed to supersede Śākyamuni Buddha.',
      },
      3: {
        trapName: 'Chronological/Doctrinal Nonsense',
        whyTempting: 'Phya pa and Sakya Paṇḍita were linked.',
        refutation: 'Phya pa wrote on logic and Madhyamaka, never Three-Vow polemics against Kagyu.',
      },
    },
  },

  // Subfield 3: tsongkhapa-gelug-prasangika (79..93)
  {
    id: 'ts-q079',
    number: 79,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s Three Principal Aspects',
    sourceAnchor: 'Tsongkhapa, Lam gtso rnam gsum (Three Principal Aspects of the Path)',
    stem: 'Which three foundational realizations form the complete synthesis of Tsongkhapa’s concise classic Three Principal Aspects of the Path (Lam gtso rnam gsum)?',
    options: [
      'Renunciation (nges ’byung), bodhicitta (byang chub kyi sems), and the correct view of emptiness (yang dag pa’i lta ba)',
      'Blind faith, silent trance, and rejection of monastic vows',
      'Primordial purity (ka dag), spontaneous presence (lhun grub), and Rainbow Body (’ja’ lus)',
      'Other-emptiness (gzhan stong), Kālacakra astronomy, and apoha nominalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'In just fourteen verses, Tsongkhapa distills Atiśa’s Three Scopes and Madhyamaka into Renunciation (turning away from saṃsāra), Bodhicitta (compassion for all beings), and Correct View (union of emptiness and dependent appearance).',
    teachingTakeaway:
      'Lam gtso rnam gsum is the pocket summary of the entire 1,000-page Lam rim chen mo.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Gelug Caricature',
        whyTempting: 'Contrasts sharply with Gelug values.',
        refutation: 'Tsongkhapa championed reasoned conviction, analytical insight, and strict monastic Vinaya.',
      },
      2: {
        trapName: 'Nyingma Triad Swap',
        whyTempting: 'Another famous Tibetan triad.',
        refutation: 'Ka dag, lhun grub, and Rainbow Body belong to Longchenpa’s Nyingma Dzogchen.',
      },
      3: {
        trapName: 'Cross-School Mix',
        whyTempting: 'Real Tibetan philosophical topics.',
        refutation: 'Gzhan stong is Jonang and apoha is Sakya Paṇḍita’s specialty—not Tsongkhapa’s Three Principal Aspects.',
      },
    },
  },
  {
    id: 'ts-q080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Appearance Dispels Eternalism; Emptiness Dispels Nihilism',
    sourceAnchor: 'Tsongkhapa, Lam gtso rnam gsum vv. 11–13',
    stem: 'What counter-intuitive reversal does Tsongkhapa articulate in Verse 12 of Three Principal Aspects of the Path regarding how appearance and emptiness eliminate the two extremes?',
    options: [
      'Appearance (seeing things as dependently arisen) dispels the extreme of existence/eternalism, while emptiness (seeing dependence entails lack of inherence) dispels the extreme of non-existence/nihilism',
      'Only silent meditation eliminates both extremes, because philosophical reasoning always deepens delusion',
      'Emptiness alone destroys both extremes, rendering conventional appearances completely dispensable',
      'Eternalism is cured by affirming permanent Buddha-nature, while nihilism is cured by rejecting dependent origination',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa’s celebrated reversal in Lam gtso rnam gsum v. 12: beginners assume emptiness cures eternalism and appearance cures nihilism. Tsongkhapa goes deeper: seeing unfailing dependent *appearance* itself refutes eternalism (since anything dependent cannot be self-existent), while understanding *emptiness* as dependent relationality refutes nihilism.',
    teachingTakeaway:
      'In Lam gtso rnam gsum v. 12, Tsongkhapa flips the beginner cliché: *appearance* cures eternalism, and *emptiness* cures nihilism.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietist Escape',
        whyTempting: 'Madhyamaka transcends conceptual extremes.',
        refutation: 'Tsongkhapa attributes the elimination of extremes specifically to realizing appearance and emptiness together via analytical wisdom.',
      },
      2: {
        trapName: 'One-Sided Emptiness',
        whyTempting: 'Emptiness is the ultimate truth.',
        refutation: 'Tsongkhapa insists emptiness *without* dependent appearance risks nihilism.',
      },
      3: {
        trapName: 'Inverted Doctrine',
        whyTempting: 'Swaps Jonang-like phrasing with anti-dependent origination.',
        refutation: 'Tsongkhapa rejects permanent Buddha-nature substantialism and places dependent origination at the center.',
      },
    },
  },
  {
    id: 'ts-q081',
    number: 81,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Legs bshad snying po Hermeneutics',
    sourceAnchor: 'Tsongkhapa, Legs bshad snying po (Essence of True Eloquence)',
    stem: 'What primary criterion does Tsongkhapa establish in Essence of True Eloquence (Legs bshad snying po) to separate definitive (nges don) from provisional (drang don) Mahāyāna sūtras?',
    options: [
      'A scripture is definitive (nītārtha) when its literal teaching concerns ultimate emptiness of intrinsic existence (śūnyatā); it is provisional (neyārtha) when it teaches conventional arising, three natures with intrinsic paratantra, or positive Buddha-nature requiring interpretation',
      'Any sūtra composed later in Tibetan history is definitive, while earlier Indian sūtras are provisional',
      'Only the Third Turning Saṃdhinirmocana Sūtra is strictly definitive, while Prajñāpāramitā requires re-interpretation',
      'Definitiveness depends entirely on whether a sūtra was recited by Ānanda or Mañjuśrī',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following the Akṣayamatinirdeśa Sūtra and Candrakīrti against Yogācāra and Dolpopa, Tsongkhapa argues in Legs bshad snying po that definitive scriptures teach the *ultimate truth* directly (emptiness of svabhāva), whereas provisional scriptures teach conventional entities or pedagogical encouragements.',
    teachingTakeaway:
      'In Legs bshad snying po, subject matter (ultimate emptiness vs. conventional phenomena) defines nītārtha—putting Second Turning Prajñāpāramitā on top.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Fabrication',
        whyTempting: 'Textual layers exist.',
        refutation: 'Tsongkhapa relies strictly on Indian Mahāyāna canons and hermeneutical sūtras.',
      },
      2: {
        trapName: 'Yogācāra/Jonang Ranking',
        whyTempting: 'Saṃdhinirmocana itself makes this claim in Ch. 7.',
        refutation: 'Tsongkhapa devotes the first half of Legs bshad snying po to explaining why Yogācāra’s Third-Turning hierarchy is itself provisional compared to Madhyamaka.',
      },
      3: {
        trapName: 'Reciter Criterion Error',
        whyTempting: 'Ānanda and Mañjuśrī are canonical figures.',
        refutation: 'Hermeneutical validity rests on *meaning* (artha: ultimate vs. conventional), not who recited the sūtra.',
      },
    },
  },
  {
    id: 'ts-q082',
    number: 82,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa on Autonomous Syllogisms',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo; Rtsa she ṭīk chen (on Prasannapadā Ch. 1)',
    stem: 'Why does Tsongkhapa maintain that Prāsaṅgikas reject "autonomous syllogisms" (svatantrānumāna / rang rgyud) while still using valid logical inferences?',
    options: [
      'Because Bhāviveka’s autonomous syllogism requires both debaters to agree on a subject (e.g., "a sprout") that appears identically through intrinsic character (svalakṣaṇa), whereas Prāsaṅgikas use other-acknowledged consequences (gzhan grags) without assuming intrinsic subjects',
      'Because Prāsaṅgikas refuse to accept the logical law of non-contradiction even in everyday speech',
      'Because Prāsaṅgikas accept autonomous syllogisms exclusively for proving God’s existence',
      'Because autonomous syllogisms were invented by Heshang Moheyan in China',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa locates the Prāsaṅgika/Svātantrika split over *svatantra* precisely in ontology: Bhāviveka’s formal syllogism presupposes a commonly appearing subject established by its own intrinsic character (*rang mtshan*); Candrakīrti rejects intrinsic character even conventionally, using consequences (*prasaṅga*) or *other-acknowledged* inferences (*gzhan grags*).',
    teachingTakeaway:
      'Prāsaṅgikas do NOT reject logic—they reject Svātantrika’s *intrinsic-character presupposition* inside the subject of a syllogism.',
    distractorAnalysis: {
      1: {
        trapName: 'Irrationalist Strawman',
        whyTempting: 'Rejecting svatantra sounds like rejecting syllogistic validity.',
        refutation: 'Tsongkhapa insists Prāsaṅgikas produce valid inferential conviction via *gzhan grags* (inference grounded in opponent’s own acknowledged conventions).',
      },
      2: {
        trapName: 'Theistic Non-Sequitur',
        whyTempting: 'Syllogisms appear in natural theology.',
        refutation: 'Every Buddhist school refutes a creator god (Īśvara).',
      },
      3: {
        trapName: 'Chinese Attribution Error',
        whyTempting: 'Moheyan is a frequent foil.',
        refutation: 'Autonomous syllogisms were formulated in India by Bhāviveka.',
      },
    },
  },
  {
    id: 'ts-q083',
    number: 83,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Mental vs. Non-Mental External Objects',
    sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal (on Madhyamakāvatāra Ch. 6)',
    stem: 'Unlike Yogācāra and Śāntarakṣita’s Yogācāra–Svātantrika, what position does Tsongkhapa’s Gelug Prāsaṅgika adopt regarding external physical objects (phyi don)?',
    options: [
      'External material objects exist conventionally on equal footing with consciousness—neither external matter nor mind possesses intrinsic existence, so denying external matter conventionally is unnecessary and un-Candrakīrtian',
      'External objects exist ultimately while internal minds do not exist even conventionally',
      'External objects exist neither ultimately nor conventionally—only non-dual ālayavijñāna exists',
      'External objects exist only when perceived by omniscient Buddhas',
    ],
    correctIndex: 0,
    correctExplanation:
      'One of Tsongkhapa’s Eight Uncommon Tenets follows Candrakīrti’s critique of Yogācāra in MA Ch. 6: if mind is empty of intrinsic nature, there is no reason to privilege internal mind over external pots conventionally—both exist equally by nominal dependent designation.',
    teachingTakeaway:
      'Parity of the Two Realms in Gelug Prāsaṅgika: external pots and internal consciousness are *equally* empty ultimately and *equally* real conventionally.',
    distractorAnalysis: {
      1: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Contrasts matter and mind.',
        refutation: 'Prāsaṅgika denies *ultimate* intrinsic existence to both matter and mind.',
      },
      2: {
        trapName: 'Yogācāra/Śāntarakṣita Position',
        whyTempting: 'This is genuine Yogācāra–Svātantrika doctrine.',
        refutation: 'Tsongkhapa explicitly identifies rejecting external objects conventionally as a Yogācāra error refuted by Candrakīrti.',
      },
      3: {
        trapName: 'Berkeleyan Twist',
        whyTempting: 'Resembles Western idealism.',
        refutation: 'Tsongkhapa’s conventional external world operates via ordinary dependent causation, not divine perception.',
      },
    },
  },
  {
    id: 'ts-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Two Obscurations in Gelug Prāsaṅgika',
    sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal; Lam rim chen mo',
    stem: 'How does Tsongkhapa distinguish afflictive obscurations (nyon sgrib / kleśāvaraṇa) from cognitive obscurations (shes sgrib / jñeyāvaraṇa)?',
    options: [
      'Afflictive obscurations are active grasping at true establishment (and the emotions it breeds), whereas cognitive obscurations are the subtle residual *imprints* (bag chags) of intrinsic-existence appearances that persist in Arhats until Buddhahood',
      'Afflictive obscurations are physical sicknesses, whereas cognitive obscurations are ignorance of Sanskrit grammar',
      'Cognitive obscurations are eliminated first at the path of seeing, while afflictive obscurations remain until Buddhahood',
      'Both obscurations are totally imaginary and require no meditation to remove',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Gelug Prāsaṅgika, grasping at true existence (*bden ’dzin*) itself belongs to *afflictive* obscurations (eliminated by Arhats and 8th-bhūmi Bodhisattvas), while *cognitive* obscurations are the deep dualistic *imprints* making things still *appear* falsely as if truly existent (eliminated only at Buddhahood).',
    teachingTakeaway:
      'Notice the sharp Gelug twist: grasping at intrinsic existence is an *afflictive* obscuration (even Arhats abandon it!); only its lingering *mistaken appearance-imprints* are cognitive obscurations.',
    distractorAnalysis: {
      1: {
        trapName: 'Mundane Trivialization',
        whyTempting: 'Obscuration sounds like ignorance of facts.',
        refutation: 'Shes sgrib specifically blocks simultaneous non-dual omniscience of Two Truths, not grammar trivia.',
      },
      2: {
        trapName: 'Reversed Sequence',
        whyTempting: 'Both are major soteriological obstacles.',
        refutation: 'Afflictive obscurations are always abandoned *earlier* (for liberation/Arhatship) than cognitive obscurations (for Buddhahood).',
      },
      3: {
        trapName: 'Antinomian Dismissal',
        whyTempting: 'Ultimately all obscurations are empty.',
        refutation: 'Conventionally, removing both obscurations requires the entire Bodhisattva path of ten bhūmis.',
      },
    },
  },
  {
    id: 'ts-q085',
    number: 85,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Three Criteria of Conventional Existence',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā); Dbu ma dgongs pa rab gsal',
    stem: 'What are Tsongkhapa’s three famous criteria determining whether something legitimately exists conventionally (tha snyad du yod pa)—distinguishing a real conventional snake from a "snake" mistakenly seen in a coiled rope?',
    options: [
      '(1) Known to a conventional consciousness, (2) not invalidated by another conventional valid cognition, and (3) not invalidated by ultimate reasoning investigating intrinsic existence',
      '(1) Eternal, (2) partless, and (3) independent of human language',
      '(1) Written in Sanskrit, (2) memorized by monks, and (3) approved by a tantric lama',
      '(1) Perceived only in deep sleep, (2) invisible to ordinary eyes, and (3) self-established',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa’s three criteria explain why a conventional rope exists (known conventionally, unrefuted by turning on a flashlight, unrefuted by ultimate analysis *of its mere existence*), whereas a rope-snake or inherently existent self fails criterion 2 or 3.',
    teachingTakeaway:
      'Three-part conventionality filter: (1) recognized conventionally + (2) passes flashlight test + (3) doesn’t claim intrinsic existence.',
    distractorAnalysis: {
      1: {
        trapName: 'Svabhāva Definition',
        whyTempting: 'Sounds like metaphysical criteria.',
        refutation: 'Those three properties define *intrinsic existence*—the very impossibility Madhyamaka refutes.',
      },
      2: {
        trapName: 'Institutional Strawman',
        whyTempting: 'Gelug values Sanskrit and lamas.',
        refutation: 'Tsongkhapa’s criteria are epistemological, applying to ordinary perceptions like ropes and water.',
      },
      3: {
        trapName: 'Dream-State Inversion',
        whyTempting: 'Dreams are classic Buddhist similes.',
        refutation: 'Tsongkhapa’s criteria distinguish *real* waking conventions from *illusory* mistakes like dream elephants or rope-snakes.',
      },
    },
  },
  {
    id: 'ts-q086',
    number: 86,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Two-Truths Simultaneous Perception at Buddhahood',
    sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal; Legs bshad snying po',
    stem: 'In Tsongkhapa’s Prāsaṅgika, how does a Buddha’s omniscience cognize the Two Truths compared to a trainee Bodhisattva on the path?',
    options: [
      'Trainee Bodhisattvas alternate between non-dual meditative equipoise on emptiness and post-equipoise perception of illusory appearances, whereas a Buddha cognizes both conventional appearances and ultimate emptiness simultaneously in every single instant',
      'A Buddha perceives only ultimate emptiness and loses all awareness of suffering sentient beings',
      'A Buddha perceives only conventional appearances because emptiness disappears after enlightenment',
      'Trainee Bodhisattvas see both truths simultaneously from the first day, whereas Buddhas only see one truth',
    ],
    correctIndex: 0,
    correctExplanation:
      'Eliminating cognitive obscurations (shes sgrib) at Buddhahood heals the split between meditative equipoise (*mnyam gzhag*, seeing emptiness without conventional appearances) and post-meditation (*rjes thob*, seeing illusion-like appearances)—enabling simultaneous cognition of both truths.',
    teachingTakeaway:
      'Training = alternating Two Truths; Buddhahood = effortless simultaneous cognition of Two Truths.',
    distractorAnalysis: {
      1: {
        trapName: 'Quietistic Nirvana Error',
        whyTempting: 'Mnyam gzhag suspends dualistic appearances.',
        refutation: 'If a Buddha lost awareness of sentient beings, compassionate activity (Nirmāṇakāya) would be impossible.',
      },
      2: {
        trapName: 'Emptiness Abandonment Error',
        whyTempting: 'Sometimes emptiness is called a raft.',
        refutation: 'A Buddha’s Dharmakāya is uninterrupted direct realization of emptiness.',
      },
      3: {
        trapName: 'Inverted Path Order',
        whyTempting: 'Reverses trainee and Buddha.',
        refutation: 'Simultaneous cognition of Two Truths is the unique defining fruition of Buddhahood.',
      },
    },
  },
  {
    id: 'ts-q087',
    number: 87,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s New Kadampa Identity',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Opening Lineage Homage)',
    stem: 'Why was Tsongkhapa’s Ganden/Gelug order originally known as the "New Kadampa" (bka’ gdams gsar ma)?',
    options: [
      'Because Tsongkhapa explicitly revived Atiśa’s and Dromtön’s Kadampa emphasis on strict monastic Vinaya, Three Scopes lam rim, and lojong mind-training as the indispensable foundation for Prāsaṅgika and Tantra',
      'Because Tsongkhapa physically relocated Reting Monastery to China',
      'Because he rejected Atiśa’s Bodhipathapradīpa in favor of Nyingma Atiyoga',
      'Because he abolished monastic celibacy across Tibet',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa received multiple Kadampa lineages directly and structured Lam rim chen mo expressly on Atiśa’s Bodhipathapradīpa, reviving monastic Vinaya rigor and Three-Scope gradualism under the banner "New Kadampa" (later "Gandenpa" / "Gelug").',
    teachingTakeaway:
      'Gelug = New Kadampa: Atiśa’s gradual ethics + Sangphu debate + Candrakīrti’s Prāsaṅgika + Anuttarayoga Tantra.',
    distractorAnalysis: {
      1: {
        trapName: 'Geographic Fabrication',
        whyTempting: 'Gelug later spread to China and Mongolia.',
        refutation: 'Tsongkhapa founded Ganden Monastery near Lhasa in 1409; Reting remained north of Lhasa.',
      },
      2: {
        trapName: 'Wrong School Lineage',
        whyTempting: 'Tsongkhapa studied with teachers of all traditions in his youth.',
        refutation: 'Lam rim chen mo opens with direct homage to Atiśa’s Bodhipathapradīpa.',
      },
      3: {
        trapName: 'Inverted Reform',
        whyTempting: 'Reforms sometimes relax rules.',
        refutation: 'Tsongkhapa’s "Virtuous Order" (dge lugs) was famous precisely for *intensifying* Vinaya celibacy and monastic discipline.',
      },
    },
  },
  {
    id: 'ts-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Tsongkhapa’s Sngags rim chen mo',
    sourceAnchor: 'Tsongkhapa, Sngags rim chen mo (Great Exposition of Secret Mantra)',
    stem: 'How does Tsongkhapa integrate his strict non-affirming emptiness (med dgag) into Highest Yoga Tantra (Anuttarayoga) in the Great Exposition of Secret Mantra?',
    options: [
      'The subtle "mind of clear light" (’od gsal) experienced when winds dissolve into the central channel realizes the exact same non-affirming emptiness (med dgag) as sūtra Prāsaṅgika, only with vastly heightened subjective bliss and subtlety',
      'Secret Mantra abandons emptiness completely and adopts Dolpopa’s permanent gzhan stong Dharmadhātu',
      'Tantric clear light is classified as an unconditioned substance truly established from its own side',
      'Tsongkhapa prohibits Gelug monks from studying Guhyasamāja or Cakrasaṃvara tantras',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa’s masterstroke in Sngags rim chen mo is holding the *object* of realization (emptiness = med dgag) identical across Sūtra and Tantra, while attributing Vajrayāna’s swiftness to the superior *subject*—the blissful, subtlest clear-light mind.',
    teachingTakeaway:
      'Sūtra vs. Tantra in Gelug: *same emptiness* (object), *subtler blissful clear-light mind* (subject).',
    distractorAnalysis: {
      1: {
        trapName: 'Shentong Swap',
        whyTempting: 'Tantric clear light sounds very Shentong-like.',
        refutation: 'Tsongkhapa explicitly denies that tantric clear light changes emptiness into an affirming or truly existent substance.',
      },
      2: {
        trapName: 'Clear-Light Reification',
        whyTempting: 'Clear light is the subtlest consciousness.',
        refutation: 'Even the fundamental mind of clear light is impermanent/dependent in its functioning and strictly empty of true existence.',
      },
      3: {
        trapName: 'Anti-Tantra Gelug Myth',
        whyTempting: 'Gelug is famous for exoteric debate.',
        refutation: 'Tsongkhapa wrote massive Guhyasamāja commentaries and founded Gyuto/Gyume tantric colleges.',
      },
    },
  },
  {
    id: 'ts-q089',
    number: 89,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Refuting Both Extremes via Nominal Imputation',
    sourceAnchor: 'Tsongkhapa, Rtsa she ṭīk chen (Ocean of Reasoning, Ch. 24)',
    stem: 'Why does Tsongkhapa insist that saying phenomena exist "solely by nominal imputation" (ming rkyang btags yod tsam) does NOT mean anyone can wish a rock into gold merely by renaming it?',
    options: [
      'Because valid nominal imputation requires an appropriate conventional basis of imputation (gdags gzhi) and unimpaired conventional causal efficacy—a rock lacks the conventional qualities and consensus grounds for "gold"',
      'Because "nominal imputation" means rocks possess intrinsic gold-atoms secretly underneath',
      'Because only Gelug abbots possess the authority to name physical objects',
      'Because rocks do not exist even conventionally while gold exists ultimately',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Ocean of Reasoning, Tsongkhapa explains that "merely imputed by name and concept" (*btags yod*) denies intrinsic self-nature (*svabhāva*), NOT objective conventional constraints: naming presupposes an appropriate dependent basis and unharmed conventional validity.',
    teachingTakeaway:
      'Merely imputed ≠ arbitrary whim! A dollar bill works by social/conceptual convention, yet you can’t scribble "$100" on a napkin and buy a car.',
    distractorAnalysis: {
      1: {
        trapName: 'Hidden Substance Error',
        whyTempting: 'Explains stability via hidden essence.',
        refutation: 'Tsongkhapa rejects hidden intrinsic essences even conventionally.',
      },
      2: {
        trapName: 'Authoritarian Absurdity',
        whyTempting: 'Exaggerates institutional authority.',
        refutation: 'Conventional naming belongs to ordinary worldly consensus (*’jig rten grags sde*).',
      },
      3: {
        trapName: 'Asymmetric Existence',
        whyTempting: 'Distorts Two Truths.',
        refutation: 'Both rocks and gold exist equally conventionally and lack intrinsic existence equally ultimately.',
      },
    },
  },
  {
    id: 'ts-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Difference Between Non-Finding & Negation',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā: "Not finding ≠ finding non-existence")',
    stem: 'What critical logical safeguard does Tsongkhapa articulate with the maxim: "Not finding X under ultimate analysis is not the same as proving X does not exist conventionally"?',
    options: [
      'Ultimate analysis searches *only* for an intrinsically established object; failing to find an intrinsic pot refutes intrinsic potness, not the conventional pot established by ordinary eyes',
      'If ultimate analysis fails to find something, that proves the object must be an eternal invisible soul',
      'Ultimate analysis is incapable of ever refuting anything, even intrinsic existence',
      'Conventional eyes are always lying, so nothing seen by eyes exists conventionally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa distinguishes *ma rnyed pa* ("failing to find X under search Y") from *med par grub pa* ("establishing X’s non-existence"). When ultimate reasoning searches for an *inherently existent* pot and finds nothing, it disproves *inherence*—never the conventional pot.',
    teachingTakeaway:
      'Using an X-ray machine and failing to see a ghost proves no dense bone-ghost exists—not that the person’s skin doesn’t exist.',
    distractorAnalysis: {
      1: {
        trapName: 'Argument from Ignorance',
        whyTempting: 'Misinterprets unfindability as hiddenness.',
        refutation: 'Failing to find an intrinsically real self under exhaustive search *does* prove no intrinsic self exists.',
      },
      2: {
        trapName: 'Reasoning Skepticism',
        whyTempting: 'Weakens logical analysis.',
        refutation: 'Tsongkhapa maintains ultimate reasoning decisively refutes true establishment (*bden grub*).',
      },
      3: {
        trapName: 'Conventional Illusionism',
        whyTempting: 'Candrakīrti calls worldly senses mistaken.',
        refutation: 'Tsongkhapa explains eye consciousness errs regarding the *appearance of inherence*, not regarding conventional pots.',
      },
    },
  },
  {
    id: 'ts-q091',
    number: 91,
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Non-Analytical Cessation (So sor brtags min gyi ’gog pa)',
    sourceAnchor: 'Tsongkhapa, Dka’ gnad brgyad; Abhidharma comparisons',
    stem: 'In comparing Prāsaṅgika with Vaibhāṣika and Yogācāra inside Tsongkhapa’s Eight Uncommon Tenets, how does Gelug Prāsaṅgika treat "non-analytical cessation" and "analytical cessation" (nirvāṇa)?',
    options: [
      'Analytical cessation (true cessation / nirvāṇa) is an ultimate truth—namely, the emptiness of a mindstream permanently freed of adventitious stains—rather than an intrinsically existing unconditioned substance',
      'True cessation is a physical diamond chamber located outside the galaxy',
      'Non-analytical cessation alone constitutes Mahāyāna Buddhahood',
      'Both cessations are entirely rejected as non-existent in every sense',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa identifies true cessation (*nirodhasatya*) with ultimate truth (*emptiness*) characterized by the irreversible elimination of defilements via wisdom—rejecting Sarvāstivāda’s view of cessation as a separate, real unconditioned substance (*dravya*).',
    teachingTakeaway:
      'In Gelug Prāsaṅgika, nirvāṇa (true cessation) is not a separate ontological realm—it is the mind’s emptiness permanently purified of obscurations.',
    distractorAnalysis: {
      1: {
        trapName: 'Spatial Heaven Fallacy',
        whyTempting: 'Pure Lands sound spatial.',
        refutation: 'Nirvāṇa as true cessation is the unconditioned emptiness of a purified continuum, not a physical place.',
      },
      2: {
        trapName: 'Cessation Swap',
        whyTempting: 'Both terms share "cessation."',
        refutation: 'Non-analytical cessation is mere absence of conditions for an event to arise—never liberating nirvāṇa.',
      },
      3: {
        trapName: 'Nihilistic Reduction',
        whyTempting: 'Heart Sūtra says "no cessation."',
        refutation: 'The Heart Sūtra denies *intrinsic* cessation; Tsongkhapa firmly upholds conventional/nominal true cessation.',
      },
    },
  },
  {
    id: 'ts-q092',
    number: 92,
    tier: 'Basic',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Rendawa & Tsongkhapa’s Teacher',
    sourceAnchor: 'Biographies of Je Tsongkhapa; Rendawa Zhönnu Lodrö',
    stem: 'Which Sakya master served as Je Tsongkhapa’s chief teacher in Madhyamaka and Candrakīrti’s Madhyamakāvatāra before Gelug and Sakya diverged polemically?',
    options: [
      'Rendawa Zhönnu Lodrö (1349–1412)',
      'Gorampa Sönam Senge (1429–1489)',
      'Dolpopa Sherab Gyaltsen (1292–1361)',
      'Ju Mipham Gyatso (1846–1912)',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya master Rendawa Zhönnu Lodrö championed Prāsaṅgika Madhyamaka against Jonang Shentong and taught Madhyamakāvatāra and Abhidharmasamuccaya to young Tsongkhapa—making Tsongkhapa’s later divergence from Rendawa’s Sakya followers deeply poignant.',
    teachingTakeaway:
      'Tsongkhapa and Sakya shared a common root in Rendawa before Gorampa and Taktsang launched the 15th-century Sakya critique.',
    distractorAnalysis: {
      1: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Gorampa is the famous Sakya Madhyamaka figure.',
        refutation: 'Gorampa was born ten years *after* Tsongkhapa died (1419).',
      },
      2: {
        trapName: 'Jonang Chronology Swap',
        whyTempting: 'Dolpopa preceded Tsongkhapa.',
        refutation: 'Dolpopa died when Tsongkhapa was four years old, and Tsongkhapa strongly opposed Dolpopa’s Shentong.',
      },
      3: {
        trapName: '19th-Century Anachronism',
        whyTempting: 'Mipham engaged Gelug Madhyamaka.',
        refutation: 'Mipham lived four and a half centuries after Tsongkhapa.',
      },
    },
  },
  {
    id: 'ts-q093',
    number: 93,
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    topic: 'Innate vs. Acquired Self-Grasping',
    sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā: Lhan skyes vs. Kun btags)',
    stem: 'Why does Tsongkhapa warn meditators not to focus Madhyamaka analysis exclusively on "acquired philosophical" views of self (kun btags bdag ’dzin) like Sāṃkhya puruṣa or Vaiśeṣika substance?',
    options: [
      'Because philosophical doctrines are held only by scholars, whereas liberation requires uprooting the *innate* grasping at true existence (lhan skyes bdag ’dzin) shared even by animals and ordinary humans',
      'Because philosophical views of self are actually true and cannot be refuted by Madhyamaka',
      'Because only non-Buddhists possess innate grasping, while Buddhists possess only acquired grasping',
      'Because innate grasping vanishes automatically upon taking monastic robes without wisdom analysis',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa emphasizes that refuting a creator god or a permanent Cartesian/Sāṃkhya soul merely removes *intellectually acquired* delusions (*kun btags*); genuine liberation demands identifying and refuting the *innate* pre-philosophical reflex (*lhan skyes*) that sees "I" and "pot" as self-established.',
    teachingTakeaway:
      'Refuting philosophical theories is easy; catching the *innate gut reflex* of solid "me-ness" is Tsongkhapa’s real meditation target.',
    distractorAnalysis: {
      1: {
        trapName: 'Philosophical Capitulation',
        whyTempting: 'Suggests they resist refutation.',
        refutation: 'Tsongkhapa regards acquired views as *easier* to refute than innate grasping.',
      },
      2: {
        trapName: 'Sectarian Inversion',
        whyTempting: 'Distinguishes Buddhists and non-Buddhists.',
        refutation: 'All unawakened beings—Buddhist or non-Buddhist—carry *innate* grasping until realizing emptiness.',
      },
      3: {
        trapName: 'Ritual Automaticity',
        whyTempting: 'Ordination is transformative.',
        refutation: 'Monastic vows restrain overt conduct; only prajñā uproots innate ignorance.',
      },
    },
  },

  // Subfield 4: gorampa-sakya-critique (94..107)
  {
    id: 'ts-q094',
    number: 94,
    tier: 'Basic',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa’s Threefold View Classification',
    sourceAnchor: 'Gorampa Sönam Senge, Lta ba’i shan ’byed',
    stem: 'In Gorampa’s Lta ba’i shan ’byed (Distinguishing the Views), what three categories map the Tibetan Madhyamaka landscape?',
    options: [
      'Eternalist excess (Dolpopa’s Shentong), nihilistic excess (Tsongkhapa’s med dgag), and the authentic Middle Way free of four extremes (Sakya spros bral)',
      'Sautrāntika, Vaibhāṣika, and Pudgalavāda',
      'Kriyā, Ubhaya, and Yoga Tantra',
      'Small Scope, Middling Scope, and Great Scope',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa’s *Distinguishing the Views* frames Tibetan Madhyamaka as a three-way contest: Dolpopa errs by *over-affirming* a permanent ultimate (rtag lta), Tsongkhapa errs by *over-negating* the ultimate into a conceptual mere absence (chad lta), and Sakya stands in *spros bral*.',
    teachingTakeaway:
      'Lta ba’i shan ’byed = Gorampa’s tripartite map: Dolpopa (rtag) vs. Tsongkhapa (chad) vs. Sakya (spros bral).',
    distractorAnalysis: {
      1: {
        trapName: 'Indian Abhidharma List',
        whyTempting: 'Classical Buddhist schools.',
        refutation: 'Those are early Indian Nikāya/Abhidharma schools, not Gorampa’s Tibetan Madhyamaka triad.',
      },
      2: {
        trapName: 'Outer Tantra List',
        whyTempting: 'Threefold Tibetan taxonomy.',
        refutation: 'Those are the three Outer Tantras, unrelated to Lta ba’i shan ’byed’s Madhyamaka polemic.',
      },
      3: {
        trapName: 'Atiśa Triad Swap',
        whyTempting: 'Famous Kadampa triad.',
        refutation: 'The Three Scopes belong to Atiśa’s Bodhipathapradīpa.',
      },
    },
  },
  {
    id: 'ts-q095',
    number: 95,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Critique of the Qualifier "Truly Established"',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed',
    stem: 'Why does Gorampa object to Tsongkhapa’s practice of inserting the qualifier "truly established" (bden par grub pa) into Nāgārjuna’s negations (e.g., "form does not *truly* exist")?',
    options: [
      'Because qualifying the negation creates an artificial distinction that shields ordinary conventional things from emptiness—whereas Nāgārjuna’s negations refute phenomena themselves under ultimate investigation so all four extremes collapse',
      'Because Gorampa believes forms *are* truly established from their own side',
      'Because the Tibetan word bden pa never appears in any Indian sūtra',
      'Because Gorampa wanted to replace Nāgārjuna’s negations with Sarvāstivāda dharma lists',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa argues that Nāgārjuna did not say "a sprout does not *truly* arise from itself"; he flatly refuted arising altogether under ultimate analysis so the mind releases both "sprout exists" and "sprout does not exist" into *spros bral*.',
    teachingTakeaway:
      'The single bracket `[truly]` separates Gelug (preserving conventional existence cleanly) from Gorampa (collapsing conceptual extremes).',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Inversion',
        whyTempting: 'Attacking Tsongkhapa’s qualifier sounds like defending true establishment.',
        refutation: 'Gorampa rejects true establishment *even more* sweeps-all-away—he refuses to let even conventional things survive as "existing" under analysis.',
      },
      2: {
        trapName: 'Linguistic Falsehood',
        whyTempting: 'Philological disputes occurred.',
        refutation: '*Bden pa* (satya) is universal across all Tibetan translations of the Two Truths.',
      },
      3: {
        trapName: 'Abhidharma Substitution',
        whyTempting: 'Abhidharma lists dharmas.',
        refutation: 'Gorampa is an uncompromising Prāsaṅgika Madhyamika.',
      },
    },
  },
  {
    id: 'ts-q096',
    number: 96,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Meaning of "No Thesis" (Apratijñā)',
    sourceAnchor: 'Gorampa, Nges don rab gsal; Nāgārjuna, Vigrahavyāvartanī 29',
    stem: 'How do Gorampa and Taktsang Lotsawa interpret Nāgārjuna’s famous declaration in Vigrahavyāvartanī 29 ("I have no thesis [pratijñā]") in opposition to Tsongkhapa?',
    options: [
      'They take it literally on the ultimate analytical plane: a Madhyamika holds zero positive ontological theses about existence or non-existence, using consequences strictly to dismantle opponents’ positions until spros bral shines',
      'They interpret it as meaning Nāgārjuna forgot his thesis halfway through the debate',
      'They claim Nāgārjuna actually held 108 positive theses borrowed from Nyāya',
      'They restrict "no thesis" solely to laypeople while requiring monks to hold eternalist theses',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tsongkhapa qualifies Vigrahavyāvartanī 29 to mean "I have no *intrinsically established* thesis" (leaving conventional theses intact); Gorampa and Taktsang insist Nāgārjuna and Candrakīrti mean literally that Madhyamaka offers zero positive theses when probing ultimate truth.',
    teachingTakeaway:
      'Does "I have no thesis" mean "no *autonomous* thesis" (Tsongkhapa) or "literally no thesis across the four extremes" (Gorampa/Taktsang)?',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity Distractor',
        whyTempting: 'None—clearly rhetorical foil.',
        refutation: 'Vigrahavyāvartanī 29 is Nāgārjuna’s deliberate logical defense against Nyāya self-refutation charges.',
      },
      2: {
        trapName: 'Nyāya Reversal',
        whyTempting: 'Nyāya–Nāgārjuna debates are famous.',
        refutation: 'Nyāya was Nāgārjuna’s main realist *opponent* in Vigrahavyāvartanī.',
      },
      3: {
        trapName: 'Status Split Invention',
        whyTempting: 'Monastic vs. lay rules vary in Vinaya.',
        refutation: 'Madhyamaka view applies universally regardless of ordination status.',
      },
    },
  },
  {
    id: 'ts-q097',
    number: 97,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Taktsang’s Unanalyzed Worldly Consensus',
    sourceAnchor: 'Taktsang Lotsawa, Grub mtha’ kun shes',
    stem: 'If Taktsang Lotsawa denies that Prāsaṅgikas accept formal Dharmakīrtian "conventional valid cognition" (tha snyad tshad ma), how does he explain everyday practical functioning?',
    options: [
      'Prāsaṅgikas accept everyday conventions purely as unanalyzed worldly consensus (ma brtags nyams dga’ / ’jig rten grags sde), pragmatically following ordinary custom without elevating worldly errors to valid epistemic instruments',
      'Prāsaṅgikas refuse to walk, eat, or speak in monasteries because nothing is validly cognized',
      'Prāsaṅgikas rely on Śaiva scriptures to navigate conventional daily affairs',
      'Prāsaṅgikas accept conventional valid cognition exclusively for external pots while denying internal thoughts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taktsang distinguishes Tsongkhapa’s technical *tha snyad tshad ma* (elevating worldly perception into formal Pramāṇa validity) from Candrakīrti’s pragmatic acceptance of *unanalyzed worldly consensus*—operating conventionally without endorsing it epistemically.',
    teachingTakeaway:
      'Taktsang: worldly conventions are *pragmatic customs* ("not examined"), NOT *epistemic pramāṇa*!',
    distractorAnalysis: {
      1: {
        trapName: 'Pyrrhonian Caricature',
        whyTempting: 'Anti-foundationalism gets caricatured as paralysis.',
        refutation: 'Taktsang explicitly affirms practical worldly engagement without analytical reification.',
      },
      2: {
        trapName: 'Non-Buddhist Transfer',
        whyTempting: 'Śaiva traditions debated Buddhists in India.',
        refutation: 'Buddhists never outsourced conventional ethics to Śaiva revelation.',
      },
      3: {
        trapName: 'Asymmetric Acceptance',
        whyTempting: 'External vs. internal divides Yogācāra and Madhyamaka.',
        refutation: 'Taktsang treats all unanalyzed worldly conventions—outer and inner—uniformly.',
      },
    },
  },
  {
    id: 'ts-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Sakya Lam ’bras & ’Khor ’das dbyer med',
    sourceAnchor: 'Virūpa, Vajra Verses (Rdo rje tshig rkang); Sachen Kunga Nyingpo',
    stem: 'What core philosophical thesis anchors the Sakya Lam ’bras ("Path with Result") slogan *’khor ’das dbyer med* ("Saṃsāra and Nirvāṇa are inseparable")?',
    options: [
      'Both saṃsāra and nirvāṇa share the exact same non-dual empty-luminous nature of mind; nirvāṇa is not a distant place outside phenomena, nor is saṃsāra a solid substance inside them',
      'Virtuous bodhisattvas and murderous criminals experience identical karmic suffering forever',
      'Monastic discipline is identical to breaking all vows because good and evil do not differ conventionally',
      'There is no distinction whatsoever between an unawakened beginner and a fully enlightened Buddha conventionally',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inherited from Indian siddha Virūpa and Sachen Kunga Nyingpo, *’khor ’das dbyer med* means the *ultimate nature* of deluded saṃsāric mind and awakened nirvāṇic mind is identical—luminosity-emptiness coalescence (*gsal stong dbyer med*)—while fully preserving conventional karmic causality.',
    teachingTakeaway:
      'Inseparability in ultimate empty-clarity ≠ moral indifference in conventional conduct.',
    distractorAnalysis: {
      1: {
        trapName: 'Moral Collapse Fallacy',
        whyTempting: '"Saṃsāra = Nirvāṇa" sounds antinomian.',
        refutation: 'Sakya masters rigorously uphold karma and the Three Vows conventionally.',
      },
      2: {
        trapName: 'Vow-Destruction Error',
        whyTempting: 'Same literalist mistake.',
        refutation: 'Remember Sakya Paṇḍita’s *Sdom gsum rab dbye*—Sakya was Tibet’s fiercest defender of Three-Vow distinctions.',
      },
      3: {
        trapName: 'Conventional Erasure',
        whyTempting: 'Non-duality blurs conventional stages.',
        refutation: 'Path and Result differ conventionally in obscurations/recognition, while sharing one ultimate non-dual nature.',
      },
    },
  },
  {
    id: 'ts-q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gelug Rejoinders to Gorampa & Taktsang',
    sourceAnchor: 'Panchen Sonam Drakpa; Jamyang Zhepa; Sera Jetsunpa',
    stem: 'How did Gelug textbook authors (such as Sera Jetsunpa and Jamyang Zhepa) defend Tsongkhapa against Gorampa’s charge that med dgag is conceptual nihilism (chad lta)?',
    options: [
      'By clarifying that med dgag is strictly the *negation of intrinsic existence*—not a blank void or non-existence of phenomena—and that in direct yogic perception of emptiness, conceptual dualism ceases completely without turning emptiness into an affirmative substance',
      'By abandoning med dgag completely and adopting Dolpopa’s Shentong in Gelug textbooks',
      'By admitting Tsongkhapa was a Svātantrika rather than a Prāsaṅgika',
      'By arguing that Candrakīrti never taught non-conceptual meditative equipoise',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gelug commentators countered Gorampa by showing that (1) "mere absence of true establishment" does not deny dependent phenomena, and (2) conceptual apprehension of *med dgag* at the inferential stage naturally matures into non-conceptual direct realization (*mnyam gzhag*) where dualistic conceptuality ceases.',
    teachingTakeaway:
      'Gelug reply: conceptual *med dgag* is the object known *inferentially* first, then known *directly and non-conceptually* in yogic perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Impossible Capitulation',
        whyTempting: 'Gelug-Jonang tensions ran deep.',
        refutation: 'Gelug *yig cha* textbooks remained relentlessly Rangtong and fiercely anti-Shentong.',
      },
      2: {
        trapName: 'Svātantrika Concession',
        whyTempting: 'Gorampa called Tsongkhapa crypto-Svātantrika.',
        refutation: 'Gelugpas fiercely defended Tsongkhapa as the supreme expositor of Prāsaṅgika.',
      },
      3: {
        trapName: 'Anti-Meditation Error',
        whyTempting: 'Gelug emphasizes study.',
        refutation: 'Tsongkhapa’s *Lam rim chen mo* explicitly culminates in direct non-conceptual yogic perception (*rnal ’byor mngon sum*).',
      },
    },
  },
  {
    id: 'ts-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Sakya Internal Split: Gorampa vs. Shākya Chokden',
    sourceAnchor: 'Gorampa, Nges don rab gsal; Shākya Chokden, Dbu ma’i byung tshul',
    stem: 'Which exact philosophical disagreement divided the two 15th-century Sakya titans Gorampa Sönam Senge and Shākya Chokden, both students of Rongtön Sheja Kunrig?',
    options: [
      'Gorampa rejected Yogācāra and all forms of Shentong as falling into eternalism (rtag lta), whereas Shākya Chokden elevated non-dual Alīkākāra Yogācāra as an equal second stream of Great Madhyamaka compatible with non-substantialist Shentong',
      'Gorampa defended Phya pa’s realist universals, whereas Shākya Chokden defended Gelug med dgag',
      'Gorampa founded the Nyingma school, whereas Shākya Chokden founded Gelug',
      'Gorampa rejected Sakya Paṇḍita’s Three Vows, whereas Shākya Chokden rejected Dharmakīrti',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though both critiqued Tsongkhapa vigorously, Gorampa held fast to pure Rangtong *spros bral* against Yogācāra and Shentong, whereas Shākya Chokden argued that Asaṅga–Maitreya’s Alīkākāra ("False-Aspectarian") Yogācāra teaches non-dual wisdom-gnosis (*ye shes*) equal in ultimacy to Nāgārjuna.',
    teachingTakeaway:
      'Rongtön’s two star pupils split Sakya: Gorampa (strict Rangtong *spros bral*) vs. Shākya Chokden (Alīkākāra Yogācāra + Nāgārjuna parity).',
    distractorAnalysis: {
      1: {
        trapName: 'Swapped Positions',
        whyTempting: 'Mixes Sangphu and Gelug names.',
        refutation: 'Both men upheld Sakya Paṇḍita’s nominalism against Phya pa and critiqued Tsongkhapa’s *med dgag*.',
      },
      2: {
        trapName: 'School-Founder Nonsense',
        whyTempting: 'Major scholars founded monasteries.',
        refutation: 'Both were lifelong Sakya scholars (Gorampa founded Tanag Thubten Namgyal; Shākya Chokden founded Serdokchen).',
      },
      3: {
        trapName: 'Anti-Sakya Attribution',
        whyTempting: 'Tests loyalty to Sakya Paṇḍita.',
        refutation: 'Both revered Sakya Paṇḍita and wrote extensively on Pramāṇa and Three Vows.',
      },
    },
  },
  {
    id: 'ts-q101',
    number: 101,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Rongtön Sheja Kunrig’s Role',
    sourceAnchor: 'Rongtön Sheja Kunrig, Commentary on Abhisamayālaṃkāra & Uttaratantra',
    stem: 'What historical role did Rongtön Sheja Kunrig (1367–1449) of Nalendra Monastery play in 15th-century Sakya Madhyamaka?',
    options: [
      'As teacher of both Gorampa and Shākya Chokden, he systematized Sakya exegesis of Maitreya’s Five Treatises and Candrakīrti while defending Rangtong Madhyamaka against both Jonang Shentong and early Gelug innovations',
      'He served as the First Dalai Lama and authored Gelug yig cha textbooks',
      'He translated Atiśa’s Bodhipathapradīpa into Tibetan in 1042',
      'He abolished Nalendra Monastery’s curriculum of Madhyamaka',
    ],
    correctIndex: 0,
    correctExplanation:
      'Founder of Nalendra Monastery, Rongtön was one of Tibet’s greatest polymaths—his commentaries on all Five Treatises of Maitreya and Madhyamaka shaped the Sakya scholastic standard directly inherited by Gorampa and Shākya Chokden.',
    teachingTakeaway:
      'Rongtön at Nalendra = the pivotal 15th-century bridge between Sakya Paṇḍita/Rendawa and Gorampa/Shākya Chokden.',
    distractorAnalysis: {
      1: {
        trapName: 'Dalai Lama Swap',
        whyTempting: 'Gendun Drup (1st Dalai Lama) was Rongtön’s rough contemporary.',
        refutation: 'Rongtön was a Sakya master; Gendun Drup was Tsongkhapa’s Gelug disciple.',
      },
      2: {
        trapName: 'Four-Century Anachronism',
        whyTempting: 'Atiśa also worked with Tibetan translators.',
        refutation: 'Rinchen Zangpo and Nagtso Lotsawa translated in the 11th century, 350 years before Rongtön.',
      },
      3: {
        trapName: 'Inverted Legacy',
        whyTempting: 'Nalendra faced sectarian pressure later.',
        refutation: 'Rongtön *built* Nalendra precisely as an unmatched center of Madhyamaka and Prajñāpāramitā study.',
      },
    },
  },
  {
    id: 'ts-q102',
    number: 102,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Shākya Chokden’s Alīkākāra Distinction',
    sourceAnchor: 'Shākya Chokden, Gser gyi thur ma & Dbu ma’i byung tshul',
    stem: 'Why did Shākya Chokden single out *Alīkākāravāda* ("False-Aspectarian" Yogācāra) rather than *Satyākāravāda* ("True-Aspectarian" Yogācāra) as co-equal with Madhyamaka?',
    options: [
      'Because Satyākāravāda treats cognitive appearances (blue, yellow) as genuinely real aspects of mind, whereas Alīkākāravāda holds all dualistic phenomenal appearances are false illusions, leaving solely non-dual primordial wisdom free of subject-object duality',
      'Because Satyākāravāda was invented by Tsongkhapa while Alīkākāravāda was invented by Padmasambhava',
      'Because Alīkākāravāda asserts that external physical atoms exist independently of mind',
      'Because Alīkākāravāda rejects Buddha-nature and rebirth completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Indian Yogācāra, True-Aspectarians (*rnam bden pa*) held sensory images are real mind-modifications; False-Aspectarians (*rnam rdzun pa*, which Shākya Chokden aligns with Maitrīpa and tantric clear light) treat all dualistic appearances as unreal illusions, leaving pure non-dual awareness (*ye shes*).',
    teachingTakeaway:
      'Alīkākāra ("false aspects") = appearances are deceptive illusions; only non-dual wisdom shines—bridging Yogācāra to Mahāmudrā and Shentong.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Attribution',
        whyTempting: 'Both Tibetan masters discussed these views.',
        refutation: 'The Satyākāra/Alīkākāra division originated in classical Indian Yogācāra (Ratnākaraśānti vs. Jñānaśrīmitra/Prajñākaramati).',
      },
      2: {
        trapName: 'Direct Atomist Error',
        whyTempting: 'Confuses False-Aspectarian with Sautrāntika.',
        refutation: 'Both branches of Yogācāra reject mind-independent external physical atoms.',
      },
      3: {
        trapName: 'Nihilist Misreading',
        whyTempting: '"False aspects" sounds wholly negative.',
        refutation: 'Alīkākāra affirms Buddha-nature and non-dual wisdom as the luminous reality behind false dualistic aspects.',
      },
    },
  },
  {
    id: 'ts-q103',
    number: 103,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Gorampa on Conventional Existence',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed',
    stem: 'If Gorampa rejects Tsongkhapa’s claim that things "exist conventionally" as established by *tha snyad tshad ma*, how does Gorampa describe the ontological status of conventional phenomena?',
    options: [
      'They are mere mistaken, dreamlike appearances to deluded ignorance (*’khrul snang*)—neither truly existent nor non-existent under analysis, accepted purely according to worldly unexamined custom until ignorance ceases',
      'They are eternally real material building blocks unaffected by emptiness',
      'They are completely invisible to ordinary human beings and seen only by Buddhas',
      'They exist solely inside Gelug debate courtyards and nowhere else',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following Candrakīrti’s assertion that conventional truth (*saṃvṛtisatya*) is grounded in ignorance (*moha / avidyā*) covering reality, Gorampa views conventional objects as *mistaken appearances* (*’khrul snang*) that cannot bear epistemic validation as "existent" once analyzed.',
    teachingTakeaway:
      'Gorampa reads Candrakīrti’s *saṃvṛti* ("concealer/obscurer") rigorously: conventional phenomena are delusive appearances, not epistemically certified realities.',
    distractorAnalysis: {
      1: {
        trapName: 'Realist Opposite',
        whyTempting: 'Attributes substantiality.',
        refutation: 'Gorampa’s entire critique is that Tsongkhapa makes conventional things *too* solid.',
      },
      2: {
        trapName: 'Inverted Visibility',
        whyTempting: 'Buddhas perceive Two Truths.',
        refutation: 'Conventional appearances are specifically what *ordinary deluded beings* see.',
      },
      3: {
        trapName: 'Satirical Distractor',
        whyTempting: 'Clearly playful.',
        refutation: 'Gorampa applies this analysis to all phenomenal experience.',
      },
    },
  },
  {
    id: 'ts-q104',
    number: 104,
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    topic: 'Catuṣkoṭi Beyond Negation-Pole',
    sourceAnchor: 'Nāgārjuna, MMK 18.8 & 25.24; Gorampa, Lta ba’i shan ’byed',
    stem: 'In Gorampa’s reading of the Madhyamaka tetralemma (catuṣkoṭi), why does refuting all four corners (existence, non-existence, both, neither) not yield a fifth conceptual position?',
    options: [
      'Because the four negations systematically exhaust every possible conceptual predication, causing conceptual proliferation (spros pa) itself to subside into direct non-dual realization (spros bral)',
      'Because "neither existent nor non-existent" means something exists half-way like a shadow',
      'Because Nāgārjuna intended students to affirm the fifth corner ("all four simultaneously")',
      'Because refuting four corners proves that logical contradiction is true conventionally',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Gorampa, the tetralemma is not a shopping list with a hidden fifth label; when existence, non-existence, both, and neither are all negated, conceptual thought runs out of perches and rests directly in *spros bral* (freedom from elaboration).',
    teachingTakeaway:
      'The tetralemma is an exit door out of conceptuality, not a fifth conceptual chair.',
    distractorAnalysis: {
      1: {
        trapName: 'Partial Existence Error',
        whyTempting: 'Middle Way sounds like 50/50 compromise.',
        refutation: 'The fourth corner itself ("neither") is explicitly negated in MMK and Candrakīrti.',
      },
      2: {
        trapName: 'Fictional Fifth Corner',
        whyTempting: 'Indian logic lists varieties of predicates.',
        refutation: 'Catuṣkoṭi means *four* exhaustive corners—there is no fifth conceptual corner.',
      },
      3: {
        trapName: 'Dialetheist Over-Claim',
        whyTempting: 'Some modern analytic philosophers read MMK dialetheically.',
        refutation: 'Gorampa uses *spros bral* to transcend conceptual predication into non-dual equipoise, not to affirm true contradictions conventionally.',
      },
    },
  },
  {
    id: 'ts-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    topic: 'Sakya Critique of Gelug "Illusion-Like" Post-Meditation',
    sourceAnchor: 'Gorampa, Lta ba’i shan ’byed',
    stem: 'Why did Gorampa criticize Tsongkhapa’s account of post-meditation "illusion-like" (sgyu ma lta bu) appearance as failing to capture genuine non-duality?',
    options: [
      'Because Tsongkhapa characterizes post-meditation realization as combining "appearance" (known by conventional valid cognition) with "mere absence of true existence" (known by reason)—which Gorampa argues still juxtaposes two separate objects conceptually rather than realizing snang stong zung ’jug',
      'Because Gorampa denied that illusions appear in Madhyamaka sūtras',
      'Because Tsongkhapa taught that illusion-like objects can literally burn your hand only if you believe in God',
      'Because Gorampa believed Buddhas remain perpetually unconscious and never see appearances again',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gorampa saw Tsongkhapa’s formula—appearance via worldly cognition + absence of inherence via analytical reason—as an external juxtaposition of two separate items, contrasting it with Sakya *snang stong zung ’jug* where appearing itself is non-dual emptiness.',
    teachingTakeaway:
      'Gelug: appearance + absence of true existence side-by-side; Sakya: appearing *is* emptiness inseparably (*snang stong zung ’jug*).',
    distractorAnalysis: {
      1: {
        trapName: 'Sūtra Denial Error',
        whyTempting: 'Disagreeing with Tsongkhapa sounds like rejecting the metaphor.',
        refutation: 'Gorampa loves the illusion simile—he disagrees on how appearance and emptiness unite in cognition.',
      },
      2: {
        trapName: 'Absurd Theological Foil',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to Tibetan Madhyamaka.',
      },
      3: {
        trapName: 'Extinctionist Caricature',
        whyTempting: 'Nirvāṇa sometimes sounds like cessation of all perception.',
        refutation: 'Gorampa affirms Buddha’s compassionate manifestation and appearance-emptiness coalescence.',
      },
    },
  },
  {
    id: 'ts-q106',
    number: 106,
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    topic: 'Sakya Epistemic Use of Svasaṃvedana',
    sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter; Gorampa, Rigs gter commentary',
    stem: 'Where do Sakya masters like Sakya Paṇḍita and Gorampa stand on Dharmakīrti’s reflexive awareness (svasaṃvedana / rang rig) relative to Tsongkhapa’s complete rejection?',
    options: [
      'They affirm svasaṃvedana on the conventional Pramāṇa level as non-insentient self-awareness (essential to memory and tantric clear light), while denying it withstands ultimate Madhyamaka analysis',
      'They affirm svasaṃvedana as an eternal unconditioned creator soul',
      'They join Tsongkhapa in rejecting svasaṃvedana even conventionally as an Uncommon Prāsaṅgika Tenet',
      'They claim only physical mountains possess svasaṃvedana while human minds do not',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakya scholars keep Dignāga–Dharmakīrti’s *svasaṃvedana* intact within conventional Pramāṇa (explaining self-knowing consciousness and memory), reading Candrakīrti’s MA 6.72–76 as refuting only *ultimately established* svasaṃvedana—a position later echoed by Ju Mipham.',
    teachingTakeaway:
      'Conventional *rang rig*: Rejected by Gelug; Defended by Sakya, Kagyu, and Nyingma (Mipham).',
    distractorAnalysis: {
      1: {
        trapName: 'Substantialist Misreading',
        whyTempting: 'Self-awareness sounds like ātman.',
        refutation: 'Sakya scholars strictly deny ultimate intrinsic existence to *rang rig*.',
      },
      2: {
        trapName: 'Gelug Assimilation Error',
        whyTempting: 'Both Sakya and Gelug are Rangtong.',
        refutation: 'Rejection of conventional *rang rig* is specifically a *Gelug* Uncommon Tenet, opposed by Sakya.',
      },
      3: {
        trapName: 'Insentient Inversion',
        whyTempting: 'Reverses mind and matter.',
        refutation: '*Rang rig* literally defines sentience as opposed to insentient rocks.',
      },
    },
  },
  {
    id: 'ts-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'gorampa-sakya-critique',
    topic: 'Historical Aftermath of Gorampa’s Polemics',
    sourceAnchor: '17th-Century Tibetan Censorship Records; Sakya & Gelug Histories',
    stem: 'Why were Gorampa Sönam Senge’s Madhyamaka works (such as Lta ba’i shan ’byed) banned from printing in Central Tibet during the 17th-century Ganden Phodrang consolidation, only to be preserved elsewhere?',
    options: [
      'Because his piercing critiques of Tsongkhapa’s Gelug Prāsaṅgika threatened Gelug doctrinal hegemony under the Fifth Dalai Lama’s administration, leading to sealing of central woodblocks while Sakya monasteries in Kham preserved them',
      'Because Gorampa had converted to Bon and burned all Buddhist sūtras',
      'Because Gorampa’s texts were written in an indecipherable secret script',
      'Because the Sakya throne-holder ordered all Gorampa works destroyed for supporting Tsongkhapa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as Jonang texts faced central suppression in the 17th century, anti-Gelug polemics by Gorampa, Taktsang, and Shākya Chokden were restricted in Lhasa/Central Tibet—making Kham Sakya and Rimé printing houses like Derge vital to their survival.',
    teachingTakeaway:
      'Eastern Tibet (Kham/Derge) acted as Tibet’s intellectual sanctuary preserving Gorampa, Shākya Chokden, and Jonang texts.',
    distractorAnalysis: {
      1: {
        trapName: 'Bon Conversion Myth',
        whyTempting: 'Bon and Buddhism interacted in Tibet.',
        refutation: 'Gorampa was one of Sakya’s most orthodox Buddhist scholastics.',
      },
      2: {
        trapName: 'Script Myth',
        whyTempting: 'Some terma used *mkha’ ’gro brda yig* dakini script.',
        refutation: 'Gorampa wrote in crystal-clear classical scholastic Tibetan.',
      },
      3: {
        trapName: 'Reversed Loyalty',
        whyTempting: 'Sakya did have internal debates (Gorampa vs. Shākya Chokden).',
        refutation: 'Gorampa is universally revered within Sakya as "Kun mkhyen" (All-Knowing) Gorampa.',
      },
    },
  },

  // Subfield 5: dolpopa-jonang-shentong (108..121)
  {
    id: 'ts-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Dolpopa’s Mountain Doctrine',
    sourceAnchor: 'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho',
    stem: 'What does the title of Dolpopa’s magnum opus *Ri chos nges don rgya mtsho* translate to, and why did he compose it?',
    options: [
      '"Mountain Doctrine, Ocean of Definitive Meaning"—systematizing Jonang Other-Emptiness (gzhan stong) from his Kālacakra retreat insights at Jomonang',
      '"Treatise Refuting Tantra"—calling for the closure of all Vajrayāna lineages in Tibet',
      '"Collected Debate Topics of Sangphu"—teaching elementary logic to novice monks',
      '"Chronicle of the Samye Debate"—defending Heshang Moheyan against Kamalaśīla',
    ],
    correctIndex: 0,
    correctExplanation:
      'Composed around 1330–1340 following intensive Kālacakra six-branch yoga retreats at Jomonang, *Ri chos nges don rgya mtsho* ("Mountain Doctrine, Ocean of Definitive Meaning") is the foundational Bible of Shentong philosophy.',
    teachingTakeaway:
      'Dolpopa forged Shentong inside *both* Third-Turning sūtra exegesis and *Kālacakra* contemplative experience.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Tantra Inversion',
        whyTempting: 'Tests knowledge of Dolpopa’s tantric grounding.',
        refutation: 'Dolpopa was a supreme master of the Kālacakra Tantra and built the great Jonang Kumbum stupa.',
      },
      2: {
        trapName: 'Sangphu Swap',
        whyTempting: 'Dolpopa actually mastered Sakya logic in his youth.',
        refutation: 'Collected Topics belong to Phya pa, not Dolpopa’s Mountain Doctrine.',
      },
      3: {
        trapName: 'Samye Displacement',
        whyTempting: 'Moheyan is a frequent Tibetan foil.',
        refutation: 'Mountain Doctrine is a 14th-century Shentong treatise, unrelated to defending Moheyan.',
      },
    },
  },
  {
    id: 'ts-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Cūḷasuññata Sutta & Madhyāntavibhāga Formula',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Madhyāntavibhāga 1.1–2; MN 121',
    stem: 'Which canonical principle from the Shorter Discourse on Emptiness (Cūḷasuññata Sutta) and Madhyāntavibhāga 1.1–2 does Dolpopa invoke to justify Other-Emptiness (gzhan stong)?',
    options: [
      '"When something is absent from a place, that place is accurately seen as empty *of it*, while whatever remains there truly exists as a remainder"',
      '"Emptiness means that literally nothing remains anywhere at any level of truth"',
      '"Only physical monasteries can be empty of monks; minds can never be empty"',
      '"All Three Turnings of the Dharma Wheel teach identical self-emptiness without remainder"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dolpopa seizes upon the classical grammatical formula *Y is empty of X* (leaving Y intact as the luminous remainder): saṃsāric stains (X) are absent from Dharmadhātu (Y), so Dharmadhātu is *empty of* stains while remaining fully real.',
    teachingTakeaway:
      'Shentong’s logical grammar = relational emptiness (*X is absent from Y*), contrasting with Rangtong’s absolute emptiness (*Y itself has no self-nature*).',
    distractorAnalysis: {
      1: {
        trapName: 'Universal Annihilation',
        whyTempting: 'Sounds like extreme emptiness.',
        refutation: 'Dolpopa cites this principle *precisely* to reject "nothing remains anywhere" as nihilism.',
      },
      2: {
        trapName: 'Crude Literalism',
        whyTempting: 'Cūḷasuññata Sutta actually uses an empty monastery-hall simile!',
        refutation: 'The Buddha uses the empty hall only as an *analogy* for progressive meditative states of mind.',
      },
      3: {
        trapName: 'Rangtong Harmonization',
        whyTempting: 'Sounds ecumenical.',
        refutation: 'Dolpopa insists the Second and Third Turnings teach *distinct* modes of emptiness (rang stong vs. gzhan stong).',
      },
    },
  },
  {
    id: 'ts-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Dolpopa’s Fourth Council (Bka’ bsdu bzhi pa)',
    sourceAnchor: 'Dolpopa, Bka’ bsdu bzhi pa (The Fourth Council)',
    stem: 'Why did Dolpopa title one of his programmatic treatises *The Fourth Council* (Bka’ bsdu bzhi pa)?',
    options: [
      'He framed his synthesis of Kālacakra and Third-Turning Buddha-nature as an epochal doctrinal codification resolving Tibet’s Rangtong confusions, comparable to the three great historical Buddhist councils',
      'He claimed to have traveled back in time to attend King Aśoka’s Pāṭaliputta Council',
      'It was a monastic Vinaya manual regulating meals inside Sakya monasteries',
      'It was an anti-Buddhist polemic written for Mongolian shamans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Following the First, Second, and Third Councils (or Kālacakra’s prophetic "first/second/third" compilations), Dolpopa saw his revelation of the definitive Shentong Dharma in Tibet’s degenerate age as a monumental "Fourth Compilation/Council" (*bka’ bsdu bzhi pa*).',
    teachingTakeaway:
      'Bka’ bsdu bzhi pa shows Dolpopa’s self-conscious prophetic ambition to re-center Tibetan Buddhism around Shentong.',
    distractorAnalysis: {
      1: {
        trapName: 'Time-Travel Absurdity',
        whyTempting: 'Aśoka’s council is the Third Council.',
        refutation: 'Dolpopa explicitly situates his text in 14th-century Tibet as the *Fourth* compilation.',
      },
      2: {
        trapName: 'Vinaya Narrowing',
        whyTempting: 'Councils did settle Vinaya rules.',
        refutation: 'Dolpopa’s Fourth Council is a sweeping metaphysical treatise on Shentong.',
      },
      3: {
        trapName: 'Non-Buddhist Fabrication',
        whyTempting: 'None.',
        refutation: 'Dolpopa was fiercely devoted to canonical Mahāyāna and Kālacakra Tantra.',
      },
    },
  },
  {
    id: 'ts-q111',
    number: 111,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Shentong vs. Hindu Ātman/Brahman',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Ratnagotravibhāga 1.30–35',
    stem: 'How does Dolpopa defend his affirmation of an unconditioned, permanent "supreme self" (bdag dam pa) in the ultimate Dharmadhātu against Sakya and Gelug charges of reviving Hindu Vedāntic Ātman?',
    options: [
      'He explains via the Mahāparinirvāṇa Sūtra and Uttaratantra that "supreme self" signifies the *complete absence of individual ego-selfhood* (bdag med mchog / paramātman as pure non-dual nirātman mastery) and cannot be reduced to a separate transmigrating personal soul (jīvātman)',
      'He admits he secretly borrowed Śaṅkara’s Advaita Vedānta and considers Buddhism a branch of Hinduism',
      'He argues that every person carries an eternal, unchanging atomic ego-soul inside the left ventricle of the heart',
      'He retracts the phrase "supreme self" entirely and replaces it with Cārvāka materialism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dolpopa relies directly on Ratnagotravibhāga 1.34–35 and its commentary: because conceptualists grasp both self and non-self dualistically, Tathāgatagarbha’s *paramātman* is actually *paramanairātmya*—supreme selflessness and sovereign freedom from duality, distinct from Hindu *ātman*.',
    teachingTakeaway:
      'Uttaratantra’s paradox: the Buddha’s "Supreme Self" (bdag dam pa) is literally *Supreme Selflessness* (bdag med mchog).',
    distractorAnalysis: {
      1: {
        trapName: 'Critics’ Caricature Accepted as Admission',
        whyTempting: 'Gelug/Sakya critics really did call Shentong Vedānta in disguise.',
        refutation: 'Dolpopa vehemently denied teaching Hindu Vedānta, citing Indian Mahāyāna sūtras.',
      },
      2: {
        trapName: 'Jīvātman Confabulation',
        whyTempting: 'Upaniṣadic ātman resides in the heart-cave.',
        refutation: 'Jonang explicitly rejects any personal individual *jīvātman* soul as illusory *parikalpita*.',
      },
      3: {
        trapName: 'Materialist Inversion',
        whyTempting: 'Materialism rejects ātman.',
        refutation: 'Dolpopa never retreated from positive Dharmakāya perfection toward Cārvāka.',
      },
    },
  },
  {
    id: 'ts-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Two Causes & Two Fruits in Shentong',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'In Dolpopa’s Shentong soteriology, why can conditioned practices (like studying, meditating, and making offerings) NEVER *create* or *produce* the Dharmakāya?',
    options: [
      'Because whatever is produced by conditioned causes is necessarily impermanent and perishable; therefore, practices only *clear away adventitious obscurations* (separation-fruit) to reveal the unproduced, beginningless Dharmakāya already present',
      'Because practices have no causal efficacy at all and sinners attain Buddhahood identically to bodhisattvas without practicing',
      'Because Dharmakāya is manufactured only in outer space by celestial Bodhisattvas',
      'Because only non-virtuous actions produce Buddhahood',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Abhidharma’s *visaṃyogaphala* ("fruit of separation") and Uttaratantra, Dolpopa insists an unconditioned Dharmakāya cannot be *newly manufactured* by conditioned karma; merit and wisdom wipe mud off the diamond (*kṣaya* / *prāhāṇa*), revealing what was never produced.',
    teachingTakeaway:
      'Fundamental Shentong insight: Awakening is *unveiling* (fruit of separation), not *manufacturing* (conditioned product).',
    distractorAnalysis: {
      1: {
        trapName: 'Lazy Quietism Fallacy',
        whyTempting: '"Already present" sounds like no practice is needed.',
        refutation: 'Dolpopa practiced ferocious ascetic Kālacakra yogas precisely because obscured diamonds require immense polishing to be seen.',
      },
      2: {
        trapName: 'Celestial Externalism',
        whyTempting: 'Pure Lands involve celestial Buddhas.',
        refutation: 'Dharmakāya is immanent inside every sentient being’s own deepest reality.',
      },
      3: {
        trapName: 'Antinomian Absurdity',
        whyTempting: 'Reverses karmic ethics.',
        refutation: 'Jonang strictly upholds Vinaya and Bodhisattva morality.',
      },
    },
  },
  {
    id: 'ts-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Kālacakra & Shentong Connection',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Vimalaprabhā (Kālacakra Commentary)',
    stem: 'Why did the Kālacakra Tantra and its commentary Vimalaprabhā play a uniquely decisive role in Dolpopa’s formulation of Jonang Shentong?',
    options: [
      'Kālacakra’s six-branch completion yoga (ṣaḍaṅgayoga) reveals the "empty-form" (śūnyatābimba / stong gzugs) and unconditioned supreme immutable bliss (mchog gi mi ’gyur ba’i bde ba), which Dolpopa identified directly with Third-Turning ultimate Dharmadhātu',
      'Kālacakra explicitly declares that all Buddha-nature sūtras are provisional and false',
      'Kālacakra teaches only agricultural astrology and contains no ultimate philosophy',
      'Dolpopa rejected the Kālacakra Tantra because he considered it a Nyingma terma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jonang is Tibet’s premier lineage of the Kālacakra Six-Branch Yoga: Dolpopa synthesized Kālacakra’s *empty-form* (*stong gzugs*) and *supreme immutable great bliss* (*mchog gi mi ’gyur ba’i bde ba*) with the Uttaratantra’s permanent Buddha-nature.',
    teachingTakeaway:
      'Jonang Shentong sits at the intersection of two streams: Third-Turning Tathāgatagarbha sūtras + Kālacakra Six-Branch Yoga.',
    distractorAnalysis: {
      1: {
        trapName: 'Inverted Scriptural Alliance',
        whyTempting: 'Kālacakra is a Sarma tantra.',
        refutation: 'Dolpopa used Kālacakra and Vimalaprabhā as his *chief tantric proof* of definitive Third-Turning Shentong.',
      },
      2: {
        trapName: 'Astrological Reduction',
        whyTempting: 'Kālacakra includes Tibetan astronomical tables.',
        refutation: 'Outer Kālacakra astronomy mirrors inner subtle-body and ultimate Clear-Light soteriology.',
      },
      3: {
        trapName: 'Canon Error',
        whyTempting: 'Terma authenticity was debated.',
        refutation: 'Kālacakra is one of the crowning *Sarma* (New Translation) Anuttarayoga tantras.',
      },
    },
  },
  {
    id: 'ts-q114',
    number: 114,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Tāranātha vs. Dolpopa on Conventional Phenomena',
    sourceAnchor: 'Tāranātha, Gzhan stong snying po & Gzhan stong rgyan',
    stem: 'In Essence of Other-Emptiness (Gzhan stong snying po), how does Tāranātha nuance the relationship between Shentong and Rangtong so that Shentong appears as a harmonious continuation of Madhyamaka?',
    options: [
      'He treats Rangtong (Prāsaṅgika/Svātantrika) as essential to refute naive reification of relative phenomena and conceptual constructs, while positioning Shentong ("Great Madhyamaka") as articulating the non-dual wisdom realized when conceptual reification stops',
      'He claims Dolpopa actually intended Rangtong everywhere and never taught Other-Emptiness',
      'He asserts that Rangtong texts should be burned because Nāgārjuna only taught Shentong',
      'He abandons Kālacakra and converts Shentong into Phya pa’s realist logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tāranātha builds a two-tier diplomatic bridge: Rangtong Madhyamaka thoroughly dismantles clinging to phenomenal and conceptual entities, opening into Great Madhyamaka (Shentong) which affirms the radiant, non-dual primordial wisdom (*ye shes*) realized in meditative equipoise.',
    teachingTakeaway:
      'Tāranātha made Shentong philosophically respectable across Tibetan lineages by treating Rangtong as Shentong’s *necessary conceptual purifier*.',
    distractorAnalysis: {
      1: {
        trapName: 'Erasure of Shentong',
        whyTempting: 'Diplomatic reconciliations sometimes erase differences.',
        refutation: 'Tāranātha explicitly champions *gzhan stong* by name in his treatise titles.',
      },
      2: {
        trapName: 'Anti-Rangtong Extremism',
        whyTempting: 'Polemics often sound extreme.',
        refutation: 'Tāranātha specifically honors Nāgārjuna’s analytical Rangtong corpus.',
      },
      3: {
        trapName: 'Sangphu Import',
        whyTempting: 'Logic was studied in Jonang too.',
        refutation: 'Tāranātha remained devoted to Kālacakra and Uttaratantra, not Phya pa’s universals.',
      },
    },
  },
  {
    id: 'ts-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Dolpopa’s Youth & Break with Sakya',
    sourceAnchor: 'Dolpopa biographies; Bu ston Chos ’byung context',
    stem: 'What makes Dolpopa’s formulation of Jonang Shentong historically striking in relation to his early monastic training?',
    options: [
      'Before retreating to Jomonang, Dolpopa was a celebrated young master of Sakya scholasticism—known as "Omniscient One of Dolpo"—who taught Abhisamayālaṃkāra and Pramāṇa at Sakya Monastery itself before breaking with Sakya Rangtong orthodoxy',
      'He was completely illiterate in classical scholastic treatises and learned only folk songs',
      'He was trained by Je Tsongkhapa at Ganden before defecting to Jonang',
      'He was a Chinese Chan monk sent from Beijing by the Ming emperor',
    ],
    correctIndex: 0,
    correctExplanation:
      'Born in Dolpo (northern Nepal), Sherab Gyaltsen studied extensively at Sakya Monastery and mastered Pramāṇa, Abhidharma, and Prajñāpāramitā before receiving Kālacakra at Jomonang and launching his monumental Shentong revolution.',
    teachingTakeaway:
      'Dolpopa knew standard Sakya Rangtong inside and out—which is why his Mountain Doctrine anticipates and challenges Rangtong counterarguments directly.',
    distractorAnalysis: {
      1: {
        trapName: 'Unlettered Mystic Myth',
        whyTempting: 'Mountain retreatants are often stereotyped as anti-book.',
        refutation: 'Dolpopa was one of the most prodigiously erudite Tibetan scholastics of the 14th century.',
      },
      2: {
        trapName: 'Chronological Inversion',
        whyTempting: 'Both are towering figures.',
        refutation: 'Dolpopa (1292–1361) lived a full generation *before* Tsongkhapa (1357–1419).',
      },
      3: {
        trapName: 'Ethnic Misattribution',
        whyTempting: 'Tibet had Sino-Mongol connections.',
        refutation: 'Dolpopa was born in Dolpo in the Himalayas and trained in Central Tibet.',
      },
    },
  },
  {
    id: 'ts-q116',
    number: 116,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Buddha-Nature Similes in Shentong',
    sourceAnchor: 'Tathāgatagarbha Sūtra; Ratnagotravibhāga Ch. 1; Dharmadhātustava',
    stem: 'Why do Jonang Shentong masters repeatedly invoke the classical similes of "butter hidden inside milk," "a golden Buddha statue wrapped in tattered rags," and "space filled with passing clouds"?',
    options: [
      'To illustrate that luminous Buddhahood is already completely present within beings, veiled merely by adventitious relative stains that are external ("other") to its pure nature',
      'To prove that cows and butter are eternal unconditioned substances',
      'To demonstrate that nirvāṇa is manufactured solely through dairy farming and textile craft',
      'To show that nothing exists inside the milk or clouds until a human invents it',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowed directly from the Tathāgatagarbha Sūtra, Ratnagotravibhāga, and Nāgārjuna’s Dharmadhātustava, these similes dramatize *gzhan stong*: stains (clouds, rags) are extrinsic and empty, while Buddha-nature (sky, gold statue) is intact and luminous.',
    teachingTakeaway:
      'Golden statue in filthy rags = Shentong’s master icon: filth is removable and empty; gold never turns into filth.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Literalism',
        whyTempting: 'None.',
        refutation: 'These are soteriological metaphors from Indian Mahāyāna sūtras.',
      },
      2: {
        trapName: 'Satirical Distractor',
        whyTempting: 'None.',
        refutation: 'The similes illustrate *unconditioned* Dharmadhātu hidden by adventitious obscurations.',
      },
      3: {
        trapName: 'Anti-Shentong Rangtong Reversal',
        whyTempting: 'Rangtong denies a hidden intrinsic statue.',
        refutation: 'Jonang cites these similes specifically to show that something luminous *is* already present beneath obscurations.',
      },
    },
  },
  {
    id: 'ts-q117',
    number: 117,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Is Shentong an Affirming Negation (Ma yin dgag)?',
    sourceAnchor: 'Gelug & Sakya Critiques of Shentong; Tāranātha, Gzhan stong snying po',
    stem: 'In Tibetan logical terminology, why do Gelug opponents classify Jonang Shentong’s "ultimate truth" as functioning like an *affirming negation* (ma yin dgag / paryudāsapratiṣedha) rather than a non-affirming negation?',
    options: [
      'Because "Dharmadhātu is empty of adventitious defilements" negates relative defilements *while leaving a positive, truly established ultimate gnosis remaining*—violating Gelug’s strict med dgag rule',
      'Because Jonangpas refuse to negate anything at all, even relative delusions',
      'Because ma yin dgag means "two plus two equals five" in Tibetan debate',
      'Because Jonangpas claim relative illusions are positive affirmations of Buddhahood',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Tibetan logic, a *ma yin dgag* negates X while implying Y in its place (like saying "he is a non-Brahmin," implying he belongs to another caste); Gelugpas charge that "empty of other [defilements]" affirms an underlying permanent gnosis—whereas Tāranātha replies that non-dual gnosis transcends the binary of conceptual negations altogether.',
    teachingTakeaway:
      'Logical syntax reveals ontology: *med dgag* ("empty of intrinsic nature") vs. *ma yin dgag*-like structure ("empty of other, full of Buddha-qualities").',
    distractorAnalysis: {
      1: {
        trapName: 'No-Negation Strawman',
        whyTempting: 'Shentong sounds wholly affirmative.',
        refutation: 'Jonang aggressively negates all relative things and dualistic defilements as *rang stong*.',
      },
      2: {
        trapName: 'Nonsense Foil',
        whyTempting: 'None.',
        refutation: 'Ma yin dgag is standard Sanskrit-Tibetan semantic negation theory (paryudāsa).',
      },
      3: {
        trapName: 'Saṃsāra Reification Error',
        whyTempting: 'Confuses tantric pure-view with Jonang relative truth.',
        refutation: 'Dolpopa insists relative saṃsāric appearances are deceptive illusions (*parikalpita/paratantra*), never positive ultimates.',
      },
    },
  },
  {
    id: 'ts-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Bu ston Rinchen Drup vs. Dolpopa',
    sourceAnchor: 'Bu ston Rinchen Drup, Bde gshegs snying po’i mdzes rgyan (Ornament of Tathāgatagarbha)',
    stem: 'How did Dolpopa’s illustrious contemporary Bu ston Rinchen Drup (1290–1364)—editor of the Tibetan Kanjur/Tanjur canon—respond to Jonang Shentong’s reading of Tathāgatagarbha?',
    options: [
      'Bu ston sided with Rangtong hermeneutics, classifying literalist permanent-Buddha-nature passages in the Uttaratantra as provisional (neyārtha) teachings designed to attract timid beings toward Madhyamaka emptiness',
      'Bu ston became Dolpopa’s chief Jonang abbot at Jomonang',
      'Bu ston removed the Prajñāpāramitā sūtras from the Tibetan Kanjur in support of Dolpopa',
      'Bu ston agreed that conditioned phenomena are permanently real alongside Dharmadhātu',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bu ston—one of Tibet’s sharpest canon editors and *Tathāgatagarbha* exegetes—championed a classic Rangtong reading of Uttaratantra in *Ornament of Tathāgatagarbha*, treating "permanent Buddha-nature" as *neyārtha* encouragement rather than Dolpopa’s literal *gzhan stong*.',
    teachingTakeaway:
      'Before Tsongkhapa was even born, Bu ston vs. Dolpopa already pitted Rangtong against Shentong over the *Ratnagotravibhāga*.',
    distractorAnalysis: {
      1: {
        trapName: 'Alliance Inversion',
        whyTempting: 'Both lived nearby in Tsang province and mastered Kālacakra.',
        refutation: 'Despite geographic proximity in Tsang, Bu ston and Dolpopa clashed sharply over Shentong.',
      },
      2: {
        trapName: 'Canon Tampering Myth',
        whyTempting: 'Bu ston famously organized the Kanjur/Tanjur.',
        refutation: 'Bu ston preserved Prajñāpāramitā as the crown of the Sūtra canon.',
      },
      3: {
        trapName: 'Double Eternalism Error',
        whyTempting: 'None.',
        refutation: 'Neither Bu ston nor Dolpopa ever called conditioned phenomena permanent.',
      },
    },
  },
  {
    id: 'ts-q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Saṃdhinirmocana Ch. 7 in Dolpopa',
    sourceAnchor: 'Saṃdhinirmocana Sūtra Ch. 7; Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'Which authoritative Indian Mahāyāna sūtra supplies Dolpopa with his three-part classification of the Buddha’s teachings as First (Four Truths), Second (Signlessness/Emptiness), and Third (Thorough Differentiation / Definitive Meaning) Turnings?',
    options: [
      'The Saṃdhinirmocana Sūtra (Chapter 7, Dialogue with Paramārthasamudgata)',
      'The Heart Sūtra (Prajñāpāramitāhṛdaya)',
      'The Dhammapada',
      'The Brahma-jāla Sutta of the Dīgha Nikāya',
    ],
    correctIndex: 0,
    correctExplanation:
      'Saṃdhinirmocana Sūtra Ch. 7 explicitly introduces the Three Turnings scheme, labeling the First and Second Turnings "surpassable and requiring interpretation" while proclaiming the Third Turning "unsurpassable and definitive"—which Dolpopa merges with Third-Turning Tathāgatagarbha sūtras.',
    teachingTakeaway:
      'Saṃdhinirmocana Ch. 7 is the canonical anchor for every Tibetan Third-Turning primacy argument.',
    distractorAnalysis: {
      1: {
        trapName: 'Second-Turning Icon',
        whyTempting: 'Heart Sūtra is the most famous short emptiness sūtra.',
        refutation: 'The Heart Sūtra belongs to the *Second* Turning and contains no Three-Turnings taxonomy.',
      },
      2: {
        trapName: 'Pāli Canon Swap',
        whyTempting: 'Dhammapada is revered across Buddhism.',
        refutation: 'Dhammapada has no Mahāyāna Three-Turnings framework.',
      },
      3: {
        trapName: 'Early Nikāya Swap',
        whyTempting: 'Brahmajāla critiques 62 views.',
        refutation: 'It contains no Mahāyāna Turning-of-the-Wheel hermeneutic.',
      },
    },
  },
  {
    id: 'ts-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Two Truths Asymmetric Definition in Shentong',
    sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
    stem: 'How does Dolpopa’s definition of the relationship between Conventional Truth (kun rdzob) and Ultimate Truth (don dam) differ fundamentally from Candrakīrti’s and Tsongkhapa’s?',
    options: [
      'Tsongkhapa holds the Two Truths are "one entity with different conceptual isolates" (ngo bo gcig ldog pa tha dad) so emptiness is the very mode of being of pots, whereas Dolpopa treats conventional pots as utterly illusory and wholly *other* than the unconditioned ultimate Dharmadhātu',
      'Dolpopa holds that pots and ultimate Dharmadhātu are completely identical without any difference, while Tsongkhapa holds pots exist ultimately',
      'Dolpopa rejects both truths, whereas Tsongkhapa accepts four truths in Madhyamaka',
      'Both thinkers define the Two Truths identically and disagree only over monastic robes',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Gelug Prāsaṅgika, the emptiness of a pot and the conventional pot are one entity conceptually distinguished (*ngo bo gcig ldog pa tha dad*). Dolpopa denies that an illusory pot’s nature is the Dharmadhātu in that non-eternal sense: saṃsāric things are wholly *other* from and absent in the eternal ultimate (*gzhan stong*).',
    teachingTakeaway:
      'Gelug: Two Truths = *same entity, different isolates* (pot’s emptiness belongs to the pot). Jonang: *asymmetric separation* (illusory pot is self-empty; ultimate Dharmadhātu is wholly transcendent of illusory pots).',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Swaps both thinkers’ actual positions.',
        refutation: 'Tsongkhapa never claims pots exist ultimately, and Dolpopa emphatically separates conditioned illusions from unconditioned ultimate.',
      },
      2: {
        trapName: 'Number Fabrication',
        whyTempting: 'Four Noble Truths exist.',
        refutation: 'Both operate within the classical Two Truths framework.',
      },
      3: {
        trapName: 'Trivialization Error',
        whyTempting: 'Monastic differences existed.',
        refutation: 'Their clash over the Two Truths is the single greatest metaphysical divide in Tibetan history.',
      },
    },
  },
  {
    id: 'ts-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    topic: 'Survival & Modern Status of Jonang',
    sourceAnchor: 'Jonang Historical Chronicles (Amdo/Dzamtang); Rimé Compilations',
    stem: 'How did Jonang Shentong survive into the modern era despite the 17th-century conversion of its Central Tibetan monasteries?',
    options: [
      'Through resilient monastic centers in Eastern Tibet/Amdo (especially Dzamtang) and preservation of Dolpopa’s and Tāranātha’s works by 19th-century Rimé masters like Jamgön Kongtrul',
      'Because the British Empire printed Dolpopa’s works in London in 1750',
      'Because Gelug monks at Sera Je adopted Shentong as their official debate textbook',
      'Because it survived solely inside Theravāda monasteries in Thailand',
    ],
    correctIndex: 0,
    correctExplanation:
      'Although Jomonang and Takten Phuntsok Ling in Tsang were converted in the 17th century, Jonang communities in Dzamtang (Ngawa/Amdo) preserved uninterrupted Kālacakra and Shentong lineages, and 19th-century Kham Rimé masters republished Tāranātha and Dolpopa.',
    teachingTakeaway:
      'Dzamtang in Amdo + 19th-century Rimé preservation kept Jonang alive as Tibet’s "fifth" surviving scholastic tradition.',
    distractorAnalysis: {
      1: {
        trapName: 'Colonial Fiction',
        whyTempting: 'Western Orientalism began later.',
        refutation: 'No British press printed Dolpopa in 1750.',
      },
      2: {
        trapName: 'Gelug Textbook Swap',
        whyTempting: 'Sera Je is a famous debate monastery.',
        refutation: 'Sera Je’s Jetsunpa *yig cha* strongly defends Gelug Rangtong against Shentong.',
      },
      3: {
        trapName: 'Geographic Mismatch',
        whyTempting: 'Thailand is Buddhist.',
        refutation: 'Jonang never existed in Theravāda Thailand.',
      },
    },
  },

  // Subfield 6: kagyu-mahamudra-synthesis (122..135)
  {
    id: 'ts-q122',
    number: 122,
    tier: 'Basic',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Kagyu Transmission Chain',
    sourceAnchor: 'Kagyu Golden Rosary (Gser ’phreng); Gampopa, Dwags po’i thar rgyan',
    stem: 'Which foundational transmission lineage carried Mahāmudrā from Indian Mahāsiddhas into the Dakpo Kagyu monastic synthesis?',
    options: [
      'Tilopa → Nāropa → Marpa Lotsāwa → Milarepa → Gampopa',
      'Śāntarakṣita → Kamalaśīla → Atiśa → Tsongkhapa',
      'Padmasambhava → Vimalamitra → Longchenpa → Ju Mipham',
      'Phya pa → Sakya Paṇḍita → Gorampa → Taktsang',
    ],
    correctIndex: 0,
    correctExplanation:
      'Indian siddhas Tilopa and Nāropa transmitted Mahāmudrā and the Six Dharmas to Tibetan translator Marpa, who passed them to ascetic poet Milarepa, whose monastic heir Gampopa founded the Dakpo Kagyu synthesis.',
    teachingTakeaway:
      'Tilopa → Nāropa → Marpa → Milarepa → Gampopa is the classic Kagyu Golden Rosary spine.',
    distractorAnalysis: {
      1: {
        trapName: 'Kadampa/Gelug Chain',
        whyTempting: 'Represents gradual Indian-to-Gelug transmission.',
        refutation: 'This traces Samye gradualism through Atiśa to Gelug, not Kagyu Mahāmudrā.',
      },
      2: {
        trapName: 'Nyingma Dzogchen Chain',
        whyTempting: 'Traces the Old Translation lineage.',
        refutation: 'Longchenpa and Mipham belong to Nyingma Dzogchen, not Kagyu Mahāmudrā.',
      },
      3: {
        trapName: 'Sangphu/Sakya Chain',
        whyTempting: 'Traces Tibet’s logical-Madhyamaka giants.',
        refutation: 'Phya pa, Sakya Paṇḍita, and Gorampa belong to Sangphu/Sakya scholasticism.',
      },
    },
  },
  {
    id: 'ts-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Gampopa’s Four Dharmas',
    sourceAnchor: 'Gampopa, Dwags po chos bzhi (Four Dharmas of Gampopa)',
    stem: 'What are the famous "Four Dharmas of Gampopa" (Dwags po chos bzhi) summarizing the complete Kagyu path in four lines?',
    options: [
      'Turn mind toward the Dharma; turn Dharma into the path; clarify confusion on the path; let confusion dawn as primordial wisdom (ye shes)',
      'Refute universals; preserve Prātimokṣa; reject svasaṃvedana; define med dgag',
      'Embrace parikalpita; discard paratantra; affirm permanent pariniṣpanna; study Kālacakra',
      'Divide into Three Scopes; practice tonglen; refute Moheyan; standardize Sanskrit lexicons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gampopa’s Four Dharmas trace the exact contemplative arc from ethical renunciation ("mind turns to Dharma") through practice ("Dharma becomes path"), insight ("path clears confusion"), to non-dual Mahāmudrā fruition ("confusion itself dawns as wisdom").',
    teachingTakeaway:
      'Notice the fourth Dharma: confusion isn’t thrown in the trash—it *dawns as wisdom* (identical to Kagyu co-emergence).',
    distractorAnalysis: {
      1: {
        trapName: 'Sakya/Gelug Mix',
        whyTempting: 'Real Tibetan philosophical operations.',
        refutation: 'Combines Sakya Paṇḍita and Tsongkhapa rather than Gampopa’s Four Dharmas.',
      },
      2: {
        trapName: 'Jonang Summary',
        whyTempting: 'Summarizes Shentong cleanly.',
        refutation: 'That is Dolpopa’s Trisvabhāva blueprint, not Gampopa’s Four Dharmas.',
      },
      3: {
        trapName: 'Kadampa/Imperial Summary',
        whyTempting: 'Authentic Phyi-dar/Nga-dar elements.',
        refutation: 'Describes Atiśa, Chekawa, and Kamalaśīla rather than Gampopa’s four-line summary.',
      },
    },
  },
  {
    id: 'ts-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Jigten Sumgön’s Single Intention (Dgongs gcig)',
    sourceAnchor: 'Drikung Jigten Sumgön, Dgongs gcig (The Single Intention)',
    stem: 'What provocative thesis did Drikung Kagyu founder Jigten Sumgön (1143–1217) advance in his treatise The Single Intention (Dgongs gcig) regarding the relationship between Vinaya, Madhyamaka, and Tantra?',
    options: [
      'All authentic teachings of the Buddha share one unified soteriological intention—leading beings to awakening through non-dual dependent origination and Buddha-nature—so Vinaya, Sūtra, and Tantra never contradict when understood from enlightened intent',
      'Vinaya and Bodhisattva vows are completely incompatible with Vajrayāna and must be discarded',
      'Only Drikung Kagyu texts count as Buddhavacana while Sakya and Kadampa texts are non-Buddhist',
      'Dependent origination holds only in hell realms and ceases on the bodhisattva path',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Dgongs gcig (150+ pithy vajra-statements), Jigten Sumgön unified the Three Vehicles around one enlightened intent (*dgongs gcig*), emphasizing strict Vinaya morality alongside direct Mahāmudrā realization and provoking vigorous Sakya–Kagyu debate.',
    teachingTakeaway:
      'Jigten Sumgön’s Dgongs gcig = radical harmonization of Vinaya ethics, dependent origination, and Mahāmudrā.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Misreading',
        whyTempting: 'Sakya Paṇḍita criticized certain Kagyu formulations in Sdom gsum.',
        refutation: 'Jigten Sumgön was famously strict about monastic Vinaya inside Drikung.',
      },
      2: {
        trapName: 'Sectarian Exclusivism',
        whyTempting: 'Dgongs gcig contains bold claims.',
        refutation: 'Its whole thrust is unifying the *shared* intent across Buddha’s teachings.',
      },
      3: {
        trapName: 'Absurd Restriction',
        whyTempting: 'None.',
        refutation: 'Jigten Sumgön placed dependent origination at the core of all three vehicles.',
      },
    },
  },
  {
    id: 'ts-q125',
    number: 125,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '3rd Karmapa on Kun gzhi vs. Dharmadhātu',
    sourceAnchor: '3rd Karmapa Rangjung Dorje, De bzhin gshegs pa’i snying po bstan pa & Rnam shes ye shes ’byed pa',
    stem: 'How does the 3rd Karmapa Rangjung Dorje relate Yogācāra’s ālayavijñāna (kun gzhi rnam shes) to Tathāgatagarbha (Buddha-nature) in his Mahāmudrā–Yogācāra synthesis?',
    options: [
      'Like muddy water vs. clear water: ālayavijñāna is the conditioned substratum stained by dualistic karmic tendencies, while its fundamental luminous emptiness—once freed of subject-object imprints—is revealed directly as Dharmadhātu / Mirror-like Wisdom',
      'He equates ālayavijñāna and Dharmadhātu as identical even before purification, claiming impure karmic seeds are themselves Buddhahood',
      'He follows Tsongkhapa’s Eight Uncommon Tenets by denying ālayavijñāna exists even provisionally',
      'He teaches that ālayavijñāna is a material gland located inside the human brain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rangjung Dorje avoids both rejecting ālaya completely (Gelug) and conflating deluded karmic consciousness with Buddha-nature: in *Distinguishing Consciousness from Wisdom*, purifying dualistic obscurations transforms ālayavijñāna into Mirror-like Wisdom (*ādarśajñāna*) grounded in luminous Tathāgatagarbha.',
    teachingTakeaway:
      '3rd Karmapa’s bridge: ālayavijñāna is not destroyed into zero; its stained dualism clears to reveal Mirror-like Wisdom.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Non-Duality Trap',
        whyTempting: 'Mahāmudrā stresses immanence.',
        refutation: 'The entire title *Rnam shes ye shes ’byed pa* ("Distinguishing Consciousness from Wisdom") insists on differentiating stained *vijñāna* from pure *jñāna*.',
      },
      2: {
        trapName: 'Gelug Chronology/Doctrine Swap',
        whyTempting: 'Both debated ālaya.',
        refutation: 'Rangjung Dorje died in 1339 (before Tsongkhapa was born) and embraced Yogācāra consciousness analysis.',
      },
      3: {
        trapName: 'Physicalist Reduction',
        whyTempting: 'Zab mo nang don discusses subtle channels/chakras.',
        refutation: 'Ālayavijñāna is a mental continuum (*citta*), not a biological organ.',
      },
    },
  },
  {
    id: 'ts-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Padma Karpo’s Four Yogas of Mahāmudrā',
    sourceAnchor: 'Padma Karpo, Phyag rgya chen po’i man ngag; Gampopa lineage',
    stem: 'What are the progressive "Four Yogas of Mahāmudrā" (rnal ’byor bzhi) systematized by Drukpa Kagyu masters such as Padma Karpo?',
    options: [
      'One-pointedness (rtse gcig), Freedom from Elaboration (spros bral), One Taste (ro gcig), and Non-Meditation (sgom med)',
      'Listening, Reflecting, Debating, and Writing',
      'Heat, Peak, Patience, and Supreme Mundane Dharma',
      'Kriyā, Ubhaya, Yoga, and Anuttarayoga',
    ],
    correctIndex: 0,
    correctExplanation:
      'Starting from Gampopa and Phagmo Drupa and codified lucidly by Padma Karpo, Mahāmudrā realization matures sequentially through One-pointedness (calm recognition), Spros bral (realizing mind’s emptiness beyond arising/ceasing), One Taste (all appearances tasted as non-dual wisdom), and Non-Meditation (effortless Buddhahood).',
    teachingTakeaway:
      'Mahāmudrā’s Four Yogas (*rtse gcig → spros bral → ro gcig → sgom med*) turn "sudden pointing" into a rigorously mapped developmental arc.',
    distractorAnalysis: {
      1: {
        trapName: 'Scholastic Activities Mix-Up',
        whyTempting: 'Classic Buddhist study triad/quartet.',
        refutation: 'Those are intellectual learning phases, not the Four Yogas of Mahāmudrā.',
      },
      2: {
        trapName: 'Path of Preparation (Sbyor lam) Swap',
        whyTempting: 'Genuine four-stage Buddhist meditative sequence.',
        refutation: 'Heat, Peak, Patience, and Supreme Mundane Dharma are the four subdivisions of the Path of Preparation (*prayogamārga*).',
      },
      3: {
        trapName: 'Four Tantra Classes Swap',
        whyTempting: 'Standard Sarma fourfold tantra list.',
        refutation: 'Those are textual/ritual tantra categories, not the Four Yogas of Mahāmudrā realization.',
      },
    },
  },
  {
    id: 'ts-q127',
    number: 127,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Gelug–Kagyu Mahāmudrā Convergence & Tension',
    sourceAnchor: '1st Panchen Lama Lobzang Chökyi Gyaltsen, Dge ldan bka’ brgyud rin po che’i phyag chen rtsa ba',
    stem: 'How did the 4th/1st Panchen Lama Lobzang Chökyi Gyaltsen (1570–1662) famously construct a Gelug–Kagyu Mahāmudrā synthesis—and where did it still diverge from Drukpa Padma Karpo?',
    options: [
      'He adapted Kagyu pointing-out and ordinary-mind language inside the Gelug tradition while insisting the emptiness realized in Gelug–Kagyu Mahāmudrā must strictly remain Tsongkhapa’s non-affirming negation (med dgag) without svasaṃvedana or Shentong',
      'He abandoned Tsongkhapa’s Gelug Prāsaṅgika entirely and joined Drukpa Kagyu against Lhasa',
      'He declared that Padma Karpo invented Gelug Mahāmudrā first',
      'He banned all Mahāmudrā meditation in Tashilhunpo Monastery',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his famous Root Text for the Precious Gelug–Kagyu Tradition of Mahāmudrā, the Panchen Lama honored Milarepa, Gampopa, and Padma Karpo’s contemplative pedagogy while anchoring it strictly in Gelug *med dgag* emptiness and rejecting *svasaṃvedana* and *gzhan stong*.',
    teachingTakeaway:
      'Gelug Mahāmudrā (Panchen Lama) borrows Kagyu contemplative posture while keeping Tsongkhapa’s strict *med dgag* epistemology.',
    distractorAnalysis: {
      1: {
        trapName: 'Defection Myth',
        whyTempting: 'His text genuinely celebrates Kagyu masters.',
        refutation: 'Lobzang Chökyi Gyaltsen was the Fifth Dalai Lama’s revered Gelug tutor at Tashilhunpo.',
      },
      2: {
        trapName: 'Reversed Timeline/Lineage',
        whyTempting: 'Padma Karpo lived slightly earlier (1527–1592).',
        refutation: 'Padma Karpo championed Drukpa Kagyu essence-Mahāmudrā, not Gelug *med dgag* Mahāmudrā.',
      },
      3: {
        trapName: 'Anti-Mahāmudrā Inversion',
        whyTempting: 'Some conservative Gelugpas were suspicious of Mahāmudrā.',
        refutation: 'The Panchen Lama explicitly popularized Gelug–Kagyu Mahāmudrā at Tashilhunpo.',
      },
    },
  },
  {
    id: 'ts-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '8th Karmapa Mikyö Dorje vs. Gelug Two Truths',
    sourceAnchor: '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta',
    stem: 'What core flaw did the 8th Karmapa Mikyö Dorje diagnose in Tsongkhapa’s thesis that conventional phenomena exist through nominal imputation while lacking intrinsic existence?',
    options: [
      'He argued that preserving conventional objects via "conventional valid cognition" (tha snyad tshad ma) creates an artificial bifurcation where emptiness becomes a mere extrinsic property subtracted from things rather than their immediate non-dual nature',
      'He argued that Tsongkhapa was not analytical enough and needed to accept Phya pa’s realist universals',
      'He claimed Tsongkhapa borrowed his entire Madhyamaka system from Dolpopa',
      'He insisted that conventional objects exist intrinsically and eternally from their own side',
    ],
    correctIndex: 0,
    correctExplanation:
      'Working directly through Candrakīrti’s Madhyamakāvatāra in *Chariot of the Dakpo Siddhas*, Mikyö Dorje mounts a critique parallel in spirit to Gorampa’s: splitting "objects established by conventional pramāṇa" from "empty of true existence" obscures the direct identity of appearance and emptiness.',
    teachingTakeaway:
      'Both Sakya (Gorampa) and Karma Kagyu (Mikyö Dorje) attack Gelug’s *epistemological splitting* of conventional affirmation from ultimate negation.',
    distractorAnalysis: {
      1: {
        trapName: 'Sangphu Misattribution',
        whyTempting: 'Mikyö Dorje mastered Pramāṇa too.',
        refutation: 'Mikyö Dorje did not advocate Phya pa’s realist universals.',
      },
      2: {
        trapName: 'Impossible Alliance',
        whyTempting: 'Mentions two major contemporaries/precursors.',
        refutation: 'Tsongkhapa was Dolpopa’s fiercest critic, never his borrower.',
      },
      3: {
        trapName: 'Realist Inversion',
        whyTempting: 'Critiquing Tsongkhapa sounds like defending inherence.',
        refutation: 'Mikyö Dorje denies intrinsic existence unconditionally—he faults Tsongkhapa for letting conventional reality look *too* solid.',
      },
    },
  },
  {
    id: 'ts-q129',
    number: 129,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Mahāmudrā & Madhyamaka Parity',
    sourceAnchor: 'Padma Karpo, Phyag rgya chen po’i man ngag; Mikyö Dorje',
    stem: 'When Gelug critics asked whether Mahāmudrā represents a "higher view" beyond Prāsaṅgika Madhyamaka emptiness, how did classical Kagyu masters like Mikyö Dorje and Padma Karpo answer?',
    options: [
      'They maintained there is no emptiness higher than Madhyamaka’s ultimate view; rather, Mahāmudrā is the direct, uncontrived meditative experience of that exact Madhyamaka emptiness–luminosity non-duality (often harmonized with Tathāgatagarbha)',
      'They admitted Mahāmudrā contradicts Madhyamaka completely and rejects Nāgārjuna',
      'They placed Mahāmudrā below Śrāvakayāna meditation in spiritual profundity',
      'They stated Mahāmudrā teaches a physical creator deity distinct from Madhyamaka',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kagyu masters consistently affirm that *view-wise* nothing surpasses Nāgārjuna and Candrakīrti’s Madhyamaka; Mahāmudrā’s distinction lies in its *direct, unmediated pointing-out* of mind’s empty-luminous nature rather than stopping at inferential analysis.',
    teachingTakeaway:
      'Kagyu consensus: Mahāmudrā and Madhyamaka share the *same* ultimate truth; Mahāmudrā excels in direct *experience* of co-emergence.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Nāgārjuna Strawman',
        whyTempting: 'Polemical disputes made them sound opposed.',
        refutation: 'Kagyu liturgies and treatises revere Nāgārjuna as a direct Mahāmudrā forefather.',
      },
      2: {
        trapName: 'Inverted Hierarchy',
        whyTempting: 'Sūtra vs. Tantra rankings exist.',
        refutation: 'Mahāmudrā is universally placed at the summit of Kagyu soteriology.',
      },
      3: {
        trapName: 'Theistic Fabrication',
        whyTempting: 'Positive Buddha-nature language sounds transcendent.',
        refutation: 'Buddhist Mahāmudrā never posits a creator god.',
      },
    },
  },
  {
    id: 'ts-q130',
    number: 130,
    tier: 'Basic',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Six Dharmas of Nāropa',
    sourceAnchor: 'Nāropa, Six Dharmas (Nā ro chos drug); Padma Karpo’s Commentaries',
    stem: 'How do the Six Dharmas of Nāropa (inner heat gtum mo, illusory body, dream yoga, clear light, bardo, and consciousness transference) complement Mahāmudrā in Kagyu practice?',
    options: [
      'They serve as energetic subtle-body completion-stage methods (thabs lam / path of method) that dissolve coarse winds into the central channel, accelerating and stabilizing non-dual Mahāmudrā clear light',
      'They are introductory arithmetic lessons taught before taking refuge vows',
      'They reject subtle channels and winds in favor of purely verbal syllogistic debate',
      'They belong strictly to Pāli Theravāda Vipassanā',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kagyu distinguishes two complementary streams from Tilopa and Nāropa: the *Path of Liberation* (grol lam = direct Mahāmudrā recognition) and the *Path of Method* (thabs lam = Six Dharmas subtle-body yogas generating bliss-emptiness clear light).',
    teachingTakeaway:
      'Path of Liberation (Mahāmudrā) + Path of Method (Six Dharmas of Nāropa) = the two wings of Kagyu realization.',
    distractorAnalysis: {
      1: {
        trapName: 'Elementary Misplacement',
        whyTempting: 'None.',
        refutation: 'The Six Dharmas are advanced Anuttarayoga completion-stage yogas requiring empowerment.',
      },
      2: {
        trapName: 'Anti-Body Inversion',
        whyTempting: 'Debate monasteries avoided physical yogas initially.',
        refutation: 'The Six Dharmas operate directly through subtle channels, winds, and drops (*rtsa rlung thig le*).',
      },
      3: {
        trapName: 'Theravāda Swap',
        whyTempting: 'Vipassanā also observes body sensations.',
        refutation: 'Nāropa’s Six Dharmas derive from Indian Anuttarayoga tantras (Hevajra, Cakrasaṃvara, Guhyasamāja).',
      },
    },
  },
  {
    id: 'ts-q131',
    number: 131,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Jamgön Kongtrul on Rangtong vs. Shentong',
    sourceAnchor: 'Jamgön Kongtrul Lodrö Tayé, Shes bya kun khyab (Treasury of Knowledge, Book 6)',
    stem: 'In his encyclopedic Treasury of Knowledge (Shes bya kun khyab), how does Rimé architect Jamgön Kongtrul situate Rangtong and Shentong relative to one another?',
    options: [
      'He treats Rangtong as supreme for analytical deconstruction of conceptual extremes during study and insight, and Shentong as supreme for articulating the radiant non-dual Buddha-qualities experienced directly in tantric and Mahāmudrā meditation',
      'He declares Rangtong completely false and expunges Gelug and Sakya views from his treasuries',
      'He declares Shentong a non-Buddhist heresy and omits all Jonang texts from his collections',
      'He claims both terms were invented by British scholars in Calcutta',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kongtrul embodies mature Rimé synthesis: rather than declaring one exclusive victor, he recognizes Rangtong’s irreplaceable analytical precision in dismantling reification and Shentong’s unmatched fidelity to contemplative Buddha-nature and completion-stage clear light.',
    teachingTakeaway:
      'Kongtrul’s Rimé formula: *Rangtong* as the analytical razor; *Shentong* as the contemplative fruition-language.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Rangtong Distortion',
        whyTempting: 'Kongtrul himself leaned Shentong in contemplation.',
        refutation: 'Kongtrul gave exhaustive, deeply respectful presentations of both Gelug and Sakya Rangtong in his Treasury.',
      },
      2: {
        trapName: 'Anti-Shentong Distortion',
        whyTempting: 'Central Tibet censored Jonang.',
        refutation: 'Kongtrul personally preserved and transmitted Jonang Kālacakra and Tāranātha’s Shentong.',
      },
      3: {
        trapName: 'Colonial Nonsense',
        whyTempting: '19th-century timing.',
        refutation: 'The Rangtong/Shentong debate raged in Tibet since the 14th century.',
      },
    },
  },
  {
    id: 'ts-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Gampopa on Thoughts as Dharmakāya',
    sourceAnchor: 'Gampopa, Lhan cig skyes sbyor & Collected Oral Instructions',
    stem: 'What did Gampopa mean by the famous Kagyu Mahāmudrā maxim "thoughts themselves are Dharmakāya" (rnam rtog chos sku)?',
    options: [
      'Not that distracted ego-driven thoughts are magically pure while unrecognized, but that when rigpa/ordinary awareness directly recognizes a thought’s empty, ungraspable essence upon arising, the thought reveals its co-emergent Dharmakāya nature',
      'That thinking angry, greedy thoughts without mindfulness automatically constitutes Buddhahood',
      'That Buddhas spend eternity daydreaming about worldly wealth',
      'That the physical brain creates permanent divine thoughts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every Kagyu master warns against misreading "thoughts are Dharmakāya" as endorsing distraction: waves are water *only* when recognized as water rather than solid icebergs; recognizing a thought’s luminous-empty source liberates it immediately as Dharmakāya radiance.',
    teachingTakeaway:
      'Key condition: *recognition* (*ngo shes*)! Unrecognized thoughts = saṃsāra; recognized thoughts = Dharmakāya.',
    distractorAnalysis: {
      1: {
        trapName: 'Antinomian Misreading',
        whyTempting: 'Literal reading of the slogan.',
        refutation: 'Gampopa’s *Jewel Ornament* spends chapters condemning unrestrained afflictive thoughts.',
      },
      2: {
        trapName: 'Anthropomorphic Error',
        whyTempting: 'Takes "thoughts" literally as discursive planning.',
        refutation: 'Buddhas transcend conceptual proliferation (*vikalpa*); *rnam rtog chos sku* refers to recognizing thought’s empty nature.',
      },
      3: {
        trapName: 'Materialist Error',
        whyTempting: 'Modern physicalism.',
        refutation: 'Dharmakāya is unconditioned empty-luminous truth, never a physical brain secretion.',
      },
    },
  },
  {
    id: 'ts-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '7th Karmapa Chödrak Gyatso on Pramāṇa',
    sourceAnchor: '7th Karmapa Chödrak Gyatso, Tshad ma rigs gzhung rgya mtsho (Ocean of Reasoning Texts)',
    stem: 'How does the 7th Karmapa Chödrak Gyatso’s monumental Ocean of Reasoning Texts (Tshad ma rigs gzhung rgya mtsho) refute the stereotype that Kagyu is anti-scholastic?',
    options: [
      'It stands as one of the most comprehensive Tibetan syntheses of Dignāga and Dharmakīrti’s Seven Epistemological Treatises, establishing the Pramāṇa curriculum at Tsurphu Monastery ahead of Mikyö Dorje',
      'It argues that logic is strictly prohibited inside Kagyu monasteries',
      'It translates Greek Stoic syllogisms directly into Tibetan',
      'It defends Phya pa’s realist universals against Dharmakīrti as the supreme Mahāmudrā view',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before the 8th Karmapa Mikyö Dorje penned his Madhyamaka and Abhidharma masterpieces, his predecessor the 7th Karmapa Chödrak Gyatso (1454–1506) authored *Ocean of Reasoning*, proving Karma Kagyu’s deep commitment to rigorous Indian Pramāṇa scholarship.',
    teachingTakeaway:
      '7th Karmapa (Pramāṇa *Ocean of Reasoning*) + 8th Karmapa (Madhyamaka *Chariot*) = Kagyu’s scholastic golden age.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Scholastic Myth',
        whyTempting: 'Kagyu is famed as the "Practice Lineage" (sgrub brgyud).',
        refutation: 'Great Kagyu shedras (monastic colleges) studied Pramāṇa, Abhidharma, and Madhyamaka intensely.',
      },
      2: {
        trapName: 'Mediterranean Anachronism',
        whyTempting: 'Comparative logic studies exist.',
        refutation: 'Chödrak Gyatso commented exclusively on Indian Buddhist Pramāṇa (Dignāga, Dharmakīrti, Devendrabuddhi, Prajñākaragupta).',
      },
      3: {
        trapName: 'Sangphu Swap',
        whyTempting: 'Tibetan Pramāṇa debated Phya pa.',
        refutation: 'Kagyu Pramāṇa follows Dharmakīrtian nominalism and Yogācāra–Madhyamaka coherence, not Sangphu realism.',
      },
    },
  },
  {
    id: 'ts-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: '2nd Karmapa Karma Pakshi & Kagyu–Nyingma Bridge',
    sourceAnchor: '2nd Karmapa Karma Pakshi; 3rd Karmapa Rangjung Dorje (Karma Nyingthig)',
    stem: 'How did the 3rd Karmapa Rangjung Dorje and later Karma Kagyu masters demonstrate philosophical affinity between Mahāmudrā and Nyingma Dzogchen?',
    options: [
      'Rangjung Dorje received Vimalamitra’s Nyingthig Dzogchen lineage (authoring the Karma Nyingthig) and treated Mahāmudrā and Dzogchen as converging on the identical non-dual recognition of mind’s empty-luminous Dharmakāya',
      'Rangjung Dorje declared Dzogchen a Chinese Chan fabrication unrelated to Mahāmudrā',
      'They argued Mahāmudrā realizes only Sautrāntika atoms whereas Dzogchen realizes only Cārvāka matter',
      'They banned Nyingma teachings throughout all Kagyu monasteries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Trained by Nyingma master Kumarādza (alongside Longchenpa!), the 3rd Karmapa unified Mahāmudrā and Nyingthig Dzogchen into the *Karma Nyingthig* cycle, establishing a centuries-long Kagyu–Nyingma contemplative alliance.',
    teachingTakeaway:
      'Amazing historical fact: the 3rd Karmapa and Longchenpa shared the exact same Dzogchen master—Rigdzin Kumarādza!',
    distractorAnalysis: {
      1: {
        trapName: 'Hostility Fabrication',
        whyTempting: 'Rivalries occurred between some schools.',
        refutation: 'Karma Kagyu and Nyingma maintained exceptionally warm cross-transmission from the 3rd Karmapa onward.',
      },
      2: {
        trapName: 'Nonsense Foil',
        whyTempting: 'None.',
        refutation: 'Both Mahāmudrā and Dzogchen stand at the non-dual Vajrayāna summit.',
      },
      3: {
        trapName: 'Censorship Myth',
        whyTempting: 'Central Tibet later saw Gelug/Sakya/Jonang bans.',
        refutation: 'Karma Kagyu actively preserved and transmitted Nyingma Dzogchen lineages.',
      },
    },
  },
  {
    id: 'ts-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    topic: 'Pawo Tsuklag Trengwa & Kagyu History',
    sourceAnchor: 'Pawo Tsuklag Trengwa, Chos ’byung mkhas pa’i dga’ ston (Scholar’s Feast)',
    stem: 'What role did the 2nd Pawo Rinpoche, Tsuklag Trengwa (1504–1566)—disciple of the 8th Karmapa Mikyö Dorje—play in Tibetan intellectual history?',
    options: [
      'He authored Chos ’byung mkhas pa’i dga’ ston ("Scholar’s Feast"), one of Tibet’s finest critical Dharma histories documenting imperial Nga-dar, Phyi-dar, and Kagyu philosophical transmissions',
      'He led the 17th-century military conversion of Jonang monasteries to Gelug',
      'He discovered the Tshad ma rigs gter inside a cave in Bhutan',
      'He refuted all forms of Buddha-nature in favor of Theravāda Abhidhamma',
    ],
    correctIndex: 0,
    correctExplanation:
      'Student of Mikyö Dorje and contemporary of Padma Karpo, Pawo Tsuklag Trengwa composed *A Scholar’s Feast* (*Mkhas pa’i dga’ ston*), preserving priceless primary-source imperial edicts, Samye records, and Kagyu doctrinal history.',
    teachingTakeaway:
      'Much of what historians know about early Samye decrees and Kagyu debates survives thanks to Pawo Tsuklag Trengwa’s *Scholar’s Feast*.',
    distractorAnalysis: {
      1: {
        trapName: 'Century & Regime Error',
        whyTempting: 'Jonang conversion happened later.',
        refutation: 'Tsuklag Trengwa died in 1566—nearly a century before the Fifth Dalai Lama’s 17th-century regime.',
      },
      2: {
        trapName: 'Terma Conflation',
        whyTempting: 'Bhutan is home to Drukpa Kagyu and terma.',
        refutation: 'Tshad ma rigs gter was authored openly by Sakya Paṇḍita at Sakya, not discovered as a hidden terma.',
      },
      3: {
        trapName: 'School Inversion',
        whyTempting: 'None.',
        refutation: 'As Mikyö Dorje’s disciple, he defended Kagyu Mahāmudrā and Buddha-nature.',
      },
    },
  },

  // Subfield 7: nyingma-dzogchen-mipham (136..150)
  {
    id: 'ts-q136',
    number: 136,
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Three Classes of Dzogchen (Atiyoga)',
    sourceAnchor: 'Longchenpa, Theg mchog mdzod & Bla ma yang tig',
    stem: 'Into which three progressive series (sde gsum) is Nyingma Atiyoga (Dzogchen) divided?',
    options: [
      'Mind Class (Semde / sems sde), Space Class (Longde / klong sde), and Pith-Instruction Class (Menngagde / man ngag sde)',
      'Small Scope, Middling Scope, and Great Scope',
      'Parikalpita, Paratantra, and Pariniṣpanna',
      'Listening, Contemplating, and Debating',
    ],
    correctIndex: 0,
    correctExplanation:
      'Atiyoga is structured into Semde (emphasizing mind’s empty-luminous clarity), Longde (emphasizing vast boundless space free of effort), and Menngagde (the crowning pith-instructions of Trekchö and Tögal).',
    teachingTakeaway:
      'Semde (Mind) → Longde (Space) → Menngagde (Pith-Instruction: Trekchö & Tögal).',
    distractorAnalysis: {
      1: {
        trapName: 'Atiśa Scopes Swap',
        whyTempting: 'Famous threefold Tibetan hierarchy.',
        refutation: 'Those are Atiśa’s Three Scopes in Bodhipathapradīpa.',
      },
      2: {
        trapName: 'Yogācāra Three Natures Swap',
        whyTempting: 'Famous Sanskrit threefold taxonomy.',
        refutation: 'Those are Yogācāra’s Three Natures (*trisvabhāva*).',
      },
      3: {
        trapName: 'Three Wisdoms Confusion',
        whyTempting: 'Standard scholastic triad (*thos bsam sgom*).',
        refutation: 'That is the triad of hearing, reflecting, and meditating—not the three Dzogchen classes.',
      },
    },
  },
  {
    id: 'ts-q137',
    number: 137,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Rongzompa’s Philosophical Defense of Tantra',
    sourceAnchor: 'Rongzom Chökyi Zangpo, Theg pa chen po’i tshul la ’jug pa & Snang ba lhar bsgrub',
    stem: 'How did the 11th-century Nyingma polymath Rongzom Chökyi Zangpo (1042–1136) defend Nyingma Mahāyoga and Dzogchen against early Sarma skeptics?',
    options: [
      'Using rigorous Madhyamaka and Pramāṇa reasoning, he demonstrated that viewing all appearances as pure deity/maṇḍala (snang ba lhar bsgrub) is philosophically superior to—and fully harmonious with—Sūtra emptiness',
      'He claimed Nyingma tantras were exempt from all logic and Sanskrit grammar',
      'He converted to Kadampa and burned all Guhyagarbha Tantra commentaries',
      'He argued that Padmasambhava lived in the 14th century after Atiśa',
    ],
    correctIndex: 0,
    correctExplanation:
      'Writing during the height of Phyi-dar skepticism, Rongzompa (a contemporary of Atiśa’s disciples) matched Sarma scholars in Sanskritic erudition, proving in *Entering the Way of the Great Vehicle* and *Establishing Appearances as Divine* that Inner Tantra fulfills Madhyamaka non-duality.',
    teachingTakeaway:
      'Rongzompa ("the Omniscient") + Longchenpa ("the Omniscient") + Ju Mipham = Nyingma’s three supreme scholar-philosophers.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Logic Nyingma Myth',
        whyTempting: 'Critics stereotyped Nyingmapas as unsystematic.',
        refutation: 'Rongzompa wrote penetrating logical defenses steeped in Dharmakīrti and Candrakīrti.',
      },
      2: {
        trapName: 'Apostasy Invention',
        whyTempting: 'Kadampa rose rapidly in the 11th century.',
        refutation: 'Rongzompa authored the classic Nyingma commentary on the Guhyagarbha Tantra (*Dkon mchog ’grel*).',
      },
      3: {
        trapName: 'Six-Century Chronology Error',
        whyTempting: 'None.',
        refutation: 'Padmasambhava belongs to the 8th century; Rongzompa himself lived in the 11th–12th century.',
      },
    },
  },
  {
    id: 'ts-q138',
    number: 138,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Longchenpa’s Seven Treasuries Architecture',
    sourceAnchor: 'Longchen Rabjam, Mdzod bdun (The Seven Treasuries)',
    stem: 'In Longchen Rabjam’s Seven Treasuries (Mdzod bdun), which two treasuries specifically map the philosophical Ground of Atiyoga and the detailed anatomy of Trekchö/Tögal?',
    options: [
      'Chos dbyings mdzod (Treasury of the Basic Space of Phenomena) and Tshig don mdzod (Treasury of Words and Meanings, alongside Gnas lugs mdzod)',
      'Tshad ma rigs gter and Sdom gsum rab dbye',
      'Lam rim chen mo and Legs bshad snying po',
      'Ri chos nges don rgya mtsho and Gzhan stong snying po',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa’s *Mdzod bdun* includes *Chos dbyings mdzod* (unfolding the non-dual Dharmadhātu), *Gnas lugs mdzod* (Four Principles of the Abiding Mode), *Tshig don mdzod* (systematic 11-topic Dzogchen physiology/ontology), *Theg mchog mdzod*, *Yid bzhin mdzod*, *Man ngag mdzod*, and *Grub mtha’ mdzod*.',
    teachingTakeaway:
      'Chos dbyings mdzod (basic space) + Gnas lugs mdzod (abiding mode) + Tshig don mdzod (technical anatomy) = core Dzogchen philosophy.',
    distractorAnalysis: {
      1: {
        trapName: 'Sakya Paṇḍita Swap',
        whyTempting: 'Classic Tibetan works.',
        refutation: 'Authored by Sakya Paṇḍita, not Longchenpa.',
      },
      2: {
        trapName: 'Tsongkhapa Swap',
        whyTempting: 'Classic Tibetan works.',
        refutation: 'Authored by Je Tsongkhapa, not Longchenpa.',
      },
      3: {
        trapName: 'Jonang Swap',
        whyTempting: 'Classic Tibetan works.',
        refutation: 'Authored by Dolpopa and Tāranātha, not Longchenpa.',
      },
    },
  },
  {
    id: 'ts-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Gnas lugs mdzod: Four Samayas of Atiyoga',
    sourceAnchor: 'Longchenpa, Gnas lugs mdzod (Treasury of the Abiding Mode)',
    stem: 'In Treasury of the Abiding Mode (Gnas lugs mdzod), what are the four supreme Dzogchen principles (med pa, phyal ba, lhun grub, gcig pu) describing the Ground’s natural state?',
    options: [
      'Non-existence (med pa: free of any inherent flaw or limit), Openness/Evenness (phyal ba: boundless impartiality), Spontaneous Presence (lhun grub: effortless richness), and Oneness (gcig pu: single indivisible sphere of rigpa)',
      'Impermanence, suffering, non-self, and physical impurity',
      'Refuge, bodhicitta, six pāramitās, and ten bhūmis',
      'Perception, inference, exclusion, and universal',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa structures *Gnas lugs mdzod* around the four Great Samayas (*dam tshig bzhi*) of Atiyoga—*med pa* (absence of reified boundaries), *phyal ba* (open equality), *lhun grub* (spontaneous perfection), and *gcig pu* (indivisible singularity)—describing rigpa beyond acceptance and rejection.',
    teachingTakeaway:
      '*Med pa, phyal ba, lhun grub, gcig pu* = Longchenpa’s fourfold signature of effortless Dzogchen abiding.',
    distractorAnalysis: {
      1: {
        trapName: 'Four Conditioned Marks',
        whyTempting: 'Standard Buddhist quartet.',
        refutation: 'Those describe conditioned saṃsāra, not the Dzogchen Ground.',
      },
      2: {
        trapName: 'General Mahāyāna Ladder',
        whyTempting: 'Foundational path sequence.',
        refutation: 'Those belong to causal Sūtra stages rather than Gnas lugs mdzod’s four samayas.',
      },
      3: {
        trapName: 'Pramāṇa Quartet',
        whyTempting: 'Epistemological terms.',
        refutation: 'Those are Dignāga–Dharmakīrti epistemology terms.',
      },
    },
  },
  {
    id: 'ts-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Two Truths in Mipham vs. Gelug',
    sourceAnchor: 'Ju Mipham, Dbu ma rgyan ’grel & Nges shes sgron me (Question 4–5)',
    stem: 'In his commentary on Śāntarakṣita’s Madhyamakālaṃkāra and in Beacon of Certainty, how does Ju Mipham critique the Gelug characterization of the Two Truths?',
    options: [
      'He argues that defining conventional and ultimate truths as radically distinct epistemic objects risks turning them into two detached worlds—insisting instead on the ultimate inseparability (zung ’jug) of emptiness and dependent appearance as the real summit of Madhyamaka',
      'He claims there is only Conventional Truth and that Ultimate Truth does not exist at all',
      'He claims Gelug scholars actually reject Dependent Origination altogether',
      'He insists that Śāntarakṣita was secretly a Sarvāstivādin realist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mipham praises Tsongkhapa’s logical rigor on the provisional plane yet warns against freezing Two Truths into "nominal reality here, non-affirming absence there": at the summit of Madhyamaka (Śāntarakṣita + Candrakīrti + Longchenpa), Two Truths coalesce indivisibly.',
    teachingTakeaway:
      'Mipham’s slogan: Two Truths appear distinct to conceptual thought, yet are *one single coalescent taste* in wisdom.',
    distractorAnalysis: {
      1: {
        trapName: 'One-Truth Nihilism',
        whyTempting: 'Critiquing bifurcation sounds like collapsing into one.',
        refutation: 'Mipham upholds Two Truths rigorously, uniting them in *zung ’jug* rather than deleting Ultimate Truth.',
      },
      2: {
        trapName: 'Anti-Gelug Strawman',
        whyTempting: 'Polemics exaggerate opponent flaws.',
        refutation: 'Mipham knew perfectly well that Tsongkhapa’s entire philosophy celebrated Dependent Origination.',
      },
      3: {
        trapName: 'School Mix-Up',
        whyTempting: 'Śāntarakṣita wrote Tattvasaṃgraha surveying Sarvāstivāda.',
        refutation: 'Śāntarakṣita refuted Sarvāstivāda thoroughly in Tattvasaṃgraha.',
      },
    },
  },
  {
    id: 'ts-q141',
    number: 141,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Ngal so skor gsum (Trilogy of Rest)',
    sourceAnchor: 'Longchenpa, Ngal so skor gsum (Sems nyid ngal gso, Ch. 1–13)',
    stem: 'Why does Longchenpa’s famous Trilogy of Rest—especially Finding Comfort and Ease in the Nature of Mind (Sems nyid ngal gso)—spend its opening chapters on spiritual friendship, impermanence, karma, and bodhicitta before presenting Dzogchen?',
    options: [
      'To prove that authentic Dzogchen presupposes ethical renunciation, karmic mindfulness, and Mahāyāna compassion rather than bypassing the graduated path',
      'Because Longchenpa did not learn Dzogchen until after finishing Chapter 10',
      'Because he was required by Gelug censors to hide Dzogchen behind Kadampa chapters',
      'Because he considered bodhicitta an optional hobby for laypeople',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Sems nyid ngal gso*, Longchenpa weaves a complete Lam rim foundation (impermanence, saṃsāra’s suffering, refuge, four immeasurables, bodhicitta) directly into Great Perfection resting—showing Dzogchen crowns rather than discards foundational ethics.',
    teachingTakeaway:
      'Just as Gampopa fused Kadampa and Mahāmudrā, Longchenpa’s *Trilogy of Rest* builds Dzogchen atop a complete Mahāyāna path.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Error',
        whyTempting: 'Authors develop over time.',
        refutation: 'Longchenpa wrote the Trilogy of Rest as a mature Dzogchen master at Gangri Thökar.',
      },
      2: {
        trapName: 'Anachronistic Censorship',
        whyTempting: 'Later political tensions occurred.',
        refutation: 'Longchenpa died in 1364—before Tsongkhapa even founded the Gelug school.',
      },
      3: {
        trapName: 'Antinomian Distortion',
        whyTempting: 'Non-dual texts sound beyond rules.',
        refutation: 'Longchenpa treats bodhicitta as indispensable across every Nyingma vehicle.',
      },
    },
  },
  {
    id: 'ts-q142',
    number: 142,
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Three Kayas & Ground Triad Mapping',
    sourceAnchor: 'Longchenpa, Tshig don mdzod Ch. 1; Chos dbyings mdzod',
    stem: 'How do the three inseparable aspects of Longchenpa’s Ground (gzhi)—Essence (ngo bo), Nature (rang bzhin), and Compassionate Responsiveness (thugs rje)—map onto the Three Bodies of a Buddha (Trikāya)?',
    options: [
      'Empty Essence (ngo bo) corresponds to Dharmakāya; luminous Nature (rang bzhin) to Sambhogakāya; pervasive Responsiveness (thugs rje) to Nirmāṇakāya',
      'Essence corresponds to physical body; Nature to anger; Responsiveness to deep sleep',
      'All three aspects correspond solely to historical Śākyamuni’s physical skeleton',
      'Essence corresponds to Śrāvakayāna; Nature to Pratyekabuddha; Responsiveness to Cārvāka',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa maps the Ground’s emptiness (*ngo bo = ka dag*) to Dharmakāya, its radiant luminous clarity (*rang bzhin = lhun grub*) to Sambhogakāya, and its unobstructed compassionate responsiveness (*thugs rje*) to Nirmāṇakāya—meaning Buddhahood’s Trikāya is latent in the Ground itself.',
    teachingTakeaway:
      'Ngo bo (empty Dharmakāya) + Rang bzhin (radiant Sambhogakāya) + Thugs rje (responsive Nirmāṇakāya) = Ground Trikāya.',
    distractorAnalysis: {
      1: {
        trapName: 'Afflictive/Inert Mismatch',
        whyTempting: 'None.',
        refutation: 'All three aspects of the Ground are primordially pure wisdom dimensions, not anger or dull sleep.',
      },
      2: {
        trapName: 'Crude Physicalism',
        whyTempting: 'Nirmāṇakāya is visible historically.',
        refutation: 'Dharmakāya and Sambhogakāya are non-physical truth and luminous-enjoyment dimensions.',
      },
      3: {
        trapName: 'Vehicle/School Mismatch',
        whyTempting: 'Lists other threes.',
        refutation: 'This triad belongs strictly to Atiyoga Ground ontology and the Trikāya.',
      },
    },
  },
  {
    id: 'ts-q143',
    number: 143,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s Mkhas ’jug (Gateway to Knowledge)',
    sourceAnchor: 'Ju Mipham Gyatso, Mkhas pa’i tshul la ’jug pa’i sgo (Gateway to Knowledge)',
    stem: 'What transformative institutional purpose did Ju Mipham’s encyclopedic Gateway to Knowledge (Mkhas ’jug) and his commentaries on Dharmakīrti, Śāntideva, and Candrakīrti serve in 19th-century Nyingma monasteries?',
    options: [
      'They created a complete, self-sufficient Nyingma monastic shedra curriculum—equipping Nyingma scholars to engage Gelug and Sakya dialectics on equal footing without sacrificing Nyingma Atiyoga heritage',
      'They instructed Nyingma monks to burn their monastic robes and abandon all study of Abhidharma and Pramāṇa',
      'They replaced Nyingma Dzogchen with Gelug yig cha textbooks verbatim',
      'They prohibited Nyingma monasteries from studying Indian Buddhist works',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before Mipham, Nyingma colleges often relied on Gelug or Sakya textbooks for exoteric philosophy; Mipham authored an entire native Nyingma shedra canon (on Abhidharma, Pramāṇa, Maitreya, Madhyamaka, and Guhyagarbha) anchored in Rongzompa and Longchenpa.',
    teachingTakeaway:
      'Mipham gave Nyingma a complete scholarly voice alongside its unmatched contemplative Dzogchen tradition.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Scholastic Strawman',
        whyTempting: 'Nyingma emphasizes yogic realization.',
        refutation: 'Mipham was one of the most prolific scholastic textbook authors in Tibetan history.',
      },
      2: {
        trapName: 'Gelug Capitulation',
        whyTempting: 'Nyingma colleges had previously used outside manuals.',
        refutation: 'Mipham wrote *Mkhas ’jug* specifically so Nyingma would have its *own* distinct analytical voice.',
      },
      3: {
        trapName: 'Nativist Myth',
        whyTempting: 'Nyingma preserves indigenous terma.',
        refutation: 'Mipham commented deeply on Indian masters Dignāga, Dharmakīrti, Asaṅga, Nāgārjuna, Candrakīrti, and Śāntarakṣita.',
      },
    },
  },
  {
    id: 'ts-q144',
    number: 144,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s Four-School Synthesis of Svātantrika & Prāsaṅgika',
    sourceAnchor: 'Ju Mipham, Dbu ma rgyan ’grel (Ornament of Madhyamaka Commentary) & Nges shes sgron me',
    stem: 'Why did Ju Mipham devote a monumental commentary to Śāntarakṣita’s *Madhyamakālaṃkāra*—even though Gelug orthodoxy ranked Śāntarakṣita as an "inferior" Svātantrika below Prāsaṅgika?',
    options: [
      'Mipham argued that Śāntarakṣita’s Yogācāra–Madhyamaka and Candrakīrti’s Prāsaṅgika share the exact same ultimate non-conceptual realization (spros bral), differing mainly in pedagogical method (gradual two-stage ultimate vs. immediate consequence)',
      'Because Mipham believed Candrakīrti was a heretic who never understood Nāgārjuna',
      'Because Mipham mistakenly thought Śāntarakṣita wrote the Guhyasamāja Tantra',
      'Because Śāntarakṣita rejected conventional valid cognition completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike Tsongkhapa’s sharp ontological hierarchy separating Svātantrika (retaining conventional svalakṣaṇa) from Prāsaṅgika, Mipham harmonized Tibet’s founding imperial master Śāntarakṣita with Candrakīrti, showing Śāntarakṣita’s *approximate ultimate* leads into the exact same *actual ultimate* beyond all extremes.',
    teachingTakeaway:
      'Gelug places a sharp ontological wall between Svātantrika and Prāsaṅgika; Mipham treats Śāntarakṣita and Candrakīrti as two trails meeting at the exact same summit.',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Candrakīrti Myth',
        whyTempting: 'Defending Svātantrika looks anti-Prāsaṅgika.',
        refutation: 'Mipham revered Candrakīrti and authored a celebrated commentary on Madhyamakāvatāra too.',
      },
      2: {
        trapName: 'Authorship Confusion',
        whyTempting: 'Both are Nga-dar figures.',
        refutation: 'Mipham knew Guhyasamāja is an Indian Anuttarayoga tantra, not authored by Śāntarakṣita.',
      },
      3: {
        trapName: 'Pramāṇa Inversion',
        whyTempting: 'Tests knowledge of Śāntarakṣita.',
        refutation: 'Śāntarakṣita championed Dharmakīrtian conventional epistemology.',
      },
    },
  },
  {
    id: 'ts-q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Kun gzhi vs. Rigpa in Practice',
    sourceAnchor: 'Longchenpa, Tshig don mdzod; Ngal so skor gsum',
    stem: 'During silent meditation, how does Longchenpa instruct a practitioner to recognize whether they have sunk into the neutral storehouse consciousness (kun gzhi) rather than resting in pristine awareness (rigpa)?',
    options: [
      'Kun gzhi feels blank, dim, dull, or indeterminate (lung ma bstan) without vivid self-luminous wisdom-clarity, whereas rigpa is unmistakably awake, crystal-clear, unobstructed, and non-dual',
      'Kun gzhi produces rainbow visions while rigpa produces total unconscious blackness',
      'Kun gzhi occurs only while speaking loudly, whereas rigpa occurs only while sleeping dreamlessly',
      'There is no experiential difference at all; both are identical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Longchenpa repeatedly warns against "stupor in kun gzhi" (*kun gzhi lung ma bstan*): a pleasant, thought-free fog or neutral stillness lacks the piercing, effortless *luminosity and self-knowing wakefulness* of *rigpa*.',
    teachingTakeaway:
      'Blank peaceful quiet ≠ Rigpa! Rigpa is *self-luminous wakefulness*, never sleepy dimness.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Inversion',
        whyTempting: 'Swaps luminous vision and blank darkness.',
        refutation: 'Black unconsciousness is *ma rig pa* / *kun gzhi* dullness; luminosity belongs to rigpa.',
      },
      2: {
        trapName: 'Dreamless Sleep Error',
        whyTempting: 'Dreamless sleep resembles thought-free stillness.',
        refutation: 'Dreamless sleep is the classic example of *kun gzhi* unawareness, not realized rigpa.',
      },
      3: {
        trapName: 'Equivalence Error',
        whyTempting: 'Both words translate as "ground" or "fundamental consciousness."',
        refutation: 'Longchenpa insists distinguishing *kun gzhi* from *rigpa* is a life-or-death contemplative distinction.',
      },
    },
  },
  {
    id: 'ts-q146',
    number: 146,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Nyingma Four-Reliance Hermeneutics',
    sourceAnchor: 'Longchenpa, Theg mchog mdzod; Ju Mipham, Mkhas ’jug',
    stem: 'In Nyingma hermeneutics (following the Catuḥpratisaraṇa Sūtra), which hierarchy of four reliances justifies prioritizing non-dual wisdom (ye shes) over discursive intellect (rnam shes)?',
    options: [
      'Rely on the Dharma not the person; the meaning (don) not the words; definitive meaning (nges don) not provisional; and direct primordial wisdom (ye shes) not dualistic discursive consciousness (rnam shes)',
      'Rely on the famous person not the Dharma; the literal words not the meaning; provisional stories not definitive; and syllogistic debate not wisdom',
      'Rely exclusively on Tibetan ethnicity over Sanskrit grammar',
      'Rely on material wealth over monastic Vinaya',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Four Reliances (*rton pa bzhi*) serve as Mipham’s and Longchenpa’s canonical charter: while conventional study relies on words and conceptual *rnam shes*, the fourth reliance explicitly instructs practitioners to rely ultimately on non-dual *ye shes* (wisdom) over dualistic consciousness (*rnam shes*).',
    teachingTakeaway:
      'The Fourth Reliance (*ye shes* over *rnam shes*) is Nyingma’s scriptural anchor for transcending conceptual intellect into rigpa.',
    distractorAnalysis: {
      1: {
        trapName: 'Fourfold Inversion',
        whyTempting: 'Inverts every single member of the classical quartet.',
        refutation: 'Reverses all four canonical reliances.',
      },
      2: {
        trapName: 'Ethnic Chauvinism Foil',
        whyTempting: 'None.',
        refutation: 'Buddhist hermeneutics explicitly rejects judging Dharma by person or ethnicity.',
      },
      3: {
        trapName: 'Materialist Foil',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to Buddhist hermeneutical reliances.',
      },
    },
  },
  {
    id: 'ts-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham’s "Lion’s Roar" on Buddha-Nature',
    sourceAnchor: 'Ju Mipham, Bde gshegs snying po’i stong thun seng ge’i nga ro',
    stem: 'How does Ju Mipham’s Lion’s Roar Exposition of Buddha-Nature reconcile Nāgārjuna’s Second-Turning emptiness with Third-Turning Buddha-nature?',
    options: [
      'By showing that Buddha-nature’s ultimate essence is emptiness (ka dag) while its inseparable natural clarity is spontaneous Buddha-qualities (lhun grub)—so Second and Third Turnings describe two complementary aspects of one indivisible reality rather than contradictory ontologies',
      'By declaring that Third-Turning sūtras were intended exclusively for animals and Second-Turning sūtras for humans',
      'By rejecting Buddha-nature completely as an error of Asaṅga',
      'By arguing that Second-Turning emptiness is completely false',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mipham refuses Dolpopa’s demotion of the Second Turning *and* Gelug’s demotion of the Third Turning to merely *neyārtha* encouragement: when emptiness is understood as indivisible from natural luminosity (*zung ’jug*), Second and Third Turnings are equally definitive.',
    teachingTakeaway:
      'Gelug: 2nd definitive, 3rd provisional. Dolpopa: 3rd definitive, 2nd provisional. Mipham: *both* equally definitive as emptiness-clarity unity!',
    distractorAnalysis: {
      1: {
        trapName: 'Audience Absurdity',
        whyTempting: 'None.',
        refutation: 'Turnings address spiritual capacities, never biological species splits.',
      },
      2: {
        trapName: 'Anti-Tathāgatagarbha Error',
        whyTempting: 'Some Rangtongpas treat Uttaratantra as neyārtha.',
        refutation: 'Mipham revered and defended Buddha-nature as definitive.',
      },
      3: {
        trapName: 'Anti-Prajñāpāramitā Error',
        whyTempting: 'Exaggerates Third-Turning defense.',
        refutation: 'Mipham never demoted Second-Turning Prajñāpāramitā.',
      },
    },
  },
  {
    id: 'ts-q148',
    number: 148,
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Guhyagarbha Tantra in Nyingma',
    sourceAnchor: 'Guhyagarbha Tantra (Gsang ba snying po); Rongzompa & Longchenpa Commentaries',
    stem: 'Which tantra stands as the supreme root scripture of Nyingma Mahāyoga—extensively defended and commented upon by Rongzompa, Longchenpa, and Ju Mipham?',
    options: [
      'The Guhyagarbha Tantra (Secret Essence / Gsang ba snying po)',
      'The Abhidharmakośa of Vasubandhu',
      'The Pramāṇasamuccaya of Dignāga',
      'The Sdom gsum rab dbye of Sakya Paṇḍita',
    ],
    correctIndex: 0,
    correctExplanation:
      'The *Guhyagarbha Tantra* (*Māyājāla* / Web of Magical Illusion) is the foundational scripture of Nyingma Mahāyoga, grounding the peaceful-and-wrathful maṇḍala and pure perception (*snang ba lhar bsgrub*).',
    teachingTakeaway:
      'Guhyagarbha Tantra = Nyingma Mahāyoga’s cornerstone scripture, uniting Rongzompa, Longchenpa, and Mipham.',
    distractorAnalysis: {
      1: {
        trapName: 'Abhidharma Swap',
        whyTempting: 'Universal monastic textbook.',
        refutation: 'Abhidharmakośa is a Śrāvakayāna Abhidharma treatise, not a Mahāyoga tantra.',
      },
      2: {
        trapName: 'Pramāṇa Swap',
        whyTempting: 'Core epistemological work.',
        refutation: 'Pramāṇasamuccaya is Dignāga’s logic compendium, not a tantra.',
      },
      3: {
        trapName: 'Sakya Polemic Swap',
        whyTempting: 'Sakya Paṇḍita actually doubted Guhyagarbha’s provenance!',
        refutation: 'Sdom gsum rab dbye is Sakya Paṇḍita’s Sarma polemic, not a Nyingma tantra.',
      },
    },
  },
  {
    id: 'ts-q149',
    number: 149,
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Mipham on "Neither Affirming Nor Non-Affirming"',
    sourceAnchor: 'Ju Mipham, Nges shes sgron me Question 1',
    stem: 'In Question 1 of Beacon of Certainty, what exact answer does Ju Mipham give to whether the ultimate Madhyamaka view is a *non-affirming negation* (med dgag) or an *affirming negation* (ma yin dgag)?',
    options: [
      'During analytical reasoning it is a non-affirming negation (med dgag) clearing reified existence; yet at the culminating non-conceptual level it transcends both categories into the indivisible coalescence of emptiness and appearance (zung ’jug)',
      'It is strictly an affirming negation pointing to an eternal physical golden body inside the heart',
      'It is strictly a non-affirming negation even in the final non-conceptual wisdom of Buddhas, leaving pure nothingness',
      'It is neither negation nor realization, consisting solely in repeating Sanskrit vowels',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mipham brilliantly avoids taking a one-sided partisan bait: analytical deconstruction *must* use *med dgag* first, or eternalism survives; yet final realization *transcends* *med dgag* into non-dual coalescent wisdom where emptiness and appearance shine inseparably.',
    teachingTakeaway:
      'Mipham’s synthesis: *med dgag* is the razor that clears the way; *zung ’jug* is the clear open sky realized.',
    distractorAnalysis: {
      1: {
        trapName: 'Crude Shentong/Ātman Foil',
        whyTempting: 'Defending luminosity looks like affirming negation.',
        refutation: 'Mipham explicitly rejects turning Buddha-nature into a physical or substantial *ma yin dgag* entity.',
      },
      2: {
        trapName: 'Hardline Gelug/Nihilist Polemic',
        whyTempting: 'Close to Gelug wording.',
        refutation: 'Mipham critiques stopping at conceptual *med dgag* as failing to reach *rnam grangs ma yin pa’i don dam*.',
      },
      3: {
        trapName: 'Mantra Reductionism',
        whyTempting: 'Seed syllables like A and HŪṂ are used in tantra.',
        refutation: 'Beacon of Certainty is an analytical philosophical poem on Two Truths and Madhyamaka.',
      },
    },
  },
  {
    id: 'ts-q150',
    number: 150,
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    topic: 'Four Visions of Tögal',
    sourceAnchor: 'Longchenpa, Tshig don mdzod & Bla ma yang tig',
    stem: 'In Dzogchen’s Direct Crossing (Tögal / thod rgal), how does Longchenpa explain the metaphysical status of the "Four Visions" (manifestation of dharmatā, increasing experience, reaching full measure of awareness, and exhaustion into dharmatā)?',
    options: [
      'They are the spontaneous, unobstructed radiance (gdangs / lhun grub) of one’s own primordial rigpa—empty like rainbows rather than external material deities—culminating in the dissolution of karmic physical elements (Rainbow Body)',
      'They are hallucinations caused by oxygen deprivation and rejected by Longchenpa as demonic illusions',
      'They are external physical planets located beyond Saturn discovered by Kālacakra telescopes',
      'They are allegorical metaphors for memorizing the four chapters of Tshad ma rigs gter',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Tshig don mdzod, Longchenpa stresses that Tögal visions arise from the *lhun grub* luminosity of the Ground through the lamp-channels (*sgron ma bzhi*), yet remain *ka dag*—empty self-radiance (*rang snang*) culminating in *chos nyid zad pa* (exhaustion of phenomena into basic space).',
    teachingTakeaway:
      'Tögal visions are *neither* hallucinated delusions *nor* solid external deities—they are *lhun grub* self-radiance of empty *ka dag* rigpa.',
    distractorAnalysis: {
      1: {
        trapName: 'Reductionist Dismissal',
        whyTempting: 'Modern skepticism reduces visions to hypoxia.',
        refutation: 'Longchenpa treats authentic Tögal visions as the pinnacle of Menngagde realization.',
      },
      2: {
        trapName: 'Astronomical Literalism',
        whyTempting: 'Tibet studied outer cosmos in Abhidharma/Kālacakra.',
        refutation: 'The Four Visions unfold within yogic perception of rigpa’s luminosity, not outer astronomy.',
      },
      3: {
        trapName: 'Scholastic Allegory Error',
        whyTempting: 'Both have fourfold divisions.',
        refutation: 'Tögal is contemplative visionary praxis, unrelated to Sakya Paṇḍita’s logic manual.',
      },
    },
  },
];
