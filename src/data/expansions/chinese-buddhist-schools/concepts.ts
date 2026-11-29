import type { CoreConcept, LexiconEntry, SubfieldOverview } from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Sengyou (僧祐, 445–518), Chu Sanzang Jiji 出三藏記集 (Compilation of Notes on the Translation of the Tripiṭaka; T2145) & Hongming ji 弘明集 (T2102)',
  'Dao’an (道安, 312–385), Mohe Bore Boluomijing Chaoxu (Preface to the Large Prajñāpāramitā; in T2145)',
  'Huisi (慧思, 515–577), Fahua Jing Anlexing Yi 法華經安樂行義 (Meaning of the Lotus Sūtra’s Course of Ease and Bliss; T1926)',
  'Zhanran (湛然, 711–782), Jin’gang Pi 金剛錍 (The Diamond Scalpel; T1932) & Shi Bu’er Men 十不二門 (Ten Gates of Non-Duality)',
  'Siming Zhili (四明知禮, 960–1028), Shi Bu’er Men Zhiyao Chao 十不二門指要鈔 (T1928)',
  'Chegwan (諦觀, d. 971), Tiantai Sijiaoyi 天台四教儀 (Outline of the Tiantai Fourfold Teachings; T1931)',
  'Zhiyan (智儼, 602–668), Huayan Jing Nei Zhangmen Deng Za Kongmu Zhang (T1870) & Souxuan ji (T1732)',
  'Chengguan (澄觀, 738–839), Huayan Jing Shu (T1735) & Huayan Fajie Xuanjing (T1883)',
  'Guifeng Zongmi (圭峰宗密, 780–841), Yuanrenlun 原人論 (Inquiry into the Origin of Humanity; T1886)',
  'Daochuo (道綽, 562–645), Anleji 安樂集 (Collection on the Land of Peace and Bliss; T1958)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'translation-geyi-hermeneutics',
    name: 'Translation & Geyi Hermeneutics',
    summary:
      'Examines how Buddhist texts entered China from the Eastern Han through the Tang—tracing early *geyi* ("matching concepts") pedagogy, Dao’an’s translation theory (*wu shiben* / *san buyi*), Kumārajīva’s literary *jiuyi* academy, Paramārtha’s *Shelun* syntheses, and Xuanzang’s philological *xinyi* standards.',
    coreTension:
      'How can alien Sanskritic ontology (*anātman*, *śūnyatā*, *dharmatā*) be rendered intelligible in Classical Chinese without smuggling in *Xuanxue* Neo-Daoist *benwu* or *Dao* substantialism?',
    whyOftenOverlooked:
      'Survey courses treat translation as a mechanical linguistic preamble rather than a fierce philosophical arena where lexical choices (*wu* vs. *kong*, *dao* vs. *puti*, *xin* vs. *shi*) shaped centuries of doctrinal divergence.',
  },
  {
    id: 'sanlun-three-treatise',
    name: 'Sanlun (Three-Treatise) School',
    summary:
      'Studies Chinese Madhyamaka from Kumārajīva’s *Three Treatises* (*Zhonglun*, *Bailun*, *Shiermen lun*) through Sengzhao’s *Zhaolun* essays (*Wubuqian*, *Buzhenkong*, *Borewuzhi*, *Niepan wuming*) to Jizang’s *Sanchong Erdi* (Double Truth on Three Levels), *poyé xianzhèng*, and *wusuode* (non-acquisition).',
    coreTension:
      'How does rigorous Mādhyamika negation avoid collapsing either into Neo-Daoist nihilistic *wu* or into a newly reified positive doctrine of "Emptiness" or "Buddha-nature"?',
    whyOftenOverlooked:
      'Sanlun is frequently treated as a mere stepping-stone to Tiantai and Chan, obscuring Jizang’s unmatched dialectical precision on *yuedi* (pedagogical Two Truths) and *neither-true-nor-conventional* Buddha-nature.',
  },
  {
    id: 'tiantai-philosophy-zhiyi',
    name: 'Tiantai Philosophy of Zhiyi',
    summary:
      'Covers the complete *Tiantai* synthesis founded by Huisi and Zhiyi (*Mohe Zhiguan*, *Fahua Xuanyi*, *Fahua Wenju*) and deepened by Zhanran (*Jin’gang Pi*) and Siming Zhili—spanning *Five Periods and Eight Teachings* (*panjiao*), simultaneous *Threefold Truth* (*yuanrong sandi*), *yinian sanqian*, *xingju/xing’e*, and *Shanjia* vs. *Shanwai* debates.',
    coreTension:
      'How can every concrete, even deluded, thought-moment (*wangxin*) simultaneously embody Emptiness, Provisionality, and the Middle without slipping into either *Dilun* mental idealism or *Huayan* pure-mind *xingqi* monism?',
    whyOftenOverlooked:
      'Students often flatten Tiantai into generic *Lotus Sūtra* devotion or confuse *yinian sanqian* with subjective idealism, missing Zhiyi’s rehabilitation of *jia* (provisionality) and Zhili’s radical *xing’e* realism.',
  },
  {
    id: 'huayan-totalistic-cosmology',
    name: 'Huayan Totalistic Cosmology',
    summary:
      'Explores the *Avataṃsaka*-centered system developed by Dushun (*Fajie Guanmen*), Zhiyan, Fazang (*Treatise on the Golden Lion*, *Wujiao zhang*), Chengguan, and Zongmi—analyzing *Wujiao Shizong* *panjiao*, the *Fourfold Dharmadhātu*, *lishi wu’ai* and *shishi wu’ai*, *Six Characteristics*, and *Ten Mysterious Gates*.',
    coreTension:
      'How can every particular phenomenon (*shi*) completely contain and interpenetrate every other phenomenon (*shishi wu’ai*) while preserving distinct identities (*bu huai xiang*) and avoiding Vedāntic substance monism?',
    whyOftenOverlooked:
      'Indra’s Net is often quoted as a poetic New Age cliché divorced from Fazang’s rigorous *xiangji/xiangru* proofs, *Six Characteristics*, and the logical necessity of *lishi wu’ai* as the bridge.',
  },
  {
    id: 'pure-land-jingtu',
    name: 'Pure Land (Jingtu) Soteriology',
    summary:
      'Traces the philosophical evolution of Pure Land from Lushan Huiyuan’s *pratyutpanna* visualization society to Tanluan’s *zili/tali* and "birth of non-birth," Daochuo’s *mofa* diagnosis and *Sacred Path vs. Pure Land* divide, and Shandao’s elevation of vocal *chengming nianfo*, the *Three Minds*, and *Two Rivers and a White Path*.',
    coreTension:
      'How can reliance on Amitābha’s *Other-Power* (*tali*) and universal oral recitation for *fanfu* ("ordinary deluded beings") remain authentically grounded in Mahāyāna *śūnyatā* and non-dual *dharmakāya*?',
    whyOftenOverlooked:
      'Modern stereotypes dismiss Pure Land as unphilosophical folk faith, ignoring Tanluan’s Mādhyamika *Wangshenglun zhu* and Shandao’s razor-sharp hermeneutics of *benyi* (underlying sūtra intent).',
  },
  {
    id: 'buddhist-confucian-daoist-debates',
    name: 'Buddhist–Confucian–Daoist Debates',
    summary:
      'Investigates the ideological, political, and metaphysical confrontations between Buddhism and China’s native traditions—from *Mouzi Lihuolun*, Huiyuan’s *Shamen bujing wangzhe lun*, Fan Zhen’s *Shenmie lun*, and Daoist *Huahu* polemics to Han Yu’s *Yuan Dao*, the 845 CE Huichang Persecution, Qisong’s *Fujiao Bian*, and Cheng–Zhu Neo-Confucianism.',
    coreTension:
      'Can world-renouncing monasticism (*chujia*), karmic rebirth, and emptiness (*śūnyatā*) harmonize with Confucian filial piety (*xiao*), imperial ritual hierarchy, and naturalistic *qi* cosmology?',
    whyOftenOverlooked:
      'Studies of Buddhist philosophy often treat Chinese schools in an intra-Buddhist bubble, overlooking how Confucian critiques of unfiliality and Han Yu’s polemics forced Buddhists to invent new ethical and political arguments.',
  },
  {
    id: 'weishi-and-xingqi-debates',
    name: 'Weishi (Faxiang) & Sinified Xingqi Debates',
    summary:
      'Analyzes Xuanzang and Kuiji’s Dharmapāla-orthodox *Cheng Weishi Lun* (*Eight Consciousnesses*, *bīja*, *Five Gotras*) alongside its fierce clash with *Tathāgatagarbha* and *Awakening of Faith* (*Dasheng Qixinlun*) *xingqi* models—including *yixin ermen*, *benjue/shijue*, *zhenru suiyuan*, Fabao’s *One Vehicle* critique, and Zongmi’s *Yuanrenlun*.',
    coreTension:
      'Is *tathatā* (Suchness) strictly unconditioned and passive while conditioned *ālayavijñāna* seeds drive *saṃsāra* (*Weishi*), or does *True Mind* itself "accord with conditions" (*zhenru suiyuan*) as *xingqi*?',
    whyOftenOverlooked:
      'Conflating Xuanzang’s *Weishi* with Paramārtha’s *Shelun* or the *Awakening of Faith* obscures the fiercest intra-Mahāyāna schism in Tang China and explains why *Faxiang* waned while *Huayan/Chan* thrived.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Benwu',
    transliteration: '本無 (Běnwú)',
    tradition: 'Xuanxue / Early Chinese Buddhism',
    meaning: '"Original Nonbeing"—Wang Bi’s Neo-Daoist concept of the unmanifest ontological root of things, mistakenly equated with *śūnyatā* in 4th-century *Benwu* schools.',
    source: 'Wang Bi, Laozi Zhu; Sengzhao, Buzhenkong lun (T1858)',
    contrastTerm: 'Buzhenkong (non-substantial emptiness)',
    teachingCue: 'Use *benwu* to show how an ontological root differs from Mādhyamika *niḥsvabhāva*.',
  },
  {
    term: 'Liujia Qizong',
    transliteration: '六家七宗 (Liùjiā Qīzōng)',
    tradition: '4th-Century Prajñāpāramitā Exegesis',
    meaning: 'The "Six Houses and Seven Schools" of early Chinese *prajñā* interpretation (Benwu, Benwuyi, Jise, Xinwu, Shihan, Huanhua, Yuanhui) systematized by Tanji and critiqued by Sengzhao and Jizang.',
    source: 'Jizang, Zhongguanlun Shu (T1824); Sengzhao, Buzhenkong lun',
    contrastTerm: 'Kumārajīva–Sengzhao orthodox Madhyamaka',
    teachingCue: 'Marks the pre-Kumārajīva era of creative *Xuanxue*–Buddhist hybridity.',
  },
  {
    term: 'Wu Shiben / San Buyi',
    transliteration: '五失本 / 三不易 (Wǔ Shīběn / Sān Bùyì)',
    tradition: 'Translation Theory (Dao’an)',
    meaning: 'Dao’an’s "Five Losses of the Original" (stylistic alterations when converting Sanskrit into literary Chinese) and "Three Difficulties" (temporal, linguistic, and editorial distance from the Buddha’s era).',
    source: 'Dao’an, Mohe Bore Boluomijing Chaoxu (T2145)',
    contrastTerm: 'Naive *geyi* paraphrase',
    teachingCue: 'China’s earliest systematic reflection on translation fidelity vs. readability.',
  },
  {
    term: 'Wusuode',
    transliteration: '無所得 (Wúsuǒdé)',
    tradition: 'Sanlun (Jizang)',
    meaning: '"Non-acquisition" / "ungraspability" (*anupalambha*)—the soteriological goal of Sanlun dialectic in which not even "Emptiness" or "the Middle" is clung to as an object of attainment.',
    source: 'Jizang, Erdi yi (T1854) & Sanlun Xuanyi (T1852)',
    contrastTerm: 'Yousuode (acquisitive clinging to views)',
    teachingCue: 'Key diagnostic for testing whether a student has reified *śūnyatā* into a dogma.',
  },
  {
    term: 'Poyé Xianzhèng',
    transliteration: '破邪顯正 (Pòxié Xiǎnzhèng)',
    tradition: 'Sanlun (Jizang)',
    meaning: '"Refuting the false reveals the true"—Sanlun principle that dismantling erroneous views *is itself* the manifestation of truth, without establishing any rival dogma.',
    source: 'Jizang, Sanlun Xuanyi (T1852.45.1a)',
    contrastTerm: 'Two-step *po* then *li* (refute then posit)',
    teachingCue: 'Compare with Bhāviveka vs. Candrakīrti on *svatantra* vs. *prasaṅga* negation.',
  },
  {
    term: 'Wushi Bajiao',
    transliteration: '五時八教 (Wǔshí Bājiào)',
    tradition: 'Tiantai',
    meaning: 'Five Periods (Avataṃsaka, Āgama, Vaipulya, Prajñāpāramitā, Lotus–Nirvāṇa) and Eight Teachings (4 Methods *huayi*: Sudden, Gradual, Secret, Indeterminate; 4 Doctrines *huafa*: Tripiṭaka, Shared, Separate, Perfect).',
    source: 'Zhiyi, Fahua Xuanyi (T1716); Chegwan, Tiantai Sijiaoyi (T1931)',
    contrastTerm: 'Huayan *Wujiao Shizong* (Five Teachings)',
    teachingCue: 'Remember: Five Periods are chronological-pedagogical; Eight Teachings cross-index *manner* (*huayi*) and *content* (*huafa*).',
  },
  {
    term: 'Shiru',
    transliteration: '十如是 (Shírúshì)',
    tradition: 'Tiantai / Lotus Sūtra',
    meaning: 'The Ten Suchnesses from Kumārajīva’s *Lotus Sūtra* Ch. 2 (appearance, nature, substance, power, activity, cause, condition, effect, retribution, and ultimate equality from start to end), read by Zhiyi in three ways (*san zhuan dubai*).',
    source: 'Miaofa Lianhua Jing (T262); Zhiyi, Fahua Xuanyi (T1716)',
    contrastTerm: 'Static essentialist taxonomy of attributes',
    teachingCue: 'Zhiyi’s "Three Readings" of *shiru* encode Empty, Provisional, and Middle right inside the *Lotus* text.',
  },
  {
    term: 'Xing’e',
    transliteration: '性惡 (Xìng’è)',
    tradition: 'Tiantai (Zhiyi / Siming Zhili)',
    meaning: '"Inherent evil" (or inherent potentiality of all afflicted states) as structurally embedded within ultimate Buddha-nature (*xingju*), distinct from *xiu’e* (actualized karmic evil).',
    source: 'Zhiyi (attr.), Guanyin Xuanyi (T1726); Siming Zhili, Zhiyao Chao (T1928)',
    contrastTerm: 'Xiu’e (cultivated/manifest evil); Huayan pure *zhenxin*',
    teachingCue: 'Essential for understanding the Song *Shanjia–Shanwai* debate.',
  },
  {
    term: 'Wuqing Youxing',
    transliteration: '無情有性 (Wúqíng Yǒuxìng)',
    tradition: 'Tiantai (Zhanran)',
    meaning: '"Insentient things possess Buddha-nature"—Zhanran’s thesis in *Jin’gang Pi* that grass, trees, tiles, and stones partake of non-dual *dharmatā* (*foxing*) because Suchness has no boundary.',
    source: 'Zhanran, Jin’gang Pi 金剛錍 (T1932)',
    contrastTerm: 'Weishi restriction of Buddha-nature to certain *sentient* *gotras*',
    teachingCue: 'Distinguish possessing *foxing* (non-dual Suchness) from having sentient *consciousness* (*youqing*).',
  },
  {
    term: 'Li / Shi',
    transliteration: '理 / 事 (Lǐ / Shì)',
    tradition: 'Huayan / Chinese Buddhism',
    meaning: 'Principle / emptiness / noumenon (*li*) paired with phenomenon / concrete event / particular (*shi*), mutually unobstructed in *lishi wu’ai*.',
    source: 'Dushun, Fajie Guanmen; Fazang, Jinshizi zhang (T1880)',
    contrastTerm: 'Neo-Confucian *Li–Qi* (Principle and Vital-Energy)',
    teachingCue: 'Remind students that in Huayan, *li* is *śūnyatā*—not a Platonic Form or Neo-Confucian moral norm.',
  },
  {
    term: 'Shixuanmen',
    transliteration: '十玄門 (Shíxuánmén)',
    tradition: 'Huayan',
    meaning: 'The Ten Mysterious Gates (first formulated by Zhiyan, refined by Fazang) articulating ten facets of *shishi wu’ai*—including Indra’s Net, simultaneous correspondence, pure-and-mixed mutual containment, and ten-times non-separation.',
    source: 'Zhiyan, Yicheng Shixuanmen (T1868); Fazang, Wujiao zhang (T1866)',
    contrastTerm: 'Linear sequential causation (*yeguo xianhou*)',
    teachingCue: 'Pair with *Liuxiang* (Six Characteristics): *Liuxiang* covers mereology (part–whole); *Shixuanmen* covers totalistic cosmic interpenetration.',
  },
  {
    term: 'Liuxiang',
    transliteration: '六相 (Liùxiàng)',
    tradition: 'Huayan',
    meaning: 'The Six Characteristics of every conditioned phenomenon—Universality (*zong*), Particularity (*bie*), Identity (*tong*), Difference (*yi*), Integration (*cheng*), and Disintegration (*huai*)—illustrating *yuanrong* part–whole interdependence.',
    source: 'Fazang, Wujiao zhang (T1866) & Jinshizi zhang Sec. 8',
    contrastTerm: 'Atomistic reductionism or partless monism',
    teachingCue: 'Use Fazang’s rafter-and-house analogy every time.',
  },
  {
    term: 'Xiangji / Xiangru',
    transliteration: '相即 / 相入 (Xiāngjí / Xiāngrù)',
    tradition: 'Huayan',
    meaning: 'Mutual Identity (*xiangji*, on the axis of *ti* / existence-emptiness: "one *is* all") and Mutual Inclusion (*xiangru*, on the axis of *yong* / causal potency: "one *contains/enters* all").',
    source: 'Fazang, Wujiao zhang Ch. 10 (T1866)',
    contrastTerm: 'External mechanical causation',
    teachingCue: 'Together they constitute the twin engines of *shishi wu’ai*.',
  },
  {
    term: 'Mofa',
    transliteration: '末法 (Mòfǎ)',
    tradition: 'Pure Land / Tiantai / Sanjie',
    meaning: 'The Final Degenerate Age of the Dharma (following *zhengfa* True Dharma and *xiangfa* Semblance Dharma), calculated as beginning in mid-6th century China and driving Pure Land *tali* urgency.',
    source: 'Daochuo, Anleji (T1958); Nanyue Huisi, Lishi Yuanwen (T1933)',
    contrastTerm: 'Zhengfa (True Dharma age of easy monastic realization)',
    teachingCue: '*Mofa* historical pessimism catalyzed Pure Land soteriological inclusivism.',
  },
  {
    term: 'Chengming Nianfo',
    transliteration: '稱名念佛 (Chēngmíng Niànfó)',
    tradition: 'Pure Land (Shandao)',
    meaning: 'Vocal recitation of Amitābha’s name ("Namo Amituofo"), elevated by Shandao from an elementary expedient to the *zhengdingye* (Act of Assured Rebirth) matching the 18th Vow.',
    source: 'Shandao, Guan Wuliangshoufo jing shu (T1753)',
    contrastTerm: 'Guanxiang nianfo (elite visualization samādhi)',
    teachingCue: 'Contrast Huiyuan’s *guanxiang* with Shandao’s *chengming*.',
  },
  {
    term: 'Sanxin',
    transliteration: '三心 (Sānxīn)',
    tradition: 'Pure Land (Contemplation Sūtra / Shandao)',
    meaning: 'The Three Minds required for Pure Land rebirth: Sincere Mind (*zhichengxin*), Deep Mind (*shenxin*), and Dedication-and-Vow Mind (*huixiang fayuan xin*).',
    source: 'Shandao, Guan Wuliangshoufo jing shu fasc. 4 (T1753)',
    contrastTerm: 'Self-powered calculation (*zili* merit-hoarding)',
    teachingCue: 'Shandao’s *shenxin* explicitly joins deep awareness of karmic helplessness with total trust in Amitābha’s Vow.',
  },
  {
    term: 'Shenbumie',
    transliteration: '神不滅 (Shénbùmiè)',
    tradition: 'Early Chinese Buddhist Apologetics',
    meaning: '"The spirit does not perish"—Huiyuan’s and Zheng Xianzhi’s apologetic thesis defending karmic rebirth across lifetimes against Confucian materialism, refuted by Fan Zhen’s *Shenmie lun*.',
    source: 'Huiyuan, Shamen bujing wangzhe lun Sec. 5 (T2102); Fan Zhen, Shenmie lun',
    contrastTerm: 'Anātman / *vijñāna* continuum without an enduring *shen*',
    teachingCue: 'Highlight how *shenbumie* was a Sinified apologetic compromise rather than strict Mādhyamika *anātman*.',
  },
  {
    term: 'Yixin Ermen',
    transliteration: '一心二門 (Yīxīn Èrmén)',
    tradition: 'Dasheng Qixinlun / Huayan',
    meaning: '"One Mind, Two Aspects"—Mind as Suchness (*xin zhenru men*, unconditioned *tathatā*) and Mind as Arising-and-Ceasing (*xin shengmie men*, *tathāgatagarbha* interacting with *ālayavijñāna* ignorance).',
    source: 'Dasheng Qixinlun 大乘起信論 (T1666.32.576a)',
    contrastTerm: 'Xuanzang’s strict separation of *tathatā* from *ālayavijñāna*',
    teachingCue: 'The structural heart of the *Awakening of Faith* and Huayan *xingqi*.',
  },
  {
    term: 'Benjue / Shijue',
    transliteration: '本覺 / 始覺 (Běnjué / Shǐjué)',
    tradition: 'Dasheng Qixinlun / Huayan / Chan',
    meaning: 'Original/Inherent Enlightenment (*benjue*) and Incipient/Actualized Enlightenment (*shijue*, overcoming *bujue* non-enlightenment until *shijue* realizes its identity with *benjue*).',
    source: 'Dasheng Qixinlun (T1666.32.576b)',
    contrastTerm: 'Weishi *gotra*-seeded gradual purification (*xunxi*)',
    teachingCue: 'Note how *benjue* later evolved into Japanese Tendai *Hongaku* thought.',
  },
  {
    term: 'Wu Zhongxing',
    transliteration: '五種姓 (Wǔ Zhǒngxìng)',
    tradition: 'Weishi / Faxiang',
    meaning: 'The Five Fixed Spiritual Lineages (*gotras*) taught by Xuanzang and Kuiji: Śrāvaka, Pratyekabuddha, Bodhisattva, Indeterminate, and *Agotra* (lacking untainted seeds for nirvāṇa or Buddhahood).',
    source: 'Kuiji, Cheng Weishi Lun Shuji (T1830)',
    contrastTerm: 'Ekayāna universal Buddha-nature (*yiqie zhongsheng jieyou foxing*)',
    teachingCue: 'The primary reason *Faxiang/Weishi* collided with mainstream Tang Sinitic schools.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: Translation & Geyi Hermeneutics (5 concepts)
  {
    id: 'liujia-qizong-schools',
    name: 'Six Houses and Seven Schools (Liujia Qizong)',
    tier: 'Intermediate',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'The seven early Chinese *Prajñāpāramitā* exegetical tendencies active in the 4th century CE—led by Dao’an (*Benwu*), Chenhui (*Benwuyi*), Zhi Dun (*Jise*), Zhi Mindu (*Xinwu*), Yu Fakai (*Shihan*), Daoyi (*Huanhua*), and Yu Daosui (*Yuanhui*)—each trying to decode *śūnyatā* via *Xuanxue* categories.',
    intuitiveAnalogy:
      'Seven translators trying to describe an ocean using only desert vocabulary: one calls it "liquid mirage," another "deepest sand-bottom," another "absence of thirst."',
    mechanism:
      'Because incomplete *Prajñāpāramitā* translations lacked systematic Mādhyamika treatises (*MMK*, *Śataśāstra*), Chinese scholar-monks mapped *kong* onto *Xuanxue* polarity (*ben/mo*, *you/wu*, *xin/jing*). Each school captured one partial facet while reifying mind, matter, or nonbeing.',
    nuanceAndEdgeCases:
      'Zhi Dun’s *Jise* ("emptiness right within form/matter") came closest to non-dualism by insisting form has no self-nature, yet Sengzhao still critiqued *Jise* for failing to clarify why form itself does not require an extrinsic emptiness-principle.',
    argueAndTeachPlaybook:
      'Present the *Six Houses* not as foolish mistakes, but as China’s first indigenous philosophical wrestling match with *śūnyatā* prior to 401 CE.',
    linkedConceptIds: ['geyi-and-benwu-hermeneutics', 'sengzhao-buzhenkong'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'nagarjuna-madhyamaka'],
    primarySource: 'Jizang, Zhongguanlun Shu 中觀論疏 (T1824); Sengzhao, Buzhenkong lun (T1858)',
    recallAnchor: '6 Houses / 7 Schools = pre-Kumārajīva *Xuanxue*-filtered *Prajñā* readings.',
  },
  {
    id: 'daoan-translation-theory',
    name: 'Dao’an’s Five Losses and Three Difficulties',
    tier: 'Intermediate',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'Dao’an’s (312–385) pioneering methodology in translation theory (*wu shiben*, *san buyi*), identifying five ways overly literary Chinese polishing distorts Sanskrit originals and three historical obstacles separating ancient Indian speakers from contemporary Chinese readers.',
    intuitiveAnalogy:
      'A strict architectural blueprint critic warning builders not to replace load-bearing Sanskrit beams with ornate Chinese latticework simply because it looks prettier.',
    mechanism:
      'Dao’an cataloged five *losses* (*wu shiben*): inverting Sanskrit word order, abandoning plain directness (*zhi*) for ornate elegance (*wen*), cutting repetitive refrains, deleting verse-prose summaries, and omitting recapitulations; alongside three *difficulties* (*san buyi*): bridging ancient customs to present taste, crossing sage-to-fool gaps, and preserving canonical precision after the Buddha’s parinirvāṇa.',
    nuanceAndEdgeCases:
      'Paradoxically, Dao’an himself did not read Sanskrit fluently, yet his editorial discipline (*zhizhi* plainness) laid the institutional foundation for Kumārajīva’s team in Chang’an.',
    argueAndTeachPlaybook:
      'Pair Dao’an’s defense of *zhi* (unadorned fidelity) against Zhi Qian’s *wen* (literary elegance) to teach the perennial *literal vs. idiomatic* translation debate.',
    linkedConceptIds: ['kumarajiva-translation-bureau', 'xuanzang-new-translation'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Dao’an, Mohe Bore Boluomijing Chaoxu (in Chu Sanzang Jiji, T2145.55.52b–c)',
    recallAnchor: 'Dao’an: *wu shiben* (5 stylistic losses) + *san buyi* (3 historical gaps) = plainness (*zhi*) over polish (*wen*).',
  },
  {
    id: 'xuanzang-new-translation',
    name: 'Xuanzang’s New Translation (Xinyi) & Five Untranslatables',
    tier: 'Intermediate',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'The philologically rigorous Tang translation standard established by Xuanzang (602–664) after returning from Nālandā (645 CE), introducing *xinyi* ("New Translations"), multi-role bureau division of labor (*yichang*), and the *Five Untranslatables* (*wu zhong bufan*).',
    intuitiveAnalogy:
      'Upgrading from literary adaptation to a peer-reviewed critical edition with standardized technical lexicons and phonetic preservation rules.',
    mechanism:
      'Xuanzang’s imperial bureau separated the *Chief Translator* (*yizhu*), *Verify-Meaning* (*zhengyi*), *Verify-Sanskrit* (*zhengfan*), *Polish-Style* (*runwen*), and *Proofread* (*jianding*) desks, producing 1,335 fascicles. His *Five Untranslatables* preserved Sanskrit phonetics when a word was esoteric (*dhāraṇī*), polysemous (*bhagavān*), locally absent (*jambu*), hallowed by precedent (*anuttara*), or dignity-enhancing (*prajñā* vs. mere "wisdom").',
    nuanceAndEdgeCases:
      'Despite philological superiority, Xuanzang’s *Heart Sūtra* and *Diamond Sūtra* could not displace Kumārajīva’s *Lotus* and *Vimalakīrti* in Chinese liturgy—showing literary *resonance* (*wen*) often beat technical exactitude in lived religion.',
    argueAndTeachPlaybook:
      'Contrast *jiuyi* (*zhenru* / *yin* / *kong* fluency) with *xinyi* (*zhuanzhi* / *suoyuan* / *buse* precision) using side-by-side Kumārajīva and Xuanzang renderings of the *Diamond* or *Vimalakīrti* sūtras.',
    linkedConceptIds: ['kumarajiva-translation-bureau', 'cheng-weishi-lun-orthodoxy'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Zanning, Song Gaoseng zhuan (T2061); Huili, Da Ci’ensi Sanzang Fashi zhuan (T2053)',
    recallAnchor: 'Xuanzang *xinyi*: 5 Untranslatables + Nālandā Sanskrit rigor vs. Kumārajīva’s *jiuyi* elegance.',
  },
  {
    id: 'kumarajiva-sengzhao-letters',
    name: 'Huiyuan–Kumārajīva Correspondence (Dasheng Dayizhang)',
    tier: 'Advanced',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'The 18-exchange philosophical correspondence between Lushan Huiyuan in the south and Kumārajīva in Chang’an (405–409 CE), preserved as *Dasheng Dayizhang* ("Chapters on the Great Meaning of the Mahāyāna"), exposing early Chinese misunderstandings of *dharmakāya*, *arhat* bodies, and *śūnyatā*.',
    intuitiveAnalogy:
      'A live cross-border seminar transcript where China’s sharpest native scholar tests India’s foremost Mādhyamika master on every edge case where Chinese common sense clashed with Indian *abhidharma* and *prajñā*.',
    mechanism:
      'Huiyuan repeatedly presses Kumārajīva from subtle substantialist assumptions (e.g., asking whether the Buddha’s *dharmakāya* has subtle perceptual faculties or *rūpa*, or whether *dharmatā* is an immutable essence), while Kumārajīvapatiently corrects him via *Dazhidulun* Mādhyamika: *dharmakāya* is non-substantial *dharmatā*, and *arhats* still exhaust conditioned *vipāka* without eternal subtle matter.',
    nuanceAndEdgeCases:
      'Shows that even China’s greatest native monastic leader (Huiyuan) initially struggled to separate *dharmakāya* from *Daoist* subtle-spirit cosmology until corrected by Kumārajīva.',
    argueAndTeachPlaybook:
      'Use *Dasheng Dayizhang* as primary forensic evidence of the exact moment Chinese substantialist intuition met Indian Mādhyamika deconstruction.',
    linkedConceptIds: ['kumarajiva-translation-bureau', 'huiyuan-shamen-bujing'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Huiyuan & Kumārajīva, Dasheng Dayizhang 大乘大義章 (T1856)',
    recallAnchor: '*Dasheng Dayizhang* = Huiyuan quizzes Kumārajīva on *dharmakāya* and *śūnyatā*.',
  },
  {
    id: 'paramartha-sinification-bridge',
    name: 'Paramārtha’s Southern Translation Lineage (Shelun)',
    tier: 'Advanced',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'The 6th-century Indian translator Paramārtha’s (499–569) massive Southern Dynasties corpus—including *Mahāyānasaṃgraha* (*She Dashenglun*), *Triṃśikā* fragments, and *Foxing lun*—that fused Yogācāra *ālayavijñāna* psychology with *Tathāgatagarbha* purity via a ninth *amalavijñāna*.',
    intuitiveAnalogy:
      'A chemical catalyst connecting Indian consciousness-analysis to Chinese Buddha-nature optimism long before Xuanzang tried to separate them again.',
    mechanism:
      'In Paramārtha’s *Shelun* framework, the 8th *ālayavijñāna* is a defiled/mixed karmic storehouse whose transformation leaves behind the 9th *amalavijñāna* (stainless pure awareness = *tathāgatagarbha*), laying the doctrinal soil for the *Awakening of Faith* and Huayan *xingqi*.',
    nuanceAndEdgeCases:
      'Modern scholarship notes Paramārtha sometimes embedded his own oral commentaries (*suizhu*) inside translations, creating doctrinal hybrids that Xuanzang’s *xinyi* aimed to purge.',
    argueAndTeachPlaybook:
      'Explain why *three* distinct Yogācāra currents existed in China: *Dilun* (Bodhiruci/Ratnamati), *Shelun* (Paramārtha), and *Weishi/Faxiang* (Xuanzang).',
    linkedConceptIds: ['dasheng-qixinlun-yixin-ermen', 'cheng-weishi-lun-orthodoxy'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Paramārtha, She Dashenglun Shi 攝大乘論釋 (T1595) & Foxing lun 佛性論 (T1610)',
    recallAnchor: 'Paramārtha (*Shelun*) = 8th mixed *ālaya* + 9th pure *amalavijñāna* = *Tathāgatagarbha* bridge.',
  },

  // Subfield 2: Sanlun (Three-Treatise) School (5 concepts)
  {
    id: 'sengzhao-wubuqian',
    name: 'Sengzhao’s "Non-Migration of Things" (Wubuqian Lun)',
    tier: 'Intermediate',
    subfield: 'sanlun-three-treatise',
    definition:
      'Sengzhao’s opening essay in the *Zhaolun* arguing that past and present phenomena do not physically travel across time (*wubuqian*); stillness (*jing*) and motion (*dong*) are non-dual because each moment’s dharmas abide strictly in their own temporal locus while depending causally on prior moments.',
    intuitiveAnalogy:
      'A stadium wave: no individual spectator runs around the arena, yet a continuous wave visibly sweeps across the stands.',
    mechanism:
      'Sengzhao attacks common-sense temporal persistence: if past things migrated into the present, there would be no past; if present things already resided in the past, effects would pre-exist causes. Therefore, "searching for past things in the past, they never left the past; searching in the present, they never arrived in the present."',
    nuanceAndEdgeCases:
      'Critics (including later Ming/Qing commentators) worried *Wubuqian* sounded like Sarvāstivāda eternalism ("past dharmas still exist"). Sanlun orthodoxy clarifies Sengzhao is denying a *moving substance* (*wuguo/wulai*), not asserting eternal *svabhāva* in past moments.',
    argueAndTeachPlaybook:
      'Link *Wubuqian lun* directly to MMK Ch. 2 (motion has no mover/moved substance) and Dōgen’s *Uji* ("Being-Time").',
    linkedConceptIds: ['sengzhao-buzhenkong', 'jizang-sanchong-erdi'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'chan-and-zen-philosophy'],
    primarySource: 'Sengzhao, Wubuqian lun 物不遷論 (Zhaolun, T1858.45.151a–c)',
    recallAnchor: '*Wubuqian*: Past stays in past, present in present—stillness *is* motion without migrating substance.',
  },
  {
    id: 'sengzhao-borewuzhi',
    name: 'Sengzhao’s "Prajñā Has No Knowing" (Borewuzhi Lun)',
    tier: 'Intermediate',
    subfield: 'sanlun-three-treatise',
    definition:
      'Sengzhao’s epistemological essay in the *Zhaolun* resolving how *prajñā* ("wisdom") simultaneously lacks dualistic conceptual knowing (*wuzhi*) and yet illuminates all dependent phenomena without exception (*wubuzhi*).',
    intuitiveAnalogy:
      'A spotless mirror has no thoughts or preferences of its own (*wuzhi*), yet precisely for that reason reflects every mountain, bird, and storm faithfully (*wubuzhi*).',
    mechanism:
      'Ordinary cognition (*youzhi*) operates by grasping fixed attributes (*quxiang*), which automatically misses *śūnyatā* (which has no fixed marks). *Prajñā* ceases objectifying conceptualization (*wuzhi*), thereby mirroring every phenomenon just as it is (*wubuzhi*): *ti* (non-knowing) and *yong* (universal illumination) are non-dual.',
    nuanceAndEdgeCases:
      'Sengzhao defends this against Mount Lu disciple Liu Yimin’s objection that "non-knowing" makes the sage like insentient wood or stone: stones lack *both* conceptual grasping and luminous responsiveness, whereas *prajñā* is *empty yet radiantly aware*.',
    argueAndTeachPlaybook:
      'Highlight Liu Yimin’s "wood-and-stone" objection—the exact same objection later leveled against Chan *wunian* ("no-thought")!',
    linkedConceptIds: ['sengzhao-buzhenkong', 'kumarajiva-sengzhao-letters'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'chan-and-zen-philosophy'],
    primarySource: 'Sengzhao, Borewuzhi lun 般若無知論 (Zhaolun, T1858.45.153a–154c)',
    recallAnchor: '*Wuzhi er wubuzhi*: *Prajñā* has no grasping-knowledge, hence knows all without distortion.',
  },
  {
    id: 'jizang-yuedi-not-jingdi',
    name: 'Jizang’s Two Truths as Teaching (Yuedi) vs. Realms (Jingdi)',
    tier: 'Advanced',
    subfield: 'sanlun-three-treatise',
    definition:
      'Jizang’s decisive hermeneutical reform in *Erdi yi*, insisting that Conventional (*sudi*) and Ultimate (*zhendi*) are *yuedi* (pedagogical principles/instructions for liberating beings) rather than *jingdi* (two separate ontological realms or objects of cognition).',
    intuitiveAnalogy:
      'Two prescriptions written for a feverish patient—not two separate physical worlds (a "fever-planet" and a "health-planet") sitting side by side.',
    mechanism:
      'Prior Chinese scholastics (*Satyasiddhi* / *Chengshi* masters) treated *sudi* as the domain of conditioned things and *zhendi* as an objective higher realm of emptiness (*jingdi*). Jizang counters that turning *śūnyatā* into a *jing* (object/realm) breeds *yousuode* (acquisitive clinging); the Buddha speaks of "two truths" solely as *yuedi* (provisional medicine) to cure both eternalism and nihilism.',
    nuanceAndEdgeCases:
      'Jizang even extends *yuedi* to *sanchong erdi*: all three levels are merely diagnostic devices; once clinging ceases, the label "Two Truths" itself dissolves.',
    argueAndTeachPlaybook:
      'Ask: "If Ultimate Truth were an object out there (*jing*), wouldn’t knowing it require subject–object dualism?" Jizang’s *yuedi* dissolves that trap.',
    linkedConceptIds: ['jizang-sanchong-erdi', 'jizang-poye-xianzheng'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Jizang, Erdi yi 二諦義 (T1854.45.77c–79a)',
    recallAnchor: 'Jizang: Two Truths = *Yuedi* (pedagogical medicine), NOT *Jingdi* (two ontological realms).',
  },
  {
    id: 'jizang-poye-xianzheng',
    name: 'Jizang’s Poyé Xianzhèng & Wusuode (Non-Acquisition)',
    tier: 'Intermediate',
    subfield: 'sanlun-three-treatise',
    definition:
      'Jizang’s core Sanlun methodological principle that "refuting false views *is itself* revealing truth" (*poyé xianzhèng* 破邪顯正), leaving zero positive metaphysical thesis (*wusuode* 無所得) behind.',
    intuitiveAnalogy:
      'Wiping dust off a windowpane: you do not wipe away the dust first and then install "transparency" afterwards—clearing obstruction *is* clarity.',
    mechanism:
      'In *Sanlun Xuanyi*, Jizang critiques *Chengshi* and Abhidharma masters who practice *poyé* followed by establishing a positive counter-doctrine (*li*). Following Nāgārjuna’s *Vigrahavyāvartanī* ("I have no thesis"), Sanlun deconstructs every *dṛṣṭi* (being, nonbeing, both, neither) so the mind abides in *wusuode* (non-acquisition / *anupalambha*).',
    nuanceAndEdgeCases:
      'Critics (such as Tiantai and Huayan scholastics) charged Sanlun with being purely negative ("cutting down every tree without planting a garden"), prompting Jizang’s nuanced *zhongdao foxing* ("Middle Way Buddha-nature") as non-reified positive expression.',
    argueAndTeachPlaybook:
      'Compare Jizang’s *poyé xianzhèng* with Candrakīrti’s Prāsaṅgika method—both refuse to erect a replacement *svatantra* essence.',
    linkedConceptIds: ['jizang-sanchong-erdi', 'jizang-yuedi-not-jingdi'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Jizang, Sanlun Xuanyi 三論玄義 (T1852.45.1a–4b)',
    recallAnchor: '*Poyé xianzhèng* = refuting falsehood *is* truth; *wusuode* = no thesis left to cling to.',
  },
  {
    id: 'jizang-foxing-middle-way',
    name: 'Jizang’s Middle Way Buddha-Nature (Fei Zhen Fei Su Zhongdao)',
    tier: 'Expert',
    subfield: 'sanlun-three-treatise',
    definition:
      'Jizang’s signature Sanlun account of Buddha-nature (*foxing*) in *Dasheng Xuanlun*, rejecting ten existing Chinese theories (sentient mind, *ālaya*, objective *li*, etc.) to define the "True Cause" (*zhengyin*) of Buddha-nature as the *Neither-True-Nor-Conventional Middle Way* (*fei zhen fei su zhongdao*).',
    intuitiveAnalogy:
      'Asking whether the uncarved potential of music lives inside the wood, the strings, or the air—when music’s true ground is the relational Middle transcending isolated parts.',
    mechanism:
      'Jizang divides Buddha-nature into five aspects (*wuzhong foxing*: True Cause, Understanding Cause, Conditioned Cause, Fruit, and Fruit of Fruit), insisting the primary *zhengyin foxing* cannot be reified as either *conventional* phenomena (*su*) or *ultimate* essence (*zhen*). By equating Buddha-nature with the Middle Way of *wusuode*, Sanlun harmonizes *Nirvāṇa Sūtra* universalism with Mādhyamika *śūnyatā*.',
    nuanceAndEdgeCases:
      'Often overlooked by textbooks that claim Sanlun ignored Buddha-nature; in fact, Jizang dedicated an entire treatise-chapter (*Foxing yi*) to reclaiming Buddha-nature from *Dilun/Shelun* substantialism.',
    argueAndTeachPlaybook:
      'Show how Jizang’s *fei zhen fei su* Buddha-nature prevents *Nirvāṇa Sūtra* *ātman/dhātu* language from sliding back into Hindu *ātman* or Daoist *benwu*.',
    linkedConceptIds: ['jizang-poye-xianzheng', 'xingju-vs-xingqi'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'nagarjuna-madhyamaka'],
    primarySource: 'Jizang, Dasheng Xuanlun 大乘玄論 Ch. 3: Foxing yi (T1853.45.35b–39c)',
    recallAnchor: 'Jizang’s Buddha-nature = *Fei zhen fei su zhongdao* (Middle Way beyond true/conventional reification).',
  },

  // Subfield 3: Tiantai Philosophy of Zhiyi (6 concepts)
  {
    id: 'tiantai-wushi-bajiao',
    name: 'Tiantai’s Five Periods & Eight Teachings (Wushi Bajiao)',
    tier: 'Basic',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'The comprehensive Tiantai *panjiao* taxonomy (systematized by Zhiyi in *Fahua Xuanyi* and codified in Chegwan’s *Tiantai Sijiaoyi*), ordering the Buddha’s teaching career into *Five Periods* (*wushi*) cross-indexed with *Four Methods* (*huayi*) and *Four Doctrines* (*huafa*).',
    intuitiveAnalogy:
      'A five-grade master curriculum paired with four teaching styles (lecture, lab, private tutorial, flexible workshop) and four levels of conceptual complexity.',
    mechanism:
      'The Five Periods move from *Avataṃsaka* (21 days, milk—Sudden + Separate/Perfect, beyond śrāvakas) → *Āgama* (12 years, cream—Tripiṭaka) → *Vaipulya* (8 years, curds—rebuking śrāvaka attachment, introducing all 4 doctrines) → *Prajñāpāramitā* (22 years, butter—Shared/Separate/Perfect) → *Lotus–Nirvāṇa* (8 years, ghee—pure Perfect *Ekayāna*).',
    nuanceAndEdgeCases:
      'Zhiyi carefully distinguishes *chronological* Five Periods from *non-chronological* Eight Teachings: the *Perfect* teaching (*yuanjiao*) already appeared in the 1st (*Avataṃsaka*) period as *sudden* unmixed brilliance, whereas only the *Lotus* ("pure Perfect") integrates *all* previous vehicles (*kaiquan xianshi*).',
    argueAndTeachPlaybook:
      'Emphasize the famous *Lotus* vs. *Avataṃsaka* contrast: *Avataṃsaka* is "milk" (pure yet leaves śrāvakas behind), while *Lotus* is "ghee" (opens and saves everyone).',
    linkedConceptIds: ['tiantai-kaiquan-xianshi', 'huayan-wujiao-shizong'],
    linkedSuiteIds: ['prajnaparamita-mahayana', 'buddhavacana-nikayas'],
    primarySource: 'Zhiyi, Fahua Xuanyi (T1716); Chegwan, Tiantai Sijiaoyi 天台四教儀 (T1931)',
    recallAnchor: '5 Periods (Milk→Ghee) + 4 *Huayi* (Methods) + 4 *Huafa* (Tripiṭaka, Shared, Separate, Perfect).',
  },
  {
    id: 'tiantai-kaiquan-xianshi',
    name: 'Opening the Provisional to Reveal the Real (Kaiquan Xianshi)',
    tier: 'Intermediate',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Zhiyi’s *Lotus Sūtra* hermeneutical principle (*kaiquan xianshi* 開權顯實) explaining that the Three Vehicles (śrāvaka, pratyekabuddha, bodhisattva) are not discarded as lies; rather, their hidden identity with the One Vehicle (*Ekayāna*) is *opened and revealed* (*huisan guiyi*).',
    intuitiveAnalogy:
      'Discovering that three winding local trails you walked all morning are actually scenic switchbacks of the single summit highway (*Ekayāna*).',
    mechanism:
      'In *Fahua Xuanyi*, Zhiyi contrasts *fei quan* (mere rejection of provisional means) with *kai quan* ("opening" the provisional). Because *jia* (provisionality) is identical to *kong* and *zhong* (*sandi*), every provisional teaching, moral act, and worldly profession already contains the Real (*shi*) once perceived through *Lotus* wisdom (*feiquan feishi* / *kaiquan xianshi*).',
    nuanceAndEdgeCases:
      'Tiantai also uses *kaiquan xianshi* along the *Lotus*’s two halves: the *Trace Gate* (*jimen*, Chs. 1–14) opens Three Vehicles into One Vehicle, while the *Origin Gate* (*benmen*, Chs. 15–28) opens the historical Śākyamuni to reveal the primordial Eternal Buddha (*jiuyuan shicheng*).',
    argueAndTeachPlaybook:
      'Connect *kaiquan xianshi* directly to *yuanrong sandi*: ontological co-equality of *jia* (provisional) and *zhong* (real) is what makes "opening the provisional" coherent.',
    linkedConceptIds: ['zhiyi-threefold-truth', 'tiantai-wushi-bajiao'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Zhiyi, Fahua Xuanyi 法華玄義 (T1716.33.681a–696c); Fahua Wenju (T1718)',
    recallAnchor: '*Kaiquan xianshi* = provisional paths are not thrown away—they are *opened* to reveal the Real.',
  },
  {
    id: 'tiantai-yixin-sanguan',
    name: 'Three Contemplations in a Single Mind (Yixin Sanguan)',
    tier: 'Intermediate',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'The meditative correlate of Zhiyi’s *Threefold Truth* (attributed to Huisi and systematized in *Mohe Zhiguan*): contemplating any object simultaneously as Empty (*kongguan*), Provisional (*jiaguan*), and Middle (*zhongguan*) within a single non-sequential flash of awareness.',
    intuitiveAnalogy:
      'Hearing a chord where three notes resonate simultaneously as one rich harmony rather than playing an arpeggio note by note.',
    mechanism:
      'In *cidi sanguan* (gradual contemplation of the Separate Teaching), a meditator first enters emptiness (leaving samsara), then exits emptiness to engage provisional beings (entering compassion), and finally unites both in the Middle. In Tiantai’s *yixin sanguan* (Perfect Teaching), seeing that a phenomenon lacks *svabhāva* *simultaneously* reveals its provisional interdependence and its non-dual Middle.',
    nuanceAndEdgeCases:
      'Zhiyi insists that "single mind" (*yixin*) here does not mean a static cosmic Absolute; it means a *single concrete act of contemplation* (*yinian guanxin*) uniting *śamatha* (*zhi*) and *vipaśyanā* (*guan*).',
    argueAndTeachPlaybook:
      'Always pair *Threefold Truth* (*sandi*, ontological truth) with *Yixin Sanguan* (subjective meditative realization) as mirror images.',
    linkedConceptIds: ['zhiyi-threefold-truth', 'yinian-sanqian'],
    linkedSuiteIds: ['nagarjuna-madhyamaka'],
    primarySource: 'Zhiyi, Mohe Zhiguan 摩訶止觀 fasc. 3a & 5a (T1911)',
    recallAnchor: '*Yixin sanguan* = realizing Kong, Jia, and Zhong simultaneously in one contemplative moment.',
  },
  {
    id: 'tiantai-shisheng-guanfa',
    name: 'Zhiyi’s Ten Modes of Contemplation (Shisheng Guanfa)',
    tier: 'Advanced',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'The ten-stage contemplative architecture in *Mohe Zhiguan* fasc. 5–7 guiding a practitioner from seeing the "Inconceivable Object" (*guan busiyi jing*, i.e., *yinian sanqian*) through awakening bodhicitta, skillful calming, dismantling dharmas, discerning obstacles (*zhishi tongse*), to non-attachment to spiritual attainments (*liding fadi*).',
    intuitiveAnalogy:
      'A ten-gear master transmission: most practitioners break through at Gear 1 (*busiyi jing*); Gears 2–10 handle subtler meditative traps, laziness, illness, and pride.',
    mechanism:
      'Rather than forcing everyone into one rigid technique, Zhiyi designs a diagnostic cascade: (1) contemplate *yinian sanqian* directly; if incapable, (2) arouse great compassion; (3) harmonize *zhiguan*; (4) analyze attachments; (5) discern path-obstructors vs. helpers; (6) cultivate 37 aids to awakening; (7) apply auxiliary remedies (*duizhi zhuzhu*); (8) know one’s stage (*zhi ciwei*) to avoid arrogance (*zengshangman*); (9) endure turmoil (*neng anren*); (10) transcend attachment even to Dharma-bliss (*wufadi*).',
    nuanceAndEdgeCases:
      'Stage 1 (*guan busiyi jing*) already contains the whole path for sharpest capacities; Stages 2–10 function as clinical *upāya* for practitioners encountering emotional, physical, or pride obstacles.',
    argueAndTeachPlaybook:
      'Show how Stage 8 (*zhi ciwei*, knowing one’s exact realization stage) prevents premature "already enlightened" delusion (*zengshangman*).',
    linkedConceptIds: ['yinian-sanqian', 'tiantai-liuji-stages'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'Zhiyi, Mohe Zhiguan 摩訶止觀 fasc. 5a–7b (T1911.46.49a–99c)',
    recallAnchor: '*Shisheng guanfa*: 10-step contemplative clinical ladder starting with *guan busiyi jing* (*yinian sanqian*).',
  },
  {
    id: 'tiantai-liuji-stages',
    name: 'Six Identities of Buddhahood (Liuji Fo)',
    tier: 'Advanced',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Zhiyi’s sixfold soteriological safeguard (*liuji* 六即: Identity in Principle *liji*, Verbal *mingziji*, Practice *guanxingji*, Resemblance *xiangsiji*, Partial Realization *fenzhengji*, and Ultimate *jiujingji*), preventing "innate Buddhahood" from collapsing into antinomian arrogance.',
    intuitiveAnalogy:
      'Holding an unmined gold deed (*liji*) vs. learning about gold (*mingziji*), mining (*guanxingji*), refining (*xiangsiji*), minting coins (*fenzhengji*), and possessing pure bullion (*jiujingji*): all six are gold, yet you cannot spend raw ore as minted currency.',
    mechanism:
      'In Chinese non-dualism, asserting "ordinary beings *are* Buddhas" (*ji*) risks either nihilistic complacency ("no need to practice") or false claims of sagehood. Zhiyi pairs *ji* ("identity") with *liu* ("six ascending stages") so equality of principle (*liji*) never erases rigorous cultivation (*guanxingji* through *jiujingji*).',
    nuanceAndEdgeCases:
      'Directly anticipates later Chan and Japanese *Hongaku* debates over sudden innate awakening vs. disciplined ethical-meditative maturation.',
    argueAndTeachPlaybook:
      'Deploy *Liuji* whenever a student says "If everyone is already Buddha in Tiantai, why meditate or keep precepts?"',
    linkedConceptIds: ['tiantai-shisheng-guanfa', 'yinian-sanqian'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'japanese-modern-kyoto'],
    primarySource: 'Zhiyi, Mohe Zhiguan fasc. 1b (T1911.46.10b); Chegwan, Tiantai Sijiaoyi (T1931)',
    recallAnchor: '*Liuji* = "Six" (gradual rigor) + "Identities" (non-dual Buddha-nature): blocks antinomianism.',
  },
  {
    id: 'zhanran-wuqing-youxing',
    name: 'Zhanran’s Buddha-Nature of Insentient Beings (Wuqing Youxing)',
    tier: 'Advanced',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Eighth-century Tiantai patriarch Zhanran’s (711–782) bold defense in *Jin’gang Pi* (*The Diamond Scalpel*) that insentient phenomena (*wuqing*—grass, trees, tiles, pebbles) possess Buddha-nature (*foxing*) because *dharmatā* / *yinian sanqian* encompasses the physical environment without dualistic exclusions.',
    intuitiveAnalogy:
      'Waves and sea-foam: even an uninhabited sandbar beneath the ocean is saturated by the same indivisible water (*dharmatā*)—there is no dry pocket outside Suchness.',
    mechanism:
      'Responding to Huayan/Chan mind-centric views that restricted Buddha-nature to sentient consciousness (*youqing*), Zhanran argues: if *Buddha-nature* equals *Suchness* (*zhenru* / *dharmatā*), and *Suchness* pervades all *yinian sanqian* domains including the physical world (*guotu shijian*), denying Buddha-nature to insentient things splits *Suchness* into "Buddha-zone" and "non-Buddha-zone"—destroying non-duality.',
    nuanceAndEdgeCases:
      'Zhanran carefully distinguishes *foxing* (Buddha-nature as non-dual *dharmatā*) from *xinzhi* (sentient mind/cognition): pebbles do not practice vows or feel pain, yet their emptiness-nature is non-dual with awakened *dharmakāya*.',
    argueAndTeachPlaybook:
      'Connect Zhanran’s *wuqing youxing* to Dōgen’s *Busshō* ("Buddha-nature") and modern eco-Buddhist philosophy.',
    linkedConceptIds: ['yinian-sanqian', 'xingju-vs-xingqi'],
    linkedSuiteIds: ['japanese-modern-kyoto', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'Zhanran, Jin’gang Pi 金剛錍 (T1932.46.781a–786b)',
    recallAnchor: 'Zhanran (*Jin’gang Pi*): *Wuqing youxing*—if *dharmatā* has no outside, even tiles and grass embody Buddha-nature.',
  },

  // Subfield 4: Huayan Totalistic Cosmology (6 concepts)
  {
    id: 'huayan-wujiao-shizong',
    name: 'Huayan’s Five Teachings and Ten Doctrines (Wujiao Shizong)',
    tier: 'Intermediate',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'Fazang’s (643–712) systematic Huayan *panjiao* in *Huayan Wujiao zhang*, classifying Buddhism into *Five Teachings* (*xiaojiao*, *shijiao*, *zhongjiao*, *dunjiao*, *yuanjiao*) and *Ten Doctrines* (*shizong*), placing *Avataṃsaka* alone at the pinnacle as *Biejiao Yicheng* (Distinct One Vehicle).',
    intuitiveAnalogy:
      'Climbing an ascending mountain road: Hīnayāna base camp → Elementary Mahāyāna (*śūnyatā/ālaya*) → Final Mahāyāna (*Tathāgatagarbha*) → Sudden speechless peak → *Avataṃsaka* panoramic summit encompassing the whole range.',
    mechanism:
      'Fazang’s coup lies in splitting Mahāyāna into *Elementary* (*shijiao*: Madhyamaka negating phenomena + Yogācāra analyzing characteristics, denying universal Buddhahood via *Five Gotras*) and *Final* (*zhongjiao*: *Nirvāṇa* / *Awakening of Faith* affirming *tathāgatagarbha* and *zhenru suiyuan*), crowning both with *Sudden* (*dunjiao*) and *Round* (*yuanjiao*, *Avataṃsaka* *shishi wu’ai*).',
    nuanceAndEdgeCases:
      'Fazang further distinguishes *Tongjiao Yicheng* ("Common One Vehicle," e.g., *Lotus Sūtra* integrating Three Vehicles) from *Biejiao Yicheng* ("Distinct One Vehicle," *Avataṃsaka* teaching Indra’s Net directly without gradual accommodations)—inverting Tiantai’s ranking!',
    argueAndTeachPlaybook:
      'Compare Tiantai’s *Lotus* supremacy ("ghee") vs. Huayan’s *Avataṃsaka* supremacy (*Biejiao Yicheng*) side-by-side.',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'tiantai-wushi-bajiao'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Fazang, Huayan Yicheng Jiao Yi Fenqi Zhang (Wujiao zhang; T1866.45.481b–482b)',
    recallAnchor: 'Fazang *Wujiao*: Small → Elementary (Madhyamaka/Weishi) → Final (*Qixinlun*) → Sudden → Round (*Avataṃsaka*).',
  },
  {
    id: 'dushun-fajie-guanmen',
    name: 'Dushun’s Contemplation of the Dharmadhātu (Fajie Guanmen)',
    tier: 'Intermediate',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'The foundational meditative treatise attributed to First Huayan Patriarch Dushun (557–640), outlining three ascending contemplative insights (*sanguan*): *True Emptiness* (*zhenkong*), *Principle–Phenomena Non-Obstruction* (*lishi wu’ai*), and *All-Pervading Inclusion* (*zhoubian hanrong*).',
    intuitiveAnalogy:
      'Three lenses on reality: Lens 1 dissolves solid blocks into translucent waves; Lens 2 shows wave and ocean are identical; Lens 3 shows every single ripple contains the entire ocean.',
    mechanism:
      'In Contemplation 1 (*Zhenkong*), Dushun guides the meditator through 4 steps (*huise guikong* form=emptiness, *huikong guisè* emptiness=form, *sekong wu’ai* neither obstructs, *minjue wuji* words cease). Contemplation 2 unfolds 10 pairs showing *li* and *shi* interpenetrate without mutual erasure. Contemplation 3 applies 10 gates proving every *shi* pervades and includes the entire cosmos.',
    nuanceAndEdgeCases:
      'Modern textual scholarship notes *Fajie Guanmen* survived inside Fazang’s *Huayan Fajie Xuanjing* / Zongmi’s commentary, raising questions over whether Fazang edited Dushun’s oral notes—yet philosophically it remains the undisputed seedbed of Huayan *Fourfold Dharmadhātu*.',
    argueAndTeachPlaybook:
      'Walk students through Dushun’s 4-step *Zhenkong guan* to prove Huayan *shishi wu’ai* begins with strict *Heart Sūtra* "form is emptiness, emptiness is form."',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'fazang-ten-mysterious-gates'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Dushun (attr.), Huayan Fajie Guanmen 華嚴法界觀門 (in Chengguan T1883 / Zongmi T1884)',
    recallAnchor: 'Dushun *Sanguan*: (1) *Zhenkong* → (2) *Lishi wu’ai* → (3) *Zhoubian hanrong* (= *shishi wu’ai*).',
  },
  {
    id: 'fazang-ten-mysterious-gates',
    name: 'Fazang’s Ten Mysterious Gates (Shixuanmen)',
    tier: 'Advanced',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'Ten analytical perspectives (introduced by Zhiyan as *Old Ten Gates* and refined by Fazang as *New Ten Gates* in *Tanxuan ji*) demonstrating how every dharma in Indra’s Net simultaneously mirrors, contains, and generates every other dharma across space, time, and mind.',
    intuitiveAnalogy:
      'Walking around a faceted diamond: ten different viewing angles reveal distinct optical symmetries (*time*, *scale*, *hidden/manifest*, *one/many*), all shining from one jewel (*shishi wu’ai*).',
    mechanism:
      'Key gates include: (1) *Simultaneous Complete Correspondence* (*tongshi juzu*), (2) *Broad and Narrow Non-Obstruction* (*guangxia zizai*: a mustard seed contains Mount Sumeru), (3) *One and Many Mutually Containing* (*yiduo xiangrong*), (4) *Indra’s Net* (*yintuoluowang*: infinite mutual reflection), (5) *Hidden and Manifest Co-Arising* (*yinmi xianliao*: new crescent implies full moon), and (6) *Ten Times Non-Separate* (*shishi gefa yicheng*: past/present/future interpenetrate in one thought).',
    nuanceAndEdgeCases:
      'In Fazang’s revised *New Ten Gates* (*Tanxuan ji*), he replaces Zhiyan’s "Only-Mind Rotation" (*weixin huizhuan*) gate with "Broad and Narrow Pure-Mixed Non-Obstruction" and "Main and Retinue Perfect Completion" (*zhuban yuanming*), sharpening structural *dharmadhātu* reciprocity before Chengguan later re-emphasized Mind.',
    argueAndTeachPlaybook:
      'Use Gate 5 (*Hidden and Manifest*, e.g., seeing half a coin implies the hidden side) and Gate 2 (*Mustard Seed & Sumeru*) to make *shishi wu’ai* concrete.',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'huayan-liuxiang-mereology'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Fazang, Huayan Jing Tanxuan ji (T1733.35.123a–124c) & Wujiao zhang (T1866)',
    recallAnchor: '*Shixuanmen* = 10 angles on Indra’s Net: mustard seed holds Sumeru, ten times fuse in one instant.',
  },
  {
    id: 'huayan-liuxiang-mereology',
    name: 'Huayan Six Characteristics (Liuxiang) Mereology',
    tier: 'Intermediate',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'Three pairs of dialectical attributes possessed by every conditioned entity—Universality (*zong*) / Particularity (*bie*), Identity (*tong*) / Difference (*yi*), and Integration (*cheng*) / Disintegration (*huai*)—proving Whole and Parts are mutually constitutive rather than hierarchically opposed.',
    intuitiveAnalogy:
      'Fazang’s famous "rafter and house": a rafter *is* the house (*zong/tong*) because removing all rafters leaves zero house, yet each rafter stays distinct from roof-tiles (*bie/yi*) so the building holds its shape (*cheng/huai*).',
    mechanism:
      'Pair 1 (*Zong/Bie*) relates the unified Whole (house) to its diverse parts (rafters/beams). Pair 2 (*Tong/Yi*) shows parts agree in co-forming one whole without collapsing into sameness. Pair 3 (*Cheng/Huai*) shows that parts actively produce the house (*cheng*) precisely while remaining self-contained individual pieces (*huai*, not melting into mush).',
    nuanceAndEdgeCases:
      '"Disintegration" (*huai*) does NOT mean the house collapsing in ruins! In Fazang’s technical usage, *huai* means each part retains its separate boundary/nature rather than dissolving—without *huai* (distinctness of parts), there could be no *cheng* (structured whole).',
    argueAndTeachPlaybook:
      'Always clarify *huai* ("remaining distinct parts"): students almost always misread *cheng/huai* as "building/destroying" instead of "integrating/maintaining particularity."',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'fazang-ten-mysterious-gates'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'Fazang, Huayan Wujiao zhang Ch. 10 (T1866.45.507c–509a) & Jinshizi zhang Sec. 8',
    recallAnchor: '*Liuxiang* (Rafter & House): Whole/*Zong*, Part/*Bie*, Same/*Tong*, Different/*Yi*, Integrated/*Cheng*, Distinct/*Huai*.',
  },
  {
    id: 'huayan-zhuban-and-indras-net',
    name: 'Indra’s Net (Yintuoluowang) & Main–Retinue Reciprocity',
    tier: 'Basic',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'The signature Huayan cosmological model from the *Avataṃsaka Sūtra* and Fazang’s *Ten Mysterious Gates* (*yintuoluowang jingjie men* and *zhuban yuanming men*), depicting reality as an infinite jeweled net where every jewel reflects all other jewels—and every jewel dynamically alternates between being "Host/Main" (*zhu*) and "Guest/Retinue" (*ban*).',
    intuitiveAnalogy:
      'Fazang’s Hall of Mirrors demonstration for Empress Wu Zetian: placing ten mirrors at the eight compass points plus zenith and nadir around a torch-lit Buddha image so every mirror holds infinite nested reflections (*chongchong wujin*).',
    mechanism:
      'Because no phenomenon has an isolated *svabhāva* center, *centrality is strictly relational*: focusing on Phenomenon A makes A the "Host" (*zhu*) supported by the entire cosmos as "Retinue" (*ban*); shifting focus to Phenomenon B instantly makes B the Host and A part of B’s Retinue (*zhuban huxiang*).',
    nuanceAndEdgeCases:
      'Unlike rigid hierarchical cosmologies (where one emperor or God is permanently *zhu* and subjects permanently *ban*), Huayan’s *zhuban* reciprocity makes every single grain of dust a center of the cosmos.',
    argueAndTeachPlaybook:
      'Point out the radical egalitarianism of *zhuban* switching: Indra’s Net has no fixed center because *every node* is simultaneously center and periphery.',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'fazang-ten-mysterious-gates'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy', 'prajnaparamita-mahayana'],
    primarySource: 'Fazang, Huayan Yicheng Shixuanmen / Wujiao zhang (T1866) & Huayan Jing Zhuanji',
    recallAnchor: 'Indra’s Net + *Zhuban*: every jewel mirrors all others infinitely and alternates as cosmic center (*zhu*).',
  },
  {
    id: 'fazang-six-causes-causation',
    name: 'Fazang’s Six-Conditions Dependent Origination (Liuyin Yi)',
    tier: 'Expert',
    subfield: 'huayan-totalistic-cosmology',
    definition:
      'Fazang’s sophisticated Abhidharma-to-Huayan causal proof in *Wujiao zhang* Ch. 10 (*Shiyi liuyin yi*), analyzing causal production along three axes—existence/emptiness, potency/impotency, and waiting-for-conditions/not-waiting—to show why a single seed simultaneously causes and depends on the whole cosmos.',
    intuitiveAnalogy:
      'An acorn cannot sprout without soil, rain, sun, and gravity—yet without the acorn’s own genetic readiness, soil and sun produce no oak; thus both "has potency" and "lacks self-sufficient potency" hold at once.',
    mechanism:
      'Analyzing Vasubandhu’s *hetu-pratyaya* conditions through six aspects (*kong-you*, *li-wuli*, *daiyuan-budaiyuan*), Fazang proves that any cause *A* only possesses causal power (*youli*) insofar as it *relies* on non-self conditions (*daiyuan*); hence *A*’s causal efficacy already contains all supporting conditions (*xiangru*), and *A*’s very identity depends on them (*xiangji*).',
    nuanceAndEdgeCases:
      'Demonstrates that Fazang did not merely assert "everything is connected" poetically—he derived *shishi wu’ai* step-by-step from rigorous Indian *pratītyasamutpāda* causal logic.',
    argueAndTeachPlaybook:
      'Use *Shiyi liuyin yi* to rebut critics who claim Huayan abandoned analytic Buddhist causal theory for vague mysticism.',
    linkedConceptIds: ['fazang-fourfold-dharmadhatu', 'huayan-liuxiang-mereology'],
    linkedSuiteIds: ['sarvastivada-vaibhasika', 'theravada-abhidhamma'],
    primarySource: 'Fazang, Huayan Wujiao zhang Ch. 10 (T1866.45.502b–504c)',
    recallAnchor: 'Fazang derives *shishi wu’ai* from Abhidharma seed-conditions (*liuyin yi*), not poetic intuition alone.',
  },

  // Subfield 5: Pure Land (Jingtu) Soteriology (5 concepts)
  {
    id: 'tanluan-birth-of-nonbirth',
    name: 'Tanluan’s "Birth of Non-Birth" (Wusheng Zhi Sheng)',
    tier: 'Intermediate',
    subfield: 'pure-land-jingtu',
    definition:
      'Tanluan’s (476–542) Mādhyamika defense of Sukhāvatī in *Wangshenglun zhu*: because Amitābha’s Pure Land is unconditioned (*wuwei*) *dharmakāya* manifestation beyond karmic triple-world clinging, "rebirth" (*wangsheng*) there is ontologically *non-birth* (*wusheng*), purifying deluded karmic causes.',
    intuitiveAnalogy:
      'A glowing drop of dirty water entering a vast purifying jewel-pond (*qingjing monibao*): it doesn’t add filth to the pond, nor stay trapped as an isolated impure drop—it takes on the pond’s clarity.',
    mechanism:
      'Responding to the objection that "desiring birth in a Pure Land is just subtle attachment to existence (*bhava*) violating *śūnyatā*," Tanluan distinguishes *conditioned* desire-realms from Sukhāvatī’s *unconditioned* Vow-realm (*zhenru shixiang*). Relying on Amitābha’s *tali* collapses ego-grasping, turning conventional *wangsheng* into realization of *anutpattikadharmakṣānti* (non-arising).',
    nuanceAndEdgeCases:
      'Tanluan further introduces the *Twofold Merit Transference* (*erzhong huixiang*): *wangxiang* (going to Sukhāvatī) and *huanxiang* (returning to *saṃsāra* as a bodhisattva to liberate all beings)—showing Pure Land is never escapist.',
    argueAndTeachPlaybook:
      'Use Tanluan’s *wusheng zhi sheng* and *huanxiang* ("returning transference") to dismantle the cliché that Pure Land seeks selfish escape from *saṃsāra*.',
    linkedConceptIds: ['tanluan-zili-tali', 'shandao-nianfo-three-minds'],
    linkedSuiteIds: ['nagarjuna-madhyamaka', 'japanese-modern-kyoto'],
    primarySource: 'Tanluan, Wangshenglun zhu 往生論註 (T1819.40.827b, 838c–844a)',
    recallAnchor: 'Tanluan: Sukhāvatī is unconditioned *wuwei*; *wangsheng* = *wusheng zhi sheng* + bodhisattva *huanxiang* return.',
  },
  {
    id: 'daochuo-mofa-two-gates',
    name: 'Daochuo’s Mofa & Sacred Path vs. Pure Land Gate',
    tier: 'Intermediate',
    subfield: 'pure-land-jingtu',
    definition:
      'Daochuo’s (562–645) epochal soteriological taxonomy in *Anleji* (*Collection on the Land of Peace and Bliss*), dividing all Buddhist paths into *Shengdaomen* (Path of Sages / self-effort) and *Jingtumen* (Pure Land Gate / *tali*), arguing that *mofa* (the Final Dharma Age) renders only *Jingtumen* viable for ordinary beings.',
    intuitiveAnalogy:
      'A doctor closing a strenuous mountain-rehab wing during a severe plague and opening an emergency universal clinic (*Jingtumen*) suited to weakened patients.',
    mechanism:
      'Drawing on the *Mahāsaṃnipāta Sūtra* ("In the Latter Age of Dharma, millions practice yet scarcely one attains liberation; only relying on *nianfo* allows crossing over"), Daochuo links *panjiao* directly to *historical time* (*shiji*). Even profound Mahāyāna meditation (*shengdaomen*) fails if the practitioner’s capacity (*genji*) and era (*shi*) do not match.',
    nuanceAndEdgeCases:
      'Daochuo did NOT declare *Shengdaomen* false—he respected Tiantai and Mādhyamika philosophy as theoretically supreme while arguing they were soteriologically mismatched to the *mofa* crisis.',
    argueAndTeachPlaybook:
      'Highlight how Daochuo added *historical temporality* (*mofa*) as a decisive *panjiao* criterion alongside doctrinal depth.',
    linkedConceptIds: ['tanluan-zili-tali', 'shandao-nianfo-three-minds'],
    linkedSuiteIds: ['japanese-modern-kyoto'],
    primarySource: 'Daochuo, Anleji 安樂集 (T1958.47.4a–13c)',
    recallAnchor: 'Daochuo (*Anleji*): *Mofa* era renders *Shengdaomen* unviable → *Jingtumen* is the universal vehicle.',
  },
  {
    id: 'shandao-nianfo-three-minds',
    name: 'Shandao’s Three Minds, Five Right Practices & Oral Nianfo',
    tier: 'Intermediate',
    subfield: 'pure-land-jingtu',
    definition:
      'Shandao’s (613–681) definitive Tang Pure Land framework in *Guan Wuliangshoufo jing shu*, elevating vocal recitation (*chengming nianfo*) to the *Act of Assured Rebirth* (*zhengdingye*), anchored by the *Three Minds* (*sanxin*: Sincere, Deep, Dedication-Vow) and the parable of the *Two Rivers and a White Path*.',
    intuitiveAnalogy:
      'A traveler stranded between fire and flood walking the narrow White Path: not trusting their own tightrope balance (*zili*), but trusting Śākyamuni’s push from behind and Amitābha’s unwavering outstretched hand ahead (*tali*).',
    mechanism:
      'Shandao overturned *Shelun* and Tiantai readings of the *Contemplation Sūtra* (which treated the 9 grades of rebirth as reserved for high bodhisattvas, saying *kalpa*-long *samādhi* was required), proving the sūtra’s *benyi* (fundamental intent) addresses ordinary *fanfu* bound by greed and anger. Among the Five Right Practices, *chengming* directly aligns with the 18th Vow ("even ten recitations"), securing *non-retrogression* (*avaivartika*).',
    nuanceAndEdgeCases:
      'Shandao’s *Deep Mind* (*shenxin*) consists of *two* simultaneous convictions (*erzhong shenxin*): (1) deep awareness of one’s own irredeemable karmic delusion as a *fanfu* (*ji shenxin*), and (2) deep trust that Amitābha’s 48 Vows unconditionally embrace and carry such beings across (*fa shenxin*).',
    argueAndTeachPlaybook:
      'Emphasize *erzhong shenxin* (dual deep mind)—the exact psychological insight Shinran later inherited in Japan.',
    linkedConceptIds: ['daochuo-mofa-two-gates', 'tanluan-zili-tali'],
    linkedSuiteIds: ['japanese-modern-kyoto'],
    primarySource: 'Shandao, Guan Wuliangshoufo jing shu 觀無量壽佛經疏 (T1753.37.245a–278c)',
    recallAnchor: 'Shandao: *fanfu* capacity + *sanxin* (*erzhong shenxin*) + *chengming nianfo* as *zhengdingye*.',
  },
  {
    id: 'ci-min-and-yongming-chan-pureland',
    name: 'Yongming Yanshou & Chan–Pure Land Dual Practice (Chanjing Shuangxiu)',
    tier: 'Advanced',
    subfield: 'pure-land-jingtu',
    definition:
      'The Five Dynasties / Song synthesis pioneered by Yongming Yanshou (904–975, *Wanshan Tonggui Ji* and attr. *Sijiaoliao*) and foreshadowed by Cimin Huiri (680–748), harmonizing *Chan* non-dual mind-awakening (*weishi/huayan* *One Mind*) with *Pure Land* *nianfo* (*chanjing shuangxiu*).',
    intuitiveAnalogy:
      'The famous *Siliangliao* ("Four Alternatives") image: "With Chan and Pure Land both, one is like a tiger with horns (*ru dai jiao hu*)—powerful in this life and assured of Buddhahood in the next."',
    mechanism:
      'Reacting against antinomian Chan monks who mocked Amitābha devotion as dualistic crutch-clinging, Yanshou argued from *Huayan/Qixinlun* One-Mind philosophy that Sukhāvatī and the practitioner’s mind are non-dual (*weixin jingtu*, "Mind-Only Pure Land"), yet *external* recitation and vows remain essential provisional practice (*ji*) to guard against ungrounded emptiness-arrogance (*kongfu*).',
    nuanceAndEdgeCases:
      'Modern historians (e.g., Albert Welter) note the famous *Siliangliao* quatrain was likely compiled shortly after Yanshou’s lifetime, though it faithfully encapsulates his *Wanshan Tonggui Ji* ("Myriad Good Deeds Return to One Goal") synthesis that became the dominant norm of late imperial Chinese Buddhism.',
    argueAndTeachPlaybook:
      'Contrast Shandao’s *exclusive* *tali* Pure Land (which inspired Hōnen/Shinran in Japan) with Yongming Yanshou’s *inclusive* Chan–Pure Land synthesis (which conquered Ming–Qing China!).',
    linkedConceptIds: ['shandao-nianfo-three-minds', 'zongmi-yuanrenlun-synthesis'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Yongming Yanshou, Wanshan Tonggui Ji 萬善同歸集 (T2017) & Zongjing Lu 宗鏡錄 (T2016)',
    recallAnchor: 'Yongming Yanshou: *Chanjing shuangxiu* ("tiger with horns")—Chinese normative synthesis vs. Japanese single-practice Pure Land.',
  },
  {
    id: 'weixin-jingtu-vs-xifang',
    name: 'Mind-Only Pure Land (Weixin Jingtu) vs. Literal Western Sukhāvatī',
    tier: 'Expert',
    subfield: 'pure-land-jingtu',
    definition:
      'The enduring Chinese philosophical debate between "Mind-Only Pure Land" (*weixin jingtu*—"purifying one’s mind *is* Sukhāvatī here and now," championed in the *Vimalakīrti* and *Platform Sūtra*) and literal/trans-empirical Western Sukhāvatī (*xifang jingtu*, defended by Shandao, Zhili, and Zhuhong).',
    intuitiveAnalogy:
      'Does recognizing that "a clean kitchen is peace of mind" eliminate the need for an actual hospital sanctuary when you are critically ill?',
    mechanism:
      'Chan masters (citing *Vimalakīrti*: "as the mind is pure, the Buddha-land is pure") ridiculed seeking a literal Western paradise "ten trillion Buddha-lands away." Pure Land–Tiantai defenders (such as Siming Zhili and Ming master Yunqi Zhuhong) responded via *li/shi* and *sandi* non-duality: *ultimately* (*li*) Sukhāvatī is inseparable from Mind, yet *provisionally/phenomenally* (*shi*) the real Western Pure Land exists as Amitābha’s Vow-field; rejecting *shi* in the name of *li* falls into "one-sided emptiness" (*piankong*).',
    nuanceAndEdgeCases:
      'Even the *Platform Sūtra* does not deny Pure Land imagery; rather, it internalizes Sukhāvatī as moral purity, whereas Pure Land scholastics insist internal purity and Western rebirth mutually reinforce (*lishi yuanrong*).',
    argueAndTeachPlaybook:
      'Use this debate to showcase how Huayan *lishi wu’ai* and Tiantai *sandi* rescued literal Pure Land devotion from Chan intellectual elitism.',
    linkedConceptIds: ['ci-min-and-yongming-chan-pureland', 'zhiyi-threefold-truth'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Vimalakīrtinirdeśa (T475); Hui-neng, Platform Sūtra (T2008); Zhuhong, Emituo Jing Shuchao (X22)',
    recallAnchor: 'Chan *Weixin Jingtu* ("Pure Land = pure mind") vs. Pure Land *Lishi Yuanrong* ("Mind-only *and* real Western Sukhāvatī").',
  },

  // Subfield 6: Buddhist–Confucian–Daoist Debates (5 concepts)
  {
    id: 'mouzi-lihuolun-apologetics',
    name: 'Mouzi Lihuolun & Filiality Apologetics',
    tier: 'Basic',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'The earliest surviving Chinese Buddhist apologetic treatise (dated variously 2nd–5th century CE, preserved in *Hongming ji*), staging 37 dialogues where "Master Mou" defends Buddhism against Confucian and Daoist objections using *Xiaojing*, *Lunyu*, and *Laozi* citations.',
    intuitiveAnalogy:
      'Arguing a constitutional case in a foreign court by quoting the host nation’s own foundational statutes to prove your client’s innocence.',
    mechanism:
      'Confronting charges that shaving the head (*tifa*) mutilates parents’ bodily gift (violating *Xiaojing*), celibacy ends the ancestral line (*bu xiao zhi da*), and Confucius never mentioned the Buddha, Mouzi counters with Confucius’s own examples of moral flexibility (*quan*—weighing circumstances), Duke Tai’s cutting his hair among Wu-Yue customs, and *Dao/yin-yang* openness to sages beyond China.',
    nuanceAndEdgeCases:
      'Notably, Mouzi does *not* rely heavily on Indian technical *abhidharma* or *śūnyatā*—his arguments remain framed within Han–Jin *Dao* and *shen* idioms, illustrating the earliest pre-*geyi* defensive phase.',
    argueAndTeachPlaybook:
      'Pair *Mouzi*’s *quan* ("moral discretion") defense of tonsure with Huiyuan’s later *Shamen bujing* to trace the maturation of Chinese Buddhist apologetics.',
    linkedConceptIds: ['huiyuan-shamen-bujing', 'qisong-fujiao-bian'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Mouzi Lihuolun 牟子理惑論 (in Sengyou, Hongming ji 弘明集, T2102.52.1b–7a)',
    recallAnchor: '*Mouzi* (37 Q&As): defends tonsure & celibacy against *Xiaojing* using Confucian *quan* (moral discretion).',
  },
  {
    id: 'shenmie-vs-shenbumie',
    name: 'Shenmie vs. Shenbumie (Fan Zhen vs. Huiyuan & Liang Court)',
    tier: 'Intermediate',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'The Southern Dynasties debate (4th–6th c.) over whether consciousness/spirit (*shen*) survives bodily death (*shenbumie*, argued by Huiyuan and Emperor Wu of Liang’s circle) or perishes with the physical form (*shenmie*, argued by Fan Zhen via his *knife-and-sharpness* analogy).',
    intuitiveAnalogy:
      'Fan Zhen: "Can the sharpness of a blade survive after the steel is melted down?" Huiyuan: "Does a flame cease to travel when one piece of firewood burns down and lights the next?"',
    mechanism:
      'To defend karmic retribution (*yingbao*) before Confucian skeptics, early Chinese Buddhists adapted a quasi-dualistic *shenbumie* thesis ("spirit moves across bodies like fire across firewood"). Fan Zhen (*Shenmie lun*, c. 507) struck at this dualism directly: spirit (*shen*) and body (*xing*) are one substance (*ti/zhi*) and function (*yong*), just as sharpness (*li*) is an inseparable function of a knife (*ren*).',
    nuanceAndEdgeCases:
      'From a strict Indian Buddhist standpoint, *both* sides missed *anātman* and *pratītyasamutpāda*: Fan Zhen denied karmic continuity beyond physical biology, while Huiyuan’s court allies drifted dangerously close to an eternalist *ātman* (*shen*). Only later *Sanlun* and *Yogācāra* thinkers articulated rebirth without a permanent *shen*.',
    argueAndTeachPlaybook:
      'Make students notice the philosophical irony: Fan Zhen’s *blade-and-sharpness* argument unwittingly echoed Buddhist *anātman* critiques of a soul—except he threw out karmic causal continuity alongside it.',
    linkedConceptIds: ['huiyuan-shamen-bujing', 'mouzi-lihuolun-apologetics'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-sectarianism'],
    primarySource: 'Huiyuan, Shamen bujing Sec. 5 (T2102); Fan Zhen, Shenmie lun (Liangshu Ch. 48 & Guang Hongming ji T2103)',
    recallAnchor: 'Huiyuan (fire/firewood *shenbumie*) vs. Fan Zhen (knife/sharpness *shenmie*).',
  },
  {
    id: 'huahu-three-sages-debates',
    name: 'Daoist Huahu ("Conversion of Barbarians") vs. Buddhist "Three Sages"',
    tier: 'Intermediate',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'The centuries-long polemical war triggered by Wang Fu’s *Laozi Huahu jing* (c. 300 CE, claiming Laozi went west to become Śākyamuni and teach harsh Buddhism to barbarians), countered by Buddhist apocrypha asserting that Confucius, Laozi, and Yan Hui were bodhisattvas dispatched by the Buddha (*san sheng*).',
    intuitiveAnalogy:
      'Two rival religions fighting over who invented the pedagogical *upāya* trick first: "Your founder is actually just my founder’s foreign disguise!"',
    mechanism:
      'The *Huahu* myth exploited Chinese ethnocentrism by granting Buddhism derivative status as a crude Daoist antidote for fierce Westerners (*hu*)—meaning civilized Chinese should stick to original Daoism. Buddhists (e.g., Zhenluan’s *Xiaodao lun*, Falin’s *Bianzheng lun*) refuted *Huahu* chronologically via historical annals and countered with *Qingjing Faxing jing* claims that the Buddha sent Bodhisattva Mahākāśyapa (Laozi) and Bodhisattva Ru’tong (Confucius) east as preparatory *upāya*.',
    nuanceAndEdgeCases:
      'Imperial courts repeatedly adjudicated the *Huahu* dispute—under Tang Empress Wu, Emperor Xuanzong, and finally Kublai Khan’s 1258/1281 debates where the *Huahu jing* and its printing blocks were ordered burned.',
    argueAndTeachPlaybook:
      'Show how *Huahu* debates drove Chinese Buddhists to invent precise *historical chronology* of the Buddha (forging earlier dates for Śākyamuni to precede Laozi!).',
    linkedConceptIds: ['mouzi-lihuolun-apologetics', 'han-yu-anti-buddhist-polemic'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Zhenluan, Xiaodao lun 笑道論 (in Guang Hongming ji, T2103); Falin, Bianzheng lun 辯正論 (T2110)',
    recallAnchor: '*Huahu* (Laozi became Buddha) vs. Buddhist *San Sheng* (Buddha sent Confucius & Laozi as bodhisattvas).',
  },
  {
    id: 'han-yu-anti-buddhist-polemic',
    name: 'Han Yu’s Yuan Dao & 819 Relic Memorial',
    tier: 'Basic',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'Tang Confucian scholar-official Han Yu’s (768–824) twin manifestos—*Yuan Dao* ("Inquiry on the Way," 805) and *Lun Fogu biao* ("Memorial on the Bone of the Buddha," 819)—launching China’s cultural-nativist *guwen* backlash against Buddhism and Daoism.',
    intuitiveAnalogy:
      'A cultural-traditionalist senator railing against imported foreign philosophies for eroding family duties, draining tax revenues, and distracting the emperor with relics.',
    mechanism:
      'In *Yuan Dao*, Han Yu accuses Buddhists and Daoists of pursuing private inner purity while abandoning the Confucian chain linking mind-cultivation (*zhengxin chengyi*) to family, state, and cosmos (*zhiguo pingtianxia*), calling for monks to be laicized and temples converted into homes. In *Lun Fogu biao*, he warns Emperor Xianzong that pre-Buddhist sage-emperors enjoyed century-long reigns whereas pro-Buddhist dynasties collapsed quickly, calling the Buddha a "barbarian" whose decayed bone invites misfortune.',
    nuanceAndEdgeCases:
      'Ironically, Han Yu’s own *Daotong* ("transmission of the Way" from Yao/Shun to Confucius and Mencius) mirrored Chan Buddhism’s patriarchal *lineage transmission* (*fasi*)! And despite nearly being executed (instead exiled to Chaozhou), Han Yu befriended the Chan monk Dadian there.',
    argueAndTeachPlaybook:
      'Point out the irony that Han Yu’s *Daotong* lineage concept—cornerstone of Song Neo-Confucianism—was structurally modeled on Tang Chan lineage charts.',
    linkedConceptIds: ['huiyuan-shamen-bujing', 'song-neo-confucian-synthesis'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Han Yu, Yuan Dao 原道 & Lun Fogu biao 論佛骨表 (in Changli Xiansheng ji / Jiu Tangshu Ch. 160)',
    recallAnchor: 'Han Yu (819 CE): anti-foreign relic attack + *Yuan Dao* political-filial critique + *Daotong* irony.',
  },
  {
    id: 'qisong-fujiao-bian',
    name: 'Qisong’s Fujiao Bian & Sanjiao Heyi ("Three Teachings Harmonious")',
    tier: 'Advanced',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'Northern Song Yunmen Chan master Qisong’s (1007–1072) *Fujiao Bian* ("Essays Assisting the Teaching") alongside *Sanjiao Heyi* apologetics (Zhiyuan, Qisong), arguing that Buddhism’s *Five Precepts* and *filial piety* deepen rather than subvert Confucian social ethics.',
    intuitiveAnalogy:
      'Positioning Buddhism not as a rival constitutional party, but as the inner ethical conscience (*zhi xin*) that keeps Confucian civic law (*zhi xing*) from decaying into empty formalism.',
    mechanism:
      'Writing in the prestigious *guwen* prose prized by his Confucian critics (Ouyang Xiu, Han Qi), Qisong equated the Buddhist *Five Precepts* with the Confucian *Five Constants* (non-killing = *ren* benevolence, non-stealing = *yi* righteousness, non-misconduct = *li* propriety, non-intoxication = *zhi* wisdom, non-lying = *xin* trustworthiness) and wrote *Xiao lun* ("On Filial Piety") arguing monastic liberation rescues ancestors eternally (*da xiao*).',
    nuanceAndEdgeCases:
      'While Qisong’s *Fujiao Bian* won imperial canonization under Song Renzong, Song Neo-Confucian leaders (Cheng Yi, Zhu Xi) remained unconvinced, insisting true *ren* requires active genealogical-political engagement rather than monastic celibacy.',
    argueAndTeachPlaybook:
      'Use Qisong’s *Five Precepts = Five Constants* correspondence table as the classic Tang–Song ethical bridge between Buddhism and Confucianism.',
    linkedConceptIds: ['mouzi-lihuolun-apologetics', 'song-neo-confucian-synthesis'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Qisong, Fujiao Bian 輔教編 (T2115.52.646a–670c, esp. Yuanjiao & Xiaolun)',
    recallAnchor: 'Qisong (*Fujiao Bian*): Five Precepts ≡ Confucian Five Constants; Buddhism *assists* (*fu*) governance by taming the mind.',
  },
  {
    id: 'song-neo-confucian-synthesis',
    name: 'Cheng–Zhu Neo-Confucian Appropriation & Critique of Huayan/Chan',
    tier: 'Expert',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'The paradoxical relationship of Song *Lixue* (Cheng Hao, Cheng Yi, Zhu Xi) to Chinese Buddhism: borrowing Huayan’s *li/shi* metaphysics (*li yi fen shu*, "principle is one, manifestations are many") while fiercely rejecting Buddhist *śūnyatā* and monasticism as ethically nihilistic.',
    intuitiveAnalogy:
      'Rebuilding a cathedral’s stone vaulting using Huayan architectural geometry, then declaring the original Buddhist builders failed to furnish the rooms with real family tables.',
    mechanism:
      'Cheng Yi and Zhu Xi adopted the *moon-reflected-in-ten-thousand-rivers* (*yueyin wanchuan*) structure from Yongjia Xuanjue/Huayan to solve how one cosmic *Taiji/Li* inhabits every moral agent without splitting (*li yi fen shu*). Yet in *Zhuzi Yulei* Ch. 126, Zhu Xi attacks Buddhism on two fronts: (1) ontologically, Buddhism reduces real *li* to void *kong* (*yi li wei zhang*, mistaking principle for obstruction), and (2) ethically, monks abandon ruler-subject and parent-child bonds out of self-centered fear of *saṃsāra*.',
    nuanceAndEdgeCases:
      'Buddhist respondents (such as Ming masters Hanshan Deqing and Zhixu Ouyi) later argued Zhu Xi misread *śūnyatā* as annihilative *wu* rather than *lishi wu’ai* fullness.',
    argueAndTeachPlaybook:
      'Trace the exact term *li* from Huayan *lishi wu’ai* into Cheng–Zhu *li yi fen shu*—this is the structural fulcrum of medieval-to-late-imperial Chinese intellectual history.',
    linkedConceptIds: ['han-yu-anti-buddhist-polemic', 'fazang-fourfold-dharmadhatu'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Zhu Xi, Zhuzi Yulei 朱子語類 Ch. 126 (Shi shi / On Buddhism); Cheng Yi, Ercheng Yishu',
    recallAnchor: 'Cheng–Zhu *Lixue* = Huayan *li* architecture converted to Confucian *Tianli* + fierce attack on Buddhist *kong* & *chujia*.',
  },

  // Subfield 7: Weishi (Faxiang) & Sinified Nature-Origination (Xingqi) Debates (9 concepts across Weishi/Xingqi to reach 36 total)
  {
    id: 'cheng-weishi-lun-orthodoxy',
    name: 'Cheng Weishi Lun & Dharmapāla’s Lineage in China',
    tier: 'Intermediate',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The 10-fascicle *Yogācāra* summa compiled by Xuanzang and his premier disciple Kuiji (659 CE), synthesizing ten Sanskrit commentaries on Vasubandhu’s *Triṃśikā* while privileging Dharmapāla’s Nālandā interpretation of *ālaya*, *bīja*, *fourfold cognitive division* (*sifen*), and *five gotras*.',
    intuitiveAnalogy:
      'A strict Supreme Court restatement of Indian Yogācāra law written specifically to overrule looser earlier *Dilun* and *Shelun* hybrids.',
    mechanism:
      'Unlike Paramārtha’s 9th *amalavijñāna* or *Dasheng Qixinlun*’s *tathāgatagarbha* merger, *Cheng Weishi Lun* retains strictly 8 consciousnesses: the 8th *ālayavijñāna* holds both innate (*benyou*) and perfumed (*xinxun*) karmic seeds (*bīja*), transforming at awakening into the 4 Wisdoms (*zhuanshi chengzhi*). Crucially, *tathatā* (Suchness) is strictly unconditioned (*wuwei*) and NEVER transforms or originates conditioned phenomena (*zhenru bu bian bu suiyuan*).',
    nuanceAndEdgeCases:
      'In *Cheng Weishi Lun*, Dharmapāla’s famous *Four Parts of Cognition* (*sifen*: *xiangfen* image, *jianfen* seeing, *zizhengfen* self-witnessing, and *zheng zizhengfen* witnessing the self-witness) gives Tang China its sharpest account of intentionality and reflexive awareness (*svasaṃvedana*).',
    argueAndTeachPlaybook:
      'Hammer home the single decisive sentence separating *Weishi* from *Huayan*: in *Weishi*, Suchness (*tathatā*) is *unconditioned and inert*—it does NOT produce phenomena (*bu suiyuan*).',
    linkedConceptIds: ['weishi-five-gotras-debate', 'dasheng-qixinlun-yixin-ermen'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Xuanzang & Kuiji, Cheng Weishi Lun 成唯識論 (T1585.31.1a–60a)',
    recallAnchor: '*Cheng Weishi Lun*: Dharmapāla orthodoxy—8 consciousnesses, *sifen* cognition, *tathatā* ≠ causal producer.',
  },
  {
    id: 'weishi-five-gotras-debate',
    name: 'The Five Gotras (Wu Zhongxing) vs. Universal Buddhahood Debate',
    tier: 'Intermediate',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The fierce Tang controversy sparked by Xuanzang’s *Weishi* doctrine of *Five Fixed Spiritual Lineages* (*wu zhongxing*), which asserted that *icchantikas* / *agotra* beings permanently lack pure *anāsrava* seeds for Buddhahood—directly colliding with Sinitic *Ekayāna* orthodoxy.',
    intuitiveAnalogy:
      'Claiming only certain seeds have oak DNA while others are biologically barren (*agotra*), against a whole ecosystem insisting every acorn carries the oak potential.',
    mechanism:
      'Kuiji (*Cheng Weishi Lun Shuji*) maintained that innate pure seeds (*benyou wulou zhongzi*) exist from beginningless time only in four lineages (śrāvaka, pratyekabuddha, bodhisattva, indeterminate), while the 5th (*wu xing* / *agotra*) lacks them entirely and can never escape *saṃsāra*. Tang critics—including Kuiji’s own rival Woncheuk, *Nirvāṇa* scholar Fabao (*Yicheng Foxing Jiujing Lun*), and Fazang—accused *Faxiang* of violating the *Lotus* and *Nirvāṇa* sūtras’ explicit promise of universal Buddhahood.',
    nuanceAndEdgeCases:
      'Even within Xuanzang’s circle, Xuanzang’s Korean disciple Woncheuk (*Yuanchè*, 613–696) sought a softer reconciliation with *Tathāgatagarbha* and *Ekayāna*, leading Kuiji’s orthodox *Ci’en* lineage to treat Woncheuk as heterodox.',
    argueAndTeachPlaybook:
      'Contrast *Weishi* *Wu zhongxing* with *Dasheng Qixinlun* and Zhiyi’s *shijie huju*—explain how this single point doomed *Faxiang*’s mass appeal in East Asia.',
    linkedConceptIds: ['cheng-weishi-lun-orthodoxy', 'xingju-vs-xingqi'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
    primarySource: 'Kuiji, Cheng Weishi Lun Shuji (T1830); Fabao, Yicheng Foxing Jiujing Lun (Zokuzōkyō)',
    recallAnchor: '*Wu zhongxing* (*agotra* cannot become Buddhas) = main fault-line dividing *Faxiang/Weishi* from Tiantai, Huayan & Chan.',
  },
  {
    id: 'dasheng-qixinlun-yixin-ermen',
    name: 'Dasheng Qixinlun: One Mind, Two Aspects & Three Greatnesses',
    tier: 'Intermediate',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The foundational philosophical architecture of the *Awakening of Faith in the Mahāyāna* (*Dasheng Qixinlun*, T1666, traditionally attr. Aśvaghoṣa / trans. Paramārtha, widely viewed by modern scholars as a 6th-century Chinese synthesis), unifying *Tathāgatagarbha* and *ālayavijñāna* under *One Mind, Two Aspects* (*yixin ermen*).',
    intuitiveAnalogy:
      'Ocean and waves (*shuibo* metaphor): the wet, tranquil water is *Suchness* (*zhenru men*), the wind-driven ripples are *Arising-and-Ceasing* (*shengmie men*), yet every wave is 100% water and never separates from the ocean.',
    mechanism:
      'One Mind (*yixin*) opens into two inseparable gates: (1) *Xin zhenru men* (unconditioned, beyond language *liyan*, yet linguistically expressible *yiyan* as Empty and Non-Empty *Tathāgatagarbha*), and (2) *Xin shengmie men* (the *ālayavijñāna* as the juncture where unarisen non-duality and conditioned arising–ceasing are "neither identical nor different"). It further analyzes Mahāyāna via *Three Greatnesses* (*san da*): Essence (*ti*), Characteristics (*xiang*), and Function (*yong*).',
    nuanceAndEdgeCases:
      'The *Qixinlun* introduces *perfuming* (*xunxi* / *vāsanā*) in *two directions*: not only does ignorance perfume Suchness to generate delusion, *Suchness itself perfumes ignorance from within* (*zhenru neixun*), motivating beings to seek liberation (*shijue* returning to *benjue*). *Weishi* strictly denied that *tathatā* could perfume anything!',
    argueAndTeachPlaybook:
      'Highlight *zhenru neixun* ("internal perfuming of Suchness")—this is the exact mechanism *Cheng Weishi Lun* rejected and Huayan/Chan embraced.',
    linkedConceptIds: ['xingju-vs-xingqi', 'cheng-weishi-lun-orthodoxy'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'yogacara-cittamatra'],
    primarySource: 'Dasheng Qixinlun 大乘起信論 (T1666.32.575b–579a)',
    recallAnchor: '*Qixinlun*: *Yixin ermen* + ocean-wave *ālaya/tathāgatagarbha* fusion + internal *zhenru* perfuming.',
  },
  {
    id: 'xingqi-nature-origination-huayan',
    name: 'Xingqi ("Nature-Origination") & Zhenru Suiyuan in Huayan',
    tier: 'Advanced',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The Huayan doctrine (derived from *Avataṃsaka*’s *Rulai xingqi pin* and the *Awakening of Faith*) that all phenomenal appearances originate dynamically from the self-manifestation of pure Buddha-nature / Suchness (*xingqi* 性起) as it "accords with conditions while remaining unchanging" (*bubian suiyuan*).',
    intuitiveAnalogy:
      'Pure white light passing through a prism: its intrinsic whiteness (*bubian*) never degrades into dirt, yet responding to the prism’s facets (*suiyuan*) it displays all seven colors (*xingqi*).',
    mechanism:
      'Unlike *yuanqi* (standard dependent origination starting from karmic ignorance and *ālaya*-seeds), *xingqi* shifts perspective to the awakened *Tathāgata* standpoint: every dharma, seen from ultimate truth, is not a product of blind karmic error alone, but the spontaneous luminous functioning (*yong*) of *Tathāgatagarbha* (*zhenxin*) itself.',
    nuanceAndEdgeCases:
      'Fazang treats *yuanqi* and *xingqi* as two complementary perspectives on one reality (*shishi wu’ai*), whereas Tiantai master Siming Zhili sharply criticized *xingqi* for leaning toward a pure-mind substrate (*zhenxin*) that risks marginalizing evil (*xing’e*) as merely adventitious.',
    argueAndTeachPlaybook:
      'Map the three competing Tang–Song origination models side by side: *Weishi* (*ālaya* seed-*parināma*), *Huayan* (*xingqi* pure-nature manifestation), and *Tiantai* (*xingju* non-causal simultaneous inclusion).',
    linkedConceptIds: ['xingju-vs-xingqi', 'dasheng-qixinlun-yixin-ermen'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Fazang, Huayan Tanxuan ji fasc. 16 (T1733); Chengguan, Huayan Jing Shu (T1735)',
    recallAnchor: '*Xingqi* = Suchness unchanging (*bubian*) yet dynamically manifesting (*suiyuan*) as all phenomena.',
  },
  {
    id: 'zongmi-yuanrenlun-synthesis',
    name: 'Zongmi’s Yuanrenlun & Four-Tier Panjiao Diplomacy',
    tier: 'Advanced',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'Guifeng Zongmi’s (780–841) *Yuanrenlun* ("Inquiry into the Origin of Humanity"), which critically refutes Confucian/Daoist cosmologies (*Dao*, *Tianming*, *Yuanqi*) while integrating all Chinese thought into a five-tier hierarchy culminating in *Tathāgatagarbha* (*Xianshi jiao*).',
    intuitiveAnalogy:
      'A grand comparative philosophy treatise that exposes the blind spots of each lower worldview, then folds every rival school’s partial truth inside a single ascending staircase.',
    mechanism:
      'Zongmi critiques Confucianism and Daoism for failing to explain karmic inequality (why virtuous people suffer and wicked people prosper, since blind *qi* or fatalistic *Tianming* cannot distribute moral desert). He then ascends through *Human-and-Heaven* (*rentian jiao*, basic karma), *Small Vehicle* (*xiaocheng*, *anātman* without permanent self), *Faxiang* (*Weishi*, *ālaya* seeds), *Poyou* (*Madhyamaka*, emptying *ālaya*), up to *Xianshi* (*Tathāgatagarbha* / *Qixinlun* One Mind), synthesizing *jiaoxian* (textual Huayan) with *chan* (*jiaocan yizhi*).',
    nuanceAndEdgeCases:
      'Notice how Zongmi flips *Madhyamaka* and *Yogācāra* relative to Tibetan *Svātantrika/Prāsaṅgika* order: following Fazang, Zongmi ranks *Poyou* (Madhyamaka) *above* *Faxiang* (*Weishi*), yet ranks *Tathāgatagarbha* (*Xianshi*) *above* *Madhyamaka* because *Poyou* only negates without disclosing luminous *Benjue* awareness.',
    argueAndTeachPlaybook:
      'Compare Zongmi’s ranking (*Weishi* < *Madhyamaka* < *Tathāgatagarbha*) directly with Tibetan *Rangtong* rankings (*Cittamātra* < *Madhyamaka*)—an awesome cross-tradition insight!',
    linkedConceptIds: ['xingqi-nature-origination-huayan', 'tiantai-wushi-bajiao'],
    linkedSuiteIds: ['chan-and-zen-philosophy', 'tibetan-scholasticism'],
    primarySource: 'Guifeng Zongmi, Yuanrenlun 原人論 (T1886.45.707c–710c)',
    recallAnchor: 'Zongmi *Yuanrenlun*: Confucian/Daoist → *Rentian* → *Xiaocheng* → *Weishi* → *Madhyamaka* → *Tathāgatagarbha* (*Xianshi*).',
  },
  {
    id: 'weishi-sifen-cognition',
    name: 'Xuanzang & Kuiji’s Four Parts of Cognition (Sifen)',
    tier: 'Expert',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'Dharmapāla’s epistemic analysis transmitted in *Cheng Weishi Lun*, dissecting every single conscious act into four functional aspects: Image-part (*xiangfen* = *nimitta-bhāga*), Seeing-part (*jianfen* = *darśana-bhāga*), Self-witnessing (*zizhengfen* = *svasaṃvitti*), and Witnessing-the-self-witness (*zheng zizhengfen*).',
    intuitiveAnalogy:
      'Measuring cloth: the cloth is *xiangfen* (object-image), the ruler is *jianfen* (subject-cognition), the mind reading the measurement is *zizhengfen* (reflexive awareness), and confirming one’s own measurement-reading is *zheng zizhengfen*—preventing infinite regress!',
    mechanism:
      'Earlier Indian Yogācārins debated 1-part (Sthiramati), 2-part (Nanda), or 3-part (Dignāga) models. Dharmapāla and Kuiji argued a 4th part (*zheng zizhengfen*) is logically required so the 3rd part (*zizhengfen*) does not itself need an infinite chain of higher observers—because *zizhengfen* and *zheng zizhengfen* mutually verify each other simultaneously.',
    nuanceAndEdgeCases:
      'Kuiji pairs *Sifen* with *Three Kinds of Cognitive Objects* (*san leijing*: *xingjing* actual karmic objects, *duyingjing* pure mental shadows/unicorns, *daizhijing* distorted projections of real substrates), giving Tang China its sharpest phenomenology of hallucination vs. veridical perception.',
    argueAndTeachPlaybook:
      'Use Kuiji’s "cloth, ruler, measurer, and verifier" analogy from *Cheng Weishi Lun* to explain why *Weishi* stopped at 4 parts instead of infinite regress.',
    linkedConceptIds: ['cheng-weishi-lun-orthodoxy', 'xuanzang-yinming-logic'],
    linkedSuiteIds: ['yogacara-cittamatra', 'pramana-epistemology'],
    primarySource: 'Xuanzang & Kuiji, Cheng Weishi Lun fasc. 2 (T1585.31.10b–c)',
    recallAnchor: '*Sifen* (4 parts): Image + Seeing + Self-witness + Verifying-self-witness (stops infinite regress).',
  },
  {
    id: 'xuanzang-yinming-logic',
    name: 'Xuanzang’s Introduction of Yinming (Hetuvidyā) Logic',
    tier: 'Advanced',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'Xuanzang and Kuiji’s transmission of Dignāga’s *Nyāyamukha* (*Yinming Zhengli Menlun*) and Śaṅkarasvāmin’s *Nyāyapraveśa* (*Yinming Ruzhengli Lun*), establishing formal three-membered syllogistic inference (*sanzhi zuofa*: thesis, reason, example) and fallacies (*si-shisan guo*) in Tang scholasticism.',
    intuitiveAnalogy:
      'Introducing formal symbolic logic and fallacy-checking into a culture previously reliant on literary analogies and dialectical paradoxes.',
    mechanism:
      'Xuanzang’s famous "Thesis Establishing Consciousness-Only" (*Weishi biliang*—*zhen wei shishi* inference) attempted to demonstrate *vijñaptimātra* via formal *hetuvidyā* rules (*trairūpya* three characteristics of a valid reason), sparking rigorous technical commentary by Kuiji (*Yinming Ruzhengli Lun Shu*) and Tang–Japanese monastic debates (*Ritsuryō/Kōfukuji* logic).',
    nuanceAndEdgeCases:
      'Because Xuanzang left India just as Dharmakīrti was rising to prominence, Tang *Yinming* remained anchored in Dignāga and Śaṅkarasvāmin rather than Dharmakīrti’s later *Pramāṇavārttika*—marking a major divergence between East Asian and Tibetan Buddhist logic!',
    argueAndTeachPlaybook:
      'Point out the historical timing gap: Xuanzang brought *Dignāga* to China (645 CE), whereas Tibet received *Dharmakīrti*—explaining why East Asian *yinming* and Tibetan *tshad ma* look structurally distinct.',
    linkedConceptIds: ['cheng-weishi-lun-orthodoxy', 'weishi-sifen-cognition'],
    linkedSuiteIds: ['pramana-epistemology', 'tibetan-scholasticism'],
    primarySource: 'Xuanzang (trans.), Yinming Ruzhengli Lun (T1630); Kuiji, Yinming Dashu (T1840)',
    recallAnchor: 'Tang *Yinming* = Dignāga/Śaṅkarasvāmin 3-part inference (*sanzhi*), predating Dharmakīrti’s Tibetan dominance.',
  },
  {
    id: 'dilun-north-south-split',
    name: 'The Northern vs. Southern Dilun Split (Ālaya vs. Pure Mind)',
    tier: 'Expert',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The 6th-century doctrinal split among *Daśabhūmikavyākhyāna* (*Dilun*) exegetes—between Ratnamati’s Southern *Dilun* faction (identifying *ālayavijñāna* directly with pure *tathatā* / Buddha-nature) and Bodhiruci’s Northern *Dilun* faction (treating *ālaya* as deluded/conditioned)—which directly seeded Huayan *xingqi* and Zhiyi’s *Mohe Zhiguan* critiques.',
    intuitiveAnalogy:
      'Two teams reading the exact same blueprint (*Daśabhūmika*): one says the foundation stone is pure diamond (*tathatā*), while the other says it is wet clay (*deluded ālaya*) waiting to be replaced.',
    mechanism:
      'Because Ratnamati and Bodhiruci disagreed during their joint translation of Vasubandhu’s *Daśabhūmika* commentary (508–511 CE), Chinese followers split: Southern *Dilun* (Huiguang, Fashang, Jingying Huiyuan) developed the *pure True Mind generates dharmas* (*zhenru yuanqi*) thesis that Zhiyan and Fazang inherited into Huayan, while Northern *Dilun* leaned closer to *ālaya*-conditioning.',
    nuanceAndEdgeCases:
      'Zhiyi’s famous dismissal of "*Dilun* says pure mind generates all dharmas, *Shelun* says *ālaya* generates all dharmas" specifically targets this 6th-century pre-Tang controversy.',
    argueAndTeachPlaybook:
      'Trace Huayan *xingqi* backward one step behind Fazang and Dushun right to *Southern Dilun* (Huiguang → Zhiyan’s teachers).',
    linkedConceptIds: ['xingqi-nature-origination-huayan', 'paramartha-sinification-bridge'],
    linkedSuiteIds: ['yogacara-cittamatra', 'tathagatagarbha-synthesis'],
    primarySource: 'Jingying Huiyuan, Dasheng Yizhang 大乘義章 (T1851); Zhiyi, Mohe Zhiguan fasc. 5a (T1911)',
    recallAnchor: 'Southern *Dilun* (pure mind = ground) → Huayan *xingqi*; Northern *Dilun* (defiled *ālaya*) → closer to *Weishi*.',
  },
  {
    id: 'woncheuk-vs-kuiji-weishi',
    name: 'Woncheuk vs. Kuiji: Inclusive vs. Strict Tang Weishi',
    tier: 'Expert',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'The intra-school schism inside Xuanzang’s Chang’an translation community between the Korean Silla master Woncheuk (613–696, *Jie Shenmijing Shu*) and Xuanzang’s appointed orthodox successor Kuiji (632–682, *Ci’en* lineage), dividing over Paramārtha’s legacy, *gotra* exclusivity, and *sifen* epistemology.',
    intuitiveAnalogy:
      'Two brilliant graduate fellows under the same master: Kuiji enforces the master’s strict Dharmapāla syllabus line-by-line, while Woncheuk quietly integrates Paramārtha’s older *Shelun* and universalist *Ekayāna* insights.',
    mechanism:
      'Trained earlier in Paramārtha’s *Shelun* tradition before joining Xuanzang’s bureau, Woncheuk maintained in his *Saṃdhinirmocana* commentary (*Jie Shenmijing Shu*) a sympathetic bridge between *Weishi* and *Tathāgatagarbha* / *Ekayāna*, questioning Kuiji’s rigid *agotra* exclusion. Kuiji’s disciples (Huizhao, Zhizhou) branded Woncheuk’s *Ximing* branch unorthodox, though Woncheuk’s commentary became so respected it was translated into Tibetan and cited by Tsongkhapa!',
    nuanceAndEdgeCases:
      'Woncheuk’s *Jie Shenmijing Shu* (translated into Tibetan by Chödrub / *Chos grub* at Dunhuang) is one of the very few Chinese Tang scholastics directly authoritative in *Tibetan* Gelug and Sakya exegesis.',
    argueAndTeachPlaybook:
      'Share the astonishing historical link: Kuiji marginalized Woncheuk in Chang’an, yet Woncheuk’s *Saṃdhinirmocana* commentary migrated through Dunhuang to shape Tibetan *Dge lugs* philosophy!',
    linkedConceptIds: ['cheng-weishi-lun-orthodoxy', 'weishi-five-gotras-debate'],
    linkedSuiteIds: ['tibetan-scholasticism', 'yogacara-cittamatra'],
    primarySource: 'Woncheuk (圓測), Jie Shenmijing Shu 解深密經疏 (X21 / Derge Tanjur); Kuiji, Cheng Weishi Lun Shuji',
    recallAnchor: 'Kuiji (*Ci’en* strict Dharmapāla) vs. Woncheuk (*Ximing* Paramārtha-friendly *Weishi*, later authoritative in Tibet).',
  },
  {
    id: 'tiantai-yuanjiao-three-causes-buddhahood',
    name: 'Tiantai’s Threefold Buddha-Nature (Sanyin Foxing)',
    tier: 'Expert',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Zhiyi’s non-dual integration of the *Nirvāṇa Sūtra*’s Buddha-nature (*foxing*) into three inseparable factors (*sanyin foxing*): *Zhengyin* (Direct Cause = emptiness/*dharmatā*), *Liaoyin* (Illuminating Cause = *prajñā* wisdom), and *Yuanyin* (Conditioning Cause = merit/compassion)—corresponding point-for-point with the *Threefold Truth*.',
    intuitiveAnalogy:
      'Three inseparable elements of a sprouting lotus: water/emptiness (*zhengyin*), sunlight/wisdom (*liaoyin*), and soil/merit (*yuanyin*)—each inherently present in every sentient and insentient locus.',
    mechanism:
      'Against *Dilun/Shelun* debates that tried to pin down *zhengyin* (True Cause of Buddha-nature) as either mind alone or principle alone, Zhiyi applies *yuanrong sandi*: *Zhengyin* = Middle (*zhong*), *Liaoyin* = Emptiness (*kong*), *Yuanyin* = Provisionality (*jia*). None exists prior to or apart from the other two, meaning wisdom and compassionate practice are already structurally woven into reality itself.',
    nuanceAndEdgeCases:
      'Because *Yuanyin* (conditioned merit/provisional action) is co-equal with *Zhengyin* (principle), Tiantai refuses to treat ethical practice and ritual as disposable afterthoughts.',
    argueAndTeachPlaybook:
      'Show the structural symmetry across Zhiyi’s entire corpus: *Sandi* (Threefold Truth) = *Sanguan* (Three Contemplations) = *Sanyin Foxing* (Three Causes of Buddha-nature) = *San Shen* (Trikāya).',
    linkedConceptIds: ['zhiyi-threefold-truth', 'jizang-foxing-middle-way'],
    linkedSuiteIds: ['tathagatagarbha-synthesis'],
    primarySource: 'Zhiyi, Fahua Xuanyi (T1716.33.744a) & Jin Guangming Xuanyi (T1783)',
    recallAnchor: 'Tiantai *Sanyin Foxing*: *Zhengyin* (Middle) ≡ *Liaoyin* (Emptiness/Wisdom) ≡ *Yuanyin* (Provisional/Merit).',
  },
  {
    id: 'xingju-three-thousand-nature-inclusion',
    name: 'Xingju ("Inherent Inclusion") as Tiantai’s Anti-Causal Principle',
    tier: 'Expert',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'The mature Tiantai ontological principle (coined by Zhanran and sharpened by Siming Zhili to formalize Zhiyi’s *Mohe Zhiguan*) stating that ultimate reality *inherently entails* (*xingju* 性具) all 3,000 dharmas—both pure and impure—prior to and independent of causal origination (*yuanqi*).',
    intuitiveAnalogy:
      'A complete 360-degree sphere: every direction (north, south, east, west, up, down) is already *inherent* in the sphere’s geometry (*xingju*), not "manufactured" later by spinning the sphere (*yuanqi*).',
    mechanism:
      'While Tiantai acknowledges *shiju* ("phenomenal inclusion" in the actual moment of mind), *xingju* ("nature-inclusion") anchors that moment in *dharmatā* itself so that neither *pure mind* (*Huayan xingqi*) nor *defiled ālaya* (*Weishi*) serves as a solitary causal generator. Consequently, enlightenment does not annihilate the nine lower realms (*duan jiujie*); it transforms them *in situ* (*jishi er zhen*).',
    nuanceAndEdgeCases:
      'Crucial subtle distinction: *xingju* ("inherent inclusion") differs from *shiju* ("actualized inclusion") only analytically—in any concrete thought-moment (*yinian*), *xing* and *shi* coincide completely (*xingti suiju*).',
    argueAndTeachPlaybook:
      'Connect *xingju* directly to Zhiyi’s motto *fan’nao ji puti* ("afflictions themselves are awakening"): only because *xing* inherently includes all ten realms can afflictions transform into bodhi without being surgically excised.',
    linkedConceptIds: ['xingju-vs-xingqi', 'yinian-sanqian'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chan-and-zen-philosophy'],
    primarySource: 'Zhanran, Fahua Xuanyi Shiqian (T1717); Siming Zhili, Guanyin Xuanyi Ji (T1727)',
    recallAnchor: '*Xingju* = non-causal inherent inclusion of all 3,000 dharmas (pure & afflicted), grounding *fan’nao ji puti*.',
  },
  {
    id: 'zongmi-three-chan-three-teachings',
    name: 'Zongmi’s Three Teachings Correlated with Three Chan Streams',
    tier: 'Expert',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'Guifeng Zongmi’s influential Tang typological synthesis in *Chanyuan Zhuquanji Duxu* (*Preface to the Collected Writings on the Source of Chan*), pairing three scriptural-doctrinal teachings (*Weishi*, *Madhyamaka*, *Tathāgatagarbha*) with three contemporary Chan lineages.',
    intuitiveAnalogy:
      'Mapping three clinical medical schools directly onto three surgical specialties to prove theory (*jiao*) and meditation (*chan*) share one anatomy.',
    mechanism:
      'Zongmi asserts *jiaocan yizhi* ("Scriptural Teachings and Chan agree"): (1) *Miliang xiuxing* ("Extirpating delusion and cultivating mind," Northern Chan) corresponds to *Weishi/Faxiang* (purging *ālaya* defilements gradually); (2) *Mijue wuji* ("Totally cutting off conceptual foundations," Niutou/Oxhead Chan) corresponds to *Madhyamaka* (*śūnyatā* deconstruction); and (3) *Zhixian xinxing* ("Directly revealing the Mind-Nature," Hongzhou & Heze Chan) corresponds to *Tathāgatagarbha/Huayan* (*One True Mind*), with Zongmi preferring Heze Shenhui’s luminous *lingzhi* ("numinous awareness") over Hongzhou’s potential antinomianism.',
    nuanceAndEdgeCases:
      'Zongmi’s critique of Mazu’s Hongzhou Chan ("all functioning is Buddha-nature" risks erasing the moral distinction between enlightened responsiveness and deluded impulse) became a central reference point in Korean *Seon* (Chinul) and Chinese Buddhism.',
    argueAndTeachPlaybook:
      'Show how Zongmi used *Huayan–Tathāgatagarbha* scholasticism to referee internal Tang Chan disputes between Northern, Oxhead, Hongzhou, and Heze schools.',
    linkedConceptIds: ['zongmi-yuanrenlun-synthesis', 'xingqi-nature-origination-huayan'],
    linkedSuiteIds: ['chan-and-zen-philosophy'],
    primarySource: 'Guifeng Zongmi, Chanyuan Zhuquanji Duxu 禪源諸詮集都序 (T2015.48.400b–405a)',
    recallAnchor: 'Zongmi *jiaocan yizhi*: Northern = *Weishi*, Oxhead = *Madhyamaka*, Heze/Hongzhou = *Tathāgatagarbha*.',
  },
  {
    id: 'yijing-pilgrimage-vinaya',
    name: 'Yijing’s Mūlasarvāstivāda Vinaya & Pan-Asian Translation Critique',
    tier: 'Intermediate',
    subfield: 'translation-geyi-hermeneutics',
    definition:
      'The Tang pilgrim-scholar Yijing’s (635–713) 25-year maritime journey to Śrīvijaya and Nālandā, translating the massive *Mūlasarvāstivāda Vinaya* (*Genben Shuoyiqieyoubu Pinaiye*) and documenting Indian monastic discipline in *Nanhai Jigui Neifa Zhuan* to correct Chinese Vinaya misconceptions.',
    intuitiveAnalogy:
      'An investigative anthropologist returning from Nālandā with both the complete monastic legal code and an eyewitness field manual exposing how local customs drifted from Indian praxis.',
    mechanism:
      'While Kumārajīva and Xuanzang focused on *Madhyamaka* and *Yogācāra* philosophy, Yijing targeted lived *Vinaya* (*Dharmaguptaka* vs. *Mūlasarvāstivāda*), Sanskrit lexicography (*Fanyu Qianziwen*), and accurate *śīla* practice—arguing that doctrinal *panjiao* means little if monastic etiquette (*yishi*, robes, meals, property) contradicts Indian canonical norms.',
    nuanceAndEdgeCases:
      'Even though Yijing translated the *Mūlasarvāstivāda Vinaya*, Chinese monasteries retained the *Dharmaguptaka* (*Sifenlü*) Vinaya (systematized by Daoxuan’s Nanshan Vinaya school), while Tibet adopted Yijing’s preferred *Mūlasarvāstivāda* lineage!',
    argueAndTeachPlaybook:
      'Connect the three great Chinese pilgrims chronologically and philosophically: *Faxian* (4th–5th c. Vinaya/Mahāparinirvāṇa), *Xuanzang* (7th c. *Weishi*/*Prajñā*), and *Yijing* (late 7th c. Nālandā *Mūlasarvāstivāda Vinaya*).',
    linkedConceptIds: ['xuanzang-new-translation', 'daoan-translation-theory'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'Yijing (義淨), Nanhai Jigui Neifa Zhuan 南海寄歸內法傳 (T2125) & Genben Shuoyiqieyoubu Pinaiye (T1442–1451)',
    recallAnchor: 'Yijing (635–713): Maritime Nālandā pilgrim, *Mūlasarvāstivāda Vinaya* translator, corrective to Chinese monastic drift.',
  },
  {
    id: 'daosheng-icchantika-universalism',
    name: 'Zhu Daosheng’s Sudden Awakening & Icchantika Buddha-Nature Thesis',
    tier: 'Advanced',
    subfield: 'weishi-and-xingqi-debates',
    definition:
      'Kumārajīva’s brilliant disciple Zhu Daosheng’s (c. 355–434) controversial 5th-century thesis—asserted *before* the complete *Mahāparinirvāṇa Sūtra* arrived in Jiankang—that even *icchantikas* (beings seemingly devoid of moral roots) possess Buddha-nature, alongside his doctrine of *Sudden Enlightenment* (*dunwu*).',
    intuitiveAnalogy:
      'Inferring an undiscovered planet by gravitational math before the telescope arrives—then watching the complete *Nirvāṇa Sūtra* translation confirm it!',
    mechanism:
      'Initially reading Faxian’s incomplete six-fascicle *Nirvāṇa Sūtra* (which stated *icchantikas* lack Buddha-nature), Daosheng reasoned from *Lotus*/*Prajñā* *li* ("Principle is indivisible"): if *dharmatā* is universal and unfragmented, no sentient being can be permanently severed from it. Temporarily expelled from the Jiankang *saṅgha* for heresy, Daosheng was spectacularly vindicated when Dharmakṣema’s full northern *Nirvāṇa Sūtra* reached the south confirming *icchantikas* possess Buddha-nature.',
    nuanceAndEdgeCases:
      'Daosheng’s *dunwu* ("Sudden Enlightenment"—since *li* is indivisible, ultimate insight happens all at once, though preparatory study is gradual) predates Huineng’s Chan by 250 years and directly anticipates *Subitism* in East Asia.',
    argueAndTeachPlaybook:
      'Tell the "Daosheng preaches to the nodding stones" legend to lock in the historical drama of how Chinese *Tathāgatagarbha* universalism triumphed *before* Xuanzang’s later *gotra* counter-push.',
    linkedConceptIds: ['weishi-five-gotras-debate', 'kumarajiva-translation-bureau'],
    linkedSuiteIds: ['tathagatagarbha-synthesis', 'chan-and-zen-philosophy'],
    primarySource: 'Huijiao, Gaoseng zhuan (T2059, biography of Daosheng); Daosheng, Miaofa Lianhua Jing Shu',
    recallAnchor: 'Daosheng (d. 434): *Icchantikas* have Buddha-nature + indivisible *li* requires *dunwu* (Sudden Awakening).',
  },
  {
    id: 'daoxuan-nanshan-vinaya-sinification',
    name: 'Daoxuan’s Nanshan Vinaya & Mahāyāna Precepts Synthesis',
    tier: 'Intermediate',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'Tang master Daoxuan’s (596–667) systematization of the *Dharmaguptaka Vinaya* (*Sifenlü* 四分律), interpreting monastic *prātimokṣa* vows through Mahāyāna *Weishi/Tathāgatagarbha* "Precept-Essence" (*jieti* 戒體) so Hīnayāna discipline becomes compatible with bodhisattva universality.',
    intuitiveAnalogy:
      'Installing a Mahāyāna operating system inside classical *Dharmaguptaka* monastic hardware without replacing the chassis.',
    mechanism:
      'Earlier Chinese monks faced a dilemma: Indian *prātimokṣa* Vinaya belonged to *Nikāya* (*Hīnayāna*) schools, while Mahāyāna *Brahmajāla* Bodhisattva Precepts lacked institutional ordination rules. Daoxuan argued the *Sifenlü* subtly contains Mahāyāna roots (*fentong dasheng*) and defined the invisible karmic *jieti* ("precept-essence") implanted at ordination as a Mahāyāna *ālaya*-seed or mind-substance—cementing *Sifenlü* as the sole monastic ordination code of East Asia.',
    nuanceAndEdgeCases:
      'Notably, Daoxuan collaborated in Xuanzang’s translation bureau yet preserved Chinese Mahāyāna *jieti* metaphysics distinct from strict Dharmapāla *Weishi*.',
    argueAndTeachPlaybook:
      'Explain *why* Chinese, Korean, and Vietnamese monks still ordain under the *Dharmaguptaka Vinaya* plus *Brahmajāla* Bodhisattva Vows today: Daoxuan’s *Nanshan* synthesis.',
    linkedConceptIds: ['yijing-pilgrimage-vinaya', 'cheng-weishi-lun-orthodoxy'],
    linkedSuiteIds: ['councils-and-canonization', 'early-sectarianism'],
    primarySource: 'Daoxuan (道宣), Sifenlü Shanfan Buque Xingshichao 四分律刪繁補闕行事鈔 (T1804)',
    recallAnchor: 'Daoxuan (*Nanshan*): *Sifenlü* (*Dharmaguptaka*) infused with Mahāyāna *jieti* (precept-essence).',
  },
  {
    id: 'huisi-liting-and-fahuajing',
    name: 'Nanyue Huisi’s Anlexing Yi & Sudden/Gradual Contemplation',
    tier: 'Advanced',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Zhiyi’s teacher Nanyue Huisi’s (515–577) practical-philosophical synthesis in *Fahua Jing Anlexing Yi* ("Meaning of the Course of Ease and Bliss in the *Lotus Sūtra*") and *Zhufa Wuzheng Sanmei Famen*, linking *Lotus* *samādhi* directly to *mofa* urgency and non-dual *yixin* contemplation.',
    intuitiveAnalogy:
      'The field commander’s tactical manual from which Zhiyi later built the grand cathedral of *Mohe Zhiguan*.',
    mechanism:
      'Facing northern persecution and *mofa* anxieties (*Lishi Yuanwen*), Huisi rejected lifeless literal memorization of the *Lotus Sūtra* ("mouth-chanting without meditative insight") in favor of *youxiang* (directed devotional-repentance practice) and *wuxiang* (formless non-dual contemplation of all phenomena as quiescent), transmitting the famous *Lotus Samādhi* (*Fahua sanmei*) awakening to Zhiyi on Mount Dasu.',
    nuanceAndEdgeCases:
      'Huisi explicitly absorbed *Tathāgatagarbha* vocabulary (*rulaizang*) more freely than Zhiyi later did—highlighting how Zhiyi tightened Mādhyamika *sandi* rigor in *Mohe Zhiguan*.',
    argueAndTeachPlaybook:
      'Trace Tiantai’s lineage precision: Huiwen (Nāgārjuna *Zhonglun/Dazhidulun* reader) → Huisi (*Lotus Samādhi* + *Anlexing*) → Zhiyi (*sandi* + *yinian sanqian*).',
    linkedConceptIds: ['zhiyi-threefold-truth', 'daochuo-mofa-two-gates'],
    linkedSuiteIds: ['prajnaparamita-mahayana'],
    primarySource: 'Huisi (慧思), Fahua Jing Anlexing Yi 法華經安樂行義 (T1926.46.697c–702c)',
    recallAnchor: 'Huisi (Zhiyi’s teacher): *Anlexing* merges *youxiang* devotion and *wuxiang* formless samādhi in *mofa*.',
  },
  {
    id: 'tiantai-guanding-editor-role',
    name: 'Zhang’an Guanding & the Textual Codification of Tiantai',
    tier: 'Intermediate',
    subfield: 'tiantai-philosophy-zhiyi',
    definition:
      'Zhiyi’s lifelong scribe and successor Zhang’an Guanding (561–632), who recorded, edited, and structured Zhiyi’s oral lectures into the *Three Great Tiantai Works* (*Mohe Zhiguan*, *Fahua Xuanyi*, *Fahua Wenju*), including the crucial introductory *Yuanqi/Shi* sections and *Nirvāṇa Sūtra* commentary.',
    intuitiveAnalogy:
      'Like Ānanda and Plato combined: without Guanding’s stenographic preservation and structural framing, Zhiyi’s oral Mount Tiantai and Jingzhou lectures would never have survived as a systematic school.',
    mechanism:
      'Zhiyi lectured extemporaneously late in life (593–594 CE in Jingzhou); Guanding compiled the lectures, supplied the famous opening *Five Synopsis* (*wulüe*) framing *Mohe Zhiguan*’s *yuan-dun* ("Perfect and Sudden") calming-and-contemplation, and established the Nine-Patriarch *Fufazang* transmission narrative connecting Tiantai back to Nāgārjuna.',
    nuanceAndEdgeCases:
      'Modern philologists note that *Guanyin Xuanyi* (often cited for Zhiyi’s earliest use of *xing’e*) may reflect Guanding’s editorial hand—meaning Song *Shanjia/Shanwai* debates partly turned on texts shaped by Guanding’s framing.',
    argueAndTeachPlaybook:
      'Always credit Guanding when citing *Mohe Zhiguan*’s preface ("*Zhiguan mingjing*—calming and contemplation clear and tranquil, never before heard in earlier generations").',
    linkedConceptIds: ['zhiyi-threefold-truth', 'xingju-vs-xingqi'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Zhiyi & Guanding, Mohe Zhiguan (T1911.46.1a–4b) & Guoqing Bailu (T1934)',
    recallAnchor: 'Guanding = Zhiyi’s amanuensis/editor who compiled *Tiantai Sandabu* and *Guoqing Bailu*.',
  },
  {
    id: 'sanjie-three-stages-heresy',
    name: 'Xinxing’s Three Stages (Sanjie) School & Imperial Suppression',
    tier: 'Advanced',
    subfield: 'buddhist-confucian-daoist-debates',
    definition:
      'The radical Sui–Tang movement founded by Xinxing (540–594), teaching that because humanity has entered the *Third Stage* (*mofa*) of hopelessly blinded capacity, practitioners must abandon selective devotion (*bie*) and practice *Universal Respect* (*pujing*) toward every being and the *Inexhaustible Storehouse* (*wujinzang*) charity.',
    intuitiveAnalogy:
      'A strict triage diagnosis declaring all specialized high-altitude medicines poisonous to terminally ill patients, prescribing universal humility and communal mutual-aid treasuries instead.',
    mechanism:
      'Xinxing divided Dharma-history into Three Stages (*san jie*): First (Ekayāna, pure beings), Second (Three Vehicles, mixed beings), and Third (degenerate *mofa* beings, "blind from birth"). Because *Third-Stage* beings lack capacity to judge which sūtra or Buddha is supreme, they must bow to *every* monk, layperson, and animal as future Buddhas (*pujing*) and pool wealth in the monastic *Inexhaustible Storehouse* (*wujinzang*) for universal alms.',
    nuanceAndEdgeCases:
      'The *Sanjie* school was repeatedly proscribed by Sui and Tang emperors (including Wu Zetian and Xuanzong in 713/725) for declaring the imperial order degenerate and amassing untaxed *wujinzang* wealth—its texts survived only via Dunhuang manuscripts!',
    argueAndTeachPlaybook:
      'Compare Xinxing’s *Sanjie* (*universal* non-selective *pujing* in *mofa*) with Daochuo/Shandao’s Pure Land (*exclusive* *zhuannian* Amitābha in *mofa*): identical *mofa* premise, opposite soteriological strategy!',
    linkedConceptIds: ['daochuo-mofa-two-gates', 'han-yu-anti-buddhist-polemic'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'Xinxing, Sanjie Fofa 三階佛法 (Dunhuang MSS, reconstructed by Yabuki Keiki)',
    recallAnchor: 'Xinxing (*Sanjie*): *Mofa* requires *Pujing* (universal bow) + *Wujinzang* charity; proscribed by Tang court, recovered at Dunhuang.',
  },
];
