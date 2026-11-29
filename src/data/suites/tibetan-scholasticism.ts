import type { PhilosophySuite } from '../../types/philosophy.ts';

const tibetanScholasticismSuite: PhilosophySuite = {
  id: 'tibetan-scholasticism',
  code: '17',
  title: 'Tibetan Scholasticism: Rangtong, Shentong & Dzogchen',
  subtitle:
    'Tsongkhapa vs. Gorampa, Dolpopa’s Shentong, Sakya Paṇḍita & Longchenpa’s Rigpa',
  group: 'Tantra, East Asian & Tibetan',
  guideWords: 'RANGTONG — RIGPA',
  summary:
    'Spanning more than a millennium from the 8th-century imperial Samye synthesis to 19th-century Kham Rimé ecumenism, Tibetan scholasticism forged the most analytically sustained philosophical debates in Buddhist history by forcing Indian Madhyamaka, Yogācāra, Pramāṇa logic, Tathāgatagarbha sūtras, and tantric soteriology into relentless dialectical confrontation. After Śāntarakṣita, Padmasambhava, and Kamalaśīla anchored Tibet’s Early Dissemination (snga dar) in gradual analytical vipaśyanā and Vinaya–Vajrayāna synthesis, the Later Dissemination (phyi dar) under Rinchen Zangpo and Atiśa’s Bodhipathapradīpa produced Kadampa lojong mind-training and Sangphu monastic debate. Sakya Paṇḍita (1182–1251) then launched a twin revolution—dismantling Phya pa Chos kyi seng ge’s realist universals (spyi) via Dharmakīrtian apoha nominalism in Tshad ma rigs gter while policing Three-Vow orthodoxy against "white panacea" shortcuts in Sdom gsum rab dbye. The great 14th–15th century metaphysical fault lines erupted across three titans: Dolpopa Sherab Gyaltsen systematized Jonang Other-Emptiness (gzhan stong), restricting self-emptiness (rang stong) to conditioned illusions while affirming an unconditioned, luminous Dharmadhātu; Je Tsongkhapa (1357–1419) engineered Gelug Prāsaṅgika by surgically isolating "true establishment" (bden grub) as the object of negation (dgag bya), defending conventional valid cognition (tha snyad tshad ma), and formulating his Eight Uncommon Tenets refuting svasaṃvedana and ālayavijñāna; and Gorampa Sönam Senge alongside Taktsang Lotsawa mounted a fierce Sakya counter-offensive charging Tsongkhapa with simultaneous nihilism (med dgag) and eternalism against pure freedom from the Four Extremes (spros bral). Meanwhile, Kagyu masters from Gampopa and Rangjung Dorje to the 8th Karmapa Mikyö Dorje and Padma Karpo articulated experiential Mahāmudrā defenses of ordinary awareness (tha mal gyi shes pa), while Nyingma patriarch Longchen Rabjam’s Seven Treasuries mapped primordial purity (ka dag) and spontaneous presence (lhun grub) within rigpa—culminating in Ju Mipham Gyatso’s Nges shes sgron me unifying Prāsaṅgika logic with Dzogchen non-duality.',
  primarySources: [
    'Atiśa Dīpaṃkara Śrījñāna, Bodhipathapradīpa (Lamp for the Path to Awakening) & Autocommentary',
    'Langri Tangpa, Blo sbyong tshig brgyad ma (Eight Verses of Mind Training)',
    'Sakya Paṇḍita Kunga Gyaltsen, Tshad ma rigs gter (Treasury of Reasoning on Valid Cognition)',
    'Sakya Paṇḍita Kunga Gyaltsen, Sdom gsum rab dbye (Clear Differentiation of the Three Vows) & Thub pa’i dgongs gsal',
    'Je Tsongkhapa Lobzang Drakpa, Lam rim chen mo (Great Treatise on the Stages of the Path, Vipaśyanā Section)',
    'Je Tsongkhapa Lobzang Drakpa, Legs bshad snying po (Essence of True Eloquence)',
    'Gorampa Sönam Senge, Lta ba’i shan ’byed (Distinguishing the Views) & Nges don rab gsal',
    'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho (Mountain Doctrine, Ocean of Definitive Meaning)',
    'Gampopa Sonam Rinchen, Dwags po’i thar rgyan (Jewel Ornament of Liberation)',
    'Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar (Exposition of Mahāmudrā Oral Instructions)',
    'Longchen Rabjam, Mdzod bdun (The Seven Treasuries, esp. Chos dbyings mdzod, Tshig don mdzod & Gnas lugs mdzod)',
    'Ju Mipham Gyatso, Nges shes rin po che’i sgron me (Beacon of Certainty)',
  ],
  etymologyLexicon: [
    {
      term: 'Rang stong',
      transliteration: 'རང་སྟོང་ (rang stong / svabhāvaśūnyatā)',
      tradition: 'Gelug, Sakya & Classical Tibetan Madhyamaka',
      meaning:
        '"Self-emptiness": the thesis that every phenomenon whatsoever—conditioned or unconditioned, relative or ultimate—is empty of intrinsic, self-established nature (svabhāva).',
      source: 'Tsongkhapa, Lam rim chen mo; Gorampa, Lta ba’i shan ’byed',
      contrastTerm: 'Gzhan stong (other-emptiness)',
      teachingCue:
        'Emphasize that both Gelug and Sakya (Gorampa) are *Rangtong* schools—disagreeing fiercely on *how* Rangtong conceives ultimate truth.',
    },
    {
      term: 'Gzhan stong',
      transliteration: 'གཞན་སྟོང་ (gzhan stong / paraśūnyatā)',
      tradition: 'Jonang & Kagyu/Rimé Contemplative Hermeneutics',
      meaning:
        '"Other-emptiness": the thesis that while conditioned relative phenomena are self-empty (rang stong), the unconditioned ultimate Dharmadhātu / Buddha-nature is empty *only of* adventitious relative stains, never empty of its own luminous Buddha-qualities.',
      source: 'Dolpopa, Ri chos nges don rgya mtsho; Tāranātha, Gzhan stong snying po',
      contrastTerm: 'Rang stong (universal self-emptiness)',
      teachingCue:
        'Always clarify that Shentong restricts rang stong to relative saṃsāra rather than discarding emptiness altogether.',
    },
    {
      term: 'Dgag bya',
      transliteration: 'དགག་བྱ་ (dgag bya / pratiṣedhya)',
      tradition: 'Gelug Prāsaṅgika Dialectics',
      meaning:
        '"The object of negation": the exact target refuted by Madhyamaka reasoning—identified by Tsongkhapa as intrinsic/true establishment (bden grub) rather than conventional dependent existence.',
      source: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā); Legs bshad snying po',
      contrastTerm: 'Khyab ches (over-negation) / Khyab chungs (under-negation)',
      teachingCue:
        'Tsongkhapa’s famous dictum: "Without identifying the imputed target (dgag bya), one cannot apprehend its non-existence."',
    },
    {
      term: 'Spyi',
      transliteration: 'སྤྱི་ (spyi / sāmānya)',
      tradition: 'Sangphu vs. Sakya Pramāṇa',
      meaning:
        'A universal or general class feature; treated by Phya pa Chos kyi seng ge as an objective knowable (gzhal bya), and dismantled by Sakya Paṇḍita as a purely conceptual exclusion construct (apoha).',
      source: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–4',
      contrastTerm: 'Rang mtshan (svalakṣaṇa / unique causally efficacious particular)',
      teachingCue:
        'Maps directly onto medieval European nominalism vs. realism debates over universals.',
    },
    {
      term: 'Byang chub lam sgron',
      transliteration: 'བྱང་ཆུབ་ལམ་སྒྲོན་ (Bodhipathapradīpa)',
      tradition: 'Atiśa & Kadampa Lam rim',
      meaning:
        'Atiśa’s foundational 68-verse treatise classifying spiritual practitioners into Three Scopes (small, middling, great) and harmonizing Hīnayāna ethics, Mahāyāna bodhicitta, and Vajrayāna.',
      source: 'Atiśa, Bodhipathapradīpa (1042 CE)',
      contrastTerm: 'Rim pa med pa (ungraded antinomianism)',
      teachingCue:
        'Explain why this short text written at Tholing became the structural blueprint for Gampopa’s Jewel Ornament and Tsongkhapa’s Lam rim chen mo.',
    },
    {
      term: 'Phyag rgya chen po',
      transliteration: 'ཕྱག་རྒྱ་ཆེན་པོ་ (Mahāmudrā)',
      tradition: 'Kagyu & Vajrayāna Synthesis',
      meaning:
        '"The Great Seal": direct non-dual recognition of mind’s co-emergent luminous-empty nature (lhan cig skyes pa’i ye shes), transmitted through Tilopa, Nāropa, Marpa, Milarepa, and Gampopa.',
      source: 'Gampopa, Lhan cig skyes sbyor; Padma Karpo, Phyag rgya chen po’i man ngag',
      contrastTerm: 'Spros bcas kyi dpyad sgom (effortful dualistic fabrication)',
      teachingCue:
        'Note the major Tibetan fault line: Sūtra-Mahāmudrā (Gampopa) vs. Tantra-only Mahāmudrā (Sakya Paṇḍita).',
    },
    {
      term: 'Sems / Rig pa',
      transliteration: 'སེམས་ / རིག་པ་ (sems / rig pa)',
      tradition: 'Nyingma Dzogchen (Longchenpa)',
      meaning:
        'Ordinary dualistic, conceptually fluctuating mind driven by karmic winds (sems), contrasted with primordially pure, non-dual, self-luminous pristine awareness (rigpa).',
      source: 'Longchenpa, Tshig don mdzod & Sems nyid ngal gso',
      contrastTerm: 'Ma rig pa (fundamental unawareness / non-recognition)',
      teachingCue:
        'Use Longchenpa’s sky-and-clouds image: sems is the shifting weather of thought; rigpa is the open, unstained sky.',
    },
    {
      term: 'Gzhi',
      transliteration: 'གཞི་ (gzhi / the Ground)',
      tradition: 'Nyingma Atiyoga (Dzogchen)',
      meaning:
        'The primordial Ground of both saṃsāra and nirvāṇa, endowed with three inseparable aspects: empty Essence (ngo bo = ka dag), luminous Nature (rang bzhin = lhun grub), and pervasive Compassionate Responsiveness (thugs rje).',
      source: 'Longchenpa, Chos dbyings mdzod & Tshig don mdzod Ch. 1',
      contrastTerm: 'Kun gzhi rnam shes (Yogācāra neutral storehouse consciousness)',
      teachingCue:
        'Crucial warning: gzhi is not a creator god or Yogācāra ālayavijñāna—it is empty-luminous non-duality.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Two Disseminations, Kadampa Lojong & Core School Maps',
      competency:
        'Distinguish Nga-dar vs. Phyi-dar, summarize Atiśa’s Three Scopes and Kadampa lojong, and map the core contrast among Rangtong, Shentong, Mahāmudrā, and Dzogchen.',
      diagnosticCheck:
        'Explain accurately why Kamalaśīla’s victory at Samye and Atiśa’s Bodhipathapradīpa prevented Tibetan Buddhism from splitting into ethics-free tantra vs. dry scholasticism.',
    },
    {
      tier: 'Intermediate',
      focus: 'Dgag bya Diagnostics, Three Vows & Two-Truths Tension',
      competency:
        'Diagnose over-negation (khyab ches) vs. under-negation (khyab chungs), track Sakya Paṇḍita’s Three Vows and dkar po chig thub polemic, and trace Dolpopa’s scope restriction on rang stong.',
      diagnosticCheck:
        'Apply Tsongkhapa’s object-of-negation filter to show why denying true establishment preserves conventional causality rather than destroying it.',
    },
    {
      tier: 'Advanced',
      focus: 'Nominalist Universals, Spros bral Critique & Luminous Mind',
      competency:
        'Reconstruct Sakya Paṇḍita’s apoha refutation of Phya pa’s universals, analyze Gorampa’s double chad/rtag critique in Lta ba’i shan ’byed, and compare Longchenpa’s ka dag/lhun grub with Kagyu Mahāmudrā.',
      diagnosticCheck:
        'Articulate precisely how Gorampa’s Rangtong differs from *both* Gelug med dgag Rangtong and Jonang gzhan stong.',
    },
    {
      tier: 'Expert',
      focus: 'Eight Uncommon Tenets, Sub-School Splits & Mipham’s Synthesis',
      competency:
        'Evaluate Tsongkhapa’s refutation of svasaṃvedana and karmic zhig pa, Taktsang’s Eighteen Contradictions, Shākya Chokden’s Alīkākāra synthesis, Mikyö Dorje’s nuanced Shentong, and Ju Mipham’s Nges shes sgron me reconciliation.',
      diagnosticCheck:
        'Defend or critique Ju Mipham’s use of approximate vs. actual ultimate to reconcile Gelug med dgag with conventional svasaṃvedana and Dzogchen rigpa.',
    },
  ],
  coreConcepts: [
    {
      id: 'nga-dar-imperial-synthesis',
      name: 'Nga-dar Imperial Triad: Śāntarakṣita, Padmasambhava & Trisong Detsen',
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      definition:
        'The late 8th-century imperial foundation of Tibetan Buddhism at Samye Monastery under Emperor Trisong Detsen, uniting Nālandā abbot Śāntarakṣita’s Vinaya and Yogācāra–Svātantrika philosophy with Padmasambhava’s Vajrayāna transmission and royal translation committees.',
      intuitiveAnalogy:
        'Like laying both the structural steel beams (monastic Vinaya and logic) and the high-voltage spiritual grid (Vajrayāna) into the same royal temple foundation.',
      mechanism:
        'Śāntarakṣita established Mūlasarvāstivāda monastic ordination with the seven trial monks (sad mi mi bdun) and introduced Nālandā scholasticism, while Padmasambhava integrated indigenous Tibetan spirits into Dharma-protectors and transmitted Inner Tantras, later tested and purified through Kamalaśīla’s gradualist victory.',
      nuanceAndEdgeCases:
        'Nyingma tradition traces its uninterrupted tantric and Dzogchen lineage directly to this imperial Nga-dar period (hence "Old Translation"), resisting later Sarma claims that post-imperial lay tantra lacked Indian legitimacy.',
      argueAndTeachPlaybook:
        'Dispel the myth that Nga-dar was purely shamanic tantra: Tibet’s very first philosophical curriculum—Śāntarakṣita’s Madhyamakālaṃkāra—was authored for Tibet during the Nga-dar.',
      linkedConceptIds: ['bsam-yas-debate-aftermath', 'phyi-dar-lo-tsawa-revival'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'vajrayana-tantra'],
      primarySource: 'Sba bzhed (Testament of Ba); Śāntarakṣita, Madhyamakālaṃkāra',
      recallAnchor: 'Nga-dar triad = Trisong Detsen (patron) + Śāntarakṣita (Vinaya/Madhyamaka) + Padmasambhava (Vajrayāna).',
    },
    {
      id: 'bodhipathapradipa-three-scopes',
      name: 'Atiśa’s Bodhipathapradīpa & the Three Scopes (Skyes bu gsum)',
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      definition:
        'Atiśa Dīpaṃkara Śrījñāna’s (982–1054) master framework composed at Tholing in 1042 CE, organizing the entire Buddhist path into Small Scope (avoiding lower rebirths), Middling Scope (personal nirvāṇa via renunciation), and Great Scope (universal bodhicitta and regulated Mantra).',
      intuitiveAnalogy:
        'Like a three-story curriculum where elementary arithmetic and intermediate algebra are not discarded in calculus—they remain active load-bearing floors underneath.',
      mechanism:
        'Invited by Guge rulers Yeshe Ö and Jangchub Ö to resolve the apparent clash between Vinaya, Sūtra, and Tantra, Atiśa demonstrated that tantric practice belongs exclusively atop renunciation, ethical discipline, and bodhicitta, restricting celibate monks from literal violation of vows.',
      nuanceAndEdgeCases:
        'Atiśa’s Three Scopes explicitly exclude purely worldly aims; even the "Small Scope" seeks future-life liberation-oriented karmic purity rather than mundane prosperity.',
      argueAndTeachPlaybook:
        'Trace the direct literary lineage: Atiśa’s Bodhipathapradīpa (1042) → Gampopa’s Jewel Ornament (12th c.) → Tsongkhapa’s Lam rim chen mo (1402).',
      linkedConceptIds: ['atisa-kadam-lamrim-lineage', 'kadampa-lojong-mind-training'],
      linkedSuiteIds: ['councils-and-canonization', 'prajnaparamita-mahayana'],
      primarySource: 'Atiśa, Bodhipathapradīpa vv. 1–68',
      recallAnchor: 'Three Scopes = Small (higher rebirth) → Middling (personal liberation) → Great (bodhicitta + Tantra).',
    },
    {
      id: 'sdom-gsum-three-vows',
      name: 'Sakya Paṇḍita’s Three Vows (Sdom gsum rab dbye)',
      tier: 'Intermediate',
      subfield: 'sakya-pandita-realism',
      definition:
        'Sakya Paṇḍita’s polemical masterpiece Clear Differentiation of the Three Vows, establishing the strict structural distinctions, compatibility rules, and non-conflation boundaries among Prātimokṣa (Vinaya), Bodhisattva, and Secret Mantra (Vajrayāna) vows.',
      intuitiveAnalogy:
        'Like governing civil law, medical ethics, and emergency surgical triage simultaneously: higher urgency changes how duties integrate without turning a surgeon into a lawless bandit.',
      mechanism:
        'Rejecting both the view that taking higher vows erases lower Vinaya commitments and the view that tantra can be practiced without valid initiation, Sakya Paṇḍita teaches that the three vows co-exist in one mindstream by transformation of vital essence (gnas gyur) while respecting each vehicle’s distinct causal rules.',
      nuanceAndEdgeCases:
        'Sdom gsum rab dbye triggered centuries of inter-sectarian rejoinders (from Kagyu, Nyingma, and later Gorampa’s own commentaries), making it the touchstone of Tibetan legal-philosophical ethics.',
      argueAndTeachPlaybook:
        'Show how Three-Vow theory resolves the perennial Vajrayāna paradox: how one practitioner can simultaneously be a celibate monk, an altruistic bodhisattva, and an Anuttarayoga tantrika.',
      linkedConceptIds: ['dkar-po-chig-thub-critique', 'thub-pai-dgongs-gsal-hermeneutics'],
      linkedSuiteIds: ['vajrayana-tantra', 'councils-and-canonization'],
      primarySource: 'Sakya Paṇḍita, Sdom gsum rab dbye (Chapters 1–3)',
      recallAnchor: 'Sdom gsum = Prātimokṣa + Bodhisattva + Tantric Samaya integrated without skipping causes or vows.',
    },
    {
      id: 'spyi-anti-realism',
      name: 'Sakya Paṇḍita’s Anti-Realism Against Sangphu Universals (Spyi)',
      tier: 'Advanced',
      subfield: 'sakya-pandita-realism',
      definition:
        'Sakya Paṇḍita’s rigorous nominalist critique in Tshad ma rigs gter dismantling Phya pa Chos kyi seng ge’s Sangphu doctrine that universals (spyi), abstract classes, and negative properties exist as objective knowables (gzhal bya) independent of conceptual exclusion.',
      intuitiveAnalogy:
        'Like proving that "the average household" has no real street address—only individual households exist, while thought constructs the composite label by sorting similarities.',
      mechanism:
        'Returning directly to Sanskrit Dharmakīrti, Sakya Paṇḍita demonstrates that only momentary, causally efficacious particulars (rang mtshan / svalakṣaṇa) exist as real objects of perception; universals (spyi mtshan) are conceptual artifacts (rtog btags) generated through exclusion of others (gzhan sel / apoha).',
      nuanceAndEdgeCases:
        'Sakya Paṇḍita is not a skeptic about inference: conceptual universals remain pragmatically valid in conventional reasoning precisely because they map causal patterns among real particulars.',
      argueAndTeachPlaybook:
        'Contrast Phya pa’s Tibetan epistemic realism ("universals are real knowables") with Sakya Paṇḍita’s orthodox Dharmakīrtian anti-realism ("only particulars are real; universals are apoha constructs").',
      linkedConceptIds: ['phya-pa-bsdus-grwa', 'tshad-ma-rigs-gter-apoha'],
      linkedSuiteIds: ['pramana-epistemology', 'sautrantika-critique'],
      primarySource: 'Sakya Paṇḍita, Tshad ma rigs gter (Chapters 1–4)',
      recallAnchor: 'Rigs gter anti-realism: Phya pa’s real spyi refuted via Dharmakīrti’s svalakṣaṇa + apoha.',
    },
    {
      id: 'dgag-bya-identification',
      name: 'Tsongkhapa’s Pinpointing of the Object of Negation (Dgag bya)',
      tier: 'Intermediate',
      subfield: 'tsongkhapa-gelug-prasangika',
      definition:
        'Tsongkhapa’s foundational methodological rule in Lam rim chen mo and Legs bshad snying po: before applying Madhyamaka analysis, one must precisely identify the object of negation (dgag bya)—true, intrinsic establishment (bden grub / rang bzhin gyis grub pa)—rather than negating mere conventional existence.',
      intuitiveAnalogy:
        'Like an eye surgeon calibrating a laser to remove only a cataract film without slicing into the living cornea underneath.',
      mechanism:
        'By distinguishing "existing conventionally via dependent designation" from "existing intrinsically from its own side," Tsongkhapa establishes why Nāgārjuna’s negations leave empirical causality, Pramāṇa logic, and karmic responsibility completely intact.',
      nuanceAndEdgeCases:
        'Tsongkhapa warns that innate ignorance projects intrinsic existence onto everything we see; hence identifying dgag bya is a phenomenological exercise in noticing felt solidity, not merely memorizing a glossary definition.',
      argueAndTeachPlaybook:
        'Frame Tsongkhapa’s dgag bya doctrine as his primary shield against nihilism: emptiness negates an *impossible mode of existence* (inherence), never the existence of dependent things.',
      linkedConceptIds: ['khyab-ches-khyab-chungs', 'bden-grub-svabhava-target', 'med-dgag-non-affirming-negation'],
      linkedSuiteIds: ['nagarjuna-madhyamaka'],
      primarySource: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā); Legs bshad snying po',
      recallAnchor: 'Dgag bya = bden grub (intrinsic self-establishment), never mere conventional dependent existence.',
    },
    {
      id: 'eight-uncommon-tenets',
      name: 'Tsongkhapa’s Eight Uncommon Tenets of Prāsaṅgika (Dka’ gnad brgyad)',
      tier: 'Expert',
      subfield: 'tsongkhapa-gelug-prasangika',
      definition:
        'The eight signature doctrinal positions (recorded by Gyaltsab Je and Khedrup Je) distinguishing Tsongkhapa’s Gelug Prāsaṅgika from Svātantrika, Yogācāra, and earlier Tibetan interpretations—above all rejecting ālayavijñāna, svasaṃvedana, autonomous syllogisms, and conventional intrinsic marks, while treating karmic disintegratedness (zhig pa) as a conditioned thing.',
      intuitiveAnalogy:
        'Like stripping out every hidden structural prop from a suspension bridge so it stands purely by relational tension alone.',
      mechanism:
        'The eight points include: (1) rejecting ālayavijñāna, (2) rejecting svasaṃvedana even conventionally, (3) rejecting autonomous syllogisms (svatantra), (4) admitting external objects conventionally (unlike Yogācāra), (5) classifying karmic disintegratedness (zhig pa) as a conditioned functional thing, (6) affirming Śrāvakas and Pratyekabuddhas must realize emptiness of phenomena (dharmanairātmya) for nirvāṇa, (7) holding subtle afflictive obscurations remain until Buddhahood / distinguishing afflictive vs. cognitive obscurations uniquely, and (8) affirming unique non-analytical/analytical cessation classifications and direct yogic perception details.',
      nuanceAndEdgeCases:
        'Exact numbering of the Eight Difficult Points varies slightly across Gelug yig cha manuals, though the core cluster—no ālaya, no rang rig, no svatantra, conditioned zhig pa, and Śrāvaka realization of emptiness—remains canonical.',
      argueAndTeachPlaybook:
        'Use the Eight Uncommon Tenets to prove that Tsongkhapa’s Prāsaṅgika is a sweeping philosophical system touching psychology, karma, epistemology, and Hīnayāna soteriology—not just a slogan about emptiness.',
      linkedConceptIds: ['refutation-of-svasamvedana', 'non-analytical-cessation-refutation', 'tha-snyad-tshad-ma-conventional-pramana'],
      linkedSuiteIds: ['nagarjuna-madhyamaka', 'pramana-epistemology', 'yogacara-cittamatra'],
      primarySource: 'Tsongkhapa, Dka’ gnad brgyad kyi zin bris; Dbu ma dgongs pa rab gsal',
      recallAnchor: 'Eight Uncommon Tenets = no ālaya, no rang rig, no svatantra, conditioned zhig pa, Śrāvakas realize emptiness.',
    },
    {
      id: 'spros-bral-four-extremes',
      name: 'Gorampa’s Freedom from Four Extremes (Spros bral) Beyond Med dgag',
      tier: 'Advanced',
      subfield: 'gorampa-sakya-critique',
      definition:
        'Gorampa Sönam Senge’s (1429–1489) central Sakya Madhyamaka thesis in Lta ba’i shan ’byed: authentic ultimate truth is non-conceptual freedom from all four extremes of the tetralemma (existence, non-existence, both, neither—spros bral), which transcends Tsongkhapa’s conceptual non-affirming negation (med dgag).',
      intuitiveAnalogy:
        'Like leaving a four-cornered courtroom altogether rather than sitting in the "not guilty / non-existence" chair.',
      mechanism:
        'Gorampa accepts med dgag solely as a provisional, inferential tool ("approximate ultimate") to break attachment to existence; treating med dgag itself as the final ultimate freezes the mind at the second extreme ("non-existence" / chad lta), whereas actual meditative wisdom releases all conceptual proliferations into appearance-emptiness coalescence.',
      nuanceAndEdgeCases:
        'Gorampa fiercely distinguishes Sakya spros bral from Dolpopa’s Shentong: spros bral posits zero positive unconditioned substrate remaining behind negations.',
      argueAndTeachPlaybook:
        'Set up the three-corner debate: Dolpopa (positive Dharmadhātu remains) vs. Tsongkhapa (med dgag absence of true existence) vs. Gorampa (inconceivable spros bral beyond all four extremes).',
      linkedConceptIds: ['gorampa-chad-rtag-critique', 'lta-bai-shan-byed-nihilism-diagnosis', 'snang-stong-zung-jug'],
      linkedSuiteIds: ['nagarjuna-madhyamaka'],
      primarySource: 'Gorampa Sönam Senge, Lta ba’i shan ’byed & Nges don rab gsal',
      recallAnchor: 'Gorampa’s spros bral = transcends all four extremes, critiquing both Gelug med dgag (chad lta) and Jonang Shentong (rtag lta).',
    },
    {
      id: 'gzhan-stong-shentong',
      name: 'Dolpopa’s Shentong (Other-Emptiness) of the Ultimate Dharmadhātu',
      tier: 'Basic',
      subfield: 'dolpopa-jonang-shentong',
      definition:
        'Dolpopa Sherab Gyaltsen’s (1292–1361) Jonang doctrine in Ri chos nges don rgya mtsho: while all conditioned relative phenomena are self-empty (rang stong), the unconditioned ultimate Dharmadhātu / Tathāgatagarbha is other-empty (gzhan stong)—empty of adventitious dualistic defilements yet intrinsically replete with permanent, luminous Buddha-qualities.',
      intuitiveAnalogy:
        'Like a clear mirror that is empty of the dirt wiped off its face, not empty of its own glass clarity and reflective power.',
      mechanism:
        'Synthesizing the Third Turning (Tathāgatagarbha sūtras, Ratnagotravibhāga) and Kālacakra Tantra, Dolpopa re-reads Yogācāra’s Three Natures so parikalpita and paratantra belong to relative rang stong, while pariniṣpanna alone stands as permanent, unconditioned ultimate gzhan stong.',
      nuanceAndEdgeCases:
        'Gelug and Sakya opponents accused Dolpopa of reviving Hindu Brahman/Ātman eternalism, leading to the 17th-century political suppression of Jonang in central Tibet—yet Dolpopa’s work endured in Amdo and profoundly shaped Kagyu and Rimé thought.',
      argueAndTeachPlaybook:
        'Always present Dolpopa’s canonical footing (Uttaratantra 1.154–155, Śrīmālādevī, Cūḷasuññata Sutta) before examining Gelug and Sakya objections.',
      linkedConceptIds: ['rang-stong-vs-gzhan-stong', 'dolpopa-three-turnings-hermeneutic', 'taranatha-jonang-systematization'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
      primarySource: 'Dolpopa Sherab Gyaltsen, Ri chos nges don rgya mtsho (Mountain Doctrine)',
      recallAnchor: 'Dolpopa’s Shentong = conditioned world is rang stong; unconditioned Buddha-nature is gzhan stong.',
    },
    {
      id: 'sahaja-mahamudra',
      name: 'Kagyu Co-Emergent Mahāmudrā (Lhan cig skyes sbyor)',
      tier: 'Intermediate',
      subfield: 'kagyu-mahamudra-synthesis',
      definition:
        'The signature Kagyu contemplative realization inherited from Saraha, Tilopa, Nāropa, and Gampopa: recognizing co-emergent primordial wisdom (sahajajñāna) directly within ordinary uncontrived awareness and thoughts rather than suppressing thoughts or separating saṃsāra from nirvāṇa.',
      intuitiveAnalogy:
        'Like realizing that ocean waves are already made of water without having to iron the ocean flat first.',
      mechanism:
        'In Gampopa’s Lhan cig skyes sbyor ("Co-emergent Union") and later 8th Karmapa Mikyö Dorje and Padma Karpo’s treatises, mind itself is recognized as empty-luminous co-emergence, where arising thoughts are Dharmakāya’s radiance and appearances are inseparable from awareness.',
      nuanceAndEdgeCases:
        'Distinguished across Three Vehicles/Approaches in Kagyu: Sūtra Mahāmudrā (grounded in Prajñāpāramitā/Buddha-nature), Tantra Mahāmudrā (via subtle-body bliss-emptiness), and Essence Mahāmudrā (direct pointing-out).',
      argueAndTeachPlaybook:
        'Compare Sakya Paṇḍita’s objection to Sūtra Mahāmudrā with Mikyö Dorje’s and Padma Karpo’s Madhyamaka defense of uncontrived ordinary awareness (tha mal shes pa).',
      linkedConceptIds: ['gampopa-sutra-mahamudra', 'padma-karpo-tha-mal-shes-pa', 'mikyo-dorje-shentong-defense'],
      linkedSuiteIds: ['vajrayana-tantra', 'tathagatagarbha-synthesis'],
      primarySource: 'Gampopa, Lhan cig skyes sbyor; Padma Karpo, Phyag rgya chen po’i man ngag',
      recallAnchor: 'Sahaja Mahāmudrā = thoughts and appearances recognized directly as co-emergent Dharmakāya awareness.',
    },
    {
      id: 'rigpa-vs-sems',
      name: 'Longchenpa’s Distinction Between Conceptual Mind (Sems) & Pristine Awareness (Rigpa)',
      tier: 'Basic',
      subfield: 'nyingma-dzogchen-mipham',
      definition:
        'The foundational psychological and ontological distinction of Nyingma Dzogchen articulated across Longchen Rabjam’s Seven Treasuries and Trilogy of Rest: separating *sems* (dualistic, conditioned mental activity governed by karmic winds and conceptual grasping) from *rigpa* (unconditioned, non-dual, primordially pure pristine awareness).',
      intuitiveAnalogy:
        'Like the difference between shifting clouds and storms (sems) and the boundless, sunlit sky in which they arise and dissolve without leaving a scratch (rigpa).',
      mechanism:
        'Sems always operates through subject-object bifurcation (gnyis ’dzin) and causal reactivity, belonging to saṃsāra even in deep calm states; rigpa is non-dual self-knowing wakefulness uniting primordial purity (ka dag) and spontaneous luminosity (lhun grub), revealed via Trekchö and Tögal.',
      nuanceAndEdgeCases:
        'Rigpa is NOT a bigger, calmer version of sems or a Yogācāra ālayavijñāna (kun gzhi): Longchenpa explicitly warns against mistaking neutral, thought-free kun gzhi states for genuine rigpa.',
      argueAndTeachPlaybook:
        'Use Longchenpa’s sky/clouds and mirror/reflections analogies to prevent beginners from confusing mindfulness of thoughts (a refined sems operation) with non-dual rigpa.',
      linkedConceptIds: ['ka-dag-primordial-purity', 'lhun-grub-spontaneous-presence', 'gzhi-triune-ground-ontology'],
      linkedSuiteIds: ['tathagatagarbha-synthesis', 'vajrayana-tantra'],
      primarySource: 'Longchenpa, Tshig don mdzod; Ngal so skor gsum (Sems nyid ngal gso)',
      recallAnchor: 'Sems = dualistic conceptual mind (clouds); Rigpa = primordially pure non-dual awareness (sky).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-base-two-truths-tibetan-split',
      title: 'How One Indian Madhyamaka Split into Rangtong, Spros-bral, Shentong & Rigpa',
      subfield: 'tsongkhapa-gelug-prasangika',
      arcSummary:
        'Traces how four Tibetan traditions answered one shared question: "Once conceptual intrinsic existence is negated, how do we describe ultimate reality and everyday experience?"',
      synthesisTakeaway:
        'Every major Tibetan school accepts Nāgārjuna’s emptiness; they divide over whether the ultimate is a strict non-affirming negation (Gelug), non-conceptual spros bral (Sakya), other-empty luminous Dharmadhātu (Jonang), or ka dag–lhun grub rigpa (Nyingma).',
      linkedConceptIds: [
        'dgag-bya-identification',
        'spros-bral-four-extremes',
        'gzhan-stong-shentong',
        'rigpa-vs-sems',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Indian Shared Matrix',
          thinkerOrText: 'Nāgārjuna, Candrakīrti, Asaṅga & Uttaratantra',
          claim:
            'Tibet inherits both Second-Turning apophatic deconstruction (śūnyatā) and Third-Turning luminous Buddha-nature (tathāgatagarbha).',
          transitionWhy:
            'Reconciling radical negation with positive awakening potential forces Tibetan thinkers to take explicit stands on the status of ultimate truth.',
        },
        {
          stepNumber: 2,
          label: 'Jonang Other-Emptiness (Shentong)',
          thinkerOrText: 'Dolpopa (14th c.)',
          claim:
            'Conditioned things are self-empty (rang stong), while unconditioned Buddha-nature is permanent and empty only of relative stains (gzhan stong).',
          transitionWhy:
            'Rangtong schools alarm over potential Ātman-like eternalism triggers rigorous Madhyamaka counter-theses.',
        },
        {
          stepNumber: 3,
          label: 'Gelug Analytical Non-Affirming Negation',
          thinkerOrText: 'Tsongkhapa (14th–15th c.)',
          claim:
            'Even ultimate truth is self-empty: emptiness is strictly a non-affirming negation (med dgag) of bden grub, preserving conventional valid cognition (tha snyad tshad ma).',
          transitionWhy:
            'Sakya critics charge this analytical precision freezes emptiness inside a conceptual negation.',
        },
        {
          stepNumber: 4,
          label: 'Sakya Spros-bral & Nyingma/Kagyu Synthesis',
          thinkerOrText: 'Gorampa, Longchenpa & Ju Mipham',
          claim:
            'Gorampa points beyond med dgag to non-conceptual spros bral; Longchenpa and Mipham integrate analytical emptiness as the ka dag dimension of non-dual rigpa.',
          transitionWhy:
            'This four-way dialectic becomes the enduring architecture of Tibetan philosophy.',
        },
      ],
    },
    {
      id: 'chain-base-transmission-authority',
      title: 'The Authority Arc: Samye Orthodoxy to Sakya Three-Vow Policing',
      subfield: 'nga-dar-phyi-dar',
      arcSummary:
        'Follows how Tibet repeatedly resolved tension between sudden/esoteric insight and gradual monastic discipline.',
      synthesisTakeaway:
        'Whenever Tibetan teachers worried that "spontaneous realization" was dissolving ethical and philosophical standards, reformers invoked Kamalaśīla, Atiśa, and the Three Vows.',
      linkedConceptIds: [
        'nga-dar-imperial-synthesis',
        'bodhipathapradipa-three-scopes',
        'sdom-gsum-three-vows',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Imperial Samye Settlement',
          thinkerOrText: 'Trisong Detsen & Kamalaśīla',
          claim:
            'Gradualist analytical vipaśyanā and bodhisattva conduct defeat Moheyan’s simultaneous mental blanking.',
          transitionWhy:
            'Imperial collapse temporarily splinters monastic oversight, enabling antinomian tantric literalism.',
        },
        {
          stepNumber: 2,
          label: 'Atiśa’s Phyi-dar Restoration',
          thinkerOrText: 'Atiśa, Bodhipathapradīpa (1042)',
          claim:
            'Tantra is crowned atop the Three Scopes only after renunciation and bodhicitta are secure.',
          transitionWhy:
            'By the 13th century, rapid spread of direct Sūtra-Mahāmudrā and terma teachings prompts renewed boundary-setting.',
        },
        {
          stepNumber: 3,
          label: 'Sakya Paṇḍita’s Three-Vow Audit',
          thinkerOrText: 'Sakya Paṇḍita, Sdom gsum rab dbye',
          claim:
            'Each vow keeps its distinct causal protocol; single-remedy shortcuts (dkar po chig thub) without initiation and accumulation fail Indian canonical standards.',
          transitionWhy:
            'Kagyu and Nyingma masters respond by showing their direct recognitions presuppose the full gradual path rather than bypassing it.',
        },
      ],
    },
    {
      id: 'chain-base-mind-luminosity-trajectory',
      title: 'From Yogācāra Consciousness to Mahāmudrā & Dzogchen Rigpa',
      subfield: 'nyingma-dzogchen-mipham',
      arcSummary:
        'Maps how Tibetan contemplative traditions transformed Indian psychology into direct awareness theories—and why Gelugpas rejected their foundational categories.',
      synthesisTakeaway:
        'Whether one accepts or rejects ālayavijñāna and svasaṃvedana determines how one explains memory, karmic continuity, and direct awareness of mind-nature.',
      linkedConceptIds: [
        'eight-uncommon-tenets',
        'sahaja-mahamudra',
        'rigpa-vs-sems',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Indian Epistemic–Yogācāra Inheritance',
          thinkerOrText: 'Asaṅga, Dharmakīrti & Śāntarakṣita',
          claim:
            'Storehouse consciousness (ālaya) carries karmic seeds and reflexive awareness (svasaṃvedana) accounts for self-luminous cognition.',
          transitionWhy:
            'Tibetans split sharply over whether Prāsaṅgika Madhyamaka permits these tools conventionally.',
        },
        {
          stepNumber: 2,
          label: 'Kagyu & Nyingma Re-appropriation',
          thinkerOrText: '3rd Karmapa & Longchenpa',
          claim:
            'Impure kun gzhi / sems must be distinguished from luminous Buddha-nature / rigpa, yet conventional self-knowing clarity remains vital to meditative recognition.',
          transitionWhy:
            'Tsongkhapa views even conventional svasaṃvedana and ālaya as covert intrinsicism.',
        },
        {
          stepNumber: 3,
          label: 'Gelug Purge vs. Mipham’s Reconciliation',
          thinkerOrText: 'Tsongkhapa (Dka’ gnad brgyad) & Ju Mipham (Nges shes sgron me)',
          claim:
            'Tsongkhapa expels ālaya and rang rig from Prāsaṅgika; Mipham restores conventional rang rig as non-insentient clarity fully harmonious with emptiness.',
          transitionWhy:
            'This dialogue remains one of the sharpest philosophy-of-mind debates in Buddhist scholasticism.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-base-tsongkhapa-dgag-bya',
      title: 'Tsongkhapa’s Precision Argument for Limiting the Object of Negation',
      subfield: 'tsongkhapa-gelug-prasangika',
      proponent: 'Je Tsongkhapa',
      sourceWork: 'Lam rim chen mo (Vipaśyanā); Legs bshad snying po',
      premises: [
        'Madhyamaka scriptures simultaneously negate intrinsic existence (svabhāva) and affirm the reality of dependent origination, karma, and ethical liberation.',
        'If Madhyamaka analysis negated *mere conventional existence* (yod pa tsam), it would commit over-negation (khyab ches), destroying karma and the Four Noble Truths.',
        'If it negated only coarse permanence or external matter while leaving subtle self-established existence intact, it would commit under-negation (khyab chungs), failing to uproot innate ego-grasping.',
      ],
      bridgeRule:
        'To preserve both radical emptiness and dependable conventional causality, negation must isolate strictly true, intrinsic establishment (bden grub) as its exact target.',
      conclusion:
        'Therefore, the Madhyamaka object of negation (dgag bya) is strictly intrinsic establishment (bden grub), never mere conventional existence.',
      steelmanVersion:
        'Without distinguishing "existing" from "existing intrinsically," every student of Nāgārjuna oscillates helplessly between nihilism and naive realism.',
      classicObjection:
        'Gorampa objects that adding the qualifier "truly established" invents an artificial target not found in Nāgārjuna, sparing ordinary things from Madhyamaka deconstruction.',
      counterReply:
        'Tsongkhapa responds that Candrakīrti explicitly distinguishes conventional worldly truths from ultimate analysis; the qualifier merely makes explicit what Nāgārjuna’s "neither same nor different" already targets—intrinsic self-nature.',
      seminarDebateMove:
        'Test any Madhyamaka passage by asking: "Is it denying that pots hold water, or denying that pots hold water *from their own intrinsic side*?"',
      teachingAnalogy:
        'Removing a counterfeit watermark from paper does not destroy the paper note—it reveals what the note actually is.',
    },
    {
      id: 'arg-base-gorampa-spros-bral',
      title: 'Gorampa’s Argument That Ultimate Truth Is Spros bral, Not Med dgag',
      subfield: 'gorampa-sakya-critique',
      proponent: 'Gorampa Sönam Senge',
      sourceWork: 'Lta ba’i shan ’byed',
      premises: [
        'Whatever lies within the four conceptual extremes (existence, non-existence, both, neither) is conceptual proliferation (spros pa) belonging to conventional confusion.',
        'A non-affirming negation (med dgag)—mere absence of true existence grasped by inferential reason—falls under the conceptual category of negation/non-existence when taken as ultimate truth.',
        'Authentic Madhyamaka ultimate truth (rnam grangs ma yin pa’i don dam) is direct meditative freedom from all four extremes (spros bral).',
      ],
      bridgeRule:
        'No conceptual negation-category can be identical with non-conceptual freedom from all four extremes.',
      conclusion:
        'Therefore, treating med dgag as the ultimate truth confuses an inferential clearing-tool (approximate ultimate) with the true ultimate (spros bral).',
      steelmanVersion:
        'Gorampa honours logic’s destructive power against realism while refusing to let logic’s final footprint ("mere absence") occupy the seat of awakening.',
      classicObjection:
        'Gelug scholars argue that claiming ultimate truth is "neither existent nor non-existent" violates the law of excluded middle and leaves meditation without a clear referent.',
      counterReply:
        'Gorampa answers that the tetralemma does not violate logic inside conventional discourse; rather, meditative wisdom transcends the binary presuppositions of conceptual language altogether.',
      seminarDebateMove:
        'Separate *negating intrinsic existence conceptually* (essential for debate) from *resting free of both affirmation and negation* (essential for realization).',
      teachingAnalogy:
        'A boat gets you across the river by pushing against the water, yet carrying the boat on your back after landing blocks you from walking inland.',
    },
    {
      id: 'arg-base-atisa-three-scopes',
      title: 'Atiśa’s Argument for Graduated Integration of Vinaya, Sūtra & Tantra',
      subfield: 'nga-dar-phyi-dar',
      proponent: 'Atiśa Dīpaṃkara Śrījñāna',
      sourceWork: 'Bodhipathapradīpa & Svavṛtti',
      premises: [
        'Tantric practice without prior renunciation and bodhicitta degenerates into self-centered indulgence of desire and power.',
        'Conversely, monastic Vinaya and Sūtra ethics without compassionate upāya and wisdom delay complete Buddhahood across countless eons.',
        'When a practitioner ascends sequentially through Small Scope (moral restraint), Middling Scope (renunciation of saṃsāra), and Great Scope (universal bodhicitta), Vajrayāna acts as the rapid skillful culmination of the Great Scope.',
      ],
      bridgeRule:
        'Higher spiritual methods yield authentic liberation only when supported by the ethical and motivational capacities cultivated in foundational stages.',
      conclusion:
        'Therefore, Vinaya, Mahāyāna Sūtra, and Vajrayāna form one non-contradictory graduated path (lam rim) rather than competing sects.',
      steelmanVersion:
        'Atiśa cured Tibet’s post-imperial crisis not by banning tantra, nor by watering down Vinaya, but by sequencing motivation before method.',
      classicObjection:
        'Antinomian siddha accounts depict yogis breaking monastic conventions; doesn’t strict gradualism contradict sudden tantric reversal?',
      counterReply:
        'Atiśa grants rare accomplished siddhas operate on realized non-duality, yet insists institutional aspirants—especially celibate monastics—must maintain Vinaya boundaries and receive higher symbolic empowerments safely.',
      seminarDebateMove:
        'Trace how Atiśa’s Three Scopes disarm the false dichotomy between "puritanical Vinaya" and "lawless Tantra."',
      teachingAnalogy:
        'Rocket fuel is astonishingly efficient, yet pouring it into a car with no brakes or steering wheel guarantees disaster rather than speed.',
    },
  ],
  operationalAnalysis: {
    id: 'proto-base-tibetan-doxography-router',
    title: 'Master Diagnostic Protocol: Mapping Any Tibetan Text Across the 4+1 Great Traditions',
    subfield: 'tsongkhapa-gelug-prasangika',
    purpose:
      'Enables rapid, zero-confusion classification of any Tibetan philosophical argument across Kadampa/Gelug, Sakya, Jonang, Kagyu, and Nyingma.',
    steps: [
      {
        phase: '1. Check the Object of Negation & Negation Type',
        operation:
          'Does the text specify *bden grub* ("true establishment") and define emptiness as a strict *med dgag* (Gelug), refuse qualifiers in favor of *spros bral* beyond four extremes (Sakya), or exempt ultimate Dharmadhātu as *gzhan stong* (Jonang)?',
        edgeCaseFailure:
          'Assuming every rejection of *med dgag* means Shentong—Gorampa rejects *med dgag* from a strict Rangtong *spros bral* standpoint.',
      },
      {
        phase: '2. Audit Epistemology: Pramāṇa, Rang rig & Ālaya',
        operation:
          'Check whether *svasaṃvedana* (rang rig) and *ālayavijñāna* (kun gzhi) are expelled even conventionally (Gelug), kept conventionally or provisionally (Sakya/Mipham), or split between impure *kun gzhi* and pure *ye shes* (Jonang/Kagyu/Nyingma).',
        edgeCaseFailure:
          'Thinking Sakya Paṇḍita and Tsongkhapa use Dharmakīrti identically—Sakya Paṇḍita uses Pramāṇa as a nominalist ascent to spros bral, whereas Tsongkhapa integrates *tha snyad tshad ma* inside Prāsaṅgika.',
      },
      {
        phase: '3. Identify the Contemplative Summit Vocabulary',
        operation:
          'Look for signature realization idioms: inferential *rigs shes* + illusion-like rising (Gelug), *snang stong zung ’jug* (Sakya), *tha mal shes pa / lhan cig skyes sbyor* (Kagyu Mahāmudrā), or *ka dag / lhun grub / rigpa* (Nyingma Dzogchen).',
        edgeCaseFailure:
          'Treating shared Tibetan words (*stong pa*, *od gsal*, *kun gzhi*) as identical across schools without checking their systemic contrast terms.',
      },
    ],
    workedCase: {
      scenario:
        'A Tibetan author strongly defends Candrakīrti against Dolpopa’s permanent Dharmadhātu, yet simultaneously criticizes Tsongkhapa for turning ultimate truth into a mere conceptual non-affirming negation (med dgag) and preserving conventional existence.',
      diagnosis:
        'Unmistakably Sakya Madhyamaka (Gorampa Sönam Senge’s *Lta ba’i shan ’byed* position): Rangtong against Dolpopa, yet *spros bral* against Tsongkhapa.',
    },
    applyInDebateOrTeaching:
      'Use this three-gate router in seminar readings before assigning a passage to any school.',
  },
  wisdomOutline: [
    'Nga-dar and Phyi-dar are not "magic vs. logic": Śāntarakṣita brought logic in the 8th century, and Sarma masters practiced high tantra in the 11th.',
    'Atiśa’s Three Scopes turned a fractured library of Hīnayāna, Mahāyāna, and Tantra into one coherent human journey.',
    'Sakya Paṇḍita’s twin scalpel—apoha against realist universals and Three Vows against shortcuts—forged Tibet’s standards of rigor.',
    'Tsongkhapa’s surgery on dgag bya proves that destroying intrinsic essence is the only way to rescue real moral and causal responsibility.',
    'Gorampa’s spros bral asks the haunting counter-question: when the mind grasps "mere absence," has it truly stepped outside conceptuality?',
    'Dolpopa’s Shentong insists that burning away illusion leaves diamond-clear Buddha-nature, not an empty crater.',
    'Gampopa, Mikyö Dorje, and Padma Karpo show that recognizing ordinary co-emergent mind is disciplined contemplative Madhyamaka, never lazy blankness.',
    'Longchenpa and Ju Mipham reveal that razor-sharp negation (ka dag / med dgag) and effortless luminous awareness (lhun grub / rigpa) are two faces of one Ground.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Middle Way Tightrope: Eternalism vs. Nihilism Accusations',
        subfield: 'gorampa-sakya-critique',
        mechanics:
          'Every Tibetan Madhyamaka school justifies itself by charging rivals with falling off the narrow ridge—either into eternalism (rtag lta: Dolpopa’s positive Dharmadhātu or Tsongkhapa’s preserved conventional existence) or nihilism (chad lta: over-negation or conceptual med dgag).',
        canonicalExamples: [
          'Tsongkhapa, Lam rim chen mo (khyab ches vs. khyab chungs)',
          'Gorampa, Lta ba’i shan ’byed (chad lta vs. rtag lta)',
          'Dolpopa, Ri chos nges don rgya mtsho (attacking universal rang stong as nihilistic)',
        ],
        recognitionCue:
          'Reciprocal labeling of opponents with *chad lta* and *rtag lta*.',
        teachingHook:
          'Map the schools on a 2D diamond rather than a single line so students see how Gorampa can attack *both* Dolpopa and Tsongkhapa simultaneously.',
        linkedConceptIds: ['dgag-bya-identification', 'spros-bral-four-extremes', 'gzhan-stong-shentong'],
      },
      {
        name: 'Gradual Scaffolding vs. Direct Recognition Tension',
        subfield: 'nga-dar-phyi-dar',
        mechanics:
          'Recurring friction between phased ethical/inferential preparation (Kamalaśīla, Atiśa, Sakya Paṇḍita, Tsongkhapa) and immediate pointing-out of innate mind-nature (Kagyu Mahāmudrā, Nyingma Dzogchen)—repeatedly reconciled by showing direct paths still presuppose moral and analytical readiness.',
        canonicalExamples: [
          'Samye Debate (Kamalaśīla vs. Moheyan)',
          'Sakya Paṇḍita vs. dkar po chig thub',
          'Gampopa’s Dwags po’i thar rgyan & Ju Mipham’s Nges shes sgron me',
        ],
        recognitionCue:
          'Debates asking whether conceptual analysis can or must precede non-conceptual realization.',
        teachingHook:
          'Ask students: is preparation a *ladder you climb* or a *clarifier for recognizing what was always present*?',
        linkedConceptIds: ['bodhipathapradipa-three-scopes', 'sdom-gsum-three-vows', 'sahaja-mahamudra'],
      },
      {
        name: 'Hermeneutical Inversion of the Two Truths & Three Turnings',
        subfield: 'dolpopa-jonang-shentong',
        mechanics:
          'Differences in ontology track directly with scripture-ranking: prioritizing the Second Turning yields universal Rangtong, prioritizing the Third Turning yields Shentong, and harmonizing both yields Kagyu/Nyingma synthesis.',
        canonicalExamples: [
          'Tsongkhapa, Legs bshad snying po',
          'Dolpopa, Ri chos nges don rgya mtsho',
          'Ju Mipham, Nges shes sgron me',
        ],
        recognitionCue:
          'Arguments citing *Akṣayamatinirdeśa* vs. *Saṃdhinirmocana* on definitive (nges don) vs. provisional (drang don) teachings.',
        teachingHook:
          'Show that canon hermeneutics is never dry housekeeping in Tibet—it decides reality’s ultimate structure.',
        linkedConceptIds: ['gzhan-stong-shentong', 'dgag-bya-identification'],
      },
      {
        name: 'Purifying Yogācāra Categories Into Contemplative Wisdoms',
        subfield: 'kagyu-mahamudra-synthesis',
        mechanics:
          'While Gelug expels Yogācāra’s ālayavijñāna and svasaṃvedana outright, Sakya, Kagyu, and Nyingma carefully separate deluded Yogācāra storehouse consciousness (kun gzhi rnam shes / sems) from non-dual primordial gnosis (ye shes / rigpa).',
        canonicalExamples: [
          'Tsongkhapa, Eight Uncommon Tenets',
          '3rd Karmapa, Rnam shes ye shes ’byed pa',
          'Longchenpa, Tshig don mdzod',
        ],
        recognitionCue:
          'Careful splitting of *rnam shes* (ordinary dualistic consciousness) from *ye shes* (non-dual wisdom).',
        teachingHook:
          'Explains why Tibetan non-Gelug traditions can critique Yogācāra idealism philosophically while retaining Yogācāra-style luminous mind language contemplatively.',
        linkedConceptIds: ['eight-uncommon-tenets', 'rigpa-vs-sems', 'sahaja-mahamudra'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'nagarjuna-madhyamaka',
        targetSuiteTitle: 'Nāgārjuna & The Madhyamaka Dialectic',
        bridgeConcept: 'Prāsaṅgika vs. Svātantrika & Catuṣkoṭi Negation',
        structuralParallel:
          'Every major Tibetan debate—Tsongkhapa’s dgag bya, Gorampa’s spros bral, and Dolpopa’s Shentong—is an exegetical struggle over Nāgārjuna’s Mūlamadhyamakakārikā and Candrakīrti’s Madhyamakāvatāra.',
        keyContrast:
          'Indian Madhyamaka debated Buddhists vs. Hindu Nyāya/Abhidharma realists; Tibetan scholastics turned those very weapons inward to construct rival intra-Madhyamaka sub-schools.',
        teachingBridge:
          'Show how Candrakīrti’s "no autonomous thesis" splits into Tsongkhapa’s conventional-pramāṇa model versus Gorampa’s thesisless spros bral.',
      },
      {
        targetSuiteId: 'tathagatagarbha-synthesis',
        targetSuiteTitle: 'Tathāgatagarbha & Yogācāra–Madhyamaka Synthesis',
        bridgeConcept: 'Uttaratantra Buddha-Nature & Samye Gradualism',
        structuralParallel:
          'Śāntarakṣita and Kamalaśīla’s Indian synthesis directly seeded Tibetan Nga-dar, while Asaṅga/Maitreya’s Ratnagotravibhāga sparked the explosive Jonang Shentong vs. Gelug/Sakya Rangtong conflict.',
        keyContrast:
          'In India, Tathāgatagarbha remained largely devotional-soteriological; in Tibet, Dolpopa, Tāranātha, Mikyö Dorje, and Mipham turned it into explicit systematic ontology.',
        teachingBridge:
          'Trace how one verse from Ratnagotravibhāga (1.154: "Nothing to remove, nothing to add") is read as *drang don* by Tsongkhapa and *nges don* by Dolpopa.',
      },
      {
        targetSuiteId: 'vajrayana-tantra',
        targetSuiteTitle: 'Vajrayāna, Tantra & Sahajayāna Philosophy',
        bridgeConcept: 'Three Vows, Co-Emergent Mahāmudrā & Inner Tantra',
        structuralParallel:
          'Tibetan scholasticism never divorced philosophy from tantra: Sakya Paṇḍita’s Sdom gsum rab dbye, Longchenpa’s Nine Vehicles, and Tsongkhapa’s Sngags rim chen mo integrate Madhyamaka emptiness directly with subtle-body bliss and clear light.',
        keyContrast:
          'Indian Siddha songs often mocked scholastic pedantry; Tibetan monasteries institutionalized both rigorous Pramāṇa debate and highest Anuttarayoga completion yogas.',
        teachingBridge:
          'Compare Gampopa’s Sūtra-Mahāmudrā and Sakya Lam ’bras with Indian Sahajayāna dohās.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-base-rangtong-nihilism',
      trapName: 'Equating Rangtong with Nihilism ("Nothing Exists")',
      subfield: 'tsongkhapa-gelug-prasangika',
      severity: 'Classic',
      confusedPair: 'Emptiness of intrinsic existence (rang stong) vs. absolute non-existence',
      whySmartLearnersFallForIt:
        'Critics like Dolpopa and novice readers hear "even ultimate truth is empty" and assume Rangtong erases awakening and ethics.',
      exactDistinction:
        'Both Gelug and Sakya Rangtong deny *intrinsic, independent self-existence*—never dependent origination, karma, or awakening; for Tsongkhapa, emptiness is precisely what enables causality.',
      primarySourceDisproof:
        'Tsongkhapa, Rten ’brel bstod pa & Lam rim chen mo; Candrakīrti, Prasannapadā Ch. 24.',
      quickDiagnosticTest:
        'Ask: "Does Rangtong deny conventional causes and effects?" No—only their independent self-establishment.',
      argueToExposeIt:
        'Confusing Rangtong with nihilism repeats the oldest fallacy Nāgārjuna refuted in MMK Ch. 24.',
    },
    {
      id: 'dist-base-four-schools-monolith',
      trapName: 'Treating Each Tibetan School (Sakya, Kagyu, Nyingma, Gelug) as Monolithic',
      subfield: 'gorampa-sakya-critique',
      severity: 'Subtle',
      confusedPair: 'School label vs. actual philosophical diversity within orders',
      whySmartLearnersFallForIt:
        'Introductory charts assign one rigid philosophy to each of the four/five orders.',
      exactDistinction:
        'Sakya contained both strict Rangtong (Gorampa) and Yogācāra–Shentong sympathy (Shākya Chokden); Kagyu spanned Gampopa, Rangjung Dorje, and Mikyö Dorje’s nuanced Candrakīrtian critiques; Gelug itself maintained distinct *yig cha* textbook debates.',
      primarySourceDisproof:
        'Gorampa vs. Shākya Chokden within Sakya; Sera, Drepung, and Ganden yig cha debates within Gelug.',
      quickDiagnosticTest:
        'Always cite the *specific philosopher and text* (e.g., Gorampa’s Lta ba’i shan ’byed vs. Shākya Chokden’s Dbu ma’i byung tshul) rather than sweeping "Sakya says X."',
      argueToExposeIt:
        'Over-homogenizing Tibetan orders erases the richest internal debates in Tibetan intellectual history.',
    },
    {
      id: 'dist-base-sdom-gsum-anti-tantra',
      trapName: 'Reading Sakya Paṇḍita’s Sdom gsum rab dbye as Hostile to Vajrayāna or Mahāmudrā',
      subfield: 'sakya-pandita-realism',
      severity: 'Classic',
      confusedPair: 'Critique of uninitiated "white panacea" shortcuts vs. hostility to Mahāmudrā',
      whySmartLearnersFallForIt:
        'His fierce attack on *dkar po chig thub* sounds to casual readers like a blanket rejection of non-conceptual realization.',
      exactDistinction:
        'As heir to the Sakya Lam ’bras lineage of Virūpa, Sakya Paṇḍita championed Vajrayāna Mahāmudrā—insisting strictly that true Mahāmudrā must be rooted in the Three Vows, valid tantric empowerment, and canonical Indian lineage.',
      primarySourceDisproof:
        'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 3 & Thub pa’i dgongs gsal.',
      quickDiagnosticTest:
        'Check whether Sakya Paṇḍita rejects *tantric Mahāmudrā* (he affirms it) or *uninitiated Sūtra-only dkar po chig thub* (he rejects it).',
      argueToExposeIt:
        'Sakya Paṇḍita defended Vajrayāna’s highest fruition by protecting its causal prerequisites.',
    },
    {
      id: 'dist-base-dzogchen-quietism',
      trapName: 'Equating Dzogchen Non-Action (Byar med) with Passive Laziness or Moral Indifference',
      subfield: 'nyingma-dzogchen-mipham',
      severity: 'Classic',
      confusedPair: 'Uncontrived spontaneous rigpa (lhun grub) vs. ordinary indolent complacency',
      whySmartLearnersFallForIt:
        'Atiyoga texts state rigpa lies "beyond cause and effect, virtue and non-virtue, acceptance and rejection."',
      exactDistinction:
        'Longchenpa teaches that "beyond acceptance and rejection" describes the *ultimate Ground* and realized rigpa free of ego-grasping; on the conventional path, failure to respect karma while claiming "everything is already pure" is condemned as demonic antinomian delusion (*bdud lta*).',
      primarySourceDisproof:
        'Longchenpa, Ngal so skor gsum (Sems nyid ngal gso) & Gnas lugs mdzod (explicitly pairing pure view with ethical mindfulness).',
      quickDiagnosticTest:
        'Check whether Longchenpa’s Trilogy of Rest begins with impermanence, karma, and bodhicitta before Trekchö: yes!',
      argueToExposeIt:
        'Using Dzogchen’s ultimate view to excuse unethical laziness confuses the sky’s purity with ignoring storms below.',
    },
    {
      id: 'dist-base-phyi-dar-invented-philosophy',
      trapName: 'Assuming Tibetan Scholasticism Only Began with Tsongkhapa in the 14th Century',
      subfield: 'nga-dar-phyi-dar',
      severity: 'Subtle',
      confusedPair: 'Gelug institutional zenith vs. 11th–13th century Sangphu/Kadampa/Sakya foundations',
      whySmartLearnersFallForIt:
        'Gelug curricula dominate modern Western translations, obscuring the earlier centuries.',
      exactDistinction:
        'Almost all core Tibetan debate structures, Pramāṇa nominalism, Lam rim architecture, and Rangtong/Shentong categories were forged *before* Tsongkhapa by Atiśa, Ngok Loden Sherab, Phya pa, Gampopa, Sakya Paṇḍita, Dolpopa, and Longchenpa.',
      primarySourceDisproof:
        'Phya pa (12th c.), Sakya Paṇḍita (13th c.), Dolpopa & Longchenpa (14th c.) all predate Tsongkhapa (1357–1419).',
      quickDiagnosticTest:
        'Put Tsongkhapa on a timeline: he synthesizes and critiques 300 years of mature Sangphu, Kadampa, Sakya, and Jonang debate.',
      argueToExposeIt:
        'Reading Tibetan philosophy starting only at 1400 is like starting Greek philosophy after Aquinas.',
    },
    {
      id: 'dist-base-svasamvedana-ultimate',
      trapName: 'Thinking Non-Gelug Defenders of Rang rig Assert an Eternal Soul-Witness',
      subfield: 'nyingma-dzogchen-mipham',
      severity: 'Lethal',
      confusedPair: 'Conventional non-dual reflexive clarity (Mipham/Sakya) vs. substantialist ātman-witness',
      whySmartLearnersFallForIt:
        'Because Tsongkhapa refutes *svasaṃvedana* as smuggling in intrinsic self-establishment, readers assume anyone defending *rang rig* wants a substantial self.',
      exactDistinction:
        'Ju Mipham and Sakya defenders explicitly reject *ultimately established* svasaṃvedana; they defend *conventional* reflexive awareness strictly as mind’s non-insentient self-luminous knowing (unlike a rock), entirely empty of intrinsic nature.',
      primarySourceDisproof:
        'Ju Mipham, Nges shes sgron me & Bodhicaryāvatāra Ch. 9 commentary (Ketaka).',
      quickDiagnosticTest:
        'Ask: "Does Mipham claim rang rig withstands ultimate Madhyamaka analysis?" No—he defends it strictly as a conventional epistemic fact.',
      argueToExposeIt:
        'Refusing to distinguish conventional non-insentience from ultimate self-establishment caricatures both Dharmakīrti and Mipham.',
    },
  ],
  questions: [
    {
      id: 'ts-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Nga-dar Imperial Foundation',
      sourceAnchor: 'Sba bzhed (Testament of Ba); Tibetan Imperial Chronicles',
      stem: 'Which triad of historical figures forged the imperial Early Dissemination (snga dar) of Buddhism at Samye Monastery in the late eighth century?',
      options: [
        'Emperor Trisong Detsen, Indian scholar-abbot Śāntarakṣita, and tantric master Padmasambhava',
        'King Yeshe Ö, translator Rinchen Zangpo, and Bengali master Atiśa Dīpaṃkara Śrījñāna',
        'Marpa the Translator, Milarepa, and Gampopa Sonam Rinchen',
        'Sakya Paṇḍita, Dolpopa Sherab Gyaltsen, and Je Tsongkhapa',
      ],
      correctIndex: 0,
      correctExplanation:
        'During the late 8th-century Nga-dar under Emperor Trisong Detsen, Śāntarakṣita established Samye’s monastic Vinaya and Nālandā philosophy while Padmasambhava tamed obstructive forces and transmitted Vajrayāna.',
      teachingTakeaway:
        'Keep the Nga-dar triad (8th c.) clearly separated from the Phyi-dar triad (10th–11th c.: Yeshe Ö, Rinchen Zangpo, Atiśa).',
      distractorAnalysis: {
        1: {
          trapName: 'Later Dissemination Conflation',
          whyTempting: 'Yeshe Ö, Rinchen Zangpo, and Atiśa are equally famous founders of Tibetan monastic revival.',
          refutation: 'They led the 10th–11th century Later Dissemination (phyi dar) in Western Tibet, two centuries after Samye.',
        },
        2: {
          trapName: 'Kagyu Lineage Shift',
          whyTempting: 'Marpa, Milarepa, and Gampopa form a famous Tibetan foundational triad.',
          refutation: 'They are the 11th–12th century founders of the Kagyu school during the Phyi-dar, not the imperial Nga-dar.',
        },
        3: {
          trapName: 'Scholastic Golden-Age Anachronism',
          whyTempting: 'All three are towering Tibetan scholastics.',
          refutation: 'They lived in the 13th–15th centuries, long after the Tibetan Empire collapsed.',
        },
      },
    },
    {
      id: 'ts-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Samye Debate Aftermath',
      sourceAnchor: 'Kamalaśīla, Bhāvanākrama I & III',
      stem: 'Why did Kamalaśīla argue against Heshang Moheyan’s method of pure non-conceptual mental blanking during the Samye Debate aftermath?',
      options: [
        'Because mere suspension of thought leaves latent conceptual clinging unexamined and fails to uproot innate ignorance through analytical discernment',
        'Because analytical thinking alone constitutes final Buddhahood and non-conceptual wisdom never occurs in Mahāyāna',
        'Because Chinese monks were barred by Tibetan imperial law from translating any Prajñāpāramitā texts',
        'Because Kamalaśīla rejected emptiness altogether in favor of Sarvāstivāda dharma-realism',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the Bhāvanākrama, Kamalaśīla shows that blanking out mental activity (amanasikāra) induces only temporary dormancy like deep sleep; analytical vipaśyanā paired with ethical upāya is required to refute innate reification.',
      teachingTakeaway:
        'Tibetan gradualism values analytical insight as the sharp knife that cuts ignorance, clearing the way for genuine post-analytic non-conceptuality.',
      distractorAnalysis: {
        1: {
          trapName: 'Hyper-Intellectualist Inversion',
          whyTempting: 'Kamalaśīla defends conceptual analysis strongly.',
          refutation: 'Kamalaśīla explicitly affirms non-conceptual Buddha-gnosis as the goal—he insists analytical prajñā is the *means* to arrive there.',
        },
        2: {
          trapName: 'Purely Political Reduction',
          whyTempting: 'Imperial politics certainly surrounded Samye.',
          refutation: 'Bhāvanākrama offers sustained epistemological and soteriological arguments, not mere political prohibition.',
        },
        3: {
          trapName: 'Wrong School Attribution',
          whyTempting: 'Sarvāstivāda also practiced analytical dharma-discrimination.',
          refutation: 'Kamalaśīla was a Yogācāra–Svātantrika Madhyamika, not a Sarvāstivādin.',
        },
      },
    },
    {
      id: 'ts-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Atiśa’s Bodhipathapradīpa',
      sourceAnchor: 'Atiśa, Bodhipathapradīpa vv. 1–10',
      stem: 'What central structural device did Atiśa introduce in his Bodhipathapradīpa (Lamp for the Path to Awakening) to unify Hīnayāna, Mahāyāna, and Vajrayāna?',
      options: [
        'Classifying practitioners into Three Scopes (small, middling, and great) arranged as progressive prerequisites culminating in bodhicitta and regulated tantra',
        'Declaring that Vinaya monastic vows are superseded and abolished once a student receives any tantric empowerment',
        'Rejecting the Third Turning Tathāgatagarbha sūtras as apocryphal Tibetan fabrications',
        'Replacing analytical Madhyamaka study exclusively with silent breath-counting śamatha',
      ],
      correctIndex: 0,
      correctExplanation:
        'Atiśa’s Three Scopes (skyes bu gsum) established a graduated path (lam rim) in which moral restraint (small) and personal liberation (middling) serve as the disciplined foundation for bodhicitta and Vajrayāna (great).',
      teachingTakeaway:
        'Atiśa’s Three Scopes became the architectural spine of Tibetan lam rim literature across Kadampa, Kagyu, and Gelug.',
      distractorAnalysis: {
        1: {
          trapName: 'Antinomian Misreading',
          whyTempting: 'Some later tantrikas claimed tantra overrides Vinaya.',
          refutation: 'Atiśa came to Tibet *specifically* to stop antinomian erosion of Vinaya.',
        },
        2: {
          trapName: 'Canon Rejection Confusion',
          whyTempting: 'Later debates raged over Third-Turning hermeneutics.',
          refutation: 'Atiśa never rejected Indian Mahāyāna sūtras as Tibetan fabrications.',
        },
        3: {
          trapName: 'Anti-Analytical Shift',
          whyTempting: 'Atiśa was deeply devotional and meditative.',
          refutation: 'Bodhipathapradīpa explicitly integrates Nāgārjunian emptiness reasoning with calm abiding.',
        },
      },
    },
    {
      id: 'ts-q004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Kadampa Lojong Mind Training',
      sourceAnchor: 'Chekawa Yeshe Dorje, Blo sbyong don bdun ma; Langri Tangpa, Eight Verses',
      stem: 'In Kadampa lojong (mind training), why are "ultimate bodhicitta" and "relative bodhicitta" (including tonglen) taught together rather than as separate detached practices?',
      options: [
        'Contemplating phenomena as dreamlike and empty prevents relative compassion and taking-and-giving from solidifying ego-martyrdom or dualistic pride',
        'Relative bodhicitta applies only to laypeople while ultimate bodhicitta applies exclusively to ordained abbots',
        'Tonglen physically transfers karmic diseases into the practitioner’s liver unless neutralized by Vinaya fasting',
        'Ultimate bodhicitta refers to memorizing Dharmakīrti’s syllogisms while relative bodhicitta refers to building stupas',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chekawa begins the core contemplative points with ultimate bodhicitta ("regard all dharmas as a dream") precisely so that taking others’ suffering and giving merit (tonglen) targets self-cherishing without reifying a solid sufferer or savior.',
      teachingTakeaway:
        'Lojong is applied Madhyamaka psychology: emptiness dismantles ego-defensiveness so compassion can absorb adversity.',
      distractorAnalysis: {
        1: {
          trapName: 'Social Caste Split',
          whyTempting: 'Some practices varied between lay and monastic settings.',
          refutation: 'Both ultimate and relative bodhicitta are practiced together by every Mahāyāna practitioner in lojong.',
        },
        2: {
          trapName: 'Literalistic Physicalism',
          whyTempting: 'Tonglen vividly imagines inhaling dark smoke of suffering.',
          refutation: 'Lojong manuals explain tonglen as a meditative reversal of self-cherishing, not a literal biological pathogen transfer.',
        },
        3: {
          trapName: 'Scholastic Reduction',
          whyTempting: 'Logic and merit-making are important in Tibet.',
          refutation: 'Ultimate bodhicitta in lojong specifically means direct dreamlike emptiness insight, not syllogistic memorization.',
        },
      },
    },
    {
      id: 'ts-q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'sakya-pandita-realism',
      topic: 'Sakya Paṇḍita’s Tshad ma rigs gter',
      sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 1–4',
      stem: 'Against which indigenous Tibetan school’s ontology of universals (spyi) did Sakya Paṇḍita compose his Treasury of Reasoning (Tshad ma rigs gter)?',
      options: [
        'Phya pa Chos kyi seng ge’s Sangphu scholastic realism, which treated universals (spyi) and negations as objectively existent knowables',
        'Longchenpa’s Nyingma Dzogchen distinction between primordial purity (ka dag) and spontaneous presence (lhun grub)',
        'Dolpopa’s Jonang doctrine of unconditioned other-emptiness (gzhan stong)',
        'Tsongkhapa’s Gelug classification of karmic disintegratedness (zhig pa) as a conditioned entity',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Tshad ma rigs gter, Sakya Paṇḍita (1182–1251) recovered Sanskrit Dharmakīrti to refute Phya pa Chos kyi seng ge’s Sangphu realism, proving universals (spyi) are conceptual constructs produced by exclusion (apoha) rather than real entities.',
      teachingTakeaway:
        'Chronology alone settles three distractors: Longchenpa, Dolpopa, and Tsongkhapa all lived *after* Sakya Paṇḍita.',
      distractorAnalysis: {
        1: {
          trapName: '14th-Century Anachronism',
          whyTempting: 'Longchenpa engaged Nyingma-Sarma debates.',
          refutation: 'Longchenpa (1308–1364) was born decades after Sakya Paṇḍita died (1251).',
        },
        2: {
          trapName: 'Shentong Chronology Error',
          whyTempting: 'Sakya scholars famously critiqued Dolpopa.',
          refutation: 'Dolpopa (1292–1361) lived a century after Sakya Paṇḍita; it was Gorampa and Rendawa who refuted Dolpopa.',
        },
        3: {
          trapName: 'Gelug Chronology Error',
          whyTempting: 'Sakya–Gelug epistemological debates are central in Tibet.',
          refutation: 'Tsongkhapa (1357–1419) lived over a century after Sakya Paṇḍita.',
        },
      },
    },
    {
      id: 'ts-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'sakya-pandita-realism',
      topic: 'Sdom gsum rab dbye & Dkar po chig thub',
      sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 2–3',
      stem: 'What was Sakya Paṇḍita criticizing under the polemical label "the white panacea" (dkar po chig thub) in his Differentiation of the Three Vows?',
      options: [
        'Claims that a single sudden non-conceptual recognition of mind’s nature suffices for Buddhahood without merit accumulation, vows, or tantric empowerment',
        'The monastic practice of taking Prātimokṣa vows prior to receiving Bodhisattva and Vajrayāna vows',
        'Dharmakīrti’s theory that perception grasps unique momentary particulars without conceptual universals',
        'The translation of Indian Yoginī-tantras into Tibetan by Rinchen Zangpo',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sakya Paṇḍita attacked early Kagyu-associated "white panacea" formulations as an antinomian shortcut echoing Moheyan’s Samye error—insisting Buddhahood requires dual accumulation and authentic Vajrayāna Mahāmudrā requires the four empowerments.',
      teachingTakeaway:
        'Dkar po chig thub = "one white medicine curing everything": Sakya Paṇḍita’s label for any single-technique shortcut that bypasses gradual causes and initiation.',
      distractorAnalysis: {
        1: {
          trapName: 'Inverted Vow Sequence',
          whyTempting: 'Sdom gsum rab dbye is all about vows.',
          refutation: 'Sakya Paṇḍita *defended* taking and preserving Prātimokṣa alongside Bodhisattva and Tantric vows.',
        },
        2: {
          trapName: 'Pramāṇa Mix-Up',
          whyTempting: 'Sakya Paṇḍita also wrote major epistemology works.',
          refutation: 'Sakya Paṇḍita championed Dharmakīrtian particularism in Tshad ma rigs gter.',
        },
        3: {
          trapName: 'Translation Approval Confusion',
          whyTempting: 'Sakya Paṇḍita cared deeply about translation fidelity.',
          refutation: 'He revered Rinchen Zangpo’s Phyi-dar Sanskrit translations as canonical gold standards.',
        },
      },
    },
    {
      id: 'ts-q007',
      number: 7,
      tier: 'Advanced',
      subfield: 'sakya-pandita-realism',
      topic: 'Phya pa’s Legacy vs. Sakya Paṇḍita',
      sourceAnchor: 'Phya pa, Tshad ma’i bsdus pa; Sakya Paṇḍita, Tshad ma rigs gter',
      stem: 'Which historical paradox best captures the relationship between Phya pa Chos kyi seng ge and Sakya Paṇḍita in Tibetan intellectual history?',
      options: [
        'Sakya Paṇḍita dismantled Phya pa’s realist ontology of universals, yet Phya pa’s Sangphu bsdus grwa debate style remained the pedagogical backbone of Tibetan monasteries',
        'Phya pa converted to Sakya Paṇḍita’s nominalism late in life and burned his own Sangphu debate manuals',
        'Sakya Paṇḍita rejected debate altogether and prohibited Dharmakīrti from Sakya monasteries',
        'Phya pa introduced Dzogchen Trekchö to Sangphu while Sakya Paṇḍita introduced Jonang Shentong',
      ],
      correctIndex: 0,
      correctExplanation:
        'Even though Sakya Paṇḍita decisively refuted Phya pa’s realist metaphysics of universals (spyi) and abstract knowables in Tshad ma rigs gter, Phya pa’s innovative Collected Topics (bsdus grwa) and thal ’gyur debate format became standard across Sakya and Gelug colleges.',
      teachingTakeaway:
        'Separate Phya pa’s *logical-pedagogical toolkit* (which triumphed) from his *realist ontology* (which Sakya Paṇḍita refuted).',
      distractorAnalysis: {
        1: {
          trapName: 'Impossible Chronology',
          whyTempting: 'Direct teacher-student conversion stories happen in Tibet.',
          refutation: 'Phya pa died in 1169—thirteen years *before* Sakya Paṇḍita was born in 1182.',
        },
        2: {
          trapName: 'Anti-Logic Inversion',
          whyTempting: 'Some mystics rejected logic.',
          refutation: 'Sakya Paṇḍita was Tibet’s most celebrated champion of formal Dharmakīrtian logic.',
        },
        3: {
          trapName: 'Wrong School Mapping',
          whyTempting: 'Trekchö and Shentong are prominent Tibetan doctrines.',
          refutation: 'Neither Sangphu nor Sakya Paṇḍita championed Dzogchen Trekchö or Dolpopa’s later Shentong.',
        },
      },
    },
    {
      id: 'ts-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Identifying the Object of Negation',
      sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā Section)',
      stem: 'In Tsongkhapa’s Lam rim chen mo, what exactly is the "object of negation" (dgag bya) targeted by Madhyamaka reasoning?',
      options: [
        'Intrinsic, self-established existence (bden grub / rang bzhin gyis grub pa), rather than mere conventional dependent existence',
        'All sensory appearances, karmic causality, and moral distinctions between virtue and non-virtue',
        'Only the Hindu concept of an eternal creator deity (Īśvara), leaving conditioned atoms truly existent',
        'Strictly linguistic labels while leaving material aggregates intrinsically real underneath',
      ],
      correctIndex: 0,
      correctExplanation:
        'Tsongkhapa insists that Madhyamaka reasoning negates only intrinsic self-establishment (bden grub)—never the conventional existence of dependently arisen phenomena.',
      teachingTakeaway:
        'Pinpointing dgag bya prevents the twin cliffs of over-negation (nihilism) and under-negation (eternalism).',
      distractorAnalysis: {
        1: {
          trapName: 'Khyab ches (Over-Negation)',
          whyTempting: 'Naive readers think emptiness erases everyday life.',
          refutation: 'Tsongkhapa explicitly defines negating conventional causality and karma as the fatal error of over-negation.',
        },
        2: {
          trapName: 'Khyab chungs (Under-Negation)',
          whyTempting: 'Refuting Īśvara is genuinely Buddhist.',
          refutation: 'Leaving conditioned atoms intrinsically real is Abhidharma realism, far short of Madhyamaka emptiness.',
        },
        3: {
          trapName: 'Sautrāntika/Realist Residualism',
          whyTempting: 'Saying only words are constructs sounds sophisticated.',
          refutation: 'Leaving material aggregates intrinsically real underneath labels is subtle under-negation.',
        },
      },
    },
    {
      id: 'ts-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Non-Affirming Negation (Med dgag)',
      sourceAnchor: 'Tsongkhapa, Legs bshad snying po; Rtsa she ṭīk chen Ch. 1',
      stem: 'Why does Tsongkhapa insist that ultimate emptiness is strictly a non-affirming negation (med dgag / prasajyapratiṣedha) rather than an affirming negation (ma yin dgag)?',
      options: [
        'Because negating true establishment must not imply or leave behind any positively existing, truly established metaphysical substrate',
        'Because emptiness is completely non-existent and lacks even conventional reality',
        'Because non-affirming negations are impossible to express in language and belong solely to silent meditation',
        'Because Candrakīrti borrowed the concept exclusively from Dolpopa’s Jonang treatises',
      ],
      correctIndex: 0,
      correctExplanation:
        'An affirming negation (ma yin dgag) negates X while implying a positive alternative Y; Tsongkhapa insists emptiness is strictly med dgag so that clearing away intrinsic existence does not smuggle in an underlying eternal essence.',
      teachingTakeaway:
        'Med dgag clears the false elephant from the room without hiding a golden tiger behind the curtain.',
      distractorAnalysis: {
        1: {
          trapName: 'Nihilistic Misreading of Med dgag',
          whyTempting: 'The Tibetan word *med* literally means "not existing / absent."',
          refutation: 'In Gelug logic, a non-affirming negation still *exists conventionally* as the true absence of intrinsic existence on phenomena.',
        },
        2: {
          trapName: 'Ineffability Confabulation',
          whyTempting: 'Sakya and Dzogchen stress ineffability.',
          refutation: 'Tsongkhapa holds med dgag emptiness *can* be cleanly ascertained conceptually via valid inference.',
        },
        3: {
          trapName: 'Reversed Chronology & Doctrine',
          whyTempting: 'Dolpopa also talks about emptiness.',
          refutation: 'Candrakīrti lived seven centuries before Dolpopa, and Dolpopa’s Shentong functions like an *affirming* residue, the opposite of Tsongkhapa’s med dgag.',
        },
      },
    },
    {
      id: 'ts-q010',
      number: 10,
      tier: 'Advanced',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Conventional Intrinsic Marks',
      sourceAnchor: 'Tsongkhapa, Legs bshad snying po (Madhyamaka section)',
      stem: 'In Tsongkhapa’s doxographical distinction, what exact ontological claim separates Svātantrika–Madhyamaka from Prāsaṅgika–Madhyamaka?',
      options: [
        'Svātantrikas accept intrinsic character (rang gi mtshan nyid kyis grub pa) on the conventional level, whereas Prāsaṅgikas reject intrinsic character even conventionally',
        'Svātantrikas affirm permanent Buddha-nature ultimately, whereas Prāsaṅgikas deny rebirth and karma',
        'Svātantrikas accept only one truth, whereas Prāsaṅgikas accept three distinct ultimate truths',
        'Svātantrikas reject all conventional valid cognition, whereas Prāsaṅgikas assert external objects exist ultimately',
      ],
      correctIndex: 0,
      correctExplanation:
        'Tsongkhapa’s razor distinction in Legs bshad snying po holds that Svātantrikas deny true establishment *ultimately* while retaining intrinsic character (svalakṣaṇa) *conventionally*; Prāsaṅgikas deny intrinsic character *even conventionally*, leaving pure nominal imputation.',
      teachingTakeaway:
        'This explains why Gelug Prāsaṅgika refuses conventional svalakṣaṇa yet vigorously defends conventional existence.',
      distractorAnalysis: {
        1: {
          trapName: 'Shentong/Nihilist Caricature',
          whyTempting: 'Distinguishes schools crudely.',
          refutation: 'Svātantrika does not teach Jonang permanence, and Prāsaṅgika vigorously upholds rebirth and karma.',
        },
        2: {
          trapName: 'Number Confusion',
          whyTempting: 'Trisvabhāva and Tiantai have threefold schemas.',
          refutation: 'Both Indian Madhyamaka sub-schools operate on the Two Truths framework.',
        },
        3: {
          trapName: 'Inverted Epistemology',
          whyTempting: 'Uses technical terms like "conventional valid cognition" and "external objects."',
          refutation: 'Prāsaṅgika accepts external objects *conventionally* (never ultimately), and Svātantrika certainly accepts conventional valid cognition.',
        },
      },
    },
    {
      id: 'ts-q011',
      number: 11,
      tier: 'Expert',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Eight Uncommon Tenets: Svasaṃvedana',
      sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal (on MA 6.72–76); Dka’ gnad brgyad',
      stem: 'Why does Tsongkhapa, as one of his Eight Uncommon Tenets, reject reflexive awareness (svasaṃvedana / rang rig) even on the conventional level?',
      options: [
        'Because positing a single cognition as both subject and object of its own knowing introduces incoherent self-relational intrinsic establishment, while memory works conventionally without it',
        'Because he accepts Yogācāra’s ālayavijñāna as a superior replacement for recording subjective memories',
        'Because he denies that sentient beings can ever remember past experiences conventionally',
        'Because Dignāga and Dharmakīrti themselves repudiated svasaṃvedana in their late writings',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following Candrakīrti (MA 6.72–76) and Śāntideva (BCA 9.18–25), Tsongkhapa rejects rang rig even conventionally: an act cannot operate on itself like a blade cutting itself, and later memory arises conventionally via causal continuity of the object-experienced.',
      teachingTakeaway:
        'Rejecting both svasaṃvedana and ālayavijñāna makes Tsongkhapa’s Prāsaṅgika unusually lean and anti-foundationalist.',
      distractorAnalysis: {
        1: {
          trapName: 'Ālaya Contradiction',
          whyTempting: 'Ālayavijñāna stores memories in Yogācāra.',
          refutation: 'Tsongkhapa *also* rejects ālayavijñāna in the very same Eight Uncommon Tenets.',
        },
        2: {
          trapName: 'Skepticism Overreach',
          whyTempting: 'Rejecting the standard Buddhist proof of memory sounds like denying memory.',
          refutation: 'Tsongkhapa explicitly explains *how* conventional memory works without svasaṃvedana.',
        },
        3: {
          trapName: 'Historical Error on Pramāṇa',
          whyTempting: 'Authors sometimes revise doctrines.',
          refutation: 'Both Dignāga and Dharmakīrti defended svasaṃvedana consistently throughout their corpora.',
        },
      },
    },
    {
      id: 'ts-q012',
      number: 12,
      tier: 'Expert',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Karmic Disintegratedness (Zhig pa)',
      sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal (on MA 6.39)',
      stem: 'Without admitting Yogācāra’s storehouse consciousness (ālayavijñāna), how does Tsongkhapa account for a past virtuous or non-virtuous deed bearing karmic fruit much later?',
      options: [
        'He classifies the "disintegratedness" (zhig pa) of the ceased action as a conditioned, causally potent phenomenon persisting in the person’s continuum until ripening',
        'He adopts Sarvāstivāda pan-temporal realism holding that past actions remain substantially existent in the past tense',
        'He relies on a permanent personal soul (pudgala) endorsed by Vātsīputrīya and Sāṃmitīya scholastics',
        'He teaches that karma ripens instantaneously at the exact microsecond of action, never later',
      ],
      correctIndex: 0,
      correctExplanation:
        'In one of his boldest Uncommon Tenets, Tsongkhapa follows Candrakīrti’s reading of MA 6.39 to treat the *disintegratedness* (zhig pa) of an expired deed as a conditioned entity (dngos po) capable of bridging action and future result without an ālayavijñāna.',
      teachingTakeaway:
        'Whereas Abhidharma makes cessation unconditioned, Gelug Prāsaṅgika makes karmic zhig pa conditioned so karma can bridge time without an ālaya.',
      distractorAnalysis: {
        1: {
          trapName: 'Sarvāstivāda Import',
          whyTempting: 'Sarvāstivāda solved the exact same problem via "everything exists" (sarvam asti).',
          refutation: 'Prāsaṅgika thoroughly refutes Sarvāstivāda’s real past-tense existence.',
        },
        2: {
          trapName: 'Pudgalavāda Import',
          whyTempting: 'Pudgala also bridges rebirths.',
          refutation: 'Candrakīrti and Tsongkhapa devote major sections of Madhyamakāvatāra to refuting the Pudgalavāda self.',
        },
        3: {
          trapName: 'Empirical Denial',
          whyTempting: 'Momentariness compresses causality.',
          refutation: 'All Buddhist karma theory affirms delayed ripening across lifetimes (vipāka).',
        },
      },
    },
    {
      id: 'ts-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'gorampa-sakya-critique',
      topic: 'Gorampa’s Double Charge',
      sourceAnchor: 'Gorampa Sönam Senge, Lta ba’i shan ’byed',
      stem: 'In Distinguishing the Views (Lta ba’i shan ’byed), how does Gorampa simultaneously accuse Tsongkhapa of both nihilism (chad lta) and eternalism (rtag lta)?',
      options: [
        'Reducing ultimate truth to a conceptual non-affirming negation (med dgag) is nihilism on the ultimate, while preserving conventional phenomena as valid via "true establishment" qualifiers is eternalism on the conventional',
        'Accepting Dolpopa’s Shentong is eternalism, while rejecting Tantric Mahāmudrā is nihilism',
        'Teaching rebirth is eternalism, while denying a creator deity is nihilism',
        'Accepting Phya pa’s universals is eternalism, while denying Dharmakīrtian inference is nihilism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Gorampa’s incisive double critique argues that Tsongkhapa’s med dgag freezes the ultimate at the second extreme of non-existence (chad lta), while adding the qualifier "truly established" shields ordinary conventional things from complete emptiness (rtag lta).',
      teachingTakeaway:
        'Gorampa’s genius in Lta ba’i shan ’byed is diagnosing *both* extremes inside his Gelug rival’s single synthesis.',
      distractorAnalysis: {
        1: {
          trapName: 'Wrong Target Confusion',
          whyTempting: 'Dolpopa is indeed accused of eternalism in the same text.',
          refutation: 'Tsongkhapa vehemently *rejected* Dolpopa’s Shentong; Gorampa attacks Dolpopa and Tsongkhapa separately.',
        },
        2: {
          trapName: 'Caricature of Basic Dharma',
          whyTempting: 'Rebirth and no-creator are general Buddhist positions.',
          refutation: 'Gorampa accepts rebirth and rejects a creator too—these are not his points against Tsongkhapa.',
        },
        3: {
          trapName: 'Wrong Thinker Attribution',
          whyTempting: 'Phya pa and Dharmakīrti feature in Sakya debates.',
          refutation: 'Tsongkhapa neither adopted Phya pa’s realist universals nor denied Dharmakīrtian inference.',
        },
      },
    },
    {
      id: 'ts-q014',
      number: 14,
      tier: 'Advanced',
      subfield: 'gorampa-sakya-critique',
      topic: 'Gorampa’s Spros bral vs. Dolpopa & Tsongkhapa',
      sourceAnchor: 'Gorampa, Lta ba’i shan ’byed & Nges don rab gsal',
      stem: 'How does Gorampa position Sakya Madhyamaka ("freedom from all four extremes" / spros bral) relative to Dolpopa’s Shentong and Tsongkhapa’s Gelug Prāsaṅgika?',
      options: [
        'As the genuine Rangtong Middle Way transcending all four conceptual extremes—rejecting both Dolpopa’s substantialist eternalism (rtag lta) and Tsongkhapa’s mere-negation nihilism (chad lta)',
        'As a sub-branch of Jonang Shentong that agrees with Dolpopa’s permanent Dharmadhātu while borrowing Gelug terminology',
        'As an empirical realist school that accepts ultimate atoms while denying conceptual universals',
        'As an extension of Heshang Moheyan’s blank-mind quietism rejecting all Madhyamaka reasoning',
      ],
      correctIndex: 0,
      correctExplanation:
        'Gorampa places Sakya spros bral squarely between Dolpopa (criticized for excessive affirmation / rtag lta) and Tsongkhapa (criticized for excessive negation / chad lta), employing med dgag solely as an approximate conceptual ladder to non-dual spros bral.',
      teachingTakeaway:
        'Never lump Gorampa into Shentong: Gorampa is a fiercely anti-Shentong *Rangtong* master.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Gelug = Shentong Fallacy',
          whyTempting: 'Students group all critics of Tsongkhapa together.',
          refutation: 'Gorampa devotes major sections of Lta ba’i shan ’byed to refuting Dolpopa’s Shentong as crypto-eternalism.',
        },
        2: {
          trapName: 'Sautrāntika Misplacement',
          whyTempting: 'Sakya Paṇḍita did accept momentary particulars in Pramāṇa.',
          refutation: 'In Madhyamaka, Gorampa thoroughly refutes ultimate atoms.',
        },
        3: {
          trapName: 'Quietist Strawman',
          whyTempting: 'Spros bral goes beyond conceptual reasoning.',
          refutation: 'Gorampa insists students *first* use analytical med dgag reasoning (approximate ultimate) to clear grasping before realizing spros bral.',
        },
      },
    },
    {
      id: 'ts-q015',
      number: 15,
      tier: 'Expert',
      subfield: 'gorampa-sakya-critique',
      topic: 'Taktsang Lotsawa’s Critique',
      sourceAnchor: 'Taktsang Lotsawa, Grub mtha’ kun shes (Knowing All Tenets)',
      stem: 'What is the central methodological contradiction Taktsang Lotsawa identifies among his "Eighteen Great Contradictions" in Tsongkhapa’s Prāsaṅgika?',
      options: [
        'Trying to combine Candrakīrti’s anti-foundationalist rejection of thesis-holding and intrinsic valid cognition with Dharmakīrti’s system of valid epistemic instruments (tha snyad tshad ma)',
        'Trying to combine Dzogchen Tögal visionary yogas with Vinaya monastic celibacy',
        'Trying to translate Nāgārjuna from Chinese Chan texts rather than Indian Sanskrit manuscripts',
        'Claiming that Śrāvakas realize emptiness while denying that Bodhisattvas ever realize emptiness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Taktsang argues in Grub mtha’ kun shes that Candrakīrti explicitly declares all worldly pramāṇa mistaken and denies holding autonomous theses—rendering Tsongkhapa’s fusion of Candrakīrti with Dharmakīrtian conventional valid cognition internally inconsistent.',
      teachingTakeaway:
        'Taktsang’s critique crystallizes Tibet’s deepest epistemological question: are Candrakīrti and Dharmakīrti compatible?',
      distractorAnalysis: {
        1: {
          trapName: 'Nyingma Topic Shift',
          whyTempting: 'Tögal vs. Vinaya sounds like an intra-Tibetan tension.',
          refutation: 'Tsongkhapa did not teach Nyingma Tögal; Taktsang’s critique targets Gelug Madhyamaka-Pramāṇa synthesis.',
        },
        2: {
          trapName: 'Translation Fabrication',
          whyTempting: 'Tibetan philology cared about Sanskrit vs. Chinese sources.',
          refutation: 'Tsongkhapa relied entirely on Tibetan translations from Sanskrit.',
        },
        3: {
          trapName: 'Inverted Tenet',
          whyTempting: 'One of Tsongkhapa’s Uncommon Tenets concerns Śrāvakas realizing emptiness.',
          refutation: 'Tsongkhapa asserts *both* Śrāvakas and Bodhisattvas realize the exact same emptiness of phenomena.',
        },
      },
    },
    {
      id: 'ts-q016',
      number: 16,
      tier: 'Basic',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Core Rangtong vs. Shentong Distinction',
      sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
      stem: 'According to Dolpopa Sherab Gyaltsen’s Jonang Shentong, which statement accurately captures the difference between self-emptiness (rang stong) and other-emptiness (gzhan stong)?',
      options: [
        'Conditioned relative phenomena are self-empty (rang stong), whereas the unconditioned ultimate Dharmadhātu is empty only of adventitious relative stains (gzhan stong)',
        'Both relative phenomena and ultimate Dharmadhātu are equally empty of their own intrinsic nature',
        'Relative phenomena are eternal and truly established, whereas the ultimate Dharmadhātu is utterly non-existent',
        'Self-emptiness was taught by the Buddha only to Hindu Brahmins, while other-emptiness was taught only to Śrāvakas',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dolpopa never rejects rang stong for conditioned relative things; he applies rang stong exclusively to relative deceptive phenomena and reserves gzhan stong for the unconditioned, luminous Dharmadhātu.',
      teachingTakeaway:
        'Remember the cloud-and-sky rule: clouds (saṃsāra) are self-empty; the sky (Dharmadhātu) is empty of clouds.',
      distractorAnalysis: {
        1: {
          trapName: 'Rangtong Definition',
          whyTempting: 'This is a completely accurate Buddhist statement—for Gelug and Sakya.',
          refutation: 'Universal self-emptiness of *both* truths is precisely the *Rangtong* thesis Dolpopa distinguishes from Shentong.',
        },
        2: {
          trapName: 'Exact Inversion',
          whyTempting: 'Pairs "relative" and "ultimate" with "eternal" and "non-existent."',
          refutation: 'This reverses Dolpopa completely: he holds relative phenomena are illusory/empty and ultimate Dharmadhātu is eternal.',
        },
        3: {
          trapName: 'Audience Misattribution',
          whyTempting: 'Three Turnings do address different audiences.',
          refutation: 'Dolpopa links Shentong to the highest Mahāyāna Third Turning, never to Śrāvakas alone.',
        },
      },
    },
    {
      id: 'ts-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Three Turnings Ranking in Dolpopa',
      sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Saṃdhinirmocana Sūtra',
      stem: 'How does Dolpopa rank the Three Turnings of the Dharma Wheel to justify Shentong scripturally?',
      options: [
        'He ranks the Third Turning (Tathāgatagarbha sūtras) as strictly definitive (nges don) and treats the Second Turning’s universal negations as provisional antidotes (drang don)',
        'He ranks the Second Turning (Prajñāpāramitā) as strictly definitive and demotes the Third Turning to provisional encouragement',
        'He ranks the First Turning Four Noble Truths as the sole definitive teaching of Buddhahood',
        'He rejects all three sūtra turnings in favor of non-canonical Tibetan terma revelations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Reversing standard Gelug/Sakya Madhyamaka ranking, Dolpopa reads the Saṃdhinirmocana and Third-Turning Buddha-nature sūtras (Mahāparinirvāṇa, Śrīmālādevī, Aṅgulimālīya) as strictly definitive (nītārtha), viewing Second-Turning negations as provisional cures for substantialism.',
      teachingTakeaway:
        'Ask which Turning is *nges don* (definitive): Second Turning = Rangtong; Third Turning = Dolpopa Shentong.',
      distractorAnalysis: {
        1: {
          trapName: 'Gelug/Sakya Ranking',
          whyTempting: 'This is Tsongkhapa’s and Candrakīrti’s exact ranking.',
          refutation: 'Dolpopa explicitly inverted this standard Madhyamaka hierarchy.',
        },
        2: {
          trapName: 'Śrāvakayāna Ranking',
          whyTempting: 'First Turning is foundational.',
          refutation: 'Every Mahāyāna school—especially Jonang—treats the First Turning as provisional relative to ultimate Mahāyāna.',
        },
        3: {
          trapName: 'Terma Misattribution',
          whyTempting: 'Terma is central in Nyingma.',
          refutation: 'Dolpopa built his system obsessively on canonical Indian Sanskrit-derived sūtras and Kālacakra Tantra.',
        },
      },
    },
    {
      id: 'ts-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Shentong Re-reading of Trisvabhāva',
      sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Bka’ bsdu bzhi pa',
      stem: 'In Dolpopa’s Shentong realignment of the Yogācāra Three Natures (trisvabhāva), how are the Imputed, Dependent, and Perfected natures distributed across the Two Truths?',
      options: [
        'Both the Imputed (kun btags) and Dependent (gzhan dbang) natures are relative truth and self-empty (rang stong), while only the Perfected nature (yongs grub) is ultimate truth and other-empty (gzhan stong)',
        'Only the Imputed nature is self-empty, while both Dependent consciousness and Perfected nature are permanent ultimate truths',
        'All three natures are equally permanent and other-empty, differing only in verbal labels',
        'The Dependent nature alone is ultimate truth, while the Perfected nature is an illusory relative error',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dolpopa groups *parikalpita* and conditioned *paratantra* together as relative, deceptive, and self-empty (rang stong), while isolating *pariniṣpanna* as the unconditioned, non-momentary ultimate Dharmadhātu (gzhan stong).',
      teachingTakeaway:
        'Notice the break from Indian Yogācāra: Dolpopa demotes conditioned paratantra consciousness entirely into relative self-emptiness.',
      distractorAnalysis: {
        1: {
          trapName: 'Classical Yogācāra Confusion',
          whyTempting: 'Classical Yogācāra often privileges paratantra as the real causal stream.',
          refutation: 'Dolpopa emphatically denies permanence to conditioned paratantra (kun gzhi rnam shes).',
        },
        2: {
          trapName: 'Universal Permanence Error',
          whyTempting: 'Exaggerates Shentong’s positive vocabulary.',
          refutation: 'Parikalpita (like snake-on-rope) is universally non-existent even conventionally.',
        },
        3: {
          trapName: 'Inverted Three Natures',
          whyTempting: 'Swaps technical Sanskrit/Tibetan labels.',
          refutation: 'No Buddhist school calls the Perfected nature (yongs grub) a relative error.',
        },
      },
    },
    {
      id: 'ts-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: 'Gampopa’s Confluence of Two Rivers',
      sourceAnchor: 'Gampopa, Dwags po’i thar rgyan (Jewel Ornament of Liberation)',
      stem: 'Why is Gampopa Sonam Rinchen (1079–1153) historically described as the "confluence of two rivers" in the formation of Kagyu philosophy?',
      options: [
        'He fused Atiśa’s gradual Kadampa lam rim ethics and mind-training with Milarepa’s direct Sahaja Mahāmudrā transmission into Sūtra-Mahāmudrā',
        'He merged Chinese Chan monasteries in Kham with Gelug yig cha debate textbooks',
        'He combined Dolpopa’s Ri chos nges don rgya mtsho with Tsongkhapa’s Eight Uncommon Tenets',
        'He fused Nyingma terma treasure discovery with Phya pa’s realist universals',
      ],
      correctIndex: 0,
      correctExplanation:
        'Trained first as a Kadampa monk and then as Milarepa’s heart-son, Gampopa united Kadampa gradual stages (Jewel Ornament of Liberation) with Indian Mahāmudrā, pioneering Sūtra-Mahāmudrā based on Buddha-nature.',
      teachingTakeaway:
        'Gampopa’s dual heritage explains why Kagyu preserves both monastic gradualism and direct pointing-out Mahāmudrā.',
      distractorAnalysis: {
        1: {
          trapName: 'Gelug Anachronism',
          whyTempting: 'Debate textbooks are ubiquitous later.',
          refutation: 'Gelug yig cha manuals emerged three centuries after Gampopa.',
        },
        2: {
          trapName: '14th-Century Anachronism',
          whyTempting: 'Dolpopa and Tsongkhapa also fused traditions.',
          refutation: 'Gampopa died in 1153, well before Dolpopa (1292–1361) and Tsongkhapa (1357–1419).',
        },
        3: {
          trapName: 'Cross-School Conflation',
          whyTempting: 'Phya pa was Gampopa’s rough contemporary.',
          refutation: 'Gampopa did not synthesize Sangphu universals or Nyingma terma as his defining lineage.',
        },
      },
    },
    {
      id: 'ts-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: '8th Karmapa Mikyö Dorje on Shentong',
      sourceAnchor: '8th Karmapa Mikyö Dorje, Dwags brgyud grub pa’i shing rta',
      stem: 'Which nuanced assessment accurately characterizes the 8th Karmapa Mikyö Dorje’s (1507–1554) philosophical stance in his Chariot of the Dakpo Siddhas?',
      options: [
        'He defends Kagyu essence-Mahāmudrā and ordinary awareness against Gelug dualism using Candrakīrti, while cautioning against Dolpopa-style substantialist reification of ultimate wisdom',
        'He abandons Candrakīrti completely and adopts Phya pa’s realist universals as the core of Karma Kagyu',
        'He endorses Tsongkhapa’s med dgag and Eight Uncommon Tenets verbatim as the final word on Mahāmudrā',
        'He argues that Mahāmudrā consists strictly in suppressing all sensory perception like dreamless sleep',
      ],
      correctIndex: 0,
      correctExplanation:
        'Mikyö Dorje is far too sophisticated to be reduced to a simple Dolpopa follower: in Chariot of the Dakpo Siddhas he deploys Candrakīrti to refute both Gelug over-compartmentalization of Two Truths and rigid Jonang reification, defending non-dual Kagyu Mahāmudrā.',
      teachingTakeaway:
        'Mikyö Dorje guards Kagyu against *both* Gelug dry-absence dualism and substantialist Shentong eternalism.',
      distractorAnalysis: {
        1: {
          trapName: 'Sangphu Misattribution',
          whyTempting: 'Kagyu scholars studied logic too.',
          refutation: 'Mikyö Dorje’s Chariot is a commentary on Candrakīrti’s Madhyamakāvatāra, not Phya pa’s universals.',
        },
        2: {
          trapName: 'Gelug Absorption Error',
          whyTempting: 'Mikyö Dorje deeply respects Candrakīrti just like Tsongkhapa.',
          refutation: 'He systematically criticizes Tsongkhapa’s Eight Uncommon Tenets and med dgag limitation.',
        },
        3: {
          trapName: 'Quietism Confusion',
          whyTempting: 'Mahāmudrā involves resting free of conceptual fabrication.',
          refutation: 'Mikyö Dorje explicitly rejects dull blankness, stressing vivid empty-luminous recognition.',
        },
      },
    },
    {
      id: 'ts-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Sems vs. Rigpa in Longchenpa',
      sourceAnchor: 'Longchenpa, Tshig don mdzod; Ngal so skor gsum',
      stem: 'In Longchen Rabjam’s (1308–1364) Dzogchen treatises, how do ordinary conceptual mind (sems) and pristine awareness (rigpa) differ?',
      options: [
        'Sems is dualistic, conceptually fluctuating consciousness driven by karmic habits, whereas rigpa is primordially pure, non-dual, self-luminous awareness',
        'Sems is permanent and awakened, whereas rigpa is an impermanent physical brain-state produced by breathing exercises',
        'Sems refers strictly to visual perception, whereas rigpa refers strictly to syllogistic debate logic',
        'Sems and rigpa are synonyms for Yogācāra’s karmically neutral storehouse consciousness (kun gzhi)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Longchenpa contrasts sems—conditioned, subject-object dualistic mental activity—with rigpa, unconditioned non-dual pristine awareness uniting primordial purity (ka dag) and spontaneous presence (lhun grub).',
      teachingTakeaway:
        'Sems = clouds of dualistic thought; Rigpa = unstained open sky.',
      distractorAnalysis: {
        1: {
          trapName: 'Direct Inversion',
          whyTempting: 'Reverses the two key terms.',
          refutation: 'Sems is impermanent and deluded; rigpa is unconditioned awareness.',
        },
        2: {
          trapName: 'Faculty-Logic Mismatch',
          whyTempting: 'Rigpa sometimes translates "knowledge/science" in general Tibetan (rig gnas).',
          refutation: 'In Dzogchen, rigpa specifically means non-dual pristine awareness, not syllogistic debate.',
        },
        3: {
          trapName: 'Kun gzhi Conflation',
          whyTempting: 'All three terms pertain to deep mind.',
          refutation: 'Longchenpa takes great pains to separate rigpa from neutral kun gzhi (ālayavijñāna).',
        },
      },
    },
    {
      id: 'ts-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Ka dag & Lhun grub Pairing',
      sourceAnchor: 'Longchenpa, Gnas lugs mdzod & Tshig don mdzod',
      stem: 'Why does Longchenpa treat primordial purity (ka dag) and spontaneous presence (lhun grub) as strictly inseparable facets of the Dzogchen Ground (gzhi)?',
      options: [
        'Because primordial purity accounts for the Ground’s empty essence (preventing substantialist creationism), while spontaneous presence accounts for its effortless luminous display (preventing blank nihilism)',
        'Because ka dag applies exclusively to Gelug monasteries while lhun grub applies exclusively to Jonang monasteries',
        'Because ka dag describes saṃsāra while lhun grub describes nirvāṇa after death',
        'Because ka dag is realized only through Kriyā Tantra while lhun grub is realized only through Vinaya vows',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Longchenpa’s triune Ground (ngo bo = ka dag, rang bzhin = lhun grub, thugs rje = compassionate responsiveness), emptiness and luminosity are co-emergent: emptiness without radiance risks sterile voidness, and radiance without emptiness risks eternalist substance.',
      teachingTakeaway:
        'Ka dag (Trekchö) + Lhun grub (Tögal) = emptiness and radiance fused in one Ground.',
      distractorAnalysis: {
        1: {
          trapName: 'Sectarian Projection',
          whyTempting: 'Ka dag resembles Rangtong and lhun grub resembles Shentong.',
          refutation: 'Both are intrinsic technical terms of Nyingma Atiyoga within Longchenpa’s single system.',
        },
        2: {
          trapName: 'Saṃsāra/Nirvāṇa Split',
          whyTempting: 'Opposites often map onto bondage vs. liberation.',
          refutation: 'Neither ka dag nor lhun grub is impure saṃsāra; both characterize the primordial Ground.',
        },
        3: {
          trapName: 'Nine-Vehicle Confusion',
          whyTempting: 'Nyingma has nine vehicles.',
          refutation: 'Ka dag and lhun grub belong specifically to the summit of the ninth vehicle, Atiyoga (Menngagde).',
        },
      },
    },
    {
      id: 'ts-q023',
      number: 23,
      tier: 'Expert',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Ju Mipham’s Beacon of Certainty',
      sourceAnchor: 'Ju Mipham Gyatso, Nges shes rin po che’i sgron me (Question 1)',
      stem: 'In Question 1 of his Beacon of Certainty (Nges shes sgron me), how does Ju Mipham reconcile Tsongkhapa’s claim that emptiness is a non-affirming negation (med dgag) with Nyingma/Kagyu descriptions of coalescent luminous awareness?',
      options: [
        'He validates med dgag as indispensable on the provisional inferential level (approximate ultimate) to clear reification, while demonstrating that at the non-conceptual summit (actual ultimate) both negation and affirmation dissolve into coalescent appearance-emptiness (zung ’jug)',
        'He condemns Tsongkhapa’s med dgag as completely useless heresy that prevents practitioners from ever entering the path',
        'He concedes that Dzogchen rigpa is merely a conceptual affirming negation with no non-dual meditative reality',
        'He argues that Nāgārjuna never taught emptiness, only Yogācāra storehouse consciousness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Mipham turns a bitter inter-school stalemate into a two-phase staircase: conceptual analysis must wield med dgag first to break naive substantialism (rnam grangs pa’i don dam), which then ripens into non-dual coalescent rigpa beyond both negation and affirmation (rnam grangs ma yin pa’i don dam).',
      teachingTakeaway:
        'Mipham’s rule: med dgag for conceptual sharpening; zung ’jug rigpa for meditative fruition.',
      distractorAnalysis: {
        1: {
          trapName: 'Sectarian Rejection Myth',
          whyTempting: 'Mipham debated Gelug scholars sharply.',
          refutation: 'Mipham deeply praised Tsongkhapa’s analytical rigor and treated med dgag as essential at the inferential stage.',
        },
        2: {
          trapName: 'Undermining Atiyoga',
          whyTempting: 'Uses logical negation vocabulary.',
          refutation: 'Mipham authored Beacon of Certainty specifically to vindicate non-dual Dzogchen rigpa as the summit of certainty.',
        },
        3: {
          trapName: 'Historical Absurdity',
          whyTempting: 'Shākya Chokden links Yogācāra and Madhyamaka.',
          refutation: 'Mipham is a devoted commentator on Nāgārjuna and Candrakīrti as well as Śāntarakṣita.',
        },
      },
    },
    {
      id: 'ts-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Phyi-dar Western Tibetan Revival',
      sourceAnchor: 'Blue Annals; Royal Ordinance of Yeshe Ö',
      stem: 'What primary crisis in 10th-century Tibet motivated King Yeshe Ö of Guge to sponsor Rinchen Zangpo’s translations and invite Atiśa during the Phyi-dar?',
      options: [
        'Post-imperial fragmentation had produced unregulated lay tantric literalism ("liberation" rites and sexual practices divorced from Vinaya and authentic initiation)',
        'Chinese Chan monasteries had completely banned all Sanskrit grammar in Central Tibet',
        'The Fifth Dalai Lama had closed all Sakya and Kagyu printing houses in Amdo',
        'Indian Buddhist universities had asked Tibet to send monks to convert India back from Islam',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following King Langdarma’s assassination and the collapse of central monastic institutions, self-styled tantrikas practiced literal violence and sexual rites without ethical restraint or verified transmissions—prompting Guge kings Yeshe Ö and Jangchub Ö to restore Vinaya and verified Sanskrit translation.',
      teachingTakeaway:
        'The Sarma/Nyingma split grew out of this 10th-century verification crisis over authentic Sanskrit lineage and tantric ethics.',
      distractorAnalysis: {
        1: {
          trapName: 'Samye Era Displacement',
          whyTempting: 'Chan featured prominently at Samye.',
          refutation: 'By the late 10th century, Chinese Chan no longer dominated central Tibetan monastic policy.',
        },
        2: {
          trapName: '17th-Century Anachronism',
          whyTempting: 'Fifth Dalai Lama censorship was a real later Tibetan event.',
          refutation: 'The Fifth Dalai Lama lived in the 17th century, seven centuries after Yeshe Ö.',
        },
        3: {
          trapName: 'Reversed Mission Direction',
          whyTempting: 'Pāla India and Guge had active travel.',
          refutation: 'Tibetans traveled to Kashmir and Magadha seeking authentic Indian pandits, not the reverse.',
        },
      },
    },
    {
      id: 'ts-q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Tonglen & Śāntideva',
      sourceAnchor: 'Chekawa, Blo sbyong don bdun ma; Śāntideva, Bodhicaryāvatāra Ch. 8',
      stem: 'Which Indian philosophical text provides the direct conceptual engine behind Kadampa lojong’s practice of exchanging self and other (bdag gzhan mnyam brje) and tonglen?',
      options: [
        'Śāntideva’s Bodhicaryāvatāra (especially Chapter 8 on equalizing and exchanging self and other)',
        'Dignāga’s Hetucakraḍamaru (The Wheel of Reasons)',
        'Vasubandhu’s Viṃśatikā refuting external physical objects',
        'Kālacakra Tantra’s astronomical tables for calculating eclipses',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kadampa lojong directly operationalizes Śāntideva’s Bodhicaryāvatāra Chapter 8 (and Śikṣāsamuccaya), converting the logical realization that "my" and "other’s" suffering lack intrinsic ownership into breath-linked tonglen meditation.',
      teachingTakeaway:
        'Lojong = Śāntideva’s Bodhicaryāvatāra translated into crisp daily Tibetan contemplative slogans.',
      distractorAnalysis: {
        1: {
          trapName: 'Logic Text Swap',
          whyTempting: 'Dignāga is studied alongside Śāntideva in Tibetan monasteries.',
          refutation: 'Hetucakraḍamaru treats the nine formal syllogistic reason-types, not compassion exchange.',
        },
        2: {
          trapName: 'Yogācāra Treatise Swap',
          whyTempting: 'Vasubandhu is foundational for Tibetan monasticism.',
          refutation: 'Viṃśatikā argues for vijñaptimātra idealism, not lojong exchange of self and other.',
        },
        3: {
          trapName: 'Tantric Astronomy Swap',
          whyTempting: 'Kālacakra is major in Jonang and Tibetan calendars.',
          refutation: 'Tonglen is a Sūtra-based Mahāyāna lojong practice derived from Śāntideva, not Kālacakra astronomy.',
        },
      },
    },
    {
      id: 'ts-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'sakya-pandita-realism',
      topic: 'Thub pa’i dgongs gsal Criterion',
      sourceAnchor: 'Sakya Paṇḍita, Thub pa’i dgongs gsal (Clarifying the Sage’s Intent)',
      stem: 'What methodological standard does Sakya Paṇḍita enforce throughout Clarifying the Sage’s Intent (Thub pa’i dgongs gsal) and Differentiation of the Three Vows?',
      options: [
        'Every doctrinal category and contemplative path must be verified against authenticated Indian Sanskrit canonical sūtras, śāstras, and tantras rather than unverified Tibetan innovations',
        'Local Tibetan vernacular songs (mgur) hold higher authority than translated Indian treatises',
        'Monastic logic should be abandoned in favor of pure faith in oral instructions (gdams ngag)',
        'Only Hīnayāna Abhidharma texts qualify as definitive word of the Buddha',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sakya Paṇḍita positioned himself as Tibet’s great Sanskritic philologist-critic, demanding canonical Indian provenance and grammatical-logical precision before accepting any meditative system as orthodox.',
      teachingTakeaway:
        'Sakya Paṇḍita’s "Indian provenance audit" reshaped Tibetan canon-consciousness.',
      distractorAnalysis: {
        1: {
          trapName: 'Kagyu/Yogic Inversion',
          whyTempting: 'Milarepa’s mgur songs are deeply revered across Tibet.',
          refutation: 'Sakya Paṇḍita insisted local Tibetan innovations must still accord with Indian canonical prototypes.',
        },
        2: {
          trapName: 'Anti-Scholastic Inversion',
          whyTempting: 'Some traditions exalt oral instruction over scholasticism.',
          refutation: 'Sakya Paṇḍita authored Tshad ma rigs gter specifically to crown Dharmakīrtian logic as indispensable.',
        },
        3: {
          trapName: 'Nikāya Restriction Error',
          whyTempting: 'Sakya Paṇḍita respected Prātimokṣa Vinaya.',
          refutation: 'He was a thoroughgoing Mahāyāna and Vajrayāna master.',
        },
      },
    },
    {
      id: 'ts-q027',
      number: 27,
      tier: 'Expert',
      subfield: 'sakya-pandita-realism',
      topic: 'Apoha Semantics in Tshad ma rigs gter',
      sourceAnchor: 'Sakya Paṇḍita, Tshad ma rigs gter Ch. 4–5',
      stem: 'If Sakya Paṇḍita rejects objective universals (spyi) as real entities, how does he explain that general words and valid inferences still work reliably in everyday communication and logic?',
      options: [
        'Through exclusion of others (gzhan sel / apoha): thought conflates a conceptual mental image (don spyi) with causally similar particulars by excluding non-members',
        'By asserting that Plato’s eternal Forms reside in a sixth consciousness above ālayavijñāna',
        'By conceding to Phya pa that universals exist substantially as permanent unconditioned things inside particular objects',
        'By admitting that human language is wholly meaningless and valid inference never conveys truth',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following Dharmakīrti, Sakya Paṇḍita shows that conceptual thought groups particulars via *apoha* (exclusion of non-X) and projects a mental image (*don spyi*) onto causally efficacious particulars (*rang mtshan*)—grounding reliable conventional inference without reifying universals.',
      teachingTakeaway:
        'Nominalism does not mean chaos: apoha + causal similarity keeps logic razor-sharp without realist universals.',
      distractorAnalysis: {
        1: {
          trapName: 'Western Platonism Import',
          whyTempting: 'Realist universals resemble Platonic Forms.',
          refutation: 'Sakya Paṇḍita explicitly *refutes* any eternal Form-like universals.',
        },
        2: {
          trapName: 'Phya pa Capitulation',
          whyTempting: 'Phya pa’s view was widely taught in Tibet.',
          refutation: 'Sakya Paṇḍita’s entire Tshad ma rigs gter rejects Phya pa’s realist spyi.',
        },
        3: {
          trapName: 'Semantic Nihilism',
          whyTempting: 'Denying real referents for general words sounds destructive.',
          refutation: 'Dharmakīrtian nominalists preserve full conventional reliability of inference (anumāna).',
        },
      },
    },
    {
      id: 'ts-q028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Khyab ches vs. Khyab chungs',
      sourceAnchor: 'Tsongkhapa, Lam rim chen mo (Vipaśyanā Section)',
      stem: 'A student concludes from Nāgārjuna’s chariot analysis: "Because the chariot cannot be found among its parts or apart from them, the chariot does not exist at all, and riding in one is purely hallucinatory." How does Tsongkhapa diagnose this mistake?',
      options: [
        'Over-negation (khyab ches), which mistakes unfindability under ultimate analysis for total conventional non-existence',
        'Under-negation (khyab chungs), which spares subtle intrinsic chariot-atoms',
        'Jonang Shentong, which affirms an eternal unconditioned chariot inside the Dharmadhātu',
        'Sakya Paṇḍita’s apoha nominalism, which denies individual wheels exist',
      ],
      correctIndex: 0,
      correctExplanation:
        'Tsongkhapa warns that confusing "unfindable under ultimate analysis" with "non-existent altogether" is the classic nihilistic error of *khyab ches* (over-negation).',
      teachingTakeaway:
        'Not being findable under ultimate analysis means the chariot lacks *intrinsic* existence—not that it fails to carry passengers conventionally.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversed Diagnostic Pair',
          whyTempting: 'Khyab ches and khyab chungs are always paired.',
          refutation: 'Under-negation fails to negate *enough*; denying the conventional chariot altogether negates *too much*.',
        },
        2: {
          trapName: 'Shentong Absurdity',
          whyTempting: 'Shentong affirms permanent ultimate Buddha-nature.',
          refutation: 'Shentong treats chariots and conditioned things as self-empty illusions, never eternal ultimates.',
        },
        3: {
          trapName: 'Nominalist Confusion',
          whyTempting: 'Apoha also critiques wholes/universals.',
          refutation: 'Sakya Paṇḍita never denies conventional particulars or practical riding.',
        },
      },
    },
    {
      id: 'ts-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Conventional Valid Cognition (Tha snyad tshad ma)',
      sourceAnchor: 'Tsongkhapa, Lam rim chen mo; Dbu ma dgongs pa rab gsal',
      stem: 'In Tsongkhapa’s Gelug Prāsaṅgika, what makes an ordinary perceptual or inferential cognition a "conventional valid cognition" (tha snyad tshad ma)?',
      options: [
        'It is non-deceptive regarding unanalyzed worldly objects within dependent convention without claiming those objects possess intrinsic self-existence',
        'It directly verifies that everyday pots and trees possess subtle intrinsic characteristics (svalakṣaṇa) from their own side',
        'It relies exclusively on yogic telepathy rather than sensory perception and inference',
        'It operates only after a practitioner becomes a fully omniscient Buddha',
      ],
      correctIndex: 0,
      correctExplanation:
        'Tsongkhapa defines tha snyad tshad ma as non-deceptive conventional cognition (avisaṃvādaka) operating within unanalyzed worldly consensus—falsified *only* in its appearance of intrinsic existence, yet fully valid in identifying conventional water, fire, and causality.',
      teachingTakeaway:
        'You don’t need intrinsic essences for sight and inference to work reliably.',
      distractorAnalysis: {
        1: {
          trapName: 'Svātantrika Confusion',
          whyTempting: 'Svātantrika links conventional validity to conventional svalakṣaṇa.',
          refutation: 'Tsongkhapa explicitly rejects conventional svalakṣaṇa while preserving tha snyad tshad ma.',
        },
        2: {
          trapName: 'Yogic Restriction',
          whyTempting: 'Yogic direct perception is a pramāṇa category.',
          refutation: 'Tha snyad tshad ma includes ordinary eye-sight seeing water and ordinary inference inferring fire from smoke.',
        },
        3: {
          trapName: 'Fruition-Only Shift',
          whyTempting: 'Omniscience is the ultimate pramāṇa in Buddhism.',
          refutation: 'Ordinary beings rely on tha snyad tshad ma daily to distinguish real water from mirages.',
        },
      },
    },
    {
      id: 'ts-q030',
      number: 30,
      tier: 'Expert',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Śrāvaka Realization of Emptiness',
      sourceAnchor: 'Tsongkhapa, Dbu ma dgongs pa rab gsal; Dka’ gnad brgyad',
      stem: 'Which soteriological claim regarding Śrāvaka and Pratyekabuddha Arhats belongs to Tsongkhapa’s Eight Uncommon Tenets?',
      options: [
        'Even Śrāvakas and Pratyekabuddhas must realize the emptiness of intrinsic existence of all phenomena (dharmanairātmya), not merely personal selflessness, to attain nirvāṇa',
        'Śrāvaka Arhats never realize emptiness at all and remain permanently bound by subtle personal self-grasping',
        'Śrāvakas attain Buddhahood instantly without ever cultivating bodhicitta',
        'Only Pratyekabuddhas realize emptiness, while Bodhisattvas cultivate compassion without emptiness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following Candrakīrti’s Madhyamakāvatāra (and breaking with Svātantrika/Yogācāra accounts that limit Śrāvakas to pudgalanairātmya), Tsongkhapa asserts that grasping the aggregates as intrinsically real sustains personal self-grasping; hence Śrāvakas must realize dharmanairātmya too.',
      teachingTakeaway:
        'For Gelug Prāsaṅgika, the difference between Hīnayāna and Mahāyāna lies in *compassionate bodhicitta and full elimination of cognitive obscurations*—not a different emptiness.',
      distractorAnalysis: {
        1: {
          trapName: 'Standard Svātantrika/Yogācāra Contrast',
          whyTempting: 'Most Indian and Tibetan systems do restrict Śrāvakas to pudgalanairātmya.',
          refutation: 'That is precisely why Tsongkhapa’s thesis is one of his *Uncommon* Tenets.',
        },
        2: {
          trapName: 'Ekayāna Caricature',
          whyTempting: 'Lotus Sūtra teaches all reach Buddhahood eventually.',
          refutation: 'Tsongkhapa holds Arhats must later enter the Mahāyāna and generate bodhicitta to reach Buddhahood.',
        },
        3: {
          trapName: 'Nonsensical Split',
          whyTempting: 'Pratyekabuddhas are sometimes ranked slightly above Śrāvakas in Yogācāra.',
          refutation: 'No Mahāyāna school claims Bodhisattvas lack emptiness realization.',
        },
      },
    },
    {
      id: 'ts-q031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'gorampa-sakya-critique',
      topic: 'Approximate vs. Actual Ultimate',
      sourceAnchor: 'Gorampa, Lta ba’i shan ’byed & Nges don rab gsal',
      stem: 'How does Gorampa accommodate logical negation (med dgag) inside Sakya Madhyamaka without conceding Tsongkhapa’s claim that med dgag is the final ultimate truth?',
      options: [
        'He classifies conceptual med dgag as the "enumerated/approximate ultimate" (rnam grangs pa’i don dam) that clears realism, while reserving "actual ultimate" (rnam grangs ma yin pa’i don dam) for non-conceptual spros bral',
        'He claims med dgag is used only by non-Buddhist Cārvāka materialists and never appears in Buddhist texts',
        'He treats med dgag as higher than non-conceptual wisdom because words are more reliable than meditation',
        'He equates approximate ultimate with ālayavijñāna and actual ultimate with Dolpopa’s permanent Dharmadhātu',
      ],
      correctIndex: 0,
      correctExplanation:
        'Adapting Śāntarakṣita’s Madhyamakālaṃkāra (v. 70), Gorampa assigns conceptual non-affirming negation to the *approximate ultimate*—an indispensable rational medicine—while identifying the *actual ultimate* with inconceivable freedom from all four extremes (spros bral).',
      teachingTakeaway:
        'Approximate ultimate = rational med dgag clearing realism; Actual ultimate = non-dual spros bral beyond all four extremes.',
      distractorAnalysis: {
        1: {
          trapName: 'Rejection Overstatement',
          whyTempting: 'Gorampa attacks Tsongkhapa’s med dgag fiercely.',
          refutation: 'Gorampa explicitly uses med dgag reasoning himself in the preliminary phase against realism.',
        },
        2: {
          trapName: 'Inverted Priority',
          whyTempting: 'Debate manuals prize verbal precision.',
          refutation: 'Gorampa consistently ranks non-conceptual meditative wisdom above conceptual inference.',
        },
        3: {
          trapName: 'Jonang Misattribution',
          whyTempting: 'Uses Tibetan technical parallels.',
          refutation: 'Gorampa fiercely rejected Dolpopa’s permanent Dharmadhātu as eternalism.',
        },
      },
    },
    {
      id: 'ts-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'gorampa-sakya-critique',
      topic: 'Appearance–Emptiness Union (Snang stong)',
      sourceAnchor: 'Gorampa, Nges don rab gsal; Sakya Lam ’bras literature',
      stem: 'Why do Gorampa and the Sakya Lam ’bras tradition emphasize "appearance–emptiness union" (snang stong zung ’jug) against Tsongkhapa’s epistemic separation?',
      options: [
        'To show that vivid phenomenal appearance and emptiness are non-dual and co-terminous rather than two separate spheres verified by conflicting epistemic tracks',
        'To argue that visual appearances exist inherently from their own side while mental thoughts alone are empty',
        'To deny that tantric practitioners need emptiness realization once they master deity visualization',
        'To align Sakya philosophy with Sarvāstivāda direct realism about seventy-five dharmas',
      ],
      correctIndex: 0,
      correctExplanation:
        'For Gorampa, Tsongkhapa’s clean segregation between what conventional valid cognition affirms (appearance) and what ultimate analysis negates (intrinsic existence) risks freezing Two Truths apart; snang stong zung ’jug expresses their indivisible coalescence.',
      teachingTakeaway:
        'Snang stong zung ’jug bridges Sakya Madhyamaka directly with Lam ’bras ("saṃsāra and nirvāṇa inseparable").',
      distractorAnalysis: {
        1: {
          trapName: 'Asymmetric Emptiness Error',
          whyTempting: 'Yogācāra treats mind differently from external matter.',
          refutation: 'Sakya Madhyamaka holds both outer appearances and inner thoughts equally empty and non-dual.',
        },
        2: {
          trapName: 'Tantric Literalism',
          whyTempting: 'Deity yoga emphasizes vivid appearance.',
          refutation: 'Without emptiness realization, deity visualization is merely mundane fixation according to Lam ’bras.',
        },
        3: {
          trapName: 'Abhidharma Confusion',
          whyTempting: 'Sarvāstivāda is also pluralist about appearances.',
          refutation: 'Sarvāstivāda affirms intrinsic svabhāva, the polar opposite of snang stong zung ’jug.',
        },
      },
    },
    {
      id: 'ts-q033',
      number: 33,
      tier: 'Expert',
      subfield: 'gorampa-sakya-critique',
      topic: 'Shākya Chokden’s Sakya Revisionism',
      sourceAnchor: 'Shākya Chokden, Dbu ma’i byung tshul & Gser gyi thur ma',
      stem: 'How did Sakya scholar Shākya Chokden (1428–1507) break sharply with his contemporary Gorampa inside the Sakya tradition?',
      options: [
        'He argued that Maitreya–Asaṅga’s non-dual Alīkākāra Yogācāra constitutes a legitimate second stream of Great Madhyamaka (compatible with non-substantialist gzhan stong) equal in ultimacy to Nāgārjuna’s Niḥsvabhāvavāda',
        'He converted to Gelug and defended Tsongkhapa’s Eight Uncommon Tenets against Taktsang Lotsawa',
        'He rejected all Yogācāra texts—including Asaṅga’s Mahāyānasaṃgraha—as non-Buddhist',
        'He argued that Sakya Paṇḍita’s Tshad ma rigs gter had failed to refute Phya pa’s universals',
      ],
      correctIndex: 0,
      correctExplanation:
        'Breaking with Gorampa’s strict Rangtong-only orthodoxy, Shākya Chokden rehabilitated Alīkākāra ("False-Aspectarian") Yogācāra as an authentic, non-dual Great Madhyamaka alongside Nāgārjuna, articulating a non-substantialist form of Shentong.',
      teachingTakeaway:
        'Gorampa vs. Shākya Chokden proves "Sakya philosophy" contained fierce internal pluralism over Yogācāra and Shentong.',
      distractorAnalysis: {
        1: {
          trapName: 'Gelug Alignment Myth',
          whyTempting: 'Shākya Chokden critiqued Gorampa.',
          refutation: 'Shākya Chokden also critiqued Tsongkhapa rigorously; his divergence from Gorampa moved toward *Shentong*, away from Gelug.',
        },
        2: {
          trapName: 'Anti-Yogācāra Inversion',
          whyTempting: 'Many Madhyamikas critique Yogācāra.',
          refutation: 'Shākya Chokden was Tibet’s greatest defender of Yogācāra’s ultimate legitimacy.',
        },
        3: {
          trapName: 'Sangphu Reversal',
          whyTempting: 'He engaged Phya pa’s logic.',
          refutation: 'Shākya Chokden authored major commentaries upholding Sakya Paṇḍita’s Rigs gter.',
        },
      },
    },
    {
      id: 'ts-q034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Four Perfections of Ultimate Buddha-Nature',
      sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho; Ratnagotravibhāga 1.30–35',
      stem: 'Drawing on the Mahāparinirvāṇa Sūtra and Ratnagotravibhāga, what controversial "Four Transcendent Perfections" does Dolpopa ascribe to the ultimate Dharmakāya?',
      options: [
        'Permanence (rtag pa), bliss (bde ba), supreme self (bdag dam pa), and purity (gtsang ba)—restricted strictly to the unconditioned ultimate, never to conditioned saṃsāra',
        'Impermanence, suffering, non-self, and impurity—applied identically to Buddhahood itself',
        'Material solidity, spatial extension, atomic indivisibility, and inertia',
        'Omniscience, political sovereignty, caste purity, and ritual infallibility',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dolpopa boldly takes the Mahāparinirvāṇa Sūtra literally: while impermanence, suffering, non-self, and impurity govern conditioned phenomena, denying permanence, bliss, purity, and "supreme self" (absence of ego-reification / non-dual mastery) to the unconditioned Dharmakāya is an error.',
      teachingTakeaway:
        'This exact quartet explains both why Dolpopa felt faithful to Third-Turning sūtras and why Rangtongpas accused him of Vedāntic eternalism.',
      distractorAnalysis: {
        1: {
          trapName: 'Four Conditioned Marks',
          whyTempting: 'Those are the standard four characteristics of conditioned saṃsāra.',
          refutation: 'Uttaratantra 1.30–35 explicitly contrasts the four marks of saṃsāra with the four transcendent perfections of Dharmakāya.',
        },
        2: {
          trapName: 'Vaiśeṣika Materialism',
          whyTempting: 'Sounds like classical Indian atomism.',
          refutation: 'Jonang Dharmadhātu is immaterial non-dual wisdom, never physical atoms.',
        },
        3: {
          trapName: 'Vedic Caste Projection',
          whyTempting: 'Critics accused Dolpopa of Hindu leanings.',
          refutation: 'Dolpopa’s four perfections are strictly canonical Mahāyāna soteriological attributes.',
        },
      },
    },
    {
      id: 'ts-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Tāranātha’s Systematization',
      sourceAnchor: 'Tāranātha, Gzhan stong snying po (Essence of Other-Emptiness)',
      stem: 'How did Jetsun Tāranātha (1575–1634) refine and defend Jonang Shentong against charges that it abandoned Nāgārjunian Madhyamaka?',
      options: [
        'He argued that Nāgārjuna himself taught rang stong in his analytical treatises (Yukti) and gzhan stong in his devotional hymns (such as Dharmadhātustava), framing Shentong as "Great Madhyamaka"',
        'He renounced Dolpopa’s Mountain Doctrine and converted Jonang monasteries voluntarily to Gelug Prāsaṅgika',
        'He claimed Nāgārjuna was a provisional Śrāvaka author superseded entirely by Tibetan terma masters',
        'He argued that relative appearances are just as permanent and unconditioned as the Dharmadhātu',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Gzhan stong snying po, Tāranātha brilliantly integrated Nāgārjuna into the Shentong lineage by distinguishing Nāgārjuna’s reasoning corpus (Yuktikāya = rang stong) from his praise corpus (Stavakāya = gzhan stong), naming Shentong "Great Madhyamaka."',
      teachingTakeaway:
        'Tāranātha’s two-corpus reading of Nāgārjuna became the classic Kagyu/Rimé bridge.',
      distractorAnalysis: {
        1: {
          trapName: 'Forced Conversion Reversal',
          whyTempting: 'Jonang monasteries *were* converted to Gelug in the 17th century.',
          refutation: 'That conversion was imposed forcibly by the Fifth Dalai Lama’s regime *after* Tāranātha died—never voluntarily by Tāranātha.',
        },
        2: {
          trapName: 'Anti-Nāgārjuna Inversion',
          whyTempting: 'Shentong critiques Rangtongpas.',
          refutation: 'Tāranātha revered Nāgārjuna as a master of *both* Rangtong reasoning and Shentong gnosis.',
        },
        3: {
          trapName: 'Relative Permanence Error',
          whyTempting: 'Misses the core Shentong boundary.',
          refutation: 'Every Jonangpa insists relative phenomena are impermanent, deceptive, and self-empty.',
        },
      },
    },
    {
      id: 'ts-q036',
      number: 36,
      tier: 'Expert',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Two Kun gzhi in Shentong',
      sourceAnchor: 'Dolpopa, Ri chos nges don rgya mtsho',
      stem: 'Why is it essential in Dolpopa’s Jonang psychology to distinguish *kun gzhi rnam shes* from *kun gzhi ye shes*?',
      options: [
        'Because kun gzhi rnam shes is the impure, conditioned Yogācāra storehouse consciousness (self-empty and needing purification), whereas kun gzhi ye shes is unconditioned, permanent primordial gnosis (other-empty)',
        'Because kun gzhi rnam shes belongs to animals while kun gzhi ye shes belongs exclusively to gods of the form realm',
        'Because kun gzhi rnam shes is eternal and unproduced while kun gzhi ye shes arises momentarily from eye-contact',
        'Because Dolpopa considers both terms to be synonyms for Tsongkhapa’s conditioned karmic disintegratedness (zhig pa)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dolpopa cleanly separates Yogācāra’s conditioned karmic storehouse consciousness (*kun gzhi rnam shes*, which is *paratantra* and *rang stong*) from the unconditioned wisdom-ground (*kun gzhi ye shes*, which is *pariniṣpanna* and *gzhan stong*).',
      teachingTakeaway:
        'Splitting impure *rnam shes* (consciousness) from pure *ye shes* (wisdom) prevents conflating Shentong with Yogācāra idealism.',
      distractorAnalysis: {
        1: {
          trapName: 'Cosmological Realm Mismatch',
          whyTempting: 'Beings have different mental states across realms.',
          refutation: 'Both concepts apply across all sentient beings’ continua (karmic mind vs. underlying Buddha-nature).',
        },
        2: {
          trapName: 'Direct Inversion',
          whyTempting: 'Swaps the Tibetan suffixes *rnam shes* and *ye shes*.',
          refutation: '*Rnam shes* (vijñāna) is conditioned and ephemeral; *ye shes* (jñāna) is unconditioned wisdom.',
        },
        3: {
          trapName: 'Gelug Terminology Mix-Up',
          whyTempting: 'Both address deep mental continuity.',
          refutation: 'Tsongkhapa’s *zhig pa* belongs to a totally different anti-ālaya Gelug framework.',
        },
      },
    },
    {
      id: 'ts-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: '3rd Karmapa’s Psychology',
      sourceAnchor: '3rd Karmapa Rangjung Dorje, Rnam shes ye shes ’byed pa & Zab mo nang don',
      stem: 'What central transformation does the 3rd Karmapa Rangjung Dorje (1284–1339) map in his treatise Distinguishing Consciousness from Wisdom (Rnam shes ye shes ’byed pa)?',
      options: [
        'How the eight ordinary deluded consciousnesses (including ālayavijñāna) invert upon recognizing innate Buddha-nature to manifest as the Five Wisdoms of Buddhahood',
        'How all eight consciousnesses are permanently annihilated at awakening, leaving zero awareness behind',
        'How only the five sense consciousnesses survive enlightenment while wisdom ceases',
        'How karmic disintegratedness (zhig pa) replaces consciousness without subtle winds or channels',
      ],
      correctIndex: 0,
      correctExplanation:
        'Synthesizing Yogācāra, Uttaratantra, and Anuttarayoga subtle-body physiology (Zab mo nang don), Rangjung Dorje maps the exact alchemy by which ālayavijñāna, afflicted mind, conceptual mind, and sense consciousnesses reveal themselves as the Five Wisdoms.',
      teachingTakeaway:
        'Consciousness (rnam shes) is not murdered at enlightenment—it is recognized as Wisdom (ye shes).',
      distractorAnalysis: {
        1: {
          trapName: 'Annihilationist Caricature',
          whyTempting: 'Deluded consciousness *does* cease.',
          refutation: 'Kagyu stresses transformation/recognition into luminous Five Wisdoms, never blank annihilation.',
        },
        2: {
          trapName: 'Inverted Formula',
          whyTempting: 'Mentions sense consciousnesses and wisdom.',
          refutation: 'Enlightenment transforms sense consciousnesses into All-Accomplishing Wisdom; wisdom never ceases.',
        },
        3: {
          trapName: 'Gelug Tenet Import',
          whyTempting: 'Zhig pa is a Tibetan account of karmic continuity.',
          refutation: 'Rangjung Dorje wrote *Zab mo nang don* specifically around subtle winds, drops, and channels, decades before Tsongkhapa.',
        },
      },
    },
    {
      id: 'ts-q038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: 'Padma Karpo’s Ordinary Awareness',
      sourceAnchor: 'Drukpa Padma Karpo, Phyag rgya chen po’i man ngag gi bshad sbyar',
      stem: 'How does Drukpa Padma Karpo (1527–1592) defend Maitrīpa’s "non-mentation" (amanasikāra) and "ordinary awareness" (tha mal gyi shes pa) against charges of Heshang Moheyan-style quietism?',
      options: [
        'He explains that amanasikāra means awareness free of dualistic conceptual fabrication (a- as emptiness joined with clear mindfulness), not dull mental stupor or suppression of thought',
        'He agrees that Mahāmudrā is identical to Moheyan’s method and declares Kamalaśīla mistaken',
        'He defines ordinary awareness as distracted emotional reactivity prior to taking Buddhist refuge',
        'He argues that only Gelug inferential reasoning counts as ordinary awareness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Padma Karpo argues that "ordinary" (tha mal) means unfabricated and natural—not deluded habit—and reads Maitrīpa’s *a-manasikāra* etymologically as luminous emptiness (*a-kāra*) coupled with alert mindfulness rather than blank unconsciousness.',
      teachingTakeaway:
        'Amanasikāra in Kagyu Mahāmudrā = "free of conceptual superimposition," never "absent-minded blankness."',
      distractorAnalysis: {
        1: {
          trapName: 'Pro-Moheyan Myth',
          whyTempting: 'Polemical opponents did equate the two.',
          refutation: 'Padma Karpo explicitly rejects Moheyan’s blanking and differentiates Indian Mahāmudrā from it.',
        },
        2: {
          trapName: 'Literal English Trap',
          whyTempting: '"Ordinary mind" sounds like everyday neurotic chatter.',
          refutation: 'In Kagyu idiom, "ordinary" means uncontrived by yogic effort—not confused ego-clinging.',
        },
        3: {
          trapName: 'School Inversion',
          whyTempting: 'Inferential reasoning is foundational in Gelug.',
          refutation: 'Padma Karpo was a Drukpa Kagyu master defending direct non-conceptual Mahāmudrā.',
        },
      },
    },
    {
      id: 'ts-q039',
      number: 39,
      tier: 'Basic',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: '19th-Century Rimé Ecumenism',
      sourceAnchor: 'Jamgön Kongtrul Lodrö Tayé, Shes bya kun khyab & Ris med chos ’byung',
      stem: 'Which principle best defines the 19th-century Rimé ("non-sectarian") movement spearheaded by Jamgön Kongtrul, Jamyang Khyentse Wangpo, and Ju Mipham?',
      options: [
        'Preserving endangered Kagyu, Nyingma, Sakya, Jonang, and Gelug transmissions in their authentic distinct voices without sectarian erasure or forced uniformity',
        'Fusing all Tibetan lineages into a single homogenized monastic liturgy that abolished distinct philosophical debates',
        'Banning Gelug texts from Eastern Tibet in retaliation for the 17th-century closure of Jonang monasteries',
        'Rejecting all Indian treatises in favor of newly composed 19th-century secular philosophy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rimé was an encyclopedic preservation renaissance in Kham that respected each lineage’s internal philosophical integrity (even continuing vigorous debate across traditions) while rescuing rare texts and empowerments from sectarian neglect.',
      teachingTakeaway:
        'Rimé = impartial preservation + lineage integrity, NOT syncretic mush.',
      distractorAnalysis: {
        1: {
          trapName: 'Syncretic Soup Myth',
          whyTempting: '"Non-sectarian" often sounds like blending everything together.',
          refutation: 'Rimé masters explicitly warned against mixing distinct tantric liturgies and maintained sharp philosophical distinctions.',
        },
        2: {
          trapName: 'Retaliatory Sectarianism',
          whyTempting: 'Jonang suppression did motivate Kham preservation.',
          refutation: 'Rimé masters warmly collected and praised Tsongkhapa’s Gelug teachings alongside Jonang, Sakya, Kagyu, and Nyingma.',
        },
        3: {
          trapName: 'Modernist Projection',
          whyTempting: '19th-century timing overlaps with Western modernity.',
          refutation: 'Rimé was fiercely traditional and reverent toward classical Indian and Tibetan canons.',
        },
      },
    },
    {
      id: 'ts-q040',
      number: 40,
      tier: 'Basic',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Nyingma Nine Vehicles',
      sourceAnchor: 'Longchenpa, Theg mchog mdzod; Rongzompa, Theg pa chen po’i tshul la ’jug pa',
      stem: 'In the Nyingma classification of the Nine Vehicles (theg pa dgu), what are the three Inner Tantras culminating in Dzogchen?',
      options: [
        'Mahāyoga, Anuyoga, and Atiyoga (Dzogchen)',
        'Kriyā, Ubhaya (Caryā), and Yoga Tantra',
        'Śrāvaka, Pratyekabuddha, and Bodhisattva Vehicles',
        'Abhidharma, Pramāṇa, and Madhyamaka',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Nyingma ninefold taxonomy progresses through 3 Sūtra vehicles (Śrāvaka, Pratyekabuddha, Bodhisattva), 3 Outer Tantras (Kriyā, Ubhaya, Yoga), and 3 Inner Tantras (Mahāyoga, Anuyoga, and Atiyoga/Dzogchen).',
      teachingTakeaway:
        'Know the 3 + 3 + 3 architecture of Nyingma’s Nine Vehicles cold.',
      distractorAnalysis: {
        1: {
          trapName: 'Outer Tantra Confusion',
          whyTempting: 'Those are indeed three authentic tantra classes in Nyingma.',
          refutation: 'Kriyā, Ubhaya, and Yoga constitute the three *Outer* Tantras (vehicles 4–6), not the Inner Tantras (7–9).',
        },
        2: {
          trapName: 'Causal Sūtra Confusion',
          whyTempting: 'Those are vehicles 1–3 of the same ninefold list.',
          refutation: 'They are the three foundational Sūtra vehicles, not the Inner Tantras.',
        },
        3: {
          trapName: 'Scholastic Curriculum Swap',
          whyTempting: 'Those are core monastic philosophical disciplines.',
          refutation: 'They are exoteric śāstra topics, not the three Inner Tantric vehicles.',
        },
      },
    },
    {
      id: 'ts-q041',
      number: 41,
      tier: 'Advanced',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Triune Ground (Gzhi) & Saṃsāra Origin',
      sourceAnchor: 'Longchenpa, Chos dbyings mdzod & Tshig don mdzod Ch. 1',
      stem: 'How does Longchenpa explain the bifurcation of saṃsāra and nirvāṇa from one identical Ground (gzhi) without turning the Ground into a creator god or falling into dualism?',
      options: [
        'When the Ground’s spontaneous luminous display is recognized as self-radiance (rang snang), nirvāṇa manifests; when non-recognition (ma rig pa) reifies that display into dualistic subject and object, saṃsāra appears',
        'The Ground splits physically into two eternal substances—light particles for Buddhas and dark matter for sentient beings',
        'An external creator deity injects ignorance into half of all sentient minds at the beginning of each cosmic eon',
        'Nirvāṇa comes from the Ground, whereas saṃsāra originates from an independent uncreated evil principle',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Tshig don mdzod Ch. 1–2, Longchenpa teaches "one Ground, two paths": both Buddhahood (Samantabhadra’s recognition) and saṃsāra (unrecognized dualistic reification) unfold from the Ground’s compassionate dynamism without altering its primordial purity.',
      teachingTakeaway:
        'One Ground, two outcomes: *recognition* vs. *non-recognition* (ma rig pa), like waking up inside a dream vs. believing the dream monster is solid.',
      distractorAnalysis: {
        1: {
          trapName: 'Manichaean/Sāṃkhya Dualism',
          whyTempting: 'Light vs. darkness imagery appears in Dzogchen.',
          refutation: 'Dzogchen insists light-radiance and emptiness are non-dual, never two physical substances.',
        },
        2: {
          trapName: 'Theistic Cosmogony Error',
          whyTempting: 'Talk of "Ground of Being" sounds vaguely theistic.',
          refutation: 'Buddhism and Longchenpa thoroughly refute a personal creator deity.',
        },
        3: {
          trapName: 'Two-Roots Heresy',
          whyTempting: 'Explains evil separately from pure Ground.',
          refutation: 'Longchenpa insists saṃsāra has zero independent root outside non-recognition of the single Ground.',
        },
      },
    },
    {
      id: 'ts-q042',
      number: 42,
      tier: 'Expert',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Mipham on Conventional Rang rig',
      sourceAnchor: 'Ju Mipham, Nges shes sgron me; Ketaka (on BCA Ch. 9)',
      stem: 'Why did Ju Mipham vigorously defend conventional reflexive awareness (svasaṃvedana / rang rig) against Tsongkhapa’s Eight Uncommon Tenets?',
      options: [
        'He argued that Candrakīrti refuted only *ultimately* established svasaṃvedana, whereas conventionally mind’s non-insentient self-luminous knowing is an undeniable experiential fact essential to tantra and Dzogchen',
        'He argued that svasaṃvedana is an eternal, unconditioned Hindu ātman exempt from Madhyamaka emptiness',
        'He held that ordinary rocks and mountains also possess conceptual svasaṃvedana',
        'He believed Candrakīrti had never written Madhyamakāvatāra 6.72–76 and blamed Tibetan translators for forging it',
      ],
      correctIndex: 0,
      correctExplanation:
        'Mipham distinguishes *ultimate* self-establishment (which Candrakīrti rightly refutes) from *conventional* reflexive clarity: mind knows itself simply by being luminous consciousness rather than insentient matter, with no need for a second observer.',
      teachingTakeaway:
        'Notice the precision: Mipham defends *conventional* rang rig as non-insentient clarity, never an ultimate intrinsic entity.',
      distractorAnalysis: {
        1: {
          trapName: 'Substantialist Misreading',
          whyTempting: 'Gelug critics accused non-Gelugpas of reifying rang rig.',
          refutation: 'Mipham explicitly states rang rig cannot withstand ultimate analysis and is empty of intrinsic nature.',
        },
        2: {
          trapName: 'Panpsychism Invention',
          whyTempting: 'Everything is luminous in some poetic readings.',
          refutation: 'Mipham uses rang rig precisely to distinguish *sentient cognition* from insentient stones.',
        },
        3: {
          trapName: 'Textual Fabrication Claim',
          whyTempting: 'Textual authenticity debates happened in Tibet.',
          refutation: 'Mipham accepted Madhyamakāvatāra 6.72–76 fully and offered an alternative *hermeneutical reading* of its scope.',
        },
      },
    },
    {
      id: 'ts-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'nga-dar-phyi-dar',
      topic: 'Nga-dar vs. Phyi-dar Terminology',
      sourceAnchor: 'Blue Annals; Bu ston Chos ’byung',
      stem: 'What do the Tibetan historical labels "Old Translation" (rnying ma) and "New Translation" (gsar ma) directly track?',
      options: [
        'Tantric and canonical translations made during the Early Dissemination (snga dar) vs. those newly translated from Sanskrit beginning with Rinchen Zangpo in the Later Dissemination (phyi dar)',
        'Translations written in classical Sanskrit vs. translations written in Mongolian script',
        'Monastic codes written before the Buddha’s parinirvāṇa vs. those written in Sri Lanka',
        'Works authored exclusively by Dolpopa vs. works authored exclusively by Tsongkhapa',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nyingma ("Ancient/Old") preserves translations and lineages tracing to the imperial Nga-dar period (Śāntarakṣita, Padmasambhava, Vimalamitra), whereas Sarma ("New"—Kadampa, Sakya, Kagyu, Gelug) relies on texts freshly translated from Sanskrit starting with Rinchen Zangpo during the Phyi-dar.',
      teachingTakeaway:
        'Nyingma = Old Translation (Nga-dar); Sarma = New Translation (Phyi-dar).',
      distractorAnalysis: {
        1: {
          trapName: 'Script/Language Confusion',
          whyTempting: 'Mongols later became major Tibetan patrons.',
          refutation: 'Both Nyingma and Sarma texts are preserved in Tibetan language and script.',
        },
        2: {
          trapName: 'Theravāda Displacement',
          whyTempting: 'Sri Lanka is central to Pāli canonization.',
          refutation: 'The Old/New Translation divide is strictly an intra-Tibetan historical boundary.',
        },
        3: {
          trapName: 'Late-Scholastic Narrowing',
          whyTempting: 'Dolpopa and Tsongkhapa were pivotal thinkers.',
          refutation: 'The Nyingma/Sarma split predates both men by three to four centuries.',
        },
      },
    },
    {
      id: 'ts-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'tsongkhapa-gelug-prasangika',
      topic: 'Emptiness & Dependent Origination',
      sourceAnchor: 'Tsongkhapa, Rten ’brel bstod pa (In Praise of Dependent Origination)',
      stem: 'Why does Tsongkhapa declare in Praise of Dependent Origination (Rten ’brel bstod pa) that emptiness and dependent origination have the "same import" (don gcig)?',
      options: [
        'Because lacking intrinsic independence entails depending on causes and imputation, and depending on causes and imputation entails lacking intrinsic independence',
        'Because dependent origination is an illusion that vanishes completely once emptiness is understood',
        'Because both terms denote an eternal unconditioned Buddha-nature hovering behind changing causes',
        'Because neither emptiness nor dependent origination can ever be known by human reasoning',
      ],
      correctIndex: 0,
      correctExplanation:
        'Tsongkhapa’s culminating realization (1398 CE) is that dependent origination (*rten ’byung*) and emptiness of intrinsic nature (*rang bzhin gyis stong pa*) are mutually implicative—two sides of one relational coin.',
      teachingTakeaway:
        'If something were intrinsically real, it could never depend; because it depends, it cannot be intrinsically real.',
      distractorAnalysis: {
        1: {
          trapName: 'Two-Truth Destruction',
          whyTempting: 'Illusion language is common in Mahāyāna.',
          refutation: 'Tsongkhapa insists dependent origination *never* vanishes—only false reification vanishes.',
        },
        2: {
          trapName: 'Shentong Transplant',
          whyTempting: 'Shentong equates ultimate reality with unconditioned Buddha-nature.',
          refutation: 'Tsongkhapa explicitly rejects an unconditioned positive substrate as the meaning of dependent origination.',
        },
        3: {
          trapName: 'Irrationalist Misreading',
          whyTempting: 'Ultimate truth is profound.',
          refutation: 'Tsongkhapa considers dependent origination the supreme *reason* ("king of reasons") enabling rational certainty.',
        },
      },
    },
    {
      id: 'ts-q045',
      number: 45,
      tier: 'Advanced',
      subfield: 'sakya-pandita-realism',
      topic: 'Three Vows Integration Mechanics',
      sourceAnchor: 'Sakya Paṇḍita, Sdom gsum rab dbye Ch. 3',
      stem: 'When a fully ordained monk receives Bodhisattva and Vajrayāna vows in Sakya Paṇḍita’s Three Vows system, how do the three sets of vows coexist in one mindstream?',
      options: [
        'They co-inhere harmoniously by elevating the lower vows’ motivation and vital essence (gnas gyur) without abolishing Vinaya moral restraint',
        'The higher tantric vow automatically destroys and cancels all prior Vinaya and Bodhisattva obligations',
        'They occupy three separate compartments in the physical heart and never interact ethically',
        'The practitioner drops Prātimokṣa every evening during tantric practice and re-takes it each morning',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sakya Paṇḍita rejects both "annihilation of lower vows" and "purely external separation": the lower vows remain active in physical/verbal discipline while transformed in motive and pure view by the Bodhisattva and Vidyādhara vows.',
      teachingTakeaway:
        'Like water poured into milk—Wait: better, like iron refined into gold by alchemy: the discipline remains, enriched by bodhicitta and pure tantric view.',
      distractorAnalysis: {
        1: {
          trapName: 'Antinomian Cancellation',
          whyTempting: 'Some radical tantrikas claimed higher vows erase lower rules.',
          refutation: 'Sakya Paṇḍita devotes Sdom gsum rab dbye specifically to refuting this cancellation error.',
        },
        2: {
          trapName: 'Crude Spatial Materialism',
          whyTempting: 'Vows are sometimes taught sequentially.',
          refutation: 'Vows are mental commitments of a single continuum, not separate physical pockets.',
        },
        3: {
          trapName: 'Oscillation Invention',
          whyTempting: 'Temporary vows exist (like one-day upavāsa).',
          refutation: 'No Tibetan Three-Vow theory teaches daily discarding and re-taking of lifelong Prātimokṣa.',
        },
      },
    },
    {
      id: 'ts-q046',
      number: 46,
      tier: 'Expert',
      subfield: 'gorampa-sakya-critique',
      topic: 'Gorampa vs. Tsongkhapa on Emptiness of Emptiness',
      sourceAnchor: 'Gorampa, Lta ba’i shan ’byed; Tsongkhapa, Legs bshad snying po',
      stem: 'What subtle philosophical danger does Gorampa allege even after Tsongkhapa clarifies that emptiness itself is empty of true establishment?',
      options: [
        'So long as ultimate truth is defined strictly as a conceptually determinable non-affirming negation (med dgag), the mind still clings to a binary negation-pole inside the tetralemma rather than releasing all four extremes',
        'Tsongkhapa actually refused to call emptiness "empty" and declared emptiness to be an unconditioned creator',
        'Calling emptiness "empty" proves that conventional pots possess intrinsic characteristics from their own side',
        'Gelugpas forbid meditators from meditating on emptiness until after attaining Buddhahood',
      ],
      correctIndex: 0,
      correctExplanation:
        'Gorampa grants that Gelugpas call emptiness empty verbally, yet presses the phenomenological/logical point: identifying the ultimate *in definition* with *med dgag* traps cognition inside the negation half of affirmation/negation rather than total spros bral.',
      teachingTakeaway:
        'This is the exact razor’s edge between Gelug (conceptual ascertainment of med dgag) and Sakya (collapse of all four conceptual extremes).',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Strawman of Gelug',
          whyTempting: 'Tsongkhapa treats emptiness as the ultimate truth.',
          refutation: 'Tsongkhapa explicitly teaches śūnyatāśūnyatā (emptiness of emptiness) in every major Madhyamaka work.',
        },
        2: {
          trapName: 'Non-Sequitur',
          whyTempting: 'Mixes emptiness of emptiness with conventional pots.',
          refutation: 'Emptiness being empty entails *no* intrinsic characteristics anywhere, even in pots.',
        },
        3: {
          trapName: 'Practice Misrepresentation',
          whyTempting: 'Gelug emphasizes rigorous study prior to realization.',
          refutation: 'Tsongkhapa makes emptiness meditation the central daily practice of Lam rim.',
        },
      },
    },
    {
      id: 'ts-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'dolpopa-jonang-shentong',
      topic: 'Jonang Institutional Fate',
      sourceAnchor: 'Tibetan Historical Chronicles (17th c.); Tāranātha & Fifth Dalai Lama',
      stem: 'What happened to the central Tibetan Jonang monasteries (such as Takten Phuntsok Ling) in the mid-17th century under the Fifth Dalai Lama’s Ganden Phodrang government?',
      options: [
        'They were forcibly converted to the Gelug order and Jonang woodblocks were sealed, though the Jonang Shentong lineage survived in remote eastern regions like Amdo/Dzamtang',
        'They were appointed the sole state orthodoxy of Lhasa and all Gelug colleges were converted to Shentong',
        'Dolpopa personally burned his own texts to reconcile with Sakya Paṇḍita',
        'They merged into the Theravāda monastery network of Sri Lanka',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following political conflict (Jonang’s alliance with the Tsangpa kings) and doctrinal hostility to Shentong, the Fifth Dalai Lama’s administration converted Jonang’s central Tibetan seats into Gelug monasteries and banned Jonang printing blocks, yet Jonang survived robustly in Amdo/Ngawa (Dzamtang).',
      teachingTakeaway:
        'Understanding this 17th-century suppression explains both why Shentong disappeared from central Tibetan curricula and why Rimé masters worked to rescue its texts.',
      distractorAnalysis: {
        1: {
          trapName: 'Reversed Hegemony',
          whyTempting: 'Jonang was influential in the 14th–16th centuries.',
          refutation: 'It was *Gelug* (not Jonang) that became dominant in 17th-century Lhasa.',
        },
        2: {
          trapName: 'Chronology & Action Error',
          whyTempting: 'Sakya and Jonang clashed doctrinally.',
          refutation: 'Sakya Paṇḍita died forty years before Dolpopa was born, and Dolpopa never burned his texts.',
        },
        3: {
          trapName: 'Geographic Absurdity',
          whyTempting: 'Tāranātha wrote a history of Indian Buddhism.',
          refutation: 'Jonang remained strictly a Tibetan Vajrayāna/Kālacakra lineage.',
        },
      },
    },
    {
      id: 'ts-q048',
      number: 48,
      tier: 'Advanced',
      subfield: 'kagyu-mahamudra-synthesis',
      topic: 'Sūtra vs. Tantra Mahāmudrā',
      sourceAnchor: 'Gampopa, Lhan cig skyes sbyor; Sakya Paṇḍita, Sdom gsum rab dbye',
      stem: 'What precisely constituted the doctrinal innovation of Gampopa’s "Sūtra-Mahāmudrā" (phyag chen mdo lugs) that later provoked Sakya Paṇḍita’s scrutiny?',
      options: [
        'Offering direct pointing-out recognition of co-emergent mind-nature grounded in Sūtra Buddha-nature and Prajñāpāramitā without requiring prior Anuttarayoga tantric empowerments and subtle-body yoga',
        'Replacing Tibetan with Pāli Vinaya chanting inside Kagyu retreat huts',
        'Requiring disciples to complete ten years of Phya pa’s bsdus grwa before receiving refuge vows',
        'Asserting that physical postures in Tögal produce permanent material bodies',
      ],
      correctIndex: 0,
      correctExplanation:
        'Prior to Gampopa, Indian Mahāmudrā was transmitted strictly inside Vajrayāna empowerment lineages; Gampopa integrated it with Sūtra Buddha-nature teachings so prepared disciples could recognize mind-nature directly—an innovation Sakya Paṇḍita challenged as blurring Sūtra and Tantra.',
      teachingTakeaway:
        'Sūtra-Mahāmudrā = direct recognition of mind-nature accessible via Sūtra + Kadampa foundation without prior Anuttarayoga abhiṣeka.',
      distractorAnalysis: {
        1: {
          trapName: 'Theravāda Misplacement',
          whyTempting: 'Sūtra sounds earlier.',
          refutation: 'Gampopa’s Sūtra-Mahāmudrā draws on *Mahāyāna* Sūtras (Prajñāpāramitā, Tathāgatagarbha), never Pāli.',
        },
        2: {
          trapName: 'Gelug/Sangphu Curriculum Swap',
          whyTempting: 'Bsdus grwa is major in Tibetan monasticism.',
          refutation: 'Gampopa emphasized direct contemplative recognition after Kadampa lam rim, not 10 years of Sangphu debate.',
        },
        3: {
          trapName: 'Nyingma Tögal Confusion',
          whyTempting: 'Tögal also yields high fruition.',
          refutation: 'Tögal belongs to Nyingma Dzogchen (and Rainbow Body is light, not a "permanent material body").',
        },
      },
    },
    {
      id: 'ts-q049',
      number: 49,
      tier: 'Intermediate',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Trekchö vs. Tögal in Menngagde',
      sourceAnchor: 'Longchenpa, Tshig don mdzod & Bla ma yang tig',
      stem: 'Within Nyingma Dzogchen’s Pith-Instruction Class (Menngagde), how do Breakthrough (Trekchö) and Direct Crossing (Tögal) relate to primordial purity (ka dag) and spontaneous presence (lhun grub)?',
      options: [
        'Trekchö realizes primordial purity (ka dag) by letting conceptual solidity self-liberate in open rigpa, while Tögal unfolds spontaneous presence (lhun grub) through visionary luminosity culminating in the Rainbow Body',
        'Trekchö is an introductory Gelug debate manual, while Tögal is a Kadampa lojong slogan set',
        'Trekchö relies on intense physical exertion to hold breath, while Tögal suppresses all visual perception in dark rooms forever',
        'Trekchö belongs to the Śrāvaka vehicle, while Tögal belongs to Kriyā Tantra',
      ],
      correctIndex: 0,
      correctExplanation:
        'Longchenpa maps Menngagde praxis directly onto the Ground’s two pillars: Trekchö ("cutting through") rests directly in primordial purity (*ka dag*), while Tögal ("direct crossing") engages the sky/sunlight/lamp visionary display of spontaneous presence (*lhun grub*).',
      teachingTakeaway:
        'Trekchö = *ka dag* (openness/self-liberation); Tögal = *lhun grub* (visionary light-manifestation).',
      distractorAnalysis: {
        1: {
          trapName: 'School Mix-Up',
          whyTempting: 'All are major Tibetan practices.',
          refutation: 'Both Trekchö and Tögal are exclusively Nyingma Menngagde Atiyoga practices.',
        },
        2: {
          trapName: 'Haṭha/Dark-Retreat Distortion',
          whyTempting: 'Some yogas use breath-retention (tsa lung) and dark retreats (mun mtshams).',
          refutation: 'Trekchö uses *no* forced breath-holding (that’s Anuyoga/Six Dharmas), and classic Tögal gazes directly at light sources rather than suppressing vision.',
        },
        3: {
          trapName: 'Vehicle Demotion',
          whyTempting: 'Nyingma has nine vehicles.',
          refutation: 'Both Trekchö and Tögal stand at the pinnacle of the ninth vehicle, Atiyoga.',
        },
      },
    },
    {
      id: 'ts-q050',
      number: 50,
      tier: 'Expert',
      subfield: 'nyingma-dzogchen-mipham',
      topic: 'Mipham’s Evaluation of Shentong',
      sourceAnchor: 'Ju Mipham, Nges shes sgron me; Gzhan stong khas len seng ge’i nga ro',
      stem: 'Which nuanced position best captures Ju Mipham’s evaluation of Shentong ("Other-Emptiness") in relation to Nyingma Rangtong Madhyamaka?',
      options: [
        'He affirms ultimate emptiness as primordially self-empty (ka dag / Rangtong) so Buddha-nature never becomes a substantialist entity, while validating Shentong language purely as a contemplative expression of indivisible emptiness-clarity',
        'He adopts Dolpopa’s Mountain Doctrine uncritically, declaring Second-Turning Prajñāpāramitā sūtras provisional and inferior',
        'He condemns all Third-Turning Buddha-nature sūtras as non-Buddhist interpolations',
        'He identifies Shentong exclusively with Phya pa’s realist universals (spyi)',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *Beacon of Certainty* and *Lion’s Roar Affirming Other-Emptiness*, Mipham guards strict Prāsaṅgika/ka dag ontological emptiness (refusing any truly established permanent substrate), yet sympathetically interprets Shentong as pointing to the inseparable luminous qualities inherent in non-dual wisdom.',
      teachingTakeaway:
        'Mipham’s formula: ontologically *Rangtong* (even Buddha-nature is empty of inherent substance); soteriologically honoring *Shentong*’s luminous Buddha-qualities.',
      distractorAnalysis: {
        1: {
          trapName: 'Dolpopa Conflation',
          whyTempting: 'Mipham authored a short Lion’s Roar text defending a qualified Shentong.',
          refutation: 'Mipham explicitly rejects demoting Prajñāpāramitā and explicitly insists ultimate Buddha-nature is *ka dag* (self-empty of intrinsic existence).',
        },
        2: {
          trapName: 'Hardline Anti-Tathāgatagarbha Error',
          whyTempting: 'Some scholars dismiss Third-Turning literalism.',
          refutation: 'Mipham revered Uttaratantra and wrote major commentaries defending Third-Turning Buddha-nature as definitive in harmony with the Second.',
        },
        3: {
          trapName: 'Pramāṇa Category Error',
          whyTempting: 'Both involve positive ontological talk.',
          refutation: 'Phya pa’s *spyi* is an epistemological universal in logic, unrelated to Shentong’s Dharmadhātu.',
        },
      },
    },
  ],
};

export default tibetanScholasticismSuite;
