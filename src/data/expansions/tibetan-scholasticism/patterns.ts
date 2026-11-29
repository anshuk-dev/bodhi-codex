import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Samye Ghost-Slur: Equating Rivals with Heshang Moheyan',
    subfield: 'nga-dar-phyi-dar',
    mechanics:
      'Across seven centuries, whenever a Tibetan scholastic wants to discredit an opponent’s non-conceptual contemplation (e.g., Sakya Paṇḍita vs. dkar po chig thub, Tsongkhapa vs. pre-analytic blanking), they label it a revival of Heshang Moheyan’s Samye quietism.',
    canonicalExamples: [
      'Kamalaśīla, Bhāvanākrama III',
      'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2',
      'Tsongkhapa, Lam rim chen mo (Śamatha–Vipaśyanā critique)',
    ],
    recognitionCue:
      'Any Tibetan polemic contrasting "analytical vipaśyanā" against "mere non-mentation" (yid la mi byed pa / amanasikāra).',
    teachingHook:
      'Ask students: why did a 2-year debate from the 790s still decide 15th-century monastic politics? Because Samye established analytical wisdom as Tibet’s badge of Indian orthodoxy.',
    linkedConceptIds: ['bsam-yas-debate-aftermath', 'dkar-po-chig-thub-critique'],
  },
  {
    name: 'Indian-Provenance Gatekeeping vs. Indigenous Revelation',
    subfield: 'sakya-pandita-realism',
    mechanics:
      'Sarma reformers (Yeshe Ö, Rinchen Zangpo, Sakya Paṇḍita) police doctrine by demanding verified Sanskrit Indian ancestry, whereas Nyingma (Rongzompa, Longchenpa) and Kagyu apologists defend revelation and direct lineage realization through internal coherence.',
    canonicalExamples: [
      'Yeshe Ö’s Royal Ordinance',
      'Sakya Paṇḍita, Sdom gsum rab dbye & Thub pa’i dgongs gsal',
      'Longchenpa, Theg mchog mdzod',
    ],
    recognitionCue:
      'Debates turning on Sanskrit grammatical/tantric pedigree ("Did an Indian pandit translate this?") versus experiential truth.',
    teachingHook:
      'Show how this mirrors early Buddhist canonization debates (authenticity via *sutta-vinaya* concordance vs. Mahāyāna *pratibhāna* inspiration).',
    linkedConceptIds: ['phyi-dar-lo-tsawa-revival', 'thub-pai-dgongs-gsal-hermeneutics'],
  },
  {
    name: 'Borrowed Logic, Opposing Ontology (Sangphu vs. Sakya & Gelug)',
    subfield: 'sakya-pandita-realism',
    mechanics:
      'Phya pa’s Sangphu debate pedagogy (bsdus grwa, definitions, consequence-chains) becomes the universal linguistic software of Tibetan monasteries—even after Sakya Paṇḍita refutes Phya pa’s realist universals and Tsongkhapa redirects it toward Prāsaṅgika.',
    canonicalExamples: [
      'Phya pa Chos kyi seng ge, Tshad ma’i bsdus pa',
      'Sakya Paṇḍita, Tshad ma rigs gter',
      'Gelug Yig cha (textbook) debate manuals',
    ],
    recognitionCue:
      'Distinguish *pedagogical debate form* (shared from Phya pa) from *ontological commitment* (realist spyi vs. Sakya nominalism vs. Gelug conventional tshad ma).',
    teachingHook:
      'Compare it to Aristotelian logic adopted by medieval nominalists and realists alike to argue opposite metaphysics.',
    linkedConceptIds: ['phya-pa-bsdus-grwa', 'tshad-ma-rigs-gter-apoha'],
  },
  {
    name: 'Two-Track Hermeneutic: Splitting Nāgārjuna into Reasoning vs. Praise',
    subfield: 'dolpopa-jonang-shentong',
    mechanics:
      'To reconcile Nāgārjuna’s relentless negations with luminous Buddha-nature, Jonang, Kagyu, and Nyingma exegetes divide Nāgārjuna’s corpus into analytical Yukti treatises (teaching rang stong) and devotional Stotra hymns like Dharmadhātustava (teaching gzhan stong / luminous gnosis).',
    canonicalExamples: [
      'Dolpopa, Ri chos nges don rgya mtsho',
      'Tāranātha, Gzhan stong snying po',
      '3rd Karmapa & Jamgön Kongtrul’s commentaries on Dharmadhātustava',
    ],
    recognitionCue:
      'Whenever an author quotes Dharmadhātustava ("just as butter pervades milk...") alongside Mūlamadhyamakakārikā.',
    teachingHook:
      'Gelug scholars counter by reading Dharmadhātustava as describing the natural clarity of mind *empty of true existence*, not an unconditioned Shentong substance.',
    linkedConceptIds: ['taranatha-jonang-systematization', 'rang-stong-vs-gzhan-stong'],
  },
  {
    name: 'The Qualifier War: Adding "Truly Established" (Bden grub) to Negations',
    subfield: 'tsongkhapa-gelug-prasangika',
    mechanics:
      'Tsongkhapa inserts the epistemological modifier "truly established" (bden par grub pa) into Madhyamaka negations ("forms do not *truly* exist") to save conventional existence; Sakya critics attack this exact modifier as an un-Candrakīrtian Svātantrika hedge.',
    canonicalExamples: [
      'Tsongkhapa, Lam rim chen mo & Legs bshad snying po',
      'Gorampa, Lta ba’i shan ’byed',
      'Taktsang Lotsawa, Grub mtha’ kun shes',
    ],
    recognitionCue:
      'Watch for Tibetan qualifiers like *bden par* ("truly"), *rang bzhin gyis* ("intrinsically"), and *don dam par* ("ultimately").',
    teachingHook:
      'Make students translate MMK 1.1 with and without Tsongkhapa’s bracketed "[truly]": that single bracket generates 500 years of commentary.',
    linkedConceptIds: ['dgag-bya-identification', 'bden-grub-svabhava-target', 'gorampa-chad-rtag-critique'],
  },
  {
    name: 'Provisional Ladder vs. Final Summit (Approximate vs. Actual Ultimate)',
    subfield: 'gorampa-sakya-critique',
    mechanics:
      'Sakya (Gorampa) and Nyingma (Mipham) scholars defuse Gelug polemics by treating Gelug’s conceptual non-affirming negation (med dgag) as a valid *preliminary stage* (rnam grangs pa’i don dam) rather than the final non-dual realization (rnam grangs ma yin pa’i don dam).',
    canonicalExamples: [
      'Gorampa, Lta ba’i shan ’byed & Nges don rab gsal',
      'Ju Mipham, Nges shes sgron me Question 1',
      'Śāntarakṣita, Madhyamakālaṃkāra v. 70 (origin of the distinction)',
    ],
    recognitionCue:
      'Terms *rnam grangs pa’i don dam* (enumerated/approximate ultimate) vs. *rnam grangs ma yin pa’i don dam* (non-enumerated ultimate).',
    teachingHook:
      'This distinction lets Mipham agree with Tsongkhapa on Monday (while doing reasoning) and Longchenpa on Tuesday (in meditative equipoise).',
    linkedConceptIds: ['lta-bai-shan-byed-nihilism-diagnosis', 'mipham-nges-shes-sgron-me'],
  },
  {
    name: 'Pushing Epistemic Foundations Out of Prāsaṅgika (The Eight Uncommon Tenets)',
    subfield: 'tsongkhapa-gelug-prasangika',
    mechanics:
      'Tsongkhapa systematically purges Prāsaṅgika of Yogācāra and Svātantrika crutches—rejecting ālayavijñāna, svasaṃvedana, autonomous syllogisms, and conventional intrinsic marks—forcing karmic continuity and memory onto nominal dependency and conditioned "disintegratedness" (zhig pa).',
    canonicalExamples: [
      'Tsongkhapa, Dbu ma dgongs pa rab gsal',
      'Dka’ gnad brgyad kyi zin bris (Notes on the Eight Difficult Points)',
      'Jamyang Zhepa, Grub mtha’ chen mo',
    ],
    recognitionCue:
      'Any Gelug text arguing that memory works *without* rang rig or rebirth karma works *without* kun gzhi.',
    teachingHook:
      'Ask why Tsongkhapa accepted the philosophical cost of making "disintegratedness" a conditioned causal entity: to avoid reifying an ālaya storehouse.',
    linkedConceptIds: ['eight-uncommon-tenets', 'refutation-of-svasamvedana', 'non-analytical-cessation-refutation'],
  },
  {
    name: 'Mirror-and-Sky Dualism vs. Non-Dual Coalescence',
    subfield: 'dolpopa-jonang-shentong',
    mechanics:
      'Where Dolpopa’s Shentong stresses a stark asymmetry between illusory clouds (conditioned, self-empty) and the unchanging sky (unconditioned, other-empty), Sakya’s snang stong zung ’jug and Dzogchen’s ka dag + lhun grub keep appearance and emptiness non-dually fused.',
    canonicalExamples: [
      'Dolpopa, Ri chos nges don rgya mtsho',
      'Gorampa, Nges don rab gsal',
      'Longchenpa, Tshig don mdzod',
    ],
    recognitionCue:
      'Check whether relative phenomena are discarded as external stains on an unconditioned substrate (Dolpopa) or recognized as the Ground’s inseparable radiant display (Sakya/Dzogchen).',
    teachingHook:
      'Shows why Dzogchen and Sakya Lam ’bras cannot simply be equated with Jonang Shentong despite sharing luminous vocabulary.',
    linkedConceptIds: ['rang-stong-vs-gzhan-stong', 'snang-stong-zung-jug', 'gzhi-triune-ground-ontology'],
  },
  {
    name: 'Transforming Consciousness (Vijñāna) into Wisdom (Jñāna)',
    subfield: 'kagyu-mahamudra-synthesis',
    mechanics:
      'Rather than annihilating the Yogācāra eight consciousnesses, Kagyu (3rd Karmapa) and Nyingma masters map how each deluded consciousness converts directly into one of the Five Wisdoms once subject-object grasping drops.',
    canonicalExamples: [
      '3rd Karmapa Rangjung Dorje, Rnam shes ye shes ’byed pa',
      'Longchenpa, Tshig don mdzod & Sems nyid ngal gso',
      'Jamgön Kongtrul, Shes bya kun khyab',
    ],
    recognitionCue:
      'Pairings of ālayavijñāna → mirror-like wisdom, kliṣṭamanas → wisdom of equality, manovijñāna → discriminating wisdom, five sense consciousnesses → all-accomplishing wisdom.',
    teachingHook:
      'Demonstrates continuity between Indian Yogācāra (Mahāyānasūtrālaṃkāra) and Tibetan contemplative psychology.',
    linkedConceptIds: ['rangjung-dorje-buddha-nature', 'rigpa-vs-sems'],
  },
  {
    name: 'Turning-of-the-Wheel Hermeneutic Inversion',
    subfield: 'dolpopa-jonang-shentong',
    mechanics:
      'Every Tibetan school’s metaphysics can be predicted from how it ranks the Second Turning (Prajñāpāramitā) vs. Third Turning (Tathāgatagarbha / Saṃdhinirmocana) as definitive (nges don) or provisional (drang don).',
    canonicalExamples: [
      'Tsongkhapa, Legs bshad snying po (Second Turning definitive)',
      'Dolpopa, Ri chos nges don rgya mtsho (Third Turning definitive)',
      'Ju Mipham, Mkhas ’jug & Nges shes sgron me (harmonized parity)',
    ],
    recognitionCue:
      'Look for citations of *Akṣayamatinirdeśa Sūtra* (Madhyamaka canon) versus *Saṃdhinirmocana Sūtra* Ch. 7 (Yogācāra/Shentong canon).',
    teachingHook:
      'A master diagnostic key: tell me which Turning a Tibetan lama puts on top, and I’ll predict their stance on med dgag, Buddha-nature, and Three Natures.',
    linkedConceptIds: ['dolpopa-three-turnings-hermeneutic', 'shentong-trisvabhava-realignment'],
  },
  {
    name: 'From Philosophical Thesislessness to Soteriological Recognition',
    subfield: 'kagyu-mahamudra-synthesis',
    mechanics:
      'Kagyu (Mikyö Dorje, Padma Karpo) and Nyingma (Longchenpa) reinterpret Candrakīrti’s "no thesis" (dam bca’ med pa) not as mere logical evasion, but as opening directly into uncontrived ordinary awareness / rigpa free of mental fabrication.',
    canonicalExamples: [
      '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta',
      'Padma Karpo, Phyag rgya chen po’i man ngag',
      'Longchenpa, Gnas lugs mdzod',
    ],
    recognitionCue:
      'Arguments linking Candrakīrti’s *apratijñā* ("no thesis") directly to Maitrīpa’s *amanasikāra* or *tha mal gyi shes pa*.',
    teachingHook:
      'Contrasts sharply with Gelug, where "no thesis" means strictly "no *autonomous* thesis holding intrinsic marks" (leaving plenty of conventional theses intact).',
    linkedConceptIds: ['mikyo-dorje-shentong-defense', 'padma-karpo-tha-mal-shes-pa'],
  },
  {
    name: 'Two Meanings of "Ground" (Kun gzhi vs. Gzhi)',
    subfield: 'nyingma-dzogchen-mipham',
    mechanics:
      'Dzogchen and Jonang insist on splitting the ambiguous Tibetan term *kun gzhi* ("all-ground"): *kun gzhi rnam shes* is the impure, karmically neutral Yogācāra storehouse consciousness to be transcended, whereas *gzhi* / *kun gzhi ye shes* is primordial radiant Buddha-nature.',
    canonicalExamples: [
      'Longchenpa, Tshig don mdzod Ch. 1–2',
      'Dolpopa, Ri chos nges don rgya mtsho',
      '3rd Karmapa, Rnam shes ye shes ’byed pa',
    ],
    recognitionCue:
      'Watch carefully whenever a text criticizes "resting in kun gzhi" as a subtle meditative detour rather than true rigpa.',
    teachingHook:
      'Saves students from thinking Dzogchen simply worships Yogācāra’s ālayavijñāna.',
    linkedConceptIds: ['rigpa-vs-sems', 'gzhi-triune-ground-ontology', 'shentong-trisvabhava-realignment'],
  },
  {
    name: 'Co-Emergent Transformation vs. Sequential Suppressive Antidotes',
    subfield: 'nyingma-dzogchen-mipham',
    mechanics:
      'While Sūtra gradualism (and Kadampa lojong) treats afflictions as poisons to be uprooted or inverted through deliberate antidotes, Inner Tantra and Dzogchen treat arising thoughts and passions as self-liberated waves of awareness (rang grol) the instant rigpa recognizes their empty-luminous source.',
    canonicalExamples: [
      'Gampopa, Lhan cig skyes sbyor',
      'Longchenpa, Ngal so skor gsum',
      'Chekawa, Blo sbyong don bdun ma (contrast case)',
    ],
    recognitionCue:
      'Metaphors of snake uncoiling its own knots, drawing on water, or thief entering an empty house.',
    teachingHook:
      'Always emphasize the prerequisite: self-liberation requires *rigpa recognition* (ngo shes), otherwise unguarded indulgence is merely ordinary saṃsāra.',
    linkedConceptIds: ['ka-dag-primordial-purity', 'sahaja-mahamudra', 'kadampa-lojong-mind-training'],
  },
  {
    name: 'Monastic Curriculum as Institutionalized Debate (Yig cha Tradition)',
    subfield: 'tsongkhapa-gelug-prasangika',
    mechanics:
      'After Tsongkhapa and Sakya Paṇḍita, major monasteries (Sera, Drepung, Ganden; Dzongsar, Sakya; Karma Shri Nalanda) codified regional textbook lineages (*yig cha*—such as Jetsunpa, Panchen, Jamyang Zhepa) where Phya pa’s *bsdu grwa* logic trains monks to defend subtle philosophical positions orally.',
    canonicalExamples: [
      'Sera Jetsun Chökyi Gyaltsen, Yig cha manuals',
      'Panchen Sonam Drakpa, Dbu ma spyi don',
      'Jamyang Zhepa, Grub mtha’ chen mo',
    ],
    recognitionCue:
      'Debate formulas ("It follows that the subject X... because Y... I accept / reason not established / no pervasion").',
    teachingHook:
      'Explains why Tibetan scholasticism preserved dazzling philosophical diversity *within* the Gelug order itself (e.g., Sera Je vs. Drepung Gomang).',
    linkedConceptIds: ['phya-pa-bsdus-grwa', 'tha-snyad-tshad-ma-conventional-pramana'],
  },
  {
    name: 'Rimé Preservation Against Monopolistic Consolidation',
    subfield: 'kagyu-mahamudra-synthesis',
    mechanics:
      'Responding to 17th-century Central Tibetan sectarian censorship (such as the closure of Jonang monasteries and suppression of rival polemics), 19th-century Kham masters compiled encyclopedic anthologies preserving every lineage’s authentic texts in their native philosophical register.',
    canonicalExamples: [
      'Jamgön Kongtrul, Gdams ngag mdzod & Shes bya kun khyab',
      'Jamyang Khyentse Wangpo, Bka’ babs bdun ldan',
      'Ju Mipham, Mkhas ’jug',
    ],
    recognitionCue:
      'Encyclopedic *mdzod* (Treasury) compilations spanning Kagyu, Nyingma, Sakya, Jonang, and Gelug.',
    teachingHook:
      'Clarifies why "Rimé" means *unbiased preservation* rather than flattening doctrinal differences.',
    linkedConceptIds: ['rime-nonsectarian-synthesis', 'taranatha-jonang-systematization'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'pramana-epistemology',
    targetSuiteTitle: 'Buddhist Logic & Epistemology (Dignāga–Dharmakīrti)',
    bridgeConcept: 'Universals (Sāmānya/Spyi), Apoha & Svasaṃvedana',
    structuralParallel:
      'Sakya Paṇḍita’s Tshad ma rigs gter directly rescues Dharmakīrti’s apoha nominalism from Phya pa’s realist universals, while Tsongkhapa’s Eight Uncommon Tenets radically test Dharmakīrti by rejecting svasaṃvedana even conventionally.',
    keyContrast:
      'Indian Pramāṇa remained largely Yogācāra–Sautrāntika in ontology; Tibetan scholastics forced Pramāṇa into direct marriage or confrontation with Prāsaṅgika Madhyamaka.',
    teachingBridge:
      'Trace how Dharmakīrti’s "cognition illuminates itself like a lamp" is accepted by Mipham/Sakya conventionally yet dismantled by Tsongkhapa via Candrakīrti.',
  },
  {
    targetSuiteId: 'yogacara-cittamatra',
    targetSuiteTitle: 'Yogācāra, Vijñaptimātra & Eight Consciousnesses',
    bridgeConcept: 'Ālayavijñāna & Trisvabhāva Re-interpretations',
    structuralParallel:
      'Dolpopa’s Shentong splits Yogācāra’s Three Natures across Two Truths (making pariniṣpanna an unconditioned absolute), Shākya Chokden elevates Alīkākāra Yogācāra to Great Madhyamaka, and Tsongkhapa expels ālayavijñāna altogether.',
    keyContrast:
      'Classical Indian Yogācāra treats paratantra (causal flow of consciousness) as the real substrate of illusion; Dolpopa classifies paratantra as purely relative self-empty illusion.',
    teachingBridge:
      'Show students that "Yogācāra" plays three totally different roles in Tibetan thought: Dolpopa’s Shentong ally, Shākya Chokden’s Great Madhyamaka partner, and Tsongkhapa’s provisional foil.',
  },
  {
    targetSuiteId: 'sautrantika-critique',
    targetSuiteTitle: 'Sautrāntika Nominalism & Vasubandhu’s Kośa',
    bridgeConcept: 'Anti-Realism Toward Abstract Categories & Momentariness',
    structuralParallel:
      'Sakya Paṇḍita’s dismantling of Phya pa’s abstract spyi mirrors Sautrāntika’s critique of Sarvāstivāda’s real "possession" (prāpti) and unconditioned substances as mere nominal conventions.',
    keyContrast:
      'Sautrāntika settles on momentary svalakṣaṇa atoms/cognitions as ultimately real, whereas Tibetan Madhyamaka deconstructs even momentary particulars as empty of inherent nature.',
    teachingBridge:
      'Note how Tsongkhapa’s "karmic disintegratedness" (zhig pa) as a conditioned bridge echoes Sautrāntika’s search for causal continuity without an underlying substance.',
  },
  {
    targetSuiteId: 'prajnaparamita-mahayana',
    targetSuiteTitle: 'Prajñāpāramitā & Early Mahāyāna Sūtras',
    bridgeConcept: 'Bodhicitta, Lojong & Abhisamayālaṃkāra Curriculum',
    structuralParallel:
      'Atiśa’s Three Scopes and Kadampa lojong systematize Prajñāpāramitā wisdom and Śāntideva’s bodhicitta into monastic study, while Maitreya’s Abhisamayālaṃkāra becomes the foundational Tibetan path-structure treatise.',
    keyContrast:
      'Early Indian Prajñāpāramitā sūtras deploy sweeping apophatic paradox; Tibetan scholasticism maps that paradox onto graded stages (sa lam) and vows (sdom gsum).',
    teachingBridge:
      'Connect the Heart Sūtra’s "form is emptiness" directly to Sakya snang stong zung ’jug and Gelug’s interdependence of emptiness and dependent origination.',
  },
  {
    targetSuiteId: 'chan-and-zen-philosophy',
    targetSuiteTitle: 'Chan, Seon & Zen Philosophy',
    bridgeConcept: 'Sudden vs. Gradual Debate & Direct Mind-Pointing',
    structuralParallel:
      'The Samye Debate between Kamalaśīla and Heshang Moheyan mirrors the Chinese Southern–Northern Chan sudden/gradual split, while Padma Karpo and Longchenpa must constantly distinguish Mahāmudrā/Dzogchen from Chan quietism.',
    keyContrast:
      'East Asian Chan embraced Huineng’s "sudden awakening" positively; Tibetan institutional orthodoxy canonized Kamalaśīla’s gradualism and turned "Moheyan" into a term of critique.',
    teachingBridge:
      'Compare Dōgen’s "practice-realization oneness" and Chinul’s sudden-awakening/gradual-cultivation with Kagyu Sūtra-Mahāmudrā and Mipham’s two-stage ultimate.',
  },
  {
    targetSuiteId: 'councils-and-canonization',
    targetSuiteTitle: 'Early Saṅgha, Councils & Hermeneutics',
    bridgeConcept: 'Nītārtha vs. Neyārtha Hermeneutics & Canonical Authenticity',
    structuralParallel:
      'Early Buddhist debates over definitive vs. provisional sūtras explode in Tibet into the Legs bshad snying po vs. Ri chos nges don rgya mtsho conflict over Second vs. Third Turning supremacy, alongside Sarma vs. Nyingma canon authentication.',
    keyContrast:
      'Early Nikāya canonization focused on oral Vinaya/Sutta recension; Tibetan canonization (Kanjur/Tanjur by Bu ston, Nyingma Gyubum) had to adjudicate Sanskrit provenance, terma revelations, and conflicting Indian tantras.',
    teachingBridge:
      'Use Dolpopa’s Fourth Council (Bka’ bsdu bzhi pa) alongside Bu ston’s cataloguing to show how canon-shaping reflects philosophical power.',
  },
  {
    targetSuiteId: 'japanese-modern-kyoto',
    targetSuiteTitle: 'Japanese Traditions & The Kyoto School',
    bridgeConcept: 'Hongaku Original Enlightenment vs. Shentong & Dzogchen',
    structuralParallel:
      'Dolpopa’s innate luminous Dharmadhātu and Dzogchen’s primordial Ground (ka dag / lhun grub) share structural affinities with Tendai Hongaku ("original enlightenment") and Kūkai’s non-dual Dharmakāya—and attract remarkably similar Critical-Buddhism critiques.',
    keyContrast:
      'Japanese Hongaku arose inside Tiantai/Mikkyō Tendai synthesis without Prāsaṅgika scholastic debate; Tibetan Dzogchen and Shentong were continuously forged under intense Madhyamaka logical cross-examination.',
    teachingBridge:
      'Compare Hakamaya/Matsumoto’s Critical Buddhism attack on Hongaku ("dhātu-vāda") with Tsongkhapa’s and Gorampa’s critiques of Dolpopa’s Shentong.',
  },
  {
    targetSuiteId: 'analytic-buddhist-philosophy',
    targetSuiteTitle: 'Analytic & Cross-Cultural Buddhist Philosophy',
    bridgeConcept: 'Nominalism, Ineffability, Paraconsistency & Tsongkhapa’s Logic',
    structuralParallel:
      'Contemporary analytic philosophers (Garfield, Tillemans, Westerhoff, Newland) mine Tsongkhapa, Gorampa, and Sakya Paṇḍita for anti-foundationalist semantics, non-affirming negation logic, and debates over whether emptiness itself is expressible.',
    keyContrast:
      'Analytic commentators isolate Madhyamaka semantics from tantric soteriology; Tibetan scholastics treat Pramāṇa and Madhyamaka logic as directly continuous with Three-Vow ethics and meditative liberation.',
    teachingBridge:
      'Frame Tsongkhapa vs. Gorampa as a live analytic debate between semantic minimalism (med dgag leaves conventional truth intact) and dialetheic/ineffabilist transcendence (spros bral).',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-shentong-rejects-rangtong',
    trapName: 'Thinking Shentong Rejects Self-Emptiness Everywhere',
    subfield: 'dolpopa-jonang-shentong',
    severity: 'Classic',
    confusedPair: 'Universal denial of rang stong vs. restricted scope of rang stong',
    whySmartLearnersFallForIt:
      'Because Dolpopa fiercely attacks "Rangtongpas" in Ri chos nges don rgya mtsho, readers assume Shentong denies that phenomena are empty of intrinsic nature.',
    exactDistinction:
      'Dolpopa enthusiastically affirms rang stong (self-emptiness) for *all* relative conditioned phenomena (saṃsāra, parikalpita, paratantra); he rejects rang stong *only* when applied to the unconditioned ultimate Dharmadhātu.',
    primarySourceDisproof:
      'Dolpopa, Ri chos nges don rgya mtsho: relative truths are empty of self-nature (rang stong), while ultimate truth is empty of relative stains (gzhan stong).',
    quickDiagnosticTest:
      'Ask: "According to Dolpopa, does a table or a deluded thought have intrinsic nature?" Answer: No—relative things are 100% rang stong.',
    argueToExposeIt:
      'To claim Shentong rejects emptiness altogether misses why Dolpopa splits the Two Truths rather than abandoning Nāgārjuna.',
  },
  {
    id: 'dist-tsongkhapa-conventional-intrinsic',
    trapName: 'Believing Gelug Grants Intrinsic Existence Conventionally',
    subfield: 'tsongkhapa-gelug-prasangika',
    severity: 'Lethal',
    confusedPair: 'Conventional existence (tha snyad du yod pa) vs. conventional intrinsic character (tha snyad du rang mtshan gyis grub pa)',
    whySmartLearnersFallForIt:
      'Tsongkhapa vigorously defends conventional validity (tha snyad tshad ma) and conventional reality against over-negation, sounding superficially like Svātantrika.',
    exactDistinction:
      'In Tsongkhapa’s Prāsaṅgika, *Svātantrikas* accept intrinsic character (svalakṣaṇa) conventionally while denying true existence ultimately; *Prāsaṅgikas* deny intrinsic character and self-establishment *even conventionally*, leaving only nominal dependent imputation.',
    primarySourceDisproof:
      'Tsongkhapa, Legs bshad snying po & Lam rim chen mo: Prāsaṅgika refutes rang gi mtshan nyid kyis grub pa on both ultimate and conventional levels.',
    quickDiagnosticTest:
      'Check whether the text separates Gelug Prāsaṅgika from Svātantrika precisely on *conventional* rang mtshan.',
    argueToExposeIt:
      'If Tsongkhapa granted intrinsic existence conventionally, his entire Eight Uncommon Tenets distinction between Prāsaṅgika and Svātantrika would collapse.',
  },
  {
    id: 'dist-gorampa-equals-shentong',
    trapName: 'Conflating Gorampa’s Anti-Gelug Critique with Jonang Shentong',
    subfield: 'gorampa-sakya-critique',
    severity: 'Classic',
    confusedPair: 'Gorampa’s Sakya Spros-bral Rangtong vs. Dolpopa’s Gzhan stong',
    whySmartLearnersFallForIt:
      'Because both Gorampa and Dolpopa reject Tsongkhapa’s med dgag definition of emptiness, students group all non-Gelug critics into the Shentong camp.',
    exactDistinction:
      'Gorampa is an uncompromising *Rangtong* Madhyamika: in Lta ba’i shan ’byed, he attacks Dolpopa’s Shentong as *rtag lta* (eternalism) with the exact same ferocity he uses against Tsongkhapa’s *chad lta* (nihilism).',
    primarySourceDisproof:
      'Gorampa, Lta ba’i shan ’byed: explicitly defines Sakya spros bral against *both* Dolpopa (rtag lta) and Tsongkhapa (chad lta).',
    quickDiagnosticTest:
      'Ask how Gorampa classifies ultimate truth: if he denies it possesses any intrinsic positive essence and transcends all four extremes, he is firmly Rangtong.',
    argueToExposeIt:
      'Calling Gorampa a Shentongpa erases the central Sakya thesis that both Gelug med dgag and Jonang gzhan stong fall inside conceptual extremes.',
  },
  {
    id: 'dist-nyingma-no-logic',
    trapName: 'Assuming Nyingma Dzogchen Rejects Madhyamaka Analysis and Pramāṇa',
    subfield: 'nyingma-dzogchen-mipham',
    severity: 'Classic',
    confusedPair: 'Atiyoga direct non-conceptuality vs. anti-intellectualism',
    whySmartLearnersFallForIt:
      'Dzogchen emphasizes transcending conceptual mind (sems) and effortful logic, tempting readers to treat Nyingma as pure mysticism hostile to debate.',
    exactDistinction:
      'Nyingma scholastic giants from Rongzompa and Longchenpa to Ju Mipham mastered Indian Pramāṇa and Madhyamaka; Mipham explicitly validates analytical med dgag as an indispensable preliminary ladder leading to coalescent rigpa.',
    primarySourceDisproof:
      'Ju Mipham, Nges shes sgron me (Questions 1–7) & Mkhas ’jug; Longchenpa, Yid bzhin mdzod.',
    quickDiagnosticTest:
      'Notice whether Mipham discards conceptual reasoning or assigns it to the provisional approximate ultimate (rnam grangs pa’i don dam).',
    argueToExposeIt:
      'Mipham’s entire 19th-century curriculum was built precisely to prove Nyingma monks could beat Gelug debaters on Dharmakīrti and Candrakīrti while defending Atiyoga.',
  },
  {
    id: 'dist-sapa-realist-logic',
    trapName: 'Mistaking Sakya Paṇḍita for a Sangphu Realist About Universals',
    subfield: 'sakya-pandita-realism',
    severity: 'Subtle',
    confusedPair: 'Phya pa’s Sangphu realism over spyi vs. Sakya Paṇḍita’s apoha nominalism',
    whySmartLearnersFallForIt:
      'Sakya Paṇḍita is celebrated as Tibet’s supreme Pramāṇa master, and Tibetan Pramāṇa textbooks (bsdus grwa) sound realist, leading students to attribute Sangphu realism to him.',
    exactDistinction:
      'It was *Phya pa Chos kyi seng ge* who treated universals (spyi) and negations as objective knowables; *Sakya Paṇḍita* wrote Tshad ma rigs gter specifically to refute Phya pa’s realism and restore Dharmakīrtian nominalism.',
    primarySourceDisproof:
      'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–4 (systematic refutation of Sangphu spyi realism).',
    quickDiagnosticTest:
      'Check the author’s stance on *spyi* (universals): real knowable = Phya pa; conceptual exclusion construct = Sakya Paṇḍita.',
    argueToExposeIt:
      'Attributing Phya pa’s realism to Sakya Paṇḍita reverses the entire polemical target of Tshad ma rigs gter.',
  },
  {
    id: 'dist-rigpa-equals-alaya',
    trapName: 'Equating Dzogchen Rigpa (or Gzhi) with Ālayavijñāna (Kun gzhi)',
    subfield: 'nyingma-dzogchen-mipham',
    severity: 'Lethal',
    confusedPair: 'Kun gzhi rnam shes (storehouse consciousness) vs. Rigpa / Dharmakāya',
    whySmartLearnersFallForIt:
      'Both terms are translated as "ground" or "fundamental consciousness," and early Tibetan texts use *kun gzhi* flexibly.',
    exactDistinction:
      'Longchenpa ruthlessly separates *kun gzhi* (the karmically neutral, non-liberated substratum of saṃsāra akin to dreamless sleep/śamatha) from *rigpa* (self-luminous primordial wisdom free of subject-object ignorance).',
    primarySourceDisproof:
      'Longchenpa, Tshig don mdzod & Gnas lugs mdzod (explicitly warning meditators not to stagnate in neutral kun gzhi).',
    quickDiagnosticTest:
      'Ask whether the state in question lacks active wisdom-luminosity and still contains latent karmic seeds: if yes, it is kun gzhi, never rigpa.',
    argueToExposeIt:
      'Confusing kun gzhi with rigpa is Longchenpa’s #1 diagnosed contemplative trap in Menngagde meditation.',
  },
  {
    id: 'dist-med-dgag-nihilism-gelug',
    trapName: 'Assuming Tsongkhapa Means Emptiness Is Literally "Nothing Exists"',
    subfield: 'tsongkhapa-gelug-prasangika',
    severity: 'Classic',
    confusedPair: 'Non-affirming negation of intrinsic existence (med dgag) vs. nihilistic non-existence',
    whySmartLearnersFallForIt:
      'Hearing "non-affirming negation" and "nothing remains," novices conclude Tsongkhapa teaches that objects vanish into pure nothingness.',
    exactDistinction:
      'A med dgag negates *true establishment* (bden grub) without positing an underlying metaphysical essence—leaving conventional dependently arisen pots, trees, and karma completely intact.',
    primarySourceDisproof:
      'Tsongkhapa, Lam rim chen mo & Rten ’brel bstod pa: emptiness of intrinsic existence is identical in import with conventional dependent existence.',
    quickDiagnosticTest:
      'Ask: "In Gelug, does a non-affirming negation negate *pots*, or *the true establishment of pots*?" Only the latter.',
    argueToExposeIt:
      'Tsongkhapa explicitly defines negating conventional existence itself as the deadly extreme of *khyab ches* (over-negation).',
  },
  {
    id: 'dist-nga-dar-pure-nyingma-only',
    trapName: 'Thinking Early Dissemination (Nga-dar) Was Strictly Non-Scholastic Tantrism',
    subfield: 'nga-dar-phyi-dar',
    severity: 'Classic',
    confusedPair: 'Imperial monastic/philosophical synthesis vs. later Sarma polemical stereotypes',
    whySmartLearnersFallForIt:
      'Later Sarma polemics against post-imperial lay tantrikas project chaos backward onto the entire Nga-dar period.',
    exactDistinction:
      'The Nga-dar was co-founded by India’s premier logician-philosopher Śāntarakṣita (abbot of Nālandā, author of Tattvasaṃgraha) and Kamalaśīla, establishing Mūlasarvāstivāda monastic ordination and systematic translation canons at Samye.',
    primarySourceDisproof:
      'Śāntarakṣita’s ordination of the "seven trial monks" (sad mi mi bdun) at Samye; Kamalaśīla’s Bhāvanākrama.',
    quickDiagnosticTest:
      'Remember who consecrated Samye’s monastic Vinaya alongside Padmasambhava’s tantric subjugation: Śāntarakṣita, the arch-scholastic of Nālandā.',
    argueToExposeIt:
      'Calling Nga-dar anti-scholastic ignores that Tibet’s very first Pramāṇa and Madhyamaka monastic curriculum arrived under Trisong Detsen.',
  },
  {
    id: 'dist-dkar-po-chig-thub-kagyu-admission',
    trapName: 'Believing Gampopa Taught Antinomian "White Panacea" Without Ethics',
    subfield: 'kagyu-mahamudra-synthesis',
    severity: 'Subtle',
    confusedPair: 'Gampopa’s authentic Sūtra-Mahāmudrā vs. Sakya Paṇḍita’s polemical target dkar po chig thub',
    whySmartLearnersFallForIt:
      'Sakya Paṇḍita’s Sdom gsum rab dbye is so brilliantly written that readers take his caricature as an objective summary of Gampopa’s teaching.',
    exactDistinction:
      'Gampopa’s Dwags po’i thar rgyan is itself a thorough Kadampa-style gradual manual emphasizing karma, refuge, monastic vows, and bodhicitta prior to Mahāmudrā; Sakya Paṇḍita targeted reckless simplification ("single insight replaces vows and tantric empowerment").',
    primarySourceDisproof:
      'Gampopa, Dwags po’i thar rgyan (21 chapters on gradual path); 8th Karmapa Mikyö Dorje’s rebuttal.',
    quickDiagnosticTest:
      'Check Gampopa’s prerequisites in Jewel Ornament of Liberation: Buddha-nature, precious human rebirth, spiritual master, impermanence, karma, and bodhicitta.',
    argueToExposeIt:
      'The real disagreement between Gampopa and Sakya Paṇḍita was whether *Sūtra-Mahāmudrā* can exist independently of *Anuttarayoga empowerment*—not whether ethics can be skipped.',
  },
  {
    id: 'dist-mikyo-dorje-simple-dolpopa',
    trapName: 'Reducing 8th Karmapa Mikyö Dorje to a Uncritical Dolpopa Shentong Follower',
    subfield: 'kagyu-mahamudra-synthesis',
    severity: 'Lethal',
    confusedPair: 'Karma Kagyu apophatic Shentong / essence-Mahāmudrā vs. Jonang eternalist-sounding Shentong',
    whySmartLearnersFallForIt:
      'Because Kagyu lineages are broadly linked to Shentong and Mikyö Dorje authored *Dbu ma gzhan stong smra ba’i srol*, readers assume he endorsed Dolpopa wholesale.',
    exactDistinction:
      'In his monumental *Dwags brgyud grub pa’i shing rta* (Chariot of the Dakpo Siddhas), Mikyö Dorje fiercely critiques Dolpopa’s substantialist reification of a permanent ultimate substance using Candrakīrti, advocating instead a non-reified Kagyu synthesis of Rangtong emptiness and luminous Mahāmudrā.',
    primarySourceDisproof:
      '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta (critique of both Gelug dualism and reified gzhan stong).',
    quickDiagnosticTest:
      'Distinguish 3rd Karmapa/Tāranātha/Kongtrul Shentong sympathy from Mikyö Dorje’s sharper Candrakīrtian caution in Chariot of the Dakpo Siddhas.',
    argueToExposeIt:
      'Shows the internal philosophical sophistication of Karma Kagyu: Mikyö Dorje guards against *both* Gelug dry-absence dualism and Jonang crypto-substantialism.',
  },
  {
    id: 'dist-taktsang-enemy-of-logic',
    trapName: 'Thinking Taktsang Lotsawa Rejected Madhyamaka Reasoning Altogether',
    subfield: 'gorampa-sakya-critique',
    severity: 'Subtle',
    confusedPair: 'Critique of combining Candrakīrti with Dharmakīrtian foundational pramāṇa vs. rejecting all reasoning',
    whySmartLearnersFallForIt:
      'Taktsang’s "Eighteen Contradictions" attacks Tsongkhapa’s *tha snyad tshad ma*, sounding like an attack on rationality.',
    exactDistinction:
      'Taktsang was a premier scholar of Pramāṇa and Madhyamaka; he criticized *Tsongkhapa’s claim* that Candrakīrti accepts intrinsic conventional valid cognition (tshad ma) and positive Prāsaṅgika theses, arguing instead that Candrakīrti uses worldly conventions purely pragmatically ("without analysis") while remaining thesisless.',
    primarySourceDisproof:
      'Taktsang Lotsawa, Grub mtha’ kun shes (distinguishing worldly unanalyzed consensus *’jig rten grags sde* from formal pramāṇa).',
    quickDiagnosticTest:
      'Ask whether Taktsang accepts conventional reasoning pragmatically (yes) or grants Prāsaṅgika foundational *pramāṇa* status (no).',
    argueToExposeIt:
      'Taktsang is defending strict Candrakīrtian anti-foundationalism, not preaching irrationalism.',
  },
  {
    id: 'dist-rime-syncretic-soup',
    trapName: 'Caricaturing Rimé as Syncretic Doctrinal Mashup ("All Views Are the Same")',
    subfield: 'kagyu-mahamudra-synthesis',
    severity: 'Classic',
    confusedPair: 'Rimé non-sectarian lineage preservation vs. flattening philosophical distinctions',
    whySmartLearnersFallForIt:
      '"Non-sectarian" (ris med) sounds in English like an ecumenical slogan that erases doctrinal disagreements.',
    exactDistinction:
      'Jamgön Kongtrul, Khyentse Wangpo, and Ju Mipham explicitly preserved each tradition’s *distinct* philosophical terminology and debate positions (e.g., Mipham sharply debated Gelugpas on *rang rig* and *med dgag*) while refusing sectarian censorship and affirming multiple valid meditative paths.',
    primarySourceDisproof:
      'Jamgön Kongtrul, Shes bya kun khyab; Ju Mipham, Nges shes sgron me & Madhyamakālaṃkāra commentary.',
    quickDiagnosticTest:
      'If Rimé meant "all views are identical," why did Ju Mipham spend hundreds of pages refuting specific Gelug Tenets while praising Tsongkhapa?',
    argueToExposeIt:
      'Rimé is respectful epistemic pluralism—honoring differences clearly rather than pretending they don’t exist.',
  },
  {
    id: 'dist-shakya-chokden-anti-nagarjuna',
    trapName: 'Assuming Shākya Chokden Preferred Yogācāra Over Madhyamaka',
    subfield: 'gorampa-sakya-critique',
    severity: 'Lethal',
    confusedPair: 'Yogācāra as inferior provisional vehicle vs. Alīkākāra Yogācāra as co-equal Great Madhyamaka',
    whySmartLearnersFallForIt:
      'Standard Gelug and Gorampa doxographies rank Yogācāra below Madhyamaka, so when Shākya Chokden defends Yogācāra Shentong, readers assume he demotes Nāgārjuna.',
    exactDistinction:
      'Shākya Chokden argues that Tibetan Buddhism contains *two* equally ultimate streams of Great Madhyamaka: Nāgārjuna’s Niḥsvabhāvavāda (clearing extremes via spros bral) and Maitreya–Asaṅga’s non-dual Alīkākāra Yogācāra (illuminating primordial gnosis free of subject-object duality).',
    primarySourceDisproof:
      'Shākya Chokden, Dbu ma’i byung tshul (Origin of Madhyamaka) & Gser gyi thur ma.',
    quickDiagnosticTest:
      'Check whether Shākya Chokden subordinates Nāgārjuna or pairs Nāgārjuna and Asaṅga as twin pillars of Great Madhyamaka.',
    argueToExposeIt:
      'Rediscovering Shākya Chokden’s dual-stream model shatters the textbook stereotype that "all Sakyapas follow Gorampa’s strict Rangtong."',
  },
  {
    id: 'dist-zhig-pa-abhidharma-match',
    trapName: 'Thinking Tsongkhapa’s "Disintegratedness" (Zhig pa) Matches Abhidharma Unconditioned Cessation',
    subfield: 'tsongkhapa-gelug-prasangika',
    severity: 'Lethal',
    confusedPair: 'Abhidharma unconditioned asaṃskṛta cessation vs. Gelug Prāsaṅgika conditioned karmic zhig pa',
    whySmartLearnersFallForIt:
      'In Sarvāstivāda and Theravāda Abhidharma, cessation/destruction is unconditioned (asaṃskṛta) and causally inert.',
    exactDistinction:
      'As one of his Eight Uncommon Tenets, Tsongkhapa classifies the *disintegratedness* (zhig pa) of an expired action as a *conditioned, causally functional thing* (dngos po) produced by the action’s cessation, enabling karmic ripening without an ālayavijñāna.',
    primarySourceDisproof:
      'Tsongkhapa, Dbu ma dgongs pa rab gsal (on Madhyamakāvatāra 6.39) & Rtsa she ṭīk chen.',
    quickDiagnosticTest:
      'Ask: "Can an unconditioned dharma produce karmic ripening?" No—that is precisely why Tsongkhapa makes karmic zhig pa *conditioned*.',
    argueToExposeIt:
      'Tsongkhapa’s bold re-classification of zhig pa is one of the most original metaphysical moves in Tibetan scholasticism, invented precisely to avoid Yogācāra’s ālaya.',
  },
  {
    id: 'dist-ka-dag-lhun-grub-separation',
    trapName: 'Treating Ka dag (Trekchö) and Lhun grub (Tögal) as Contradictory Ontologies',
    subfield: 'nyingma-dzogchen-mipham',
    severity: 'Subtle',
    confusedPair: 'Two complementary aspects of one Ground vs. Rangtong vs. Shentong split inside Dzogchen',
    whySmartLearnersFallForIt:
      'Ka dag sounds apophatic (Rangtong-like) while lhun grub sounds radiant and affirmative (Shentong-like), tempting scholars to split Longchenpa against himself.',
    exactDistinction:
      'Longchenpa defines the Ground as *inseparable* ka dag (empty Essence) and lhun grub (luminous Nature); Trekchö realizes their non-dual openness while Tögal unfolds their spontaneous visionary clarity—neither ever exists apart from the other.',
    primarySourceDisproof:
      'Longchenpa, Tshig don mdzod & Chos dbyings mdzod (defining ngo bo, rang bzhin, thugs rje as three facets of one gzhi).',
    quickDiagnosticTest:
      'Test whether lhun grub visionary lights are intrinsically real substances: no—they are ka dag empty display.',
    argueToExposeIt:
      'Splitting ka dag from lhun grub destroys Longchenpa’s entire synthesis and turns Trekchö into dry voidness and Tögal into substantialist vision-chasing.',
  },
  {
    id: 'dist-atisa-anti-tantra',
    trapName: 'Reading Atiśa’s Bodhipathapradīpa as Anti-Tantric Monastic Puritanism',
    subfield: 'nga-dar-phyi-dar',
    severity: 'Classic',
    confusedPair: 'Strict qualification/sequencing of tantra vs. rejection of tantra',
    whySmartLearnersFallForIt:
      'Atiśa restricted celibate monks from taking literal sexual consort empowerments (secret/wisdom knowledge initiations), leading readers to think he opposed Vajrayāna.',
    exactDistinction:
      'Atiśa was himself a master of Guhyasamāja, Cakrasaṃvara, and Tārā tantras who concluded Bodhipathapradīpa with Mantra as the swiftest path of the Great Scope—he merely insisted celibate monastics uphold Vinaya by receiving higher empowerments symbolically or only when qualified.',
    primarySourceDisproof:
      'Atiśa, Bodhipathapradīpa vv. 60–68 & Svavṛtti.',
    quickDiagnosticTest:
      'Check the final verses of Bodhipathapradīpa: does Atiśa stop at the Bodhisattva vow or crown the path with Vajrayāna?',
    argueToExposeIt:
      'Atiśa didn’t ban tantra—he cured post-imperial tantric antinomianism by embedding Vajrayāna inside the Three Scopes and Three Vows.',
  },
  {
    id: 'dist-taranatha-identical-to-dolpopa',
    trapName: 'Assuming Tāranātha Repeated Dolpopa’s Rhetoric Verbatim Without Adaptation',
    subfield: 'dolpopa-jonang-shentong',
    severity: 'Subtle',
    confusedPair: 'Dolpopa’s provocative Kālacakra–Third Turning polemic vs. Tāranātha’s Nāgārjuna-inclusive systematization',
    whySmartLearnersFallForIt:
      'Both are the two pillars of Jonang Shentong, so textbook summaries collapse their arguments.',
    exactDistinction:
      'Writing two and a half centuries later, Tāranātha tempered Dolpopa’s harsher dichotomies, explicitly integrating Nāgārjuna’s praise hymns (Dharmadhātustava) and framing Shentong as "Great Madhyamaka" harmonious with second-turning reasoning rather than a total break from Madhyamaka.',
    primarySourceDisproof:
      'Tāranātha, Gzhan stong snying po (The Essence of Other-Emptiness).',
    quickDiagnosticTest:
      'Check how Nāgārjuna is positioned: Dolpopa often contrasts his "Shentong" sharply against Second-Turning literalists, whereas Tāranātha claims Nāgārjuna himself as a Shentong lineage master via the Stotra corpus.',
    argueToExposeIt:
      'Recognizing Tāranātha’s diplomatic synthesis explains why Kagyu and Rimé masters could adopt Shentong so seamlessly.',
  },
  {
    id: 'dist-padma-karpo-amanasikara-moheyan',
    trapName: 'Equating Maitrīpa and Padma Karpo’s Amanasikāra with Heshang Moheyan’s Blankness',
    subfield: 'kagyu-mahamudra-synthesis',
    severity: 'Lethal',
    confusedPair: 'Amanasikāra as "non-dual awareness free of superimposition" vs. "zero mental attention / blank stupor"',
    whySmartLearnersFallForIt:
      'Sanskrit *a-manasikāra* translates literally as "non-mentation," the exact term Kamalaśīla refuted in Moheyan.',
    exactDistinction:
      'In Padma Karpo’s defense of Maitrīpa’s Amanasikāra cycle, the prefix *a-* denotes Prajñāpāramitā’s unoriginated emptiness ("a-kāra") combined with luminous *manasikāra* (mindful recognition)—meaning wakefulness free of dualistic reification, not blank unconsciousness.',
    primarySourceDisproof:
      'Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar; Maitrīpa, Amanasikārādhāra.',
    quickDiagnosticTest:
      'Ask: "Does Padma Karpo’s amanasikāra lack clarity and mindfulness?" No—it is vivid, uncontrived ordinary awareness (tha mal shes pa).',
    argueToExposeIt:
      'Exposes the famous pun/hermeneutical split over *amanasikāra* that separated Kagyu from Gelug polemicists.',
  },
  {
    id: 'dist-mipham-pure-shentong',
    trapName: 'Classifying Ju Mipham Simply as a Jonang Shentongpa',
    subfield: 'nyingma-dzogchen-mipham',
    severity: 'Lethal',
    confusedPair: 'Mipham’s Nyingma "emptiness–clarity coalescence" (zung ’jug) vs. Dolpopa’s Jonang Shentong',
    whySmartLearnersFallForIt:
      'Mipham defends Buddha-nature, conventional svasaṃvedana, and positive gnosis against Gelug critics, which sounds like Shentong.',
    exactDistinction:
      'In his *Nges shes sgron me* and *Dbu ma rgyan ’grel*, Mipham explicitly maintains *Rangtong* on ultimate ontological analysis (even Buddha-nature is primordially empty / ka dag, never an inherently existent permanent substratum), while validating Shentong language *only* as a contemplative description of inseparable emptiness-luminosity.',
    primarySourceDisproof:
      'Ju Mipham, Nges shes sgron me (Question 1 & 3) and Gzhan stong khas len seng ge’i nga ro (clarifying the exact conditions under which Shentong is acceptable).',
    quickDiagnosticTest:
      'Check Mipham’s treatment of *ka dag* and *med dgag*: he treats med dgag as the indispensable approximate ultimate and rejects any truly established substratum.',
    argueToExposeIt:
      'Distinguishes Mipham’s subtle Nyingma *zung ’jug* from both Gelug *med dgag*-only orthodoxy and Jonang substantialist-sounding Shentong.',
  },
];
