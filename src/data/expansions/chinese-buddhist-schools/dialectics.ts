import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-translation-daoan-to-xuanzang',
    title: 'From Xuanxue Geyi to Xuanzang’s New Translations (Xinyi)',
    subfield: 'translation-geyi-hermeneutics',
    arcSummary:
      'Traces five centuries of Chinese translation methodology—from early *geyi* concept-matching and Dao’an’s hermeneutical doubts to Kumārajīva’s literary *jiuyi*, Paramārtha’s *Shelun* hybrids, and Xuanzang’s Nālandā-standard *xinyi* bureau.',
    synthesisTakeaway:
      'Chinese Buddhist philosophy evolved through successive translation revolutions: lexical experimentation (*geyi*), Mādhyamika purification (Kumārajīva), Yogācāra–Tathāgatagarbha bridging (Paramārtha), and philological standardization (Xuanzang).',
    linkedConceptIds: [
      'geyi-and-benwu-hermeneutics',
      'daoan-translation-theory',
      'kumarajiva-translation-bureau',
      'paramartha-sinification-bridge',
      'xuanzang-new-translation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Geyi & Six Houses Experimentation',
        thinkerOrText: 'Zhu Faya, Kang Falang & 4th-century *Liujia Qizong*',
        claim: 'Indian *Prajñāpāramitā* categories are explained via *Xuanxue* and classical Chinese numerical lists (*benwu*, *xinwu*, *jise*).',
        transitionWhy: 'Dao’an recognized that borrowing Daoist ontology distorted *śūnyatā*, prompting his call for plain fidelity.',
      },
      {
        stepNumber: 2,
        label: 'Dao’an’s Translation Discipline',
        thinkerOrText: 'Dao’an, *Mohe Bore Boluomijing Chaoxu* (T2145)',
        claim: 'Diagnoses *Five Losses of the Original* (*wu shiben*) and *Three Difficulties* (*san buyi*), championing unadorned *zhi* over ornate *wen*.',
        transitionWhy: 'Dao’an’s cataloguing and bureau structure prepared Chang’an for a bilingual Mādhyamika master.',
      },
      {
        stepNumber: 3,
        label: 'Kumārajīva’s Literary Jiuyi Bureau',
        thinkerOrText: 'Kumārajīva (401–413 CE), *Zhonglun*, *Lotus Sūtra*, *Vimalakīrti*',
        claim: 'Combines authentic Sanskrit Mādhyamika mastery with Chinese literati prose (*kong*, *jiaming*, *shixiang*), creating enduring canonical classics.',
        transitionWhy: 'Later 6th-century arrivals shifted focus from *śūnyatā* to *ālayavijñāna* and *tathāgatagarbha*.',
      },
      {
        stepNumber: 4,
        label: 'Paramārtha’s Doctrinal Hybridity',
        thinkerOrText: 'Paramārtha (499–569), *She Dashenglun Shi* (*Shelun*)',
        claim: 'Integrates oral exegesis into translations and posits a ninth *amalavijñāna*, uniting Yogācāra and *Tathāgatagarbha*.',
        transitionWhy: 'Disputes between *Dilun*, *Shelun*, and *Prajñā* exegetes convinced Xuanzang to seek pristine Sanskrit originals in India.',
      },
      {
        stepNumber: 5,
        label: 'Xuanzang’s Philological Xinyi Standard',
        thinkerOrText: 'Xuanzang (645–664 CE), *Cheng Weishi Lun* & *Five Untranslatables*',
        claim: 'Institutes multi-desk imperial translation verification (*yichang*) and *wu zhong bufan* rules, purging *Shelun* hybrids in favor of Dharmapāla’s Nālandā rigor.',
        transitionWhy: 'Completes China’s translation arc while demonstrating that liturgical beauty (*jiuyi*) and philological precision (*xinyi*) play distinct cultural roles.',
      },
    ],
  },
  {
    id: 'chain-sanlun-erdi-to-foxing',
    title: 'Sanlun Dialectic: From Sengzhao’s Zhaolun to Jizang’s Middle Way Buddha-Nature',
    subfield: 'sanlun-three-treatise',
    arcSummary:
      'Follows Chinese Madhyamaka from Sengzhao’s dismantling of time-migration and conceptual knowing to Jizang’s *yuedi* Two Truths, *poyé xianzhèng*, and non-substantial Buddha-nature.',
    synthesisTakeaway:
      'Sanlun is not bare negative skepticism: by refusing every reified thesis (*wusuode*), Jizang opens a non-dual Middle Way encompassing even *Nirvāṇa Sūtra* Buddha-nature.',
    linkedConceptIds: [
      'sengzhao-buzhenkong',
      'sengzhao-wubuqian',
      'sengzhao-borewuzhi',
      'jizang-yuedi-not-jingdi',
      'jizang-foxing-middle-way',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Emptiness of the Unreal',
        thinkerOrText: 'Sengzhao, *Buzhenkong lun* (*Zhaolun*)',
        claim: 'Refutes *Xinwu*, *Jise*, and *Benwu*: things are empty not by vanishing into a void, but by lacking self-standing reality (*buzhen*).',
        transitionWhy: 'If things lack enduring substance, how do temporal change and enlightened cognition work?',
      },
      {
        stepNumber: 2,
        label: 'Non-Migration & Non-Knowing',
        thinkerOrText: 'Sengzhao, *Wubuqian lun* & *Borewuzhi lun*',
        claim: 'Temporal stages abide in their own moments without a migrating substratum, while *prajñā* illuminates everything precisely by relinquishing objectifying cognition (*wuzhi er wubuzhi*).',
        transitionWhy: 'Later Northern–Southern *Chengshi* scholastics nonetheless reified Ultimate Truth into an objective realm (*jingdi*).',
      },
      {
        stepNumber: 3,
        label: 'Two Truths as Teaching (Yuedi)',
        thinkerOrText: 'Jizang, *Erdi yi* (T1854)',
        claim: 'Redefines Conventional and Ultimate Truths as pedagogical medicines (*yuedi*), not two separate metaphysical domains (*jingdi*).',
        transitionWhy: 'Pedagogical medicine must scale dynamically as students cling to each newly won concept.',
      },
      {
        stepNumber: 4,
        label: 'Three-Level Escalator & Poyé Xianzhèng',
        thinkerOrText: 'Jizang, *Sanlun Xuanyi* & *Erdi yi*',
        claim: 'Each level turns the previous Ultimate into Conventional until all duality collapses into *wusuode* (non-acquisition), where refuting falsehood *is* truth (*poyé xianzhèng*).',
        transitionWhy: 'How then does Sanlun account for the *Nirvāṇa Sūtra*’s pervasive doctrine of Buddha-nature?',
      },
      {
        stepNumber: 5,
        label: 'Middle Way Buddha-Nature',
        thinkerOrText: 'Jizang, *Dasheng Xuanlun* Ch. 3 (*Foxing yi*)',
        claim: 'Rejects ten substantialist definitions of *foxing* and identifies True Cause Buddha-nature with the *Neither-True-Nor-Conventional Middle Way* (*fei zhen fei su*).',
        transitionWhy: 'Demonstrates that Mādhyamika deconstruction can integrate *Tathāgatagarbha* language without slipping into *ātman*.',
      },
    ],
  },
  {
    id: 'chain-tiantai-huisi-to-zhili',
    title: 'Tiantai’s Lineage Arc: Huisi → Zhiyi → Zhanran → Siming Zhili',
    subfield: 'tiantai-philosophy-zhiyi',
    arcSummary:
      'Traces Tiantai from Nanyue Huisi’s *Lotus* practice and Zhiyi’s *Threefold Truth* and *Liuji* safeguards to Zhanran’s insentient Buddha-nature and Zhili’s Song *Shanjia* defense of *xing’e*.',
    synthesisTakeaway:
      'Across five centuries, orthodox Tiantai consistently defended concrete phenomenal immanence (*wangxin*, *wuqing*, *xing’e*) against transcendent pure-mind idealism.',
    linkedConceptIds: [
      'huisi-liting-and-fahuajing',
      'zhiyi-threefold-truth',
      'tiantai-liuji-stages',
      'zhanran-wuqing-youxing',
      'xingju-vs-xingqi',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Lotus Samādhi & Mofa Urgency',
        thinkerOrText: 'Nanyue Huisi, *Fahua Jing Anlexing Yi* (T1926)',
        claim: 'Unites devoted *Lotus* repentance (*youxiang*) with formless non-dual contemplation (*wuxiang*) in response to *mofa* anxieties.',
        transitionWhy: 'Zhiyi systematized Huisi’s contemplative breakthrough using Kumārajīva’s Mādhyamika architecture.',
      },
      {
        stepNumber: 2,
        label: 'Symmetrical Sandi & Yinian Sanqian',
        thinkerOrText: 'Zhiyi & Guanding, *Mohe Zhiguan* & *Fahua Xuanyi*',
        claim: 'Establishes *yuanrong sandi* (*kong ≡ jia ≡ zhong*), *yinian sanqian*, and *shisheng guanfa* contemplation of the ordinary mind.',
        transitionWhy: 'Claiming ordinary minds entail Buddhahood risked antinomian laziness, requiring strict soteriological calibration.',
      },
      {
        stepNumber: 3,
        label: 'Six Identities Safeguard',
        thinkerOrText: 'Zhiyi, *Liuji Fo* (*Mohe Zhiguan* fasc. 1b)',
        claim: 'Balances innate ontological equality (*liji*) with five progressive stages of study, practice, and realization up to *jiujingji*.',
        transitionWhy: 'Tang-era debates with Huayan and Chan pushed Tiantai to clarify whether insentient matter also shares *yinian sanqian*.',
      },
      {
        stepNumber: 4,
        label: 'Buddha-Nature of Tiles & Grass',
        thinkerOrText: 'Zhanran, *Jin’gang Pi* (T1932)',
        claim: 'Proves insentient objects (*wuqing*) possess *foxing* because non-dual *dharmatā* encompasses the physical environment without exclusion.',
        transitionWhy: 'Later Song Tiantai monks (*Shanwai*) nonetheless drifted toward Zongmi’s Huayan-style pure "True Mind" (*zhenxin*).',
      },
      {
        stepNumber: 5,
        label: 'Shanjia Defense of Xing’e',
        thinkerOrText: 'Siming Zhili, *Shi Bu’er Men Zhiyao Chao* (T1928)',
        claim: 'Defends *xingju* and *xing’e* (inherent evil in nature, eradicated in cultivation *xiu’e*), anchoring Tiantai contemplation in the concrete deluded thought-moment (*wangxin*).',
        transitionWhy: 'Secured *Shanjia* orthodoxy for East Asian Tiantai and Japanese Tendai.',
      },
    ],
  },
  {
    id: 'chain-huayan-dushun-to-zongmi',
    title: 'Huayan Cosmology: From Southern Dilun and Dushun to Fazang and Zongmi',
    subfield: 'huayan-totalistic-cosmology',
    arcSummary:
      'Follows the maturation of Huayan totalism from 6th-century *Dilun* pure-mind roots and Dushun’s *Fajie Guanmen* through Fazang’s *Golden Lion* and *Ten Mysterious Gates* to Chengguan and Zongmi.',
    synthesisTakeaway:
      'Huayan is neither poetic vagueness nor Vedāntic monism: it fuses *Abhidharma* causal analysis, *Madhyamaka* emptiness, and *Avataṃsaka* *shishi wu’ai* before converging with Tang Chan.',
    linkedConceptIds: [
      'dilun-north-south-split',
      'dushun-fajie-guanmen',
      'fazang-fourfold-dharmadhatu',
      'fazang-ten-mysterious-gates',
      'zongmi-three-chan-three-teachings',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Southern Dilun Matrix',
        thinkerOrText: 'Ratnamati, Huiguang & Jingying Huiyuan (6th c.)',
        claim: 'Identifies pure *tathatā* as the dynamic ground generating all dharmas (*zhenru yuanqi*), seeding *xingqi* thought.',
        transitionWhy: 'Dushun transformed this intuition into a structured three-stage contemplative dialectic.',
      },
      {
        stepNumber: 2,
        label: 'Dushun’s Three Contemplations',
        thinkerOrText: 'Dushun, *Huayan Fajie Guanmen*',
        claim: 'Moves from *True Emptiness* (*zhenkong*) through *Lishi wu’ai* to *All-Pervading Inclusion* (*zhoubian hanrong*).',
        transitionWhy: 'Zhiyan formalized *zhoubian hanrong* into the *Old Ten Mysterious Gates* and *Six Characteristics*.',
      },
      {
        stepNumber: 3,
        label: 'Fazang’s Logical & Mereological Proofs',
        thinkerOrText: 'Fazang, *Wujiao zhang* (T1866) & *Jinshizi zhang* (T1880)',
        claim: 'Proves *shishi wu’ai* via *xiangji/xiangru*, *liuxiang* (rafter/house), *liuyin yi* causation, and the Hall of Mirrors (*Indra’s Net*).',
        transitionWhy: 'Later Tang political shifts and Chan’s rise prompted Chengguan to tighten the link between *Fourfold Dharmadhātu* and Mind.',
      },
      {
        stepNumber: 4,
        label: 'Chengguan’s One-Mind Dharmadhātu',
        thinkerOrText: 'Chengguan, *Huayan Fajie Xuanjing* (T1883)',
        claim: 'Systematizes the *Fourfold Dharmadhātu* (*sifajie*) under the unifying *One True Dharmadhātu Mind* (*yixin*), engaging Chan lineages directly.',
        transitionWhy: 'Chengguan’s disciple Zongmi turned this convergence into a systematic scriptural–meditative unification.',
      },
      {
        stepNumber: 5,
        label: 'Zongmi’s Jiaocan Yizhi Synthesis',
        thinkerOrText: 'Guifeng Zongmi, *Chanyuan Zhuquanji Duxu* & *Yuanrenlun*',
        claim: 'Correlates Huayan–Tathāgatagarbha doctrine with Heze Chan’s *lingzhi* awareness, uniting scholastic *jiao* and contemplative *chan*.',
        transitionWhy: 'Defined the dominant East Asian Huayan–Chan synthesis inherited by Korean *Seon* (Chinul) and late imperial China.',
      },
    ],
  },
  {
    id: 'chain-pureland-elite-to-dual-practice',
    title: 'Pure Land Evolution: From Mount Lu Visualization to Song Dual Practice',
    subfield: 'pure-land-jingtu',
    arcSummary:
      'Tracks the transformation of Chinese Pure Land from elite *Pratyutpanna* samādhi through Tanluan’s *tali* ontology, Daochuo’s *mofa* diagnosis, and Shandao’s vocal *nianfo* to Yongming Yanshou’s *Chanjing Shuangxiu*.',
    synthesisTakeaway:
      'Chinese Pure Land branched into two enduring legacies: Shandao’s exclusive *tali* vocal *nianfo* (decisive for Japan) and Yanshou’s *Chan–Pure Land* harmonization (normative in China).',
    linkedConceptIds: [
      'tanluan-zili-tali',
      'tanluan-birth-of-nonbirth',
      'daochuo-mofa-two-gates',
      'shandao-nianfo-three-minds',
      'ci-min-and-yongming-chan-pureland',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Huiyuan’s Contemplative Brotherhood',
        thinkerOrText: 'Lushan Huiyuan (402 CE White Lotus Society)',
        claim: 'Practitioners cultivate elite *guanxiang* samādhi to behold Amitābha directly and vow rebirth in Sukhāvatī.',
        transitionWhy: 'Left unanswered how non-monastic or non-virtuoso beings could attain Pure Land liberation.',
      },
      {
        stepNumber: 2,
        label: 'Tanluan’s Non-Dual Tariki',
        thinkerOrText: 'Tanluan, *Wangshenglun zhu* (T1819)',
        claim: 'Grounds *tali* (Amitābha’s 18th Vow) in Mādhyamika emptiness: rebirth in unconditioned Sukhāvatī is *wusheng zhi sheng* plus compassionate *huanxiang* return.',
        transitionWhy: 'Needed a historical-sociological warrant explaining why *tali* should replace *zili* for the masses.',
      },
      {
        stepNumber: 3,
        label: 'Daochuo’s Mofa Threshold',
        thinkerOrText: 'Daochuo, *Anleji* (T1958)',
        claim: 'Declares the era *mofa*, dividing all paths into the near-impassable *Shengdaomen* and the universally accessible *Jingtumen*.',
        transitionWhy: 'Required a precise textual reading of the *Contemplation Sūtra* to authorize ordinary recitation.',
      },
      {
        stepNumber: 4,
        label: 'Shandao’s Oral Chengming Orthodoxy',
        thinkerOrText: 'Shandao, *Guan Wuliangshoufo jing shu* (T1753)',
        claim: 'Identifies vocal *chengming nianfo* as *zhengdingye*, anchored in *Sanxin* (including *erzhong shenxin*) for *fanfu* beings.',
        transitionWhy: 'Post-Tang Chan hegemony challenged literal Western Pure Land devotion with *Weixin Jingtu* ("Mind-Only Pure Land").',
      },
      {
        stepNumber: 5,
        label: 'Yongming Yanshou’s Dual Practice',
        thinkerOrText: 'Yongming Yanshou, *Wanshan Tonggui Ji* (T2017)',
        claim: 'Harmonizes *Huayan/Chan* Mind-Only insight with vocal *nianfo* vows (*chanjing shuangxiu*), forging late imperial China’s dominant synthesis.',
        transitionWhy: 'Established dual Chan–Pure Land practice across Ming–Qing monasteries, diverging from Japanese single-practice *Jōdo*.',
      },
    ],
  },
  {
    id: 'chain-confucian-apologetics-to-lixue',
    title: 'Cross-Tradition Polemics: Mouzi & Huiyuan to Han Yu, Qisong & Cheng–Zhu Lixue',
    subfield: 'buddhist-confucian-daoist-debates',
    arcSummary:
      'Maps a millennium of philosophical friction and synthesis between Buddhism, Confucianism, and Daoism—spanning filiality, soul-materialism, *Huahu* origin myths, imperial persecutions, and Neo-Confucian metaphysics.',
    synthesisTakeaway:
      'Confucian and Daoist critiques did not merely threaten Buddhism politically; they forced Chinese Buddhists to articulate new doctrines of statecraft, ethics, and cosmology that ironically shaped Song Neo-Confucianism itself.',
    linkedConceptIds: [
      'mouzi-lihuolun-apologetics',
      'huiyuan-shamen-bujing',
      'shenmie-vs-shenbumie',
      'han-yu-anti-buddhist-polemic',
      'qisong-fujiao-bian',
      'song-neo-confucian-synthesis',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Early Filiality & Quan Defenses',
        thinkerOrText: '*Mouzi Lihuolun* (in *Hongming ji*, T2102)',
        claim: 'Justifies tonsure and celibacy via Confucian *quan* (situational moral discretion) and sage-universality beyond Zhou borders.',
        transitionWhy: 'As the *saṅgha* grew into an autonomous political estate, court regents demanded monks bow to the emperor.',
      },
      {
        stepNumber: 2,
        label: 'Monastic Autonomy & Shenbumie',
        thinkerOrText: 'Huiyuan, *Shamen bujing wangzhe lun* (404 CE)',
        claim: 'Separates lay civic obedience from transcendent *śramaṇa* autonomy while defending rebirth via an imperishable spirit (*shenbumie*).',
        transitionWhy: 'That quasi-dualistic *shenbumie* left Buddhism exposed to naturalist materialist counterattack.',
      },
      {
        stepNumber: 3,
        label: 'Fan Zhen’s Materialist Attack & Huahu Wars',
        thinkerOrText: 'Fan Zhen (*Shenmie lun*) & Wang Fu (*Huahu jing*)',
        claim: 'Fan Zhen reduces spirit to bodily function (knife/sharpness), while Daoists claim Śākyamuni was merely Laozi taming barbarians.',
        transitionWhy: 'By mid-Tang, economic resentment and cultural nativism fused into a Confucian ideological offensive.',
      },
      {
        stepNumber: 4,
        label: 'Han Yu’s Polemic & Huichang Crisis',
        thinkerOrText: 'Han Yu (*Yuan Dao*, *Lun Fogu biao*) & Emperor Wuzong (845 CE)',
        claim: 'Denounces Buddhism as anti-social foreign superstition, culminating in mass temple confiscations and laicizations.',
        transitionWhy: 'Post-Tang Buddhists had to win over *Song guwen* Confucian literati on shared moral grounds.',
      },
      {
        stepNumber: 5,
        label: 'Qisong’s Alliance & Cheng–Zhu Turn',
        thinkerOrText: 'Qisong (*Fujiao Bian*) vs. Cheng Yi & Zhu Xi (*Zhuzi Yulei*)',
        claim: 'Qisong aligns Five Precepts with Five Constants, yet Cheng–Zhu Neo-Confucians absorb Huayan *li/shi* metaphysics while condemning Buddhist *kong* and monasticism.',
        transitionWhy: 'Locked in the classic late-imperial *Sanjiao* tension of moral rivalry alongside shared *li* vocabulary.',
      },
    ],
  },
  {
    id: 'chain-weishi-vs-tathagatagarbha',
    title: 'The Tang Mind-Schism: Dilun/Shelun & Qixinlun vs. Xuanzang’s Weishi',
    subfield: 'weishi-and-xingqi-debates',
    arcSummary:
      'Traces how China received Yogācāra through three distinct waves (*Dilun*, *Shelun*, *Weishi*) and why Xuanzang’s orthodox Dharmapāla system collided with the *Awakening of Faith* and *Tathāgatagarbha* *xingqi*.',
    synthesisTakeaway:
      'The decisive fault-line in Tang scholasticism was not *mind vs. matter*, but whether unconditioned *tathatā* actively accords with conditions (*suiyuan*) for universal Buddhahood or remains strictly inert above *ālayavijñāna* seeds.',
    linkedConceptIds: [
      'dilun-north-south-split',
      'paramartha-sinification-bridge',
      'dasheng-qixinlun-yixin-ermen',
      'cheng-weishi-lun-orthodoxy',
      'weishi-five-gotras-debate',
      'woncheuk-vs-kuiji-weishi',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Sixth-Century Dilun Split',
        thinkerOrText: 'Ratnamati (Southern *Dilun*) vs. Bodhiruci (Northern *Dilun*)',
        claim: 'Divides over whether the 8th *ālayavijñāna* is pure *tathatā* generating dharmas or a defiled conditioned storehouse.',
        transitionWhy: 'Paramārtha’s arrival offered a mediating nine-consciousness model.',
      },
      {
        stepNumber: 2,
        label: 'Paramārtha & The Awakening of Faith',
        thinkerOrText: 'Paramārtha (*Shelun*) & *Dasheng Qixinlun* (T1666)',
        claim: 'Proposes a ninth *amalavijñāna* and *yixin ermen*, allowing Suchness itself to internally perfume ignorance (*zhenru neixun*).',
        transitionWhy: 'Conflicting *Dilun/Shelun* manuscripts motivated Xuanzang’s arduous journey to Nālandā.',
      },
      {
        stepNumber: 3,
        label: 'Xuanzang & Kuiji’s Weishi Counter-Reformation',
        thinkerOrText: 'Xuanzang & Kuiji, *Cheng Weishi Lun* (T1585)',
        claim: 'Enforces Dharmapāla’s 8-consciousness, *sifen* cognition, inert *tathatā* (*bu suiyuan*), and *Five Gotras* (*agotra* exclusion).',
        transitionWhy: 'Excluding *agotra* beings from Buddhahood ignited fierce backlash inside and outside Xuanzang’s own circle.',
      },
      {
        stepNumber: 4,
        label: 'Internal & Ekayāna Pushback',
        thinkerOrText: 'Woncheuk (*Jie Shenmijing Shu*) & Fabao (*Yicheng Foxing Lun*)',
        claim: 'Woncheuk softens *Weishi* toward Paramārtha and *Ekayāna*, while Fabao attacks *wu zhongxing* from *Nirvāṇa* universalism.',
        transitionWhy: 'Fazang seized this philosophical opening to subordinate *Weishi* inside Huayan’s *panjiao*.',
      },
      {
        stepNumber: 5,
        label: 'Huayan’s Zhenru Suiyuan Victory',
        thinkerOrText: 'Fazang (*Wujiao zhang* Ch. 9) & Zongmi (*Yuanrenlun*)',
        claim: 'Reinterprets *pariniṣpanna* as both *bubian* and *suiyuan*, demoting *Weishi* to *Elementary Mahāyāna* (*shijiao*) below *Qixinlun* and *Avataṃsaka*.',
        transitionWhy: 'Explains why *Faxiang/Weishi* faded in Tang China (though flourishing in Japan’s *Hossō* and influencing Tibet via Woncheuk) while *xingqi/xingju* triumphed.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-sengzhao-buzhenkong',
    title: 'Sengzhao’s Refutation of Xinwu, Jise, and Benwu in Buzhenkong Lun',
    subfield: 'sanlun-three-treatise',
    proponent: 'Sengzhao (僧肇)',
    sourceWork: 'Buzhenkong lun 不真空論 (Zhaolun, T1858.45.152a–153a)',
    premises: [
      'P1: Every true Mādhyamika account of emptiness (*śūnyatā*) must show how phenomena neither inherently exist (*feiyou*) nor utterly cease to appear (*feiwu*).',
      'P2: The *Xinwu* ("Nonbeing of Mind") school only stills subjective thoughts toward external objects, leaving external things implicitly real—hence failing to empty objects.',
      'P3: The *Jise* ("Emptiness as Form") school asserts form lacks self-nature yet speaks as if form needs a distinct property of emptiness, failing to show why form *as such* is empty.',
      'P4: The *Benwu* ("Original Nonbeing") school treats nonbeing (*wu*) as a hidden metaphysical substrate underlying being (*you*), reifying nothingness into a rival entity.',
    ],
    bridgeRule:
      'Dependently arisen things are "not truly real" (*buzhen*), and to be "not truly real" *just is* to be empty (*kong*)—requiring neither mental blanking nor a void substrate.',
    conclusion:
      'All three early Chinese *Prajñā* schools err by splitting reality into mind vs. object or being vs. nonbeing; genuine emptiness means phenomena exist conventionally while lacking self-nature (*buzhenkong*).',
    steelmanVersion:
      'Sengzhao diagnoses three recurring semantic traps in interpreting emptiness: subjective quietism (*Xinwu*), crypto-dualism of form and emptiness (*Jise*), and negative-substrate essentialism (*Benwu*).',
    classicObjection:
      'If *Jise* already says "matter itself is empty," isn’t Sengzhao splitting hairs against Zhi Dun?',
    counterReply:
      'Sengzhao credits Zhi Dun for recognizing matter lacks self-nature, yet critiques *Jise*’s phrasing ("matter is empty *because* it does not make itself matter") for still implying a subtle separation between matter’s appearance and its emptiness rather than equating dependent unreality (*buzhen*) directly with emptiness.',
    seminarDebateMove:
      'Ask students to diagnose modern mindfulness clichés ("empty your mind of thoughts") using Sengzhao’s critique of *Xinwu*: blanking the mind while assuming external objects remain solid is *Xinwu*, not *śūnyatā*!',
    teachingAnalogy:
      'Understanding a rainbow: you do not close your eyes (*Xinwu*), peel away "rainbow-ness" to find invisible air (*Jise*), or posit an invisible dark rainbow-womb (*Benwu*)—the shimmering arc itself is unsubstantial optical appearance (*buzhenkong*).',
  },
  {
    id: 'arg-sengzhao-borewuzhi',
    title: 'Sengzhao’s Proof That Prajñā Illuminates All Precisely by Having No Knowing (Wuzhi er Wubuzhi)',
    subfield: 'sanlun-three-treatise',
    proponent: 'Sengzhao (僧肇)',
    sourceWork: 'Borewuzhi lun 般若無知論 (Zhaolun, T1858.45.153a–154c)',
    premises: [
      'P1: Ordinary knowing (*youzhi*) functions only by grasping fixed marks (*quxiang*) and positing a subject–object split between knower and known.',
      'P2: Ultimate truth (*shixiang* / *śūnyatā*) is markless (*wuxiang*); any cognition that grasps fixed marks necessarily misses *shixiang*.',
      'P3: *Prajñā* (*shengzhi*, sage-wisdom) completely relinquishes mark-grasping and objectification—therefore it has "no knowing" (*wuzhi*) in the dualistic sense.',
      'P4: Precisely because *prajñā* harbors no distorting conceptual bias or objectifying boundary, it responds unobstructedly to every dependent phenomenon (*wubuzhi*).',
    ],
    bridgeRule:
      'Non-duality of *ti* (non-knowing essence) and *yong* (universal illumination): emptiness of grasping is the positive condition of flawless mirror-like clarity.',
    conclusion:
      'Sage-wisdom is simultaneously *wuzhi* ("knowing nothing" conceptually) and *wubuzhi* ("nothing un-illuminated" responsively), without self-contradiction.',
    steelmanVersion:
      'Sengzhao is distinguishing *representational/conceptual cognition* (*youzhi*, which filters reality through reified concepts) from *non-dual responsive awareness* (*prajñā*), showing why negating the former enables the perfection of the latter.',
    classicObjection:
      'Raised by Mount Lu’s Liu Yimin: if the sage’s wisdom is *wuzhi* ("without knowing"), how does the sage differ from insentient wood or stone (*mushi*), which also lack conceptual knowing?',
    counterReply:
      'Sengzhao replies that wood and stone lack *both* conceptual grasping *and* luminous responsiveness—they are dead objects incapable of illuminating truth—whereas *prajñā* is *empty yet radiantly discerning* (*xu er youzhao*), perceiving provisional distinctions (*sudi*) without reifying them.',
    seminarDebateMove:
      'Trace Liu Yimin’s "wood-and-stone" objection forward into Tang Chan: it is the exact philosophical ancestor of Zongmi and Shenhui’s defense of *wunian* ("no-thought") against quietist blankness!',
    teachingAnalogy:
      'A clear glass lens vs. a brick: neither has "opinions" about the scene (*wuzhi*), yet a brick blocks every ray of light while a clean lens transmits the entire landscape faithfully (*wubuzhi*).',
  },
  {
    id: 'arg-jizang-yuedi-erdi',
    title: 'Jizang’s Argument That the Two Truths Are Pedagogical Principles (Yuedi), Not Ontological Realms (Jingdi)',
    subfield: 'sanlun-three-treatise',
    proponent: 'Jizang (吉藏)',
    sourceWork: 'Erdi yi 二諦義 (T1854.45.77c–79a)',
    premises: [
      'P1: Earlier *Satyasiddhi* (*Chengshi*) and Abhidharma exegetes treat *sudi* (conventional) and *zhendi* (ultimate) as two distinct *jingdi*—two objective realms or sets of things.',
      'P2: If Ultimate Truth were an objective realm/entity (*jing*) standing over against a knowing subject, then knowing it would perpetuate subject–object duality and acquisitive clinging (*yousuode*).',
      'P3: In Nāgārjuna’s *Mūlamadhyamakakārikā*, the Buddha teaches Two Truths solely to dismantle beings’ dualistic attachments to eternalism (*you*) and nihilism (*wu*).',
      'P4: Any device designed purely to cure clinging dissolves once the clinging ceases, rather than remaining as a permanent metaphysical furniture-set.',
    ],
    bridgeRule:
      'Hermeneutical pragmatism of *yuedi* ("teaching-truth"): truth-distinctions belong to liberating speech (*yanjiao*), not to reified ontological layers.',
    conclusion:
      'The Two Truths are strictly *yuedi* (pedagogical principles for freeing beings), never *jingdi* (two ontological realms); once *yousuode* ceases, even the duality of "Two Truths" is relinquished.',
    steelmanVersion:
      'Jizang gives a semantic-pragmatic resolution to the Two Truths paradox: *saṃvṛti* and *paramārtha* are not two metaphysical tiers of reality, but two corrective communicative stances aimed at curing conceptual reification.',
    classicObjection:
      'If Two Truths are merely *yuedi* (pedagogical speech) and not real *jingdi* (ontological truths), doesn’t Jizang reduce Buddhist truth to arbitrary rhetoric with no grounding in reality?',
    counterReply:
      'Jizang anticipates this in *Erdi yi*: *yuedi* does not mean "arbitrary fiction"; it is grounded in *bu’er zhongdao* (the non-dual Middle Way of dependent origination), which simply refuses to be packaged as a static object (*jing*) alongside conventional things. Reality *is* non-dual—calling it "Two Truths" is the pedagogical skillful means.',
    seminarDebateMove:
      'Contrast Jizang’s *yuedi* directly with Tibetan Svātantrika/Prāsaṅgika debates over *gzhi* (basis of division) of the Two Truths to show Chinese *Sanlun*’s ultra-anti-reification stance.',
    teachingAnalogy:
      'Calling a highway "eastbound" and "westbound" for travelers: the road itself has no two separate metaphysical substances inside the asphalt; the labels exist strictly to orient drivers (*yuedi*).',
  },
  {
    id: 'arg-zhanran-wuqing-youxing',
    title: 'Zhanran’s Non-Dualist Proof That Insentient Beings Possess Buddha-Nature (Wuqing Youxing)',
    subfield: 'tiantai-philosophy-zhiyi',
    proponent: 'Zhanran (湛然)',
    sourceWork: 'Jin’gang Pi 金剛錍 (The Diamond Scalpel; T1932.46.781a–786b)',
    premises: [
      'P1: In the Mahāyāna *Nirvāṇa* and *Avataṃsaka* sūtras, Buddha-nature (*foxing*) is identified with ultimate Suchness (*zhenru* / *dharmatā*), which is all-pervading and indivisible (*wubuzai*).',
      'P2: Zhiyi’s *yinian sanqian* explicitly includes all three domains (*san shijian*): five aggregates, sentient beings, and the insentient physical environment (*guotu shijian*).',
      'P3: If insentient things (grass, trees, tiles, pebbles) lacked Buddha-nature while sentient minds possessed it, Suchness (*zhenru*) would be spatially/ontologically partitioned into Buddha-bearing and non-Buddha-bearing halves.',
      'P4: A partitioned Suchness would contradict non-duality (*bu’er*) and reduce *dharmatā* to a finite conditioned attribute.',
    ],
    bridgeRule:
      'Totalistic non-duality of *dharmatā*: whatever has no external boundary cannot exclude physical phenomena from its essence (*foxing*).',
    conclusion:
      'Therefore, insentient things (*wuqing*) genuinely possess Buddha-nature (*wuqing youxing*), without requiring them to possess sentient sense-organs or karmic consciousness.',
    steelmanVersion:
      'Zhanran is not claiming rocks feel pain or take bodhisattva vows; he is proving that if Buddha-nature equals *dharmatā* (the emptiness/interdependence of all dharmas), restricting Buddha-nature solely to biological nervous systems smuggles in a Cartesian mind-matter dualism.',
    classicObjection:
      'Does *wuqing youxing* imply that pebbles practice meditation, accumulate merit, and walk around preaching sūtras, contradicting traditional Buddhism’s distinction between *sattva* (sentient) and *bhājana-loka* (receptacle world)?',
    counterReply:
      'In *Jin’gang Pi*, Zhanran draws an explicit distinction between *foxing* (Buddha-nature as non-dual Suchness) and *xinzhi* / *youqing* (karmic sentience and volitional practice): pebbles do not cultivate *śīla* or experience rebirth, yet when a practitioner awakens, the entire *yinian sanqian* environment shines forth as non-dual *dharmakāya*—"one speck of dust contains the Dharma-realm."',
    seminarDebateMove:
      'Show how Zhanran’s distinction between *foxing* (ontological Suchness) and *youqing* (sentient cognition) prevents *wuqing youxing* from collapsing into naive animism.',
    teachingAnalogy:
      'Electricity in a studio vs. speakers and microphones: only the microphone records sound (*sentience*), yet the copper wiring, walls, and stage floor are equally part of the unified electromagnetic field (*dharmatā*).',
  },
  {
    id: 'arg-fazang-liuxiang-rafter',
    title: 'Fazang’s Rafter-and-House Proof of the Six Characteristics (Liuxiang)',
    subfield: 'huayan-totalistic-cosmology',
    proponent: 'Fazang (法藏)',
    sourceWork: 'Huayan Wujiao zhang Ch. 10 (T1866.45.507c–509a)',
    premises: [
      'P1: Take a wooden house (*zong*, Universality/Whole) composed of rafters, beams, and tiles (*bie*, Particularity/Parts).',
      'P2: If you remove every rafter, no house remains—meaning the rafter *already is* the house (*tong*, Identity) rather than an alien piece tacked onto a pre-existing whole.',
      'P3: Conversely, if the rafter abandoned its distinct shape and merged indistinguishably with roof-tiles (*huai* lacking), no structured house could stand—meaning the whole requires distinct parts (*yi*, Difference; *huai*, Distinctness).',
      'P4: Only because each part remains functionally itself (*huai*) while wholly serving the totality (*cheng*) do Whole and Parts arise together simultaneously.',
    ],
    bridgeRule:
      'Mutual dependence of mereological poles (*yuanrong*): Universality (*zong*), Identity (*tong*), and Integration (*cheng*) cannot exist without Particularity (*bie*), Difference (*yi*), and Distinctness (*huai*).',
    conclusion:
      'Every phenomenon embodies all Six Characteristics simultaneously, proving Huayan holism preserves particular individuality rather than dissolving parts into a featureless blob.',
    steelmanVersion:
      'Fazang offers an anti-reductionist mereology: the Whole is neither over-and-above the Parts (Platonic holism) nor reducible to isolated Parts (atomism); Whole and Part are two symmetrical descriptions of one relational nexus.',
    classicObjection:
      'If one rafter *is* the house (*tong*), doesn’t a single rafter lying alone in a lumberyard count as a whole house—which is absurd?',
    counterReply:
      'Fazang explicitly answers this in *Wujiao zhang*: a rafter lying alone in a lumberyard is *not* yet a "rafter" (*chuan*)—it is merely raw timber! It only becomes a *rafter* in relation to beams, tiles, and the house (*daiyuan*), so the moment it *is* a rafter, the house is already co-present (*cheng* and *tong*).',
    seminarDebateMove:
      'Deploy Fazang’s lumberyard counter-example ("alone in the yard it isn’t a *rafter*, just wood")—students immediately grasp why *relational identity* (*xiangji*) is not brute physical equivalence.',
    teachingAnalogy:
      'A chess bishop: sitting in a plastic bag, it is just carved wood; the moment it functions as a *bishop*, the entire 64-square board, rules, and opposing king are structurally co-present.',
  },
  {
    id: 'arg-tanluan-wusheng-birth',
    title: 'Tanluan’s Mādhyamika Proof That Birth in Sukhāvatī Is Non-Birth (Wusheng Zhi Sheng)',
    subfield: 'pure-land-jingtu',
    proponent: 'Tanluan (曇鸞)',
    sourceWork: 'Wangshenglun zhu 往生論註 (T1819.40.827b, 838c–844a)',
    premises: [
      'P1: An Indian/Mādhyamika critic objects that desiring "birth" (*wangsheng*) in a Pure Land is just subtle craving for conditioned existence (*bhava*), violating Nāgārjuna’s *anutpāda* ("non-arising").',
      'P2: Conditioned rebirth (*saṃsāra*) arises from ignorant self-clinging (*zili* ego-karma) within the triple world (*tridhātu*).',
      'P3: Amitābha’s Sukhāvatī is NOT a conditioned triple-world reward; it is the unconditioned (*wuwei*) *dharmakāya* manifestation (*shixiang shen*) of Dharmākara’s Vow grounded in *śūnyatā*.',
      'P4: Therefore, entering Sukhāvatī through *tali* surrenders ego-based *zili* and unites the practitioner with unconditioned *dharmatā*, realizing *anutpattikadharmakṣānti*.',
    ],
    bridgeRule:
      'Non-dual *upāya* of unconditioned vows: conventional "going to birth" (*wangsheng*) in an unconditioned field *is* ultimate "non-birth" (*wusheng*).',
    conclusion:
      'Seeking birth in Sukhāvatī via *tali* does not contradict *śūnyatā*; rather, "birth there is non-birth" (*wusheng zhi sheng*), purifying karmic delusion while motivating bodhisattva return (*huanxiang*).',
    steelmanVersion:
      'Tanluan shows that *tali* Pure Land practice is a Mādhyamika antidote to egoism: the practitioner stops hoarding self-powered merit and aligns conventionally with an unconditioned *dharmatā*-field.',
    classicObjection:
      'If Sukhāvatī is unconditioned *dharmatā* (*wusheng*), why speak of traveling westward, lotus flowers, or reciting a name at all?',
    counterReply:
      'Following Vasubandhu’s *Five Gates of Mindfulness* (*wunianmen*), Tanluan replies that ordinary deluded beings cannot jump straight into formless *wuwei* without provisional forms (*youxiang*); Amitābha’s adorned Pure Land is *dharmatā* appearing skillfully in provisional form so beings can cross over *into* non-birth.',
    seminarDebateMove:
      'Ask students: "Why did Tanluan title his key paradox *wusheng zhi sheng* (‘birth of non-birth’) rather than calling Sukhāvatī a literal heaven?" It anchors Pure Land squarely inside Nāgārjuna’s Two Truths!',
    teachingAnalogy:
      'Dreaming of an alarm clock inside a nightmare: the clock appears *within* the dream’s imagery (*wangsheng*), yet its sole function is to wake you up out of dreaming altogether (*wusheng*).',
  },
  {
    id: 'arg-huiyuan-shamen-bujing',
    title: 'Huiyuan’s Apologetic Proof That Renunciant Monks Serve Both Filial Piety and State Order',
    subfield: 'buddhist-confucian-daoist-debates',
    proponent: 'Lushan Huiyuan (廬山慧遠)',
    sourceWork: 'Shamen bujing wangzhe lun 沙門不敬王者論 (404 CE; Hongming ji T2102)',
    premises: [
      'P1: Regent Huan Xuan argues that because the emperor sustains life alongside Heaven and Earth, monks who accept imperial shelter must bow to the throne and uphold filial family rituals (*li*).',
      'P2: Huiyuan distinguishes lay householders (*zaijia*, who remain within worldly cosmic-social obligations and must honor king and parents) from ordained *śramaṇas* (*chujia*, who step outside the cycle of birth-and-death).',
      'P3: If a *śramaṇa* achieves liberation from *saṃsāra*, the resulting spiritual merit radiates universally to ancestors, subjects, and ruler—accomplishing deeper cosmic harmony than outward bowing could ever achieve.',
      'P4: Forcing a *śramaṇa* to bow reduces a transcendent path-bearer to a mundane court official, destroying the very spiritual efficacy the state hopes to benefit from.',
    ],
    bridgeRule:
      'Transcendent utility fulfills immanent ethics: "turning one’s back on mundane affairs (*wei*) yet harmonizing with ultimate ends (*shun*)."',
    conclusion:
      'Monks do not bow before kings not out of arrogance or treason, but to preserve the transcendent spiritual independence through which Buddhism blesses family and state alike.',
    steelmanVersion:
      'Huiyuan pioneers a two-tier church–state settlement: lay Buddhists owe full civic-filial obedience to the throne, while monastic autonomy is protected because spiritual transcendence indirectly legitimates and blesses cosmic-political order.',
    classicObjection:
      'Isn’t Huiyuan’s argument politically naive—what prevents tax-evaders or rebels from taking tonsure simply to escape imperial corvée and bow-rituals?',
    counterReply:
      'In his own Mount Lu community and correspondence, Huiyuan acknowledged strict monastic self-discipline (*Vinaya*) as the prerequisite of exemption: only genuine *śramaṇas* pursuing liberation deserve autonomy, whereas corrupt clerics forfeit the moral ground of *chujia*—a concession Tang emperors later used to justify ordination exams and purges.',
    seminarDebateMove:
      'Compare Huiyuan’s 404 CE victory over Huan Xuan in the South with Northern Wei’s Faguo ("the Emperor is the living Tathāgata") in the North to illustrate the *Southern autonomy vs. Northern caesaropapism* split!',
    teachingAnalogy:
      'Exempting an independent Supreme Court or university hospital from partisan salutes: not because they are disloyal citizens, but because their impartiality is the exact reason their service benefits the whole society.',
  },
  {
    id: 'arg-fanzhen-vs-shenbumie',
    title: 'Fan Zhen’s Knife-and-Sharpness Refutation of Shenbumie vs. Buddhist Anātman',
    subfield: 'buddhist-confucian-daoist-debates',
    proponent: 'Fan Zhen (范縝) vs. Liang Court Buddhists',
    sourceWork: 'Shenmie lun 神滅論 (c. 507 CE; Liangshu Ch. 48 & Guang Hongming ji T2103)',
    premises: [
      'P1: Early Chinese Buddhists (Huiyuan, Emperor Wu of Liang’s circle) defended karmic rebirth by arguing the spirit (*shen*) is an imperishable entity migrating across bodies like fire across firewood (*shenbumie*).',
      'P2: Fan Zhen counters that spirit (*shen*) and physical body (*xing*) are inseparable substance (*zhi*) and function (*yong*): "Body is the substance of spirit; spirit is the function of body."',
      'P3: Just as sharpness (*li*) cannot float off and slice things after a steel blade (*ren*) melts away, spirit cannot persist or transmigrate after the body decomposes.',
      'P4: Therefore, karmic survival of an imperishable spirit is physically impossible (*shenmie*).',
    ],
    bridgeRule:
      'Function (*yong*) is ontologically dependent on its material substrate (*zhi*): no blade, no sharpness; no body, no consciousness.',
    conclusion:
      'Fan Zhen dismantles *shenbumie* substance-dualism—exposing the philosophical vulnerability of Huiyuan’s early Chinese apologetic—even while missing Buddhist *anātman* causal continuity.',
    steelmanVersion:
      'Fan Zhen offers one of pre-modern world philosophy’s clearest arguments for emergent physicalism/epiphenomenalism: mental capacities are functional properties of living biological organization, not detachable ghosts.',
    classicObjection:
      'How can a mature Indian/Chinese Buddhist (*Sanlun* or *Yogācāra*) accept Fan Zhen’s rejection of an eternal ghost-soul (*shen*) without surrendering karmic rebirth?',
    counterReply:
      'Mature Buddhist philosophy (*Sengzhao*, *Jizang*, *Cheng Weishi Lun*) agrees with Fan Zhen that there is NO permanent, detachable *shen/ātman* leaping between bodies! Yet it rejects Fan Zhen’s reduction of consciousness solely to gross physical tissue: rebirth is an interdependent causal stream of conditioned *vijñāna/bīja* moments (*santāna*), not a thing (*zhi*) nor a property of flesh alone.',
    seminarDebateMove:
      'Highlight the two-front irony in class: Huiyuan’s *shenbumie* sounded too Hindu (*ātman*), while Fan Zhen’s *shenmie* sounded like Cārvāka materialism—leaving *anātman + pratītyasamutpāda* as the unstated Middle Way between both!',
    teachingAnalogy:
      'Software and a single laptop: Fan Zhen argues deleting the laptop destroys the program forever (correct if you deny cloud/causal transmission); Huiyuan imagines a ghost-programmer hovering intact outside hardware; mature Buddhism treats karma like an encrypted causal process passing data without a permanent "ghost."',
  },
  {
    id: 'arg-xuanzang-weishi-sifen',
    title: 'Dharmapāla and Kuiji’s Four-Part Cognition Proof Against Infinite Regress',
    subfield: 'weishi-and-xingqi-debates',
    proponent: 'Xuanzang (玄奘) & Kuiji (窺基)',
    sourceWork: 'Cheng Weishi Lun 成唯識論 fasc. 2 (T1585.31.10b–c)',
    premises: [
      'P1: Every cognitive event involves an appearing object-image (*xiangfen*, *nimitta-bhāga*) and a apprehending subject-aspect (*jianfen*, *darśana-bhāga*).',
      'P2: If cognition could never know itself directly (*zizhengfen*, *svasaṃvitti*), memory of having perceived something would be impossible without an endless chain of subsequent cognitions (*anavasthā* regress).',
      'P3: Dignāga’s 3-part model stops at *zizhengfen*, yet *Weishi* asks: by what epistemic criterion is *zizhengfen* itself verified as a valid cognition without requiring a separate 4th observer?',
      'P4: Dharmapāla posits a 4th functional aspect—*zheng zizhengfen* ("witnessing the self-witness")—which verifies the 3rd part while simultaneously being verified *by* the 3rd part in the very same instant.',
    ],
    bridgeRule:
      'Symmetrical mutual verification (*huwei zheng*) between Part 3 and Part 4 halts infinite regress while preserving reflexivity within a single momentary mind-event.',
    conclusion:
      'All cognition consists of four non-separate functional aspects (*sifen*), grounding *vijñaptimātra* phenomenology without needing an external object or an infinite regress of homunculi.',
    steelmanVersion:
      'Far from multiplying redundant mental entities, Dharmapāla’s 4th part completes a closed reflexive circuit inside one momentary mental act: Parts 3 and 4 mutually authenticate each other simultaneously so no Part 5 is needed.',
    classicObjection:
      'If Part 3 needs Part 4 to verify it, why doesn’t Part 4 need Part 5—isn’t mutual verification between 3 and 4 circular, or why didn’t Dignāga’s 3-part self-luminosity already suffice?',
    counterReply:
      'Kuiji explains in *Cheng Weishi Lun Shuji* that Part 1 (*xiangfen*) and Part 2 (*jianfen*) are asymmetrically oriented outward/inward, whereas Part 3 (*zizhengfen*) and Part 4 (*zheng zizhengfen*) share the identical non-dual internal nature (*tongti*): Part 3 can act as object for Part 4, and Part 4 acts as object for Part 3 simultaneously, like two lamps illuminating each other—closing the epistemic loop without circular fallacy or Part 5.',
    seminarDebateMove:
      'Compare Kuiji’s 4-part *sifen* with Nāgārjuna/Candrakīrti’s famous lamp critique (*svasaṃvedana* debate in *Madhyamakāvatāra*): Mādhyamikas reject *both* 3-part and 4-part reflexivity, showing the deep divide between *Weishi* and *Sanlun/Prāsaṅgika*!',
    teachingAnalogy:
      'Measuring fabric (Kuiji’s own *Cheng Weishi Lun* example): the fabric is *xiangfen*, the ruler is *jianfen*, the clerk’s awareness of the measurement is *zizhengfen*, and double-checking the clerk’s reading against the clerk’s own eye is *zheng zizhengfen*.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'op-geyi-xuanxue-audit',
    title: 'Xuanxue / Geyi Contamination Audit Protocol',
    subfield: 'translation-geyi-hermeneutics',
    purpose:
      'Diagnose whether an early Chinese Buddhist passage relies on *Xuanxue* Daoist substantialism (*benwu*, *shen*, *dao*) or expresses authentic Mādhyamika *śūnyatā* and *pratītyasamutpāda*.',
    steps: [
      {
        phase: 'Step 1: Inspect the Negative Term (Wu / Kong / Benwu)',
        operation:
          'Check whether "nonbeing" or "emptiness" is framed as a generative cosmic root (*ben*) producing myriad things (*mo*), or as the relational lack of intrinsic nature (*niḥsvabhāva*) within things.',
        edgeCaseFailure:
          'Assuming any occurrence of *wu* or *Laozi/Zhuangzi* phrasing proves Daoist ontology—Sengzhao famously used Daoist literary idioms to *refute* *benwu* ontology!',
      },
      {
        phase: 'Step 2: Check Mind–Object Symmetry',
        operation:
          'Test whether emptiness applies to *both* subjective cognition and external phenomena (*buzhenkong*), or merely blanks the mind while leaving external objects solid (*Xinwu* school).',
        edgeCaseFailure:
          'Confusing meditative stillness (*zhi*) with ontological *śūnyatā*.',
      },
      {
        phase: 'Step 3: Audit Translation Stratum (Pre-401 vs. Jiuyi vs. Xinyi)',
        operation:
          'Locate the text historically relative to Dao’an (*wu shiben*), Kumārajīva (*jiuyi*: *kong*, *shixiang*), Paramārtha (*Shelun*), and Xuanzang (*xinyi*: *wu zhong bufan*).',
        edgeCaseFailure:
          'Reading Tang-era *Weishi* or *Huayan* definitions back into 3rd–4th century *geyi* translations.',
      },
    ],
    workedCase: {
      scenario:
        'A 4th-century treatise states: "Before myriad forms arise, all things dwell in *Benwu* (Original Nonbeing); therefore, the sage empties his mind (*xinwu*) to return to the unmanifest root."',
      diagnosis:
        'Fails Step 1 and Step 2 simultaneously: it combines the *Benwu* school’s generative void-substrate with the *Xinwu* school’s subjective mind-blanking—precisely the twin *Xuanxue* distortions dismantled in Sengzhao’s *Buzhenkong lun*.',
    },
    applyInDebateOrTeaching:
      'Have students audit short excerpts from *Zhaolun*, Wang Bi’s *Laozi Zhu*, and *Xinwu* fragments side-by-side to separate stylistic Daoist phrasing from metaphysical *benwu* substance.',
  },
  {
    id: 'op-sanlun-tetralemma-escalator',
    title: 'Jizang’s Sanchong Erdi Dialectical Deconstruction Protocol',
    subfield: 'sanlun-three-treatise',
    purpose:
      'Apply Sanlun’s Three-Level Two Truths and *poyé xianzhèng* to detect and dissolve subtle reifications of "Emptiness," "Non-duality," or "Buddha-nature."',
    steps: [
      {
        phase: 'Step 1: Locate the Claimed "Ultimate" on the Three-Tier Ladder',
        operation:
          'Identify what the speaker treats as *zhendi* (Ultimate): e.g., "Things are empty" (Level 1), "Reality is neither being nor nonbeing" (Level 2), or "Non-duality itself is ultimate" (Level 3 threshold).',
        edgeCaseFailure:
          'Treating Level 1 ("everything is empty") as a final positive proposition instead of seeing that clinging to emptiness turns it into Level 2 *sudi*.',
      },
      {
        phase: 'Step 2: Apply the Yuedi vs. Jingdi Test',
        operation:
          'Ask whether the speaker treats the Two Truths as *jingdi* (two objective realms/entities) or *yuedi* (pedagogical therapy curing attachment).',
        edgeCaseFailure:
          'Turning *wusuode* ("non-acquisition") itself into a mystical object (*jing*) to attain.',
      },
      {
        phase: 'Step 3: Verify Poyé Xianzhèng (No Residual Thesis)',
        operation:
          'Confirm that refuting the false view leaves zero replacement dogma (*wusuode*), allowing even *Buddha-nature* (*foxing*) to be articulated solely as *fei zhen fei su zhongdao*.',
        edgeCaseFailure:
          'Concluding Sanlun is bare nihilism because it refuses to establish a replacement *svatantra* thesis.',
      },
    ],
    workedCase: {
      scenario:
        'A debater says: "Conventional objects are illusions, so I reject the conventional world and dwell purely in the Ultimate Realm of Emptiness (*zhendi jing*)."',
      diagnosis:
        'Diagnosed as *Level 1 reification* + *jingdi* fallacy: the speaker turned *zhendi* into an objective realm (*jing*) opposed to *sudi*, producing *yousuode* attachment. Jizang’s Level 2 shifts "Emptiness" into the Conventional side alongside "Being," pointing toward non-dual *wusuode*.',
    },
    applyInDebateOrTeaching:
      'Use this three-step protocol whenever a seminar student reifies *śūnyatā* into a transcendent Void-realm.',
  },
  {
    id: 'op-huayan-shishi-wuai-proof',
    title: 'Huayan Shishi Wu’ai Stepwise Verification Protocol',
    subfield: 'huayan-totalistic-cosmology',
    purpose:
      'Ensure any exposition of Huayan Indra’s Net (*shishi wu’ai*) properly grounds phenomenal interpenetration in *lishi wu’ai*, *xiangji/xiangru*, and *liuxiang* rather than collapsing into vague holism or Vedāntic monism.',
    steps: [
      {
        phase: 'Step 1: Verify the Zhenkong / Lishi Wu’ai Bridge',
        operation:
          'Confirm that particular *shi* interpenetrate ONLY because each *shi* is wholly empty of self-nature (*li* = *śūnyatā*), as established in Dushun’s *Zhenkong* contemplation and Fazang’s *Golden Lion* Sec. 2.',
        edgeCaseFailure:
          'Treating *li* as an independent Brahman-like substance existing separately from *shi*.',
      },
      {
        phase: 'Step 2: Separate Xiangji (Ti) and Xiangru (Yong)',
        operation:
          'Show both axes of interdependence: *xiangji* (mutual identity via existence/emptiness) and *xiangru* (mutual inclusion via causal potency/impotency).',
        edgeCaseFailure:
          'Collapsing *xiangji* into brute physical sameness ("this cup literally has the same shape and weight as Mount Sumeru").',
      },
      {
        phase: 'Step 3: Confirm Distinction-Preservation (Bu Huai Xiang / Huai)',
        operation:
          'Check *Liuxiang* (*bie*, *yi*, *huai*) and *Zhuban* reciprocity to ensure individual phenomena retain their distinct boundaries while dynamically alternating as Host (*zhu*) and Retinue (*ban*).',
        edgeCaseFailure:
          'Interpreting *shishi wu’ai* as erasing ethical/causal distinctions between delusion and awakening.',
      },
    ],
    workedCase: {
      scenario:
        'An essay summarizes Huayan as: "Fazang proves all things are really one unchanging Gold-Substance (*Brahman*), so individual differences like rafters and lions are mere illusions."',
      diagnosis:
        'Fails Step 1 and Step 3: Gold in Fazang’s treatise is explicitly *śūnyatā* (not an independent *svabhāva* substrate), and *Liuxiang* (*bie/yi/huai*) explicitly affirms that distinct phenomenal forms are essential to the Whole—not illusions to be erased.',
    },
    applyInDebateOrTeaching:
      'Require students to pass all 3 checkpoints whenever they invoke "Indra’s Net" in comparative philosophy or ecophilosophy papers.',
  },
  {
    id: 'op-pureland-tali-verification',
    title: 'Pure Land Tariki & Shandao Hermeneutical Protocol',
    subfield: 'pure-land-jingtu',
    purpose:
      'Differentiate classical Chinese Pure Land soteriology (Tanluan, Daochuo, Shandao, Yanshou) from both Christian theistic grace and elite *zili* visualization.',
    steps: [
      {
        phase: 'Step 1: Check Historical-Capacity Framing (Mofa & Fanfu)',
        operation:
          'Identify whether the text invokes *mofa* decline (*Daochuo*) and *fanfu* helplessness (*Shandao’s erzhong shenxin*) to pivot from *Shengdaomen* (*zili*) to *Jingtumen* (*tali*).',
        edgeCaseFailure:
          'Assuming Shandao claimed ordinary beings are morally superior or have no need for deep self-reflection (*ji shenxin*).',
      },
      {
        phase: 'Step 2: Audit the Ontological Status of Sukhāvatī & Amitābha',
        operation:
          'Verify whether Sukhāvatī is grounded in unconditioned *dharmatā* (*Tanluan’s wusheng zhi sheng*) and Dharmākara’s bodhisattva Vows within dependent origination, rather than an eternal Creator God.',
        edgeCaseFailure:
          'Mapping Christian *ex nihilo* grace onto *tali* or dismissing *wangsheng* as craving for conditioned heaven.',
      },
      {
        phase: 'Step 3: Distinguish Exclusive Chengming vs. Dual-Practice Syntheses',
        operation:
          'Separate Shandao’s *zhengdingye* (vocal *chengming* aligned with the 18th Vow) from Lushan Huiyuan’s *guanxiang* visualization and Yongming Yanshou’s *Chanjing shuangxiu*.',
        edgeCaseFailure:
          'Treating all Chinese Pure Land masters as teaching identical exclusive *chengming* or identical *Chan-Pure Land* synthesis.',
      },
    ],
    workedCase: {
      scenario:
        'A textbook claims: "Pure Land Buddhism replaced Indian *śūnyatā* with worship of a Creator God Amitābha, teaching that simple chanting saves you while Chan and Pure Land remained bitter enemies in China."',
      diagnosis:
        'Fails Steps 2 and 3: Tanluan explicitly grounded *tali* in Mādhyamika *śūnyatā* (*wusheng zhi sheng*); Amitābha is a former bodhisattva (Dharmākara) rather than a Creator God; and Yongming Yanshou forged *Chanjing shuangxiu* as the dominant Ming–Qing norm.',
    },
    applyInDebateOrTeaching:
      'Use this 3-step test to dismantle Western theological projections and anti-Pure Land elitism in introductory courses.',
  },
  {
    id: 'op-weishi-vs-xingqi-classifier',
    title: 'Tang–Song Mind–Reality Classifier (Weishi vs. Xingqi vs. Xingju)',
    subfield: 'weishi-and-xingqi-debates',
    purpose:
      'Accurately classify any Chinese Mahāyāna argument regarding Mind, Suchness (*tathatā*), and phenomena into its exact doctrinal camp (*Weishi*, *Qixinlun/Huayan Xingqi*, or *Tiantai Xingju*).',
    steps: [
      {
        phase: 'Step 1: Test the Activity of Suchness (Tathatā)',
        operation:
          'Ask: Does Suchness (*zhenru*) actively accord with conditions (*zhenru suiyuan* / *neixun*) to manifest phenomena, or is it strictly unconditioned and non-productive (*bu bian bu suiyuan*)?',
        edgeCaseFailure:
          'Assuming all Yogācāra-related Chinese texts agree that *tathatā* produces dharmas—Xuanzang’s *Cheng Weishi Lun* strictly denies it!',
      },
      {
        phase: 'Step 2: Test the Locus of Delusion & Universal Buddhahood',
        operation:
          'Check whether *agotra* beings are excluded (*Weishi*’s *wu zhongxing*), whether pure True Mind underlies adventitious delusion (*Qixinlun/Huayan xingqi*), or whether even ultimate nature inherently includes evil (*Tiantai xingju / xing’e*).',
        edgeCaseFailure:
          'Confusing Paramārtha’s *Shelun* (9th *amalavijñāna*) or *Shanwai* Tiantai (*zhenxin*) with orthodox *Weishi* or *Shanjia* Tiantai.',
      },
      {
        phase: 'Step 3: Check Causal Priority of Mind vs. Dharmas',
        operation:
          'Determine if Mind/Ālaya causally precedes and transforms into dharmas (*Weishi* / *Dilun* / *Shelun*) or if Mind and all 3,000 dharmas are strictly simultaneous without causal priority (*Tiantai yinian sanqian*).',
        edgeCaseFailure:
          'Misclassifying Tiantai *yinian sanqian* as subjective idealism.',
      },
    ],
    workedCase: {
      scenario:
        'A passage states: "All beings possess an intrinsically luminous One Mind; when ignorance stirs like wind on water, waves of *saṃsāra* appear, yet Suchness itself internally perfumes ignorance back toward original enlightenment (*benjue*)."',
      diagnosis:
        'Classified as *Dasheng Qixinlun* / *Huayan Xingqi* tradition: fails *Weishi* (because *zhenru* internally perfumes and *benjue* grants universal Buddhahood) and differs from *Shanjia* Tiantai (which rejects pure-wind-over-water priority in favor of *xing’e* and *yinian sanqian*).',
    },
    applyInDebateOrTeaching:
      'Give students four unlabeled primary-source paragraphs (Kuiji, *Qixinlun*, Fazang, Zhili) and have them sort all four using these three diagnostic questions.',
  },
];

export const addedWisdom: string[] = [
  'Dao’an’s *Wu Shiben* proved that literary beauty (*wen*) without Sanskrit discipline (*zhi*) quietly smuggles native metaphysics into the canon.',
  'Sengzhao’s *Wubuqian* teaches that time flows without a single enduring traveler crossing from yesterday into today.',
  'Sengzhao’s *Buzhenkong* and *Borewuzhi* form a twin blade: phenomena are empty because they are unreal (*buzhen*), and wisdom knows all because it grasps nothing (*wuzhi er wubuzhi*).',
  'Jizang’s rule for reading Nāgārjuna: the Two Truths are prescriptions (*yuedi*), never two separate worlds (*jingdi*)—and curing the illness leaves no dogma behind (*wusuode*).',
  'Even on Buddha-nature, Sanlun refuses essentialism: Jizang’s *foxing* is the Middle Way beyond both conventional existence and reified ultimate essence.',
  'Tiantai’s *Liuji* ("Six Identities") is the sharpest antidote to lazy non-duality: innate equality (*liji*) never excuses skipping actual cultivation (*guanxingji*).',
  'Zhanran’s *Jin’gang Pi* pushed non-duality past anthropocentrism: if Suchness has no outside, even tiles and wild grass embody Buddha-nature (*wuqing youxing*).',
  'Zhiyi’s *Kaiquan Xianshi* does not throw away earlier teachings as mistakes; it opens provisional paths (*quan*) from within to reveal the One Vehicle (*shi*).',
  'Fazang’s *Liuxiang* ("Six Characteristics") shows why *huai* (retaining distinct parts) is the secret ally of *cheng* (the integrated whole): without distinct rafters, no house can stand.',
  'Indra’s Net (*Zhuban*) has no fixed emperor at the center: every grain of dust takes a turn as cosmic Host (*zhu*) supported by the entire universe as Retinue (*ban*).',
  'Dushun’s *Fajie Guanmen* proves that Huayan’s dazzling *shishi wu’ai* begins only after the sobering discipline of *True Emptiness* (*zhenkong guan*).',
  'Daochuo turned historical pessimism (*mofa*) into soteriological democracy, while Shandao turned *Deep Mind* (*shenxin*) into radical honesty about *fanfu* helplessness.',
  'Yongming Yanshou’s *Chanjing Shuangxiu* conquered China not by diluting Chan or Pure Land, but by showing *Weixin Jingtu* and Amitābha’s Vow reinforce each other like a tiger with horns.',
  'Fan Zhen’s knife-and-sharpness critique shattered Huiyuan’s quasi-ātman *shenbumie*—teaching Chinese Buddhists that defending karma requires *anātman* continuity, not an imperishable ghost.',
  'Han Yu attacked Buddhism as foreign, yet forged his Confucian *Daotong* lineage in the exact image of Tang Chan patriarchal transmission.',
  'Cheng–Zhu Neo-Confucians borrowed Huayan’s *li/shi* blueprint (*li yi fen shu*) to rebuild Confucian metaphysics, then evicted Buddhist *śūnyatā* from the house it helped design.',
  'The sharpest single line separating *Weishi* from *Huayan* is whether *tathatā* accords with conditions (*zhenru suiyuan*) or stands strictly unconditioned above *ālayavijñāna* seeds.',
  'Xuanzang brought Dharmapāla’s *Weishi* and Dignāga’s *Yinming* to Tang Chang’an—yet it was his marginalized Korean student Woncheuk whose *Saṃdhinirmocana* commentary traveled via Dunhuang to shape Tibetan scholasticism.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-geyi-translation',
    topic: 'Why Geyi Was Both Necessary and Dangerous',
    subfield: 'translation-geyi-hermeneutics',
    noviceExplanation:
      'Imagine explaining quantum physics in 19th-century language: early Chinese monks used familiar Daoist terms like "Original Nonbeing" (*benwu*) so local scholars could relate to Buddhism, before Kumārajīva and Sengzhao arrived to correct the distortions.',
    expertDefense:
      'While strict *geyi* in *Gaoseng zhuan* denoted Zhu Faya’s numerical-list matching (*shushu*), the broader 4th-century *Xuanxue* assimilation (*Liujia Qizong*) treated *śūnyatā* as an ontological void-substrate (*benwu*) or subjective quietism (*xinwu*). Dao’an’s *wu shiben* critique, Kumārajīva’s *jiuyi* academy, and later Xuanzang’s *xinyi* *wu zhong bufan* rules transformed translation into a disciplined philosophical science.',
    socraticSequence: [
      'If you translate *śūnyatā* as "Original Nonbeing" (*benwu*), what will a student trained in Wang Bi’s *Laozi* commentary assume "emptiness" creates?',
      'What happens when Dao’an insists on unadorned fidelity (*zhi*) over polished literary elegance (*wen*)—why did Chinese monks still love Kumārajīva over Xuanzang’s literalism?',
      'How do Xuanzang’s *Five Untranslatables* solve the dilemma between distorting a Sanskrit term and leaving it opaque?',
    ],
    memorableAnalogy:
      'Using training wheels (*geyi*) to keep a bicycle upright on day one, then realizing you must remove them (*Kumārajīva/Sengzhao*) before you can actually lean into real corners.',
    commonAudienceTrap:
      'Believing *geyi* was simply sloppy incompetence, or conversely believing Chinese Buddhism never moved past Daoism.',
  },
  {
    id: 'script-sanlun-erdi',
    topic: 'Jizang’s Three-Level Two Truths & Non-Acquisition',
    subfield: 'sanlun-three-treatise',
    noviceExplanation:
      'People constantly turn "everything is empty" into a new rigid belief. Jizang built a three-step elevator: every time you cling to the current "Ultimate Truth," he moves it down to "Conventional" and points higher until you stop clinging altogether.',
    expertDefense:
      'In *Erdi yi*, Jizang dismantles *Chengshi* substantializing of the Two Truths as *jingdi* (two ontological realms), redefining them as *yuedi* (pedagogical remedies). Across *sanchong erdi*, Level 1 (*you/wu*), Level 2 (*duality/non-duality*), and Level 3 (*neither dual nor non-dual*) operationalize *poyé xianzhèng*: refuting reification *is* awakening in *wusuode*, extending even to *fei zhen fei su* Buddha-nature.',
    socraticSequence: [
      'If someone says "This table is merely conventional, but Emptiness is the real Ultimate Realm," haven’t they just invented a second invisible thing called Emptiness?',
      'Why does Jizang insist Two Truths are *yuedi* (medicine) rather than *jingdi* (worlds)?',
      'Once all false views are refuted (*poyé*), why doesn’t Jizang let you establish a positive "Sanlun metaphysics" afterward?',
    ],
    memorableAnalogy:
      'Peeling an onion or kicking away scaffolding floor by floor: there is no solid wooden castle hidden at the top—open sky *was* the goal of climbing.',
    commonAudienceTrap:
      'Thinking Level 3 is a mystical fourth thing called "Non-duality" rather than the total cessation of clinging (*wusuode*).',
  },
  {
    id: 'script-tiantai-yinian-xingju',
    topic: 'Tiantai’s Yinian Sanqian and Inherent Evil (Xing’e)',
    subfield: 'tiantai-philosophy-zhiyi',
    noviceExplanation:
      'Tiantai says every single moment of ordinary thought contains all 3,000 worlds—from hell-beings to Buddhas. That means you don’t have to destroy your messy human mind to find enlightenment; you awaken right inside ordinary life.',
    expertDefense:
      'In *Mohe Zhiguan* fasc. 5a, Zhiyi explicitly rejects both *Dilun* (pure mind creates dharmas) and *Shelun* (*ālaya* creates dharmas) because causal priority violates *yuanrong sandi*. Instead, *yinian sanqian* expresses non-causal *xingju* mutual entailment, balanced ethically by *Liuji* stages and pushed to its logical conclusion by Zhanran’s *wuqing youxing* and Siming Zhili’s *Shanjia* defense of *xing’e* (*xing* vs. *xiu*).',
    socraticSequence: [
      'Why did Zhiyi reject both *Dilun* ("pure mind makes the world") and *Shelun* ("defiled ālaya makes the world") right after introducing *yinian sanqian*?',
      'If ordinary deluded mind inherently includes all 3,000 realms, why did Zhiyi introduce the *Six Identities* (*liuji*)?',
      'In Song *Shanjia–Shanwai* debates, why did Zhili say a Buddha must retain *xing’e* (inherent evil) while having zero *xiu’e* (actualized evil)?',
    ],
    memorableAnalogy:
      'A master actor whose repertoire includes every villain and saint (*xing’e* in principle) without acting maliciously in life (*xiu’e* eliminated): precisely because the full range exists in their art, they can enter any tragic scene to wake up the audience.',
    commonAudienceTrap:
      'Assuming *yinian sanqian* means "my brain creates the physical universe" (subjective idealism) or that *xing’e* means Buddhas commit sins.',
  },
  {
    id: 'script-huayan-golden-lion',
    topic: 'Huayan’s Golden Lion & Indra’s Net Without Monism',
    subfield: 'huayan-totalistic-cosmology',
    noviceExplanation:
      'Imagine a golden statue of a lion: every whisker and claw is 100% gold, yet the gold only appears as the lion’s shapes. Because every piece shares that same emptiness ("goldness"), every piece mirrors the whole cosmos like jewels in Indra’s Net.',
    expertDefense:
      'Fazang’s *Jinshizi zhang* avoids Advaita Vedānta monism by defining "gold" (*li*) in Section 2 as *śūnyatā* dependent on phenomena (*shi*), not a *svabhāva* Brahman. In *Wujiao zhang* Ch. 10, he derives *shishi wu’ai* rigorously through *lishi wu’ai*, *xiangji/xiangru*, *liuxiang* (where *huai* guarantees parts retain distinction), and *liuyin yi* causation.',
    socraticSequence: [
      'In Fazang’s Golden Lion, if gold is *li* and the lion-shape is *shi*, can gold exist without any shape at all?',
      'Why does Fazang need *lishi wu’ai* (principle–phenomenon non-obstruction) as a bridge before claiming *shishi wu’ai* (phenomena interpenetrating phenomena)?',
      'In the *Six Characteristics* (*liuxiang*), why would removing *huai* ("distinctness of parts") destroy *cheng* ("the integrated house")?',
    ],
    memorableAnalogy:
      'Fazang’s own Hall of Mirrors for Empress Wu: ten mirrors around one torch-lit Buddha statue so each mirror reflects every other mirror infinitely (*chongchong wujin*) while each mirror stays cleanly in its own frame.',
    commonAudienceTrap:
      'Quoting Indra’s Net as "everything is one undifferentiated mush" or equating Huayan *li* with Brahman.',
  },
  {
    id: 'script-pureland-tariki',
    topic: 'How Pure Land Other-Power (Tariki) Stays Grounded in Emptiness',
    subfield: 'pure-land-jingtu',
    noviceExplanation:
      'Pure Land looks simple on the surface—chanting "Namo Amituofo"—but its thinkers argued that in a chaotic age (*mofa*), dropping ego-driven self-effort (*zili*) to trust Amitābha’s Vow (*tali*) is actually the deepest expression of non-self and emptiness.',
    expertDefense:
      'Contrary to caricatures of naive theism, Tanluan’s *Wangshenglun zhu* grounds *tali* in Mādhyamika *śūnyatā*: because Sukhāvatī is unconditioned *dharmatā* (*wuwei*), birth there is *wusheng zhi sheng* coupled with bodhisattva *huanxiang* return. Daochuo contextualized this historically via *mofa* (*Shengdaomen* vs. *Jingtumen*), Shandao anchored vocal *chengming* as *zhengdingye* in *erzhong shenxin*, and Yongming Yanshou later bridged *Pure Land* with *Chan* via *chanjing shuangxiu*.',
    socraticSequence: [
      'How does Amitābha (a former bodhisattva making 48 vows within karma) differ philosophically from an *ex nihilo* Creator God?',
      'If Sukhāvatī is unconditioned *non-birth* (*wusheng*), why does Tanluan say ordinary beings still need conventional aspiration (*wangsheng*)?',
      'Why did Shandao’s *erzhong shenxin* insist you must simultaneously see yourself as helpless (*ji shenxin*) and totally embraced by the Vow (*fa shenxin*)?',
    ],
    memorableAnalogy:
      'Walking across a thousand miles of mountain cliffs on foot (*zili*) versus stepping onto a vast ocean liner propelled by Amitābha’s Vow (*tali*)—you still step aboard (*chengming/sanxin*), yet the ship’s power carries you.',
    commonAudienceTrap:
      'Dismissing Pure Land as anti-philosophical folk faith, or collapsing Chinese *Chanjing shuangxiu* into Japanese single-practice *Jōdo*.',
  },
  {
    id: 'script-confucian-debates',
    topic: 'Filial Piety, Imperishable Spirit & Neo-Confucian Borrowing',
    subfield: 'buddhist-confucian-daoist-debates',
    noviceExplanation:
      'Confucians asked: "How can shaving your head and having no children be moral?" Chinese Buddhists spent centuries replying—until Song Neo-Confucians actually borrowed Buddhist metaphysics (*li*) to reinforce Confucian family ethics!',
    expertDefense:
      'From *Mouzi Lihuolun* (*quan* discretion) and Huiyuan’s *Shamen bujing* (institutional autonomy + *shenbumie*) to Fan Zhen’s *Shenmie lun* (materialist *ti–yong* critique), *Huahu* origin battles, Han Yu’s *Yuan Dao*, and Qisong’s *Fujiao Bian*, Confucian–Daoist pressure forged China’s monastic identity—culminating in Cheng–Zhu *Lixue* adapting Huayan *li/shi* (*li yi fen shu*) while attacking Buddhist *śūnyatā* and *chujia*.',
    socraticSequence: [
      'Why did Huiyuan’s "imperishable spirit" (*shenbumie*) win early literati debates yet leave Buddhism vulnerable to Fan Zhen’s knife-and-sharpness attack?',
      'What is the delicious historical irony in Han Yu’s anti-Buddhist invention of the Confucian *Daotong* ("transmission of the Way")?',
      'How could Zhu Xi use Huayan’s "moon reflected in ten thousand rivers" metaphor while condemning Buddhism in *Zhuzi Yulei* Ch. 126?',
    ],
    memorableAnalogy:
      'Borrowing your neighbor’s architectural blueprint (*li yi fen shu*) to build a stronger family mansion, then putting up a sign banning the architect (*chujia*) from moving in.',
    commonAudienceTrap:
      'Assuming Chinese Buddhism and Confucianism were either purely harmonious (*Sanjiao Heyi* cliché) or totally sealed off from one another.',
  },
  {
    id: 'script-weishi-vs-xingqi',
    topic: 'Xuanzang’s Weishi vs. The Awakening of Faith & Xingqi',
    subfield: 'weishi-and-xingqi-debates',
    noviceExplanation:
      'Even though Xuanzang is China’s most famous monk, his strict *Weishi* school lost out in China because it said some beings (*agotra*) can never become Buddhas and Suchness stays passive—whereas Huayan and Chan embraced the *Awakening of Faith*’s universal Buddha-nature.',
    expertDefense:
      'The Tang *Weishi–Tathāgatagarbha* schism pitted Xuanzang and Kuiji’s Dharmapāla orthodoxy (8 consciousnesses, *sifen*, *wu zhongxing*, inert *tathatā* *bu suiyuan*) against Paramārtha’s *Shelun* (*amalavijñāna*), *Dasheng Qixinlun* (*yixin ermen*, *zhenru neixun*), Fabao’s *Ekayāna* polemic, and Fazang’s *Wujiao zhang* Ch. 9 (*pariniṣpanna* as *bubian* + *suiyuan*). Even Xuanzang’s Silla disciple Woncheuk mediated toward *Ekayāna*—shaping Tibetan *Dge lugs* exegesis while *Faxiang* waned inside China.',
    socraticSequence: [
      'If *Cheng Weishi Lun* and the *Awakening of Faith* both talk about *ālayavijñāna*, what is the exact structural disagreement between them on *tathatā*?',
      'Why did Xuanzang’s *Wu zhongxing* (*Five Gotras*) spark immediate revolt from *Nirvāṇa* and *Lotus* exegetes like Fabao and Fazang?',
      'How did Fazang use Vasubandhu’s own *Three Natures* (*trisvabhāva*) in *Wujiao zhang* Ch. 9 to demote *Weishi* below *Qixinlun*?',
    ],
    memorableAnalogy:
      'Two theories of a stained window: *Weishi* says the clean sky outside (*tathatā*) never paints patterns on the glass—only karmic dust-seeds (*ālaya bīja*) do, and some panes lack clear glass (*agotra*). *Qixinlun/Huayan* says the sun (*tathatā/benjue*) actively shines *through* the dust (*zhenru neixun*), guaranteeing every pane can clear.',
    commonAudienceTrap:
      'Lumping Xuanzang’s *Weishi*, Paramārtha’s *Shelun*, and the *Awakening of Faith* together as "Chinese Yogācāra."',
  },
];
