import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Kamalaśīla, Bhāvanākrama (Stages of Meditation, I–III)',
  'Chekawa Yeshe Dorje, Blo sbyong don bdun ma (Seven-Point Mind Training)',
  'Phya pa Chos kyi seng ge, Tshad ma’i bsdus pa yid kyi mun sel (Collected Topics of Valid Cognition)',
  'Tsongkhapa Lobzang Drakpa, Rtsa she ṭīk chen (Ocean of Reasoning: Great Commentary on the Mūlamadhyamakakārikā)',
  'Tsongkhapa Lobzang Drakpa, Dbu ma dgongs pa rab gsal (Illumination of the Thought: Commentary on Candrakīrti’s Madhyamakāvatāra)',
  'Taktsang Lotsawa Sherab Rinchen, Grub mtha’ kun shes (Knowing All Tenets) & Autocommentary',
  'Tāranātha, Gzhan stong snying po (The Essence of Other-Emptiness)',
  '3rd Karmapa Rangjung Dorje, Zab mo nang don (Profound Inner Meaning) & De bzhin gshegs pa’i snying po bstan pa',
  '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta (Chariot of the Dakpo Kagyu Siddhas)',
  'Longchen Rabjam, Ngal so skor gsum (Trilogy of Rest: Sems nyid ngal gso, Bsam gtan ngal gso, Sgyu ma ngal gso)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'nga-dar-phyi-dar',
    name: 'Nga-dar vs. Phyi-dar Disseminations',
    summary:
      'Traces Tibet’s two waves of Buddhist transmission: the imperial Early Dissemination (snga dar, 7th–9th c.) forged by Śāntarakṣita, Padmasambhava, and Trisong Detsen through the Samye ordination and Kamalaśīla’s gradualist victory, followed after Langdarma’s fragmentation by the Later Dissemination (phyi dar, 10th–11th c.) led by Yeshe Ö, Rinchen Zangpo, and Atiśa’s Bodhipathapradīpa, which birthed the Kadampa lam rim and lojong traditions.',
    coreTension:
      'Harmonizing monastic Vinaya, Yogācāra–Svātantrika philosophy, and gradual pāramitā ethics with esoteric tantric antinomianism and sudden-awakening claims.',
    whyOftenOverlooked:
      'Survey courses treat Tibetan Buddhism as a timeless monolith, missing how Atiśa’s three-tier soteriology and Kadampa lojong supplied the structural backbone later disputed by Sakya, Gelug, and Kagyu.',
  },
  {
    id: 'sakya-pandita-realism',
    name: 'Sakya Paṇḍita’s Anti-Realism & Sdom gsum rab dbye',
    summary:
      'Examines Sakya Paṇḍita Kunga Gyaltsen’s (1182–1251) twin revolutions: dismantling Phya pa Chos kyi seng ge’s Sangphu scholastic realism over abstract universals (spyi) in the Tshad ma rigs gter by recovering Dharmakīrtian nominalism, and policing soteriological boundaries in Sdom gsum rab dbye against "white panacea" (dkar po chig thub) and non-Indian tantric innovations.',
    coreTension:
      'How to preserve rigorous Dharmakīrtian logic as an indispensable propaedeutic without reifying logical universals (spyi) or bypassing graduated vows and tantric consecration.',
    whyOftenOverlooked:
      'Western reception of Sakya Paṇḍita focuses on his Mongol diplomacy or aphorisms, neglecting his formidable nominalist ontology in Tshad ma rigs gter and his polemical rigor in Thub pa’i dgongs gsal.',
  },
  {
    id: 'tsongkhapa-gelug-prasangika',
    name: 'Tsongkhapa’s Gelug Prāsaṅgika–Madhyamaka',
    summary:
      'Analyzes Je Tsongkhapa’s (1357–1419) hyper-analytical reconstruction of Candrakīrti’s Prāsaṅgika in Lam rim chen mo, Legs bshad snying po, and Ocean of Reasoning: isolating the exact "object of negation" (dgag bya = bden grub) between over-negation (nihilism) and under-negation (eternalism), defending conventional epistemic instruments (tha snyad tshad ma), and articulating the Eight Uncommon Tenets.',
    coreTension:
      'Establishing how complete emptiness of intrinsic existence (rang bzhin gyis stong pa) not only permits but positively requires dependable conventional agency, logic, and karmic causality.',
    whyOftenOverlooked:
      'Readers flatten Tsongkhapa into generic Madhyamaka or dismiss his distinctions as pedantry, missing why his surgical narrowing of dgag bya and rejection of svasaṃvedana define centuries of Tibetan debate.',
  },
  {
    id: 'gorampa-sakya-critique',
    name: 'Gorampa & Sakya Critique of Tsongkhapa',
    summary:
      'Explores the devastating 15th-century Sakya counter-offensive led by Gorampa Sönam Senge (Lta ba’i shan ’byed), Taktsang Lotsawa (Grub mtha’ kun shes), and Shākya Chokden, accusing Tsongkhapa of oscillating simultaneously toward nihilism (reducing ultimate truth to a conceptual non-affirming negation med dgag) and eternalism (preserving conventional phenomena as "existing" rather than transcending all four extremes spros bral).',
    coreTension:
      'Whether Madhyamaka ultimate reality is a logically determinate non-affirming negation (med dgag) cognized by conceptual reason or an inconceivable freedom from all four extremes (spros bral) realized only when conceptuality collapses.',
    whyOftenOverlooked:
      'Modern introductions rely heavily on Gelug doxography, leaving Gorampa’s and Taktsang’s sharp diagnoses of Tsongkhapa’s "crypto-Svātantrika" and med dgag paradoxes unread.',
  },
  {
    id: 'dolpopa-jonang-shentong',
    name: 'Dolpopa & Jonang Shentong',
    summary:
      'Studies Dolpopa Sherab Gyaltsen’s (1292–1361) Ri chos nges don rgya mtsho and Tāranātha’s Jonang systematization: dividing emptiness into self-emptiness (rang stong) for conditioned deceptive phenomena and other-emptiness (gzhan stong) for the unconditioned, luminous Dharmadhātu-Tathāgatagarbha, while elevating the Third Turning and re-reading Trisvabhāva.',
    coreTension:
      'Whether affirming a permanent, non-conceptual ultimate reality empty only of adventitious defilements preserves the pinnacle of Mahāyāna sūtra-tantra or violates Nāgārjunian śūnyatā by smuggling in an Ātman-like substance.',
    whyOftenOverlooked:
      'Following the 17th-century Gelug suppression of Jonang monasteries, Dolpopa’s Mountain Doctrine was caricatured as crypto-Vedānta rather than engaged as a systematic Third-Turning hermeneutic.',
  },
  {
    id: 'kagyu-mahamudra-synthesis',
    name: 'Kagyu Mahāmudrā & Tibetan Synthesis',
    summary:
      'Charts the Kagyu lineage from Gampopa’s fusion of Kadampa gradualism with Sahaja Mahāmudrā through the 3rd Karmapa Rangjung Dorje’s Buddha-nature synthesis and the 8th Karmapa Mikyö Dorje’s vigorous defense of Shentong and essence Mahāmudrā against Gelug critiques, alongside Drukpa Padma Karpo and Jamgön Kongtrul’s Rimé ecumenical synthesis.',
    coreTension:
      'Defending direct experiential recognition of ordinary co-emergent mind (lhan cig skyes pa’i ye shes / tha mal gyi shes pa) as authentically Madhyamaka rather than Chinese quietism or non-analytic suspension.',
    whyOftenOverlooked:
      'Mahāmudrā is often treated solely as meditation instruction rather than a rigorous philosophical position with explicit karmic, Yogācāra–Madhyamaka, and Dharmakīrtian defenses.',
  },
  {
    id: 'nyingma-dzogchen-mipham',
    name: 'Nyingma Dzogchen & Ju Mipham',
    summary:
      'Examines Nyingma’s nine-vehicle taxonomy culminating in Atiyoga (Dzogchen), Longchen Rabjam’s (1308–1364) Seven Treasuries and Trilogy of Rest contrasting ordinary conceptual mind (sems) with pristine awareness (rigpa) across primordial purity (ka dag) and spontaneous presence (lhun grub), and Ju Mipham Gyatso’s (1846–1912) Nges shes sgron me unifying Two Truths and defending Dzogchen against Gelug dialectics.',
    coreTension:
      'How an uncontrived, primordially pure Ground (gzhi) spontaneously displays saṃsāra and nirvāṇa without lapsing into eternalist cosmogony or eroding Prāsaṅgika emptiness.',
    whyOftenOverlooked:
      'Longchenpa and Mipham are frequently separated into "mystic poet" and "modern polemicist," obscuring how Mipham’s Nges shes sgron me builds a unified philosophical bridge between Nāgārjuna, Candrakīrti, Tathāgatagarbha, and Dzogchen.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Snga dar / Phyi dar',
    transliteration: 'སྔ་དར་ / ཕྱི་དར་ (snga dar / phyi dar)',
    tradition: 'Tibetan Historical Historiography',
    meaning:
      'The Early Dissemination (7th–9th c. under Yarlung emperors Songtsen Gampo and Trisong Detsen) and Later Dissemination (late 10th–11th c. initiated in western and central Tibet) of Buddhism into Tibet.',
    source: 'Blue Annals (Deb ther sngon po); Bu ston Chos ’byung',
    contrastTerm: 'Bstan pa’i me ro (embers of the doctrine during fragmentation)',
    teachingCue:
      'Explain why "Old Translation" (Nyingma) vs. "New Translation" (Sarma: Kadampa, Sakya, Kagyu, Gelug) tracks the Nga-dar / Phyi-dar divide.',
  },
  {
    term: 'Blo sbyong',
    transliteration: 'བློ་སྦྱོང་ (blo sbyong)',
    tradition: 'Kadampa & Pan-Tibetan Ethics',
    meaning:
      '"Mind training": systematic contemplative transformation of self-cherishing (bdag gces ’dzin) into cherishing others through slogans, exchange of self and other (bdag gzhan mnyam brje), and taking-and-giving (gtong len).',
    source: 'Chekawa Yeshe Dorje, Blo sbyong don bdun ma; Langri Tangpa, Blo sbyong tshig brgyad ma',
    contrastTerm: 'Bdag gces ’dzin (self-cherishing attitude)',
    teachingCue:
      'Show that lojong operates as an affective application of Śāntideva’s Bodhicaryāvatāra Ch. 8 paired with emptiness contemplation.',
  },
  {
    term: 'Sdom gsum',
    transliteration: 'སྡོམ་གསུམ་ (sdom gsum / trisaṃvara)',
    tradition: 'Sakya & Tibetan Monastic Scholasticism',
    meaning:
      'The Three Vows: Prātimokṣa (individual liberation), Bodhisattva (altruistic ethical restraint and cultivation), and Vidyādhara / Secret Mantra (tantric samaya), integrated without contradiction in a single practitioner.',
    source: 'Sakya Paṇḍita, Sdom gsum rab dbye (Differentiation of the Three Vows)',
    contrastTerm: 'Sdom pa ’gal ba (treating higher vows as abolishing Vinaya)',
    teachingCue:
      'Sakya Paṇḍita uses the Three Vows framework to rule out antinomian shortcuts that skip ethical or monastic foundations.',
  },
  {
    term: 'Dkar po chig thub',
    transliteration: 'དཀར་པོ་ཆིག་ཐུབ་ (dkar po chig thub)',
    tradition: 'Sakya Polemics vs. Early Kagyu',
    meaning:
      'Literally "the white panacea" (single sufficient remedy): a controversial doctrine criticized by Sakya Paṇḍita as claiming that a single non-conceptual realization of mind’s nature suffices for Buddhahood without virtue, study, or tantric initiation.',
    source: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2–3; Lama Zhang / Gampopa lineage debates',
    contrastTerm: 'Thabs shes zung ’jug (union of method and wisdom)',
    teachingCue:
      'Highlight how Sakya Paṇḍita equated dkar po chig thub with Heshang Moheyan’s simultaneous quietism rejected at Samye.',
  },
  {
    term: 'Spros bral',
    transliteration: 'སྤྲོས་བྲལ་ (spros bral / niṣprapañca)',
    tradition: 'Sakya & Classical Madhyamaka',
    meaning:
      'Freedom from conceptual proliferation or the Four Extremes (existence, non-existence, both, neither); for Gorampa, this direct non-conceptual transcendence—not a mere negation—is the genuine ultimate truth.',
    source: 'Gorampa, Lta ba’i shan ’byed; Nāgārjuna, Mūlamadhyamakakārikā 18.5, 25.24',
    contrastTerm: 'Med dgag tsam (mere non-affirming negation as conceptually grasped)',
    teachingCue:
      'Contrast Gorampa’s spros bral (beyond the tetralemma) with Tsongkhapa’s insistence that ultimate truth is strictly a med dgag.',
  },
  {
    term: 'Med dgag / Ma yin dgag',
    transliteration: 'མེད་དགག་ / མ་ཡིན་དགག་ (prasajyapratiṣedha / paryudāsapratiṣedha)',
    tradition: 'Gelug Epistemology & Madhyamaka',
    meaning:
      'Non-affirming negation (med dgag), which negates a target without implying a positive replacement (e.g., "a Brahmin does not drink beer"), versus affirming negation (ma yin dgag), which implies an alternative positive phenomenon.',
    source: 'Tsongkhapa, Legs bshad snying po; Candrakīrti, Prasannapadā Ch. 1',
    contrastTerm: 'Sgrub pa (affirmation) / Ma yin dgag (affirming negation)',
    teachingCue:
      'Essential distinction: Tsongkhapa insists emptiness is strictly med dgag, while Dolpopa’s Shentong functions like ma yin dgag by leaving luminous Buddha-nature remaining.',
  },
  {
    term: 'Khyab ches / Khyab chungs',
    transliteration: 'ཁྱབ་ཆེས་ / ཁྱབ་ཆུངས་ (over-pervasion / under-pervasion)',
    tradition: 'Gelug Dialectics (Dgag bya Analysis)',
    meaning:
      'The twin perils in identifying the Madhyamaka object of negation (dgag bya): over-negation (khyab ches) destroys conventional existence and falls into nihilism, while under-negation (khyab chungs) leaves subtle inherent existence intact and falls into eternalism.',
    source: 'Tsongkhapa, Lam rim chen mo (Lhag mthong section)',
    contrastTerm: 'Dgag bya ngos ’dzin (exact identification of the object of negation)',
    teachingCue:
      'Use the metaphor of target shooting: aiming too wide destroys the valid world; aiming too narrow leaves the subtle target standing.',
  },
  {
    term: 'Tha snyad tshad ma',
    transliteration: 'ཐ་སྙད་ཚད་མ་ (vyavahārapramāṇa)',
    tradition: 'Gelug Prāsaṅgika',
    meaning:
      'Conventional valid cognition: everyday perceptual and inferential instruments that remain dependable within nominal, unanalyzed convention (ma brtags nyams dga’) without possessing intrinsic essence.',
    source: 'Tsongkhapa, Lam rim chen mo; Rtsa she ṭīk chen Ch. 1',
    contrastTerm: 'Don dam dpyod byed kyi rigs shes (ultimate analytical reasoning)',
    teachingCue:
      'Explains how Tsongkhapa reconciles Dharmakīrtian pramāṇa with Candrakīrti’s critique of Svātantrika intrinsic cognition.',
  },
  {
    term: 'Rang rig',
    transliteration: 'རང་རིག་ (svasaṃvedana / svasaṃvitti)',
    tradition: 'Pramāṇa & Gelug vs. Non-Gelug Debates',
    meaning:
      'Reflexive self-awareness: the thesis (held by Dignāga, Dharmakīrti, Śāntarakṣita, and defended conventionally by many Sakya/Nyingma/Kagyu thinkers) that every cognition simultaneously illuminates itself without needing a second-order act.',
    source: 'Candrakīrti, Madhyamakāvatāra 6.72–76; Tsongkhapa, Dbu ma dgongs pa rab gsal',
    contrastTerm: 'Gzhung lugs kyi gzhan rig (cognition knowing an object without intrinsic self-reflexivity)',
    teachingCue:
      'One of Tsongkhapa’s Eight Uncommon Tenets: rejecting rang rig even conventionally, against which Mipham and Gorampa mount sharp defenses.',
  },
  {
    term: 'Bden grub',
    transliteration: 'བདེན་གྲུབ་ (satyasiddha)',
    tradition: 'Tibetan Madhyamaka',
    meaning:
      '"True establishment" or ultimate inherent existence from its own side (rang ngos nas grub pa), independent of conceptual imputation; Tsongkhapa’s exact synonym for the Madhyamaka object of negation.',
    source: 'Tsongkhapa, Legs bshad snying po; Lam rim chen mo',
    contrastTerm: 'Btags yod / Rten ’byung (merely imputed / dependently arisen)',
    teachingCue:
      'For Tsongkhapa, negating bden grub leaves conventional existence completely unscathed; for Gorampa, this qualification creates a phantom target.',
  },
  {
    term: 'Chad lta / Rtag lta',
    transliteration: 'ཆད་ལྟ་ / རྟག་ལྟ་ (ucchedadṛṣṭi / śāśvatadṛṣṭi)',
    tradition: 'Tibetan Doxographical Polemics',
    meaning:
      'The extreme views of nihilism/annihilationism (chad lta) and eternalism/essentialism (rtag lta), deployed reciprocally by Gelugpas and Sakyapas to critique one another’s interpretations of the Two Truths.',
    source: 'Gorampa, Lta ba’i shan ’byed; Tsongkhapa, Lam rim chen mo',
    contrastTerm: 'Dbu ma’i lam (the Middle Way free of extremes)',
    teachingCue:
      'Gorampa famously accuses Tsongkhapa of *both* extremes simultaneously: nihilism on the ultimate (med dgag) and eternalism on the conventional (preserving existence).',
  },
  {
    term: 'Snang stong zung ’jug',
    transliteration: 'སྣང་སྟོང་ཟུང་འཇུག་ (appearance–emptiness union)',
    tradition: 'Sakya, Kagyu & Nyingma Madhyamaka',
    meaning:
      'The indivisible coalescence of vivid phenomenal appearance (snang ba) and emptiness (stong pa nyid), emphasized in Sakya Lam ’bras and non-Gelug Madhyamaka as non-dual rather than sequentially compartmentalized.',
    source: 'Gorampa, Nges don rab gsal; Sakya Lam ’bras literature',
    contrastTerm: 'Snang stong so sor phye ba (dualistic separation of appearance and emptiness)',
    teachingCue:
      'Show how Sakya thinkers use snang stong zung ’jug to bridge sūtra Madhyamaka with tantric co-emergence.',
  },
  {
    term: 'Rang stong / Gzhan stong',
    transliteration: 'རང་སྟོང་ / གཞན་སྟོང་ (svabhāvaśūnyatā / paraśūnyatā)',
    tradition: 'Jonang, Kagyu & Tibetan Hermeneutics',
    meaning:
      'Self-emptiness (every phenomenon is empty of its own intrinsic nature) versus Other-emptiness (the ultimate luminous Dharmadhātu is not empty of its own Buddha-qualities, but empty *of* adventitious relative defilements).',
    source: 'Dolpopa, Ri chos nges don rgya mtsho; Tāranātha, Gzhan stong snying po',
    contrastTerm: 'Don dam bden pa rang stong (Madhyamaka view that even ultimate truth is empty of self-nature)',
    teachingCue:
      'Always clarify: Dolpopa does NOT deny rang stong for relative phenomena; he restricts rang stong to saṃsāra and reserves gzhan stong for the ultimate.',
  },
  {
    term: 'Lhan cig skyes pa’i ye shes',
    transliteration: 'ལྷན་ཅིག་སྐྱེས་པའི་ཡེ་ཤེས་ (sahajajñāna)',
    tradition: 'Kagyu Mahāmudrā',
    meaning:
      'Co-emergent primordial wisdom: awareness as simultaneously non-dual with all thoughts and appearances (snang sems dbyer med), championed by Gampopa as the heart of Sūtra-cum-Tantra Mahāmudrā.',
    source: 'Gampopa, Dwags po’i thar rgyan & Mahāmudrā oral instructions; Mikyö Dorje',
    contrastTerm: 'Gnyis ’dzin gyi rnam rtog (dualistic subject-object conceptualization)',
    teachingCue:
      'Use Gampopa’s wave-and-water image: discursive thoughts (waves) are co-emergent with awareness (water), not obstacles to be annihilated.',
  },
  {
    term: 'Tha mal gyi shes pa',
    transliteration: 'ཐ་མལ་གྱི་ཤེས་པ་ (ordinary awareness)',
    tradition: 'Kagyu Mahāmudrā (Mikyö Dorje & Padma Karpo)',
    meaning:
      '"Ordinary mind": uncontrived, present-moment awareness free from meditative fabrication (bcos med), which in Mahāmudrā recognition is revealed to be Dharmakāya itself rather than an impure cognitive faculty.',
    source: '8th Karmapa Mikyö Dorje; Padma Karpo, Phyag rgya chen po’i man ngag',
    contrastTerm: 'Bcos ma’i sgom (contrived conceptual meditation)',
    teachingCue:
      'Note the deliberate paradox: "ordinary" (tha mal) means unfabricated, not deluded habitual reactivity.',
  },
  {
    term: 'Ris med',
    transliteration: 'རིས་མེད་ (ris med / non-sectarian)',
    tradition: '19th-Century Eastern Tibetan Ecumenism',
    meaning:
      'The non-sectarian renaissance led by Jamyang Khyentse Wangpo, Jamgön Kongtrul Lodrö Tayé, and Ju Mipham, preserving diverse lineages (Sakya, Kagyu, Nyingma, Jonang, Gelug) as distinct, internally coherent vehicles.',
    source: 'Jamgön Kongtrul, Shes bya kun khyab (Treasury of Knowledge)',
    contrastTerm: 'Grub mtha’i phyogs ris (sectarian exclusivity or syncretic erasure)',
    teachingCue:
      'Clarify a common myth: Rimé does NOT mash all schools into one soup; it preserves each lineage’s distinct philosophical integrity without partisan suppression.',
  },
  {
    term: 'Theg pa dgu',
    transliteration: 'ཐེག་པ་དགུ་ (nine vehicles / navayāna)',
    tradition: 'Nyingma Doxography',
    meaning:
      'The Nyingma classification of Buddhist paths into three causal Sūtra vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva), three Outer Tantras (Kriyā, Ubhaya, Yoga), and three Inner Tantras (Mahāyoga, Anuyoga, Atiyoga/Dzogchen).',
    source: 'Longchenpa, Theg mchog mdzod; Rongzompa, Theg pa chen po’i tshul la ’jug pa',
    contrastTerm: 'Gsar ma rgyud sde bzhi (Sarma four-class tantra taxonomy)',
    teachingCue:
      'Show how the nine-vehicle framework allows Nyingma to situate Madhyamaka as foundational while reserving Atiyoga for direct uncontrived rigpa.',
  },
  {
    term: 'Ka dag',
    transliteration: 'ཀ་དག་ (ka dag / primordial purity)',
    tradition: 'Nyingma Dzogchen (Menngagde)',
    meaning:
      'Primordial purity ("pure from alpha/ka"): the aspect of the Ground (gzhi) that has never been stained by intrinsic existence or conceptual elaboration, corresponding to emptiness and the practice of Trekchö (khregs chod).',
    source: 'Longchenpa, Tshig don mdzod & Gnas lugs mdzod',
    contrastTerm: 'Lhun grub (spontaneous presence)',
    teachingCue:
      'Pair ka dag (emptiness / Trekchö) with lhun grub (clarity-luminosity / Tögal) so students see how Dzogchen mirrors emptiness-appearance unity.',
  },
  {
    term: 'Lhun grub',
    transliteration: 'ལྷུན་གྲུབ་ (lhun grub / anābhoga)',
    tradition: 'Nyingma Dzogchen',
    meaning:
      'Spontaneous presence or effortless self-perfection: the dynamic, luminous display of Buddha-qualities, visionary appearances, and compassionate responsiveness inherently present within the Ground without manufactured effort.',
    source: 'Longchenpa, Chos dbyings mdzod & Tshig don mdzod',
    contrastTerm: 'Rtsol sgrub (effortful karmic or yogic fabrication)',
    teachingCue:
      'Highlight why ka dag without lhun grub risks static emptiness, while lhun grub without ka dag risks substantialist cosmogony.',
  },
  {
    term: 'Nges shes',
    transliteration: 'ངེས་ཤེས་ (niścayajñāna / certainty)',
    tradition: 'Ju Mipham & Nyingma Epistemology',
    meaning:
      'Deep, unshakeable experiential certainty—neither mere intellectual syllogism nor blind anti-intellectual faith—that reconciles inferential Madhyamaka analysis with direct contemplative recognition of Dzogchen.',
    source: 'Ju Mipham Gyatso, Nges shes sgron me (Beacon of Certainty)',
    contrastTerm: 'The tshom (skeptical vacillation) or rmongs dad (blind faith)',
    teachingCue:
      'In Mipham’s Beacon of Certainty, nges shes bridges Gelug analytical rigor and Nyingma direct realization.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: nga-dar-phyi-dar
  {
    id: 'bsam-yas-debate-aftermath',
    name: 'Samye Debate & Kamalaśīla’s Bhāvanākrama Legacy',
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    definition:
      'The late 8th-century doctrinal adjudication under Emperor Trisong Detsen pitting the Chinese Chan master Heshang Moheyan’s sudden non-conceptual quietism (ston mun) against Indian master Kamalaśīla’s gradual integration of analytical insight (vipaśyanā) and bodhisattva ethics (tsen min).',
    intuitiveAnalogy:
      'Like a surgical team debating whether turning off the hospital monitors cures the patient or merely blinds the doctor; Kamalaśīla insists analytical discernment must dismantle the root of delusion rather than merely muting thoughts.',
    mechanism:
      'In the three Bhāvanākramas, Kamalaśīla argues that blank suspension of all mental activity (amanasikāra) induces only temporary dormancy of conceptual grasping, whereas prajñā informed by analytical discernment (pratyavekṣaṇā) eradicates the innate belief in intrinsic selfhood while sustaining compassionate upāya.',
    nuanceAndEdgeCases:
      'Modern Dunhuang manuscript studies show the historical Samye exchange was more protracted and politically complex than later Tibetan chronicles depict, and later Nyingma and Kagyu apologists insisted Dzogchen/Mahāmudrā transcend Moheyan’s mere blank-mind quietism.',
    argueAndTeachPlaybook:
      'Use Kamalaśīla’s victory to explain why Tibetan scholasticism treats study, debate, and ethical accumulation as non-optional allies of non-conceptual realization—and why "being like Moheyan" remained the premier Tibetan polemical slur.',
    linkedConceptIds: ['nga-dar-imperial-synthesis', 'dkar-po-chig-thub-critique'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chan-and-zen-philosophy'],
    primarySource: 'Kamalaśīla, Bhāvanākrama I–III; Ba bzhed (Testament of Ba)',
    recallAnchor: 'Samye verdict = analytical vipaśyanā + gradual bodhisattva conduct defeats mere mental blanking.',
  },
  {
    id: 'phyi-dar-lo-tsawa-revival',
    name: 'Phyi-dar & the Western Tibetan Lotsāwa Revival',
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    definition:
      'The 10th–11th century Later Dissemination spearheaded by Kingdom of Guge rulers Yeshe Ö and Jangchub Ö and master translator Rinchen Zangpo (958–1055), re-establishing pure Vinaya lineages and translating late Indian Yoginī-tantras and Pramāṇa treatises.',
    intuitiveAnalogy:
      'Like rebuilding an observatory with calibrated instruments after an earthquake, checking every indigenous practice against freshly imported Indian blueprints.',
    mechanism:
      'Alarmed by unregulated tantric literalism ("sex and violence" without monastic discipline or valid initiation) during the post-imperial Fragmentation (sil bu’i dus), Guge sponsored rigorous Sanskrit-to-Tibetan translation bureaus at Tholing and invited Atiśa to establish canonical standards.',
    nuanceAndEdgeCases:
      'This created the enduring textual divide between Old Translations (rnying ma, pre-Rinchen Zangpo) and New Translations (gsar ma), though figures like Rongzom Chökyi Zangpo demonstrated equal Sanskritic mastery inside the Nyingma fold.',
    argueAndTeachPlaybook:
      'Explain the Sarma/Nyingma split not merely as doctrinal disagreement over Dzogchen, but as a historical-philological boundary over authenticated Sanskrit transmission and Vinaya-tantra discipline.',
    linkedConceptIds: ['nga-dar-imperial-synthesis', 'sdom-gsum-three-vows'],
    linkedSuiteIds: ['vajrayana-tantra', 'councils-and-canonization'],
    primarySource: 'Blue Annals (Deb ther sngon po); Yeshe Ö’s Royal Ordinance (Bka’ shog)',
    recallAnchor: 'Phyi-dar = Guge kings + Rinchen Zangpo + Atiśa authenticating Vinaya, Pramāṇa, and New Tantras.',
  },
  {
    id: 'kadampa-lojong-mind-training',
    name: 'Kadampa Lojong & Thought Transformation',
    tier: 'Basic',
    subfield: 'nga-dar-phyi-dar',
    definition:
      'The Kadampa contemplative curriculum systematized by Langri Tangpa (Eight Verses) and Chekawa Yeshe Dorje (Seven-Point Mind Training), turning adversity, ego-defensiveness, and enemies into fuel for bodhicitta and emptiness.',
    intuitiveAnalogy:
      'Like a martial art that redirects an attacker’s momentum rather than blocking it head-on, using emotional turbulence as the exact occasion to dismantle self-cherishing.',
    mechanism:
      'Lojong pairs ultimate bodhicitta (contemplating all dharmas as dreamlike and empty of intrinsic locus) with relative bodhicitta (reversing self-cherishing through gratitude toward enemies and transforming misfortune onto the path, rkyen ngan lam khyer).',
    nuanceAndEdgeCases:
      'Chekawa notably brought lojong out of secret oral transmission into public instruction after witnessing lepers transform suffering; importantly, Kadampa manuals insist that relative mind-training without ultimate emptiness breeds sentimental burnout.',
    argueAndTeachPlaybook:
      'Show how Kadampa lojong bridges Śāntideva’s Indian ethical poetry with practical Tibetan monastic psychology, becoming the shared moral software adopted by Sakya, Kagyu, and Gelug alike.',
    linkedConceptIds: ['bodhipathapradipa-three-scopes', 'tonglen-bodhicitta-exchange'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'early-buddhist-praxis'],
    primarySource: 'Chekawa Yeshe Dorje, Blo sbyong don bdun ma; Langri Tangpa, Blo sbyong tshig brgyad ma',
    recallAnchor: 'Lojong = ultimate dreamlike emptiness + relative reversal of self-cherishing.',
  },
  {
    id: 'tonglen-bodhicitta-exchange',
    name: 'Tonglen & Equalizing–Exchanging Self and Other',
    tier: 'Intermediate',
    subfield: 'nga-dar-phyi-dar',
    definition:
      'The signature lojong practice of "taking and giving" (gtong len): visualizing inhaling others’ suffering and karmic obscurations on the breath while exhaling one’s own happiness, merit, and physical resources.',
    intuitiveAnalogy:
      'Like opening the floodgates between two unequal reservoirs: reversing the ego’s reflex to hoard pleasure and outsource pain.',
    mechanism:
      'Grounded in Śāntideva’s parātmaparivartana (Śikṣāsamuccaya / Bodhicaryāvatāra Ch. 8), tonglen dismantles the arbitrary boundary between "my" future suffering and "another’s" present suffering, exposing self-cherishing as an irrational cognitive habit rather than a protective reality.',
    nuanceAndEdgeCases:
      'Tibetan commentators warn against performing tonglen from masochistic guilt or real-self reification: the "taking" is directed at self-cherishing itself, and the practitioner rests the visualization in emptiness ("like taking and giving space").',
    argueAndTeachPlaybook:
      'Defend tonglen against modern psychological objections ("isn’t absorbing pain unhealthy?") by pointing to Chekawa’s structural sequencing: it rides on emptiness and targets ego-clinging, not personal self-abasement.',
    linkedConceptIds: ['kadampa-lojong-mind-training', 'atisa-kadam-lamrim-lineage'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Chekawa, Blo sbyong don bdun ma, Point 2; Śāntideva, Bodhicaryāvatāra 8.90–140',
    recallAnchor: 'Tonglen = breath-linked exchange targeting bdag gces ’dzin while grounded in emptiness.',
  },
  {
    id: 'atisa-kadam-lamrim-lineage',
    name: 'Atiśa’s Kadampa Synthesis & the Three Pitakas/Tantras',
    tier: 'Advanced',
    subfield: 'nga-dar-phyi-dar',
    definition:
      'The institutional ethos of the Kadampa school founded by Atiśa’s chief Tibetan disciple Dromtön Gyalwé Jungné (1004–1064), emphasizing strict Vinaya adherence, guru-devotion, and the seamless compatibility of all Hīnayāna, Mahāyāna, and Vajrayāna scriptures as personal advice (gdams ngag).',
    intuitiveAnalogy:
      'Like reading an entire medical library not as rival textbooks to argue over, but as one integrated clinical protocol tailored to a single patient’s recovery.',
    mechanism:
      'By organizing practice around the Four Deities and Three Pitakas (Kadam bka’ gdams) and reading every scripture as directly instructive for one individual’s continuum, the Kadampas healed the early Tibetan rift between dry scholars (mtshan nyid pa) and isolated tantric yogis.',
    nuanceAndEdgeCases:
      'Although the Kadampa eventually merged institutionally into Tsongkhapa’s "New Kadampa" (Gelug), its lam rim and lojong templates were equally absorbed by Gampopa into Dagpo Kagyu and by Sakya masters.',
    argueAndTeachPlaybook:
      'Demonstrate that virtually every later Tibetan synthesis—Gampopa’s Jewel Ornament, Sakya Paṇḍita’s Three Vows, and Tsongkhapa’s Lam rim chen mo—stands directly on Atiśa’s and Dromtön’s shoulders.',
    linkedConceptIds: ['bodhipathapradipa-three-scopes', 'gampopa-sutra-mahamudra'],
    linkedSuiteIds: ['councils-and-canonization', 'vajrayana-tantra'],
    primarySource: 'Atiśa, Bodhipathapradīpa & Svavṛtti; Bka’ gdams glegs bam',
    recallAnchor: 'Kadampa ethos = every sūtra and tantra read harmoniously as practical personal instruction.',
  },

  // Subfield 2: sakya-pandita-realism
  {
    id: 'phya-pa-bsdus-grwa',
    name: 'Phya pa Chos kyi seng ge’s Sangphu Logic & Bsdus grwa',
    tier: 'Advanced',
    subfield: 'sakya-pandita-realism',
    definition:
      'The 12th-century Sangphu Neuthog scholastic revolution led by Phya pa Chos kyi seng ge (1109–1169), who invented the Tibetan debate format (thal ’gyur / rtags rigs) and the Collected Topics (bsdus grwa) taxonomy, while adopting a moderate epistemic realism regarding universals (spyi) and knowables.',
    intuitiveAnalogy:
      'Like building an ornate scholastic cathedral with modular grammatical blocks—standardizing how every Tibetan monk argues—while subtly assuming the blueprints exist as real abstract entities.',
    mechanism:
      'Phya pa separated Tibetan epistemology from slavish word-by-word commentary on Dharmakīrti, organizing logic into clear definitions (mtshan nyid), definienda (mtshon bya), and formal consequence debates, while treating universals (spyi) and negative entities (med pa) as objective knowables (gzhal bya) rather than mere mental exclusions.',
    nuanceAndEdgeCases:
      'Even though Sakya Paṇḍita demolished Phya pa’s realist ontology of universals in Tshad ma rigs gter, Phya pa’s pedagogical debate format and bsdus grwa vocabulary survived and became the backbone of Gelug monastic education.',
    argueAndTeachPlaybook:
      'Highlight the supreme irony of Tibetan intellectual history: Sakya Paṇḍita won the ontological argument over Dharmakīrti’s nominalism, yet Phya pa’s pedagogical method conquered the monastery courtyards.',
    linkedConceptIds: ['spyi-anti-realism', 'tshad-ma-rigs-gter-apoha'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Phya pa Chos kyi seng ge, Tshad ma’i bsdus pa yid kyi mun sel',
    recallAnchor: 'Phya pa = inventor of Tibetan bsdus grwa debate + realist target of Sakya Paṇḍita’s Rigs gter.',
  },
  {
    id: 'tshad-ma-rigs-gter-apoha',
    name: 'Tshad ma rigs gter & Dharmakīrtian Apoha Nominalism',
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    definition:
      'Sakya Paṇḍita’s systematic restoration of Dignāga–Dharmakīrti nominalism in the Treasury of Reasoning (Tshad ma rigs gter), proving that universals (spyi), relations (’brel pa), and negations (dgag pa) are conceptual imputations produced by exclusion (gzhan sel / apoha) rather than real objective entities.',
    intuitiveAnalogy:
      'Like recognizing that "the average taxpayer" is a statistical convenience useful for policy, not a flesh-and-blood person you can invite to dinner.',
    mechanism:
      'In Chapters 1–4 of Rigs gter, Sakya Paṇḍita argues that only causally efficacious momentary particulars (rang mtshan / svalakṣaṇa) exist objectively; when thought conflates an internal mental image (don spyi) with an external particular through exclusion of non-members, it fabricates universals that cannot withstand ontological scrutiny.',
    nuanceAndEdgeCases:
      'Sakya Paṇḍita sharply distinguishes valid conventional usage of universals in inference (rigs pas dpyad bzod ma yin yang tha snyad du ’thad pa) from Phya pa’s ontological reification of universals as externally existent "substantial" or "real" knowables.',
    argueAndTeachPlaybook:
      'Use Rigs gter to dismantle the stereotype that Tibetan scholastics blindly copied Sangphu realism; Sakya Paṇḍita read Sanskrit Dharmakīrti directly to correct indigenous Tibetan Platonism.',
    linkedConceptIds: ['spyi-anti-realism', 'phya-pa-bsdus-grwa'],
    linkedSuiteIds: ['pramana-epistemology', 'sautrantika-critique'],
    primarySource: 'Sakya Paṇḍita, Tshad ma rigs gter (Chapters 1–4, Rang ’grel)',
    recallAnchor: 'Rigs gter = only particulars are real; spyi and relations are apoha-driven conceptual constructs.',
  },
  {
    id: 'dkar-po-chig-thub-critique',
    name: 'Critique of the "White Panacea" (Dkar po chig thub)',
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    definition:
      'Sakya Paṇḍita’s sharp polemic in Sdom gsum rab dbye against early Kagyu "instantaneous" teachings (especially associated with Lama Zhang and simplified readings of Gampopa) that allegedly claimed a single sudden recognition of mind-nature replaces all merit, vows, study, and tantric empowerment.',
    intuitiveAnalogy:
      'Like claiming one magic herbal pill cures every fracture, infection, and deficiency without surgery, nutrition, or rehabilitation.',
    mechanism:
      'Sakya Paṇḍita argues that (1) sūtra pāramitās require vast accumulation of merit and wisdom over eons, (2) Vajrayāna Mahāmudrā arises strictly from the four tantric empowerments (dbang bzhi) and subtle-body yoga, and (3) divorcing non-conceptual resting from these methods collapses into Heshang Moheyan’s Samye error.',
    nuanceAndEdgeCases:
      'Later Kagyu masters (like Jamyang Chökyi Drakpa and the 8th Karmapa Mikyö Dorje) countered that Sakya Paṇḍita attacked a strawman or misunderstood Gampopa’s authentic Sūtra Mahāmudrā, which actually rests on rigorous Kadampa foundation.',
    argueAndTeachPlaybook:
      'Frame this debate cleanly: Sakya Paṇḍita is defending structural soteriology (no tantric fruit without tantric cause), while Kagyu responders defend direct mind-nature pointing as authentic Indian Mahāmudrā.',
    linkedConceptIds: ['sdom-gsum-three-vows', 'gampopa-sutra-mahamudra'],
    linkedSuiteIds: ['vajrayana-tantra', 'chan-and-zen-philosophy'],
    primarySource: 'Sakya Paṇḍita, Sdom gsum rab dbye, Ch. 2–3',
    recallAnchor: 'Dkar po chig thub critique = Mahāmudrā without empowerment and vows repeats Moheyan’s error.',
  },
  {
    id: 'thub-pai-dgongs-gsal-hermeneutics',
    name: 'Thub pa’i dgongs gsal & Indian-Standard Orthodoxy',
    tier: 'Intermediate',
    subfield: 'sakya-pandita-realism',
    definition:
      'Sakya Paṇḍita’s comprehensive path treatise Clarifying the Sage’s Intent (Thub pa’i dgongs gsal), establishing that authentic Tibetan Buddhism must verify every doctrinal and meditative claim against translated Indian canonical texts (sūtra, śāstra, and tantra) rather than unverified local revelations.',
    intuitiveAnalogy:
      'Like an archivist auditing a local museum collection against authenticated master-catalogues from the original homeland.',
    mechanism:
      'Following a rigorous progressive architecture (refuge, bodhicitta, six pāramitās, Madhyamaka view, and Mantra), Thub pa’i dgongs gsal enforces philological accountability: terms, path-stages, and deity yogas must match Indian grammar, pramāṇa, and Guhyasamāja/Hevajra hermeneutics.',
    nuanceAndEdgeCases:
      'This strict "Indian-provenance test" put Sakya Paṇḍita in tension with Nyingma treasure revelations (gter ma) and local Kagyu "spontaneous songs," though he himself revered core Indian tantric siddhas like Virūpa.',
    argueAndTeachPlaybook:
      'Show how Sakya Paṇḍita pioneered Tibetan textual criticism—anticipating modern philological methods by demanding Sanskritic and canonical provenance.',
    linkedConceptIds: ['sdom-gsum-three-vows', 'phyi-dar-lo-tsawa-revival'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Sakya Paṇḍita, Thub pa’i dgongs gsal (Clarifying the Sage’s Intent)',
    recallAnchor: 'Thub pa’i dgongs gsal = canonical Indian textual provenance as the touchstone of Tibetan orthodoxy.',
  },
  {
    id: 'sapa-epistemic-realist-polemic',
    name: 'Epistemology as Soteriological Gatekeeper (Sa skya Pramāṇa)',
    tier: 'Expert',
    subfield: 'sakya-pandita-realism',
    definition:
      'Sakya Paṇḍita’s thesis that Dharmakīrtian pramāṇa is not mere secular rhetoric or an optional preliminary, but an essential inner Buddhist discipline (nang rig pa) that prevents conceptual confusion between conventional imputation and ultimate emptiness.',
    intuitiveAnalogy:
      'Like tuning a microscope before examining cells: without knowing how perception and exclusion work, meditators mistake conceptual stillness for non-dual realization.',
    mechanism:
      'While early Tibetan masters debated whether Pramāṇa belonged among Buddhist inner sciences or non-Buddhist outer logic, Sakya Paṇḍita placed Dharmakīrti’s Pramāṇavārttika—especially its Pramāṇasiddhi chapter proving the Buddha as pramāṇabhūta—at the heart of monastic curriculum.',
    nuanceAndEdgeCases:
      'Unlike Gelugpas who harmonize Dharmakīrti with Prāsaṅgika via "conventional valid cognition," Sakya Paṇḍita keeps Dharmakīrtian Sautrāntika/Yogācāra epistemology distinct as a ladder leading up to Madhyamaka freedom from extremes (spros bral).',
    argueAndTeachPlaybook:
      'Contrast Sakya Paṇḍita’s "stratified ascent" (Pramāṇa clears away realism, then Madhyamaka dissolves Pramāṇa’s dualism) with Tsongkhapa’s "integrated conventional Pramāṇa."',
    linkedConceptIds: ['spyi-anti-realism', 'tha-snyad-tshad-ma-conventional-pramana'],
    linkedSuiteIds: ['pramana-epistemology'],
    primarySource: 'Sakya Paṇḍita, Tshad ma rigs gter, Introductory Verses & Ch. 8–11',
    recallAnchor: 'Sa skya Pramāṇa = inner Buddhist science clearing realist confusions en route to spros bral.',
  },

  // Subfield 3: tsongkhapa-gelug-prasangika
  {
    id: 'khyab-ches-khyab-chungs',
    name: 'Over-Negation (Khyab ches) vs. Under-Negation (Khyab chungs)',
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'Tsongkhapa’s diagnostic map of the two fatal errors in Madhyamaka reasoning: negating too much (khyab ches), which annihilates dependent origination and ethics, versus negating too little (khyab chungs), which merely negates coarse substantiality while sparing subtle inherent existence.',
    intuitiveAnalogy:
      'Like weeding a garden: ripping up too broadly tears out the crops (nihilism), while trimming too timidly leaves the taproot intact (eternalism).',
    mechanism:
      'In Lam rim chen mo, Tsongkhapa diagnoses earlier Tibetans (and Svātantrikas) as falling into one of both errors: those who say "existence itself is refuted by Madhyamaka logic" commit khyab ches; those who only refute gross permanence or external matter while retaining intrinsic existence conventionally commit khyab chungs.',
    nuanceAndEdgeCases:
      'Tsongkhapa insists that one cannot even understand emptiness until the mind forms a crisp, vivid image of what "inherent existence" (rang bzhin gyis grub pa) feels like innately—before trying to refute it.',
    argueAndTeachPlaybook:
      'Ask students: "Why does Tsongkhapa spend dozens of pages defining a non-existent ghost (dgag bya) before negating it?" Answer: misidentifying the ghost either kills the living world or lets the ghost escape.',
    linkedConceptIds: ['dgag-bya-identification', 'bden-grub-svabhava-target'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Tsongkhapa, Lam rim chen mo (Great Treatise on the Stages of the Path, Vipaśyanā section)',
    recallAnchor: 'Khyab ches = refuting mere existence (nihilism); khyab chungs = sparing subtle inherent existence.',
  },
  {
    id: 'med-dgag-non-affirming-negation',
    name: 'Emptiness as Non-Affirming Negation (Med dgag)',
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'Tsongkhapa’s strict logical classification of ultimate truth (śūnyatā) as a prasajyapratiṣedha (med dgag): a pure negation of true establishment (bden grub) that leaves no positive metaphysical residue or underlying substance in its wake.',
    intuitiveAnalogy:
      'Like saying "there is no elephant in this room": the statement clears away a false projection without secretly implying that a golden tiger is hiding behind the curtain.',
    mechanism:
      'Following Candrakīrti’s Prasannapadā and Buddhapālita, Tsongkhapa argues that if emptiness were an affirming negation (ma yin dgag)—like Shentong’s "empty of defilement yet full of eternal Buddha-nature"—then a truly established substrate would survive Madhyamaka analysis, re-entering eternalism.',
    nuanceAndEdgeCases:
      'Crucially, calling emptiness a med dgag does NOT mean emptiness is "non-existent" or mere nothingness: as the mere absence of true establishment on phenomena, emptiness itself is dependently imputed and empty of inherent existence (śūnyatāśūnyatā).',
    argueAndTeachPlaybook:
      'Clarify the core Gelug/Sakya battleground: Tsongkhapa considers med dgag essential to avoid Shentong eternalism; Gorampa considers reducing the ultimate to med dgag a conceptual trap.',
    linkedConceptIds: ['dgag-bya-identification', 'lta-bai-shan-byed-nihilism-diagnosis'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Tsongkhapa, Legs bshad snying po; Rtsa she ṭīk chen Ch. 1 & 18',
    recallAnchor: 'Emptiness = pure med dgag (no elephant in the room), itself empty of inherent existence.',
  },
  {
    id: 'tha-snyad-tshad-ma-conventional-pramana',
    name: 'Conventional Valid Cognition (Tha snyad tshad ma)',
    tier: 'Intermediate',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'Tsongkhapa’s epistemological reconciliation of Candrakīrti and Dharmakīrti: the thesis that conventional perceptions and inferences operate reliably and non-deceptively (avisaṃvādaka) within worldly convention without needing intrinsic grounding (svarūpasiddhi).',
    intuitiveAnalogy:
      'Like paper currency that functions reliably to buy groceries purely through social convention, without requiring each bill to be made of solid gold.',
    mechanism:
      'When worldly epistemic instruments (sensory sight not distorted by jaundice, valid inference from smoke to fire) operate without searching for an ultimate essence, they establish conventional existence (kun rdzob bden pa). Ultimate analytical reason (rigs shes) investigates only whether things exist intrinsically—never invalidating conventional sight.',
    nuanceAndEdgeCases:
      'Critics like Taktsang Lotsawa protested that Candrakīrti explicitly declares all worldly pramāṇa "mistaken" (khrul pa / bslu ba); Tsongkhapa replies that worldly cognition is mistaken *only* regarding appearance of inherent existence, not regarding conventional causal functionality.',
    argueAndTeachPlaybook:
      'Show why this doctrine makes Gelug monastic education uniquely hospitable to formal Dharmakīrtian debate inside a Prāsaṅgika monastery.',
    linkedConceptIds: ['eight-uncommon-tenets', 'taktsang-eighteen-contradictions'],
    linkedSuiteIds: ['pramana-epistemology', 'nagarjuna-madhyamaka'],
    primarySource: 'Tsongkhapa, Lam rim chen mo; Dbu ma dgongs pa rab gsal Ch. 6',
    recallAnchor: 'Tha snyad tshad ma = conventional truth can be reliably known without intrinsic existence.',
  },
  {
    id: 'bden-grub-svabhava-target',
    name: 'True Establishment (Bden grub) as the Exact Target',
    tier: 'Advanced',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'Tsongkhapa’s ontological refinement of Candrakīrti’s Madhyamaka: distinguishing "mere existence" (yod pa tsam)—which belongs to dependent things—from "true establishment" or "existence from its own side" (bden grub / rang ngos nas grub pa), which does not exist even conventionally.',
    intuitiveAnalogy:
      'Like distinguishing "the rainbow is visible in the sky" (true conventionally) from "the rainbow is a painted solid arch" (false at every level).',
    mechanism:
      'In Legs bshad snying po, Tsongkhapa argues that Prāsaṅgikas reject intrinsic character (rang gi mtshan nyid kyis grub pa) even on the conventional level—unlike Svātantrikas, who accept conventional svalakṣaṇa. Thus, things exist conventionally solely by nominal imputation (ming rkyang btags yod tsam).',
    nuanceAndEdgeCases:
      'This raises the classic Sakya objection: if things exist "only by nominal imputation," doesn’t that make mountains and fire into fictions? Tsongkhapa replies that nominal imputation does not mean arbitrary naming—it requires an unanalyzed conventional basis and causal coherence.',
    argueAndTeachPlaybook:
      'Contrast Svātantrika ("things lack *ultimate* true existence, but have intrinsic marks conventionally") with Tsongkhapa’s Prāsaṅgika ("things lack intrinsic marks even conventionally, yet still exist conventionally").',
    linkedConceptIds: ['dgag-bya-identification', 'khyab-ches-khyab-chungs'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Tsongkhapa, Legs bshad snying po (Essence of True Eloquence, Madhyamaka section)',
    recallAnchor: 'Prāsaṅgika vs. Svātantrika in Gelug: no rang mtshan even conventionally, yet full conventional existence.',
  },
  {
    id: 'refutation-of-svasamvedana',
    name: 'Prāsaṅgika Refutation of Reflexive Awareness (Rang rig)',
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'One of Tsongkhapa’s Eight Uncommon Tenets: the wholesale rejection of Dharmakīrtian and Yogācāra svasaṃvedana (rang rig)—even as a conventional reality—arguing that a single cognition cannot act upon itself without splitting subject and object or sneaking in intrinsic self-establishment.',
    intuitiveAnalogy:
      'Like a sword blade trying to cut its own edge, or an eye trying to look directly at its own pupil without a mirror.',
    mechanism:
      'Following Candrakīrti (Madhyamakāvatāra 6.72–76) and Śāntideva (Bodhicaryāvatāra 9.18–25), Tsongkhapa argues that memory of past experiences does not require an intrinsic self-illuminating cognition; when an object is cognized, a subsequent memory recalls both object and the prior subjective act via conventional dependency.',
    nuanceAndEdgeCases:
      'Non-Gelug masters (Gorampa, Mikyö Dorje, and especially Ju Mipham) protested fiercely that Tsongkhapa over-read Candrakīrti: Candrakīrti only refuted *ultimately* established rang rig, whereas *conventional* non-dual reflexive awareness is indispensable for Mahāmudrā and Dzogchen.',
    argueAndTeachPlaybook:
      'Highlight how this seemingly technical epistemological tenet becomes the watershed separating Gelug Prāsaṅgika from Nyingma/Kagyu/Sakya tantric epistemologies.',
    linkedConceptIds: ['eight-uncommon-tenets', 'mipham-nges-shes-sgron-me'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra'],
    primarySource: 'Tsongkhapa, Dbu ma dgongs pa rab gsal (on Madhyamakāvatāra 6.72–76); Dka’ gnad brgyad kyi zin bris',
    recallAnchor: 'Tsongkhapa rejects svasaṃvedana even conventionally; Mipham restores conventional rang rig.',
  },
  {
    id: 'non-analytical-cessation-refutation',
    name: 'Refutation of Ālayavijñāna & Unconditioned Cessation Puzzles',
    tier: 'Expert',
    subfield: 'tsongkhapa-gelug-prasangika',
    definition:
      'Two further pillars of Tsongkhapa’s Eight Uncommon Tenets: rejecting Yogācāra’s storehouse consciousness (ālayavijñāna / kun gzhi) in favor of mental-continuum karmic disintegrations, and treating "disintegratedness" (zhig pa) as a functioning conditioned thing (dngos po) capable of linking action to karmic fruit.',
    intuitiveAnalogy:
      'Like keeping a receipt for a paid debt without inventing an invisible subterranean vault (ālaya) to store the coins.',
    mechanism:
      'In place of ālayavijñāna, Tsongkhapa adopts Candrakīrti’s radical view that the *disintegratedness* (zhig pa) of an expired karmic act is itself a karmically potent, conditioned phenomenon sustaining continuity across lifetimes until fruition, while all six ordinary consciousnesses suffice conventionally.',
    nuanceAndEdgeCases:
      'Later Tibetan and modern commentators note how daring this move is: most Indian Abhidharma and Yogācāra schools classify cessation/destruction as unconditioned (asaṃskṛta) or non-functional, whereas Tsongkhapa makes karmic zhig pa a conditioned causal bridge.',
    argueAndTeachPlaybook:
      'Show how Tsongkhapa solves a notorious philosophical problem—how past karma bears future fruit without an ātman or an ālaya—through an audacious re-classification of "disintegratedness."',
    linkedConceptIds: ['eight-uncommon-tenets', 'tha-snyad-tshad-ma-conventional-pramana'],
    linkedSuiteIds: ['yogacara-cittamatra', 'sautrantika-critique'],
    primarySource: 'Tsongkhapa, Dbu ma dgongs pa rab gsal (on Madhyamakāvatāra 6.39); Dka’ gnad brgyad',
    recallAnchor: 'No ālayavijñāna needed: karmic disintegratedness (zhig pa) is itself a conditioned causal bridge.',
  },

  // Subfield 4: gorampa-sakya-critique
  {
    id: 'gorampa-chad-rtag-critique',
    name: 'Gorampa’s Double Diagnosis: Nihilism & Eternalism in Tsongkhapa',
    tier: 'Advanced',
    subfield: 'gorampa-sakya-critique',
    definition:
      'Gorampa Sönam Senge’s (1429–1489) razor-sharp critique in Distinguishing the Views (Lta ba’i shan ’byed) charging Tsongkhapa’s Gelug Madhyamaka with simultaneously slipping into nihilism (chad lta) on the ultimate and eternalism (rtag lta) on the conventional.',
    intuitiveAnalogy:
      'Like a judge who acquits a suspect in the courtroom ("ultimately nothing exists, only mere absence") while secretly keeping him under house arrest outside ("conventionally things genuinely exist").',
    mechanism:
      'Gorampa argues: (1) by asserting that ultimate truth is strictly a conceptual non-affirming negation (med dgag), Tsongkhapa turns the ultimate into an empty void-concept (chad lta); (2) by asserting that conventional phenomena truly exist conventionally while negating only a phantom qualifier ("true establishment"), Tsongkhapa spares empirical objects from emptiness (rtag lta).',
    nuanceAndEdgeCases:
      'Gelug scholars (like Jamyang Zhepa and Sera Jetsun Chökyi Gyaltsen) countered that Gorampa misunderstands "mere absence": med dgag is not a hypostatized void, and conventional existence is purely dependent imputation, not eternalism.',
    argueAndTeachPlaybook:
      'Present Gorampa’s critique at its strongest steelman level: why does adding the qualifier "truly established" to Nāgārjuna’s negations look suspiciously like Svātantrika hedging to a classical Sakya eye?',
    linkedConceptIds: ['spros-bral-four-extremes', 'lta-bai-shan-byed-nihilism-diagnosis'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Gorampa Sönam Senge, Lta ba’i shan ’byed (Distinguishing the Views)',
    recallAnchor: 'Gorampa’s sting: med dgag ultimate = chad lta; sparing conventional existence = rtag lta.',
  },
  {
    id: 'lta-bai-shan-byed-nihilism-diagnosis',
    name: 'Lta ba’i shan ’byed & Three-Fold Tibetan View Taxonomy',
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    definition:
      'Gorampa’s three-part polemical taxonomy in Lta ba’i shan ’byed classifying Tibetan Madhyamaka into two false extremes—Tsongkhapa’s "excessive negation / nihilism" (chad lta) and Dolpopa’s "excessive affirmation / eternalism" (rtag lta)—against Sakya’s authentic Middle Way of Freedom from Proliferation (spros bral dbu ma).',
    intuitiveAnalogy:
      'Like navigating a narrow mountain ridge with Dolpopa’s substantialist cliff on the right and Tsongkhapa’s mere-negation chasm on the left.',
    mechanism:
      'Gorampa positions Sakya Madhyamaka as rejecting both (a) Dolpopa’s claim that an unconditioned ultimate Buddha-nature remains inherently existent (gzhan stong), and (b) Tsongkhapa’s claim that a mere non-affirming negation (med dgag) constitutes the ultimate truth.',
    nuanceAndEdgeCases:
      'Note that Gorampa also distinguishes two stages of Madhyamaka: first, the "approximate ultimate" (rnam grangs pa’i don dam) using med dgag reasoning to sever attachment to existence, followed by the "unenumerated ultimate" (rnam grangs ma yin pa’i don dam) free of all four extremes including non-existence.',
    argueAndTeachPlaybook:
      'Show how Gorampa’s two-tier ultimate (approximate med dgag vs. actual spros bral) resolves the apparent clash between logical negation and non-conceptual realization.',
    linkedConceptIds: ['spros-bral-four-extremes', 'med-dgag-non-affirming-negation'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Gorampa, Lta ba’i shan ’byed & Nges don rab gsal',
    recallAnchor: 'Lta ba’i shan ’byed: Dolpopa (rtag lta) vs. Tsongkhapa (chad lta) vs. Sakya (spros bral).',
  },
  {
    id: 'snang-stong-zung-jug',
    name: 'Appearance–Emptiness Union (Snang stong zung ’jug) in Sakya',
    tier: 'Intermediate',
    subfield: 'gorampa-sakya-critique',
    definition:
      'The Sakya principle—running from Virūpa and Sachen Kunga Nyingpo’s Lam ’bras through Gorampa—that vivid phenomenal appearance (snang ba) and emptiness (stong pa) are non-dual and indivisible rather than two separate truths inspected by two separate minds.',
    intuitiveAnalogy:
      'Like the wetness and fluidity of water—or the front and back of a single coin—impossible to peel apart into an "appearance layer" and an "emptiness layer."',
    mechanism:
      'In Sakya Madhyamaka and Path with Result (Lam ’bras), emptiness is not an external property attached to appearances, nor a void behind them; rather, the very appearing of illusory phenomena is identical to their freedom from intrinsic essence (snang ba nyid stong pa).',
    nuanceAndEdgeCases:
      'For Gorampa, Tsongkhapa’s insistence on separating what conventional valid cognition establishes (appearance) from what ultimate reasoning negates (true establishment) risks freezing Two Truths into parallel tracks.',
    argueAndTeachPlaybook:
      'Connect Sakya’s snang stong zung ’jug to the Lam ’bras master-formula "saṃsāra and nirvāṇa are inseparable" (’khor ’das dbyer med).',
    linkedConceptIds: ['spros-bral-four-extremes', 'gorampa-chad-rtag-critique'],
    linkedSuiteIds: ['vajrayana-tantra', 'nagarjuna-madhyamaka'],
    primarySource: 'Gorampa, Nges don rab gsal; Sakya Lam ’bras rtsa ba (Rdo rje tshig rkang)',
    recallAnchor: 'Snang stong zung ’jug = appearance and emptiness are non-dual, anchoring Sakya ’khor ’das dbyer med.',
  },
  {
    id: 'taktsang-eighteen-contradictions',
    name: 'Taktsang Lotsawa’s Eighteen Great Contradictions',
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    definition:
      'Taktsang Lotsawa Sherab Rinchen’s (1405–1477) famous critique in Knowing All Tenets (Grub mtha’ kun shes) charging Tsongkhapa’s Prāsaṅgika synthesis with eighteen internal logical contradictions—above all, trying to combine Candrakīrti’s rejection of autonomous reasoning and intrinsic validity with Dharmakīrti’s pramāṇa system.',
    intuitiveAnalogy:
      'Like trying to declare a courtroom’s legal code null and void in principle while still relying on its bailiffs and subpoenas to convict your opponents.',
    mechanism:
      'Taktsang points out that Candrakīrti rejects any intrinsic valid cognition (tshad ma) and denies holding any thesis of his own (Madhyamakāvatāra / Prasannapadā), whereas Tsongkhapa insists Prāsaṅgikas hold positive conventional theses established by valid cognition (tha snyad tshad ma).',
    nuanceAndEdgeCases:
      'Gelug apologists (starting with Panchen Lobzang Chökyi Gyaltsen and Jamyang Zhepa) wrote massive rejoinders defending Tsongkhapa’s consistency; interestingly, Taktsang himself later expressed remorse or softened his polemical tone toward Tsongkhapa’s merit.',
    argueAndTeachPlaybook:
      'Use Taktsang’s critique to crystallize the central methodological question of Tibetan scholasticism: can Candrakīrti and Dharmakīrti truly live in the same epistemological house?',
    linkedConceptIds: ['tha-snyad-tshad-ma-conventional-pramana', 'gorampa-chad-rtag-critique'],
    linkedSuiteIds: ['pramana-epistemology', 'nagarjuna-madhyamaka'],
    primarySource: 'Taktsang Lotsawa, Grub mtha’ kun shes (Knowing All Tenets, Ch. 5–6)',
    recallAnchor: 'Taktsang’s 18 contradictions = you cannot combine Candrakīrti’s anti-foundationalism with Dharmakīrtian pramāṇa.',
  },
  {
    id: 'shakya-chokden-yogacara-madhyamaka',
    name: 'Shākya Chokden’s Two-Tradition Synthesis (Alīkākāra & Niḥsvabhāva)',
    tier: 'Expert',
    subfield: 'gorampa-sakya-critique',
    definition:
      'Sakya master Shākya Chokden’s (1428–1507) bold revisionist synthesis arguing that Yogācāra (specifically Asaṅga–Maitreya’s Alīkākāravāda / "False-Aspectarian" tradition) and Nāgārjuna’s Madhyamaka are two complementary pinnacles of Great Madhyamaka (Dbu ma chen po), rather than a hierarchy where Yogācāra is merely provisional.',
    intuitiveAnalogy:
      'Like recognizing that one architectural drawing maps the structural load-bearing negative space while another maps the radiant electrical grid of the same building.',
    mechanism:
      'Breaking from standard Sakya rang stong orthodoxy (and provoking Gorampa’s disagreement), Shākya Chokden argued that while Nāgārjuna’s Niḥsvabhāvavāda establishes emptiness via freedom from extremes (spros bral), Asaṅga–Maitreya’s Alīkākāra Yogācāra—when properly understood as non-dual primordial wisdom (ye shes) free of subject-object duality—legitimately teaches gzhan stong.',
    nuanceAndEdgeCases:
      'Shākya Chokden carefully distinguishes his non-substantialist "Yogācāra gzhan stong" (rooted in primordial wisdom empty of dualistic appearances) from Dolpopa’s more literalist eternalist language, inspiring later Kagyu and Rimé thinkers.',
    argueAndTeachPlaybook:
      'Show that even within the Sakya school, Shākya Chokden defied partisan uniformity—demonstrating that "Sakya" was never a single monolithic voice against Shentong.',
    linkedConceptIds: ['rang-stong-vs-gzhan-stong', 'mikyo-dorje-shentong-defense'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Shākya Chokden, Dbu ma’i byung tshul (Origin of Madhyamaka); Gser gyi thur ma',
    recallAnchor: 'Shākya Chokden = Sakya maverick uniting Nāgārjuna’s Niḥsvabhāvavāda and Asaṅga’s Alīkākāra as Great Madhyamaka.',
  },

  // Subfield 5: dolpopa-jonang-shentong
  {
    id: 'rang-stong-vs-gzhan-stong',
    name: 'Rang stong (Self-Emptiness) vs. Gzhan stong (Other-Emptiness)',
    tier: 'Basic',
    subfield: 'dolpopa-jonang-shentong',
    definition:
      'The master distinction of Jonang philosophy: *rang stong* holds that all phenomena—including ultimate truth—are empty of intrinsic self-nature; *gzhan stong* holds that relative conditioned phenomena are self-empty, whereas the ultimate Dharmadhātu (Buddha-nature) is empty *of* adventitious relative defilements while remaining full of intrinsic, unconditioned Buddha-qualities.',
    intuitiveAnalogy:
      'Like a sky that is empty of clouds (other-empty), versus a mirage-cloud that is empty of any real water of its own (self-empty).',
    mechanism:
      'Dolpopa applies the Cūḷasuññata Sutta / Uttaratantra formula ("when X is absent from Y, Y is empty of X, while Y itself remains"): relative appearances (saṃsāra) are totally empty of their own reality (rang stong), whereas the ultimate gnosis-nature is empty *only of* those illusory stains (gzhan stong) and never empty of its own luminous clarity.',
    nuanceAndEdgeCases:
      'A pervasive misunderstanding is claiming Shentong rejects Nāgārjuna: Dolpopa explicitly embraces rang stong as completely true for all conditioned/relative phenomena (kun rdzob)—only contesting its extension to the unconditioned Dharmadhātu.',
    argueAndTeachPlaybook:
      'Always test learners on the scope of emptiness: Rangtong says *everything* (even emptiness) is self-empty; Shentong restricts self-emptiness to saṃsāra and asserts other-emptiness for nirvāṇic reality.',
    linkedConceptIds: ['gzhan-stong-shentong', 'dolpopa-three-turnings-hermeneutic'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'nagarjuna-madhyamaka'],
    primarySource: 'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho (Mountain Doctrine)',
    recallAnchor: 'Rang stong = sky and clouds both lack self-nature; Gzhan stong = clouds are self-empty, sky is empty of clouds.',
  },
  {
    id: 'dolpopa-three-turnings-hermeneutic',
    name: 'Dolpopa’s Definitive Third Turning Hermeneutic',
    tier: 'Intermediate',
    subfield: 'dolpopa-jonang-shentong',
    definition:
      'Dolpopa’s radical ranking of the Buddha’s Three Turnings of the Dharma Wheel: elevating the Third Turning (Tathāgatagarbha sūtras, Mahāparinirvāṇa Sūtra, Śrīmālādevī, Aṅgulimālīya) as strictly definitive (nītārtha / nges don) and relegating Second Turning Prajñāpāramitā negations to provisional (neyārtha / drang don) antidotes against reification.',
    intuitiveAnalogy:
      'Like a doctor who first prescribes bitter purgatives (Second Turning negations) to clear toxins, and then administers nourishing tonic (Third Turning affirmative Buddha-nature) once the stomach is clean.',
    mechanism:
      'Reversing the standard Madhyamaka ranking (derived from Akṣayamatinirdeśa Sūtra) that places the Second Turning on top, Dolpopa reads the Saṃdhinirmocana Sūtra literally: the Second Turning was spoken "with an underlying intent" to cure attachment to substantiality, whereas the Third Turning reveals the ultimate reality directly via positive qualities (permanence, bliss, self/purity).',
    nuanceAndEdgeCases:
      'Gelug and Sakya scholars reject this reversal fiercely, arguing via Akṣayamatinirdeśa and Candrakīrti that Third-Turning Tathāgatagarbha statements are *neyārtha* pedagogic encouragements meant to attract timid beings away from terror of emptiness.',
    argueAndTeachPlaybook:
      'Use the Second vs. Third Turning debate to show how hermeneutical rules (nges don vs. drang don) dictate metaphysics across Tibetan schools.',
    linkedConceptIds: ['rang-stong-vs-gzhan-stong', 'shentong-trisvabhava-realignment'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'councils-and-canonization'],
    primarySource: 'Dolpopa, Ri chos nges don rgya mtsho; Bka’ bsdu bzhi pa (Fourth Council)',
    recallAnchor: 'Dolpopa reverses standard Madhyamaka: Second Turning = provisional antidote; Third Turning = definitive truth.',
  },
  {
    id: 'shentong-trisvabhava-realignment',
    name: 'Shentong Re-Reading of the Three Natures (Trisvabhāva)',
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    definition:
      'Dolpopa’s synthesis of Yogācāra’s Three Natures (parikalpita, paratantra, pariniṣpanna) with Two Truths: classifying both the Imputed (kun btags) and the Dependent (gzhan dbang) as relative truth and self-empty (rang stong), while identifying the Perfected Nature (yongs grub) alone as ultimate truth and other-empty (gzhan stong).',
    intuitiveAnalogy:
      'Like separating the illusory snake (imputed) and the dark rope-appearance (dependent) as mere relative misperceptions, while identifying the radiant gold of awareness itself (perfected) as unconditioned.',
    mechanism:
      'In classical Yogācāra, pariniṣpanna is defined negatively as paratantra’s emptiness of parikalpita. Dolpopa transforms pariniṣpanna into an ontological, unconditioned, non-momentary absolute (ye shes / dharmadhātu) wholly distinct from conditioned dependent consciousness (kun gzhi / paratantra).',
    nuanceAndEdgeCases:
      'This sharp split between an impure conditioned ālayavijñāna (kun gzhi rnam shes, which is rang stong and must be purified) and an unconditioned primordial wisdom-ground (kun gzhi ye shes, which is gzhan stong and permanent) is the centerpiece of Jonang psychology.',
    argueAndTeachPlaybook:
      'Emphasize Dolpopa’s distinction between *kun gzhi rnam shes* (impure conditioned storehouse consciousness) and *kun gzhi ye shes* (primordial unconditioned gnosis) to prevent students from confusing Shentong with crude Yogācāra idealism.',
    linkedConceptIds: ['gzhan-stong-shentong', 'dolpopa-three-turnings-hermeneutic'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Dolpopa, Ri chos nges don rgya mtsho; Maitreya/Asaṅga, Madhyāntavibhāga (Jonang reading)',
    recallAnchor: 'Jonang Trisvabhāva: Parikalpita + Paratantra = relative rang stong; Pariniṣpanna = unconditioned gzhan stong.',
  },
  {
    id: 'dharmadhatu-unconditioned-permanence',
    name: 'Unconditioned Dharmadhātu & The Four Transcendent Perfections',
    tier: 'Expert',
    subfield: 'dolpopa-jonang-shentong',
    definition:
      'Dolpopa’s fearless affirmation—drawn directly from the Mahāparinirvāṇa Sūtra, Śrīmālādevī, and Ratnagotravibhāga—that the ultimate Tathāgatagarbha possesses the four transcendent perfections (pāramitā): permanence (rtag pa), bliss (bde ba), supreme self (bdag dam pa), and purity (gtsang ba).',
    intuitiveAnalogy:
      'Like realizing that the "emptiness" of the medical cure does not mean the patient lacks a healthy heartbeat; health is positively real even when fever is empty.',
    mechanism:
      'Dolpopa insists that in conventional conditioned reality, the four marks of impermanence, suffering, non-self, and impurity hold universally. Yet on the ultimate plane, denying permanence and bliss to the Dharmakāya is a "perverted view" (viparyāsa), because Dharmadhātu is unproduced (’dus ma byas) and endowed with inseparable Buddha-powers (kāya, jñāna, bala).',
    nuanceAndEdgeCases:
      'Critics (Tsongkhapa, Gorampa) argued that calling ultimate truth "eternal" and "self" violates the Four Seals of Buddhism; Dolpopa replied that "supreme self" (bdag dam pa) simply means the absence of ego-reification (bdag med mchog) and mastery over all phenomena, totally distinct from Hindu ātman.',
    argueAndTeachPlaybook:
      'Quote Ratnagotravibhāga 1.30–35 and Mahāparinirvāṇa Sūtra directly: show that Dolpopa did not invent these four terms—he insisted on taking canonical Third-Turning scriptures literally.',
    linkedConceptIds: ['gzhan-stong-shentong', 'taranatha-jonang-systematization'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'pre-buddhist-matrix'],
    primarySource: 'Dolpopa, Ri chos nges don rgya mtsho; Ratnagotravibhāga 1.30–35; Mahāparinirvāṇa Sūtra',
    recallAnchor: 'Ultimate Tathāgatagarbha = permanent, blissful, pure, "supreme self" (non-ego mastery), unlike relative saṃsāra.',
  },
  {
    id: 'taranatha-jonang-systematization',
    name: 'Tāranātha’s Gzhan stong snying po & Great Madhyamaka Defense',
    tier: 'Advanced',
    subfield: 'dolpopa-jonang-shentong',
    definition:
      'Jetsun Tāranātha’s (1575–1634) lucid, philosophically measured defense of Jonang Shentong in The Essence of Other-Emptiness (Gzhan stong snying po), situating Shentong within Nāgārjuna’s Dharmadhātustava and Asaṅga’s Mahāyānottaratantra while smoothing Dolpopa’s sharper rhetorical provocations.',
    intuitiveAnalogy:
      'Like a master diplomat translating a prophet’s thunderous proclamations into crisp, peer-reviewed constitutional law.',
    mechanism:
      'Tāranātha distinguishes "Prāsaṅgika/Svātantrika rang stong Madhyamaka" (valid as the outer logic dismantling conceptual clinging) from "Great Madhyamaka" (dbu ma chen po = Shentong), arguing that Nāgārjuna himself taught rang stong in his Yuktikāya (analytical treatises) and gzhan stong in his Stotra (praise treatises like Dharmadhātustava).',
    nuanceAndEdgeCases:
      'Soon after Tāranātha’s death, the Fifth Dalai Lama’s Ganden Phodrang government forcibly converted Jonang monasteries (including Takten Phuntsok Ling) in central Tibet to Gelug and banned Jonang woodblocks, though Jonang survived in Amdo/Dzamtang.',
    argueAndTeachPlaybook:
      'Show how Tāranātha’s dual reading of Nāgārjuna (reasoning treatises = rang stong; hymns of praise = gzhan stong) became the template adopted by Kagyu and Rimé defenders of Shentong.',
    linkedConceptIds: ['rang-stong-vs-gzhan-stong', 'mikyo-dorje-shentong-defense'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'nagarjuna-madhyamaka'],
    primarySource: 'Tāranātha, Gzhan stong snying po & Gzhan stong rgyan (Ornament of Other-Emptiness)',
    recallAnchor: 'Tāranātha = Nāgārjuna’s Yukti works teach rang stong; Nāgārjuna’s Stotras + Uttaratantra teach gzhan stong.',
  },

  // Subfield 6: kagyu-mahamudra-synthesis
  {
    id: 'gampopa-sutra-mahamudra',
    name: 'Gampopa’s Sūtra–Mahāmudrā & Jewel Ornament Synthesis',
    tier: 'Basic',
    subfield: 'kagyu-mahamudra-synthesis',
    definition:
      'Gampopa Sonam Rinchen’s (1079–1153) historic fusion of Kadampa gradual ethics (lam rim, presented in Jewel Ornament of Liberation) with Tilopa–Nāropa–Milarepa’s Mahāmudrā into a direct non-tantric Sūtra-Mahāmudrā pointing-out method grounded in Buddha-nature.',
    intuitiveAnalogy:
      'Like grafting a wild alpine blossom onto a deeply rooted orchard tree: Kadampa renunciation and bodhicitta provide the trunk, while Mahāmudrā direct recognition is the immediate fruit.',
    mechanism:
      'In Dwags po’i thar rgyan, Gampopa frames the entire path around Buddha-nature as the cause, human rebirth as the support, spiritual friendship as the condition, and co-emergent Mahāmudrā as the fruitional recognition of mind’s luminous-empty nature without necessarily requiring full completion-stage subtle-body tantra first.',
    nuanceAndEdgeCases:
      'It was precisely Gampopa’s innovation of "Sūtra Mahāmudrā" (phyag chen mdo lugs)—allowing direct Mahāmudrā realization outside formal Anuttarayoga tantric empowerments—that drew Sakya Paṇḍita’s later fire in Sdom gsum rab dbye.',
    argueAndTeachPlaybook:
      'Explain how Gampopa earned the title "the confluence of two rivers" (Kadampa lam rim + Kagyu Mahāmudrā), birthing all four major and eight minor Dakpo Kagyu schools.',
    linkedConceptIds: ['sahaja-mahamudra', 'dkar-po-chig-thub-critique'],
    linkedSuiteIds: ['vajrayana-tantra', 'tathagatagarbha-synthesis'],
    primarySource: 'Gampopa, Dwags po’i thar rgyan (Jewel Ornament of Liberation); Lhan cig skyes sbyor',
    recallAnchor: 'Gampopa = Kadampa gradual path + Kagyu Sūtra-Mahāmudrā rooted in Buddha-nature.',
  },
  {
    id: 'rangjung-dorje-buddha-nature',
    name: '3rd Karmapa Rangjung Dorje’s Luminous Mind & Subtle-Body Synthesis',
    tier: 'Advanced',
    subfield: 'kagyu-mahamudra-synthesis',
    definition:
      'The 3rd Karmapa Rangjung Dorje’s (1284–1339) landmark philosophical trilogy (Zab mo nang don, De bzhin gshegs pa’i snying po bstan pa, and Rnam shes ye shes ’byed pa), bridging Yogācāra consciousness analysis, Uttaratantra Buddha-nature, Kālacakra/Anuttarayoga subtle physiology, and Dzogchen.',
    intuitiveAnalogy:
      'Like mapping how electrical current runs simultaneously through the hardware circuits (subtle winds and drops) and the software consciousness (the eight consciousnesses transforming into primordial wisdoms).',
    mechanism:
      'In Distinguishing Consciousness from Wisdom (Rnam shes ye shes ’byed pa), Rangjung Dorje explains how ordinary ālayavijñāna (kun gzhi) and the seven active consciousnesses are not destroyed at awakening, but inverted/recognized as the Five Wisdoms (ye shes lnga)—with innate Buddha-nature acting as the luminous dharmadhātu baseline.',
    nuanceAndEdgeCases:
      'Although contemporaneous with Dolpopa (and sometimes labeled an early Kagyu Shentong precursor), Rangjung Dorje maintains a subtly less reified posture, stressing non-duality of emptiness and luminosity over rigid substantialist dichotomies.',
    argueAndTeachPlaybook:
      'Show how Rangjung Dorje provides Kagyu with its native philosophical architecture—linking Yogācāra eight-consciousness theory directly to tantric subtle-body alchemy and Mahāmudrā.',
    linkedConceptIds: ['sahaja-mahamudra', 'mikyo-dorje-shentong-defense'],
    linkedSuiteIds: ['yogacara-cittamatra', 'vajrayana-tantra'],
    primarySource: '3rd Karmapa Rangjung Dorje, Zab mo nang don; Rnam shes ye shes ’byed pa; De bzhin gshegs pa’i snying po bstan pa',
    recallAnchor: 'Rangjung Dorje = Eight Consciousnesses transform into Five Wisdoms via luminous Buddha-nature and subtle channels.',
  },
  {
    id: 'mikyo-dorje-shentong-defense',
    name: '8th Karmapa Mikyö Dorje’s Defense of Kagyu Shentong & Mahāmudrā',
    tier: 'Expert',
    subfield: 'kagyu-mahamudra-synthesis',
    definition:
      'The 8th Karmapa Mikyö Dorje’s (1507–1554) towering scholastic defense of Karma Kagyu Madhyamaka and Mahāmudrā in Dwags brgyud grub pa’i shing rta and Dbu ma gzhan stong smra ba’i srol, countering both Gelug Prāsaṅgika critiques and Sakya Paṇḍita’s dkar po chig thub charges.',
    intuitiveAnalogy:
      'Like a master constitutional scholar entering the supreme court to prove that intuitive contemplation actually embodies the deepest logic of Candrakīrti and Nāgārjuna.',
    mechanism:
      'Mikyö Dorje carefully distinguishes "Karma Kagyu Shentong" (or non-reified essence Mahāmudrā) from crude eternalism: in his Chariot of the Dakpo Siddhas, he uses Candrakīrti’s Madhyamakāvatāra to show that Tsongkhapa’s separation of "true existence" from "conventional existence" creates artificial dualism, while defending ordinary mind (tha mal shes pa) as empty-luminous Madhyamaka.',
    nuanceAndEdgeCases:
      'Mikyö Dorje is unusually nuanced on Shentong itself: in some works (like Chariot of the Dakpo Siddhas) he critiques rigid Dolpopa-style Shentong that treats ultimate wisdom as truly existent, while in other treatises he champions an apophatic "Kagyu Shentong" of inseparable emptiness-luminosity.',
    argueAndTeachPlaybook:
      'Beware of flattening Mikyö Dorje into a simple Dolpopa clone: he defends Kagyu essence-Mahāmudrā and Shentong hermeneutics while maintaining Nāgārjunian rigor against substantialism.',
    linkedConceptIds: ['rangjung-dorje-buddha-nature', 'padma-karpo-tha-mal-shes-pa'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta; Dbu ma gzhan stong smra ba’i srol',
    recallAnchor: 'Mikyö Dorje = defends Kagyu Mahāmudrā & nuanced Shentong against Gelug/Sakya critiques using Candrakīrti.',
  },
  {
    id: 'padma-karpo-tha-mal-shes-pa',
    name: 'Drukpa Padma Karpo’s Ordinary Mind (Tha mal gyi shes pa)',
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    definition:
      'The great Drukpa Kagyu polymath Kunkhyen Padma Karpo’s (1527–1592) codification of Mahāmudrā doctrine, defining "ordinary awareness" (tha mal gyi shes pa) as present, unfabricated wakefulness free from both grasping and contrived meditative suppression.',
    intuitiveAnalogy:
      'Like fresh spring water before anyone adds dye, sugar, or ice cubes—ordinary not because it is muddy, but because nothing artificial has been added to it.',
    mechanism:
      'Padma Karpo bridges Nāropa’s Six Dharmas, Indian Mahāmudrā dohās (Saraha, Maitrīpa), and Tibetan Madhyamaka, arguing that Maitrīpa’s amanasikāra ("non-mentation") is NOT Heshang Moheyan’s blank stupidity, because non-mentation means resting free of conceptual superimposition (a-manasikāra) *after* or *within* transcendent wisdom.',
    nuanceAndEdgeCases:
      'Notice the subtle etymological defense: Padma Karpo (and Maitrīpa’s commentators) explain *amanasikāra* not as "zero attention" (no-mind), but as "a-" signifying luminous emptiness (*a* as the seed of Prajñāpāramitā) joined with mindfulness.',
    argueAndTeachPlaybook:
      'Use Padma Karpo’s distinction between *ordinary* (uncontrived clear awareness) and *habitual/deluded* (ego-driven reactivity) to dispel the misconception that Mahāmudrā endorses lazy unmindfulness.',
    linkedConceptIds: ['sahaja-mahamudra', 'gampopa-sutra-mahamudra'],
    linkedSuiteIds: ['vajrayana-tantra', 'chan-and-zen-philosophy'],
    primarySource: 'Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar rgyal ba’i gan mdzod',
    recallAnchor: 'Padma Karpo: tha mal shes pa = uncontrived present awareness; Maitrīpa’s amanasikāra ≠ Moheyan blanking.',
  },
  {
    id: 'rime-nonsectarian-synthesis',
    name: 'Jamgön Kongtrul & the 19th-Century Rimé Ecumenical Movement',
    tier: 'Intermediate',
    subfield: 'kagyu-mahamudra-synthesis',
    definition:
      'The 19th-century Eastern Tibetan renaissance led in Kham by Jamyang Khyentse Wangpo (1820–1892), Jamgön Kongtrul Lodrö Tayé (1813–1899), and Chokgyur Lingpa, systematically collecting and harmonizing endangered Kagyu, Nyingma, Sakya, Jonang, and Gelug transmissions without erasing each school’s distinct dialectics.',
    intuitiveAnalogy:
      'Like a master conservator restoring a symphony hall and preserving each composer’s score in its original key rather than rewriting Mozart to sound like Beethoven.',
    mechanism:
      'In his encyclopedic Five Great Treasuries—especially Shes bya kun khyab (Treasury of Knowledge)—Jamgön Kongtrul maps Tibetan philosophy so that Rangtong serves as the analytical antidote to grasping while Shentong/Mahāmudrā/Dzogchen articulate the positive contemplative fruition of Buddha-nature.',
    nuanceAndEdgeCases:
      'Though Rimé was born partly as an intellectual counterpoint to Central Tibetan Gelug hegemony and preserved Jonang Shentong texts, true Rimé masters explicitly revered Tsongkhapa’s genius while resisting sectarian monopoly.',
    argueAndTeachPlaybook:
      'Stress that Rimé is *epistemic pluralism with lineage integrity*: recognizing different meditative and philosophical keys rather than flattening them into vague syncretism.',
    linkedConceptIds: ['mikyo-dorje-shentong-defense', 'mipham-nges-shes-sgron-me'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Jamgön Kongtrul Lodrö Tayé, Shes bya kun khyab (Treasury of Knowledge) & Ris med chos ’byung',
    recallAnchor: 'Rimé = Jamgön Kongtrul + Khyentse Wangpo preserving distinct Rangtong, Shentong, Mahāmudrā, and Dzogchen keys.',
  },

  // Subfield 7: nyingma-dzogchen-mipham
  {
    id: 'theg-pa-dgu-nine-vehicles',
    name: 'The Nine Vehicles (Theg pa dgu) & Menngagde Pinnacle',
    tier: 'Basic',
    subfield: 'nyingma-dzogchen-mipham',
    definition:
      'The Nyingma school’s nine-tiered classification of Buddhist soteriology: three Sūtra vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva), three Outer Tantras (Kriyā, Ubhaya, Yoga), and three Inner Tantras (Mahāyoga, Anuyoga, and Atiyoga/Dzogchen, itself subdivided into Mind, Space, and Pith-Instruction classes).',
    intuitiveAnalogy:
      'Like nine progressively higher viewpoints on the same mountain: lower trails rely on painstaking effort and conceptual purification, while the summit views the entire valley at once without effort.',
    mechanism:
      'Each vehicle is defined by its distinct view, meditation, conduct, and fruition: Mahāyoga works with generation-stage visualization and transformation, Anuyoga with completion-stage subtle channels and bliss-emptiness, and Atiyoga (Dzogchen)—especially Menngagde (Pith-Instruction Class)—with direct recognition of self-liberated rigpa beyond cause and effect.',
    nuanceAndEdgeCases:
      'Critics in the Sarma period questioned the Sanskrit authenticity of Inner Tantras (especially Guhyagarbha Tantra and the Seventeen Dzogchen Tantras); Rongzompa and Longchenpa mounted sweeping scriptural and philosophical defenses showing their continuity with Prajñāpāramitā and Madhyamaka.',
    argueAndTeachPlaybook:
      'Use the nine-vehicle staircase to clarify why Dzogchen does not "reject" ethics or Madhyamaka—it treats them as foundational rungs below direct non-conceptual Atiyoga.',
    linkedConceptIds: ['rigpa-vs-sems', 'ka-dag-primordial-purity'],
    linkedSuiteIds: ['vajrayana-tantra'],
    primarySource: 'Longchenpa, Theg mchog mdzod (Treasury of the Supreme Vehicle); Rongzompa, Dkon mchog ’grel',
    recallAnchor: 'Theg pa dgu = 3 Sūtra + 3 Outer Tantra + 3 Inner Tantra (Mahā-, Anu-, Atiyoga/Dzogchen).',
  },
  {
    id: 'ka-dag-primordial-purity',
    name: 'Ka dag (Primordial Purity) & Trekchö',
    tier: 'Intermediate',
    subfield: 'nyingma-dzogchen-mipham',
    definition:
      'The "alpha-pure" (ka dag) ontological dimension of the Dzogchen Ground: the fact that all phenomena and awareness itself are primordially empty of intrinsic establishment, unstained by delusion from the very beginning—realized contemplatively through Breakthrough (khregs chod / Trekchö).',
    intuitiveAnalogy:
      'Like gold that never actually turned into lead even when covered in mud; washing away the mud does not manufacture purity, it reveals alpha-purity.',
    mechanism:
      'In Longchenpa’s Seven Treasuries, ka dag corresponds to the essence (ngo bo) of the Ground and to Nāgārjunian emptiness; however, unlike analytical Madhyamaka inference that arrives at emptiness through negation, Trekchö ("cutting through solidity") lets thoughts self-liberate immediately upon arising within open rigpa.',
    nuanceAndEdgeCases:
      'Longchenpa insists ka dag is never mere blank nothingness (chad stong): ka dag emptiness is always indivisible from lhun grub spontaneous luminosity.',
    argueAndTeachPlaybook:
      'Show students why Nyingmapas say "Madhyamaka and Dzogchen agree on ka dag": both affirm primordial emptiness of essence, differing mainly in how directly rigpa accesses it.',
    linkedConceptIds: ['rigpa-vs-sems', 'lhun-grub-spontaneous-presence'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'vajrayana-tantra'],
    primarySource: 'Longchenpa, Gnas lugs mdzod (Treasury of the Abiding Mode) & Tshig don mdzod',
    recallAnchor: 'Ka dag = primordial emptiness/purity of the Ground, realized through Trekchö self-liberation.',
  },
  {
    id: 'lhun-grub-spontaneous-presence',
    name: 'Lhun grub (Spontaneous Presence) & Tögal',
    tier: 'Advanced',
    subfield: 'nyingma-dzogchen-mipham',
    definition:
      'The dynamic, luminous, uncontrived perfection (lhun grub) of the Dzogchen Ground—rich with the potential for all Buddha-kāyas, lights, and appearances without karmic fabrication—cultivated directly in Direct Crossing (thod rgal / Tögal) visionary praxis.',
    intuitiveAnalogy:
      'Like a flawless crystal sphere that effortlessly refracts rainbows when sunlight strikes it, without having to calculate or assemble colors piece by piece.',
    mechanism:
      'While ka dag accounts for emptiness, lhun grub explains why appearances, wisdom-radiance (gdangs), and saṃsāra/nirvāṇa manifest at all: the Ground’s nature (rang bzhin) is spontaneously radiant, giving rise to the Four Visions of Tögal culminating in the Rainbow Body (’ja’ lus) when karmic perception dissolves back into pure light.',
    nuanceAndEdgeCases:
      'Critics worry that lhun grub sounds like a Hindu emanationist cosmogony (Brahman projecting the world). Longchenpa forestalls this by insisting lhun grub appearances are like dreams or crystal reflections—devoid of real production or intrinsic substance (ka dag).',
    argueAndTeachPlaybook:
      'Always pair ka dag and lhun grub as inseparable twins: ka dag prevents lhun grub from becoming eternalist creationism; lhun grub prevents ka dag from becoming sterile nihilism.',
    linkedConceptIds: ['ka-dag-primordial-purity', 'gzhi-triune-ground-ontology'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'vajrayana-tantra'],
    primarySource: 'Longchenpa, Tshig don mdzod (Treasury of Words and Meanings, Ch. 1–4) & Chos dbyings mdzod',
    recallAnchor: 'Lhun grub = effortless radiant potential of the Ground (Tögal), inseparable from ka dag emptiness.',
  },
  {
    id: 'gzhi-triune-ground-ontology',
    name: 'The Triune Ground (Gzhi): Ngo bo, Rang bzhin, Thugs rje',
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    definition:
      'Longchenpa’s ontological architecture of the Ground of Being (gzhi) across three inseparable facets: empty Essence (ngo bo = ka dag), luminous Nature (rang bzhin = lhun grub), and pervasive Compassionate Responsiveness (thugs rje = kun khyab rig pa), mirroring the Three Kāyas.',
    intuitiveAnalogy:
      'Like a mirror whose clear openness is its essence (Dharmakāya), whose reflective capacity is its nature (Sambhogakāya), and whose impartial reflection of every image is its responsiveness (Nirmāṇakāya).',
    mechanism:
      'In Chos dbyings mdzod and Tshig don mdzod, Longchenpa explains how sentient beings and Buddhas share the identical Ground (gzhi): when the Ground’s spontaneous display is *recognized* as one’s own radiance (rang snang), nirvāṇa unfolds; when it is *unrecognized* (ma rig pa) and reified as external objects, saṃsāra bifurcates into subject and object.',
    nuanceAndEdgeCases:
      'Unlike Dolpopa’s sharp ontological wall between impure conditioned phenomena and pure eternal Dharmadhātu, Longchenpa treats saṃsāra itself as an illusory, un-arisen display of the Ground’s compassionate energy—empty even while appearing.',
    argueAndTeachPlaybook:
      'Use the mirror triad (openness / reflectivity / reflection) to show how Dzogchen explains the origin of ignorance without positing a fall from grace or a substantial Creator.',
    linkedConceptIds: ['ka-dag-primordial-purity', 'lhun-grub-spontaneous-presence'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chinese-buddhist-schools'],
    primarySource: 'Longchenpa, Chos dbyings mdzod (Treasury of the Basic Space of Phenomena) & Tshig don mdzod Ch. 1',
    recallAnchor: 'Gzhi triad: Ngo bo (empty Dharmakāya) + Rang bzhin (luminous Sambhogakāya) + Thugs rje (responsive Nirmāṇakāya).',
  },
  {
    id: 'mipham-nges-shes-sgron-me',
    name: 'Ju Mipham’s Beacon of Certainty (Nges shes sgron me)',
    tier: 'Expert',
    subfield: 'nyingma-dzogchen-mipham',
    definition:
      'Ju Mipham Gyatso’s (1846–1912) dazzling seven-question philosophical masterpiece Nges shes rin po che’i sgron me, reconciling Gelug analytical rigor with Nyingma Dzogchen by unifying the Two Truths, defending conventional svasaṃvedana, and distinguishing conceptual med dgag from non-conceptual coalescent wisdom.',
    intuitiveAnalogy:
      'Like a master watchmaker showing that the precision gears of Tsongkhapa’s logic and the luminous dial of Longchenpa’s rigpa belong to the exact same timepiece.',
    mechanism:
      'Across seven questions, Mipham argues that (1) Madhyamaka view is *neither* pure negation nor positive substance, but emptiness-appearance coalescence (zung ’jug); (2) Tsongkhapa’s "non-affirming negation" (med dgag) is a vital *provisional* conceptual step (rnam grangs pa’i don dam) that must yield to non-conceptual wisdom (rnam grangs ma yin pa’i don dam); and (3) Dzogchen’s rigpa and Candrakīrti’s emptiness converge at the summit of the Two Truths.',
    nuanceAndEdgeCases:
      'Mipham’s commentary on Śāntarakṣita’s Madhyamakālaṃkāra sparked fierce 20th-century exchanges with Gelug scholars (such as Trehor Drakpa and Pari Lobzang Rabsal), demonstrating Mipham’s rare fluency in both Prāsaṅgika dialectics and Tantric/Dzogchen hermeneutics.',
    argueAndTeachPlaybook:
      'Use Mipham’s Question 1 ("Is the Madhyamaka view a non-affirming or affirming negation?") to synthesize the entire Gelug vs. Non-Gelug debate in one luminous session.',
    linkedConceptIds: ['med-dgag-non-affirming-negation', 'spros-bral-four-extremes', 'refutation-of-svasamvedana'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'tathagatagarbha-synthesis'],
    primarySource: 'Ju Mipham Gyatso, Nges shes rin po che’i sgron me (Beacon of Certainty, Questions 1–7)',
    recallAnchor: 'Beacon of Certainty = med dgag as provisional conceptual ladder leading into coalescent rigpa beyond extremes.',
  },
];
