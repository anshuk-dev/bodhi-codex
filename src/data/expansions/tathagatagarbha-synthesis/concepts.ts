import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Aṅguttara Nikāya 1.49–52 (Pabhassara Sutta — naturally radiant mind defiled by adventitious stains)',
  'Tathāgatagarbha Sūtra (T666 tr. Buddhabhadra; T667 tr. Amoghavajra — the nine similes of Buddha-matrix)',
  'Anūnatvāpūrṇatvanirdeśa Parivarta (T668 — "Neither Increase Nor Decrease" Sūtra on sattvadhātu = dharmakāya)',
  'Mahāyāna Mahāparinirvāṇa Sūtra (T374 tr. Dharmakṣema, Northern 40-fascicle; T376 tr. Faxian, Southern 6-fascicle)',
  'Aṅgulimālīya Sūtra (T120 — affirmative tathāgatagarbha polemics against negative emptiness literalism)',
  'Śāntarakṣita, Tattvasaṃgraha (Compendium of Principles) with Kamalaśīla’s Tattvasaṃgrahapañjikā',
  'Jñānagarbha, Satyadvayavibhaṅga (Differentiation of the Two Truths — Svātantrika antecedent to Śāntarakṣita)',
  'Kamalaśīla, Madhyamakāloka (Illumination of the Middle Way — refuting Chittamātra ultimacy and establishing niḥsvabhāvatā)',
  'Wang Xi, Dunwu dacheng zhengli jue (頓悟大乘正理決, Pelliot chinois 4646 — Dunhuang dossier of Heshang Moheyan’s Samye debate)',
  'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho (Mountain Doctrine: Ocean of Definitive Meaning — Jonang gzhan stong synthesis)',
  'Mipham Jamyang Namgyal Gyatso, dBu ma rgyan gyi rnam bshad (Commentary on Śāntarakṣita’s Madhyamakālaṃkāra)',
  'Hakamaya Noriaki, Hongaku shisō hihan (1989) & Matsumoto Shirō, Engi to kū (1989) — Critical Buddhism manifestos; Sallie B. King, Buddha Nature (1991)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'prabhasvaracitta-and-early-tgs',
    name: 'Prabhāsvaracitta Antecedents & Early Tathāgatagarbha Sūtra',
    summary:
      'Traces the canonical seedbed of Buddha-nature in the Pāli Aṅguttara Nikāya (AN 1.49–52) and Mahāsāṃghika theories of the naturally luminous mind (prakṛtiprabhāsvaracitta), culminating in the earliest dedicated scripture of the tradition, the Tathāgatagarbha Sūtra (3rd century CE), and its nine vivid parables of hidden nobility.',
    coreTension:
      'Does calling the mind "naturally radiant" (pabhassara / prakṛtiprabhāsvara) posit an invariant metaphysical substance beneath impermanent mental events, or merely affirm the structural purity and transformability of awareness once adventitious afflictions (āgantuka-upakleśa) cease?',
    whyOftenOverlooked:
      'Readers often treat Tathāgatagarbha as a late, crypto-Hindu departure from early Buddhism, missing both its pre-Mahāyāna Nikāya/Mahāsāṃghika pedigree and the early sūtra’s predominantly metaphorical, non-systematic character.',
  },
  {
    id: 'srimaladevi-and-ekayana',
    name: 'Śrīmālādevī Siṃhanāda Sūtra & Ekayāna Soteriology',
    summary:
      'Examines the doctrinal pivot from narrative similes to formal soteriology in the Śrīmālādevīsiṃhanādasūtra and the Mahāparinirvāṇa Mahāsūtra: the twin taxonomy of empty (śūnya) and non-empty (aśūnya) Buddha-embryo, the four guṇapāramitās of nirvāṇa (permanence, bliss, self, purity), Ekayāna universalism, and the heated icchantika controversy.',
    coreTension:
      'How can a Mahāyāna sūtra affirm nitya, sukha, ātman, and śubha as "perfections" (guṇapāramitās) without collapsing the foundational Buddhist triad of anitya, duḥkha, and anātman?',
    whyOftenOverlooked:
      'The four guṇapāramitās are frequently misquoted as a reversal of anātman in saṃsāra, obscuring Queen Śrīmālā’s precise rule that these four predicates apply strictly to the unconditioned Dharmakāya as an antidote to projecting them onto conditioned existence.',
  },
  {
    id: 'ratnagotravibhaga-systematics',
    name: 'Ratnagotravibhāga (Uttaratantraśāstra) Systematics',
    summary:
      'Analyzes the crowning Indian treatise of the Tathāgatagarbha lineage—the Ratnagotravibhāga (Uttaratantraśāstra)—which systematizes Buddha-nature across seven adamantine points (vajrapadas), three analytical reasons for universal garbha, the distinction between stained (samalā) and stainless (nirmalā) Thusness, and five pedagogical reasons why Buddha-nature is taught after Prajñāpāramitā.',
    coreTension:
      'If Thusness (tathatā) is unconditioned and unchanging, how can the RGV distinguish between "Thusness with stains" (samalā tathatā) in sentient beings and "stainless Thusness" (nirmalā tathatā) in Buddhas without implying real ontological transformation of the absolute?',
    whyOftenOverlooked:
      'Because RGV is claimed by both Tibetan Shentong (extrinsic emptiness) and Rangtong (intrinsic emptiness) commentators, students often miss its own internal Madhyamaka safeguard (RGV 1.154–155) that nothing is added or removed.',
  },
  {
    id: 'lankavatara-and-awakening-of-faith',
    name: 'Laṅkāvatāra Sūtra & Awakening of Faith (Dasheng Qixinlun) Synthesis',
    summary:
      'Explores the grand architectural merger of Tathāgatagarbha soteriology with Yogācāra consciousness theory (ālayavijñāna): the Laṅkāvatāra’s cautious equating of garbha with ālayavijñāna as an upāya against fear of emptiness, and the Awakening of Faith’s (Dasheng Qixinlun) East Asian paradigm of "One Mind, Two Gateways" (Thusness and Arising-and-Ceasing) driven by mutual perfuming (vāsanā).',
    coreTension:
      'In classical Yogācāra (Asaṅga/Vasubandhu), the ālayavijñāna is conditioned, karmically neutral, and extinguished at Buddhahood; how can it be fused with an unconditioned, luminous tathāgatagarbha without creating a logical contradiction between conditioned flux and unconditioned purity?',
    whyOftenOverlooked:
      'Western surveys often treat the Awakening of Faith as an authentic Indian treatise by Aśvaghoṣa or dismiss it out of hand, overlooking how its "One Mind, Two Gateways" and benjue/shijue architecture transformed almost the entire East Asian Mahāyāna canon.',
  },
  {
    id: 'santarakshita-yogacara-svatantrika',
    name: 'Śāntarakṣita’s Yogācāra–Svātantrika–Madhyamaka',
    summary:
      'Reconstructs Śāntarakṣita’s eighth-century Nālandā grand synthesis in the Madhyamakālaṃkāra and Tattvasaṃgraha: deploying Dharmakīrtian pramāṇa and Yogācāra cittamātra (non-dual reflexive awareness, svasaṃvedana) as the finest account of conventional reality (saṃvṛti), only to dissolve even non-dual consciousness under the ultimate Madhyamaka razor of "neither one nor many" (ekānekaviyoga).',
    coreTension:
      'Why does Śāntarakṣita adopt Yogācāra idealism conventionally rather than Sautrāntika external-atom realism (like Bhāviveka), yet refuse to grant non-dual mind ultimate svabhāva?',
    whyOftenOverlooked:
      'Doxographical summaries often flatten Śāntarakṣita into a "compromise eclectic," missing the rigorous dialectical hierarchy where Yogācāra refutes atomism before Madhyamaka refutes Yogācāra’s own singular-plurality coherence.',
  },
  {
    id: 'kamalasila-bhavanakrama-samye',
    name: 'Kamalaśīla’s Bhāvanākrama & the Samye / Lhasa Debate',
    summary:
      'Covers Kamalaśīla’s three Bhāvanākrama manuals and the historic 792–794 CE Samye Debate in imperial Tibet between Indian gradualism (krama) and Chinese Chan simultaneism (Heshang Moheyan): whether non-conceptual gnosis (nirvikalpa-jñāna) arises by halting all mentation (amanasikāra) or through rigorous analytical discernment (bhūtapratyavekṣā) paired with compassionate upāya.',
    coreTension:
      'Since ultimate awakening is non-conceptual (nirvikalpa), why does Kamalaśīla insist that abandoning conceptual analysis and virtuous deeds prematurely traps the meditator in passive torpor rather than liberation?',
    whyOftenOverlooked:
      'Later Tibetan polemics caricature Moheyan as an anti-ethical nihilist, while Dunhuang Chinese records (Wang Xi’s Zhengli jue) reveal a far more subtle Chan position invoking Vimalakīrti and Laṅkāvatāra—making the debate a genuine philosophical watershed.',
  },
  {
    id: 'critical-buddhism-controversy',
    name: 'Critical Buddhism (Hihan Bukkyō) & Hermeneutic Debates',
    summary:
      'Examines the late twentieth-century Komazawa University controversy sparked by Hakamaya Noriaki and Matsumoto Shirō, who charged that Tathāgatagarbha, dhātuvāda ("locus-monism"), and Japanese hongaku (original enlightenment) thought betray pratītyasamutpāda and anātman—alongside philosophical rejoinders from Sallie B. King, D.S. Ruegg, and Tibetan Rangtong/Shentong hermeneutics.',
    coreTension:
      'Is Tathāgatagarbha an ontological "essence-ground" (dhātuvāda) incompatible with dependent origination, or a non-substantialist, relational soteriology whose ontological grammar was misread through Advaita Vedānta or later East Asian essentialisms?',
    whyOftenOverlooked:
      'Students often reduce Critical Buddhism to mere sectarian polemics inside Sōtō Zen, missing its razor-sharp logical distinction between generative monism (locus → super-locus) and non-foundational dependent co-arising.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Prakṛtiprabhāsvaracitta',
    transliteration: 'प्रकृतिप्रभास्वरचित्त (Prakṛtiprabhāsvaracitta)',
    tradition: 'Mahāsāṃghika / Tathāgatagarbha',
    meaning: 'Mind as luminous by its very nature/constitution, whose defilements are purely adventitious (āgantuka) rather than intrinsic.',
    source: 'AN 1.49–52 (Pāli pabhassara); Mahāsāṃghika Śāriputrābhidharma / Vasumitra’s Samayabhedoparacanacakra',
    contrastTerm: 'Āgantukopakleśa (adventitious stains)',
    teachingCue: 'Explain that luminosity does not mean an eternal soul-substance, but the non-intrinsic character of greed, hatred, and delusion.',
  },
  {
    term: 'Āgantukakleśa',
    transliteration: 'आगन्तुकक्लेश (Āgantukakleśa)',
    tradition: 'Nikāya / Tathāgatagarbha / Yogācāra',
    meaning: 'Adventitious or "visiting" afflictions—defilements that arrive contingently and do not belong to the fundamental nature of awareness.',
    source: 'AN 1.49–52; Ratnagotravibhāga 1.55–66; Śrīmālādevīsiṃhanādasūtra',
    contrastTerm: 'Prakṛtiviśuddha (naturally pure)',
    teachingCue: 'Like clouds obscuring the sky or dirt coating gold: removable precisely because they are not the gold’s essence.',
  },
  {
    term: 'Śūnya-garbha vs. Aśūnya-garbha',
    transliteration: 'शून्यगर्भ / अशून्यगर्भ',
    tradition: 'Śrīmālādevī / Tathāgatagarbha',
    meaning: 'The twin semantic polarity of Buddha-embryo: empty (śūnya) of all separable kleśa-sheaths, yet non-empty (aśūnya) of inseparable Buddha-qualities.',
    source: 'Śrīmālādevīsiṃhanādasūtra (T353); Ratnagotravibhāga 1.154–155',
    contrastTerm: 'Sarvaśūnyatā-grāha (nihilistic misreading of emptiness)',
    teachingCue: 'Crucial rule: "empty" refers to what is absent (stains); "non-empty" refers to what is inseparable (awakened capacities), not a concrete soul-thing.',
  },
  {
    term: 'Guṇapāramitā (Four Perfections)',
    transliteration: 'गुणपारमिता (Nitya, Sukha, Ātman, Śubha)',
    tradition: 'Śrīmālādevī / Mahāparinirvāṇa Sūtra',
    meaning: 'The four transcendent perfections of Dharmakāya/Nirvāṇa—Permanence, Bliss, Self-sovereignty, and Purity—taught as the corrective antidote to worldly inversions.',
    source: 'Śrīmālādevīsiṃhanādasūtra; Mahāparinirvāṇa Sūtra (T374)',
    contrastTerm: 'Caturviparyāsa (four perverse inversions applied to saṃsāra)',
    teachingCue: 'Never confuse nirvāṇic guṇapāramitā (unconditioned Dharmakāya) with projecting ātman/nitya onto the five conditioned aggregates.',
  },
  {
    term: 'Icchantika',
    transliteration: 'इच्छन्तिक (Icchantika / 一闡提 Yichanti)',
    tradition: 'Mahāparinirvāṇa Sūtra / East Asian Yogācāra',
    meaning: 'Literally "one given over to worldly desires" or "one lacking roots of faith"; a class of seemingly incorrigible beings whose eligibility for Buddhahood sparked fierce canonical debate.',
    source: 'Mahāparinirvāṇa Sūtra (T376 Faxian vs. T374 Dharmakṣema); Laṅkāvatārasūtra (bodhisattva-icchantika vs. severed-roots icchantika)',
    contrastTerm: 'Ekayāna universalism (all sentient beings attain Buddhahood)',
    teachingCue: 'Highlight Faxian’s 6-fascicle exclusion vs. Dharmakṣema’s 40-fascicle inclusion—and Daosheng’s daring intuition before Dharmakṣema’s text arrived in Jiankang.',
  },
  {
    term: 'Avidyāvāsabhūmi',
    transliteration: 'अविद्यावासभूमि (Avidyāvāsabhūmi)',
    tradition: 'Śrīmālādevīsiṃhanādasūtra',
    meaning: 'The "entrenchment" or latent ground of fundamental nescience—deeper than the four active kleśa-stages—which only the Tathāgata’s wisdom completely eradicates.',
    source: 'Śrīmālādevīsiṃhanādasūtra (T353)',
    contrastTerm: 'Caturvidha-kleśa-bhūmi (four manifest/secondary affliction stages)',
    teachingCue: 'Explains why Arhats still retain subtle cognitive-existential ignorance and must enter the One Vehicle to reach full Buddhahood.',
  },
  {
    term: 'Vajrapada (Seven Adamantine Points)',
    transliteration: 'वज्रपद (Saptavajrapada)',
    tradition: 'Ratnagotravibhāga',
    meaning: 'The seven unshakeable topical pillars organizing the Ratnagotravibhāga: Buddha, Dharma, Saṅgha, Dhātu (embryo), Bodhi, Guṇa (qualities), and Karman (enlightened activity).',
    source: 'Ratnagotravibhāga 1.1–4',
    contrastTerm: 'Skandha–āyatana–dhātu Abhidharma taxonomy',
    teachingCue: 'The first three are the Three Jewels (effects); the fourth (Dhātu) is the causal matrix; the last three are realization, attributes, and spontaneous activity.',
  },
  {
    term: 'Samalā Tathatā vs. Nirmalā Tathatā',
    transliteration: 'समला तथता / निर्मला तथता',
    tradition: 'Ratnagotravibhāga',
    meaning: 'Thusness accompanied by adventitious stains (= tathāgatagarbha in sentient beings) versus Thusness completely freed of stains (= dharmakāya in Buddhas).',
    source: 'Ratnagotravibhāga 1.24–25, 1.47',
    contrastTerm: 'Vastu-bheda (real ontological division between two absolutes)',
    teachingCue: 'Analogy: water inside an earthen pot vs. water in the open ocean—the wetness (tathatā) is identical, only the container/stains differ.',
  },
  {
    term: 'Gotra (Buddha-lineage)',
    transliteration: 'गोत्र (Gotra / Rigs)',
    tradition: 'Ratnagotravibhāga / Yogācāra',
    meaning: 'Spiritual lineage, disposition, or potentiality for awakening; divided in RGV into naturally abiding lineage (prakṛtistha-gotra) and cultivated/nourished lineage (samudānīta-gotra).',
    source: 'Ratnagotravibhāga 1.149–152; Bodhisattvabhūmi; Abhisamayālaṃkāra',
    contrastTerm: 'Pañca-gotra (five-lineage exclusion theory in Xuanzang’s Faxiang Yogācāra)',
    teachingCue: 'RGV universalizes prakṛtistha-gotra to all beings, opposing the Faxiang/Yogācāra doctrine that agotra beings can never attain Buddhahood.',
  },
  {
    term: 'Yixin Ermen (One Mind, Two Gateways)',
    transliteration: '一心二門 (Yīxīn Èrmén)',
    tradition: 'Dasheng Qixinlun (Awakening of Faith)',
    meaning: 'The structural thesis that the One Mind of sentient beings opens into two inseparable gateways: Mind as Thusness (xin zhenru men) and Mind as Arising-and-Ceasing (xin shengmie men).',
    source: 'Dasheng Qixinlun (T1666)',
    contrastTerm: 'Dualism of two separate minds (pure vs. impure)',
    teachingCue: 'Compare water (wetness = Thusness) and waves (motion driven by wind of ignorance = Arising-and-Ceasing).',
  },
  {
    term: 'Benjue vs. Shijue',
    transliteration: '本覺 / 始覺 (Benjue / Shijue; Jp. Hongaku / Shikaku)',
    tradition: 'Dasheng Qixinlun / East Asian Buddhism',
    meaning: 'Original/inherent enlightenment (benjue, the timeless luminous capacity of Mind) contrasted with actualized/incipient enlightenment (shijue, the temporal process of awakening through practice).',
    source: 'Dasheng Qixinlun (T1666)',
    contrastTerm: 'Bujue (non-enlightenment / ignorance)',
    teachingCue: 'In Qixinlun, full shijue does not create something new—it discovers itself to be non-different from benjue.',
  },
  {
    term: 'Vāsanā (Mutual Perfuming / Xunxi)',
    transliteration: 'वासना (Vāsanā / 熏習 Xūnxí)',
    tradition: 'Dasheng Qixinlun / Yogācāra',
    meaning: 'Karmic or soteriological "perfuming" whereby ignorance perfumes Thusness to generate saṃsāric appearances, while Thusness internally perfumes ignorance to spark bodhicitta and disgust with suffering.',
    source: 'Dasheng Qixinlun (T1666)',
    contrastTerm: 'One-way defilement without innate liberating impulse',
    teachingCue: 'Like pure cloth absorbing smoke (defilement) yet also releasing its native scent when washed—explaining why liberation is possible at all.',
  },
  {
    term: 'Svasaṃvedana / Svasaṃvitti',
    transliteration: 'स्वसंवेदन / स्वसंवित्ति (Rang rig)',
    tradition: 'Dignāga–Dharmakīrti / Śāntarakṣita',
    meaning: 'Reflexive self-awareness: consciousness illuminates itself directly at the moment of cognition, like a lamp lighting itself without needing a second lamp.',
    source: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 16–18; Dignāga, Pramāṇasamuccaya 1.9–11',
    contrastTerm: 'Prāsaṅgika rejection of svasaṃvedana (Candrakīrti, MAv 6.72–77; Śāntideva, BCA 9.18–25)',
    teachingCue: 'Śāntarakṣita uses svasaṃvedana to define the very mark of consciousness conventionally, while Prāsaṅgikas reject it even conventionally.',
  },
  {
    term: 'Ekānekaviyoga',
    transliteration: 'एकानेकवियोग (gCig du bral)',
    tradition: 'Yogācāra–Svātantrika–Madhyamaka',
    meaning: 'The "neither one nor many" inference: any putative intrinsically real entity must be either truly singular (partless) or truly plural (composed of truly singular parts); failing both, it lacks svabhāva.',
    source: 'Śāntarakṣita, Madhyamakālaṃkāra v. 1; Śrīmālā/Laṅkā antecedents & Śrīgupta’s Tattvāvatāravṛtti',
    contrastTerm: 'Catuṣkoṭi / Vajrakaṇa (diamond-sliver causal refutation)',
    teachingCue: 'Show how one sweeping mereological dilemma dissolves both Vaibhāṣika atoms AND Yogācāra partless conscious moments.',
  },
  {
    term: 'Svatantrānumāna',
    transliteration: 'स्वतन्त्रानुमान (Rang rgyud rjes dpag)',
    tradition: 'Svātantrika–Madhyamaka',
    meaning: 'Autonomous syllogistic inference in which proponent and opponent share a commonly appearing conventional subject-locus (dharmin) grounded by pramāṇa.',
    source: 'Bhāviveka, Prajñāpradīpa; Śāntarakṣita, Madhyamakālaṃkāra; Kamalaśīla, Madhyamakāloka',
    contrastTerm: 'Prasaṅga (reductio ad absurdum relying solely on opponent’s premises)',
    teachingCue: 'Explain how sharing a conventional subject without reifying it allows Śāntarakṣita to engage Nyāya, Mīmāṃsā, and Vaibhāṣika logicians constructively.',
  },
  {
    term: 'Satyākāra vs. Alīkākāra',
    transliteration: 'सत्याकार / अलीकाकार',
    tradition: 'Yogācāra–Madhyamaka',
    meaning: 'Debate within Yogācāra over whether perceptual appearances (ākāra) in consciousness are real features of mind (Satyākāra, e.g., Śāntarakṣita’s conventional model) or false/illusory overlays on pure awareness (Alīkākāra).',
    source: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 46–60; Ratnākaraśānti vs. Jñānaśrīmitra',
    contrastTerm: 'Bāhyārthavāda (external-object realism)',
    teachingCue: 'Śāntarakṣita uses the Satyākāra/Alīkākāra dilemma inside Madhyamakālaṃkāra to prove that even Yogācāra consciousness fails the "one or many" test.',
  },
  {
    term: 'Bhūtapratyavekṣā',
    transliteration: 'भूतप्रत्यवेक्षा (Yang dag par so sor rtog pa)',
    tradition: 'Kamalaśīla / Bhāvanākrama',
    meaning: 'Correct analytical discernment of reality—investigating the emptiness of phenomena through wisdom (prajñā) as the indispensable catalyst for non-conceptual gnosis.',
    source: 'Kamalaśīla, Bhāvanākrama I–III; Kāśyapaparivarta fire-sticks simile',
    contrastTerm: 'Amanasikāra / Acintanā (blank cessation of all mental attention)',
    teachingCue: 'Like two sticks rubbed together producing fire that then consumes the sticks themselves: analytical thought ignites the wisdom that transcends conceptuality.',
  },
  {
    term: 'Yugapad vs. Krama (Sudden vs. Gradual)',
    transliteration: 'युगपद् / क्रम (Tib. sTon mun / Tsen men; Ch. Dun / Jian 頓/漸)',
    tradition: 'Samye Debate / Chan–Tibetan Polemics',
    meaning: 'Simultaneist entry into awakening by immediate cessation of conceptualization (Heshang Moheyan) versus gradual cultivation of six pāramitās, śamatha, and analytical vipaśyanā (Kamalaśīla).',
    source: 'Kamalaśīla, Bhāvanākrama III; Wang Xi, Dunwu dacheng zhengli jue; sBa bzhed',
    contrastTerm: 'Ekayāna vs. Triyāna',
    teachingCue: 'Both sides affirmed non-conceptual gnosis as the goal; the clash concerned whether analytical prajñā and ethical upāya are essential causes or mere hindrances.',
  },
  {
    term: 'Dhātuvāda',
    transliteration: 'धातुवाद (Dhātuvāda)',
    tradition: 'Critical Buddhism (Matsumoto Shirō)',
    meaning: 'Matsumoto’s coinage for "locus-monism": a metaphysical structure in which a single, real, unconditioned substratum (locus/dhātu) serves as the generative ground of plural phenomena (super-locus).',
    source: 'Matsumoto Shirō, Engi to kū (1989); Pruning the Bodhi Tree (1997)',
    contrastTerm: 'Pratītyasamutpāda (non-foundational dependent co-arising)',
    teachingCue: 'Notice Matsumoto’s structural diagram: L (singular real ground) → S (plural derivative appearances), which he equates with Advaita Brahman–māyā.',
  },
  {
    term: 'Rang stong vs. gZhan stong (Rangtong vs. Shentong)',
    transliteration: 'རང་སྟོང་ / གཞན་སྟོང་ (Svabhāva-śūnyatā vs. Para-śūnyatā)',
    tradition: 'Tibetan Scholasticism (Tsongkhapa vs. Dolpopa)',
    meaning: 'Intrinsic emptiness (every phenomenon, including Buddha-nature, is empty of its own inherent existence) versus extrinsic emptiness (ultimate luminous Buddha-nature is empty only of adventitious stains, not of its own supreme qualities).',
    source: 'Dolpopa, Mountain Doctrine; Tsongkhapa, Legs bshad snying po; Mipham, Madhyamakālaṃkāra commentary',
    contrastTerm: 'Tathāgatagarbha as neyārtha vs. nītārtha',
    teachingCue: 'Frames the entire Tibetan reception of Ratnagotravibhāga: is RGV’s aśūnya-garbha a provisional pedagogy (Gelug) or definitive non-dual gnosis (Jonang/Nyingma/Kagyu)?',
  },
];

export const addedConcepts: CoreConcept[] = [
  // 1. prabhasvaracitta-and-early-tgs (5 added)
  {
    id: 'nikaya-pabhassara-citta',
    name: 'Aṅguttara Nikāya’s Pabhassara Citta (AN 1.49–52)',
    tier: 'Basic',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'A brief canonical pericope in which the Buddha declares that the mind (citta) is naturally radiant (pabhassara), defiled by adventitious corruptions (āgantukehi upakkilesehi), and freed when those corruptions depart—yet the untaught worldling does not understand this, so there is no mental cultivation (cittabhāvanā) for them.',
    intuitiveAnalogy:
      'Think of a clear mountain stream temporarily clouded by stirred-up silt from a passing storm: the mud is real enough to block visibility, yet muddiness is not water’s chemical nature.',
    mechanism:
      'Separates the functional capacity of awareness from temporary emotional-cognitive distortions (rāga, dosa, moha), grounding the possibility of liberation in the structural removability of defilements.',
    nuanceAndEdgeCases:
      'Theravāda commentator Buddhaghosa (Manorathapūraṇī) restricts pabhassara citta to the passive subconscious bhavaṅga-citta so it does not become an eternal Ātman; by contrast, Mahāsāṃghika and Mahāyāna traditions elevate it into a dynamic soteriological principle.',
    argueAndTeachPlaybook:
      'In seminar debates, cite AN 1.49–52 immediately whenever someone claims Buddha-nature has zero early Nikāya precedent, while noting Bhikkhu Anālayo’s caution that the Pāli text treats radiance ethically/meditatively rather than cosmologically.',
    linkedConceptIds: ['mahasamghika-luminosity', 'tgs-nine-similes', 'adventitious-stains-logic'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'theravada-abhidhamma'],
    primarySource: 'Aṅguttara Nikāya 1.49–52 (Ekakanipāta, Accharāsaṅghātavagga)',
    recallAnchor: 'AN 1.49–52: Pabhassara mind + āgantuka stains → possibility of cittabhāvanā.',
  },
  {
    id: 'mahasamghika-luminosity',
    name: 'Mahāsāṃghika Prakṛtiprabhāsvaracitta',
    tier: 'Intermediate',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'The early sectarian doctrine attributed to the Mahāsāṃghikas (and Vibhajyavādins) in Vasumitra’s Samayabhedoparacanacakra and the Śāriputrābhidharma that the fundamental nature of mind is intrinsically pure and luminous, unaffected in its essence by adventitious defilements.',
    intuitiveAnalogy:
      'Like a mirror whose reflective capacity remains intact even while covered in dust—wiping the glass reveals clarity rather than manufacturing reflection from scratch.',
    mechanism:
      'Provides the Abhidharma bridge between Nikāya statements on pabhassara citta and Mahāyāna Tathāgatagarbha: while Sarvāstivāda Vaibhāṣikas rejected intrinsic purity of defiled moments (arguing a defiled citta is intrinsically associated with kleśa), Mahāsāṃghikas preserved an underlying luminous ground.',
    nuanceAndEdgeCases:
      'Sarvāstivāda critics in the Mahāvibhāṣā objected that if citta were intrinsically pure, defiled mind-moments could not coexist with kleśas; Mahāsāṃghikas answered by distinguishing fundamental mind-nature from transient mental factors (caitasika).',
    argueAndTeachPlaybook:
      'Use this dispute to demonstrate how Tathāgatagarbha emerged from genuine intra-Buddhist Abhidharma disagreements over karmic continuity and mental transformation, not from external Vedāntic borrowing.',
    linkedConceptIds: ['nikaya-pabhassara-citta', 'adventitious-stains-logic'],
    linkedSuiteIds: ['early-sectarianism', 'sarvastivada-vaibhasika'],
    primarySource: 'Vasumitra, Samayabhedoparacanacakra (T2031); Abhidharmamahāvibhāṣā (T1545)',
    recallAnchor: 'Mahāsāṃghika vs. Sarvāstivāda: is mind intrinsically pure beneath kleśas?',
  },
  {
    id: 'tgs-nine-similes',
    name: 'The Nine Similes of the Tathāgatagarbha Sūtra',
    tier: 'Basic',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'The nine parables in the Tathāgatagarbha Sūtra (T666/T667) illustrating how fully formed Buddha-wisdom abides concealed within defiled sentient beings: (1) Buddha inside a wilted lotus, (2) honey surrounded by bees, (3) grain inside a husk, (4) gold fallen into filth, (5) hidden treasure beneath a poor man’s house, (6) sprout inside a seed coat, (7) golden statue wrapped in tattered rags, (8) future universal monarch (cakravartin) inside an impoverished woman’s womb, and (9) golden statue inside a charred clay mold.',
    intuitiveAnalogy:
      'A master sculptor smashes the blackened clay mold to reveal an already-cast golden image—purification removes the shell without forging the gold anew.',
    mechanism:
      'Shifts Buddhist soteriology from purely "manufacturing" awakening out of nothing to "uncovering" or "maturing" an already-present Dharma-embodiment through the nine pairs of obscured treasure and obscuring sheath.',
    nuanceAndEdgeCases:
      'Notice the subtle internal diversity of the nine similes: eight depict a static finished treasure (gold, statue, honey, treasure), whereas two—the sprout in the seed and the fetus in the womb—depict dynamic organic growth requiring nurturing conditions!',
    argueAndTeachPlaybook:
      'Point out the tension between the "finished statue" similes (which later feed subitist/essentialist readings) and the "seed/embryo" similes (which support gradual cultivation and gotra maturation).',
    linkedConceptIds: ['garbha-double-etymology', 'rgv-three-meanings-of-garbha'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Tathāgatagarbhasūtra (T666, tr. Buddhabhadra; T667, tr. Amoghavajra)',
    recallAnchor: 'Nine similes: lotus, bees, husk, filth, poor house, seed, rags, womb, clay mold.',
  },
  {
    id: 'garbha-double-etymology',
    name: 'Semantic Polysemy of Garbha (Womb vs. Embryo vs. Interior Treasure)',
    tier: 'Intermediate',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'The Sanskrit compound tathāgatagarbha carries a productive ambiguity in the word garbha: it can mean "embryo/fetus" (that which grows into a Tathāgata), "womb/matrix" (that which contains or nurtures the Tathāgata), or "inner treasury/chamber" (hidden core).',
    intuitiveAnalogy:
      'Like the English word "seed-pod" or "vault": depending on the grammatical compound analysis (bahuvrīhi vs. tatpuruṣa), sentient beings either carry the Buddha inside them or reside inside the womb of Tathāgata-reality.',
    mechanism:
      'In Chinese translations (Rulaizang 如來藏), zang emphasizes "storehouse/matrix/treasury," while in Tibetan (de bzhin gshegs pa’i snying po), snying po emphasizes "heart/essence/kernel." These translational shifts tilted East Asian vs. Tibetan philosophical readings.',
    nuanceAndEdgeCases:
      'Michael Zimmermann and David Seyfort Ruegg show that in the earliest Tathāgatagarbha Sūtra, the bahuvrīhi reading ("having a Tathāgata as inner core/embryo") predominates, whereas Ratnagotravibhāga 1.27–28 explicitly unfolds all three senses including "womb/containing matrix."',
    argueAndTeachPlaybook:
      'Always disambiguate Sanskrit bahuvrīhi ("beings who have the Tathāgata inside") from tatpuruṣa ("the embryo of the Tathāgata") and Chinese zang ("storehouse")—it resolves half of modern scholarly cross-talk.',
    linkedConceptIds: ['tgs-nine-similes', 'rgv-three-meanings-of-garbha'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'tibetan-scholasticism'],
    primarySource: 'Tathāgatagarbhasūtra; Ratnagotravibhāga 1.27–28; Zimmermann (2002)',
    recallAnchor: 'Sanskrit garbha (embryo/womb) → Chinese zang (storehouse) → Tibetan snying po (essence).',
  },
  {
    id: 'angulimaliya-affirmative-turn',
    name: 'Aṅgulimālīya Sūtra & Early Polemic Against Śūnyatā Literalism',
    tier: 'Advanced',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'A bold early Tathāgatagarbha scripture (T120) that casts the converted brigand Aṅgulimāla as a Mahāyāna dialectician rebuking Mañjuśrī and monks who cling to "mere emptiness" (śūnyatā) as if liberation were total blank negation, asserting instead the positive reality of the Tathāgatagarbha.',
    intuitiveAnalogy:
      'Like reminding a demolition crew that clearing away rotten scaffolding is meant to reveal the marble hall beneath, not leave an empty lot.',
    mechanism:
      'Illustrates the intra-Mahāyāna corrective impulse: early Tathāgatagarbha authors feared that crude, nihilistic readings of Prajñāpāramitā emptiness bred moral apathy or despair, so they deployed hyper-affirmative cataphatic language ("self," "permanence," "real dhātu") to shock listeners out of apophatic complacency.',
    nuanceAndEdgeCases:
      'Scholars note that Aṅgulimālīya Sūtra adopts deliberately provocative terminology—calling the garbha "ātman" in a polemical reversal—which later treatises like Laṅkāvatāra and Ratnagotravibhāga had to carefully tame and harmonize with Madhyamaka.',
    argueAndTeachPlaybook:
      'Use Aṅgulimālīya to show students that cataphatic Buddha-nature texts arose in direct polemical dialogue with perceived nihilistic misreadings of emptiness—not in ignorance of śūnyatā.',
    linkedConceptIds: ['srimala-sunya-asunya', 'srimala-four-gunaparamitas'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'Aṅgulimālīyasūtra (T120, tr. Guṇabhadra; Toh 213)',
    recallAnchor: 'Aṅgulimālīya: Aṅgulimāla rebukes Mañjuśrī’s bare-emptiness literalism.',
  },

  // 2. srimaladevi-and-ekayana (5 added)
  {
    id: 'srimala-sunya-asunya',
    name: 'Śrīmālādevī’s Dual Formula: Śūnya-garbha & Aśūnya-garbha',
    tier: 'Basic',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'Queen Śrīmālā’s foundational philosophical distinction: the Tathāgatagarbha is "empty" (śūnya) insofar as it is devoid of and separable from all adventitious defilement-sheaths (kleśakośa), yet "non-empty" (aśūnya) insofar as it is inseparable from inconceivable Buddha-qualities outnumbering the sands of the Ganges.',
    intuitiveAnalogy:
      'A clear sky is empty of passing storm-clouds (which can be blown away without harming the sky), yet non-empty of its own open luminosity (which cannot be peeled off from space).',
    mechanism:
      'Synthesizes apophatic Prajñāpāramitā emptiness with cataphatic soteriology by assigning each term a distinct referent: emptiness applies to conditioned obstructions; non-emptiness applies to the unconditioned Dharmakāya.',
    nuanceAndEdgeCases:
      'Crucially, "non-empty" in Śrīmālādevī does NOT mean "possessing svabhāva in the Abhidharma sense"; rather, it guards against treating liberation as sheer annihilation (uccheda) while still defining Dharmakāya as inconceivable and beyond conceptual reification.',
    argueAndTeachPlaybook:
      'Ask students: "Empty of WHAT, and full of WHAT?" Whenever someone pits emptiness against Buddha-nature, quote Śrīmālādevī’s dual formula verbatim.',
    linkedConceptIds: ['srimala-four-gunaparamitas', 'rgv-sunyata-corrective', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'Śrīmālādevīsiṃhanādasūtra (T353; RGV 1.154–155 citation)',
    recallAnchor: 'Śūnya = devoid of separable stains; Aśūnya = inseparable from Buddha-qualities.',
  },
  {
    id: 'srimala-four-gunaparamitas',
    name: 'The Four Guṇapāramitās (Nitya, Sukha, Ātman, Śubha)',
    tier: 'Intermediate',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'The doctrine in both the Śrīmālādevī and Mahāparinirvāṇa sūtras that while the conditioned aggregates are impermanent, suffering, non-self, and impure, the unconditioned Dharmakāya / Nirvāṇa possesses the four transcendent perfections (guṇapāramitās): permanence (nitya), bliss (sukha), true self-sovereignty (ātman), and purity (śubha).',
    intuitiveAnalogy:
      'Saying "ocean water is wet, not dry" corrects someone who looked only at desert sand; similarly, applying nitya/sukha/ātman/śubha to Dharmakāya corrects those who falsely look for permanence and joy inside saṃsāric aggregates.',
    mechanism:
      'Operates as an inverted mirror of the four classic viparyāsas (perverted views): ordinary beings mistake impermanent saṃsāra for permanent, blissful, self, and pure, whereas śrāvakas stop at the opposite extreme of seeing everything as sheer impermanence and suffering without realizing the unconditioned perfection of Nirvāṇa.',
    nuanceAndEdgeCases:
      'In the Mahāparinirvāṇa Sūtra, "ātman" here is explicitly glossed as the unobstructed mastery/sovereignty (aiśvarya / vaśitā) of the Buddha’s Dharmakāya and the reality of Buddha-nature, NOT an eternal individual ego-monad migrating across lives.',
    argueAndTeachPlaybook:
      'When challenged with "Isn’t ātman heresy?", distinguish the object of negation (ātman projected onto the five skandhas) from the soteriological referent (the unconditioned freedom of Dharmakāya).',
    linkedConceptIds: ['srimala-sunya-asunya', 'mahaparinirvana-buddhadhatu', 'lanka-atman-disavowal'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'pre-buddhist-matrix'],
    primarySource: 'Śrīmālādevīsiṃhanādasūtra (Ch. 8–9); Mahāparinirvāṇa Sūtra (T374)',
    recallAnchor: 'Four Viparyāsas (in saṃsāra) vs. Four Guṇapāramitās (in Dharmakāya).',
  },
  {
    id: 'srimala-ekayana-and-avidyavasabhumi',
    name: 'Śrīmālādevī’s Ekayāna & Avidyāvāsabhūmi (Nescience Entrenchment)',
    tier: 'Advanced',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'Queen Śrīmālā’s unified soteriology holding that Arhats and Pratyekabuddhas have NOT attained final Nirvāṇa because they have eliminated only the four active affliction-grounds while leaving intact the deepest latent ground of fundamental ignorance (avidyāvāsabhūmi), continuing to undergo inconceivable mental-body rebirth (manomayakāya) and "tainted-free" karma (anāsrava-karma) until they enter the single Mahāyāna Vehicle (Ekayāna).',
    intuitiveAnalogy:
      'Cutting down surface weeds clears the yard temporarily, but until the deep taproot (avidyāvāsabhūmi) is uprooted, the garden is not yet fully transformed.',
    mechanism:
      'Establishes Ekayāna philosophically rather than merely mythologically (unlike the Lotus Sūtra’s parables): there cannot be three separate final liberations because there is only one unconditioned Dharmakāya and one root ignorance that only Buddha-gnosis removes.',
    nuanceAndEdgeCases:
      'Distinguishes two kinds of death: ordinary cyclic birth-and-death (pāramārthika / paricchedacyuti) vs. the inconceivable transformation-death (acintya-pariṇāmacyuti) of advanced Arhats and Bodhisattvas.',
    argueAndTeachPlaybook:
      'Connect Śrīmālādevī’s avidyāvāsabhūmi directly to later Yogācāra–Madhyamaka distinctions between kleśāvaraṇa (afflictive obstructions) and jñeyāvaraṇa (cognitive obstructions).',
    linkedConceptIds: ['srimala-sunya-asunya', 'rgv-three-meanings-of-garbha'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'yogacara-cittamatra'],
    primarySource: 'Śrīmālādevīsiṃhanādasūtra (Ch. 5–7, "The One Vehicle" & "The Four Entrenchments")',
    recallAnchor: 'Arhats remove 4 kleśa-grounds; only Buddhahood uproots avidyāvāsabhūmi (Ekayāna).',
  },
  {
    id: 'mahaparinirvana-buddhadhatu',
    name: 'Mahāparinirvāṇa Sūtra’s Buddhadhātu ("All Beings Possess Buddha-Nature")',
    tier: 'Basic',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'The Mahāyāna Mahāparinirvāṇa Sūtra’s programmatic proclamation ("Sarvasattvāḥ buddhadhātusamāyuktāḥ" / 一切眾生悉有佛性) that all sentient beings possess Buddha-dhātu (Buddha-element/nature), paired with the royal physician, subterranean milk-spring, and blind-men-and-the-elephant parables.',
    intuitiveAnalogy:
      'Like a hidden vein of pure gold or a spring beneath barren soil—digging reveals it, though its existence does not mean the dirt itself is already drinkable water.',
    mechanism:
      'Shifts the primary Indian term from garbha ("embryo/womb") to dhātu ("element/cause/realm/matrix"), laying the foundation for East Asian Foxing (佛性, Buddha-nature) philosophy while also insisting that Buddha-nature is both "present" (in cause/principle) and "not yet fully manifested" (in fruition).',
    nuanceAndEdgeCases:
      'The Northern 40-fascicle Dharmakṣema recension (T374) exhibits sharp internal development: early fascicles (shared with Faxian’s 6-fascicle T376) exclude icchantikas, whereas later fascicles reverse this and gloss Buddha-nature dynamically as "Middle Way" (madhyamā pratipad) and "twelvefold dependent origination" itself!',
    argueAndTeachPlaybook:
      'Show students that even within the Mahāparinirvāṇa Sūtra itself (esp. Bodhisattva Lion’s Roar chapter), Buddha-dhātu is explicitly identified with pratītyasamutpāda and emptiness—preempting naive essentialism.',
    linkedConceptIds: ['icchantika-textual-debate', 'srimala-four-gunaparamitas', 'matsumoto-dhatuvada-critique'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Mahāyāna Mahāparinirvāṇa Sūtra (T374, fasc. 7, 27, 32)',
    recallAnchor: 'Dharmakṣema T374: all beings possess buddhadhātu = Middle Way / dependent origination.',
  },
  {
    id: 'icchantika-textual-debate',
    name: 'The Icchantika Controversy (Faxian T376 vs. Dharmakṣema T374 & Daosheng)',
    tier: 'Intermediate',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'The famous textual and soteriological crisis over whether icchantikas—beings who slander the Mahāyāna Dharma and sever all wholesome roots—possess Buddha-nature and can ever attain Buddhahood.',
    intuitiveAnalogy:
      'A charred seed vs. dormant seed: does severing all present wholesome roots destroy the capacity for awakening forever, or does Buddha-nature endure even beneath total spiritual ruin?',
    mechanism:
      'In Faxian’s 6-fascicle translation (T376, 418 CE), icchantikas are explicitly barred from Buddhahood ("like a burnt seed"). In Jiankang, Zhu Daosheng argued purely by logical consistency that if Buddha-nature is universal, even icchantikas must awaken—earning excommunication until Dharmakṣema’s fuller 40-fascicle Northern recension (T374) arrived southward and vindicated Daosheng.',
    nuanceAndEdgeCases:
      'The Laṅkāvatāra Sūtra later distinguished two kinds of icchantika: (1) the compassion-driven bodhisattva-icchantika who vows never to enter final nirvāṇa until all beings are saved, and (2) the utterly corrupted icchantika—yet even the latter is said to awaken eventually through the power of the Buddhas.',
    argueAndTeachPlaybook:
      'Contrast Faxian/Xuanzang’s "five-lineage" exclusion (some beings lack awakened seeds forever) with Dharmakṣema/Daosheng’s radical Ekayāna universalism.',
    linkedConceptIds: ['mahaparinirvana-buddhadhatu', 'rgv-gotra-and-five-purposes'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'yogacara-cittamatra'],
    primarySource: 'Faxian T376 vs. Dharmakṣema T374; Gaoseng zhuan (Biography of Daosheng)',
    recallAnchor: 'Faxian 6-fascicle excludes icchantika → Daosheng dissents → Dharmakṣema 40-fascicle vindicates.',
  },

  // 3. ratnagotravibhaga-systematics (6 added)
  {
    id: 'rgv-authorship-and-vajrapadas',
    name: 'Ratnagotravibhāga Authorship & the Seven Vajrapadas',
    tier: 'Basic',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The structural blueprint of the Ratnagotravibhāga Mahāyānottaratantraśāstra (RGV), organized around seven "adamantine points" (saptavajrapada)—Buddha, Dharma, Saṅgha, Dhātu (Embryo), Bodhi (Awakening), Guṇa (Qualities), and Karman (Enlightened Activity)—whose authorship is differently ascribed in Tibetan (Maitreya root / Asaṅga commentary) and Chinese (Sāramati / Ratnamati T1611) traditions.',
    intuitiveAnalogy:
      'Think of the first three vajrapadas (Three Jewels) as the finished cathedral, the fourth (Dhātu) as the quarry and blueprint within every person, and the last three (Bodhi, Guṇa, Karman) as the purification, beauty, and ongoing service of the awakened mind.',
    mechanism:
      'Unifies refuge soteriology with ontology: rather than treating Buddha, Dharma, and Saṅgha as external objects of worship, the RGV grounds how sentient beings can reach them by situating Dhātu (tathāgatagarbha) as the causal pivot between the Three Jewels and Buddhahood.',
    nuanceAndEdgeCases:
      'Modern philologists (Takasaki Jikidō, Lambert Schmithausen, E.H. Johnston) note multiple textual strata in RGV, showing Sāramati’s or Maitreya–Asaṅga’s synthesis drawing heavily on Śrīmālādevī, Tathāgatagarbha Sūtra, Anūnatvāpūrṇatvanirdeśa, and Mahāyānasūtrālaṃkāra.',
    argueAndTeachPlaybook:
      'Always map the 7 vajrapadas visually: 1–3 = Refuge/Effects; 4 = Cause/Matrix (Dhātu — 80% of Ch. 1!); 5–7 = Fruit, Qualities, Spontaneous Activity.',
    linkedConceptIds: ['rgv-three-meanings-of-garbha', 'rgv-samala-vs-nirmala'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tibetan-scholasticism'],
    primarySource: 'Ratnagotravibhāga (Uttaratantraśāstra) 1.1–4; T1611 (Baoxing lun)',
    recallAnchor: '7 Vajrapadas: Buddha-Dharma-Saṅgha → Dhātu (pivot) → Bodhi-Guṇa-Karman.',
  },
  {
    id: 'rgv-three-meanings-of-garbha',
    name: 'Three Reasons All Beings Possess Tathāgatagarbha (RGV 1.27–28)',
    tier: 'Intermediate',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'Ratnagotravibhāga 1.27–28 establishes three distinct doctrinal reasons why "all sentient beings always have the Tathāgatagarbha": (1) the Buddha’s Dharmakāya (or buddhajñāna) pervades all beings (sarvasattveṣu buddhajñānāntarbhāva / dharmakāya-parispharaṇa), (2) Thusness is undifferentiated between Buddhas and sentient beings (tathatāvyatibheda), and (3) the Buddha-lineage/potential exists in all beings (gotrasadbhāva).',
    intuitiveAnalogy:
      'Space pervades every earthen jar (1: Dharmakāya permeation), the empty air inside a jar and outside it are of one seamless quality (2: non-differentiation of tathatā), and unrefined ore carries the potential to become pure gold (3: gotra).',
    mechanism:
      'Provides a multi-layered philosophical defense: even if a student resists spatial "pervasion" metaphors (1), non-differentiation of emptiness/Thusness (2) and causal transformability/lineage (3) suffice to prove universal potential for Buddhahood.',
    nuanceAndEdgeCases:
      'Commentators diverge sharply on which of the three is primary: Tibetan Gelugpas emphasize (2) non-differentiated emptiness (tathatā) + (3) gotra as *neyārtha* (provisional), whereas Jonangpas and Kagyu/Nyingma Shentongpas emphasize (1) Dharmakāya-wisdom permeation as *nītārtha* (definitive).',
    argueAndTeachPlaybook:
      'Memorize RGV 1.27–28 in Sanskrit/English triad: Dharmakāya-pervasion, Tathatā-non-differentiation, Gotra-existence. Ask students which one is ontological, which apophatic, and which soteriological.',
    linkedConceptIds: ['rgv-samala-vs-nirmala', 'garbha-double-etymology', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['tibetan-scholasticism', 'prajnaparamita-mahayana'],
    primarySource: 'Ratnagotravibhāga 1.27–28 (and prose Vyākhyā thereon)',
    recallAnchor: 'RGV 1.27–28: (1) Dharmakāya pervades, (2) Tathatā is undifferentiated, (3) Gotra exists.',
  },
  {
    id: 'rgv-samala-vs-nirmala',
    name: 'Samalā Tathatā vs. Nirmalā Tathatā',
    tier: 'Intermediate',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The RGV’s pivotal distinction between "Thusness accompanied by stains" (samalā tathatā)—which is called tathāgatagarbha in ordinary sentient beings—and "stainless Thusness" (nirmalā tathatā)—which is called dharmakāya / āśrayaparāvṛtti (fundamental transformation of the basis) in realized Buddhas.',
    intuitiveAnalogy:
      'Sunbeams shining behind thick storm-clouds (samalā) versus the exact same sunlight in a cloudless sky (nirmalā): the light never changed its nature; only the obscuring cloud cover cleared.',
    mechanism:
      'Resolves the apparent contradiction between saying "we are already Buddhas" and "we must practice to become Buddhas": the underlying reality (tathatā) is identical, yet the phenomenological/karmic condition (stained vs. stainless) demands radical purification (āśrayaparāvṛtti).',
    nuanceAndEdgeCases:
      'Notice that samalā does NOT mean Thusness itself becomes polluted like stained cloth dyed permanently; the stains are extrinsic/adventitious (āgantuka), leaving the intrinsic purity of tathatā untouched even during saṃsāra.',
    argueAndTeachPlaybook:
      'Use samalā vs. nirmalā to demolish the common objection "If we already have Buddha-nature, why meditate?" Meditation does not manufacture Thusness; it shifts Thusness from samalā to nirmalā.',
    linkedConceptIds: ['rgv-three-meanings-of-garbha', 'rgv-sunyata-corrective', 'adventitious-stains-logic'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'Ratnagotravibhāga 1.24–25, 1.47, 2.1–4',
    recallAnchor: 'Samalā tathatā = tathāgatagarbha (in beings); Nirmalā tathatā = dharmakāya (in Buddhas).',
  },
  {
    id: 'rgv-sunyata-corrective',
    name: 'RGV 1.154–155: "Nothing to Remove, Nothing to Add" (Śūnyatā Safeguard)',
    tier: 'Advanced',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The celebrated Madhyamaka-resonant verses of the Ratnagotravibhāga (1.154–155): "There is nothing whatsoever to be removed from it, nor anything to be added; reality (bhūta) is to be seen as it truly is, and whoever sees reality is liberated. The dhātu is empty of adventitious [stains], which possess the character of separability; it is not empty of unsurpassed [Buddha-]dharmas, which possess the character of inseparability."',
    intuitiveAnalogy:
      'Removing a mirage from the desert does not subtract water from the sand, nor does realizing the mirage add dry sand—seeing things as they are dissolves the illusion.',
    mechanism:
      'Serves as the treatise’s own internal antidote against reifying tathāgatagarbha into a concrete entity that gets polished or into defilements that are real substances scraped away.',
    nuanceAndEdgeCases:
      'Verse 1.154 ("nāpaneyam ataḥ kiñcid...") also appears verbatim in the Abhisamayālaṃkāra (5.21) and parallels Nāgārjuna’s Mūlamadhyamakakārikā spirit! Both Gelug Rangtongpas and Jonang Shentongpas quote 1.154–155 to claim the RGV for their side—Gelug highlighting 1.154’s non-substantiality, Shentong highlighting 1.155’s aśūnya-dhātu.',
    argueAndTeachPlaybook:
      'Have students compare RGV 1.154–155 side by side with Abhisamayālaṃkāra 5.21 to prove the deep structural overlap between Prajñāpāramitā Madhyamaka and the Ratnagotravibhāga.',
    linkedConceptIds: ['srimala-sunya-asunya', 'rgv-gotra-and-five-purposes', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'Ratnagotravibhāga 1.154–155 (cf. Abhisamayālaṃkāra 5.21)',
    recallAnchor: 'RGV 1.154–155: Nothing to remove or add + empty of separable stains, not empty of inseparable qualities.',
  },
  {
    id: 'rgv-gotra-and-five-purposes',
    name: 'The Five Faults & Pedagogical Purpose of Teaching Tathāgatagarbha (RGV 1.156–161)',
    tier: 'Intermediate',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The concluding doctrinal section of RGV Chapter 1 explaining why the Buddha taught Tathāgatagarbha AFTER teaching universal emptiness in the Prajñāpāramitā sūtras: to counteract five spiritual defects—(1) faintheartedness/despair (līnacitta), (2) contempt toward seemingly inferior beings, (3) clinging to unreal faults as intrinsic, (4) denigrating real Buddha-qualities, and (5) excessive self-cherishing (ātmasneha) blocking equal compassion.',
    intuitiveAnalogy:
      'Just as a doctor prescribes a tonic after a strong purge: Prajñāpāramitā purges naive reification, and Tathāgatagarbha restores courage and universal respect so the patient does not collapse into apathy or arrogance.',
    mechanism:
      'Explicitly frames Tathāgatagarbha within a pedagogical/therapeutic progression (krama): it does not replace emptiness, nor is it an arbitrary dogma; it is taught specifically to cure existential discouragement and elitism.',
    nuanceAndEdgeCases:
      'Note the fifth fault: self-cherishing (ātmasneha)! Far from encouraging egoistic self-worship, RGV argues that recognizing the exact same Buddha-embryo in all beings destroys pride and generates universal equanimous love.',
    argueAndTeachPlaybook:
      'Ask students: "How does RGV turn Buddha-nature into a cure FOR egoism rather than an endorsement OF egoism?" Point directly to the fifth fault (ātmasneha → samacittatā/maitrī).',
    linkedConceptIds: ['rgv-sunyata-corrective', 'lanka-atman-disavowal'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Ratnagotravibhāga 1.156–161',
    recallAnchor: 'RGV 1.156–161: Taught after Prajñāpāramitā to cure 5 defects (despair, contempt, false faults, denial of virtues, self-love).',
  },
  {
    id: 'rgv-anunatva-sattvadhatu',
    name: 'Anūnatvāpūrṇatvanirdeśa: Non-Duality of Sattvadhātu and Dharmakāya',
    tier: 'Advanced',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The core thesis of the Anūnatvāpūrṇatvanirdeśa Sūtra ("Neither Increase Nor Decrease", T668)—extensively cited in the Ratnagotravibhāga—that the realm of sentient beings (sattvadhātu) is neither diminished when beings attain nirvāṇa nor augmented when they wander in saṃsāra, because sattvadhātu and dharmakāya are non-different in ultimate nature.',
    intuitiveAnalogy:
      'Icebergs melting into liquid ocean neither increase nor decrease the total mass of H2O in the sea—only the frozen state shifts.',
    mechanism:
      'Refutes both eternalist-pluralism (fixed soul-entities eternally distinct from Buddha) and nihilistic extinctionism (sentient beings ceasing into nothingness at nirvāṇa), grounding the non-duality of saṃsāra and nirvāṇa at the level of dhātu.',
    nuanceAndEdgeCases:
      'The RGV quotes this sūtra to explain RGV 1.47’s threefold classification of reality: impure (sentient beings = sattvadhātu), both impure and pure (bodhisattvas), and utterly pure (Buddhas = dharmakāya)—all three being phases of one undivided dharmadhātu.',
    argueAndTeachPlaybook:
      'Use Anūnatvāpūrṇatvanirdeśa to answer the classic puzzle: "If all beings attain Buddhahood, does the realm of sentient beings run empty?" The sūtra answers that awakening transforms delusion, not an independent metaphysical population.',
    linkedConceptIds: ['rgv-samala-vs-nirmala', 'rgv-three-meanings-of-garbha'],
    linkedSuiteIds: ['chinese-buddhist-schools'],
    primarySource: 'Anūnatvāpūrṇatvanirdeśa Parivarta (T668); cited in RGV 1.45–47',
    recallAnchor: 'Sattvadhātu = Dharmakāya (differing only by adventitious stains) → neither increases nor decreases.',
  },

  // 4. lankavatara-and-awakening-of-faith (5 added)
  {
    id: 'lanka-atman-disavowal',
    name: 'Laṅkāvatāra’s Explicit Disavowal of Tīrthaka Ātman',
    tier: 'Basic',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'In Chapter 2 of the Laṅkāvatāra Sūtra, Mahāmati directly challenges the Buddha: if the Tathāgatagarbha is described as naturally pure, permanent, and abiding within the aggregates, how does it differ from the non-Buddhist heretics’ (tīrthakara) doctrine of Ātman? The Buddha replies that tathāgatagarbha is NOT an ātman—it is a skillful pedagogical synonym for emptiness (śūnyatā), the limit of reality (bhūtakoṭi), and nirvāṇa, taught to draw in those terrified by the teaching of non-self (nairātmya).',
    intuitiveAnalogy:
      'Like a potter making diverse vessels from one clay, or a physician coating bitter medicine in honey—naming emptiness "embryo of the Tathāgata" reassures frightened minds until they can digest full non-conceptual emptiness.',
    mechanism:
      'Subordinates cataphatic Tathāgatagarbha vocabulary to apophatic Prajñāpāramitā/Yogācāra soteriology: the ontological status of garbha is explicitly de-reified as *nirvikalpa* and *niḥsvabhāva*, functioning purely as an attractant (*upāya*).',
    nuanceAndEdgeCases:
      'Interestingly, while Chapter 2 treats tathāgatagarbha as a pedagogical upāya for śūnyatā, Chapter 6 goes further by equating tathāgatagarbha with the ālayavijñāna—creating an enduring hermeneutic tension inside the sūtra itself.',
    argueAndTeachPlaybook:
      'Whenever a critic (or Critical Buddhist) accuses Mahāyāna of unconsciously drifting into Hindu Ātman, show them Mahāmati’s question in the Laṅkāvatāra: the sūtra raised and answered that exact objection fifteen centuries ago!',
    linkedConceptIds: ['lanka-garbha-alaya-fusion', 'critical-buddhism-controversy', 'matsumoto-dhatuvada-critique'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pre-buddhist-matrix'],
    primarySource: 'Laṅkāvatārasūtra, Ch. 2 (Sagāthaka / Nanjio pp. 77–79; T670–672)',
    recallAnchor: 'Laṅkā Ch. 2: Tathāgatagarbha ≠ Tīrthaka Ātman; it is upāya-name for śūnyatā to soothe fear of nairātmya.',
  },
  {
    id: 'lanka-garbha-alaya-fusion',
    name: 'Fusion of Tathāgatagarbha and Ālayavijñāna in the Laṅkāvatāra',
    tier: 'Intermediate',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The Laṅkāvatāra Sūtra’s pivotal doctrinal synthesis (Ch. 6 / Kṣaṇika-parivarta) identifying the storehouse consciousness (ālayavijñāna) with the tathāgatagarbha ("tathāgatagarbha-ālayavijñāna-saṃśabda"): as the common seat of both karmic seeds/momentary mental formations and the unconditioned potential for awakening.',
    intuitiveAnalogy:
      'The ocean itself: stirred into turbulent surface waves by the winds of objective-object discrimination (the seven pravṛtti-vijñānas), yet in its calm depth identical with clear water.',
    mechanism:
      'Bridges two previously distinct Mahāyāna currents: Yogācāra’s causal psychology of samsāric continuity (ālayavijñāna) and Tathāgatagarbha’s soteriology of innate purity—allowing the eight consciousnesses to serve as the dynamic theater of both bondage and revulsion of the basis (āśrayaparāvṛtti).',
    nuanceAndEdgeCases:
      'In strict classical Yogācāra (Asaṅga/Vasubandhu/Xuanzang), ālayavijñāna is conditioned (saṃskṛta), karmically neutral (avyākṛta), and ceases/transforms at Buddhahood into Mirror-like Wisdom; merging it with the unconditioned tathāgatagarbha forced East Asian interpreters (like Paramārtha and the Qixinlun) to posit a "ninth" stainless consciousness (amalavijñāna) or a dual-aspect mind.',
    argueAndTeachPlaybook:
      'Draw a clear boundary between (1) classical Yogācāra’s conditioned ālaya, (2) Laṅkāvatāra’s hybrid garbha-ālaya, and (3) Paramārtha’s amalavijñāna.',
    linkedConceptIds: ['lanka-atman-disavowal', 'qixinlun-one-mind-two-gateways', 'qixinlun-vasana-perfuming'],
    linkedSuiteIds: ['yogacara-cittamatra', 'chinese-buddhist-schools'],
    primarySource: 'Laṅkāvatārasūtra, Ch. 6 (Nanjio pp. 220–235)',
    recallAnchor: 'Laṅkā Ch. 6: Tathāgatagarbha = Ālayavijñāna (ocean = depth; 7 active consciousnesses = waves).',
  },
  {
    id: 'qixinlun-one-mind-two-gateways',
    name: 'One Mind, Two Gateways (Yixin Ermen) in the Awakening of Faith',
    tier: 'Basic',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The organizing paradigm of the Dasheng Qixinlun (Awakening of Faith in the Mahāyāna, T1666): the single "Mind of Sentient Beings" (zhongsheng xin) comprises two inseparable, mutually inclusive aspects or gateways (ermen)—Mind as Thusness (xin zhenru men, unconditioned, beyond words, both empty and non-empty) and Mind as Arising-and-Ceasing (xin shengmie men, the ālayavijñāna locus where non-duality of enlightenment and non-enlightenment produces saṃsāra and nirvāṇa).',
    intuitiveAnalogy:
      'Water and waves: wetness (Mind as Thusness) and billowing motion (Mind as Arising-and-Ceasing) are not two separate substances stacked on top of each other—every wave IS water, yet stillness and turbulence remain distinct analytical perspectives.',
    mechanism:
      'Solves the paradox left open by the Laṅkāvatāra: instead of either making the conditioned ālaya eternal or disconnecting the unconditioned garbha from empirical mind, the Qixinlun treats ālayavijñāna itself as the interface where Thusness (unconditioned) and Ignorance (conditioned) intersect.',
    nuanceAndEdgeCases:
      'Modern scholarship (Walter Liebenthal, Whalen Lai, Jacqueline Stone, Takashi Kashiwagi) widely regards the Qixinlun as a mid-6th-century Chinese synthesis (emerging from the Dilun/Paramārtha milieu) rather than a genuine Sanskrit composition by the 2nd-century poet Aśvaghoṣa—though its philosophical power shaped Tiantai, Huayan, Chan, and Japanese Buddhism.',
    argueAndTeachPlaybook:
      'Always emphasize "One Mind, Two Gateways" (NOT "Two Minds"): Thusness and Saṃsāra are non-dual in essence (ti) while distinct in conditioned operation (yong).',
    linkedConceptIds: ['qixinlun-benjue-vs-shijue', 'qixinlun-vasana-perfuming', 'lanka-garbha-alaya-fusion'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Dasheng Qixinlun (T1666, tr./comp. attributed to Paramārtha, c. 550 CE)',
    recallAnchor: 'Yixin Ermen: Mind as Thusness (zhenru) + Mind as Arising-and-Ceasing (shengmie = ālaya).',
  },
  {
    id: 'qixinlun-benjue-vs-shijue',
    name: 'Original Enlightenment (Benjue) vs. Actualized Enlightenment (Shijue)',
    tier: 'Intermediate',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The Awakening of Faith’s twin soteriological poles within the Gateway of Arising-and-Ceasing: benjue (本覺, inherent/original enlightenment—the timeless luminous ground of Mind free from false thought) and shijue (始覺, incipient/actualized enlightenment—the temporal cognitive breakthrough arising through practice, culminating in realizing that shijue is identical with benjue).',
    intuitiveAnalogy:
      'A person waking from a bad dream realizes at dawn (shijue) that they were never actually chased by monsters and were always safely in bed (benjue)—the awakening happens in time, yet reveals what was timelessly true.',
    mechanism:
      'Explains why gradual cultivation matters even in an innate-enlightenment system: without shijue (discerning and dissolving the subtle stages of ignorance from coarse karmic delusions back to subtle root-arising), benjue remains unrealized in lived experience.',
    nuanceAndEdgeCases:
      'When medieval Japanese Tendai (hongaku) shifted emphasis exclusively onto benjue/hongaku ("grasses, trees, and deluded passions are already Buddhas"), it marginalized shijue and ethical/analytical practice—which is precisely what triggered Critical Buddhism’s twentieth-century backlash.',
    argueAndTeachPlaybook:
      'Show that the Qixinlun itself balances benjue and shijue equally; radical antinomian hongaku arose only when later medieval traditions collapsed shijue into static benjue.',
    linkedConceptIds: ['qixinlun-one-mind-two-gateways', 'qixinlun-vasana-perfuming', 'hakamaya-hongaku-critique'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'chinese-buddhist-schools'],
    primarySource: 'Dasheng Qixinlun (T1666, section on Arising-and-Ceasing / Jue & Bujue)',
    recallAnchor: 'Benjue (inherent ground) + Shijue (temporal practice) → full realization discovers shijue = benjue.',
  },
  {
    id: 'qixinlun-vasana-perfuming',
    name: 'Bidirectional Perfuming (Vāsanā / Xunxi) in the Awakening of Faith',
    tier: 'Advanced',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The Awakening of Faith’s fourfold causal mechanics of perfuming (xunxi 熏習, Sanskrit vāsanā): (1) Thusness perfuming ignorance internally (prompting revulsion toward suffering and aspiration for nirvāṇa), (2) ignorance perfuming Thusness (producing deluded subjectivity and external objects), (3) deluded mind perfuming ignorance, and (4) external conditions (Buddhas and teachers) perfuming deluded beings externally.',
    intuitiveAnalogy:
      'Like fragrant sandalwood smoke permeating a linen robe—and conversely, pure rainwater permeating dusty wool until its native whiteness re-emerges.',
    mechanism:
      'Answers a lethal objection against Yogācāra seed-theory: if the conditioned ālayavijñāna contains only worldly karmic seeds, how can an unconditioned, supramundane aspiration (bodhicitta) ever arise from within? The Qixinlun answers: Thusness itself actively perfumes ignorance from within!',
    nuanceAndEdgeCases:
      'Orthodox Xuanzang Faxiang Yogācāra fiercely rejected the idea that unconditioned Thusness (tathatā) could act as a causal "perfumer" (since unconditioned dharmas cannot exert causal efficiency); Xuanzang insisted instead on pre-existing pure seeds (anāsrava-bīja) stored inside the conditioned ālaya.',
    argueAndTeachPlaybook:
      'Stage the classic Tang-dynasty clash between Fazang (Huayan/Qixinlun: Thusness dynamically responds to conditions, suiyuan 隨緣) and Xuanzang/Kuiji (Faxiang: Thusness is strictly immutable, so pure seeds—not Thusness—initiate awakening).',
    linkedConceptIds: ['qixinlun-one-mind-two-gateways', 'qixinlun-benjue-vs-shijue'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'yogacara-cittamatra'],
    primarySource: 'Dasheng Qixinlun (T1666, section on Xunxi / Perfuming)',
    recallAnchor: 'Qixinlun Xunxi: Thusness internally perfumes ignorance (vs. Xuanzang: unconditioned tathatā cannot perfume).',
  },

  // 5. santarakshita-yogacara-svatantrika (5 added)
  {
    id: 'santarakshita-two-truths-hierarchy',
    name: 'Śāntarakṣita’s Stratified Two-Truths Synthesis (Madhyamakālaṃkāra vv. 91–93)',
    tier: 'Basic',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'The signature architectural move of Śāntarakṣita’s Yogācāra–Svātantrika–Madhyamaka: adopting Yogācāra cittamātra ("mind-only") as the superior framework for analyzing conventional truth (saṃvṛti), while deploying Madhyamaka emptiness ("neither one nor many") as the final truth (paramārtha) that dissolves even non-dual consciousness.',
    intuitiveAnalogy:
      'Climbing a two-stage rocket: the first booster (Yogācāra) lifts the thinker free from naive external-atom realism; once above the atmosphere, the second stage (Madhyamaka) detaches the Yogācāra booster itself into open space.',
    mechanism:
      'In Madhyamakālaṃkāra v. 92: "Relying on Mind-Only (cittamātra), one should know that external objects do not exist; relying on this [Madhyamaka] system, one should know that even that [mind] is completely without self-nature."',
    nuanceAndEdgeCases:
      'Unlike Bhāviveka’s Sautrāntika–Svātantrika (which provisionally accepts external atomic aggregates in saṃvṛti), Śāntarakṣita argues that external partless atoms collapse under mereological scrutiny EVEN conventionally, making Yogācāra cognition-only the most coherent conventional account.',
    argueAndTeachPlaybook:
      'Quote Madhyamakālaṃkāra vv. 91–93 directly as the single clearest textual anchor for how Yogācāra and Madhyamaka can be nested rather than treated as rival dogmas.',
    linkedConceptIds: ['ekanevaviyoga-argument', 'santarakshita-svasamvedana-conventional', 'satyakara-alikakara-dilemma'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'yogacara-cittamatra'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 91–93 (with Svavṛtti & Kamalaśīla’s Pañjikā)',
    recallAnchor: 'MA 92: Stage 1 (Cittamātra) refutes external objects → Stage 2 (Madhyamaka) refutes mind’s svabhāva.',
  },
  {
    id: 'ekanevaviyoga-argument',
    name: 'The "Neither One Nor Many" Argument (Ekānekaviyoga, MA v. 1)',
    tier: 'Intermediate',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'Śāntarakṣita’s master Svātantrika inference in Madhyamakālaṃkāra verse 1: "These entities asserted by our own [Buddhist] and other [non-Buddhist] schools lack intrinsic nature (niḥsvabhāva) in reality, because they lack either a truly singular or a truly plural nature—like a reflection."',
    intuitiveAnalogy:
      'If a thing cannot be a single unbreakable brick (one) and cannot be a heap of unbreakable bricks (many), then "brick-essence" exists nowhere at all—only dependent appearances remain, like a mirror reflection.',
    mechanism:
      'Uses the Law of Excluded Middle (paraspara-parihāra-sthita, mutually exclusive and exhaustive dichotomy between unity and plurality): any real entity (svabhāva) must be either 1 (partless, indivisible) or >1 (a collection of real 1s). Refuting all candidates for true unity (God/Īśvara, Ātman, Space, Sāṃkhya Prakṛti, Vaibhāṣika paramāṇus, and Yogācāra sākāra/nirākāra awareness) automatically collapses true plurality as well.',
    nuanceAndEdgeCases:
      'Why does Śāntarakṣita use "like a reflection" (pratibimbavat) as his corroborating example (dṛṣṭānta)? Because both realists and Madhyamakas agree conventionally that a mirror reflection lacks intrinsic unity or plurality yet still appears dependently—satisfying Dignāga’s triple-criteria (trairūpya) for an autonomous syllogism!',
    argueAndTeachPlaybook:
      'Walk students step by step through MA v. 1’s trairūpya structure: Subject (all entities), Predicate (niḥsvabhāva), Reason (ekānekaviyoga), Example (pratibimbavat).',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'satyakara-alikakara-dilemma', 'svatantrika-autonomous-syllogism'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'pramana-epistemology'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra v. 1 (drawing on Śrīgupta’s Tattvāvatāra)',
    recallAnchor: 'MA 1: Neither truly 1 nor truly many (since many = sum of 1s) → niḥsvabhāva like a reflection.',
  },
  {
    id: 'santarakshita-svasamvedana-conventional',
    name: 'Conventional Svasaṃvedana (Reflexive Awareness) & Critique of External Atoms',
    tier: 'Intermediate',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'Śāntarakṣita’s Dharmakīrtian account of consciousness (MA vv. 16–21) defining awareness by reflexive self-cognition (svasaṃvedana)—knowing itself directly without subject-object splitting—coupled with his Vasubandhu-style refutation of external atoms (paramāṇu) that cannot touch spatially without having parts.',
    intuitiveAnalogy:
      'A candle flame does not need a second candle to be seen—its very nature is self-luminous; meanwhile, an "indivisible speck" touching six neighbors on six sides would need six sides, refuting its own indivisibility.',
    mechanism:
      'Establishes two pillars for conventional Yogācāra: (1) external matter fails mereological spatial coherence (MA vv. 11–15), and (2) consciousness does not require a mechanical subject-action-object split (kartṛ-karma-kriyā) to know itself conventionally.',
    nuanceAndEdgeCases:
      'Later Tibetan Gelug Prāsaṅgikas (Tsongkhapa) sharply criticized Śāntarakṣita’s conventional acceptance of svasaṃvedana, arguing with Candrakīrti (MAv 6.72–77) that self-cognition smuggles intrinsic nature back into conventional mind; Nyingma master Mipham defended Śāntarakṣita by distinguishing conventional non-conceptual self-luminosity from ultimate self-existence.',
    argueAndTeachPlaybook:
      'Highlight the Tibetan intra-Madhyamaka divide: Candrakīrti/Tsongkhapa ban svasaṃvedana even conventionally, whereas Śāntarakṣita/Mipham embrace it conventionally as the bridge to Buddha-nature clear light!',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'satyakara-alikakara-dilemma', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['pramana-epistemology', 'yogacara-cittamatra', 'tibetan-scholasticism'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 11–21; Tattvasaṃgraha (Bahirarthaparīkṣā)',
    recallAnchor: 'MA 11–21: Atoms collapse spatially → conventional reality is non-dual reflexive consciousness (svasaṃvedana).',
  },
  {
    id: 'satyakara-alikakara-dilemma',
    name: 'Refuting Yogācāra via the Satyākāra / Alīkākāra Dilemma (MA vv. 46–60)',
    tier: 'Expert',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'Śāntarakṣita’s surgical deconstruction of Yogācāra ultimate truth in Madhyamakālaṃkāra vv. 46–60: if non-dual mind ultimately exists, its diverse perceptual images (ākāra, such as blue and yellow in one visual field) must be either real aspects of consciousness (Satyākāra) or unreal false projections (Alīkākāra). Both horns collapse under the "neither one nor many" razor.',
    intuitiveAnalogy:
      'Look at a multicolored butterfly wing in a single glance: either the one awareness actually fractures into many real colors (destroying its unity), or the colors are unreal illusions (leaving no coherent account of how a pure featureless mind appears variegated).',
    mechanism:
      'Horn 1 (Satyākāra): if consciousness is identical with its multiple real aspects (blue, yellow, round, square), then one awareness must be many—contradiction—or else all colors merge into one undifferentiated smudge. Horn 2 (Alīkākāra): if the aspects are utterly unreal, how can a non-existent aspect be experienced clearly and causally? Nor can consciousness be partless if it relates to multiple simultaneous appearances.',
    nuanceAndEdgeCases:
      'Notice the surgical fairness of Śāntarakṣita’s method: he praises Satyākāra Yogācāra as the best conventional model (accounting for phenomenal richness via sahopalambhaniyama), then uses the exact Satyākāra–Alīkākāra split to prove Yogācāra cannot stand at the ultimate level.',
    argueAndTeachPlaybook:
      'Teach MA vv. 46–60 as the sharpest Buddhist argument against classical Yogācāra absolutism: it does not attack Yogācāra from naive realism, but from within Yogācāra’s own theory of mental aspects (ākāra).',
    linkedConceptIds: ['ekanevaviyoga-argument', 'santarakshita-two-truths-hierarchy'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra vv. 46–60',
    recallAnchor: 'Satyākāra (1 mind = many real aspects? contradiction!) vs. Alīkākāra (unreal aspects cannot appear coherently!).',
  },
  {
    id: 'svatantrika-autonomous-syllogism',
    name: 'Svātantrika Autonomous Inference (Svatantrānumāna) & Tattvasaṃgraha',
    tier: 'Advanced',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'The logical methodology shared by Bhāviveka, Jñānagarbha, Śāntarakṣita, and Kamalaśīla: Madhyamakas may construct formal, valid Dignāga–Dharmakīrti syllogisms (svatantrānumāna) because proponent and realist opponent share a commonly appearing conventional subject-locus (dharmin) apprehended by non-analytical perception, even though that subject lacks ultimate svabhāva.',
    intuitiveAnalogy:
      'Two lawyers arguing over a mirage-like oasis can agree on the shared visual datum ("that shimmering patch on the horizon") to test whether it can quench thirst, without agreeing that the patch possesses intrinsic water-substance.',
    mechanism:
      'Allows Śāntarakṣita in the Tattvasaṃgraha (with Kamalaśīla’s Pañjikā) to mount systematic inferential refutations of Sāṃkhya Prakṛti, Nyāya–Vaiśeṣika Īśvara and Ātman, Mīmāṃsā eternal Vedas, Cārvāka materialism, and Jain Anekāntavāda using shared rules of pramāṇa.',
    nuanceAndEdgeCases:
      'Candrakīrti (Prasannapadā Ch. 1) attacked Bhāviveka’s svatantrānumāna on the grounds that a Madhyamaka and a realist cannot share a truly identical dharmin (one takes it as svabhāva-real, the other as empty). Kamalaśīla’s Madhyamakāloka replies that the shared dharmin is merely *unexamined conventional appearance* (avicārita-prasiddha), not a reified essence.',
    argueAndTeachPlaybook:
      'Explain why "Svātantrika" and "Prāsaṅgika" are retrospective Tibetan labels (11th–12th c. onward) for a genuine methodological divide over whether shared-subject pramāṇa syllogisms are coherent in emptiness debates.',
    linkedConceptIds: ['ekanevaviyoga-argument', 'kamalasila-madhyamakaloka'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'pramana-epistemology', 'tibetan-scholasticism'],
    primarySource: 'Śāntarakṣita, Tattvasaṃgraha; Kamalaśīla, Madhyamakāloka; Jñānagarbha, Satyadvayavibhaṅga',
    recallAnchor: 'Svātantrika: shared unexamined conventional dharmin validates formal syllogisms (vs. Prāsaṅgika prasaṅga-only).',
  },

  // 6. kamalasila-bhavanakrama-samye (5 added)
  {
    id: 'kamalasila-bhavanakrama-triad',
    name: 'Kamalaśīla’s Three Bhāvanākrama (Stages of Meditation)',
    tier: 'Basic',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'Three concise, crystal-clear practice manuals composed by Kamalaśīla at the request of Tibetan King Trisong Detsen around the time of the Samye Debate, charting the integrated path of great compassion (mahākaruṇā), bodhicitta, skillful means (upāya), śamatha (calm abiding), vipaśyanā (analytical insight), and non-conceptual gnosis (nirvikalpa-jñāna).',
    intuitiveAnalogy:
      'If Madhyamakālaṃkāra is the architectural blueprint of Nālandā philosophy, the Bhāvanākrama triad is the practical flight-manual showing how analytical reason matures into direct contemplative awakening.',
    mechanism:
      'Demonstrates that Mahāyāna meditation cannot bypass either ethics/compassion (the wing of method) or rigorous analytical discernment (the wing of wisdom): Bhāvanākrama I lays out the whole path from compassion to emptiness; II details śamatha/vipaśyanā mechanics; III directly refutes suddenist anti-intellectualism.',
    nuanceAndEdgeCases:
      'Notice the opening sequence of Bhāvanākrama I: Kamalaśīla places *karuṇā* (compassion) as the root of the entire path—even prior to wisdom—explicitly countering any quietist temptation to abandon active altruism.',
    argueAndTeachPlaybook:
      'Use Bhāvanākrama as the golden example of how high scholastic Madhyamaka–Pramāṇa philosophy in India was inseparable from step-by-step contemplative praxis.',
    linkedConceptIds: ['samye-debate-historiography', 'kamalasila-fire-sticks-bhutapratyaveksa', 'moheyan-wunian-quietism'],
    linkedSuiteIds: ['tibetan-scholasticism', 'early-buddhist-praxis'],
    primarySource: 'Kamalaśīla, Bhāvanākrama I, II, III (Sanskrit fragments, Tibetan Toh 3915–3917, Chinese T1664)',
    recallAnchor: 'Bhāvanākrama I–III: Karuṇā + Upāya + Śamatha/Vipaśyanā → Nirvikalpa-jñāna.',
  },
  {
    id: 'samye-debate-historiography',
    name: 'The Great Samye (bSam yas) Debate: Tibetan vs. Dunhuang Historiography',
    tier: 'Intermediate',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'The imperial doctrinal confrontation at Samye Monastery in central Tibet (c. 792–794 CE) under King Trisong Detsen between Indian Madhyamaka gradualist Kamalaśīla (tsen men pa) and Chinese Chan simultaneist Heshang Moheyan (ston mun pa)—known through two very different historical streams: later Tibetan chronicles (sBa bzhed, Bu ston) depicting a dramatic face-to-face victory and royal expulsion of Moheyan, versus contemporary Dunhuang manuscripts (esp. Wang Xi’s Dunwu dacheng zhengli jue, Pelliot chinois 4646) depicting a protracted series of written exchanges and even claiming Moheyan’s vindication.',
    intuitiveAnalogy:
      'Like reading two rival wartime dispatches of the same summit: both confirm the central philosophical clash, while each reshapes the ceremonial outcome to legitimate its own lineage.',
    mechanism:
      'Historians (Paul Demiéville, Luis O. Gómez, Sam van Schaik, Matthew Kapstein) show that whether the debate was one oral tournament or a multi-year dossier exchange, Trisong Detsen’s court ultimately institutionalized Indian Nālandā gradualism as Tibet’s state orthodoxy—though Chan quietist texts continued to circulate secretly in Dunhuang and influenced early Dzogchen/Mahāmudrā debates.',
    nuanceAndEdgeCases:
      'Later Tibetan polemicists (e.g., Sakya Paṇḍita in sDom gsum rab dbye) weaponized "the view of Hva shang" (ha shang gi lta ba) as a generic heretical label against rival Kagyu Mahāmudrā and Nyingma Dzogchen masters—often caricaturing Moheyan far beyond what Dunhuang texts show.',
    argueAndTeachPlaybook:
      'Teach students the gold-standard historiographical lesson: compare sBa bzhed (Tibetan triumph narrative) with Pelliot chinois 4646 (Dunhuang Chinese record) to distinguish historical complexity from later sectarian myth.',
    linkedConceptIds: ['kamalasila-bhavanakrama-triad', 'moheyan-wunian-quietism', 'kamalasila-fire-sticks-bhutapratyaveksa'],
    linkedSuiteIds: ['tibetan-scholasticism', 'chan-and-zen-philosophy'],
    primarySource: 'Wang Xi, Dunwu dacheng zhengli jue (P.ch. 4646); sBa bzhed; Kamalaśīla, Bhāvanākrama III',
    recallAnchor: 'Samye (792–794 CE): sBa bzhed (Kamalaśīla wins oral debate) vs. Dunhuang P.ch. 4646 (written dossier; Moheyan defends Chan orthodoxy).',
  },
  {
    id: 'moheyan-wunian-quietism',
    name: 'Heshang Moheyan’s Thesis: "White and Black Clouds" & Wunian (No-Thought)',
    tier: 'Intermediate',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'The Chan simultaneist position attributed to Heshang Moheyan (Mahāyāna) at Samye: all conceptual constructions (vikalpa / rtog pa)—whether unwholesome thoughts or virtuous conceptualizations like practicing generosity—equally obscure luminous Buddha-nature, just as both white clouds and black clouds block the sun; therefore, awakening requires immediate cessation of all ideation (amanasikāra / wunian 無念).',
    intuitiveAnalogy:
      'Whether a blindfold is woven of coarse black burlap (evil thoughts) or fine white silk (virtuous thoughts), both block your sight of the sun equally.',
    mechanism:
      'Draws on Northern/Baotang Chan readings of the Laṅkāvatāra, Vajracchedikā, and Vimalakīrti sūtras: since ultimate reality is non-conceptual (nirvikalpa), any conceptual practice only reinforces the subject-object split.',
    nuanceAndEdgeCases:
      'Dunhuang manuscripts (P.ch. 4646) reveal that Moheyan did NOT simply reject morality outright; he argued that once non-conceptual awareness is realized, the six pāramitās operate spontaneously without ego-grasping ("practicing without conceptualizing practitioner, recipient, or gift"), whereas deliberate conceptual striving suits only duller capacities.',
    argueAndTeachPlaybook:
      'Steelman Moheyan using the "white and black clouds" analogy and Dunhuang’s Vimalakīrti citations BEFORE presenting Kamalaśīla’s refutation—this turns a cartoon into a deep philosophical dilemma.',
    linkedConceptIds: ['samye-debate-historiography', 'kamalasila-fire-sticks-bhutapratyaveksa', 'kamalasila-upaya-prajna-critique'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'tibetan-scholasticism'],
    primarySource: 'Wang Xi, Dunwu dacheng zhengli jue (P.ch. 4646); Kamalaśīla, Bhāvanākrama III',
    recallAnchor: 'Moheyan: Virtuous & unvirtuous thoughts = white & black clouds blocking sun → drop all conceptualization (wunian).',
  },
  {
    id: 'kamalasila-fire-sticks-bhutapratyaveksa',
    name: 'Kamalaśīla’s Analytical Fire-Sticks & Critique of Mere Acintanā',
    tier: 'Advanced',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'Kamalaśīla’s central epistemic counter-argument in Bhāvanākrama III: merely stopping conceptual thought (amanasikāra / acintanā) does not produce non-conceptual wisdom (nirvikalpa-jñāna); it induces only dull mental blankness (like fainting or the ānimitta/asaṃjñi states), because cognitive delusion is uprooted only by analytical discernment of reality (bhūtapratyavekṣā), which ignites non-conceptual wisdom just as rubbing two sticks produces a fire that burns up the sticks themselves.',
    intuitiveAnalogy:
      'Turning off all the lights in a dark room does not expose the rope as not a snake—you need a bright flashlight (analytical prajñā) to inspect the corner so the illusion of the snake truly vanishes.',
    mechanism:
      'Refutes Moheyan’s equation "no-thought = wisdom": absence of thought is merely a *privative* mental vacuum (common to deep sleep, fainting, and non-Buddhist trance), whereas *nirvikalpa-jñāna* is the *positive* direct realization of emptiness born from exhaustive logical and contemplative deconstruction of inherent existence.',
    nuanceAndEdgeCases:
      'Kamalaśīla cites the Kāśyapaparivarta Sūtra’s fire-sticks simile specifically to reconcile conceptual method with non-conceptual fruit: bhūtapratyavekṣā IS conceptual during the path, yet its very operation destroys the root of conceptuality (grāhya-grāhaka) and self-consumes into pure nirvikalpa-jñāna.',
    argueAndTeachPlaybook:
      'Present the Kāśyapaparivarta fire-sticks metaphor as the definitive Indian answer to the paradox "How can conceptual reasoning lead to a non-conceptual realization?"',
    linkedConceptIds: ['moheyan-wunian-quietism', 'kamalasila-upaya-prajna-critique', 'kamalasila-bhavanakrama-triad'],
    linkedSuiteIds: ['pramana-epistemology', 'tibetan-scholasticism'],
    primarySource: 'Kamalaśīla, Bhāvanākrama III (citing Kāśyapaparivarta Sūtra)',
    recallAnchor: 'Mere non-thinking = fainting/blankness; bhūtapratyavekṣā = two sticks making fire that consumes both sticks.',
  },
  {
    id: 'kamalasila-upaya-prajna-critique',
    name: 'Kamalaśīla’s Upāya–Prajñā Union & Critique of Quietist Soteriology',
    tier: 'Intermediate',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'Kamalaśīla’s ethical-soteriological argument that discarding the six perfections (generosity, ethics, patience, vigor) as "white clouds" destroys skillful means (upāya) and leaves the practitioner trapped in passive quietism or Hīnayāna-like cessation, contradicting the Vimalakīrtinirdeśa dictum: "Wisdom not embraced by skillful means is bondage; wisdom embraced by skillful means is liberation."',
    intuitiveAnalogy:
      'A bird trying to fly with one wing: cutting off compassionate action (upāya) in the name of non-conceptuality grounded the practitioner on the runway of sterile indifference.',
    mechanism:
      'Replies directly to Moheyan’s "white clouds" simile: virtuous conceptual actions guided by emptiness are NOT clouds blocking the sun; they are the indispensable karmic and compassionate fuel required to accumulate the two collections (merit and wisdom) for Buddhahood.',
    nuanceAndEdgeCases:
      'Kamalaśīla carefully concedes that a Buddha’s ultimate actions are spontaneous and non-conceptual (anābhoga), yet insists that until Buddhahood is reached, training in conscious compassion and moral discipline is obligatory.',
    argueAndTeachPlaybook:
      'Use Vimalakīrti’s "upāya + prajñā" principle to show why Kamalaśīla fought Samye on *ethical* as much as *epistemic* grounds.',
    linkedConceptIds: ['moheyan-wunian-quietism', 'kamalasila-fire-sticks-bhutapratyaveksa'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'tibetan-scholasticism'],
    primarySource: 'Kamalaśīla, Bhāvanākrama I & III (citing Vimalakīrtinirdeśa & Akṣayamatinirdeśa)',
    recallAnchor: 'Vimalakīrti rule: Prajñā without Upāya = bondage; discarding pāramitās severs Mahāyāna compassion.',
  },

  // 7. critical-buddhism-controversy (5 added)
  {
    id: 'matsumoto-dhatuvada-critique',
    name: 'Matsumoto Shirō’s Dhātuvāda ("Locus-Monism") Critique',
    tier: 'Intermediate',
    subfield: 'critical-buddhism-controversy',
    definition:
      'Matsumoto Shirō’s provocative structural thesis ("The Doctrine of Tathāgatagarbha Is Not Buddhist," 1986/1989) asserting that Tathāgatagarbha thought embodies dhātuvāda—a generative monism in which a singular, real, unconditioned substratum (locus / dhātu) serves as the ontological ground of plural dharmas (super-locus)—which is structurally identical to Upaniṣadic Ātman–Brahman essentialism and diametrically opposed to Buddhist pratītyasamutpāda.',
    intuitiveAnalogy:
      'Imagine a giant ocean (single real locus) pushing up temporary waves (derivative super-locus): Matsumoto insists that Buddhism rejects ANY underlying permanent ocean-substance, teaching instead only interdependent ripples with no substrate underneath.',
    mechanism:
      'Defines true Buddhism by a strict structural criterion: temporal, non-foundational dependent co-arising (pratītyasamutpāda) and non-self (anātman). Any doctrine that posits an original, unproduced, singular source (dhātu / tathatā / One Mind) generating or supporting phenomenal diversity is classified as non-Buddhist dhātuvāda.',
    nuanceAndEdgeCases:
      'Matsumoto applies this razor not only to the Ratnagotravibhāga and Awakening of Faith, but also to Huayan, Japanese hongaku Zen, and even Tibetan Shentong—leaving primarily early Nikāya dependent origination and strict Nāgārjunian/Gelug emptiness (rang stong) as authentically Buddhist.',
    argueAndTeachPlaybook:
      'Draw Matsumoto’s famous "L (Locus) → S (Super-locus)" diagram on the board, then ask students whether the Ratnagotravibhāga’s tathatā actually *generates* dharmas causally or merely names their *emptiness*.',
    linkedConceptIds: ['hakamaya-hongaku-critique', 'king-ruegg-rejoinder', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'buddhist-modernism-reform'],
    primarySource: 'Matsumoto Shirō, Engi to kū (1989); "The Doctrine of Tathāgatagarbha Is Not Buddhist" in Pruning the Bodhi Tree (1997)',
    recallAnchor: 'Matsumoto: Dhātuvāda (singular locus → plural dharmas) = Ātman monism ≠ pratītyasamutpāda.',
  },
  {
    id: 'hakamaya-hongaku-critique',
    name: 'Hakamaya Noriaki’s Critique of Hongaku ("Original Enlightenment") & Topicalism',
    tier: 'Intermediate',
    subfield: 'critical-buddhism-controversy',
    definition:
      'Hakamaya Noriaki’s polemic in Hongaku shisō hihan (Critique of Original Enlightenment Thought, 1989) arguing that Buddhism is fundamentally "Critical" (hihan: rooted in rational discrimination dharma-vicaya, verbal language, faith in causality, and active ethical discernment), whereas Tathāgatagarbha and Japanese medieval hongaku ("all things as they are are already Buddha") exemplify anti-critical "topicalism" (borrowing Giambattista Vico’s topica vs. critica) that suppresses reason and legitimizes social injustice.',
    intuitiveAnalogy:
      'If every status quo—"wars, hierarchies, and social discrimination"—is blessed as "already the natural expression of Original Enlightenment," then moral critique becomes impossible.',
    mechanism:
      'Links ontology directly to ethics and historical politics: Hakamaya charges that Sōtō Zen’s reliance on hongaku/tathāgatagarbha fostered (1) anti-intellectual disdain for words and logic, (2) complicity in Japanese imperial wartime nationalism, and (3) institutional tolerance of *sabetsu* (social discrimination against Burakumin via karmic fatalism and uncritical acceptance of "things as they are").',
    nuanceAndEdgeCases:
      'Hakamaya’s intervention was sparked by the 1979 Machida affair (where a Sōtō leader denied Burakumin discrimination at a world religion conference). Even critics of Hakamaya acknowledge the moral urgency of his social critique while disputing his sweeping historical claim that hongaku/tathāgatagarbha is inherently authoritarian.',
    argueAndTeachPlaybook:
      'Connect Hakamaya’s critique directly back to Kamalaśīla at Samye: Hakamaya explicitly champions Kamalaśīla’s analytical *prajñā* and linguistic discernment against Moheyan’s non-conceptual "topical" quietism!',
    linkedConceptIds: ['matsumoto-dhatuvada-critique', 'king-ruegg-rejoinder', 'kamalasila-fire-sticks-bhutapratyaveksa'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'japanese-modern-kyoto', 'buddhist-modernism-reform'],
    primarySource: 'Hakamaya Noriaki, Hongaku shisō hihan (1989) & Hihan Bukkyō (1990); Pruning the Bodhi Tree (1997)',
    recallAnchor: 'Hakamaya: Buddhism = Critica (reason, language, dharma-vicaya, justice) vs. Hongaku = Topica (quietism, status-quo complicity).',
  },
  {
    id: 'king-ruegg-rejoinder',
    name: 'Rejoinders to Critical Buddhism: Sallie B. King & D.S. Ruegg',
    tier: 'Advanced',
    subfield: 'critical-buddhism-controversy',
    definition:
      'Major scholarly defenses of Tathāgatagarbha against Critical Buddhism: Sallie B. King ("The Doctrine of Buddha-Nature Is Impeccably Buddhist," analyzing the Buddha Nature Treatise / Foxing lun) argues that Buddha-nature is NOT an ontological Ātman-substance generating things, but a dynamic relational *possibility/activity* grounded in emptiness and thusness; David Seyfort Ruegg shows that Indian Tathāgatagarbha works carefully avoid substantialist satkāyadṛṣṭi and operate within an apophatic-soteriological framework.',
    intuitiveAnalogy:
      'Saying "a human being has the potential for language" does not posit a tiny invisible homunculus-speaker sitting inside the throat; similarly, Buddha-nature names an open relational capacity for awakening, not an Upaniṣadic soul-monad.',
    mechanism:
      'Exposes a hidden premise in Matsumoto’s dhātuvāda charge: Matsumoto reads Indian *dhātu* and Chinese *Foxing* through a static Greco-Vedāntic substance-attribute lens, ignoring that in Paramārtha’s Foxing lun and the RGV, Buddha-nature is explicitly equated with *tathatā* (which is *śūnyatā*, not a causal creator-essence).',
    nuanceAndEdgeCases:
      'Jacqueline Stone and Peter Gregory further complicate Hakamaya’s political thesis: historical Japanese *hongaku* texts were not uniformly reactionary—some egalitarian movements (like Nichiren or inclusive Pure Land/Zen reformers) drew on universal Buddha-nature to challenge aristocratic exclusivity!',
    argueAndTeachPlaybook:
      'Stage a rigorous seminar debate: Matsumoto/Hakamaya vs. King/Ruegg/Stone—forcing students to test whether "dhātuvāda" fits *Awakening of Faith* better than it fits Indian *Ratnagotravibhāga*.',
    linkedConceptIds: ['matsumoto-dhatuvada-critique', 'hakamaya-hongaku-critique', 'rgv-sunyata-corrective'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'chinese-buddhist-schools'],
    primarySource: 'Sallie B. King, Buddha Nature (1991) & Pruning the Bodhi Tree (1997); D.S. Ruegg, La théorie du tathāgatagarbha et du gotra (1969)',
    recallAnchor: 'King & Ruegg: Buddhadhātu = active relational capacity grounded in emptiness, NOT an Upaniṣadic Ātman.',
  },
  {
    id: 'shentong-vs-rangtong',
    name: 'Tibetan Hermeneutics: Rangtong (Intrinsic Emptiness) vs. Shentong (Extrinsic Emptiness)',
    tier: 'Expert',
    subfield: 'critical-buddhist-controversy',
    definition:
      'The defining Tibetan scholastic debate over how to read the Ratnagotravibhāga and third-turning Tathāgatagarbha sūtras: Tsongkhapa’s Gelug Rangtong ("self-empty") treats Tathāgatagarbha as provisional (*neyārtha*) teaching pointing ultimately to the emptiness of the mind’s own inherent existence; Dolpopa Sherab Gyaltsen’s Jonang Shentong ("other-empty") treats ultimate luminous Buddha-nature as definitive (*nītārtha*), empty only of *other* (extrinsic adventitious stains) while non-empty of its own eternal, luminous qualities.',
    intuitiveAnalogy:
      'Rangtong insists that even the golden core has no "independent gold-essence" (it is empty of self-existence); Shentong replies that the sky is empty of *clouds* (other-empty), not empty of its own open clarity.',
    mechanism:
      'Diverges over the "Three Turnings of the Wheel" (Saṃdhinirmocana Sūtra): Rangtong takes the Second Turning (Prajñāpāramitā / Nāgārjuna) as definitive (*nītārtha*) and the Third Turning / Tathāgatagarbha as pedagogical (*neyārtha*); Shentong takes the Third Turning / RGV as the definitive summit correcting mere negation.',
    nuanceAndEdgeCases:
      'Crucial nuance: Karma Kagyu (8th Karmapa Mikyö Dorje) and Nyingma (Mipham Gyatso) often resist both extremes—critiquing Dolpopa’s seemingly eternalist *shentong* while defending a non-substantialist "experiential/gnostic emptiness" (*rig stong* / *shentong* in Madhyamaka key) against overly dry Gelug negation.',
    argueAndTeachPlaybook:
      'Never caricature Shentong as crude Hindu Vedānta or Rangtong as nihilism; anchor both positions in their exact reading of RGV 1.154–155 and the Saṃdhinirmocana’s Three Turnings.',
    linkedConceptIds: ['rgv-sunyata-corrective', 'rgv-three-meanings-of-garbha', 'mipham-santarakshita-synthesis'],
    linkedSuiteIds: ['tibetan-scholasticism', 'nagarjuna-madhyamaka'],
    primarySource: 'Dolpopa, Ri chos nges don rgya mtsho; Tsongkhapa, Legs bshad snying po; Mipham, dBu ma rgyan rnam bshad',
    recallAnchor: 'Rangtong (Gelug: RGV is neyārtha; even garbha is self-empty) vs. Shentong (Jonang: RGV is nītārtha; empty of stains, full of gnosis).',
  },
  {
    id: 'mipham-santarakshita-synthesis',
    name: 'Mipham’s Harmonization of Śāntarakṣita, Clear Light & Rangtong–Shentong',
    tier: 'Expert',
    subfield: 'critical-buddhist-controversy',
    definition:
      'The nineteenth-century Rimé (non-sectarian) Nyingma synthesis of Jamgön Mipham Jamyang Namgyal Gyatso, who wrote a landmark commentary on Śāntarakṣita’s Madhyamakālaṃkāra arguing that Śāntarakṣita’s Yogācāra–Svātantrika framework—when paired with the Ratnagotravibhāga’s luminous nature of mind—bridges conventional reflexive awareness (svasaṃvedana), Madhyamaka emptiness, and Dzogchen/Tantra clear-light gnosis without falling into eternalism.',
    intuitiveAnalogy:
      'Using two lenses in a single binocular: the Rangtong lens guarantees zero metaphysical reification (everything lacks inherent existence), while the Shentong/Luminosity lens reveals the inseparable expressive clarity of awareness (emptiness is not a dead void).',
    mechanism:
      'Distinguishes two perspectives on the Two Truths: in *analytical/enumerated* ultimate truth (rnam grangs pa’i don dam, Svātantrika’s ekānekaviyoga), emptiness is a pure non-affirming negation; in *coalesced/non-enumerated* ultimate truth (rnam grangs min pa’i don dam), emptiness and luminosity (gsal stong zung ’jug) are indivisible—linking Śāntarakṣita directly to Tathāgatagarbha.',
    nuanceAndEdgeCases:
      'Mipham’s defense of Śāntarakṣita’s conventional *svasaṃvedana* against Tsongkhapa’s Gelug critique sparked fierce late-19th/early-20th-century scholastic exchanges in eastern Tibet (Kham), demonstrating the enduring vitality of Suite 12’s synthesis.',
    argueAndTeachPlaybook:
      'Close Suite 12 with Mipham’s insight: Śāntarakṣita’s Yogācāra–Madhyamaka and the Ratnagotravibhāga are not rival islands, but twin pillars of Indo-Tibetan non-dualism.',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'shentong-vs-rangtong', 'santarakshita-svasamvedana-conventional'],
    linkedSuiteIds: ['tibetan-scholasticism', 'vajrayana-tantra'],
    primarySource: 'Mipham Gyatso, dBu ma rgyan gyi rnam bshad ’jam dbyangs bla ma dgyes pa’i zhal lung',
    recallAnchor: 'Mipham: Śāntarakṣita’s Svātantrika (analytical emptiness) + RGV luminosity → union of clarity and emptiness.',
  },

  // Additional concepts across subfields to bring addedConcepts = 36 (total 45 >= 42)
  {
    id: 'adventitious-stains-logic',
    name: 'The Epistemic Asymmetry of Adventitious Stains (Āgantuka-upakleśa)',
    tier: 'Basic',
    subfield: 'prabhasvaracitta-and-early-tgs',
    definition:
      'The foundational principle—running from AN 1.49–52 through Dharmakīrti (PV 2.208–211) and Ratnagotravibhāga 1.55–66—that luminous awareness and adventitious afflictions are epistemically asymmetrical: wisdom is grounded in reality (seeing things as they are), whereas afflictions depend on error (viparyāsa / ignorance) and therefore lack a permanent foothold once insight arises.',
    intuitiveAnalogy:
      'Darkness and light do not battle on equal terms: darkness has no positive essence to fight back when a lamp enters, because darkness is merely the absence of light.',
    mechanism:
      'Proves liberation is irreversible and structurally achievable: because greed, hatred, and delusion depend on mistaken perception of permanence/self, sustained cognition of reality starves their causal condition while insight reinforces itself.',
    nuanceAndEdgeCases:
      'Dharmakīrti’s Pramāṇavārttika (Pramāṇasiddhi chapter, vv. 207–211) integrates the exact Pāli/Mahāsāṃghika *prakṛtiprabhāsvara* formula into rigorous Buddhist logic—showing how Buddha-nature luminosity entered Pramāṇa epistemology!',
    argueAndTeachPlaybook:
      'Cite Dharmakīrti PV 2.208 alongside RGV 1.55 to show that "luminous mind + adventitious stains" is not merely devotional poetry, but a rigorous epistemological argument.',
    linkedConceptIds: ['nikaya-pabhassara-citta', 'mahasamghika-luminosity', 'rgv-samala-vs-nirmala'],
    linkedSuiteIds: ['pramana-epistemology', 'buddhavacana-nikayas'],
    primarySource: 'AN 1.49–52; Ratnagotravibhāga 1.55–66; Dharmakīrti, Pramāṇavārttika 2.207–211',
    recallAnchor: 'Stains = error-dependent (removable); Luminosity = reality-aligned (irreversible once unveiled).',
  },
  {
    id: 'dharmadhatu-and-tathata-dynamics',
    name: 'Dharmadhātu as Soteriological Matrix (Hetu vs. Phala)',
    tier: 'Intermediate',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The Ratnagotravibhāga’s systematic deployment of the term dhātu ("element," "cause," "realm") to explain how the ultimate reality (dharmadhātu) operates simultaneously as the *causal basis* (hetu) of awakening in sentient beings and the *fruitional perfection* (phala) in Buddhas.',
    intuitiveAnalogy:
      'Pure gold inside muddy ore (cause/potential) and the same gold refined into a royal crown (fruit/actualization): the metallic element (dhātu) bridges both states.',
    mechanism:
      'Resolves the old Abhidharma puzzle of how conditioned practices can yield an unconditioned fruit (nirvāṇa): ordinary conditioned practices do not *create* the unconditioned out of thin air; they *remove obstructions* to the unconditioned dharmadhātu already abiding as gotra.',
    nuanceAndEdgeCases:
      'Note that Sautrāntikas treated dhātu as causal "seeds" (bīja), while RGV shifts dhātu from impermanent causal seeds to the unconditioned *tathatā*—triggering Matsumoto’s later *dhātuvāda* critique.',
    argueAndTeachPlaybook:
      'Trace the semantic evolution of the single Sanskrit word *dhātu*: 18 sense-elements (Abhidharma) → causal seed (Sautrāntika) → Buddha-nature (Mahāparinirvāṇa/RGV).',
    linkedConceptIds: ['rgv-three-meanings-of-garbha', 'mahaparinirvana-buddhadhatu', 'matsumoto-dhatuvada-critique'],
    linkedSuiteIds: ['theravada-abhidhamma', 'sautrantika-critique'],
    primarySource: 'Ratnagotravibhāga 1.29–44; Mahāyānasaṃgraha (comparative contrast)',
    recallAnchor: 'Dhātu bridges cause (hetu in beings) and fruit (phala in Buddhas) via obstruction-removal.',
  },
  {
    id: 'four-conditions-of-buddhahood-rgv',
    name: 'The Four Obstacles & Four Antidotes to Realizing Tathāgatagarbha (RGV 1.29–41)',
    tier: 'Advanced',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'Ratnagotravibhāga’s diagnostic map of four classes of beings who fail to recognize the Buddha-embryo—ordinary worldlings, non-Buddhists (tīrthakas), Śrāvakas, and Pratyekabuddhas—each blocked by one of four corresponding errors (respectively: clinging to self, delighting in saṃsāra, fear of suffering, and attachment to solitary peace), cured by cultivating the four transcendent qualities (purity, self-sovereignty, bliss, permanence).',
    intuitiveAnalogy:
      'Four locked doors in a palace, each requiring a specific counter-key rather than a single master crowbar.',
    mechanism:
      'Integrates the four guṇapāramitās of the Śrīmālādevī into a systematic path psychology for Bodhisattvas, mapping each perfection directly onto a specific spiritual blockage.',
    nuanceAndEdgeCases:
      'Notice the structural alignment: Śrāvakas fear cyclic suffering and flee into premature peace, so they need the perfection of *bliss* (sukha-pāramitā); Pratyekabuddhas remain attached to solitary extinction, needing *permanence* (nitya-pāramitā) of compassionate Buddha-activity.',
    argueAndTeachPlaybook:
      'Use this 4×4 matrix to show how RGV turns abstract ontological epithets (nitya, sukha, ātman, śubha) into precision clinical diagnostics for specific contemplative pathologies.',
    linkedConceptIds: ['srimala-four-gunaparamitas', 'rgv-authorship-and-vajrapadas'],
    linkedSuiteIds: ['early-sectarianism', 'prajnaparamita-mahayana'],
    primarySource: 'Ratnagotravibhāga 1.29–41',
    recallAnchor: '4 spiritual pathologies (tīrthaka, worldling, śrāvaka, pratyekabuddha) ↔ 4 guṇapāramitā antidotes.',
  },
  {
    id: 'bodhisattvabhumi-vs-rgv-gotra',
    name: 'Prakṛtistha-gotra vs. Samudānīta-gotra (Innate vs. Cultivated Lineage)',
    tier: 'Intermediate',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The twofold classification of spiritual lineage (gotra) inherited from the Bodhisattvabhūmi and systematized in RGV 1.149–152: prakṛtistha-gotra (naturally abiding lineage—beginningless innate capacity) and samudānīta/paripuṣṭa-gotra (acquired/nourished lineage—cultivated through hearing Dharma, ethics, and meditation), corresponding respectively to Dharmakāya and the two Form Bodies (Sambhogakāya and Nirmāṇakāya).',
    intuitiveAnalogy:
      'A buried vein of gold ore (prakṛtistha) versus the mining, smelting, and minting work (samudānīta) that turns raw ore into circulating royal coinage (Form Bodies).',
    mechanism:
      'Reconciles innate Buddha-nature with the necessity of rigorous gradual path-accumulation: innate gotra produces Dharmakāya (since unconditioned truth is already complete), whereas cultivated gotra is strictly necessary to manifest Sambhogakāya and Nirmāṇakāya for the benefit of beings.',
    nuanceAndEdgeCases:
      'In Xuanzang’s Yogācāra (Cheng weishi lun), prakṛtistha-gotra consists of *conditioned* beginningless pure seeds (anāsrava-bīja), whereas in RGV 1.149–152, prakṛtistha-gotra is *unconditioned* Thusness—marking a decisive fault line between Indian Yogācāra and Tathāgatagarbha.',
    argueAndTeachPlaybook:
      'Map the two gotras to the Three Bodies (Trikāya): Prakṛtistha → Dharmakāya; Samudānīta → Rūpakāya (Sambhoga + Nirmāṇa).',
    linkedConceptIds: ['rgv-three-meanings-of-garbha', 'rgv-samala-vs-nirmala'],
    linkedSuiteIds: ['yogacara-cittamatra'],
    primarySource: 'Ratnagotravibhāga 1.149–152; Asaṅga, Bodhisattvabhūmi (Gotrapaṭala)',
    recallAnchor: 'Prakṛtistha (innate) → Dharmakāya; Samudānīta (cultivated) → Rūpakāyas.',
  },
  {
    id: 'jnanagarbha-satyadvayavibhanga',
    name: 'Jñānagarbha’s Satyadvayavibhaṅga & Mereological Conventionalism',
    tier: 'Advanced',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'The immediate precursor to Śāntarakṣita’s synthesis: Jñānagarbha’s Differentiation of the Two Truths (Satyadvayavibhaṅga), which defines conventional truth (saṃvṛti) as "that which satisfies only when left unanalyzed" (avicāraikaramaṇīya) and distinguishes *true conventionality* (tathya-saṃvṛti: causally effective appearances like real water) from *false conventionality* (mithyā-saṃvṛti: causally ineffective illusions like mirages).',
    intuitiveAnalogy:
      'A movie projection: inside the cinema, a recorded glass of water obeys cinematic continuity differently from a hallucination painted over the lens, even though neither holds real H2O upon exiting the theater.',
    mechanism:
      'Gives Svātantrika–Madhyamaka an internal Dharmakīrtian criterion (arthakriyā-sāmarthya, causal efficacy) to preserve empirical ethics, medicine, and logic inside conventional truth without conceding ultimate svabhāva.',
    nuanceAndEdgeCases:
      'While Jñānagarbha leaned toward Sautrāntika–Svātantrika (allowing external-style causally effective phenomena conventionally), his student Śāntarakṣita took Jñānagarbha’s two-truths taxonomy and upgraded its conventional level to Yogācāra cittamātra.',
    argueAndTeachPlaybook:
      'Use Jñānagarbha’s "true vs. false conventionality" (tathya vs. mithyā saṃvṛti) to show how Svātantrika avoids the caricature that "if everything is empty, hallucinations and real poison are equally real."',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'svatantrika-autonomous-syllogism'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'pramana-epistemology'],
    primarySource: 'Jñānagarbha, Satyadvayavibhaṅga vv. 3–12 (with Svavṛtti)',
    recallAnchor: 'Jñānagarbha: Tathya-saṃvṛti (causally effective appearances) vs. Mithyā-saṃvṛti (mirages); both collapse under ultimate analysis.',
  },
  {
    id: 'kamalasila-madhyamakaloka',
    name: 'Kamalaśīla’s Madhyamakāloka: Refuting Ultimate Cittamātra',
    tier: 'Expert',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'Kamalaśīla’s masterwork (Illumination of the Middle Way) systematically integrating scriptural hermeneutics (nītārtha vs. neyārtha) with Dharmakīrtian epistemology to prove that even the Yogācāra non-dual "paratantra" consciousness fails ultimate analysis under the ekānekaviyoga inference and dependent origination.',
    intuitiveAnalogy:
      'Showing that a stage magician who discards all props yet claims the *projection-screen itself* is unproduced and self-existent has merely shifted the illusion onto the screen.',
    mechanism:
      'Attacks the Yogācāra claim that non-dual consciousness (paratantra-svabhāva) possesses *paramārtha-sat* (ultimate existence) simply because it lacks subject-object duality (parikalpita): lacking duality does NOT grant intrinsic self-nature (svabhāva), because any momentary conscious event still arises dependently from causes and dissolves under unity/plurality scrutiny.',
    nuanceAndEdgeCases:
      'Kamalaśīla also defends the *definitive* (nītārtha) status of the Prajñāpāramitā/Akṣayamatinirdeśa sūtras against the Yogācāra *Saṃdhinirmocana Sūtra* claim that the Third Turning supersedes the Second Turning.',
    argueAndTeachPlaybook:
      'Highlight how Madhyamakāloka and Bhāvanākrama are two halves of one career: Madhyamakāloka demolishes Yogācāra *ontological* ultimacy; Bhāvanākrama demolishes Chan *contemplative* anti-intellectualism.',
    linkedConceptIds: ['satyakara-alikakara-dilemma', 'svatantrika-autonomous-syllogism', 'kamalasila-bhavanakrama-triad'],
    linkedSuiteIds: ['yogacara-cittamatra', 'nagarjuna-madhyamaka'],
    primarySource: 'Kamalaśīla, Madhyamakāloka (Toh 3887)',
    recallAnchor: 'Madhyamakāloka: Freedom from subject-object duality ≠ svabhāva; non-dual consciousness is still dependent and empty.',
  },
  {
    id: 'paramartha-amalavijnana-bridge',
    name: 'Paramārtha’s Amalavijñāna (Ninth Stainless Consciousness) & San-wu-xing',
    tier: 'Advanced',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The sixth-century Indian translator-philosopher Paramārtha’s (499–569 CE) creative synthesis in China—found in translations/commentaries such as the Foxing lun (Buddha Nature Treatise) and Shiba kong lun—positing a ninth "stainless consciousness" (amalavijñāna / amoluoshi) beneath the karmically tainted eight consciousnesses, identifying it with tathatā/tathāgatagarbha.',
    intuitiveAnalogy:
      'A pure golden riverbed running beneath muddy floodwaters (ālayavijñāna): when the flood recedes, the river does not vanish into nothingness—its stainless bedrock remains.',
    mechanism:
      'Attempted to resolve the tension in Vasubandhu’s Yogācāra between conditioned ālaya and unconditioned awakening: by treating ālaya as a hybrid locus of liberation-and-delusion that dissolves at awakening, amalavijñāna becomes the luminous non-dual core uncovered after *āśrayaparāvṛtti*.',
    nuanceAndEdgeCases:
      'Xuanzang (in the 7th century) vehemently rejected Paramārtha’s "ninth consciousness" as unorthodox in India, insisting that stainless gnosis (jñāna) is the transformed eighth consciousness (ādarśajñāna), not a separate ninth vijñāna.',
    argueAndTeachPlaybook:
      'Show students the exact lineage from Paramārtha’s amalavijñāna → Awakening of Faith (Qixinlun) → Huayan/Tiantai/Chan mind-ground doctrines.',
    linkedConceptIds: ['lanka-garbha-alaya-fusion', 'qixinlun-one-mind-two-gateways', 'king-ruegg-rejoinder'],
    linkedSuiteIds: ['yogacara-cittamatra', 'chinese-buddhist-schools'],
    primarySource: 'Paramārtha, Foxing lun (T1610) & Shiba kong lun (T1616)',
    recallAnchor: 'Paramārtha: 8th ālaya (impure/hybrid) dissolves → 9th amalavijñāna (stainless tathatā) revealed.',
  },
  {
    id: 'ti-yong-and-suiyuan-bubian',
    name: 'Essence–Function (Ti–Yong) & Thusness Unchanging Yet Accordant (B変/随縁)',
    tier: 'Advanced',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'The East Asian ontological grammar forged by Awakening of Faith commentators (especially Huayan master Fazang) around *ti* (體, essence = Thusness) and *yong* (用, dynamic function = manifestation), famously formulated as Thusness being simultaneously "unchanging" (bubian 不變) in its nature yet "according with conditions" (suiyuan 隨緣) to manifest both saṃsāra and awakening.',
    intuitiveAnalogy:
      'Gold remains unchanging in its metallic density (bubian) whether cast into a pure temple bell or a cracked cooking pot (suiyuan).',
    mechanism:
      'Bridges Indian static unconditioned *tathatā* with dynamic East Asian Mahāyāna: without losing its purity, Thusness responds seamlessly to pure or impure conditions, avoiding a rigid dualism between an inert absolute and a mechanical samsāric world.',
    nuanceAndEdgeCases:
      'Critics (both Xuanzang’s Faxiang school and modern Critical Buddhists) object that *suiyuan* ("Thusness according with conditions") edges dangerously close to *parināma* (emanationism / dhātuvāda), turning emptiness into a cosmic creative substance.',
    argueAndTeachPlaybook:
      'Have students compare Fazang’s *bubian–suiyuan* with Nāgārjuna’s *śūnyatā = pratītyasamutpāda*: is *suiyuan* just dependent arising read from the side of Mind, or covert emanationism?',
    linkedConceptIds: ['qixinlun-one-mind-two-gateways', 'qixinlun-vasana-perfuming', 'matsumoto-dhatuvada-critique'],
    linkedSuiteIds: ['chinese-buddhist-schools', 'chan-and-zen-philosophy'],
    primarySource: 'Fazang, Dasheng Qixinlun yiji (T1846); Dasheng Qixinlun (T1666)',
    recallAnchor: 'Ti–Yong: Thusness is Bubian (unchanging essence) yet Suiyuan (accords with conditions in function).',
  },
  {
    id: 'ghanavyuha-alaya-garbha',
    name: 'Ghanavyūha Sūtra: Harmonizing Ālaya, Garbha, and Nirvikalpa',
    tier: 'Expert',
    subfield: 'lankavatara-and-awakening-of-faith',
    definition:
      'A late Indian Mahāyāna sūtra (T681/T682; Toh 110) deeply influential in both Tibet and China that presents the "Dense Array" (Ghanavyūha) buddha-realm and explicitly identifies the bhūmi-ground of the ālayavijñāna with the pure tathāgatagarbha, explaining how non-dual awareness appears as the eight consciousnesses without losing its intrinsic purity.',
    intuitiveAnalogy:
      'A clear crystal resting beside colored fabrics takes on red or blue hues without its internal crystalline structure turning red or blue.',
    mechanism:
      'Provides canonical *Buddhavacana* authority for harmonizing Yogācāra consciousness-only with Tathāgatagarbha luminosity, later quoted extensively by Dolpopa (for Shentong), Śāntarakṣita/Kamalaśīla (for conventional cittamātra), and Huayan/Chan masters.',
    nuanceAndEdgeCases:
      'Notice how rival schools cherry-pick different verses from Ghanavyūha: Shentongpas quote its praise of pure ālaya-garbha as ultimate, while Svātantrikas quote its teaching that *bhūmi* / *ālaya* appearances are ultimately empty.',
    argueAndTeachPlaybook:
      'Point out Ghanavyūha Sūtra as a prime example of late Indian "hybrid sūtra" literature bridging Laṅkāvatāra Yogācāra, Tathāgatagarbha, and early Tantric clear-light tropes.',
    linkedConceptIds: ['lanka-garbha-alaya-fusion', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['yogacara-cittamatra', 'vajrayana-tantra'],
    primarySource: 'Ghanavyūhasūtra (T681 tr. Divākara; T682 tr. Amoghavajra; Toh 110)',
    recallAnchor: 'Ghanavyūha: late Indian canonical bridge equating pure ground of ālaya with tathāgatagarbha.',
  },
  {
    id: 'karmasiddhi-and-samye-aftermath',
    name: 'Post-Samye Legacy: From Bsam yas to Early Dzogchen & Mahāmudrā',
    tier: 'Advanced',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'The long-term institutional and philosophical aftermath of the Samye Debate in Tibet: although royal decree favored Kamalaśīla’s gradualist Nālandā curriculum, subtle resonances of sudden/non-conceptual Chan (e.g., *cig car ba* / *amanasikāra* lineages) survived in Dunhuang and collided with 11th–13th century scholastic debates over Mahāmudrā ("Self-sufficient White Remedy," *dkar po chig thub*) and Dzogchen.',
    intuitiveAnalogy:
      'A river officially channeled into one main canal (Nālandā gradualism) still seeps underground into neighboring aquifers, resurfacing centuries later in new forms.',
    mechanism:
      'Explains why Tibetan masters like Sakya Paṇḍita, Dolpopa, Tsongkhapa, and Karma Kagyu thinkers kept re-litigating "Hva shang’s view" 400–600 years later: the tension between *analytical path-construction* and *direct recognition of innate awareness* never disappeared.',
    nuanceAndEdgeCases:
      'Modern scholarship (Sam van Schaik, Carmen Meinert, Jackson) demonstrates that while Nyingma Dzogchen and Kagyu Mahāmudrā differ structurally from Moheyan’s Chan (incorporating Tantric empowerment, ethical vows, and Madhyamaka view), early Dunhuang Chan texts and Dzogchen shared some terminology (*lhan cig skyes*, *rtog med*).',
    argueAndTeachPlaybook:
      'Show students why Samye is not an isolated 8th-century museum piece: understanding Kamalaśīla vs. Moheyan is the key to understanding every Tibetan debate on sudden realization vs. gradual scholasticism.',
    linkedConceptIds: ['samye-debate-historiography', 'moheyan-wunian-quietism', 'mipham-santarakshita-synthesis'],
    linkedSuiteIds: ['tibetan-scholasticism', 'vajrayana-tantra', 'chan-and-zen-philosophy'],
    primarySource: 'Sakya Paṇḍita, sDom gsum rab dbye; Dunhuang Pelliot tibétain 116 / 812; van Schaik (2015)',
    recallAnchor: 'Samye aftermath: "Hva shang’s view" becomes Tibet’s perennial foil in Mahāmudrā/Dzogchen debates.',
  },
  {
    id: 'stone-gregory-hongaku-nuance',
    name: 'Historical Reassessment of Hongaku: Jacqueline Stone & Peter Gregory',
    tier: 'Advanced',
    subfield: 'critical-buddhism-controversy',
    definition:
      'Contemporary historical counter-arguments (Jacqueline Stone, *Original Enlightenment and the Transformation of Medieval Japanese Buddhism*; Peter Gregory on Zongmi) showing that while Critical Buddhists rightly diagnose specific social abuses, *hongaku* thought was far more internally varied—and far less uniformly reactionary or anti-practice—than Hakamaya’s binary of "good critical reason vs. evil topicalist quietism" allows.',
    intuitiveAnalogy:
      'Saying "all knives are tools of murder because assassins used knives" overlooks that surgeons use the exact same steel to save lives.',
    mechanism:
      'Demonstrates historically that: (1) medieval Tendai hongaku texts still prescribed rigorous ritual, contemplation, and moral precepts alongside innate enlightenment; and (2) egalitarian reformers frequently invoked universal Buddha-nature to reject caste, gender exclusion, and clerical elitism.',
    nuanceAndEdgeCases:
      'Stone notes a methodological irony: Critical Buddhism itself depends on a rigid essentialist definition of "true Buddhism" (reducing a 2,500-year polyphonic tradition to one narrow normative core), arguably mirroring the very essentialism it attacks.',
    argueAndTeachPlaybook:
      'Offer Stone’s balanced verdict: affirm Critical Buddhism’s ethical vigilance against quietist complicity while rejecting its ahistorical claim that all Buddha-nature/hongaku thought is non-Buddhist.',
    linkedConceptIds: ['hakamaya-hongaku-critique', 'king-ruegg-rejoinder'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'buddhist-modernism-reform'],
    primarySource: 'Jacqueline I. Stone, Original Enlightenment and the Transformation of Medieval Japanese Buddhism (1999); Pruning the Bodhi Tree (1997)',
    recallAnchor: 'Stone: Hongaku wasn’t monolithically quietist/reactionary; Critical Buddhism risks its own historical essentialism.',
  },
  {
    id: 'three-natures-and-garbha-bridge',
    name: 'Trisvabhāva Recast via Tathāgatagarbha (Pariniṣpanna as Luminous Garbha)',
    tier: 'Expert',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The structural convergence between Yogācāra’s Three Natures (parikalpita, paratantra, pariniṣpanna) and Tathāgatagarbha in texts like Paramārtha’s Foxing lun and the Ratnagotravibhāga tradition: parikalpita corresponds to adventitious illusions, paratantra to the conditioned stream of mind, and pariniṣpanna (perfected reality = tathatā) corresponds to the naturally luminous Buddha-nature.',
    intuitiveAnalogy:
      'In the classic Yogācāra rope-and-snake analogy, the imaginary snake is parikalpita, the braided hemp is paratantra, and the hemp’s emptiness of snakehood—viewed through Tathāgatagarbha—is the pure luminous clear ground (pariniṣpanna).',
    mechanism:
      'Allows later Indo-Tibetan and Chinese scholastics to harmonize Maitreya’s Yogācāra works (Madhyāntavibhāga, Mahāyānasūtrālaṃkāra) with the Ratnagotravibhāga under a unified "Five Dharmas of Maitreya" corpus.',
    nuanceAndEdgeCases:
      'Note the sharp divergence: in classical Yogācāra (Madhyāntavibhāga 1.1), *abhūtaparikalpa* (unreal imagination = paratantra) is the locus that exists and is empty of duality; in *Foxing lun*, Tathāgatagarbha/pariniṣpanna itself becomes the sovereign locus.',
    argueAndTeachPlaybook:
      'Ask advanced learners why the Tibetan canon groups *Madhyāntavibhāga* and *Uttaratantra* together under Maitreya even though their underlying ontologies subtly pull in different directions.',
    linkedConceptIds: ['rgv-authorship-and-vajrapadas', 'paramartha-amalavijnana-bridge', 'shentong-vs-rangtong'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tibetan-scholasticism'],
    primarySource: 'Paramārtha, Foxing lun (T1610); Maitreya, Madhyāntavibhāga & Ratnagotravibhāga',
    recallAnchor: 'Maitreya bridge: Parikalpita = stains; Paratantra = stream; Pariniṣpanna = luminous tathatā/garbha.',
  },
  {
    id: 'santarakshita-inference-of-buddhanature-compatibility',
    name: 'Reconciling Svātantrika Niḥsvabhāvatā with Luminous Mind',
    tier: 'Expert',
    subfield: 'santarakshita-yogacara-svatantrika',
    definition:
      'The subtle structural affinity between Śāntarakṣita’s Yogācāra–Svātantrika–Madhyamaka and Tathāgatagarbha: because Śāntarakṣita accepts non-dual, self-luminous reflexive awareness (svasaṃvedana) as the *conventional* essence of mind while negating only *ultimate intrinsic existence* (svabhāva), his system leaves conceptual room for clear-light awareness (prabhāsvara) as a conventional/gnostic reality that is itself empty of inherent existence.',
    intuitiveAnalogy:
      'Refining clear crystal: denying that the crystal possesses an unconditioned, non-dependent "crystal-substance" (svabhāva) does not turn the crystal into opaque mud—its transparent luminosity remains as dependent appearance.',
    mechanism:
      'Explains why Nyingma, Kagyu, and later Tibetan thinkers (Longchenpa, Śākya Chokden, Mipham) repeatedly drew on Śāntarakṣita’s Madhyamakālaṃkāra alongside the Ratnagotravibhāga, whereas strict Gelug Prāsaṅgikas resisted svasaṃvedana.',
    nuanceAndEdgeCases:
      'Caution: Śāntarakṣita himself does NOT write a commentary on the Ratnagotravibhāga nor champion *tathāgatagarbha* explicitly in Madhyamakālaṃkāra; the synthesis is structural and exploited most fully by Kamalaśīla’s *nirvikalpa* passages and Tibetan commentators like Mipham.',
    argueAndTeachPlaybook:
      'Clarify for accuracy: distinguish what Śāntarakṣita *explicitly wrote* (Madhyamakālaṃkāra: conventional cittamātra + ultimate ekānekaviyoga) from how *later Tibetan traditions* fused it with Tathāgatagarbha.',
    linkedConceptIds: ['santarakshita-two-truths-hierarchy', 'santarakshita-svasamvedana-conventional', 'mipham-santarakshita-synthesis'],
    linkedSuiteIds: ['tibetan-scholasticism', 'vajrayana-tantra'],
    primarySource: 'Śāntarakṣita, Madhyamakālaṃkāra; Mipham, dBu ma rgyan rnam bshad',
    recallAnchor: 'Śāntarakṣita keeps conventional svasaṃvedana + ultimate emptiness → structural bridge for Tibetan clear-light syntheses.',
  },
  {
    id: 'srimala-three-refuges-unity',
    name: 'Śrīmālādevī’s Unity of the Three Refuges in the Ekayāna',
    tier: 'Intermediate',
    subfield: 'srimaladevi-and-ekayana',
    definition:
      'Queen Śrīmālā’s reinterpretation of taking refuge (śaraṇagamana): the Dharma and Saṅgha refuges are ultimate only insofar as they converge in the Tathāgata-Dharmakāya; therefore, Śrāvakas and Pratyekabuddhas take only a *provisional/limited* refuge until they enter the One Vehicle and take refuge in the ultimate Tathāgata.',
    intuitiveAnalogy:
      'Taking shelter under a temporary waystation roof during a storm versus arriving at the permanent royal citadel.',
    mechanism:
      'Provides the direct scriptural foundation for the Ratnagotravibhāga’s opening three Vajrapadas (Buddha, Dharma, Saṅgha) and explains why the RGV begins with the Three Jewels before introducing the Tathāgatagarbha.',
    nuanceAndEdgeCases:
      'Careful: Śrīmālādevī does NOT reject the historical Buddha, Dharma, or monastic Saṅgha conventionally; she subordinates *parochial* Arhat attainment to universal Buddhahood as the sole final refuge (*ekayāna* = *ekadharmakāya*).',
    argueAndTeachPlaybook:
      'Link Śrīmālādevī’s Refuge chapter directly to RGV vv. 1.5–23: RGV takes over Śrīmālā’s exact argument that Dharma and Saṅgha are non-ultimate refuges compared to the Buddha.',
    linkedConceptIds: ['srimala-ekayana-and-avidyavasabhumi', 'rgv-authorship-and-vajrapadas'],
    linkedSuiteIds: ['councils-and-canonization', 'prajnaparamita-mahayana'],
    primarySource: 'Śrīmālādevīsiṃhanādasūtra (Ch. 6, "Taking Refuge"); Ratnagotravibhāga 1.19–22',
    recallAnchor: 'Śrīmālādevī → RGV 1.19–22: Dharma & Saṅgha are provisional refuges; only Buddha/Dharmakāya is ultimate refuge (Ekayāna).',
  },
  {
    id: 'kamalasila-samatha-vipasyana-yuganaddha',
    name: 'Yuganaddha: Union of Śamatha and Vipaśyanā in Bhāvanākrama II',
    tier: 'Intermediate',
    subfield: 'kamalasila-bhavanakrama-samye',
    definition:
      'Kamalaśīla’s meditative architecture in Bhāvanākrama II (mirroring Samdhinirmocana Sūtra Ch. 8) requiring the balanced pairing (yuganaddha) of calm abiding (śamatha—stabilizing focus without distraction or dullness) and special analytical insight (vipaśyanā—investigating the emptiness of inner and outer phenomena): śamatha without vipaśyanā cannot uproot afflictions, while vipaśyanā without śamatha shakes like a candle in the wind.',
    intuitiveAnalogy:
      'A lamp placed inside a draft-free glass lantern: śamatha is the glass shelter keeping the flame steady; vipaśyanā is the bright flame itself revealing the emptiness of things.',
    mechanism:
      'Diagnostically distinguishes *laya* (mental sinking/dullness, which mimics peaceful emptiness!) from *auddhatya* (restless agitation), giving concrete antidotes before transitioning into analytical investigation of the five aggregates and mind-only.',
    nuanceAndEdgeCases:
      'Notice how Bhāvanākrama II integrates Śāntarakṣita’s two-step progression directly into seated meditation: first contemplate external objects as mind-only (cittamātra), then investigate mind itself as neither one nor many (madhyamaka)!',
    argueAndTeachPlaybook:
      'Show students how Kamalaśīla turns Śāntarakṣita’s *philosophical* ascent (MA v. 92) into a *seated contemplative sequence* in Bhāvanākrama II!',
    linkedConceptIds: ['kamalasila-bhavanakrama-triad', 'santarakshita-two-truths-hierarchy', 'kamalasila-fire-sticks-bhutapratyaveksa'],
    linkedSuiteIds: ['early-buddhist-praxis', 'tibetan-scholasticism'],
    primarySource: 'Kamalaśīla, Bhāvanākrama II (Toh 3916)',
    recallAnchor: 'Bhāvanākrama II: Śamatha (steady glass) + Vipaśyanā (flame) → meditate external objects as mind → dissolve mind via Madhyamaka.',
  },
  {
    id: 'anavaranajñana-and-tathagatagarbha-karman',
    name: 'Spontaneous Buddha-Activity (Anābhoga-karman) in RGV Ch. 4',
    tier: 'Advanced',
    subfield: 'ratnagotravibhaga-systematics',
    definition:
      'The culminating seventh Vajrapada of the Ratnagotravibhāga: once stainless Thusness (nirmalā tathatā) is realized, enlightened activity (buddha-karman) operates continuously, effortlessly, and without conceptual deliberation (anābhoga / nirvikalpa) to ripen beings according to their capacities, illustrated by nine majestic similes (Indra’s gem, celestial drum, clouds, Brahmā, sun, wish-fulfilling jewel, echo, space, and earth).',
    intuitiveAnalogy:
      'Like sunlight warming and ripening diverse crops across a valley without forming a conceptual plan ("Now I shall shine on this wheat stalk")—responding purely to each recipient’s readiness.',
    mechanism:
      'Solves the classical Buddhist puzzle: if a Buddha has eliminated all conceptual thinking (vikalpa) and craving, how can a Buddha still teach, act, and save beings? RGV answers via *pūrvapraṇidhāna* (past vows) + *dharmadhātu* resonance operating effortlessly like an echo or raincloud.',
    nuanceAndEdgeCases:
      'Notice the symmetry of RGV’s literary design: Chapter 1 uses **nine similes** (from the Tathāgatagarbha Sūtra) for concealed Buddha-nature; Chapter 4 uses **nine similes** for unobstructed, effortless Buddha-activity!',
    argueAndTeachPlaybook:
      'Teach the symmetry of RGV’s two 9-simile series: 9 similes of *hidden potential* (Ch. 1) ↔ 9 similes of *spontaneous manifestation* (Ch. 4).',
    linkedConceptIds: ['rgv-authorship-and-vajrapadas', 'tgs-nine-similes'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'vajrayana-tantra'],
    primarySource: 'Ratnagotravibhāga Ch. 4 (Tathāgatakṛtyakriyādhikāra, vv. 4.1–98)',
    recallAnchor: 'RGV Ch. 1 (9 similes of hidden garbha) ↔ Ch. 4 (9 similes of effortless anābhoga Buddha-activity).',
  },
];
